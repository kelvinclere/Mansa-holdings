import { areaLabel } from "@/lib/taxonomy";
import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { photos } from "@/lib/photos";
import { formatKES } from "@/lib/format";
import { propertyTypes } from "@/lib/taxonomy";
import type { Property } from "@/lib/types";
import { cn } from "@/lib/utils";
import { PropertySpecs } from "./property-specs";
import { listingText, StatusDot } from "./status-badge";

export function PropertyCard({
  property: p,
  priority,
  className,
}: {
  property: Property;
  priority?: boolean;
  className?: string;
}) {
  const cover = photos[p.images[0]];
  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-md border border-border/80 bg-card transition-shadow duration-300 hover:shadow-[0_18px_40px_-24px_rgba(18,38,30,0.45)]",
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-ivory-deep">
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          priority={priority}
          sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          <span className="rounded-sm bg-forest/95 px-2.5 py-1 text-[0.7rem] font-semibold tracking-[0.14em] text-ivory uppercase">
            {listingText(p)}
          </span>
          <span className="rounded-sm bg-ivory/95 px-2 py-1 text-[0.68rem] font-medium tracking-wide text-charcoal/75">
            Demo listing
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-3 text-xs">
          <span className="eyebrow text-[0.65rem] text-champagne">{propertyTypes[p.type].label}</span>
          <StatusDot property={p} className="text-muted-foreground" />
        </div>
        <h3 className="mt-2 font-display text-2xl leading-tight font-medium text-forest">
          <Link href={`/properties/${p.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {p.title}
          </Link>
        </h3>
        <p className="mt-1.5 flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="size-3.5 shrink-0" aria-hidden />
          {areaLabel(p)}
        </p>
        <PropertySpecs property={p} className="mt-4 mb-5" />
        <div className="mt-auto flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-t border-border/70 pt-4">
          <p className="text-lg font-semibold tracking-tight whitespace-nowrap text-charcoal">
            {formatKES(p.price)}
            {p.listing === "rent" && <span className="text-sm font-normal text-muted-foreground"> / month</span>}
            {p.priceNote === "per plot" && <span className="text-sm font-normal text-muted-foreground"> / plot</span>}
          </p>
          <span className="text-xs whitespace-nowrap text-muted-foreground">Ref {p.ref}</span>
        </div>
      </div>
      <span aria-hidden className="pointer-events-none absolute inset-0 rounded-md ring-champagne/0 ring-inset transition group-focus-within:ring-2 group-focus-within:ring-champagne" />
    </article>
  );
}
