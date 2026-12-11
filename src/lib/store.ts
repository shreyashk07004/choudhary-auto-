/**
 * The ONLY module that reads or writes data.
 * Demo mode: localStorage. To go to production, swap these function bodies
 * for Supabase (or any DB) calls; the UI won't need to change.
 */
import seed from "@/data/seed-cars.json";
import { BUSINESS } from "@/config/business";
import type { Car, Enquiry, EnquiryStatus, Settings } from "@/types";
import { carSlug } from "./format";
import { uid } from "./utils";

const KEYS = {
  cars: "ctc_cars_v1",
  enquiries: "ctc_enquiries_v1",
  settings: "ctc_settings_v1",
} as const;

const CHANGE_EVENT = "ctc-store-change";

const isBrowser = () => typeof window !== "undefined" && typeof window.localStorage !== "undefined";

function read<T>(key: string, fallback: T): T {
  if (!isBrowser()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    if (err instanceof DOMException && (err.name === "QuotaExceededError" || err.code === 22)) {
      throw new Error("Browser storage is full. Remove some photos or use image URLs instead.");
    }
    throw err;
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function ensureSeeded(): void {
  if (!isBrowser()) return;
  if (window.localStorage.getItem(KEYS.cars) === null) {
    window.localStorage.setItem(KEYS.cars, JSON.stringify(seed.cars));
  }
  if (window.localStorage.getItem(KEYS.enquiries) === null) {
    window.localStorage.setItem(KEYS.enquiries, JSON.stringify(seed.enquiries));
  }
}

/** Subscribe to any data change (this tab or other tabs). Returns unsubscribe. */
export function subscribe(callback: () => void): () => void {
  if (!isBrowser()) return () => {};
  const onStorage = (e: StorageEvent) => {
    if (!e.key || Object.values(KEYS).includes(e.key as (typeof KEYS)[keyof typeof KEYS])) callback();
  };
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", onStorage);
  };
}

/* ---------------- Cars ---------------- */

export function getCars(): Car[] {
  ensureSeeded();
  return read<Car[]>(KEYS.cars, seed.cars as Car[]);
}

export function getCarById(id: string): Car | undefined {
  return getCars().find((c) => c.id === id);
}

export function getCarBySlug(slug: string): Car | undefined {
  return getCars().find((c) => c.slug === slug);
}

function uniqueSlug(base: string, cars: Car[], ignoreId?: string): string {
  let slug = base;
  let i = 2;
  while (cars.some((c) => c.slug === slug && c.id !== ignoreId)) slug = `${base}-${i++}`;
  return slug;
}

export function addCar(data: Omit<Car, "id" | "slug" | "createdAt">): Car {
  const cars = getCars();
  const car: Car = {
    ...data,
    id: uid("car"),
    slug: uniqueSlug(carSlug(data), cars),
    createdAt: new Date().toISOString(),
  };
  write(KEYS.cars, [car, ...cars]);
  return car;
}

export function updateCar(id: string, data: Partial<Omit<Car, "id" | "createdAt">>): Car | undefined {
  const cars = getCars();
  const idx = cars.findIndex((c) => c.id === id);
  if (idx === -1) return undefined;
  const merged: Car = { ...cars[idx], ...data };
  merged.slug = uniqueSlug(carSlug(merged), cars, id);
  cars[idx] = merged;
  write(KEYS.cars, cars);
  return merged;
}

export function deleteCar(id: string): void {
  write(
    KEYS.cars,
    getCars().filter((c) => c.id !== id),
  );
}

/* ---------------- Enquiries ---------------- */

export function getEnquiries(): Enquiry[] {
  ensureSeeded();
  const list = read<Enquiry[]>(KEYS.enquiries, seed.enquiries as Enquiry[]);
  return [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function addEnquiry(data: Omit<Enquiry, "id" | "status" | "createdAt">): Enquiry {
  const enquiry: Enquiry = { ...data, id: uid("enq"), status: "New", createdAt: new Date().toISOString() };
  write(KEYS.enquiries, [enquiry, ...getEnquiries()]);
  return enquiry;
}

export function updateEnquiryStatus(id: string, status: EnquiryStatus): void {
  write(
    KEYS.enquiries,
    getEnquiries().map((e) => (e.id === id ? { ...e, status } : e)),
  );
}

export function deleteEnquiry(id: string): void {
  write(
    KEYS.enquiries,
    getEnquiries().filter((e) => e.id !== id),
  );
}

/* ---------------- Settings ---------------- */

export function getSettings(): Settings {
  return { ...BUSINESS, ...read<Partial<Settings>>(KEYS.settings, {}) };
}

export function updateSettings(data: Partial<Settings>): Settings {
  const next = { ...getSettings(), ...data };
  write(KEYS.settings, next);
  return next;
}

/* ---------------- Demo ---------------- */

export function resetDemoData(): void {
  if (!isBrowser()) return;
  window.localStorage.setItem(KEYS.cars, JSON.stringify(seed.cars));
  window.localStorage.setItem(KEYS.enquiries, JSON.stringify(seed.enquiries));
  window.localStorage.removeItem(KEYS.settings);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/* ---------------- Admin session (demo) ---------------- */

const SESSION_KEY = "ctc_admin_session";

export function isAdminLoggedIn(): boolean {
  return isBrowser() && window.localStorage.getItem(SESSION_KEY) === "1";
}

export function setAdminSession(loggedIn: boolean): void {
  if (!isBrowser()) return;
  if (loggedIn) window.localStorage.setItem(SESSION_KEY, "1");
  else window.localStorage.removeItem(SESSION_KEY);
}
