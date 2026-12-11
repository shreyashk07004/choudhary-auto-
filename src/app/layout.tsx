import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";
import { SITE_URL } from "@/config/business";
import "./globals.css";

// DESIGN.md: Inter is the documented substitute for BMW Type Next Latin, at 700 / 400 / 300.
const inter = Inter({ subsets: ["latin"], weight: ["300", "400", "700"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Used Cars in Pune Camp | Chowdhary Trading Company",
    template: "%s | Chowdhary Trading Company",
  },
  description:
    "Buy quality inspected pre-owned cars in Pune Camp at honest prices. Loan help, RC transfer support and fair valuation when you sell your car. Chowdhary Automobiles, Pune.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Chowdhary Trading Company",
    title: "Used Cars in Pune Camp | Chowdhary Trading Company",
    description: "Quality pre-owned cars, honest prices and hassle-free paperwork in Pune Camp.",
    images: [{ url: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200&q=75&auto=format&fit=crop", width: 1200, height: 630 }],
  },
};

export const viewport: Viewport = { themeColor: "#1a2129", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={inter.variable} suppressHydrationWarning>
      <body>
        {children}
        <Toaster
          position="top-center"
          toastOptions={{
            unstyled: true,
            classNames: {
              toast: "flex w-[calc(100vw-32px)] max-w-sm items-center gap-sm bg-surface-dark px-md py-sm text-body-sm text-white",
              title: "font-bold",
              description: "text-on-dark-soft",
              success: "border-l-4 border-success",
              error: "border-l-4 border-error",
            },
          }}
        />
      </body>
    </html>
  );
}
