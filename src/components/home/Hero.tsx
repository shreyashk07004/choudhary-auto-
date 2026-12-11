import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { QuickSearch } from "./QuickSearch";
import { HeroStock } from "./HeroStock";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/layout/ContactButtons";

const HERO_IMAGE = "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1600&q=75&auto=format&fit=crop";

const HEADLINE = ["Quality", "Pre-Owned", "Cars", "in"];
const HEADLINE_ACCENT = ["Pune", "Camp"];

// Thin light streaks that pass behind the copy, like traffic at night.
const SPEED_LINES = [
  { top: "18%", dur: "3.4s", delay: "0s" },
  { top: "34%", dur: "4.2s", delay: "1.1s", blue: true },
  { top: "52%", dur: "3s", delay: "2.2s" },
  { top: "68%", dur: "4.6s", delay: "0.6s", blue: true },
  { top: "84%", dur: "3.8s", delay: "1.8s" },
];

/** DESIGN.md hero-band-dark: surface-dark navy, display-xl (64→40px mobile), white text, one blue CTA. */
export function Hero() {
  let w = 0;
  return (
    <section data-tilt className="relative overflow-hidden bg-surface-dark text-on-dark">
      <div className="headlight-sweep absolute inset-0 overflow-hidden lg:left-1/2">
        <div className="hero-media absolute -inset-6">
          <Image
            src={HERO_IMAGE}
            alt="A clean pre-owned car at our Pune Camp showroom"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="hero-kenburns object-cover opacity-30 lg:opacity-100"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-surface-dark via-surface-dark/70 to-transparent lg:via-surface-dark/20" />
      </div>
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {SPEED_LINES.map((l, i) => (
          <span
            key={i}
            className={`speed-line ${l.blue ? "is-blue" : ""}`}
            style={{ top: l.top, ["--dur" as string]: l.dur, ["--delay" as string]: l.delay }}
          />
        ))}
      </div>
      <div className="relative mx-auto max-w-content px-md pb-xxl pt-xxl md:px-lg md:pt-section lg:px-xl">
        <div className="max-w-2xl">
          <p className="label-upper hero-fade text-on-dark-soft">Pre-owned cars · Pune Camp</p>
          <h1 className="mt-md text-[40px] font-bold leading-[1.05] text-white md:text-display-xl">
            <span className="sr-only">Quality Pre-Owned Cars in Pune Camp</span>
            <span aria-hidden>
              {HEADLINE.map((word) => (
                <Fragment key={word}>
                  <span className="hero-word">
                    <span style={{ ["--i" as string]: w++ }}>{word}</span>
                  </span>{" "}
                </Fragment>
              ))}
              <span className="relative inline-block">
                {HEADLINE_ACCENT.map((word, i) => (
                  <Fragment key={word}>
                    {i > 0 && " "}
                    <span className="hero-word">
                      <span style={{ ["--i" as string]: w++ }}>{word}</span>
                    </span>
                  </Fragment>
                ))}
                <span className="hero-underline" />
              </span>
            </span>
          </h1>
          <p className="hero-fade mt-md max-w-xl text-body-md text-on-dark-soft md:text-title-md md:font-light" style={{ ["--d" as string]: "550ms" }}>
            Inspected cars, honest prices, and hassle-free paperwork. Visit our showroom or browse from home.
          </p>
          <div className="hero-fade mt-xl flex flex-col gap-sm sm:flex-row" style={{ ["--d" as string]: "700ms" }}>
            <Button asChild variant="on-dark">
              <Link href="/cars">Browse All Cars</Link>
            </Button>
            <WhatsAppButton variant="on-dark" />
          </div>
          <HeroStock />
        </div>
        <div className="hero-fade mt-xxl max-w-5xl" style={{ ["--d" as string]: "950ms" }}>
          <QuickSearch />
        </div>
      </div>
    </section>
  );
}
