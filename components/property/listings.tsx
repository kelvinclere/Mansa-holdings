import { Suspense } from "react";
import { PropertyCard } from "./property-card";
import { PropertyExplorer } from "./property-explorer";
import { properties } from "@/data/properties";
import { applyFilters, emptyFilters, type Scope } from "@/lib/filters";

/**
 * Listings with client-side search and filters. Filter state lives in the URL
 * (e.g. /buy?location=nairobi&type=villa), so results can be shared. Until the
 * filters load in the browser, the full list is rendered statically, so
 * crawlers and no-JS visitors still see every listing.
 */
export function Listings({ scope }: { scope: Scope }) {
  return (
    <Suspense fallback={<StaticListings scope={scope} />}>
      <PropertyExplorer scope={scope} />
    </Suspense>
  );
}

function StaticListings({ scope }: { scope: Scope }) {
  const list = applyFilters(properties, scope, emptyFilters);
  return (
    <div>
      <div aria-hidden className="hidden h-[178px] rounded-md border border-border bg-card lg:block" />
      <div aria-hidden className="h-11 rounded-md border border-border bg-card lg:hidden" />
      <p className="mt-8 text-sm text-muted-foreground">
        Showing <strong className="font-semibold text-charcoal">{list.length}</strong> properties
      </p>
      <ul className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {list.map((p, i) => (
          <li key={p.slug} className="flex">
            <PropertyCard property={p} priority={i < 3} className="w-full" />
          </li>
        ))}
      </ul>
    </div>
  );
}
