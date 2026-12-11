"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useCars } from "@/lib/use-store";

/** Endless ticker of the brands in stock, set in huge outlined type. Hovered brand fills blue; hover pauses. */
export function BrandMarquee() {
  const { cars, ready } = useCars();
  const brands = useMemo(() => Array.from(new Set(cars.filter((c) => c.status !== "Sold").map((c) => c.brand))).sort(), [cars]);
  if (!ready || brands.length === 0) return null;
  // Repeat so one copy is always wider than the screen, then double it for a seamless -50% loop.
  const reps = Math.max(1, Math.ceil(8 / brands.length));
  const row = Array.from({ length: reps }, () => brands).flat();

  return (
    <section aria-label="Brands we stock" className="marquee group overflow-hidden border-b border-hairline bg-canvas py-lg md:py-xl">
      <div className="marquee-track flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1 || undefined}>
            {row.map((b, i) => (
              <li key={`${b}-${i}`} className="flex items-center">
                <Link
                  href={`/cars?brand=${encodeURIComponent(b)}`}
                  tabIndex={copy === 1 ? -1 : undefined}
                  className="marquee-word px-lg text-[44px] font-bold uppercase leading-none md:px-xl md:text-[80px]"
                >
                  {b}
                </Link>
                <span className="h-3 w-3 shrink-0 bg-primary md:h-4 md:w-4" aria-hidden />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
