import { AdminPageHeader } from "@/components/admin/AdminShell";
import { CarForm } from "@/components/admin/CarForm";
import { Breadcrumbs } from "@/components/layout/PageHeader";

export const metadata = { title: "Add Car" };

export default function NewCarPage() {
  return (
    <div className="max-w-5xl">
      <Breadcrumbs crumbs={[{ label: "Cars", href: "/admin/cars" }, { label: "Add new car" }]} className="mb-md" />
      <AdminPageHeader title="Add New Car" description="Fields marked * are required." />
      <CarForm />
    </div>
  );
}
