import { Info } from "lucide-react";
import { cn } from "@/lib/utils";

export function DemoNotice({ className }: { className?: string }) {
  return (
    <p
      className={cn(
        "flex items-start gap-3 rounded-md border border-champagne/50 bg-champagne/10 px-4 py-3 text-sm leading-relaxed text-charcoal/80",
        className,
      )}
    >
      <Info className="mt-0.5 size-4 shrink-0 text-champagne" aria-hidden />
      <span>
        <strong className="font-semibold text-forest">Demonstration listings.</strong> The properties shown illustrate
        how listings are presented. Prices and details are representative, and photos show the property type rather
        than the specific property. Contact us for current availability.
      </span>
    </p>
  );
}
