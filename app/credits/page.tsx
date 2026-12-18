import type { Metadata } from "next";
import { photos } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Photo Credits",
  description: "Credits for the photography used on this website.",
  alternates: { canonical: "/credits/" },
  robots: { index: false },
};

export default function CreditsPage() {
  const byPhotographer = new Map<string, { username: string; count: number }>();
  for (const p of Object.values(photos)) {
    const entry = byPhotographer.get(p.by) ?? { username: p.username, count: 0 };
    entry.count++;
    byPhotographer.set(p.by, entry);
  }
  const list = [...byPhotographer.entries()].sort((a, b) => a[0].localeCompare(b[0]));

  return (
    <div className="container-page pt-32 pb-20 md:pt-40 md:pb-28">
      <p className="eyebrow text-champagne">Credits</p>
      <h1 className="mt-4 font-display text-5xl text-forest md:text-6xl">Photography</h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        The photographs on this website are by the following photographers on{" "}
        <a href="https://unsplash.com/?utm_source=mansa_holdings&utm_medium=referral" className="text-forest underline underline-offset-4" target="_blank" rel="noopener noreferrer">
          Unsplash
        </a>
        , used under the Unsplash License. Listing photos illustrate each type of property; they are not photos of the
        specific demonstration listings.
      </p>
      <ul className="mt-12 grid gap-x-10 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map(([name, { username, count }]) => (
          <li key={name} className="flex items-baseline justify-between gap-4 border-b border-border/70 pb-3">
            <a
              href={`https://unsplash.com/@${username}?utm_source=mansa_holdings&utm_medium=referral`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-charcoal hover:text-forest"
            >
              {name}
            </a>
            <span className="text-sm text-muted-foreground">
              {count} {count === 1 ? "photo" : "photos"}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
