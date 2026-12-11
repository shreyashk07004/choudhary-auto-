"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { Logo } from "./Logo";
import { CallButton, WhatsAppButton } from "./ContactButtons";
import { Sheet, SheetClose, SheetContent, SheetTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useSettings } from "@/lib/use-store";
import { callLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/cars", label: "Buy Cars" },
  { href: "/sell", label: "Sell Your Car" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

/** DESIGN.md top-nav: white, sticky, 64px, nav-link 14/400/0.3px. Bottom hairline only, no shadow. */
export function Header() {
  const pathname = usePathname();
  const settings = useSettings();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  // Slide the header away while scrolling down, bring it back on any scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setHidden(y > last && y > 240);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b border-hairline bg-canvas transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
        hidden && !open && "-translate-y-full",
      )}
    >
      <div className="mx-auto flex h-16 max-w-content items-center justify-between px-md md:px-lg lg:px-xl">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-xl lg:flex">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "relative py-[22px] text-nav transition-colors",
                isActive(l.href) ? "font-bold text-primary" : "text-ink hover:text-primary",
              )}
            >
              {l.label}
              <span className={cn("nav-underline", isActive(l.href) && "is-active")} aria-hidden />
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-xs">
          <a href={callLink(settings.phone)} className="hidden text-nav text-ink hover:text-primary xl:block">
            {settings.phone}
          </a>
          <CallButton className="hidden sm:inline-flex" size="sm" />
          <Button asChild variant="primary" size="icon-sm" className="sm:hidden" aria-label="Call now">
            <a href={callLink(settings.phone)}>
              <Phone />
            </a>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <Button variant="ghost" size="icon-sm" className="lg:hidden" aria-label="Open menu" onClick={() => setOpen(true)}>
              <Menu />
            </Button>
            <SheetContent side="right" aria-describedby={undefined}>
              <div className="flex h-16 items-center justify-between border-b border-hairline px-md">
                <SheetTitle className="text-title-md">Menu</SheetTitle>
                <SheetClose className="inline-flex h-10 w-10 items-center justify-center hover:bg-surface-soft" aria-label="Close menu">
                  <X className="h-5 w-5" />
                </SheetClose>
              </div>
              <nav aria-label="Mobile" className="flex flex-col px-md py-xs">
                {NAV_LINKS.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex h-14 items-center border-b border-hairline text-title-md",
                      isActive(l.href) ? "text-primary" : "text-ink",
                    )}
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-auto flex flex-col gap-sm border-t border-hairline p-md">
                <CallButton className="w-full" />
                <WhatsAppButton className="w-full" />
                <p className="pt-xs text-center text-caption text-muted">{settings.openingHours}</p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
