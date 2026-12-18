import Image from "next/image";
import type { ReactNode } from "react";
import { photos, type PhotoKey } from "@/lib/photos";

/** Compact image-led header for inner pages. */
export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  image: PhotoKey;
  children?: ReactNode;
}) {
  const photo = photos[image];
  return (
    <section className="relative isolate overflow-hidden bg-forest-deep pt-20">
      <Image
        src={photo.src}
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover opacity-45"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-deep via-forest-deep/80 to-forest-deep/30" />
      <div className="container-page py-16 md:py-24">
        <p className="eyebrow flex items-center gap-3 text-champagne">
          <span aria-hidden className="h-px w-8 bg-current" />
          {eyebrow}
        </p>
        <h1 className="mt-5 max-w-3xl font-display text-5xl leading-[1.02] font-medium tracking-tight text-ivory md:text-6xl lg:text-7xl">
          {title}
        </h1>
        {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ivory/80">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
