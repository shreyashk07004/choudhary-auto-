"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { CarGrid } from "./CarCard";
import { ActiveFilterChips, FilterPanel, SortSelect } from "./FilterPanel";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle } from "@/components/ui/dialog";
import { WhatsAppButton } from "@/components/layout/ContactButtons";
import { useCars } from "@/lib/use-store";
import { applyFilters, countActiveFilters, EMPTY_FILTERS, filtersToQuery, parseFilters, type CarFilters } from "@/lib/filters";

export function Inventory() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const { cars, ready } = useCars();
  const [sheetOpen, setSheetOpen] = useState(false);

  // URL is the source of truth for filters & sort → shareable links.
  const filters = useMemo(() => parseFilters(new URLSearchParams(params.toString())), [params]);
  const setFilters = useCallback(
    (f: CarFilters) => {
      const q = filtersToQuery(f);
      router.replace(q ? `${pathname}?${q}` : pathname, { scroll: false });
    },
    [router, pathname],
  );

  const results = useMemo(() => applyFilters(cars, filters), [cars, filters]);
  const activeCount = countActiveFilters(filters);

  return (
    <div className="mx-auto max-w-content px-md pb-section md:px-lg lg:px-xl">
      <div className="grid gap-xl lg:grid-cols-[280px_1fr]">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block" aria-label="Filters">
          <div className="sticky top-[88px] max-h-[calc(100vh-104px)] overflow-y-auto pr-xs">
            <FilterPanel filters={filters} onChange={setFilters} cars={cars} />
          </div>
        </aside>

        <div>
          <div className="mb-lg flex flex-col gap-md border-b border-hairline pb-md sm:flex-row sm:items-center sm:justify-between">
            <p className="text-title-sm text-ink" aria-live="polite">
              {ready ? `Showing ${results.length} car${results.length === 1 ? "" : "s"}` : "Loading cars…"}
            </p>
            <div className="flex gap-xs">
              {/* Mobile: Filters bottom sheet */}
              <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
                <Button variant="secondary" size="sm" className="shrink-0 lg:hidden" onClick={() => setSheetOpen(true)}>
                  <SlidersHorizontal /> Filters{activeCount > 0 && ` (${activeCount})`}
                </Button>
                <SheetContent side="bottom" aria-describedby={undefined}>
                  <div className="flex h-14 shrink-0 items-center justify-between border-b border-hairline px-md">
                    <SheetTitle className="text-title-md">Filters</SheetTitle>
                    <SheetClose className="inline-flex h-10 w-10 items-center justify-center hover:bg-surface-soft" aria-label="Close filters">
                      <X className="h-5 w-5" />
                    </SheetClose>
                  </div>
                  <div className="flex-1 overflow-y-auto p-md">
                    <FilterPanel filters={filters} onChange={setFilters} cars={cars} />
                  </div>
                  <div className="shrink-0 border-t border-hairline p-md">
                    <Button className="w-full" onClick={() => setSheetOpen(false)}>
                      Show {results.length} car{results.length === 1 ? "" : "s"}
                    </Button>
                  </div>
                </SheetContent>
              </Sheet>
              <div className="flex-1 sm:flex-none">
                <SortSelect value={filters.sort} onChange={(sort) => setFilters({ ...filters, sort })} />
              </div>
            </div>
          </div>

          <div className="mb-lg">
            <ActiveFilterChips filters={filters} onChange={setFilters} />
          </div>

          {ready && results.length === 0 ? (
            <div className="border border-hairline bg-surface-soft px-lg py-xxl text-center">
              <h2 className="text-display-sm">No cars match your filters</h2>
              <p className="mx-auto mt-sm max-w-md text-body-md">Try removing a filter, or tell us what you need and we&apos;ll find it for you.</p>
              <div className="mt-lg flex flex-col justify-center gap-sm sm:flex-row">
                <Button onClick={() => setFilters({ ...EMPTY_FILTERS })}>Clear filters</Button>
                <WhatsAppButton label="Tell us what you're looking for" message="Hi, I'm looking for a car. My requirement is: " />
              </div>
            </div>
          ) : (
            <CarGrid cars={results} loading={!ready} />
          )}
        </div>
      </div>
    </div>
  );
}
