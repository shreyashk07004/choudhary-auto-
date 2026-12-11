"use client";

import Image from "next/image";
import { useState } from "react";
import { Car as CarIcon } from "lucide-react";
import { isOptimizable } from "@/lib/image";
import { cn } from "@/lib/utils";

/** next/image for Unsplash, plain <img> for uploaded base64 / other URLs. Falls back to a placeholder. */
export function CarImage({
  src,
  alt,
  sizes = "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw",
  priority,
  className,
}: {
  src?: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return (
      <div className={cn("absolute inset-0 flex items-center justify-center bg-surface-card text-muted-soft", className)}>
        <CarIcon className="h-10 w-10" aria-hidden />
        <span className="sr-only">{alt}</span>
      </div>
    );
  }
  if (isOptimizable(src)) {
    return (
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={cn("object-cover", className)} onError={() => setFailed(true)} />
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} loading={priority ? "eager" : "lazy"} className={cn("absolute inset-0 h-full w-full object-cover", className)} onError={() => setFailed(true)} />
  );
}
