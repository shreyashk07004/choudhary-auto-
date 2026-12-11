import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import {
  BrowseByBodyType,
  BrowseByBrand,
  BrowseByBudget,
  FeaturedCars,
  HowItWorks,
  SellBanner,
  Testimonials,
  TrustStrip,
  WhyChooseUs,
} from "@/components/home/Sections";
import { FinalCTA, ShowroomSection } from "@/components/home/ShowroomSection";
import { BrandMarquee } from "@/components/motion/BrandMarquee";
import { BUSINESS, SITE_URL } from "@/config/business";

export const metadata: Metadata = {
  title: { absolute: "Used Cars in Pune Camp | Chowdhary Trading Company" },
  description:
    "Quality pre-owned cars in Pune Camp. Inspected cars, honest prices, loan help and RC transfer support. Call or WhatsApp +91 84120 88327.",
  alternates: { canonical: "/" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoDealer",
  name: BUSINESS.businessName,
  alternateName: BUSINESS.alsoKnownAs,
  url: SITE_URL,
  telephone: "+918412088327",
  image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200&q=75&auto=format&fit=crop",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Near Lashkar Police Station, Next to Tim Luck Luck Cafe, Pune Camp",
    addressLocality: "Pune",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: BUSINESS.lat, longitude: BUSINESS.lng },
  hasMap: BUSINESS.mapsLink,
  openingHours: "Mo-Sa 10:00-20:00",
  sameAs: [BUSINESS.olxLink],
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <TrustStrip />
      <BrandMarquee />
      <FeaturedCars />
      <BrowseByBudget />
      <BrowseByBodyType />
      <BrowseByBrand />
      <WhyChooseUs />
      <HowItWorks />
      <SellBanner />
      <Testimonials />
      <ShowroomSection />
      <FinalCTA />
    </>
  );
}
