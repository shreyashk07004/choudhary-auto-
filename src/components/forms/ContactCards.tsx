"use client";

import { Clock, MapPin, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { useSettings } from "@/lib/use-store";
import { callLink, GENERAL_WA_MESSAGE, whatsappLink } from "@/lib/whatsapp";

export function ContactCards() {
  const s = useSettings();
  const cards = [
    { icon: Phone, label: "Phone", value: s.phone, href: callLink(s.phone), cta: "Call now ›" },
    { icon: WhatsAppIcon, label: "WhatsApp", value: s.phone, href: whatsappLink(s.whatsapp, GENERAL_WA_MESSAGE), cta: "Chat now ›", external: true },
    { icon: MapPin, label: "Address", value: s.address, href: s.mapsLink, cta: "Get directions ›", external: true },
    { icon: Clock, label: "Opening Hours", value: s.openingHours },
  ];
  return (
    <div className="grid gap-px border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
      {cards.map(({ icon: Icon, label, value, href, cta, external }) => (
        <div key={label} className="flex flex-col bg-canvas p-lg">
          <Icon className="h-6 w-6 text-primary" aria-hidden />
          <p className="label-upper mt-md text-muted">{label}</p>
          <p className="mt-xxs flex-1 text-title-sm text-ink">{value}</p>
          {href && (
            <a
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className="label-upper mt-xs inline-flex min-h-11 items-center text-ink hover:text-primary"
            >
              {cta}
            </a>
          )}
        </div>
      ))}
    </div>
  );
}
