import * as React from "react";
import { cn } from "@/lib/utils";
import type { CarStatus, EnquiryStatus } from "@/types";

/** Small rectangular badge (rounded.xs 2px is allowed for very small badges). */
export function Badge({
  tone = "neutral",
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { tone?: "neutral" | "primary" | "success" | "warning" | "error" | "dark" }) {
  const tones = {
    neutral: "bg-surface-strong text-ink",
    primary: "bg-primary text-white",
    success: "bg-success text-ink",
    warning: "bg-warning text-ink",
    error: "bg-error text-white",
    dark: "bg-ink text-white",
  };
  return (
    <span
      className={cn("inline-flex items-center rounded-xs px-xs py-[3px] text-caption font-bold uppercase leading-none", tones[tone], className)}
      {...props}
    />
  );
}

export function StatusBadge({ status, className }: { status: CarStatus; className?: string }) {
  const tone = status === "Available" ? "success" : status === "Booked" ? "warning" : "dark";
  return (
    <Badge tone={tone} className={className}>
      {status}
    </Badge>
  );
}

export function EnquiryStatusBadge({ status }: { status: EnquiryStatus }) {
  const tone = status === "New" ? "primary" : status === "Contacted" ? "warning" : "neutral";
  return <Badge tone={tone}>{status}</Badge>;
}

export function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("animate-[pulse_1.6s_ease-in-out_infinite] bg-surface-strong", className)} {...props} />;
}

/** DESIGN.md filter-chip / filter-chip-active. */
export function Chip({
  active,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean }) {
  return (
    <button
      type="button"
      className={cn(
        "inline-flex min-h-[36px] items-center gap-xs rounded-none border px-[14px] py-xs text-caption transition-colors",
        active ? "border-ink bg-ink text-on-dark" : "border-hairline-strong bg-canvas text-ink hover:border-ink",
        className,
      )}
      {...props}
    />
  );
}

/** DESIGN.md category-tab: muted uppercase, active = ink + 2px ink underline. */
export function CategoryTabs<T extends string>({
  tabs,
  value,
  onChange,
  className,
}: {
  tabs: { value: T; label: string; count?: number }[];
  value: T;
  onChange: (v: T) => void;
  className?: string;
}) {
  return (
    <div role="tablist" className={cn("no-scrollbar flex gap-lg overflow-x-auto border-b border-hairline", className)}>
      {tabs.map((t) => (
        <button
          key={t.value}
          role="tab"
          type="button"
          aria-selected={value === t.value}
          onClick={() => onChange(t.value)}
          className={cn(
            "-mb-px shrink-0 border-b-2 py-sm text-label uppercase transition-colors",
            value === t.value ? "border-ink text-ink" : "border-transparent text-muted hover:text-ink",
          )}
        >
          {t.label}
          {t.count !== undefined && <span className="ml-xxs font-normal">({t.count})</span>}
        </button>
      ))}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  dark,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div data-reveal className={cn("mb-xl flex flex-col gap-md md:flex-row md:items-end md:justify-between", className)}>
      <div className="max-w-2xl">
        <span className="reveal-line mb-sm" aria-hidden />
        {eyebrow && <p className={cn("label-upper mb-xs", dark ? "text-on-dark-soft" : "text-muted")}>{eyebrow}</p>}
        <h2 className={cn("text-display-md md:text-display-lg", dark && "text-on-dark")}>{title}</h2>
        {description && <p className={cn("mt-sm text-body-md", dark ? "text-on-dark-soft" : "text-body")}>{description}</p>}
      </div>
      {action}
    </div>
  );
}
