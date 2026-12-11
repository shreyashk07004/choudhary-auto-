"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NativeSelect } from "@/components/ui/input";
import { Label } from "@/components/ui/field";
import { BUDGETS } from "@/config/business";
import { BODY_TYPES } from "@/types";
import { useCars } from "@/lib/use-store";

export function QuickSearch() {
  const router = useRouter();
  const { cars } = useCars();
  const brands = useMemo(() => Array.from(new Set(cars.map((c) => c.brand))).sort(), [cars]);
  const [brand, setBrand] = useState("");
  const [budget, setBudget] = useState("");
  const [body, setBody] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const p = new URLSearchParams();
    if (brand) p.set("brand", brand);
    if (budget) p.set("budget", budget);
    if (body) p.set("body", body);
    router.push(`/cars${p.toString() ? `?${p}` : ""}`);
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-md bg-canvas p-md sm:grid-cols-3 sm:p-lg lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end" aria-label="Quick car search">
      <div>
        <Label htmlFor="qs-brand">Brand</Label>
        <NativeSelect id="qs-brand" value={brand} onChange={(e) => setBrand(e.target.value)}>
          <option value="">All brands</option>
          {brands.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </NativeSelect>
      </div>
      <div>
        <Label htmlFor="qs-budget">Budget</Label>
        <NativeSelect id="qs-budget" value={budget} onChange={(e) => setBudget(e.target.value)}>
          <option value="">Any budget</option>
          {BUDGETS.map((b) => (
            <option key={b.key} value={b.key}>
              {b.label}
            </option>
          ))}
        </NativeSelect>
      </div>
      <div>
        <Label htmlFor="qs-body">Body Type</Label>
        <NativeSelect id="qs-body" value={body} onChange={(e) => setBody(e.target.value)}>
          <option value="">Any type</option>
          {BODY_TYPES.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </NativeSelect>
      </div>
      <Button type="submit" className="w-full sm:col-span-3 lg:col-span-1 lg:w-auto">
        <Search /> Search Cars
      </Button>
    </form>
  );
}
