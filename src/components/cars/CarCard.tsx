"use client";

import Link from "next/link";
import { CarImage } from "./CarImage";
import { Badge, Skeleton, StatusBadge } from "@/components/ui/misc";
import { WhatsAppIcon } from "@/components/ui/icons";
import type { Car } from "@/types";
import { carTitle, formatKm, formatOwners, formatPrice } from "@/lib/format";
import { carWhatsappMessage, whatsappLink } from "@/lib/whatsapp";
import { useSettings } from "@/lib/use-store";
import { cn } from "@/lib/utils";

/**
 * DESIGN.md inventory-card: white plate, 0px radius, photo on surface-card at 16:10,
 * title-sm name, UPPERCASE text link. No shadow; hairline border keeps cards separate on white.
 */
export function CarCard({ car, priority, className }: { car: Car; priority?: boolean; className?: string }) {
  const settings = useSettings();
  const sold = car.status === "Sold";
  const href = `/cars/${car.slug}`;
  const title = carTitle(car);
  const specs = [String(car.year), formatKm(car.kmDriven), car.fuel, car.transmission, formatOwners(car.owners)];

  return (
    <article
      data-tilt
      className={cn("tilt-card group relative flex flex-col border border-hairline bg-canvas hover:border-ink", sold && "opacity-60 grayscale", className)}
    >
      <div className="shine relative aspect-[16/10] overflow-hidden bg-surface-card">
        <CarImage src={car.images[0]} alt={`${title} ${car.variant}`} priority={priority} className="transition-transform duration-700 ease-out group-hover:scale-[1.07]" />
        <span className="absolute bottom-0 left-0 z-[1] h-[3px] w-full origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100" aria-hidden />
        <div className="absolute left-sm top-sm flex gap-xxs">
          {car.featured && !sold && <Badge tone="primary">Featured</Badge>}
          {car.status !== "Available" && <StatusBadge status={car.status} />}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-md">
        <h3 className="text-title-sm text-ink">
          {/* Stretched link: the whole card opens the detail page */}
          <Link href={href} className="after:absolute after:inset-0 after:content-['']">
            {title}
          </Link>
        </h3>
        <p className="text-body-sm text-muted">{car.variant}</p>
        <ul className="mt-sm flex flex-wrap gap-x-xs gap-y-xxs text-caption text-body" aria-label="Key specs">
          {specs.map((s, i) => (
            <li key={i} className="flex items-center gap-xs">
              {i > 0 && <span className="text-muted-soft" aria-hidden>•</span>}
              {s}
            </li>
          ))}
        </ul>
        <p className="mt-md text-display-sm text-ink transition-colors duration-300 group-hover:text-primary">{formatPrice(car.price)}</p>
        <div className="relative z-10 mt-md flex items-center justify-between gap-sm border-t border-hairline pt-sm">
          <Link href={href} className="label-upper inline-flex min-h-11 items-center text-ink hover:text-primary">
            View Details&nbsp;<span className="nudge">›</span>
          </Link>
          <a
            href={whatsappLink(settings.whatsapp, carWhatsappMessage(car))}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`WhatsApp about ${title}`}
            className="inline-flex h-10 w-10 items-center justify-center border border-hairline-strong text-ink transition-colors hover:border-primary hover:bg-primary hover:text-white"
          >
            <WhatsAppIcon className="h-5 w-5" />
          </a>
        </div>
      </div>
    </article>
  );
}

export function CarCardSkeleton() {
  return (
    <div className="border border-hairline bg-canvas" aria-hidden>
      <Skeleton className="aspect-[16/10] w-full" />
      <div className="space-y-sm p-md">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-7 w-1/3" />
      </div>
    </div>
  );
}

export function CarGrid({ cars, loading, skeletons = 6, className }: { cars: Car[]; loading?: boolean; skeletons?: number; className?: string }) {
  return (
    <div className={cn("grid grid-cols-1 gap-md sm:grid-cols-2 lg:grid-cols-3", className)}>
      {loading
        ? Array.from({ length: skeletons }).map((_, i) => <CarCardSkeleton key={i} />)
        : cars.map((c, i) => (
            <div key={c.id} data-reveal>
              <CarCard car={c} priority={i < 3} className="h-full" />
            </div>
          ))}
    </div>
  );
}
