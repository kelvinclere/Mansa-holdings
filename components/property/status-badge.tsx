import { cn } from "@/lib/utils";
import { formatDate } from "@/lib/format";
import type { Property } from "@/lib/types";

export function statusText(p: Property) {
  if (p.status === "under-offer") return "Under offer";
  if (p.status === "available-soon") return p.availableFrom ? `Available ${formatDate(p.availableFrom)}` : "Available soon";
  return "Available";
}

export function listingText(p: Property) {
  if (p.listing === "sale") return "For sale";
  return p.segment === "commercial" ? "To let" : "To rent";
}

export function StatusDot({ property: p, className }: { property: Property; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5", className)}>
      <span
        aria-hidden
        className={cn(
          "size-2 rounded-full",
          p.status === "available" && "bg-emerald-600",
          p.status === "under-offer" && "bg-amber-500",
          p.status === "available-soon" && "bg-sky-600",
        )}
      />
      {statusText(p)}
    </span>
  );
}
