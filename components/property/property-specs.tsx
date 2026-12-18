import { Bath, BedDouble, Car, LandPlot, Ruler } from "lucide-react";
import { formatAcres, formatAreaShort } from "@/lib/format";
import type { Property } from "@/lib/types";
import { cn } from "@/lib/utils";

export function PropertySpecs({ property: p, className }: { property: Property; className?: string }) {
  const items: { icon: typeof Bath; label: string; sr: string }[] = [];
  if (p.bedrooms !== undefined)
    items.push({
      icon: BedDouble,
      label: p.bedrooms === 0 ? (p.type === "bedsitter" ? "Bedsitter" : "Studio") : `${p.bedrooms} bed`,
      sr: p.bedrooms === 0 ? "" : `${p.bedrooms} bedrooms`,
    });
  if (p.bathrooms !== undefined) items.push({ icon: Bath, label: `${p.bathrooms} bath`, sr: `${p.bathrooms} bathrooms` });
  if (p.floorArea) items.push({ icon: Ruler, label: formatAreaShort(p.floorArea), sr: `${p.floorArea} square metres` });
  if (p.landArea && !p.floorArea) items.push({ icon: LandPlot, label: formatAcres(p.landArea), sr: "" });
  if (!p.bedrooms && p.parking) items.push({ icon: Car, label: `${p.parking} parking`, sr: "" });

  return (
    <ul className={cn("flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground", className)}>
      {items.slice(0, 3).map(({ icon: Icon, label, sr }) => (
        <li key={label} className="inline-flex items-center gap-1.5">
          <Icon className="size-4 text-champagne" aria-hidden />
          <span aria-hidden={sr ? true : undefined}>{label}</span>
          {sr && <span className="sr-only">{sr}</span>}
        </li>
      ))}
    </ul>
  );
}
