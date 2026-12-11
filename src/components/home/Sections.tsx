"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import {
  BadgeCheck,
  Banknote,
  CarFront,
  FileCheck2,
  IndianRupee,
  KeyRound,
  MapPin,
  Repeat,
  Scale,
  ShieldCheck,
} from "lucide-react";
import { CarCard, CarCardSkeleton } from "@/components/cars/CarCard";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/misc";
import { cn } from "@/lib/utils";
import { BUDGETS } from "@/config/business";
import { BODY_TYPES, type BodyType } from "@/types";
import { useCars } from "@/lib/use-store";
import { CountUp } from "@/components/motion/Odometer";
import { RoadSteps } from "@/components/motion/RoadSteps";

const Container = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`mx-auto max-w-content px-md md:px-lg lg:px-xl ${className}`}>{children}</div>
);

/* 2. Trust strip */
const TRUST = [
  { icon: ShieldCheck, label: "Quality Checked Cars" },
  { icon: Banknote, label: "Easy Loan Assistance" },
  { icon: FileCheck2, label: "RC Transfer Support" },
  { icon: Scale, label: "Fair Price Valuation" },
];

export function TrustStrip() {
  return (
    <section className="border-b border-hairline bg-canvas" aria-label="Why buy from us">
      <Container className="grid grid-cols-2 lg:grid-cols-4">
        {TRUST.map(({ icon: Icon, label }, i) => (
          <div
            key={label}
            data-reveal="left"
            className={`flex items-center gap-sm py-lg ${i % 2 === 1 ? "pl-md" : ""} ${i < 2 ? "border-b border-hairline lg:border-b-0" : ""} ${i % 2 === 0 ? "border-r border-hairline" : "lg:border-r"} lg:pl-lg ${i === 3 ? "lg:border-r-0" : ""}`}
          >
            <Icon className="h-6 w-6 shrink-0 text-primary" aria-hidden />
            <span className="text-title-sm text-ink">{label}</span>
          </div>
        ))}
      </Container>
    </section>
  );
}

/* 3. Featured cars */
export function FeaturedCars() {
  const { cars, ready } = useCars();
  const featured = useMemo(() => cars.filter((c) => c.featured && c.status !== "Sold"), [cars]);
  if (ready && featured.length === 0) return null;
  return (
    <section className="section bg-canvas">
      <Container>
        <SectionHeading
          eyebrow="Hand-picked"
          title="Featured Cars"
          description="Our best picks this week, inspected and ready for a test drive."
          action={
            <Button asChild variant="secondary" className="hidden md:inline-flex">
              <Link href="/cars">View All Cars</Link>
            </Button>
          }
        />
        {/* Horizontal scroll carousel on mobile, grid from tablet up */}
        <div className="no-scrollbar -mx-md flex snap-x snap-mandatory scroll-px-md gap-md overflow-x-auto px-md sm:mx-0 sm:scroll-px-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
          {!ready
            ? Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="w-[85%] shrink-0 snap-start sm:w-auto">
                  <CarCardSkeleton />
                </div>
              ))
            : featured.map((c, i) => (
                <div key={c.id} data-reveal className="w-[85%] shrink-0 snap-start sm:w-auto">
                  <CarCard car={c} priority={i < 2} className="h-full" />
                </div>
              ))}
        </div>
        <Button asChild variant="secondary" className="mt-xl w-full md:hidden">
          <Link href="/cars">View All Cars</Link>
        </Button>
      </Container>
    </section>
  );
}

