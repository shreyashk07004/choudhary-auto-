"use client";

import { useEffect, useRef, useState } from "react";
import { Car } from "lucide-react";
import { cn } from "@/lib/utils";

type Step = { title: string; text: string };

/**
 * "How it works" as a road: scrolling drives a car along a track (horizontal on desktop,
 * vertical on mobile), and each step lights up as the car reaches it.
 */
export function RoadSteps({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setP(1);
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the block's top hits 85% of the viewport, 1 when its bottom reaches 55%.
      const start = vh * 0.85;
      const end = vh * 0.55;
      const v = (start - r.top) / (r.height + start - end);
      setP(Math.max(0, Math.min(1, v)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const n = steps.length;
  const pct = `${(p * 100).toFixed(2)}%`;

  return (
    <div ref={ref} className="relative pl-xxl md:pl-0 md:pt-xl" style={{ ["--road" as string]: p }}>
      {/* Desktop track */}
      <div className="absolute inset-x-0 top-0 hidden h-[2px] bg-hairline-strong md:block" aria-hidden>
        <div className="road-dash absolute inset-0" />
        <div className="absolute inset-y-0 left-0 bg-primary" style={{ width: pct }} />
        <Car className="absolute -top-[13px] h-7 w-7 -translate-x-1/2 bg-canvas px-[2px] text-ink" style={{ left: pct }} />
      </div>
      {/* Mobile track */}
      <div className="absolute bottom-0 left-[13px] top-0 w-[2px] bg-hairline-strong md:hidden" aria-hidden>
        <div className="absolute inset-x-0 top-0 bg-primary" style={{ height: pct }} />
        <Car className="absolute -left-[13px] h-7 w-7 -translate-y-1/2 rotate-90 bg-canvas py-[2px] text-ink" style={{ top: pct }} />
      </div>

      <ol className="grid gap-xl md:grid-cols-3">
        {steps.map(({ title, text }, i) => {
          const reached = p >= (i / n) + 0.02 || p === 1;
          return (
            <li key={title} className={cn("road-step", reached && "is-reached")}>
              <span className="road-num block text-display-lg">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-sm text-title-lg">{title}</h3>
              <p className="mt-xs text-body-md">{text}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
