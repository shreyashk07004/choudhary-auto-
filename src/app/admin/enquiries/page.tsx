"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { CalendarDays, Phone, Trash2 } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/AdminShell";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { Button } from "@/components/ui/button";
import { NativeSelect } from "@/components/ui/input";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Badge, CategoryTabs, Chip, EnquiryStatusBadge, Skeleton } from "@/components/ui/misc";
import { deleteEnquiry, updateEnquiryStatus } from "@/lib/store";
import { useCars, useEnquiries } from "@/lib/use-store";
import { carTitle, formatDate, formatDateTime, formatKm, formatPrice } from "@/lib/format";
import { callLink, whatsappLink } from "@/lib/whatsapp";
import { ENQUIRY_STATUSES, ENQUIRY_TYPES, type Enquiry, type EnquiryStatus, type EnquiryType } from "@/types";
import { cn } from "@/lib/utils";

type TypeTab = "All" | EnquiryType;
type StatusFilter = "All" | EnquiryStatus;

export default function EnquiriesPage() {
  const { enquiries, ready } = useEnquiries();
  const { cars } = useCars();
  const [typeTab, setTypeTab] = useState<TypeTab>("All");
  const [status, setStatus] = useState<StatusFilter>("All");
  const [toDelete, setToDelete] = useState<Enquiry | null>(null);
  const carById = useMemo(() => new Map(cars.map((c) => [c.id, c])), [cars]);

  const filtered = enquiries.filter((e) => (typeTab === "All" || e.type === typeTab) && (status === "All" || e.status === status));
  const tabs = (["All", ...ENQUIRY_TYPES] as TypeTab[]).map((t) => ({
    value: t,
    label: t,
    count: t === "All" ? enquiries.length : enquiries.filter((e) => e.type === t).length,
  }));

  return (
    <>
      <AdminPageHeader title="Enquiries" description="Everyone who contacted you through the website." />
      <CategoryTabs tabs={tabs} value={typeTab} onChange={setTypeTab} className="mb-md" />
      <div className="mb-lg flex flex-wrap gap-xs" role="group" aria-label="Filter by status">
        {(["All", ...ENQUIRY_STATUSES] as StatusFilter[]).map((s) => (
          <Chip key={s} active={status === s} onClick={() => setStatus(s)} aria-pressed={status === s}>
            {s}
            {s !== "All" && ` (${enquiries.filter((e) => e.status === s).length})`}
          </Chip>
        ))}
      </div>

      {!ready ? (
        <div className="space-y-xs">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-36 w-full" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="border border-hairline bg-canvas px-lg py-xxl text-center">
          <p className="text-title-md">No enquiries here</p>
          <p className="mt-xxs text-body-sm text-muted">New enquiries from the website will show up here.</p>
        </div>
      ) : (
        <ul className="grid gap-sm">
          {filtered.map((e) => {
            const car = e.carId ? carById.get(e.carId) : undefined;
            const isNew = e.status === "New";
            const waText = car
              ? `Hi ${e.name.split(" ")[0]}, this is Chowdhary Trading Company about the ${carTitle(car)} ${car.variant} you enquired about.`
              : `Hi ${e.name.split(" ")[0]}, this is Chowdhary Trading Company. Thanks for contacting us.`;
            return (
              <li key={e.id} className={cn("border bg-canvas", isNew ? "border-l-4 border-hairline border-l-primary" : "border-hairline")}>
                <div className="flex flex-col gap-md p-lg md:flex-row md:items-start md:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-xs">
                      <EnquiryStatusBadge status={e.status} />
                      <Badge tone="neutral">{e.type}</Badge>
                      <span className="text-caption text-muted">{formatDateTime(e.createdAt)}</span>
                    </div>
                    <p className="mt-sm text-title-md text-ink">{e.name}</p>
                    <a href={callLink(e.phone)} className="inline-block py-xs text-body-md text-ink hover:text-primary">
                      {e.phone}
                    </a>
                    {car && (
                      <p className="mt-xs text-body-sm">
                        Car:{" "}
                        <Link href={`/cars/${car.slug}`} target="_blank" className="font-bold text-primary hover:underline">
                          {carTitle(car)} {car.variant}
                        </Link>
                      </p>
                    )}
                    {e.carId && !car && <p className="mt-xs text-body-sm text-muted">Car: (deleted)</p>}
                    {e.sellCarDetails && (
                      <p className="mt-xs text-body-sm">
                        Selling:{" "}
                        <strong className="font-bold text-ink">
                          {e.sellCarDetails.year} {e.sellCarDetails.brand} {e.sellCarDetails.model}
                        </strong>
                        , {formatKm(e.sellCarDetails.kmDriven)}
                        {e.sellCarDetails.expectedPrice ? `, expects ${formatPrice(e.sellCarDetails.expectedPrice)}` : ""}
                      </p>
                    )}
                    {e.preferredDate && (
                      <p className="mt-xs flex items-center gap-xxs text-body-sm">
                        <CalendarDays className="h-4 w-4 text-primary" aria-hidden /> Preferred date: <strong className="font-bold text-ink">{formatDate(e.preferredDate)}</strong>
                      </p>
                    )}
                    {e.message && <p className="mt-sm border-l-2 border-hairline-strong pl-sm text-body-sm text-body-strong">{e.message}</p>}
                  </div>
                  <div className="flex shrink-0 flex-col gap-xs md:w-[200px]">
                    <NativeSelect
                      aria-label={`Status for ${e.name}`}
                      value={e.status}
                      className="h-10 text-body-sm"
                      onChange={(ev) => {
                        updateEnquiryStatus(e.id, ev.target.value as EnquiryStatus);
                        toast.success(`Marked as ${ev.target.value}`);
                      }}
                    >
                      {ENQUIRY_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </NativeSelect>
                    <div className="grid grid-cols-3 gap-xs md:grid-cols-1">
                      <Button asChild size="sm">
                        <a href={callLink(e.phone)}>
                          <Phone /> Call
                        </a>
                      </Button>
                      <Button asChild size="sm" variant="secondary">
                        <a href={whatsappLink(e.phone, waText)} target="_blank" rel="noopener noreferrer">
                          <WhatsAppIcon /> WhatsApp
                        </a>
                      </Button>
                      <Button size="sm" variant="ghost" className="text-error" onClick={() => setToDelete(e)}>
                        <Trash2 /> Delete
                      </Button>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <ConfirmDialog
        open={!!toDelete}
        onOpenChange={(v) => !v && setToDelete(null)}
        title={toDelete ? `Delete enquiry from ${toDelete.name}?` : "Delete enquiry?"}
        description="This cannot be undone."
        onConfirm={() => {
          if (!toDelete) return;
          deleteEnquiry(toDelete.id);
          toast.success("Enquiry deleted");
          setToDelete(null);
        }}
      />
    </>
  );
}
