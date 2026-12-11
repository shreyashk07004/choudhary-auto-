"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Plus, Save } from "lucide-react";
import { ImageUploader } from "./ImageUploader";
import { ConfirmDialog } from "./ConfirmDialog";
import { Button } from "@/components/ui/button";
import { Input, NativeSelect, Textarea } from "@/components/ui/input";
import { Field } from "@/components/ui/field";
import { Checkbox, Switch } from "@/components/ui/controls";
import { COMMON_FEATURES, KNOWN_BRANDS } from "@/config/business";
import { addCar, updateCar } from "@/lib/store";
import { carFormSchema, type CarFormValues } from "@/lib/validation";
import { formatPrice, formatKm } from "@/lib/format";
import { BODY_TYPES, CAR_STATUSES, FUELS, TRANSMISSIONS, type BodyType, type Car, type CarStatus, type Fuel, type Transmission } from "@/types";

const OTHER = "__other__";
const CURRENT_YEAR = new Date().getFullYear();

function Section({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section className="border border-hairline bg-canvas">
      <h2 className="flex items-center gap-sm border-b border-hairline px-lg py-md text-title-lg">
        <span className="flex h-7 w-7 items-center justify-center bg-surface-dark text-caption font-bold text-white">{n}</span>
        {title}
      </h2>
      <div className="p-lg">{children}</div>
    </section>
  );
}

function toDefaults(car?: Car): CarFormValues {
  return car
    ? {
        brand: car.brand,
        model: car.model,
        variant: car.variant,
        year: car.year,
        bodyType: car.bodyType,
        price: car.price,
        kmDriven: car.kmDriven,
        owners: car.owners,
        fuel: car.fuel,
        transmission: car.transmission,
        color: car.color,
        registration: car.registration,
        insurance: car.insurance,
        images: car.images,
        features: car.features,
        description: car.description,
        status: car.status,
        featured: car.featured,
      }
    : {
        brand: "",
        model: "",
        variant: "",
        year: CURRENT_YEAR - 3,
        bodyType: "",
        // Start empty (not "0") so the owner just types the number
        price: undefined as unknown as number,
        kmDriven: undefined as unknown as number,
        owners: 1,
        fuel: "",
        transmission: "",
        color: "",
        registration: "MH-12",
        insurance: "",
        images: [],
        features: [],
        description: "",
        status: "Available",
        featured: false,
      };
}

