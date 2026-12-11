"use client";

import { MapPin, Phone } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { useSettings } from "@/lib/use-store";
import { callLink, GENERAL_WA_MESSAGE, whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

type Variant = ButtonProps["variant"];

export function CallButton({ label = "Call Now", variant = "primary", className, size }: { label?: string; variant?: Variant; className?: string; size?: ButtonProps["size"] }) {
  const s = useSettings();
  return (
    <Button asChild variant={variant} size={size} className={className}>
      <a href={callLink(s.phone)} aria-label={`Call ${s.phone}`}>
        <Phone /> {label}
      </a>
    </Button>
  );
}

export function WhatsAppButton({
  label = "WhatsApp Us",
  message = GENERAL_WA_MESSAGE,
  variant = "secondary",
  className,
  size,
}: {
  label?: string;
  message?: string;
  variant?: Variant;
  className?: string;
  size?: ButtonProps["size"];
}) {
  const s = useSettings();
  return (
    <Button asChild variant={variant} size={size} className={className}>
      <a href={whatsappLink(s.whatsapp, message)} target="_blank" rel="noopener noreferrer" aria-label={label || "WhatsApp"}>
        <WhatsAppIcon /> {label}
      </a>
    </Button>
  );
}

export function DirectionsButton({ variant = "secondary", className }: { variant?: Variant; className?: string }) {
  const s = useSettings();
  return (
    <Button asChild variant={variant} className={className}>
      <a href={s.mapsLink} target="_blank" rel="noopener noreferrer">
        <MapPin /> Get Directions
      </a>
    </Button>
  );
}

/** Call + WhatsApp pair. */
export function ContactButtons({ dark, className, message }: { dark?: boolean; className?: string; message?: string }) {
  return (
    <div className={cn("flex flex-col gap-sm sm:flex-row", className)}>
      <CallButton variant="primary" />
      <WhatsAppButton variant={dark ? "on-dark" : "secondary"} message={message} />
    </div>
  );
}
