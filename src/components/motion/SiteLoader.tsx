"use client";

import { useEffect, useRef, useState } from "react";
import type { LogoScene } from "./logoLoaderScene";

const MIN_MS = 2200; // long enough for the logo to build, short enough not to annoy
const MAX_MS = 7000; // never hold the site hostage on a slow image

/**
 * Full-screen loader shown when someone opens the site (a full page load, not client
 * navigations: it lives in the site layout, which persists between pages).
 *
 * The overlay is server-rendered so it covers the page from the first paint; three.js is
 * imported lazily and the static monogram stays visible until the 3D scene is running
 * (and if WebGL is unavailable). Progress is real: window load, web fonts and the images
 * on the page, paced so the animation always completes. Exit is the garage-door lift used
 * on the car detail gallery. Skipped entirely under prefers-reduced-motion (CSS).
 */
export function SiteLoader() {
  const [state, setState] = useState<"loading" | "leaving" | "done">("loading");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setState("done");
      return;
    }

    const html = document.documentElement;
    html.style.overflow = "hidden";
    const started = performance.now();
    let scene: LogoScene | null = null;
    let cancelled = false;
    let raf = 0;

    // ---- Real load signals ----
    const images = Array.from(document.images).filter((img) => img.loading !== "lazy");
    const total = images.length + 2; // + window load + fonts
    let done = 0;
    const tick = () => done++;
    images.forEach((img) => {
      if (img.complete) tick();
      else {
        img.addEventListener("load", tick, { once: true });
        img.addEventListener("error", tick, { once: true });
      }
    });
    if (document.readyState === "complete") tick();
    else window.addEventListener("load", tick, { once: true });
    document.fonts.ready.then(tick, tick);

    // ---- 3D scene (code-split) ----
    import("./logoLoaderScene")
      .then(({ createLogoScene }) => {
        if (cancelled || !canvasRef.current) return;
        scene = createLogoScene(canvasRef.current);
        rootRef.current?.setAttribute("data-3d", "");
      })
      .catch(() => {
        /* no WebGL: the static monogram stays up */
      });

    // ---- Progress loop ----
    let shown = 0;
    let finishing = false;
    const loop = () => {
      const elapsed = performance.now() - started;
      const real = elapsed > MAX_MS ? 1 : Math.min(1, done / total);
      const target = Math.min(real, elapsed / MIN_MS);
      shown += (target - shown) * 0.08;
      if (target >= 1 && shown > 0.995) shown = 1;

      scene?.setProgress(shown);
      if (barRef.current) barRef.current.style.transform = `scaleX(${shown})`;
      if (pctRef.current) pctRef.current.textContent = `${Math.round(shown * 100)}%`;

      if (shown === 1 && !finishing) {
        finishing = true;
        const settle = scene ? scene.finish() : new Promise<void>((r) => setTimeout(r, 300));
        settle.then(() => !cancelled && setState("leaving"));
        return;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      scene?.dispose();
      html.style.overflow = "";
    };
  }, []);

  // Release scroll as the door starts lifting; unmount (and free WebGL) once it is up.
  useEffect(() => {
    if (state !== "leaving") return;
    document.documentElement.style.overflow = "";
    const t = setTimeout(() => setState("done"), 950);
    return () => clearTimeout(t);
  }, [state]);

  if (state === "done") return null;

  return (
    <div
      ref={rootRef}
      className="site-loader fixed inset-0 z-[100] flex flex-col items-center justify-center bg-surface-dark"
      data-leaving={state === "leaving" ? "" : undefined}
      role="status"
      aria-live="polite"
    >
      <span className="sr-only">Loading Chowdhary Trading Company</span>

      <div className="relative h-[220px] w-[220px] md:h-[300px] md:w-[300px]" aria-hidden="true">
        <canvas ref={canvasRef} className="site-loader-canvas absolute inset-0 h-full w-full" />
        {/* Static monogram: first paint, and the fallback without WebGL */}
        <span className="site-loader-static absolute inset-[11%] flex items-center justify-center border-[3px] border-white text-display-lg text-white md:text-display-xl">
          CT
        </span>
      </div>

      <div className="site-loader-meta mt-lg flex w-[220px] flex-col items-center md:w-[260px]" aria-hidden="true">
        <span className="text-title-md leading-none text-white">Chowdhary</span>
        <span className="mt-xxs text-[10px] font-bold uppercase leading-none tracking-[2.5px] text-on-dark-soft">
          Trading Company
        </span>
        <div className="mt-lg h-[2px] w-full bg-white/10">
          <div ref={barRef} className="h-full w-full origin-left scale-x-0 bg-primary" />
        </div>
        <span ref={pctRef} className="mt-xs text-caption tabular-nums text-on-dark-soft">
          0%
        </span>
      </div>
    </div>
  );
}
