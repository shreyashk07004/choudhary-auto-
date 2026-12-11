import type { Metadata } from "next";
import Image from "next/image";
import { Banknote, CarFront, FileCheck2, Repeat, Tag } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ShowroomSection } from "@/components/home/ShowroomSection";

export const metadata: Metadata = {
  title: "About Us",
  description: "Chowdhary Trading Company (Chowdhary Automobiles) is a trusted used-car dealer in Pune Camp. We buy, sell and exchange pre-owned cars.",
  alternates: { canonical: "/about" },
};

const OFFER = [
  { icon: CarFront, title: "Buy", text: "Inspected pre-owned hatchbacks, sedans, SUVs and luxury cars." },
  { icon: Tag, title: "Sell", text: "A fair offer for your car, with payment on the spot." },
  { icon: Repeat, title: "Exchange", text: "Trade in your current car and upgrade in one visit." },
  { icon: Banknote, title: "Finance help", text: "Loan assistance through leading banks and NBFCs." },
  { icon: FileCheck2, title: "Paperwork", text: "RC transfer, NOC and insurance transfer handled for you." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About us" title="Honest used cars, right in Pune Camp" crumbs={[{ label: "Home", href: "/" }, { label: "About" }]} />

      <section className="pb-xxl md:pb-section">
        <div className="mx-auto grid max-w-content gap-xxl px-md md:px-lg lg:grid-cols-2 lg:px-xl">
          {/* PLACEHOLDER — replace with the real story of the dealership before launch */}
          <div className="space-y-md text-body-md text-body">
            <p className="text-title-md font-light text-body-strong">
              Chowdhary Trading Company, also known as Chowdhary Automobiles, helps Pune families buy and sell pre-owned cars with confidence.
            </p>
            <p>
              Our showroom sits in the heart of Pune Camp, near Lashkar Police Station. Every car we sell is checked for its engine, body and documents before it goes on display, and we tell you plainly about its history.
            </p>
            <p>
              Whether you want your first car, a bigger car for the family, or a fair price for the car you have now, we keep the process simple: clear prices, quick paperwork, and people you can call any time.
            </p>
          </div>
          {/* PLACEHOLDER — replace with a real photo of the showroom */}
          <div className="relative aspect-[16/10] bg-surface-card">
            <Image
              src="https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=1200&q=70&auto=format&fit=crop"
              alt="Cars on display at the showroom (placeholder photo)"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <span className="absolute bottom-sm left-sm bg-surface-dark/85 px-xs py-xxs text-caption text-white">Showroom photo coming soon</span>
          </div>
        </div>
      </section>

      <section className="section bg-surface-soft">
        <div className="mx-auto max-w-content px-md md:px-lg lg:px-xl">
          <p className="label-upper mb-xs text-muted">Services</p>
          <h2 className="text-display-md md:text-display-lg">What we offer</h2>
          <div className="mt-xl grid gap-px bg-hairline sm:grid-cols-2 sm:[&>*:last-child:nth-child(odd)]:col-span-2 lg:grid-cols-5 lg:[&>*:last-child:nth-child(odd)]:col-span-1">
            {OFFER.map(({ icon: Icon, title, text }) => (
              <div key={title} className="bg-canvas p-lg">
                <Icon className="h-7 w-7 text-primary" aria-hidden />
                <h3 className="mt-md text-title-lg">{title}</h3>
                <p className="mt-xs text-body-sm">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ShowroomSection className="bg-canvas" />
    </>
  );
}
