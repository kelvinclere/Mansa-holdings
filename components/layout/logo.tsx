import Link from "next/link";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${site.name} — home`}
      className={cn("group inline-flex items-center gap-3", className)}
    >
      <svg viewBox="0 0 40 40" aria-hidden className="size-9 shrink-0">
        <rect
          x="1"
          y="1"
          width="38"
          height="38"
          rx="3"
          className={tone === "light" ? "fill-transparent stroke-champagne" : "fill-forest stroke-forest"}
          strokeWidth="1.5"
        />
        <path
          d="M10 29V13l10 9 10-9v16"
          fill="none"
          className="stroke-champagne"
          strokeWidth="2.2"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.55rem] font-semibold tracking-wide",
            tone === "light" ? "text-ivory" : "text-forest",
          )}
        >
          Mansa
        </span>
        <span
          className={cn(
            "mt-0.5 text-[0.6rem] font-semibold tracking-[0.42em] uppercase",
            tone === "light" ? "text-champagne-soft" : "text-champagne",
          )}
        >
          Holdings
        </span>
      </span>
    </Link>
  );
}
