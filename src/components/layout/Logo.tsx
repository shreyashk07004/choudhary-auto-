import Link from "next/link";
import { cn } from "@/lib/utils";

/** Text logo (no real logo yet). Square monogram keeps to the 0px-radius language. */
export function Logo({ dark, className, name = "Chowdhary Trading Company" }: { dark?: boolean; className?: string; name?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-sm", className)} aria-label={`${name} home`}>
      <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center text-title-sm", dark ? "bg-white text-surface-dark" : "bg-surface-dark text-white")}>
        CT
      </span>
      <span className="flex flex-col leading-none">
        <span className={cn("text-title-sm", dark ? "text-white" : "text-ink")}>Chowdhary</span>
        <span className={cn("mt-[3px] text-[10px] font-bold uppercase tracking-[1.5px]", dark ? "text-on-dark-soft" : "text-muted")}>
          Trading Company
        </span>
      </span>
    </Link>
  );
}
