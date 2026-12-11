import { BUDGETS } from "@/config/business";
import type { Car } from "@/types";

export type SortKey = "newest" | "price-asc" | "price-desc" | "km-asc" | "year-desc";

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "newest", label: "Newest listed" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "km-asc", label: "KM: low to high" },
  { value: "year-desc", label: "Year: newest first" },
];

export type CarFilters = {
  q: string;
  brands: string[];
  minPrice?: number;
  maxPrice?: number;
  bodyTypes: string[];
  fuels: string[];
  transmissions: string[];
  minYear?: number;
  maxKm?: number;
  firstOwner: boolean;
  showSold: boolean;
  sort: SortKey;
};

export const EMPTY_FILTERS: CarFilters = {
  q: "",
  brands: [],
  bodyTypes: [],
  fuels: [],
  transmissions: [],
  firstOwner: false,
  showSold: false,
  sort: "newest",
};

const list = (v: string | null) => (v ? v.split(",").filter(Boolean) : []);
const num = (v: string | null) => {
  if (v === null || v === "") return undefined;
  const n = Number(v);
  return Number.isFinite(n) ? n : undefined;
};

/** Parse URL query → filters. Supports `budget=5-8` shortcut from home page tiles. */
export function parseFilters(params: URLSearchParams): CarFilters {
  let minPrice = num(params.get("minPrice"));
  let maxPrice = num(params.get("maxPrice"));
  const budget = BUDGETS.find((b) => b.key === params.get("budget"));
  if (budget) {
    minPrice = budget.min || undefined;
    maxPrice = Number.isFinite(budget.max) ? budget.max : undefined;
  }
  const sort = params.get("sort") as SortKey | null;
  return {
    q: params.get("q") ?? "",
    brands: list(params.get("brand")),
    minPrice,
    maxPrice,
    bodyTypes: list(params.get("body")),
    fuels: list(params.get("fuel")),
    transmissions: list(params.get("transmission")),
    minYear: num(params.get("minYear")),
    maxKm: num(params.get("maxKm")),
    firstOwner: params.get("firstOwner") === "1",
    showSold: params.get("sold") === "1",
    sort: sort && SORT_OPTIONS.some((o) => o.value === sort) ? sort : "newest",
  };
}

/** Filters → URL query string (only non-default values). */
export function filtersToQuery(f: CarFilters): string {
  const p = new URLSearchParams();
  if (f.q) p.set("q", f.q);
  if (f.brands.length) p.set("brand", f.brands.join(","));
  if (f.minPrice !== undefined) p.set("minPrice", String(f.minPrice));
  if (f.maxPrice !== undefined) p.set("maxPrice", String(f.maxPrice));
  if (f.bodyTypes.length) p.set("body", f.bodyTypes.join(","));
  if (f.fuels.length) p.set("fuel", f.fuels.join(","));
  if (f.transmissions.length) p.set("transmission", f.transmissions.join(","));
  if (f.minYear !== undefined) p.set("minYear", String(f.minYear));
  if (f.maxKm !== undefined) p.set("maxKm", String(f.maxKm));
  if (f.firstOwner) p.set("firstOwner", "1");
  if (f.showSold) p.set("sold", "1");
  if (f.sort !== "newest") p.set("sort", f.sort);
  return p.toString();
}

export function applyFilters(cars: Car[], f: CarFilters): Car[] {
  const q = f.q.trim().toLowerCase();
  const out = cars.filter((c) => {
    if (!f.showSold && c.status === "Sold") return false;
    if (q && !`${c.brand} ${c.model} ${c.variant}`.toLowerCase().includes(q)) return false;
    if (f.brands.length && !f.brands.includes(c.brand)) return false;
    if (f.minPrice !== undefined && c.price < f.minPrice) return false;
    if (f.maxPrice !== undefined && c.price > f.maxPrice) return false;
    if (f.bodyTypes.length && !f.bodyTypes.includes(c.bodyType)) return false;
    if (f.fuels.length && !f.fuels.includes(c.fuel)) return false;
    if (f.transmissions.length && !f.transmissions.includes(c.transmission)) return false;
    if (f.minYear !== undefined && c.year < f.minYear) return false;
    if (f.maxKm !== undefined && c.kmDriven > f.maxKm) return false;
    if (f.firstOwner && c.owners !== 1) return false;
    return true;
  });
  const sorters: Record<SortKey, (a: Car, b: Car) => number> = {
    newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
    "price-asc": (a, b) => a.price - b.price,
    "price-desc": (a, b) => b.price - a.price,
    "km-asc": (a, b) => a.kmDriven - b.kmDriven,
    "year-desc": (a, b) => b.year - a.year,
  };
  return out.sort(sorters[f.sort]);
}

export function countActiveFilters(f: CarFilters): number {
  return (
    (f.q ? 1 : 0) +
    f.brands.length +
    (f.minPrice !== undefined || f.maxPrice !== undefined ? 1 : 0) +
    f.bodyTypes.length +
    f.fuels.length +
    f.transmissions.length +
    (f.minYear !== undefined ? 1 : 0) +
    (f.maxKm !== undefined ? 1 : 0) +
    (f.firstOwner ? 1 : 0) +
    (f.showSold ? 1 : 0)
  );
}

export function similarCars(car: Car, all: Car[], limit = 4): Car[] {
  return all
    .filter((c) => c.id !== car.id && c.status !== "Sold")
    .filter((c) => c.bodyType === car.bodyType || Math.abs(c.price - car.price) <= car.price * 0.25)
    .sort((a, b) => Math.abs(a.price - car.price) - Math.abs(b.price - car.price))
    .slice(0, limit);
}
