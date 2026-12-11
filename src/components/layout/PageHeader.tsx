import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ crumbs, className, dark }: { crumbs: Crumb[]; className?: string; dark?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className={cn("text-caption", dark ? "text-on-dark-soft" : "text-muted", className)}>
      <ol className="flex flex-wrap items-center gap-xxs">
        {crumbs.map((c, i) => (
          <li key={i} className="flex items-center gap-xxs">
            {i > 0 && <ChevronRight className="h-3 w-3" aria-hidden />}
            {c.href ? (
              <Link href={c.href} className={cn("tap-area", dark ? "hover:text-white" : "hover:text-ink")}>
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className={dark ? "text-white" : "text-ink"}>
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Light page header for inner pages (the dark band is reserved for one hero per page). */
export function PageHeader({
  eyebrow,
  title,
  description,
  crumbs,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  crumbs?: Crumb[];
}) {
  return (
    <div className="mx-auto max-w-content px-md pb-xl pt-lg md:px-lg md:pb-xxl lg:px-xl">
      {crumbs && <Breadcrumbs crumbs={crumbs} className="mb-lg" />}
      <div data-reveal>
        <span className="reveal-line mb-sm" aria-hidden />
        {eyebrow && <p className="label-upper mb-xs text-muted">{eyebrow}</p>}
        <h1 className="text-[32px] font-bold leading-[1.1] md:text-display-lg">{title}</h1>
        {description && <p className="mt-sm max-w-2xl text-body-md">{description}</p>}
      </div>
    </div>
  );
}
