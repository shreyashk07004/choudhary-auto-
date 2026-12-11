export type Fuel = "Petrol" | "Diesel" | "CNG" | "Electric" | "Hybrid";
export type Transmission = "Manual" | "Automatic";
export type BodyType = "Hatchback" | "Sedan" | "SUV" | "MUV" | "Luxury";
export type CarStatus = "Available" | "Booked" | "Sold";

export type Car = {
  id: string;
  slug: string;
  brand: string;
  model: string;
  variant: string;
  year: number;
  price: number;
  kmDriven: number;
  fuel: Fuel;
  transmission: Transmission;
  bodyType: BodyType;
  owners: number;
  color: string;
  registration: string;
  insurance: string;
  images: string[];
  features: string[];
  description: string;
  status: CarStatus;
  featured: boolean;
  createdAt: string;
};

export type EnquiryType = "Car Enquiry" | "Sell My Car" | "General Contact" | "Test Drive";
export type EnquiryStatus = "New" | "Contacted" | "Closed";

export type Enquiry = {
  id: string;
  type: EnquiryType;
  name: string;
  phone: string;
  message?: string;
  carId?: string;
  sellCarDetails?: { brand: string; model: string; year: number; kmDriven: number; expectedPrice?: number };
  preferredDate?: string;
  status: EnquiryStatus;
  createdAt: string;
};

export type Settings = {
  businessName: string;
  alsoKnownAs: string;
  tagline: string;
  phone: string; // display format, e.g. "+91 84120 88327"
  whatsapp: string; // digits with country code, e.g. "918412088327"
  address: string;
  openingHours: string;
  mapsLink: string;
  mapEmbed: string;
  olxLink: string;
  lat: number;
  lng: number;
};

export const FUELS: Fuel[] = ["Petrol", "Diesel", "CNG", "Electric", "Hybrid"];
export const TRANSMISSIONS: Transmission[] = ["Manual", "Automatic"];
export const BODY_TYPES: BodyType[] = ["Hatchback", "Sedan", "SUV", "MUV", "Luxury"];
export const CAR_STATUSES: CarStatus[] = ["Available", "Booked", "Sold"];
export const ENQUIRY_TYPES: EnquiryType[] = ["Car Enquiry", "Test Drive", "Sell My Car", "General Contact"];
export const ENQUIRY_STATUSES: EnquiryStatus[] = ["New", "Contacted", "Closed"];
