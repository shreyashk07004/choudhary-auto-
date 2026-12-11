"use client";

import Link from "next/link";
import { useMemo } from "react";
import { MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { NAV_LINKS } from "./Header";
import { useCars, useSettings } from "@/lib/use-store";
import { callLink } from "@/lib/whatsapp";

const FALLBACK_BRANDS = ["Maruti Suzuki", "Hyundai", "Honda", "Tata", "Mahindra", "Toyota", "Kia"];

/** DESIGN.md footer: surface-soft, 4 columns → 1 on mobile, 64px vertical padding. */
export function Footer() {
  const s = useSettings();
  const { cars, ready } = useCars();
  const brands = useMemo(() => {
    if (!ready) return FALLBACK_BRANDS;
    return Array.from(new Set(cars.map((c) => c.brand))).sort().slice(0, 8);
  }, [cars, ready]);

  return (
    <footer className="bg-surface-soft text-body">
      <div className="mx-auto grid max-w-content grid-cols-2 gap-x-md gap-y-xl px-md py-xxl md:grid-cols-2 md:px-lg md:py-[64px] lg:grid-cols-4 lg:px-xl">
        <div className="col-span-2 md:col-span-1">
          <Logo />
          <p className="mt-md text-body-sm">{s.tagline}</p>
          <p className="mt-xs text-caption text-muted">Also known as {s.alsoKnownAs}</p>
        </div>
        <div>
          <h3 className="label-upper mb-md">Quick Links</h3>
          <ul className="space-y-sm text-body-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="tap-area hover:text-primary">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="label-upper mb-md">Popular Brands</h3>
          <ul className="space-y-sm text-body-sm">
            {brands.map((b) => (
              <li key={b}>
                <Link href={`/cars?brand=${encodeURIComponent(b)}`} className="tap-area hover:text-primary">
                  Used {b} cars
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="col-span-2 md:col-span-1">
          <h3 className="label-upper mb-md">Visit Us</h3>
          <p className="flex gap-xs text-body-sm">
            <MapPin className="mt-[3px] h-4 w-4 shrink-0 text-ink" aria-hidden />
            {s.address}
          </p>
          <a href={callLink(s.phone)} className="tap-area mt-sm flex items-center gap-xs text-body-sm hover:text-primary">
            <Phone className="h-4 w-4 text-ink" aria-hidden /> {s.phone}
          </a>
          <a href={s.mapsLink} target="_blank" rel="noopener noreferrer" className="tap-area label-upper mt-md inline-block text-ink hover:text-primary">
            Get Directions ›
          </a>
          <a href={s.olxLink} target="_blank" rel="noopener noreferrer" className="tap-area mt-md block w-fit text-caption text-muted hover:text-primary">
            Also find us on OLX ›
          </a>
        </div>
      </div>
      <div className="border-t border-hairline">
        <div className="mx-auto flex max-w-content flex-col gap-xs px-md py-lg text-body-sm text-muted sm:flex-row sm:items-center sm:justify-between md:px-lg lg:px-xl">
          <p>© {new Date().getFullYear()} {s.businessName}. All rights reserved.</p>
          <Link href="/admin/login" className="tap-area w-fit text-caption hover:text-ink">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
