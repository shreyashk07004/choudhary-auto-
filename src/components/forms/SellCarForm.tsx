"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, NativeSelect, Textarea } from "@/components/ui/input";
import { Field } from "@/components/ui/field";
import { WhatsAppButton } from "@/components/layout/ContactButtons";
import { KNOWN_BRANDS } from "@/config/business";
import { addEnquiry } from "@/lib/store";
import { sellCarSchema, type SellCarFormValues } from "@/lib/validation";
import { formatPrice } from "@/lib/format";

const CURRENT_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: 20 }, (_, i) => CURRENT_YEAR - i);

export function SellCarForm() {
  const [done, setDone] = useState<SellCarFormValues | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<SellCarFormValues>({
    resolver: zodResolver(sellCarSchema),
    defaultValues: { name: "", phone: "", brand: "", model: "", area: "", message: "" },
  });
  const expected = watch("expectedPrice");

  const onSubmit = (v: SellCarFormValues) => {
    try {
      addEnquiry({
        type: "Sell My Car",
        name: v.name,
        phone: v.phone,
        message: [`Area: ${v.area}`, v.message].filter(Boolean).join(". "),
        sellCarDetails: { brand: v.brand, model: v.model, year: v.year, kmDriven: v.kmDriven, expectedPrice: v.expectedPrice },
      });
      toast.success("Details received! We'll call you to inspect the car.");
      setDone(v);
      reset();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Something went wrong. Please call us instead.");
    }
  };

  if (done) {
    return (
      <div className="border border-hairline bg-surface-card p-lg text-center md:p-xxl">
        <CheckCircle2 className="mx-auto h-12 w-12 text-success" aria-hidden />
        <h2 className="mt-md text-display-sm">Thank you, {done.name.split(" ")[0]}!</h2>
        <p className="mx-auto mt-sm max-w-md text-body-md">
          We&apos;ve received the details of your {done.year} {done.brand} {done.model}. Our team will call you soon to fix an inspection.
        </p>
        <div className="mt-xl flex flex-col justify-center gap-sm sm:flex-row">
          <WhatsAppButton
            variant="primary"
            label="Send car photos on WhatsApp"
            message={`Hi, I just submitted my ${done.year} ${done.brand} ${done.model} on your website to sell. Sharing photos here.`}
          />
          <Button variant="secondary" onClick={() => setDone(null)}>
            Submit another car
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-md border border-hairline p-lg md:p-xl">
      <h2 className="text-display-sm">Tell us about your car</h2>
      <div className="grid gap-md sm:grid-cols-2">
        <Field label="Your name" htmlFor="s-name" required error={errors.name?.message}>
          <Input id="s-name" autoComplete="name" aria-invalid={!!errors.name} {...register("name")} />
        </Field>
        <Field label="Phone number" htmlFor="s-phone" required error={errors.phone?.message}>
          <Input id="s-phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="98XXXXXXXX" aria-invalid={!!errors.phone} {...register("phone")} />
        </Field>
        <Field label="Brand" htmlFor="s-brand" required error={errors.brand?.message}>
          <Input id="s-brand" list="brand-list" placeholder="e.g. Hyundai" aria-invalid={!!errors.brand} {...register("brand")} />
          <datalist id="brand-list">
            {KNOWN_BRANDS.map((b) => (
              <option key={b} value={b} />
            ))}
          </datalist>
        </Field>
        <Field label="Model" htmlFor="s-model" required error={errors.model?.message}>
          <Input id="s-model" placeholder="e.g. i20" aria-invalid={!!errors.model} {...register("model")} />
        </Field>
        <Field label="Year" htmlFor="s-year" required error={errors.year?.message}>
          <NativeSelect id="s-year" defaultValue="" aria-invalid={!!errors.year} {...register("year")}>
            <option value="" disabled>
              Select year
            </option>
            {YEARS.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </NativeSelect>
        </Field>
        <Field label="KM driven" htmlFor="s-km" required error={errors.kmDriven?.message}>
          <Input id="s-km" type="number" inputMode="numeric" placeholder="e.g. 45000" aria-invalid={!!errors.kmDriven} {...register("kmDriven")} />
        </Field>
        <Field
          label="Expected price (₹)"
          htmlFor="s-price"
          error={errors.expectedPrice?.message}
          hint={expected && Number(expected) > 0 ? formatPrice(Number(expected)) : "Optional"}
        >
          <Input id="s-price" type="number" inputMode="numeric" placeholder="e.g. 450000" aria-invalid={!!errors.expectedPrice} {...register("expectedPrice")} />
        </Field>
        <Field label="City / Area" htmlFor="s-area" required error={errors.area?.message}>
          <Input id="s-area" placeholder="e.g. Wanowrie, Pune" aria-invalid={!!errors.area} {...register("area")} />
        </Field>
      </div>
      <Field label="Message" htmlFor="s-message" hint="Optional: condition, service history, anything else">
        <Textarea id="s-message" rows={3} {...register("message")} />
      </Field>
      <p className="border-l-2 border-primary bg-surface-soft px-md py-sm text-body-sm text-body-strong">Our team will call you to inspect the car.</p>
      <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto sm:justify-self-start">
        Get My Car Valued
      </Button>
    </form>
  );
}
