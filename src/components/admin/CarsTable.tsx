"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { ExternalLink, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { AdminPageHeader } from "./AdminShell";
import { ConfirmDialog } from "./ConfirmDialog";
import { CarImage } from "@/components/cars/CarImage";
import { Button } from "@/components/ui/button";
import { Input, NativeSelect } from "@/components/ui/input";
import { Switch } from "@/components/ui/controls";
import { Badge, CategoryTabs, Skeleton, StatusBadge } from "@/components/ui/misc";
import { deleteCar, updateCar } from "@/lib/store";
import { useCars } from "@/lib/use-store";
import { carTitle, formatKm, formatPrice } from "@/lib/format";
import { CAR_STATUSES, type Car, type CarStatus } from "@/types";

type Tab = "All" | CarStatus;

function StatusSelect({ car }: { car: Car }) {
  return (
    <NativeSelect
      aria-label={`Status of ${carTitle(car)}`}
      value={car.status}
      className="h-10 w-[132px] text-body-sm"
      onChange={(e) => {
        updateCar(car.id, { status: e.target.value as CarStatus });
        toast.success(`Marked as ${e.target.value}`);
      }}
    >
      {CAR_STATUSES.map((s) => (
        <option key={s} value={s}>
          {s}
        </option>
      ))}
    </NativeSelect>
  );
}

function FeaturedSwitch({ car }: { car: Car }) {
  return (
    <Switch
      aria-label={`Featured: ${carTitle(car)}`}
      checked={car.featured}
      onCheckedChange={(v) => {
        updateCar(car.id, { featured: v });
        toast.success(v ? "Added to featured" : "Removed from featured");
      }}
    />
  );
}

