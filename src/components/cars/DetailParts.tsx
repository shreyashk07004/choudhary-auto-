"use client";

import { useMemo, useState } from "react";
import { CalendarDays, Car as CarIcon, Check, Fuel, Gauge, Palette, ShieldCheck, Settings2, Users, FileText } from "lucide-react";
import { Slider } from "@/components/ui/controls";
import { CarCard } from "./CarCard";
import type { Car } from "@/types";
import { calcEmi, formatKm, formatOwners, formatRupees } from "@/lib/format";
import { similarCars } from "@/lib/filters";
import { Odometer, Tween } from "@/components/motion/Odometer";

/** DESIGN.md spec-cell: value on top (24/700), uppercase label below, hairline dividers. */
export function SpecsGrid({ car }: { car: Car }) {
  const specs = [
    { icon: CalendarDays, label: "Year", value: String(car.year) },
    { icon: Gauge, label: "KM Driven", value: formatKm(car.kmDriven) },
    { icon: Fuel, label: "Fuel", value: car.fuel },
    { icon: Settings2, label: "Transmission", value: car.transmission },
    { icon: CarIcon, label: "Body Type", value: car.bodyType },
    { icon: Users, label: "Owners", value: formatOwners(car.owners) },
    { icon: Palette, label: "Colour", value: car.color },
    { icon: FileText, label: "Registration (RTO)", value: car.registration },
    { icon: ShieldCheck, label: "Insurance", value: car.insurance },
  ];
  return (
    <dl className="grid grid-cols-2 gap-px border border-hairline bg-hairline md:grid-cols-3">
      {specs.map(({ icon: Icon, label, value }, i) => (
        // 9 cells: on the 2-column phone grid the last cell spans the full row (no empty grey gap)
        <div key={label} data-reveal className={`spec-cell flex flex-col bg-canvas p-md md:p-lg ${i === specs.length - 1 ? "col-span-2 md:col-span-1" : ""}`}>
          <Icon className="mb-sm h-5 w-5 text-primary" aria-hidden />
          <dt className="label-upper order-last mt-xxs text-[11px] text-muted">{label}</dt>
          <dd className={label === "Insurance" ? "text-title-sm text-ink" : "text-title-md text-ink md:text-title-lg"}>
            {label === "KM Driven" ? (
              <span className="inline-flex items-baseline gap-xs">
                <Odometer value={car.kmDriven} className="odometer-light" />
                <span>km</span>
              </span>
            ) : (
              value
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function FeaturesList({ features }: { features: string[] }) {
  if (!features.length) return null;
  return (
    <ul className="grid grid-cols-2 gap-x-md gap-y-sm md:grid-cols-3 md:gap-x-lg">
      {features.map((f) => (
        <li key={f} data-reveal="left" className="flex items-start gap-xs text-body-sm text-ink md:items-center md:gap-sm md:text-body-md">
          <Check className="draw-check h-5 w-5 shrink-0 text-primary" aria-hidden /> {f}
        </li>
      ))}
    </ul>
  );
}

export function EmiCalculator({ price }: { price: number }) {
  const [amount, setAmount] = useState(Math.round((price * 0.8) / 10000) * 10000);
  const [rate, setRate] = useState(10);
  const [years, setYears] = useState(5);
  const emi = useMemo(() => calcEmi(amount, rate, years), [amount, rate, years]);
  const total = emi * years * 12;

  return (
    <div data-reveal className="border border-hairline bg-surface-card p-md sm:p-lg">
      <div className="grid gap-lg md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <div className="min-w-0 space-y-lg">
          <div>
            <div className="mb-sm flex items-center justify-between">
              <label htmlFor="emi-amount" className="label-upper text-ink">
                Loan amount
              </label>
              <span className="text-title-sm text-ink">{formatRupees(amount)}</span>
            </div>
            <Slider id="emi-amount" min={0} max={price} step={10000} value={[amount]} onValueChange={([v]) => setAmount(v)} aria-label="Loan amount" />
          </div>
          <div>
            <div className="mb-sm flex items-center justify-between">
              <label htmlFor="emi-rate" className="label-upper text-ink">
                Interest rate
              </label>
              <span className="text-title-sm text-ink">{rate.toFixed(1)}%</span>
            </div>
            <Slider id="emi-rate" min={7} max={18} step={0.5} value={[rate]} onValueChange={([v]) => setRate(v)} aria-label="Interest rate" />
          </div>
          <div>
            <div className="mb-sm flex items-center justify-between">
              <label htmlFor="emi-tenure" className="label-upper text-ink">
                Tenure
              </label>
              <span className="text-title-sm text-ink">
                {years} year{years > 1 ? "s" : ""}
              </span>
            </div>
            <Slider id="emi-tenure" min={1} max={7} step={1} value={[years]} onValueChange={([v]) => setYears(v)} aria-label="Tenure in years" />
          </div>
        </div>
        <div className="flex min-w-0 items-center gap-md bg-surface-dark p-md text-white sm:gap-lg sm:p-lg md:min-w-[240px] md:flex-col md:items-start">
          <EmiRing principal={amount} total={total} />
          <div>
            <p className="label-upper text-on-dark-soft">Monthly EMI</p>
            <p className="mt-xs text-display-sm tabular-nums sm:text-display-md" aria-live="polite">
              <Tween value={emi} format={formatRupees} duration={500} />
            </p>
            <p className="mt-sm text-caption text-on-dark-soft">
              Total payable <Tween value={total} format={formatRupees} duration={500} />
            </p>
          </div>
        </div>
      </div>
      <p className="mt-md text-caption text-muted">Indicative only. Final EMI depends on the lender.</p>
    </div>
  );
}

/** Donut: blue = principal, grey = interest. Animates as the sliders move. */
function EmiRing({ principal, total }: { principal: number; total: number }) {
  const r = 34;
  const c = 2 * Math.PI * r;
  const share = total > 0 ? Math.min(1, principal / total) : 0;
  return (
    <figure className="flex shrink-0 items-center gap-md md:w-full">
      <svg viewBox="0 0 80 80" className="h-16 w-16 -rotate-90 sm:h-20 sm:w-20" aria-hidden>
        <circle cx="40" cy="40" r={r} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="8" />
        <circle
          className="emi-ring"
          cx="40"
          cy="40"
          r={r}
          fill="none"
          stroke="#1c69d4"
          strokeWidth="8"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - share)}
        />
      </svg>
      <figcaption className="hidden space-y-xxs text-caption text-on-dark-soft md:block">
        <span className="flex items-center gap-xs">
          <span className="h-2 w-2 bg-primary" /> Principal {Math.round(share * 100)}%
        </span>
        <span className="flex items-center gap-xs">
          <span className="h-2 w-2 bg-white/20" /> Interest {100 - Math.round(share * 100)}%
        </span>
      </figcaption>
    </figure>
  );
}

export function SimilarCars({ car, cars }: { car: Car; cars: Car[] }) {
  const list = useMemo(() => similarCars(car, cars), [car, cars]);
  if (!list.length) return null;
  return (
    // Swipeable row on phones (like Featured Cars), grid from tablet up
    <div className="no-scrollbar -mx-md flex snap-x snap-mandatory scroll-px-md gap-md overflow-x-auto px-md sm:mx-0 sm:scroll-px-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
      {list.map((c) => (
        <div key={c.id} data-reveal className="w-[85%] shrink-0 snap-start sm:w-auto">
          <CarCard car={c} className="h-full" />
        </div>
      ))}
    </div>
  );
}
