import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-content px-md py-section text-center md:px-lg lg:px-xl">
        <p className="label-upper text-muted">404</p>
        <h1 className="mt-sm text-display-md md:text-display-lg">This page took a wrong turn</h1>
        <p className="mx-auto mt-sm max-w-md text-body-md">The page you&apos;re looking for doesn&apos;t exist. Let&apos;s get you back on the road.</p>
        <div className="mt-xl flex flex-col justify-center gap-sm sm:flex-row">
          <Button asChild>
            <Link href="/cars">Browse cars</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/">Go to home</Link>
          </Button>
        </div>
      </main>
      <Footer />
    </>
  );
}
