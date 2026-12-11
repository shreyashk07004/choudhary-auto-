"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { CalendarCheck, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Field } from "@/components/ui/field";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { addEnquiry } from "@/lib/store";
import {
  enquirySchema,
  testDriveSchema,
  type EnquiryFormValues,
  type TestDriveFormValues,
} from "@/lib/validation";
import type { Car, EnquiryType } from "@/types";
import { carTitle } from "@/lib/format";

/** Car Enquiry (with carId) or General Contact. */
export function EnquiryForm({
  car,
  type = car ? "Car Enquiry" : "General Contact",
  defaultMessage = car ? "I'm interested in this car" : "",
  submitLabel = "Send Enquiry",
  idPrefix = "enq",
}: {
  car?: Car;
  type?: Extract<EnquiryType, "Car Enquiry" | "General Contact">;
  defaultMessage?: string;
  submitLabel?: string;
  idPrefix?: string;
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: { name: "", phone: "", message: defaultMessage },
  });

  const onSubmit = (v: EnquiryFormValues) => {
    try {
      addEnquiry({ type, name: v.name, phone: v.phone, message: v.message || undefined, carId: car?.id });
      toast.success("Thanks! We'll call you shortly.");
      reset({ name: "", phone: "", message: defaultMessage });
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Something went wrong. Please call us instead.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-md">
      <div className="grid gap-md sm:grid-cols-2">
        <Field label="Your name" htmlFor={`${idPrefix}-name`} required error={errors.name?.message}>
          <Input id={`${idPrefix}-name`} autoComplete="name" aria-invalid={!!errors.name} {...register("name")} />
        </Field>
        <Field label="Phone number" htmlFor={`${idPrefix}-phone`} required error={errors.phone?.message}>
          <Input id={`${idPrefix}-phone`} type="tel" inputMode="tel" autoComplete="tel" placeholder="98XXXXXXXX" aria-invalid={!!errors.phone} {...register("phone")} />
        </Field>
      </div>
      <Field label="Message" htmlFor={`${idPrefix}-message`} error={errors.message?.message}>
        <Textarea id={`${idPrefix}-message`} rows={4} {...register("message")} />
      </Field>
      <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto sm:justify-self-start">
        <Send /> {submitLabel}
      </Button>
    </form>
  );
}

function tomorrow(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}

export function TestDriveDialog({ car, triggerClassName }: { car: Car; triggerClassName?: string }) {
  const [open, setOpen] = useState(false);
  const today = new Date().toISOString().slice(0, 10);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TestDriveFormValues>({
    resolver: zodResolver(testDriveSchema),
    defaultValues: { name: "", phone: "", preferredDate: tomorrow() },
  });

  const onSubmit = (v: TestDriveFormValues) => {
    try {
      addEnquiry({ type: "Test Drive", name: v.name, phone: v.phone, preferredDate: v.preferredDate, carId: car.id, message: `Test drive request for ${carTitle(car)} ${car.variant}` });
      toast.success("Test drive requested! We'll call you to confirm the time.");
      reset({ name: "", phone: "", preferredDate: tomorrow() });
      setOpen(false);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Something went wrong. Please call us instead.");
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Button variant="secondary" className={triggerClassName} onClick={() => setOpen(true)}>
        <CalendarCheck /> Book a Test Drive
      </Button>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Book a Test Drive</DialogTitle>
          <DialogDescription>
            {carTitle(car)} {car.variant}. Pick a date and we&apos;ll call you to confirm.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-md">
          <Field label="Your name" htmlFor="td-name" required error={errors.name?.message}>
            <Input id="td-name" autoComplete="name" aria-invalid={!!errors.name} {...register("name")} />
          </Field>
          <Field label="Phone number" htmlFor="td-phone" required error={errors.phone?.message}>
            <Input id="td-phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="98XXXXXXXX" aria-invalid={!!errors.phone} {...register("phone")} />
          </Field>
          <Field label="Preferred date" htmlFor="td-date" required error={errors.preferredDate?.message}>
            <Input id="td-date" type="date" min={today} aria-invalid={!!errors.preferredDate} {...register("preferredDate")} />
          </Field>
          <Button type="submit" disabled={isSubmitting} className="mt-xs w-full">
            Request Test Drive
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
