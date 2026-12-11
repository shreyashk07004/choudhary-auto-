const inr = new Intl.NumberFormat("en-IN");

/** ₹11.50 Lakh · ₹85,000 · ₹1.25 Crore */
export function formatPrice(value: number): string {
  if (!Number.isFinite(value) || value < 0) return "₹0";
  if (value >= 1_00_00_000) return `₹${(value / 1_00_00_000).toFixed(2)} Crore`;
  if (value >= 1_00_000) return `₹${(value / 1_00_000).toFixed(2)} Lakh`;
  return `₹${inr.format(Math.round(value))}`;
}

/** Full rupee amount with Indian grouping, e.g. ₹11,50,000 */
export function formatRupees(value: number): string {
  return `₹${inr.format(Math.round(value))}`;
}

/** 45,000 km */
export function formatKm(value: number): string {
  return `${inr.format(Math.round(value))} km`;
}

export function ordinal(n: number): string {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return `${n}${s[(v - 20) % 10] || s[v] || s[0]}`;
}

/** "1st Owner" */
export function formatOwners(n: number): string {
  return `${ordinal(n)} Owner`;
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export function formatDateTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/\+/g, " plus ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Slug from year + brand + model + variant */
export function carSlug(c: { year: number; brand: string; model: string; variant: string }): string {
  return slugify(`${c.year} ${c.brand} ${c.model} ${c.variant}`);
}

export function carTitle(c: { year: number; brand: string; model: string }): string {
  return `${c.year} ${c.brand} ${c.model}`;
}

/** Standard EMI formula. rate is annual %, tenure in years. */
export function calcEmi(principal: number, annualRate: number, years: number): number {
  const n = Math.round(years * 12);
  if (principal <= 0 || n <= 0) return 0;
  const r = annualRate / 12 / 100;
  if (r === 0) return principal / n;
  const f = Math.pow(1 + r, n);
  return (principal * r * f) / (f - 1);
}