/* 4. Browse by budget */
export function BrowseByBudget() {
  const { cars, ready } = useCars();
  const tiles = BUDGETS;
  return (
    <section className="section bg-surface-soft">
      <Container>
        <SectionHeading eyebrow="Shop by budget" title="Browse by Budget" />
        <div className="grid grid-cols-2 gap-px bg-hairline sm:grid-cols-3 lg:grid-cols-6">
          {tiles.map((b) => {
            const count = cars.filter((c) => c.status !== "Sold" && c.price >= b.min && c.price < b.max).length;
            return (
              <Link key={b.key} href={`/cars?budget=${b.key}`} data-reveal="scale" className="fill-up group flex flex-col justify-between gap-lg bg-canvas p-lg">
                <IndianRupee className="h-6 w-6 text-primary transition-transform duration-500 group-hover:-translate-y-1 group-hover:text-white" aria-hidden />
                <div>
                  <p className="text-title-lg text-ink transition-colors group-hover:text-white">{b.label}</p>
                  <p className="mt-xxs text-caption text-muted group-hover:text-on-dark-soft">{ready ? (
                      <>
                        <CountUp value={count} /> car{count === 1 ? "" : "s"}
                      </>
                    ) : (
                      "\u00a0"
                    )}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

/* 5. Browse by body type */
const BODY_IMAGES: Record<BodyType, string> = {
  Hatchback: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=70&auto=format&fit=crop",
  Sedan: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&q=70&auto=format&fit=crop",
  SUV: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=70&auto=format&fit=crop",
  MUV: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=800&q=70&auto=format&fit=crop",
  Luxury: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=70&auto=format&fit=crop",
};

export function BrowseByBodyType() {
  return (
    <section className="section bg-canvas">
      <Container>
        <SectionHeading eyebrow="Shop by type" title="Browse by Body Type" />
        <div className="grid grid-cols-2 gap-md md:grid-cols-6 lg:grid-cols-5">
          {BODY_TYPES.map((t, i) => {
            const lastOdd = i === BODY_TYPES.length - 1 && BODY_TYPES.length % 2 === 1; // full row on phones
            const tabletWide = i >= 3; // second tablet row: 2 tiles of 3 columns
            return (
            <Link
              key={t}
              href={`/cars?body=${t}`}
              data-reveal
              className={cn("group block lg:col-span-1", lastOdd && "col-span-2", tabletWide ? "md:col-span-3" : "md:col-span-2")}
            >
              <div
                className={cn(
                  "shine relative overflow-hidden bg-surface-card lg:aspect-[16/10]",
                  lastOdd ? "aspect-[33/10]" : "aspect-[16/10]",
                  tabletWide ? "md:aspect-[24/10]" : "md:aspect-[16/10]",
                )}
              >
                <Image src={BODY_IMAGES[t]} alt={`${t} cars`} fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 20vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
                <span className="absolute bottom-0 left-0 h-[3px] w-full origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100" aria-hidden />
              </div>
              <p className="mt-sm text-title-md text-ink group-hover:text-primary">{t}</p>
              <p className="label-upper mt-xxs text-muted group-hover:text-primary">
                View {t} <span className="nudge">›</span>
              </p>
            </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

/* 6. Browse by brand */
export function BrowseByBrand() {
  const { cars, ready } = useCars();
  const brands = useMemo(() => {
    const map = new Map<string, number>();
    cars.filter((c) => c.status !== "Sold").forEach((c) => map.set(c.brand, (map.get(c.brand) ?? 0) + 1));
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [cars]);
  if (ready && brands.length === 0) return null;
  return (
    <section className="section border-t border-hairline bg-canvas">
      <Container>
        <SectionHeading eyebrow="Shop by brand" title="Browse by Brand" />
        <div className="hairline-grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
          {brands.map(([name, count]) => (
            <Link key={name} href={`/cars?brand=${encodeURIComponent(name)}`} data-reveal className="group flex items-center justify-between bg-canvas p-lg transition-colors hover:bg-surface-soft">
              <span>
                <span className="block text-title-md text-ink group-hover:text-primary">{name}</span>
                <span className="text-caption text-muted">
                  {count} car{count === 1 ? "" : "s"} available
                </span>
              </span>
              <span className="nudge text-title-md text-muted group-hover:text-primary" aria-hidden>
                ›
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* 7. Why choose us */
const WHY = [
  { icon: BadgeCheck, title: "Inspected Cars", text: "Every car is checked for engine, body, and documents before we list it." },
  { icon: IndianRupee, title: "Transparent Pricing", text: "Clear prices with no hidden charges. What you see is what you discuss." },
  { icon: Banknote, title: "Loan & Finance Help", text: "We help you get a car loan from leading banks and NBFCs, quickly." },
  { icon: FileCheck2, title: "Paperwork & RC Transfer", text: "We handle the RC transfer, NOC, and insurance transfer for you." },
  { icon: Repeat, title: "Exchange Your Old Car", text: "Bring your current car and upgrade. We give a fair exchange value." },
  { icon: MapPin, title: "Heart of Pune Camp", text: "Easy to reach, near Lashkar Police Station. Drop in any day." },
];

export function WhyChooseUs() {
  return (
    <section className="section bg-surface-soft">
      <Container>
        <SectionHeading eyebrow="Why Chowdhary" title="Why Choose Us" description="Buying a used car should feel safe. Here is how we make it simple." />
        <div className="grid gap-px bg-hairline sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map(({ icon: Icon, title, text }) => (
            <div key={title} data-reveal className="group relative overflow-hidden bg-canvas p-lg">
              <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100" aria-hidden />
              <Icon className="h-7 w-7 text-primary transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110" aria-hidden />
              <h3 className="mt-md text-title-md">{title}</h3>
              <p className="mt-xs text-body-sm">{text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* 8. How it works */
const STEPS = [
  { icon: CarFront, title: "Browse cars online", text: "Shortlist cars on our website and check photos, specs and price." },
  { icon: KeyRound, title: "Visit & test drive", text: "Come to our Pune Camp showroom and take the car for a drive." },
  { icon: FileCheck2, title: "Drive home", text: "Finalise the deal and drive home with complete paperwork." },
];

export function HowItWorks() {
  return (
    <section className="section bg-canvas">
      <Container>
        <SectionHeading eyebrow="Simple process" title="How It Works" />
        <RoadSteps steps={STEPS.map(({ title, text }) => ({ title, text }))} />
      </Container>
    </section>
  );
}

/* 9. Sell your car banner (cta-band-photo, dark) */
export function SellBanner() {
  return (
    <section className="relative overflow-hidden bg-surface-dark text-on-dark">
      <Image
        src="https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=1600&q=70&auto=format&fit=crop"
        alt=""
        fill
        sizes="100vw"
        data-parallax="0.18"
        className="scale-[1.15] object-cover opacity-25"
      />
      <Container className="relative py-xxl text-center md:py-section">
        <p className="label-upper text-on-dark-soft">Sell your car</p>
        <h2 data-reveal className="mx-auto mt-sm max-w-2xl text-display-md text-white md:text-display-lg">Want to sell your car? Get a fair price quickly.</h2>
        <p className="mx-auto mt-md max-w-xl text-body-md text-on-dark-soft">Free inspection, instant payment, and we take care of the RC transfer.</p>
        <Button asChild variant="on-dark" className="mt-xl">
          <Link href="/sell">Get a Valuation</Link>
        </Button>
      </Container>
    </section>
  );
}

/* 10. Testimonials */
// PLACEHOLDER — replace with real customer reviews before launch
const TESTIMONIALS = [
  { name: "Amit", area: "Wanowrie", text: "Bought a Honda City here. The car was exactly as shown on the website, and the RC transfer was done within two weeks." },
  { name: "Farhan", area: "Kondhwa", text: "Very honest people. They explained everything clearly and helped me get a car loan without running around." },
  { name: "Priya", area: "Koregaon Park", text: "Sold my old hatchback and bought an SUV on the same day. Fair exchange value and quick paperwork." },
];

export function Testimonials() {
  return (
    <section className="section bg-canvas">
      <Container>
        <SectionHeading eyebrow="Customer stories" title="What Our Customers Say" />
        <div className="grid gap-md md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} data-reveal className="group flex flex-col border border-hairline bg-surface-card p-lg transition-colors duration-300 hover:border-ink">
              <span className="inline-block origin-bottom-left text-display-lg leading-none text-primary transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-125" aria-hidden>
                &ldquo;
              </span>
              <blockquote className="mt-xs flex-1 text-body-md text-body-strong">{t.text}</blockquote>
              <figcaption className="mt-lg border-t border-hairline pt-md">
                <span className="text-title-sm text-ink">{t.name}</span>
                <span className="text-body-sm text-muted"> · {t.area}, Pune</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
