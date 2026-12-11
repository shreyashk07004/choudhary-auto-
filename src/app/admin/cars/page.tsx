import { Suspense } from "react";
import { CarsManager, CarsManagerFallback } from "@/components/admin/CarsTable";

export const metadata = { title: "Cars" };

export default function AdminCarsPage() {
  return (
    <Suspense fallback={<CarsManagerFallback />}>
      <CarsManager />
    </Suspense>
  );
}
