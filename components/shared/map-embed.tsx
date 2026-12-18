import { ExternalLink } from "lucide-react";

/** Google Maps embed (no API key required) with a link to open the full map. */
export function MapEmbed({
  query,
  title,
  zoom = 14,
  className,
}: {
  query: string;
  title: string;
  zoom?: number;
  className?: string;
}) {
  const q = encodeURIComponent(query);
  return (
    <figure className={className}>
      <div className="relative aspect-[16/10] overflow-hidden rounded-md border border-border bg-ivory-deep">
        <iframe
          title={title}
          src={`https://maps.google.com/maps?q=${q}&z=${zoom}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 size-full border-0 grayscale-[35%]"
          allowFullScreen
        />
      </div>
      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
        <span>{title}</span>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${q}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-medium text-forest underline-offset-4 hover:underline"
        >
          Open in Google Maps <ExternalLink className="size-3.5" aria-hidden />
        </a>
      </figcaption>
    </figure>
  );
}
