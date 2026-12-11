"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Save } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/AdminShell";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Field } from "@/components/ui/field";
import { getSettings, updateSettings } from "@/lib/store";
import { settingsSchema, type SettingsFormValues } from "@/lib/validation";

/** Turn a "maps.google.com/maps?q=lat,lng" link into an embeddable URL when possible. */
function toEmbed(link: string, fallback: string): string {
  try {
    const u = new URL(link);
    const q = u.searchParams.get("q");
    if (q) return `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=${u.searchParams.get("z") ?? "17"}&output=embed`;
  } catch {
    /* keep fallback */
  }
  return fallback;
}

export default function SettingsPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<SettingsFormValues>({ resolver: zodResolver(settingsSchema) });

  useEffect(() => {
    const s = getSettings();
    reset({
      businessName: s.businessName,
      phone: s.phone,
      whatsapp: s.whatsapp,
      address: s.address,
      openingHours: s.openingHours,
      mapsLink: s.mapsLink,
      olxLink: s.olxLink,
    });
  }, [reset]);

  const onSubmit = (v: SettingsFormValues) => {
    const current = getSettings();
    updateSettings({ ...v, mapEmbed: toEmbed(v.mapsLink, current.mapEmbed) });
    reset(v);
    toast.success("Settings saved. The website is updated.");
  };

  return (
    <div className="max-w-3xl">
      <AdminPageHeader title="Settings" description="Business details shown across the website." />
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-lg">
        <section className="grid gap-md border border-hairline bg-canvas p-lg">
          <Field label="Business name" htmlFor="businessName" required error={errors.businessName?.message}>
            <Input id="businessName" aria-invalid={!!errors.businessName} {...register("businessName")} />
          </Field>
          <div className="grid gap-md md:grid-cols-2">
            <Field label="Phone (as shown on site)" htmlFor="phone" required error={errors.phone?.message}>
              <Input id="phone" type="tel" aria-invalid={!!errors.phone} {...register("phone")} />
            </Field>
            <Field label="WhatsApp number" htmlFor="whatsapp" required error={errors.whatsapp?.message} hint="Digits with country code, e.g. 918412088327">
              <Input id="whatsapp" inputMode="numeric" aria-invalid={!!errors.whatsapp} {...register("whatsapp")} />
            </Field>
          </div>
          <Field label="Address" htmlFor="address" required error={errors.address?.message}>
            <Textarea id="address" rows={3} aria-invalid={!!errors.address} {...register("address")} />
          </Field>
          <Field label="Opening hours" htmlFor="openingHours" required error={errors.openingHours?.message}>
            <Input id="openingHours" aria-invalid={!!errors.openingHours} {...register("openingHours")} />
          </Field>
          <Field label="Google Maps link" htmlFor="mapsLink" required error={errors.mapsLink?.message}>
            <Input id="mapsLink" type="url" aria-invalid={!!errors.mapsLink} {...register("mapsLink")} />
          </Field>
          <Field label="OLX profile link" htmlFor="olxLink" required error={errors.olxLink?.message}>
            <Input id="olxLink" type="url" aria-invalid={!!errors.olxLink} {...register("olxLink")} />
          </Field>
        </section>
        <div className="flex flex-col gap-sm sm:flex-row">
          <Button type="submit" disabled={isSubmitting || !isDirty}>
            <Save /> Save Settings
          </Button>
          <Button asChild variant="secondary">
            <a href="/" target="_blank" rel="noopener noreferrer">
              View website
            </a>
          </Button>
        </div>
      </form>
    </div>
  );
}