export function CarsManager() {
  const params = useSearchParams();
  const initial = params.get("status");
  const [tab, setTab] = useState<Tab>(CAR_STATUSES.includes(initial as CarStatus) ? (initial as CarStatus) : "All");
  const [q, setQ] = useState("");
  const [toDelete, setToDelete] = useState<Car | null>(null);
  const { cars, ready } = useCars();

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return [...cars]
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .filter((c) => (tab === "All" ? true : c.status === tab))
      .filter((c) => !s || `${c.year} ${c.brand} ${c.model} ${c.variant} ${c.registration}`.toLowerCase().includes(s));
  }, [cars, tab, q]);

  const tabs = (["All", ...CAR_STATUSES] as Tab[]).map((t) => ({
    value: t,
    label: t,
    count: t === "All" ? cars.length : cars.filter((c) => c.status === t).length,
  }));

  return (
    <>
      <AdminPageHeader
        title="Cars"
        description="Add, edit and manage every car on your website."
        action={
          <Button asChild className="w-full sm:w-auto">
            <Link href="/admin/cars/new">
              <Plus /> Add New Car
            </Link>
          </Button>
        }
      />

      <div className="mb-md flex flex-col gap-md bg-canvas">
        <div className="relative">
          <Search className="pointer-events-none absolute left-md top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
          <Input aria-label="Search cars" placeholder="Search by brand, model or RTO" value={q} onChange={(e) => setQ(e.target.value)} className="pl-[44px]" />
        </div>
      </div>
      <CategoryTabs tabs={tabs} value={tab} onChange={setTab} className="mb-lg" />

      {!ready ? (
        <div className="space-y-xs">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-20 w-full" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="border border-hairline bg-canvas px-lg py-xxl text-center">
          <p className="text-title-md">No cars found</p>
          <p className="mt-xxs text-body-sm text-muted">Try a different search or tab, or add a new car.</p>
        </div>
      ) : (
        <>
          {/* Desktop table */}
          <div className="hidden overflow-x-auto border border-hairline bg-canvas lg:block">
            <table className="w-full text-left text-body-sm">
              <thead className="border-b border-hairline-strong bg-surface-card">
                <tr className="label-upper text-[11px] text-muted">
                  <th className="px-md py-sm font-bold">Car</th>
                  <th className="px-md py-sm font-bold">Year</th>
                  <th className="px-md py-sm font-bold">Price</th>
                  <th className="px-md py-sm font-bold">KM</th>
                  <th className="px-md py-sm font-bold">Status</th>
                  <th className="px-md py-sm font-bold">Featured</th>
                  <th className="px-md py-sm text-right font-bold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {filtered.map((c) => (
                  <tr key={c.id} className="hover:bg-surface-card">
                    <td className="px-md py-sm">
                      <div className="flex items-center gap-md">
                        <div className="relative aspect-[16/10] w-20 shrink-0 bg-surface-card">
                          <CarImage src={c.images[0]} alt="" sizes="80px" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-title-sm text-ink">
                            {c.brand} {c.model}
                          </p>
                          <p className="truncate text-caption text-muted">{c.variant}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-md py-sm text-ink">{c.year}</td>
                    <td className="whitespace-nowrap px-md py-sm font-bold text-ink">{formatPrice(c.price)}</td>
                    <td className="whitespace-nowrap px-md py-sm">{formatKm(c.kmDriven)}</td>
                    <td className="px-md py-sm">
                      <StatusSelect car={c} />
                    </td>
                    <td className="px-md py-sm">
                      <FeaturedSwitch car={c} />
                    </td>
                    <td className="px-md py-sm">
                      <div className="flex justify-end gap-xxs">
                        <Button asChild variant="ghost" size="icon-sm" aria-label="View on site">
                          <a href={`/cars/${c.slug}`} target="_blank" rel="noopener noreferrer">
                            <ExternalLink />
                          </a>
                        </Button>
                        <Button asChild variant="ghost" size="icon-sm" aria-label={`Edit ${carTitle(c)}`}>
                          <Link href={`/admin/cars/${c.id}/edit`}>
                            <Pencil />
                          </Link>
                        </Button>
                        <Button variant="ghost" size="icon-sm" aria-label={`Delete ${carTitle(c)}`} className="text-error" onClick={() => setToDelete(c)}>
                          <Trash2 />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <ul className="grid gap-sm lg:hidden">
            {filtered.map((c) => (
              <li key={c.id} className="border border-hairline bg-canvas">
                <div className="flex gap-md p-md">
                  <div className="relative aspect-[16/10] w-28 shrink-0 self-start bg-surface-card sm:w-36">
                    <CarImage src={c.images[0]} alt="" sizes="144px" />
                    {c.featured && <Badge tone="primary" className="absolute left-xxs top-xxs text-[10px]">Featured</Badge>}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-title-sm text-ink">{carTitle(c)}</p>
                    <p className="truncate text-caption text-muted">{c.variant}</p>
                    <p className="mt-xxs text-title-sm text-ink">{formatPrice(c.price)}</p>
                    <p className="text-caption text-muted">{formatKm(c.kmDriven)}</p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-sm border-t border-hairline px-md py-sm">
                  <div className="flex items-center gap-md">
                    <StatusSelect car={c} />
                    <label className="flex items-center gap-xs text-caption text-ink">
                      <FeaturedSwitch car={c} /> Featured
                    </label>
                  </div>
                </div>
                <div className="grid grid-cols-3 border-t border-hairline">
                  <Link href={`/admin/cars/${c.id}/edit`} className="flex h-12 items-center justify-center gap-xs text-button text-ink">
                    <Pencil className="h-4 w-4" /> Edit
                  </Link>
                  <a href={`/cars/${c.slug}`} target="_blank" rel="noopener noreferrer" className="flex h-12 items-center justify-center gap-xs border-x border-hairline text-button text-ink">
                    <ExternalLink className="h-4 w-4" /> View
                  </a>
                  <button type="button" onClick={() => setToDelete(c)} className="flex h-12 items-center justify-center gap-xs text-button text-error">
                    <Trash2 className="h-4 w-4" /> Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}

      <ConfirmDialog
        open={!!toDelete}
        onOpenChange={(v) => !v && setToDelete(null)}
        title={toDelete ? `Delete ${carTitle(toDelete)}?` : "Delete car?"}
        description="This cannot be undone."
        onConfirm={() => {
          if (!toDelete) return;
          deleteCar(toDelete.id);
          toast.success("Car deleted");
          setToDelete(null);
        }}
      />
    </>
  );
}

export function CarsManagerFallback() {
  return <Skeleton className="h-64 w-full" />;
}
