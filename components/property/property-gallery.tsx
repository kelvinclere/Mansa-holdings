"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Images } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import type { Photo } from "@/lib/photos";
import { cn } from "@/lib/utils";

export function PropertyGallery({ images, title }: { images: Photo[]; title: string }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [slide, setSlide] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const count = images.length;

  const show = (i: number) => {
    setIndex(i);
    setOpen(true);
  };
  const go = useCallback((delta: number) => setIndex((i) => (i + delta + count) % count), [count]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go]);

  const onScroll = () => {
    const el = track.current;
    if (el) setSlide(Math.round(el.scrollLeft / el.clientWidth));
  };

  const [main, ...rest] = images;
  const side = rest.slice(0, 2);

  return (
    <>
      {/* Mobile: swipeable carousel */}
      <div className="relative md:hidden">
        <div
          ref={track}
          onScroll={onScroll}
          className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          aria-label={`${title} photos`}
          role="region"
        >
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => show(i)}
              className="relative aspect-[4/3] w-full shrink-0 snap-center"
              aria-label={`Open photo ${i + 1} of ${count}: ${img.alt}`}
            >
              <Image src={img.src} alt={img.alt} fill priority={i === 0} sizes="100vw" className="object-cover" />
            </button>
          ))}
        </div>
        <span className="pointer-events-none absolute right-3 bottom-3 rounded-sm bg-charcoal/75 px-2.5 py-1 text-xs font-medium text-ivory">
          {slide + 1} / {count}
        </span>
      </div>

      {/* Tablet & desktop: mosaic */}
      <div className="hidden gap-3 md:grid md:h-[460px] md:grid-cols-3 md:grid-rows-2 lg:h-[560px]">
        <button
          type="button"
          onClick={() => show(0)}
          className={cn(
            "group relative overflow-hidden rounded-md bg-ivory-deep",
            side.length ? "col-span-2 row-span-2" : "col-span-3 row-span-2",
          )}
          aria-label={`Open photo 1 of ${count}: ${main.alt}`}
        >
          <Image
            src={main.src}
            alt={main.alt}
            fill
            priority
            sizes="(min-width: 1280px) 860px, 66vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          />
        </button>
        {side.map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={() => show(i + 1)}
            className={cn("group relative overflow-hidden rounded-md bg-ivory-deep", side.length === 1 && "row-span-2")}
            aria-label={`Open photo ${i + 2} of ${count}: ${img.alt}`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(min-width: 1280px) 430px, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </button>
        ))}
      </div>
      <div className="mt-3 hidden justify-end md:flex">
        <Button type="button" variant="outline" size="lg" onClick={() => show(0)} className="bg-card">
          <Images /> View all {count} photos
        </Button>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-[min(1200px,96vw)] gap-0 border-none bg-forest-deep p-0 text-ivory sm:max-w-[min(1200px,96vw)]">
          <DialogTitle className="sr-only">{title} — photo gallery</DialogTitle>
          <DialogDescription className="sr-only">Use the arrow keys or buttons to move between photos.</DialogDescription>
          <div className="relative aspect-[3/2] w-full overflow-hidden rounded-t-lg bg-black">
            <Image
              key={images[index].src}
              src={images[index].src}
              alt={images[index].alt}
              fill
              sizes="96vw"
              quality={85}
              className="object-contain"
            />
            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous photo"
                  className="absolute top-1/2 left-3 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-ivory/90 text-forest shadow transition hover:bg-ivory"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next photo"
                  className="absolute top-1/2 right-3 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-ivory/90 text-forest shadow transition hover:bg-ivory"
                >
                  <ChevronRight className="size-5" />
                </button>
              </>
            )}
          </div>
          <div className="flex items-center justify-between gap-4 px-5 py-3 text-sm">
            <p className="text-ivory/80">{images[index].alt}</p>
            <p className="shrink-0 text-ivory/60">
              {index + 1} / {count}
            </p>
          </div>
          <div className="flex gap-2 overflow-x-auto px-5 pb-5">
            {images.map((img, i) => (
              <button
                key={img.src}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === index}
                className={cn(
                  "relative h-16 w-24 shrink-0 overflow-hidden rounded-sm opacity-60 ring-2 ring-transparent transition",
                  i === index && "opacity-100 ring-champagne",
                )}
              >
                <Image src={img.src} alt="" fill sizes="96px" className="object-cover" />
              </button>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
