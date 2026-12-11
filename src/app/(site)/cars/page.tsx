import type { Metadata } from "next";
import { Suspense } from "react";
import { Inventory } from "@/components/cars/Inventory";
import { CarGrid } from "@/components/cars/CarCard";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "Buy Used Cars in Pune",
  description:
    "Browse inspected used cars in Pune Camp. Filter by brand, budget, body type, fuel and more. Hatchbacks, sedans, SUVs and luxury cars at honest prices.",
  alternates: { canonical: "/cars" },
};

export default function CarsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Inventory"
        title="Buy Used Cars"
        description="Every car is inspected before it is listed. Call or WhatsApp us about any car."
        crumbs={[{ label: "Home", href: "/" }, { label: "Buy Cars" }]}
      />
      <Suspense
        fallback={
          <div className="mx-auto max-w-content px-md pb-section md:px-lg lg:px-xl">
            <CarGrid cars={[]} loading />
          </div>
        }
      >
        <Inventory />
      </Suspense>
    </>
  );
}
