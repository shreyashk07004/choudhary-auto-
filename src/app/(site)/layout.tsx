import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { MotionEffects } from "@/components/motion/MotionEffects";
import { SiteLoader } from "@/components/motion/SiteLoader";

// Runs before the page paints, so scroll-reveal content starts hidden instead of flashing.
const MOTION_BOOT = `if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("motion")`;

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: MOTION_BOOT }} />
      <SiteLoader />
      <MotionEffects />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-md focus:top-md focus:z-50 focus:bg-primary focus:p-sm focus:text-white">
        Skip to content
      </a>
      <Header />
      <main id="main" className="min-h-[60vh]">
        {children}
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