export function CarForm({ car }: { car?: Car }) {
  const router = useRouter();
  const [brandChoice, setBrandChoice] = useState(() => (car ? (KNOWN_BRANDS.includes(car.brand) ? car.brand : OTHER) : ""));
  const [customFeature, setCustomFeature] = useState("");
  const [leaveOpen, setLeaveOpen] = useState(false);
  const [saved, setSaved] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<CarFormValues>({ resolver: zodResolver(carFormSchema), defaultValues: toDefaults(car) });

  const price = Number(watch("price")) || 0;
  const km = Number(watch("kmDriven")) || 0;
  const features = watch("features");
  const dirty = isDirty && !saved;

  // Warn before leaving with unsaved changes: browser close/refresh + in-app links.
  useEffect(() => {
    if (!dirty) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a");
      if (!a || a.target === "_blank" || !a.href.startsWith(window.location.origin)) return;
      if (!window.confirm("You have unsaved changes. Leave this page?")) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("beforeunload", onBeforeUnload);
      document.removeEventListener("click", onClick, true);
    };
  }, [dirty]);

  const onSubmit = (v: CarFormValues) => {
    const data = {
      ...v,
      bodyType: v.bodyType as BodyType,
      fuel: v.fuel as Fuel,
      transmission: v.transmission as Transmission,
      status: v.status as CarStatus,
    };
    try {
      if (car) updateCar(car.id, data);
      else addCar(data);
      setSaved(true);
      toast.success("Car saved");
      router.push("/admin/cars");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not save the car");
    }
  };

  const onInvalid = () => toast.error("Please fix the highlighted fields");

  const toggleFeature = (f: string) =>
    setValue("features", features.includes(f) ? features.filter((x) => x !== f) : [...features, f], { shouldDirty: true });

  const addCustomFeature = () => {
    const f = customFeature.trim();
    if (!f) return;
    if (!features.includes(f)) setValue("features", [...features, f], { shouldDirty: true });
    setCustomFeature("");
  };

  const allFeatures = Array.from(new Set([...COMMON_FEATURES, ...features]));

  return (
    <form onSubmit={handleSubmit(onSubmit, onInvalid)} noValidate className="space-y-lg pb-[88px] lg:pb-0">
      <Section n={1} title="Basic info">
        <div className="grid gap-md md:grid-cols-2">
          <Field label="Brand" htmlFor="brand-choice" required error={errors.brand?.message}>
            <NativeSelect
              id="brand-choice"
              value={brandChoice}
              aria-invalid={!!errors.brand}
              onChange={(e) => {
                setBrandChoice(e.target.value);
                setValue("brand", e.target.value === OTHER ? "" : e.target.value, { shouldDirty: true, shouldValidate: !!errors.brand });
              }}
            >
              <option value="" disabled>
                Select brand
              </option>
              {KNOWN_BRANDS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
              <option value={OTHER}>Other…</option>
            </NativeSelect>
            {brandChoice === OTHER && <Input className="mt-xs" placeholder="Type the brand name" aria-label="Other brand" {...register("brand")} />}
          </Field>
          <Field label="Model" htmlFor="model" required error={errors.model?.message}>
            <Input id="model" placeholder="e.g. Creta" aria-invalid={!!errors.model} {...register("model")} />
          </Field>
          <Field label="Variant" htmlFor="variant" required error={errors.variant?.message}>
            <Input id="variant" placeholder="e.g. SX 1.6 Diesel" aria-invalid={!!errors.variant} {...register("variant")} />
          </Field>
          <div className="grid grid-cols-2 gap-md">
            <Field label="Year" htmlFor="year" required error={errors.year?.message}>
              <Input id="year" type="number" inputMode="numeric" aria-invalid={!!errors.year} {...register("year")} />
            </Field>
            <Field label="Body type" htmlFor="bodyType" required error={errors.bodyType?.message}>
              <NativeSelect id="bodyType" aria-invalid={!!errors.bodyType} {...register("bodyType")}>
                <option value="" disabled>
                  Select
                </option>
                {BODY_TYPES.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </NativeSelect>
            </Field>
          </div>
        </div>
      </Section>

      <Section n={2} title="Price & usage">
        <div className="grid gap-md md:grid-cols-3">
          <Field label="Price (₹)" htmlFor="price" required error={errors.price?.message} hint={price > 0 ? <span className="font-bold text-primary">{formatPrice(price)}</span> : "e.g. 1150000"}>
            <Input id="price" type="number" inputMode="numeric" aria-invalid={!!errors.price} {...register("price")} />
          </Field>
          <Field label="KM driven" htmlFor="kmDriven" required error={errors.kmDriven?.message} hint={km > 0 ? formatKm(km) : undefined}>
            <Input id="kmDriven" type="number" inputMode="numeric" aria-invalid={!!errors.kmDriven} {...register("kmDriven")} />
          </Field>
          <Field label="Owners" htmlFor="owners" required error={errors.owners?.message}>
            <NativeSelect id="owners" {...register("owners")}>
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>
                  {n === 1 ? "1st owner" : n === 2 ? "2nd owner" : n === 3 ? "3rd owner" : `${n}th owner`}
                </option>
              ))}
            </NativeSelect>
          </Field>
        </div>
      </Section>

      <Section n={3} title="Specs">
        <div className="grid gap-md md:grid-cols-2 lg:grid-cols-3">
          <Field label="Fuel" htmlFor="fuel" required error={errors.fuel?.message}>
            <NativeSelect id="fuel" aria-invalid={!!errors.fuel} {...register("fuel")}>
              <option value="" disabled>
                Select
              </option>
              {FUELS.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </NativeSelect>
          </Field>
          <Field label="Transmission" htmlFor="transmission" required error={errors.transmission?.message}>
            <NativeSelect id="transmission" aria-invalid={!!errors.transmission} {...register("transmission")}>
              <option value="" disabled>
                Select
              </option>
              {TRANSMISSIONS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </NativeSelect>
          </Field>
          <Field label="Colour" htmlFor="color" required error={errors.color?.message}>
            <Input id="color" placeholder="e.g. Phantom Black" aria-invalid={!!errors.color} {...register("color")} />
          </Field>
          <Field label="Registration (RTO)" htmlFor="registration" required error={errors.registration?.message}>
            <Input id="registration" placeholder="e.g. MH-12" aria-invalid={!!errors.registration} {...register("registration")} />
          </Field>
          <Field label="Insurance" htmlFor="insurance" required error={errors.insurance?.message} className="md:col-span-2">
            <Input id="insurance" placeholder="e.g. Comprehensive, valid till Mar 2027" aria-invalid={!!errors.insurance} {...register("insurance")} />
          </Field>
        </div>
      </Section>

      <Section n={4} title="Photos">
        <Controller control={control} name="images" render={({ field }) => <ImageUploader value={field.value} onChange={field.onChange} />} />
        {errors.images?.message && (
          <p role="alert" className="mt-xs text-caption text-error">
            {errors.images.message}
          </p>
        )}
      </Section>

      <Section n={5} title="Features">
        <div className="grid gap-sm sm:grid-cols-2 lg:grid-cols-3">
          {allFeatures.map((f) => (
            <label key={f} className="flex min-h-[40px] cursor-pointer items-center gap-sm text-body-sm text-ink">
              <Checkbox checked={features.includes(f)} onCheckedChange={() => toggleFeature(f)} />
              {f}
            </label>
          ))}
        </div>
        <div className="mt-md flex max-w-md gap-xs">
          <Input
            aria-label="Custom feature"
            placeholder="Add a custom feature"
            value={customFeature}
            onChange={(e) => setCustomFeature(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addCustomFeature();
              }
            }}
          />
          <Button type="button" variant="dark" onClick={addCustomFeature} className="shrink-0 px-md">
            <Plus /> Add
          </Button>
        </div>
      </Section>

      <Section n={6} title="Description">
        <Field label="Description" htmlFor="description" required error={errors.description?.message}>
          <Textarea id="description" rows={5} placeholder="Condition, service history, who owned it, anything a buyer should know." aria-invalid={!!errors.description} {...register("description")} />
        </Field>
      </Section>

      <Section n={7} title="Visibility">
        <div className="grid gap-md md:grid-cols-2 md:items-end">
          <Field label="Status" htmlFor="status">
            <NativeSelect id="status" {...register("status")}>
              {CAR_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </NativeSelect>
          </Field>
          <Controller
            control={control}
            name="featured"
            render={({ field }) => (
              <label className="flex h-12 cursor-pointer items-center justify-between gap-md border border-hairline-strong px-md text-body-md text-ink">
                Show in Featured Cars on the home page
                <Switch checked={field.value} onCheckedChange={field.onChange} />
              </label>
            )}
          />
        </div>
      </Section>

      {/* Sticky action bar on mobile, inline on desktop */}
      <div className="fixed inset-x-0 bottom-16 z-30 flex gap-sm border-t border-hairline bg-canvas p-sm lg:static lg:border-0 lg:bg-transparent lg:p-0">
        <Button type="submit" disabled={isSubmitting} className="flex-1 lg:flex-none">
          <Save /> Save Car
        </Button>
        <Button type="button" variant="secondary" className="flex-1 lg:flex-none" onClick={() => (dirty ? setLeaveOpen(true) : router.push("/admin/cars"))}>
          Cancel
        </Button>
      </div>

      <ConfirmDialog
        open={leaveOpen}
        onOpenChange={setLeaveOpen}
        title="Discard changes?"
        description="You have unsaved changes. If you leave now, they will be lost."
        confirmLabel="Discard"
        onConfirm={() => {
          setSaved(true);
          router.push("/admin/cars");
        }}
      />
    </form>
  );
}
