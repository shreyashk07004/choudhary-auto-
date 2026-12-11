"use client";

import { Clock, MapPin, Phone } from "lucide-react";
import { CallButton, DirectionsButton, WhatsAppButton } from "@/components/layout/ContactButtons";
import { SectionHeading } from "@/components/ui/misc";
import { useSettings } from "@/lib/use-store";
import { callLink } from "@/lib/whatsapp";

export function MapEmbed({ className = "" }: { className?: string }) {
  const s = useSettings();
  return (
    <iframe
      title={`Map showing ${s.businessName}`}
      src={s.mapEmbed}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className={`h-full w-full border-0 ${className}`}
      allowFullScreen
    />
  );
}

export function ShowroomSection({ className = "bg-surface-soft" }: { className?: string }) {
  const s = useSettings();
  return (
    <section className={`section ${className}`}>
      <div className="mx-auto max-w-content px-md md:px-lg lg:px-xl">
        <div className="grid gap-xl lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Visit us" title="Visit Our Showroom" description="Come see the cars in person and take a test drive. Free parking nearby." className="mb-lg" />
            <dl className="divide-y divide-hairline border-y border-hairline">
              <div className="flex gap-md py-md">
                <MapPin className="mt-[2px] h-5 w-5 shrink-0 text-primary" aria-hidden />
                <div>
                  <dt className="label-upper text-muted">Address</dt>
                  <dd className="mt-xxs text-body-md text-ink">{s.address}</dd>
                </div>
              </div>
              <div className="flex gap-md py-md">
                <Phone className="mt-[2px] h-5 w-5 shrink-0 text-primary" aria-hidden />
                <div>
                  <dt className="label-upper text-muted">Phone / WhatsApp</dt>
                  <dd className="mt-xxs text-body-md">
                    <a href={callLink(s.phone)} className="inline-block py-xs text-ink hover:text-primary">
                      {s.phone}
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex gap-md py-md">
                <Clock className="mt-[2px] h-5 w-5 shrink-0 text-primary" aria-hidden />
                <div>
                  <dt className="label-upper text-muted">Opening Hours</dt>
                  <dd className="mt-xxs text-body-md text-ink">{s.openingHours}</dd>
                </div>
              </div>
            </dl>
            <div className="mt-lg flex flex-col gap-sm sm:flex-row sm:flex-wrap">
              <DirectionsButton variant="primary" />
              <CallButton label="Call" variant="secondary" />
              <WhatsAppButton label="WhatsApp" />
            </div>
          </div>
          <div className="relative min-h-[320px] border border-hairline bg-surface-card lg:min-h-full">
            <MapEmbed className="absolute inset-0" />
          </div>
        </div>
      </div>
    </section>
  );
}

/** 12. Final CTA strip (dark band). */
export function FinalCTA() {
  return (
    <section className="bg-surface-dark text-on-dark">
      <div className="mx-auto flex max-w-content flex-col items-start justify-between gap-lg px-md py-xxl md:flex-row md:items-center md:px-lg lg:px-xl">
        <h2 className="text-display-sm text-white md:text-display-md">Found a car you like? Talk to us now.</h2>
        <div className="flex w-full flex-col gap-sm sm:w-auto sm:flex-row">
          <CallButton />
          <WhatsAppButton variant="on-dark" label="WhatsApp" />
        </div>
      </div>
    </section>
  );
}
