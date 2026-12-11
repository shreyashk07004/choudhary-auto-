"use client";

import { useMemo } from "react";
import { Search, X } from "lucide-react";
import { Checkbox, Slider, Switch } from "@/components/ui/controls";
import { Input, NativeSelect } from "@/components/ui/input";
import { Label } from "@/components/ui/field";
import { Chip } from "@/components/ui/misc";
import { Button } from "@/components/ui/button";
import { BODY_TYPES, FUELS, TRANSMISSIONS, type Car } from "@/types";
import { BUDGETS } from "@/config/business";
import { EMPTY_FILTERS, SORT_OPTIONS, type CarFilters, type SortKey } from "@/lib/filters";
import { formatKm, formatPrice } from "@/lib/format";

const KM_OPTIONS = [20000, 40000, 60000, 80000, 100000];
const PRICE_STEP = 50000;

function toggle(list: string[], v: string) {
  return list.includes(v) ? list.filter((x) => x !== v) : [...list, v];
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-b border-hairline py-lg first:pt-0">
      <legend className="label-upper mb-md block w-full text-ink">{title}</legend>
      {children}
    </fieldset>
  );
}

export function priceBounds(cars: Car[]): [number, number] {
  const max = cars.reduce((m, c) => Math.max(m, c.price), 0);
  return [0, Math.max(500000, Math.ceil(max / 500000) * 500000)];
}

export function FilterPanel({
  filters,
  onChange,
  cars,
}: {
  filters: CarFilters;
  onChange: (f: CarFilters) => void;
  cars: Car[];
}) {
  const set = (patch: Partial<CarFilters>) => onChange({ ...filters, ...patch });
  const brands = useMemo(() => Array.from(new Set(cars.map((c) => c.brand))).sort(), [cars]);
  const years = useMemo(() => Array.from(new Set(cars.map((c) => c.year))).sort((a, b) => b - a), [cars]);
  const [minBound, maxBound] = priceBounds(cars);
  const priceValue: [number, number] = [filters.minPrice ?? minBound, Math.min(filters.maxPrice ?? maxBound, maxBound)];

  return (
    <div>
      <Group title="Search">
        <div className="relative">
          <Search className="pointer-events-none absolute left-md top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
          <Input
            aria-label="Search by brand or model"
            placeholder="e.g. Creta, Swift"
            value={filters.q}
            onChange={(e) => set({ q: e.target.value })}
            className="pl-[44px]"
          />
        </div>
      </Group>

      <Group title="Brand">
        <div className="space-y-sm">
          {brands.map((b) => (
            <label key={b} className="flex cursor-pointer items-center gap-sm text-body-sm text-ink">
              <Checkbox checked={filters.brands.includes(b)} onCheckedChange={() => set({ brands: toggle(filters.brands, b) })} />
              {b}
              <span className="ml-auto text-caption text-muted">{cars.filter((c) => c.brand === b && (filters.showSold || c.status !== "Sold")).length}</span>
            </label>
          ))}
        </div>
      </Group>

      <Group title="Budget">
        <div className="mb-md flex flex-wrap gap-xs">
          {BUDGETS.map((b) => {
            const active = (filters.minPrice ?? 0) === b.min && filters.maxPrice === (Number.isFinite(b.max) ? b.max : undefined);
            return (
              <Chip
                key={b.key}
                active={active}
                onClick={() =>
                  active
                    ? set({ minPrice: undefined, maxPrice: undefined })
                    : set({ minPrice: b.min || undefined, maxPrice: Number.isFinite(b.max) ? b.max : undefined })
                }
              >
                {b.label}
              </Chip>
            );
          })}
        </div>
        <Slider
          min={minBound}
          max={maxBound}
          step={PRICE_STEP}
          value={priceValue}
          onValueChange={([lo, hi]) =>
            set({ minPrice: lo <= minBound ? undefined : lo, maxPrice: hi >= maxBound ? undefined : hi })
          }
          aria-label="Price range"
        />
        <div className="mt-sm flex justify-between text-caption text-body">
          <span>{formatPrice(priceValue[0])}</span>
          <span>
            {formatPrice(priceValue[1])}
            {priceValue[1] >= maxBound ? "+" : ""}
          </span>
        </div>
      </Group>

      <Group title="Body Type">
        <div className="flex flex-wrap gap-xs">
          {BODY_TYPES.map((t) => (
            <Chip key={t} active={filters.bodyTypes.includes(t)} onClick={() => set({ bodyTypes: toggle(filters.bodyTypes, t) })} aria-pressed={filters.bodyTypes.includes(t)}>
              {t}
            </Chip>
          ))}
        </div>
      </Group>

      <Group title="Fuel Type">
        <div className="flex flex-wrap gap-xs">
          {FUELS.map((t) => (
            <Chip key={t} active={filters.fuels.includes(t)} onClick={() => set({ fuels: toggle(filters.fuels, t) })} aria-pressed={filters.fuels.includes(t)}>
              {t}
            </Chip>
          ))}
        </div>
      </Group>

      <Group title="Transmission">
        <div className="flex flex-wrap gap-xs">
          {TRANSMISSIONS.map((t) => (
            <Chip
              key={t}
              active={filters.transmissions.includes(t)}
              onClick={() => set({ transmissions: toggle(filters.transmissions, t) })}
              aria-pressed={filters.transmissions.includes(t)}
            >
              {t}
            </Chip>
          ))}
        </div>
      </Group>

      <Group title="Year & KM">
        <div className="grid gap-md">
          <div>
            <Label htmlFor="f-year">Minimum year</Label>
            <NativeSelect id="f-year" value={filters.minYear ?? ""} onChange={(e) => set({ minYear: e.target.value ? Number(e.target.value) : undefined })}>
              <option value="">Any year</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y} or newer
                </option>
              ))}
            </NativeSelect>
          </div>
          <div>
            <Label htmlFor="f-km">Maximum KM driven</Label>
            <NativeSelect id="f-km" value={filters.maxKm ?? ""} onChange={(e) => set({ maxKm: e.target.value ? Number(e.target.value) : undefined })}>
              <option value="">Any KM</option>
              {KM_OPTIONS.map((k) => (
                <option key={k} value={k}>
                  Under {formatKm(k)}
                </option>
              ))}
            </NativeSelect>
          </div>
        </div>
      </Group>

      <Group title="More">
        <div className="space-y-md">
          <label className="flex cursor-pointer items-center justify-between gap-md text-body-sm text-ink">
            1st owner only
            <Switch checked={filters.firstOwner} onCheckedChange={(v) => set({ firstOwner: v })} />
          </label>
          <label className="flex cursor-pointer items-center justify-between gap-md text-body-sm text-ink">
            Show sold cars
            <Switch checked={filters.showSold} onCheckedChange={(v) => set({ showSold: v })} />
          </label>
        </div>
      </Group>

      <Button variant="secondary" className="mt-lg w-full" onClick={() => onChange({ ...EMPTY_FILTERS, sort: filters.sort })}>
        <X /> Clear all filters
      </Button>
    </div>
  );
}

