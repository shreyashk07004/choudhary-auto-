import type { Settings } from "@/types";

/**
 * Single source of business details. These are the defaults; the admin
 * Settings page overrides them through the store (src/lib/store.ts).
 */
export const BUSINESS: Settings = {
  businessName: "Chowdhary Trading Company",
  alsoKnownAs: "Chowdhary Automobiles",
  tagline: "Quality pre-owned cars in Pune Camp, inspected and honestly priced.",
  phone: "+91 84120 88327",
  whatsapp: "918412088327",
  address: "Pune Camp, Near Lashkar Police Station, Next to Tim Luck Luck Cafe, Pune, Maharashtra",
  openingHours: "Mon–Sat 10 AM – 8 PM, Sun by appointment",
  mapsLink: "https://maps.google.com/maps?q=18.51219940185547,73.8812255859375&z=17",
  mapEmbed: "https://maps.google.com/maps?q=18.51219940185547,73.8812255859375&z=17&output=embed",
  olxLink: "https://www.olx.in/profile/469049647",
  lat: 18.51219940185547,
  lng: 73.8812255859375,
};

export const SITE_URL = "https://chowdhary-automobiles.vercel.app";

export const ADMIN_PASSWORD = "admin123";

export const BUDGETS = [
  { key: "under-3", label: "Under ₹3L", min: 0, max: 300000 },
  { key: "3-5", label: "₹3–5L", min: 300000, max: 500000 },
  { key: "5-8", label: "₹5–8L", min: 500000, max: 800000 },
  { key: "8-12", label: "₹8–12L", min: 800000, max: 1200000 },
  { key: "12-20", label: "₹12–20L", min: 1200000, max: 2000000 },
  { key: "20-plus", label: "₹20L+", min: 2000000, max: Infinity },
] as const;

export const COMMON_FEATURES = [
  "AC",
  "Power Steering",
  "Power Windows",
  "ABS",
  "Airbags",
  "Touchscreen",
  "Android Auto/Apple CarPlay",
  "Reverse Camera",
  "Parking Sensors",
  "Sunroof",
  "Alloy Wheels",
  "Cruise Control",
  "Keyless Entry",
  "Push Start",
  "Automatic Climate Control",
];

export const KNOWN_BRANDS = [
  "Maruti Suzuki",
  "Hyundai",
  "Honda",
  "Tata",
  "Mahindra",
  "Toyota",
  "Kia",
  "Volkswagen",
  "Skoda",
  "Renault",
  "MG",
  "Mercedes-Benz",
  "BMW",
  "Audi",
];
