import type { Metadata } from "next";
import { Banknote, FileCheck2, Timer } from "lucide-react";
import { SellCarForm } from "@/components/forms/SellCarForm";
import { Breadcrumbs } from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "Sell Your Car in Pune",
  description: "Sell your used car in Pune at the right price. Quick valuation, instant payment and free RC transfer help from Chowdhary Trading Company, Pune Camp.",
  alternates: { canonical: "/sell" },
};

const BENEFITS = [
  { icon: Timer, title: "Quick valuation", text: "Share your car details and get a fair price, usually within a day." },
  { icon: Banknote, title: "Instant payment", text: "Once we agree on the price, you get paid on the spot." },
  { icon: FileCheck2, title: "Free RC transfer help", text: "We handle the RC transfer and loan closure paperwork for you." },
];

export default function SellPage() {
  return (
    <>
      <section className="bg-surface-dark text-on-dark">
        <div className="mx-auto max-w-content px-md py-xxl md:px-lg md:py-section lg:px-xl">
          <Breadcrumbs crumbs={[{ label: "Home", href: "/" }, { label: "Sell Your Car" }]} dark className="mb-lg" />
          <p className="label-upper text-on-dark-soft">Sell to us</p>
          <h1 className="mt-sm max-w-3xl text-[36px] font-bold leading-[1.1] text-white md:text-display-xl">Sell Your Car at the Right Price</h1>
          <p className="mt-md max-w-xl text-body-md text-on-dark-soft">No haggling with strangers and no endless calls. One visit, a fair offer, and payment on the spot.</p>
        </div>
      </section>

      <section className="section">
        <div className="mx-auto grid max-w-content gap-xxl px-md md:px-lg lg:grid-cols-[1fr_1.4fr] lg:px-xl">
          <div>
            <h2 className="text-display-md">Why sell to us</h2>
            <ul className="mt-xl divide-y divide-hairline border-y border-hairline">
              {BENEFITS.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-md py-lg">
                  <Icon className="mt-xxs h-7 w-7 shrink-0 text-primary" aria-hidden />
                  <div>
                    <h3 className="text-title-lg">{title}</h3>
                    <p className="mt-xxs text-body-md">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <SellCarForm />
        </div>
      </section>
    </>
  );
}
