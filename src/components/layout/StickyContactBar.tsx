"use client";

import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { useSettings } from "@/lib/use-store";
import { callLink, whatsappLink } from "@/lib/whatsapp";

/** Mobile-only bottom bar on the car detail page: two equal buttons. */
export function StickyContactBar({ message }: { message: string }) {
  const s = useSettings();
  return (
    <div className="bar-rise fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 border-t border-hairline bg-canvas p-xs md:hidden">
      <a href={callLink(s.phone)} className="flex h-12 items-center justify-center gap-xs bg-primary text-button text-white transition-transform active:scale-[0.97]">
        <Phone className="h-[18px] w-[18px]" /> Call
      </a>
      <a
        href={whatsappLink(s.whatsapp, message)}
        target="_blank"
        rel="noopener noreferrer"
        className="ml-xs flex h-12 items-center justify-center gap-xs border border-hairline-strong bg-canvas text-button text-ink transition-transform active:scale-[0.97]"
      >
        <WhatsAppIcon className="h-[18px] w-[18px]" /> WhatsApp
      </a>
    </div>
  );
}
