import type { Car } from "@/types";
import { formatPrice } from "./format";

/** Keep only digits; add the 91 country code for 10-digit Indian numbers. */
export function normalizeWhatsapp(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  if (digits.length === 12 && digits.startsWith("91")) return digits;
  if (digits.length === 11 && digits.startsWith("0")) return `91${digits.slice(1)}`;
  return digits;
}

export function whatsappLink(number: string, text?: string): string {
  const base = `https://wa.me/${normalizeWhatsapp(number)}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function callLink(phone: string): string {
  const digits = phone.replace(/[^\d+]/g, "");
  return `tel:${digits.startsWith("+") ? digits : `+${normalizeWhatsapp(digits)}`}`;
}

export const GENERAL_WA_MESSAGE = "Hi, I found you on your website and want to know about your cars.";

export function carWhatsappMessage(car: Car): string {
  return `Hi, I'm interested in the ${car.year} ${car.brand} ${car.model} ${car.variant} listed at ${formatPrice(car.price)}. Is it available?`;
}
