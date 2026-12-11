"use client";

import Link from "next/link";
import { use } from "react";
import { AdminPageHeader } from "@/components/admin/AdminShell";
import { CarForm } from "@/components/admin/CarForm";
import { Breadcrumbs } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/misc";
import { useCars } from "@/lib/use-store";
import { carTitle } from "@/lib/format";

export default function EditCarPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { cars, ready } = useCars();
  const car = cars.find((c) => c.id === id);

  if (!ready) return <Skeleton className="h-96 w-full max-w-5xl" />;
  if (!car) {
    return (
      <div className="max-w-xl border border-hairline bg-canvas p-xl text-center">
        <h1 className="text-display-sm">Car not found</h1>
        <p className="mt-xs text-body-md text-muted">It may have been deleted.</p>
        <Button asChild className="mt-lg">
          <Link href="/admin/cars">Back to cars</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl">
      <Breadcrumbs crumbs={[{ label: "Cars", href: "/admin/cars" }, { label: carTitle(car) }]} className="mb-md" />
      <AdminPageHeader title={`Edit ${carTitle(car)}`} description="Fields marked * are required." />
      {/* key: re-mount the form if a different car loads */}
      <CarForm key={car.id} car={car} />
    </div>
  );
}
