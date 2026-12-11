"use client";

import { useMemo } from "react";
import { Odometer } from "@/components/motion/Odometer";
import { useCars } from "@/lib/use-store";

/** Live stock figures from the inventory, shown as rolling odometer digits. */
export function HeroStock() {
  const { cars, ready } = useCars();
  const { inStock, brands } = useMemo(() => {
    const live = cars.filter((c) => c.status !== "Sold");
    return { inStock: live.length, brands: new Set(live.map((c) => c.brand)).size };
  }, [cars]);
  if (!ready || inStock === 0) return <div className="mt-xl h-[52px]" aria-hidden />;

  return (
    <dl className="hero-fade mt-xl flex gap-xl" style={{ ["--d" as string]: "850ms" }}>
      <div className="flex flex-col-reverse">
        <dt className="label-upper mt-xs text-on-dark-soft">Cars in stock</dt>
        <dd className="text-display-sm text-white md:text-display-md">
          <Odometer value={inStock} digits={Math.max(2, String(inStock).length)} />
        </dd>
      </div>
      <div className="flex flex-col-reverse">
        <dt className="label-upper mt-xs text-on-dark-soft">Brands</dt>
        <dd className="text-display-sm text-white md:text-display-md">
          <Odometer value={brands} digits={2} />
        </dd>
      </div>
    </dl>
  );
}
