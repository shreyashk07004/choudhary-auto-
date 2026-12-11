"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * One global motion layer for the public site, so server components only need data attributes:
 *  - [data-reveal]            reveal on scroll (variants: default fade-up, "wipe", "scale", "line")
 *                             elements that enter together are staggered automatically
 *  - [data-tilt]              sets --px/--py (-0.5..0.5) and --mx/--my (px) from the pointer
 *  - [data-magnetic]          drifts toward the pointer while hovered
 *  - [data-parallax="0.15"]   translates with scroll at the given speed
 *  - <html style="--scroll">  page scroll progress 0..1 (drives the top progress bar)
 * Everything is skipped under prefers-reduced-motion (CSS also neutralises it).
 */
export function MotionEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("motion");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    /* ---------- Reveal on scroll ---------- */
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left);
        visible.forEach((e, i) => {
          const el = e.target as HTMLElement;
          if (!el.style.getPropertyValue("--reveal-delay")) el.style.setProperty("--reveal-delay", `${Math.min(i, 8) * 70}ms`);
          el.setAttribute("data-revealed", "");
          io.unobserve(el);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    const scan = (node: ParentNode) => {
      node.querySelectorAll<HTMLElement>("[data-reveal]:not([data-revealed])").forEach((el) => {
        if (reduce) el.setAttribute("data-revealed", "");
        else io.observe(el);
      });
    };
    scan(document);
    const mo = new MutationObserver((muts) => {
      for (const m of muts)
        m.addedNodes.forEach((n) => {
          if (!(n instanceof HTMLElement)) return;
          if (n.matches("[data-reveal]:not([data-revealed])")) reduce ? n.setAttribute("data-revealed", "") : io.observe(n);
          scan(n);
        });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    if (reduce) {
      return () => {
        io.disconnect();
        mo.disconnect();
        root.classList.remove("motion");
      };
    }

    /* ---------- Scroll progress + parallax ---------- */
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const max = root.scrollHeight - window.innerHeight;
        root.style.setProperty("--scroll", String(max > 0 ? window.scrollY / max : 0));
        const vh = window.innerHeight;
        document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
          const r = el.parentElement?.getBoundingClientRect();
          if (!r || r.bottom < 0 || r.top > vh) return;
          const speed = parseFloat(el.dataset.parallax || "0.15");
          const offset = (r.top + r.height / 2 - vh / 2) * speed;
          el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.15)`;
        });
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    /* ---------- Pointer: tilt + magnetic ---------- */
    let tiltEl: HTMLElement | null = null;
    let magEl: HTMLElement | null = null;
    const resetTilt = () => {
      if (!tiltEl) return;
      tiltEl.style.setProperty("--px", "0");
      tiltEl.style.setProperty("--py", "0");
      tiltEl.removeAttribute("data-tilting");
      tiltEl = null;
    };
    const resetMag = () => {
      if (!magEl) return;
      magEl.style.transform = "";
      magEl = null;
    };
    const onPointer = (e: PointerEvent) => {
      const target = e.target as Element | null;
      const t = target?.closest<HTMLElement>("[data-tilt]") ?? null;
      if (t !== tiltEl) resetTilt();
      if (t) {
        tiltEl = t;
        const r = t.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        t.style.setProperty("--mx", `${x}px`);
        t.style.setProperty("--my", `${y}px`);
        t.style.setProperty("--px", (x / r.width - 0.5).toFixed(3));
        t.style.setProperty("--py", (y / r.height - 0.5).toFixed(3));
        t.setAttribute("data-tilting", "");
      }
      const m = target?.closest<HTMLElement>("[data-magnetic]") ?? null;
      if (m !== magEl) resetMag();
      if (m) {
        magEl = m;
        const r = m.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        m.style.transform = `translate(${dx * 0.3}px, ${dy * 0.3}px)`;
      }
    };
    const onLeave = () => {
      resetTilt();
      resetMag();
    };
    if (finePointer) {
      document.addEventListener("pointermove", onPointer, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
    }

    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("pointermove", onPointer);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      root.classList.remove("motion");
    };
  }, [pathname]);

  return <div aria-hidden className="scroll-progress" />;
}
