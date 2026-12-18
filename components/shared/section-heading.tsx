import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "dark",
  action,
  className,
  as: Heading = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  action?: ReactNode;
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
        align === "center" && "items-center text-center md:flex-col md:items-center",
        className,
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        {eyebrow && (
          <p className={cn("eyebrow flex items-center gap-3", tone === "light" ? "text-champagne" : "text-champagne", align === "center" && "justify-center")}>
            <span aria-hidden className="h-px w-8 bg-current" />
            {eyebrow}
          </p>
        )}
        <Heading
          className={cn(
            "mt-4 font-display text-4xl leading-[1.05] font-medium tracking-tight md:text-5xl",
            tone === "light" ? "text-ivory" : "text-forest",
          )}
        >
          {title}
        </Heading>
        {intro && (
          <p className={cn("mt-5 text-base leading-relaxed md:text-lg", tone === "light" ? "text-ivory/75" : "text-muted-foreground")}>
            {intro}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
