"use client";

import Link from "next/link";
import { useMemo } from "react";
import { Plus } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/AdminShell";
import { CarImage } from "@/components/cars/CarImage";
import { Button } from "@/components/ui/button";
import { EnquiryStatusBadge, Skeleton, StatusBadge } from "@/components/ui/misc";
import { useCars, useEnquiries } from "@/lib/use-store";
import { carTitle, formatDateTime, formatPrice } from "@/lib/format";

function StatCard({ label, value, href, highlight, className = "" }: { label: string; value: number | string; href: string; highlight?: boolean; className?: string }) {
  return (
    <Link href={href} className={`${className} block p-md transition-colors sm:p-lg ${highlight ? "bg-primary text-white hover:bg-primary-active" : "bg-canvas hover:bg-surface-card"}`}>
      <p className={`label-upper ${highlight ? "text-white/80" : "text-muted"}`}>{label}</p>
      <p className={`mt-sm text-display-md ${highlight ? "text-white" : "text-ink"}`}>{value}</p>
    </Link>
  );
}

export default function DashboardPage() {
  const { cars, ready } = useCars();
  const { enquiries } = useEnquiries();
  const stats = useMemo(
    () => ({
      total: cars.length,
      available: cars.filter((c) => c.status === "Available").length,
      booked: cars.filter((c) => c.status === "Booked").length,
      sold: cars.filter((c) => c.status === "Sold").length,
      newEnq: enquiries.filter((e) => e.status === "New").length,
    }),
    [cars, enquiries],
  );
  const carById = useMemo(() => new Map(cars.map((c) => [c.id, c])), [cars]);
  const recentCars = useMemo(() => [...cars].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5), [cars]);

  return (
    <>
      <AdminPageHeader
        title="Dashboard"
        description="Here's how your showroom looks today."
        action={
          <Button asChild size="lg" className="w-full sm:w-auto">
            <Link href="/admin/cars/new">
              <Plus /> Add New Car
            </Link>
          </Button>
        }
      />

      <div className="grid grid-cols-2 gap-px border border-hairline bg-hairline md:grid-cols-5">
        {!ready ? (
          Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-[112px]" />)
        ) : (
          <>
            <StatCard label="Total cars" value={stats.total} href="/admin/cars" />
            <StatCard label="Available" value={stats.available} href="/admin/cars?status=Available" />
            <StatCard label="Booked" value={stats.booked} href="/admin/cars?status=Booked" />
            <StatCard label="Sold" value={stats.sold} href="/admin/cars?status=Sold" />
            <StatCard label="New enquiries" value={stats.newEnq} href="/admin/enquiries" highlight={stats.newEnq > 0} className="col-span-2 md:col-span-1" />
          </>
        )}
      </div>

      <div className="mt-xl grid grid-cols-1 gap-xl xl:grid-cols-2">
        <section className="min-w-0 border border-hairline bg-canvas">
          <div className="flex items-center justify-between gap-md border-b border-hairline px-md py-xs sm:px-lg">
            <h2 className="text-title-lg">Recent enquiries</h2>
            <Link href="/admin/enquiries" className="label-upper inline-flex min-h-11 shrink-0 items-center whitespace-nowrap text-primary">
              View all ›
            </Link>
          </div>
          <ul className="divide-y divide-hairline">
            {enquiries.slice(0, 5).map((e) => {
              const car = e.carId ? carById.get(e.carId) : undefined;
              return (
                <li key={e.id} className={`flex items-start justify-between gap-md px-md py-md sm:px-lg ${e.status === "New" ? "bg-primary/[0.04]" : ""}`}>
                  <div className="min-w-0">
                    <p className="text-title-sm text-ink">{e.name}</p>
                    <p className="text-body-sm text-muted">
                      {e.type}
                      {car ? ` · ${carTitle(car)}` : e.sellCarDetails ? ` · ${e.sellCarDetails.year} ${e.sellCarDetails.brand} ${e.sellCarDetails.model}` : ""}
                    </p>
                    <p className="text-caption text-muted-soft">{formatDateTime(e.createdAt)}</p>
                  </div>
                  <EnquiryStatusBadge status={e.status} />
                </li>
              );
            })}
            {enquiries.length === 0 && <li className="px-lg py-xl text-center text-body-sm text-muted">No enquiries yet.</li>}
          </ul>
        </section>

        <section className="min-w-0 border border-hairline bg-canvas">
          <div className="flex items-center justify-between gap-md border-b border-hairline px-md py-xs sm:px-lg">
            <h2 className="text-title-lg">Recently added cars</h2>
            <Link href="/admin/cars" className="label-upper inline-flex min-h-11 shrink-0 items-center whitespace-nowrap text-primary">
              View all ›
            </Link>
          </div>
          <ul className="divide-y divide-hairline">
            {recentCars.map((c) => (
              <li key={c.id}>
                <Link href={`/admin/cars/${c.id}/edit`} className="flex items-center gap-sm px-md py-sm hover:bg-surface-card sm:gap-md sm:px-lg">
                  <div className="relative aspect-[16/10] w-20 shrink-0 bg-surface-card">
                    <CarImage src={c.images[0]} alt="" sizes="80px" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-title-sm text-ink">{carTitle(c)}</p>
                    <p className="text-body-sm text-muted">{formatPrice(c.price)}</p>
                  </div>
                  <StatusBadge status={c.status} />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
