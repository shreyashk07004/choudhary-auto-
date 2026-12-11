"use client";

import { usePathname } from "next/navigation";
import { WhatsAppIcon } from "@/components/ui/icons";
import { useSettings } from "@/lib/use-store";
import { GENERAL_WA_MESSAGE, whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

/** Circular icon button: the only place DESIGN.md allows rounded.full. Blue, no shadow. */
export function FloatingWhatsApp() {
  const s = useSettings();
  const pathname = usePathname();
  // On car detail pages the mobile sticky bar already has WhatsApp; lift the button above it.
  const onDetail = /^\/cars\/[^/]+$/.test(pathname);
  return (
    <a
      href={whatsappLink(s.whatsapp, GENERAL_WA_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      data-magnetic
      className={cn(
        "ping-ring fixed right-md z-30 flex h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-primary text-white hover:bg-primary-active md:bottom-lg md:right-lg",
        onDetail ? "bottom-[88px]" : "bottom-md",
      )}
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
