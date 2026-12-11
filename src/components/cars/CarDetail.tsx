"use client";

import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { CarGallery } from "./CarGallery";
import { EmiCalculator, FeaturesList, SimilarCars, SpecsGrid } from "./DetailParts";
import { EnquiryForm, TestDriveDialog } from "@/components/forms/EnquiryForms";
import { Breadcrumbs } from "@/components/layout/PageHeader";
import { StickyContactBar } from "@/components/layout/StickyContactBar";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Badge, Skeleton, StatusBadge } from "@/components/ui/misc";
import { useCars, useSettings } from "@/lib/use-store";
import { carTitle, formatPrice } from "@/lib/format";
import { Tween } from "@/components/motion/Odometer";
import { callLink, carWhatsappMessage, whatsappLink } from "@/lib/whatsapp";

function Block({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-[88px] border-t border-hairline pt-xl">
      <div data-reveal className="mb-lg">
        <span className="reveal-line mb-sm" aria-hidden />
        <h2 className="text-display-sm">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function DetailSkeleton() {
  return (
    <div className="mx-auto max-w-content px-md py-lg md:px-lg lg:px-xl" aria-busy="true">
      <Skeleton className="mb-lg h-4 w-48" />
      <div className="grid gap-xl lg:grid-cols-[1fr_380px]">
        <Skeleton className="aspect-[16/10] w-full" />
        <div className="space-y-md">
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-5 w-1/2" />
          <Skeleton className="h-10 w-1/3" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      </div>
    </div>
  );
}

function NotFoundCar() {
  return (
    <div className="mx-auto max-w-content px-md py-section text-center md:px-lg lg:px-xl">
      <p className="label-upper text-muted">404</p>
      <h1 className="mt-sm text-display-md">We couldn&apos;t find that car</h1>
      <p className="mx-auto mt-sm max-w-md text-body-md">It may have been sold or removed. Have a look at the other cars in our showroom.</p>
      <Button asChild className="mt-xl">
        <Link href="/cars">Browse cars</Link>
      </Button>
    </div>
  );
}

export function CarDetail({ slug }: { slug: string }) {
  const { cars, ready } = useCars();
  const settings = useSettings();
  if (!ready) return <DetailSkeleton />;
  const car = cars.find((c) => c.slug === slug);
  if (!car) return <NotFoundCar />;

  const title = carTitle(car);
  const waMessage = carWhatsappMessage(car);
  const sold = car.status === "Sold";

  return (
    <div className="pb-[72px] md:pb-0">
      {sold && (
        <div className="hero-fade bg-surface-dark text-white">
          <div className="mx-auto flex max-w-content flex-col gap-sm px-md py-md sm:flex-row sm:items-center sm:justify-between md:px-lg lg:px-xl">
            <p className="text-title-md">This car has been sold</p>
            <Button asChild variant="on-dark" size="sm">
              <a href="#similar">View similar cars</a>
            </Button>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-content px-md py-lg md:px-lg lg:px-xl">
        <Breadcrumbs crumbs={[{ label: "Home", href: "/" }, { label: "Buy Cars", href: "/cars" }, { label: title }]} className="hero-fade mb-lg" />

        <div className="grid gap-x-xxl gap-y-xl lg:grid-cols-[1fr_380px]">
          <div className="garage-door min-w-0 lg:col-start-1">
            <CarGallery images={car.images} alt={`${title} ${car.variant}`} />
          </div>

          {/* Title block + primary actions (sticky right column on desktop) */}
          <aside className="lg:sticky lg:top-[88px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
            <div className="hero-fade flex flex-wrap items-center gap-xs" style={{ ["--d" as string]: "200ms" }}>
              <StatusBadge status={car.status} />
              {car.featured && !sold && <Badge tone="primary">Featured</Badge>}
            </div>
            <h1 className="hero-fade mt-sm text-[28px] font-bold leading-[1.15] md:text-display-md" style={{ ["--d" as string]: "300ms" }}>
              {title}
            </h1>
            <p className="hero-fade mt-xxs text-title-md font-light text-body" style={{ ["--d" as string]: "400ms" }}>
              {car.variant}
            </p>
            <p className="hero-fade mt-lg text-display-md tabular-nums text-ink md:text-display-lg" style={{ ["--d" as string]: "500ms" }}>
              <Tween value={car.price} from={car.price * 0.4} duration={1600} format={formatPrice} />
            </p>
            <p className="hero-fade mt-xxs text-caption text-muted" style={{ ["--d" as string]: "600ms" }}>
              Price negotiable at showroom
            </p>

            {/* 1 column on phones, 2×2 on tablets, stacked again in the narrow desktop sidebar */}
            <div className="hero-fade mt-lg grid gap-sm sm:grid-cols-2 lg:grid-cols-1" style={{ ["--d" as string]: "700ms" }}>
              <Button asChild>
                <a href={callLink(settings.phone)}>
                  <Phone /> Call Now
                </a>
              </Button>
              <Button asChild variant="secondary">
                <a href={whatsappLink(settings.whatsapp, waMessage)} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon /> WhatsApp Enquiry
                </a>
              </Button>
              {!sold && <TestDriveDialog car={car} triggerClassName="w-full" />}
              <Button asChild variant="secondary" className={sold ? "sm:col-span-2 lg:col-span-1" : undefined}>
                <a href={settings.mapsLink} target="_blank" rel="noopener noreferrer">
                  <MapPin /> Get Directions
                </a>
              </Button>
            </div>
          </aside>

          <div className="min-w-0 space-y-xxl pt-lg lg:col-start-1">
            <Block title="Key Specifications">
              <SpecsGrid car={car} />
            </Block>
            <Block title="Features">
              <FeaturesList features={car.features} />
            </Block>
            <Block title="About this car">
              <p className="max-w-3xl text-body-md">{car.description}</p>
            </Block>
            {!sold && (
              <Block title="EMI Calculator">
                <EmiCalculator price={car.price} />
              </Block>
            )}
            <Block id="enquire" title="Enquire about this car">
              <EnquiryForm car={car} />
            </Block>
          </div>
        </div>

        <div id="similar" className="mt-xxl scroll-mt-[88px] border-t border-hairline pt-xl">
          <div data-reveal className="mb-lg">
            <span className="reveal-line mb-sm" aria-hidden />
            <h2 className="text-display-sm">Similar Cars</h2>
          </div>
          <SimilarCars car={car} cars={cars} />
          <Button asChild variant="secondary" className="mt-lg w-full sm:w-auto">
            <Link href={`/cars?body=${car.bodyType}`}>View all {car.bodyType} cars</Link>
          </Button>
        </div>
      </div>

      <StickyContactBar message={waMessage} />
    </div>
  );
}