export function SortSelect({ value, onChange }: { value: SortKey; onChange: (v: SortKey) => void }) {
  return (
    <div className="flex items-center gap-xs">
      <label htmlFor="sort" className="label-upper hidden shrink-0 text-muted sm:block">
        Sort
      </label>
      <NativeSelect id="sort" value={value} onChange={(e) => onChange(e.target.value as SortKey)} className="h-10 w-full sm:w-[220px]" aria-label="Sort cars">
        {SORT_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </NativeSelect>
    </div>
  );
}

export function ActiveFilterChips({ filters, onChange }: { filters: CarFilters; onChange: (f: CarFilters) => void }) {
  const chips: { label: string; remove: () => void }[] = [];
  const set = (patch: Partial<CarFilters>) => onChange({ ...filters, ...patch });
  if (filters.q) chips.push({ label: `“${filters.q}”`, remove: () => set({ q: "" }) });
  filters.brands.forEach((b) => chips.push({ label: b, remove: () => set({ brands: filters.brands.filter((x) => x !== b) }) }));
  if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
    const label =
      filters.minPrice !== undefined && filters.maxPrice !== undefined
        ? `${formatPrice(filters.minPrice)} – ${formatPrice(filters.maxPrice)}`
        : filters.maxPrice !== undefined
          ? `Under ${formatPrice(filters.maxPrice)}`
          : `Above ${formatPrice(filters.minPrice ?? 0)}`;
    chips.push({ label, remove: () => set({ minPrice: undefined, maxPrice: undefined }) });
  }
  filters.bodyTypes.forEach((b) => chips.push({ label: b, remove: () => set({ bodyTypes: filters.bodyTypes.filter((x) => x !== b) }) }));
  filters.fuels.forEach((b) => chips.push({ label: b, remove: () => set({ fuels: filters.fuels.filter((x) => x !== b) }) }));
  filters.transmissions.forEach((b) =>
    chips.push({ label: b, remove: () => set({ transmissions: filters.transmissions.filter((x) => x !== b) }) }),
  );
  if (filters.minYear !== undefined) chips.push({ label: `${filters.minYear}+`, remove: () => set({ minYear: undefined }) });
  if (filters.maxKm !== undefined) chips.push({ label: `Under ${formatKm(filters.maxKm)}`, remove: () => set({ maxKm: undefined }) });
  if (filters.firstOwner) chips.push({ label: "1st owner", remove: () => set({ firstOwner: false }) });
  if (filters.showSold) chips.push({ label: "Including sold", remove: () => set({ showSold: false }) });

  if (!chips.length) return null;
  return (
    <ul className="flex flex-wrap gap-xs" aria-label="Active filters">
      {chips.map((c) => (
        <li key={c.label}>
          <Chip active onClick={c.remove} aria-label={`Remove filter ${c.label}`}>
            {c.label} <X className="h-3.5 w-3.5" aria-hidden />
          </Chip>
        </li>
      ))}
      <li>
        <button type="button" onClick={() => onChange({ ...EMPTY_FILTERS, sort: filters.sort })} className="label-upper h-9 px-xs text-primary hover:underline">
          Clear all
        </button>
      </li>
    </ul>
  );
}
