"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { CarImage } from "./CarImage";
import { cn } from "@/lib/utils";

function Slides({
  images,
  alt,
  index,
  onIndex,
  onOpen,
  fit = "cover",
}: {
  images: string[];
  alt: string;
  index: number;
  onIndex: (i: number) => void;
  onOpen?: () => void;
  fit?: "cover" | "contain";
}) {
  const [emblaRef, embla] = useEmblaCarousel({ loop: images.length > 1, startIndex: index });

  useEffect(() => {
    if (!embla) return;
    const onSelect = () => onIndex(embla.selectedScrollSnap());
    embla.on("select", onSelect);
    return () => {
      embla.off("select", onSelect);
    };
  }, [embla, onIndex]);

  useEffect(() => {
    if (embla && embla.selectedScrollSnap() !== index) embla.scrollTo(index);
  }, [embla, index]);

  const prev = useCallback(() => embla?.scrollPrev(), [embla]);
  const next = useCallback(() => embla?.scrollNext(), [embla]);

  return (
    <div className="relative h-full">
      <div className="h-full overflow-hidden" ref={emblaRef}>
        <div className="flex h-full">
          {images.map((src, i) => (
            <div key={i} className={cn("slide-zoom relative h-full min-w-0 flex-[0_0_100%] overflow-hidden", i === index && "is-active")}>
              <button type="button" className="absolute inset-0 block w-full cursor-zoom-in" onClick={onOpen} tabIndex={onOpen ? 0 : -1} aria-label={onOpen ? "Open fullscreen photo" : undefined} disabled={!onOpen}>
                <CarImage src={src} alt={`${alt}, photo ${i + 1}`} priority={i === 0} sizes="(max-width: 1024px) 100vw, 66vw" className={fit === "contain" ? "!object-contain" : undefined} />
              </button>
            </div>
          ))}
        </div>
      </div>
      {images.length > 1 && (
        <>
          <button type="button" onClick={prev} aria-label="Previous photo" className="group/nav absolute left-sm top-1/2 z-[2] hidden h-12 w-12 -translate-y-1/2 items-center justify-center bg-canvas/90 text-ink transition-colors hover:bg-primary hover:text-white md:flex">
            <ChevronLeft className="h-6 w-6 transition-transform group-hover/nav:-translate-x-0.5" />
          </button>
          <button type="button" onClick={next} aria-label="Next photo" className="group/nav absolute right-sm top-1/2 z-[2] hidden h-12 w-12 -translate-y-1/2 items-center justify-center bg-canvas/90 text-ink transition-colors hover:bg-primary hover:text-white md:flex">
            <ChevronRight className="h-6 w-6 transition-transform group-hover/nav:translate-x-0.5" />
          </button>
        </>
      )}
    </div>
  );
}

export function CarGallery({ images, alt }: { images: string[]; alt: string }) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const list = images.length ? images : [""];

  return (
    <div>
      <div className="group relative aspect-[16/10] bg-surface-card">
        <div className="shine pointer-events-none absolute inset-0 z-[1]" aria-hidden />
        <Slides images={list} alt={alt} index={index} onIndex={setIndex} onOpen={() => setOpen(true)} />
        <span className="pointer-events-none absolute bottom-sm left-sm z-[2] overflow-hidden bg-surface-dark/85 px-xs py-xxs text-caption tabular-nums text-white">
          <span key={index} className="inline-block animate-[word-rise_0.5s_cubic-bezier(0.16,1,0.3,1)]">
            {index + 1}
          </span>
          /{list.length}
        </span>
        <button type="button" onClick={() => setOpen(true)} aria-label="View fullscreen" className="absolute bottom-sm right-sm z-[2] flex h-10 w-10 items-center justify-center bg-surface-dark/85 text-white transition-transform hover:scale-110 hover:bg-surface-dark">
          <Expand className="h-4 w-4" />
        </button>
      </div>

      {list.length > 1 && (
        <div className="no-scrollbar mt-xs flex gap-xs overflow-x-auto" role="tablist" aria-label="Photo thumbnails">
          {list.map((src, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Show photo ${i + 1}`}
              onClick={() => setIndex(i)}
              className={cn(
                "hero-fade relative aspect-[16/10] w-24 shrink-0 overflow-hidden bg-surface-card transition-opacity md:w-28",
                i === index ? "opacity-100" : "opacity-60 hover:opacity-100",
              )}
              style={{ ["--d" as string]: `${500 + i * 60}ms` }}
            >
              <CarImage src={src} alt="" sizes="112px" className="transition-transform duration-500 hover:scale-110" />
              <span className="thumb-bar" aria-hidden />
            </button>
          ))}
        </div>
      )}

      {/* Fullscreen lightbox */}
      <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/95 animate-fade-in" />
          <DialogPrimitive.Content className="lightbox-in fixed inset-0 z-50 flex flex-col focus:outline-none" aria-describedby={undefined}>
            <DialogPrimitive.Title className="sr-only">{alt} photos</DialogPrimitive.Title>
            <div className="flex h-14 items-center justify-between px-md text-white">
              <span className="text-body-sm">
                {index + 1}/{list.length}
              </span>
              <DialogPrimitive.Close className="flex h-12 w-12 items-center justify-center hover:bg-white/10" aria-label="Close fullscreen">
                <X className="h-6 w-6" />
              </DialogPrimitive.Close>
            </div>
            <div className="relative flex-1 pb-md">
              <Slides images={list} alt={alt} index={index} onIndex={setIndex} fit="contain" />
            </div>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </div>
  );
}
