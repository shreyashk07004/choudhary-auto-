import type { Metadata } from "next";
import seed from "@/data/seed-cars.json";
import { CarDetail } from "@/components/cars/CarDetail";
import { carTitle, formatPrice } from "@/lib/format";

type Props = { params: Promise<{ slug: string }> };

// Data lives in the browser in demo mode, so metadata uses the seed list (with a generic fallback).
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const car = seed.cars.find((c) => c.slug === slug);
  if (!car) {
    return { title: "Used Car for Sale in Pune", description: "View this pre-owned car at Chowdhary Trading Company, Pune Camp." };
  }
  const title = `${carTitle(car)} ${car.variant} for Sale in Pune`;
  const description = `${carTitle(car)} ${car.variant}, ${car.fuel}, ${car.transmission}, ${car.kmDriven.toLocaleString("en-IN")} km, at ${formatPrice(car.price)}. Inspected used car at Chowdhary Trading Company, Pune Camp.`;
  return {
    title,
    description,
    alternates: { canonical: `/cars/${slug}` },
    openGraph: { title, description, images: car.images[0] ? [{ url: car.images[0] }] : undefined },
  };
}

export default async function CarDetailPage({ params }: Props) {
  const { slug } = await params;
  return <CarDetail slug={slug} />;
}
