import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactCards } from "@/components/forms/ContactCards";
import { EnquiryForm } from "@/components/forms/EnquiryForms";
import { MapEmbed } from "@/components/home/ShowroomSection";
import { DirectionsButton } from "@/components/layout/ContactButtons";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Call or WhatsApp Chowdhary Trading Company on +91 84120 88327, or visit our showroom in Pune Camp near Lashkar Police Station.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Talk to us"
        description="Call, WhatsApp, or drop by the showroom. We usually reply within a few minutes during opening hours."
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />
      <div className="mx-auto max-w-content px-md md:px-lg lg:px-xl">
        <ContactCards />
      </div>

      <section className="section">
        <div className="mx-auto grid max-w-content gap-xxl px-md md:px-lg lg:grid-cols-2 lg:px-xl">
          <div>
            <h2 className="text-display-md">Send us a message</h2>
            <p className="mb-lg mt-xs text-body-md">Leave your number and we&apos;ll call you back.</p>
            <EnquiryForm type="General Contact" submitLabel="Send Message" idPrefix="contact" />
          </div>
          <div className="flex flex-col gap-md">
            <div className="relative min-h-[360px] flex-1 border border-hairline bg-surface-card lg:min-h-[440px]">
              <MapEmbed className="absolute inset-0" />
            </div>
            <DirectionsButton variant="primary" className="w-full sm:w-auto sm:self-start" />
          </div>
        </div>
      </section>
    </>
  );
}
