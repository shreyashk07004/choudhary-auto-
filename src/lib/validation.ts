import { z } from "zod";
import { BODY_TYPES, CAR_STATUSES, FUELS, TRANSMISSIONS } from "@/types";

const CURRENT_YEAR = new Date().getFullYear();

/** Empty inputs become undefined so coerce gives NaN → our "Enter a …" message, not "too low". */
const emptyToUndef = (v: unknown) => (v === "" || v === null ? undefined : v);

/** 10-digit Indian mobile, optional +91 / 91 / 0 prefix, spaces or dashes allowed. */
export const phoneSchema = z
  .string()
  .trim()
  .min(1, "Please enter your phone number")
  .refine((v) => /^(?:\+?91|0)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, "")), {
    message: "Enter a valid 10-digit mobile number",
  });

export const nameSchema = z.string().trim().min(2, "Please enter your name").max(60, "Name is too long");

export const enquirySchema = z.object({
  name: nameSchema,
  phone: phoneSchema,
  message: z.string().trim().max(500, "Message is too long").optional(),
});
export type EnquiryFormValues = z.infer<typeof enquirySchema>;

export const testDriveSchema = z.object({
  name: nameSchema,
  phone: phoneSchema,
  preferredDate: z.string().min(1, "Please choose a date"),
});
export type TestDriveFormValues = z.infer<typeof testDriveSchema>;

export const sellCarSchema = z.object({
  name: nameSchema,
  phone: phoneSchema,
  brand: z.string().trim().min(1, "Please enter the brand"),
  model: z.string().trim().min(1, "Please enter the model"),
  year: z.coerce
    .number({ invalid_type_error: "Enter the year" })
    .int()
    .min(1990, "Year looks too old")
    .max(CURRENT_YEAR, "Year can't be in the future"),
  kmDriven: z.coerce
    .number({ invalid_type_error: "Enter KM driven" })
    .min(0, "KM can't be negative")
    .max(1000000, "KM looks too high"),
  expectedPrice: z.preprocess(
    (v) => (v === "" || v === undefined || v === null ? undefined : Number(v)),
    z.number({ invalid_type_error: "Enter a number" }).min(10000, "Price looks too low").optional(),
  ),
  area: z.string().trim().min(2, "Please enter your city or area"),
  message: z.string().trim().max(500).optional(),
});
export type SellCarFormValues = z.infer<typeof sellCarSchema>;

export const carFormSchema = z.object({
  brand: z.string().trim().min(1, "Brand is required"),
  model: z.string().trim().min(1, "Model is required"),
  variant: z.string().trim().min(1, "Variant is required"),
  year: z.coerce.number({ invalid_type_error: "Enter a year" }).int().min(1990, "Year looks too old").max(CURRENT_YEAR, "Year can't be in the future"),
  bodyType: z.enum(BODY_TYPES as [string, ...string[]], { errorMap: () => ({ message: "Choose a body type" }) }),
  price: z.preprocess(emptyToUndef, z.coerce.number({ invalid_type_error: "Enter a price" }).min(20000, "Price looks too low").max(50000000, "Price looks too high")),
  kmDriven: z.preprocess(emptyToUndef, z.coerce.number({ invalid_type_error: "Enter KM driven" }).min(0, "KM can't be negative").max(1000000, "KM looks too high")),
  owners: z.coerce.number().int().min(1, "At least 1 owner").max(9, "Too many owners"),
  fuel: z.enum(FUELS as [string, ...string[]], { errorMap: () => ({ message: "Choose a fuel type" }) }),
  transmission: z.enum(TRANSMISSIONS as [string, ...string[]], { errorMap: () => ({ message: "Choose a transmission" }) }),
  color: z.string().trim().min(1, "Colour is required"),
  registration: z.string().trim().min(2, "RTO is required, e.g. MH-12"),
  insurance: z.string().trim().min(2, "Insurance details are required"),
  images: z.array(z.string()).min(1, "Add at least one photo"),
  features: z.array(z.string()),
  description: z.string().trim().min(10, "Write a short description (at least 10 characters)"),
  status: z.enum(CAR_STATUSES as [string, ...string[]]),
  featured: z.boolean(),
});
export type CarFormValues = z.infer<typeof carFormSchema>;

export const settingsSchema = z.object({
  businessName: z.string().trim().min(2, "Business name is required"),
  phone: z.string().trim().min(10, "Phone is required"),
  whatsapp: z.string().trim().regex(/^\d{10,13}$/, "Digits only, e.g. 918412088327"),
  address: z.string().trim().min(5, "Address is required"),
  openingHours: z.string().trim().min(3, "Opening hours are required"),
  mapsLink: z.string().trim().url("Enter a valid link"),
  olxLink: z.string().trim().url("Enter a valid link"),
});
export type SettingsFormValues = z.infer<typeof settingsSchema>;
