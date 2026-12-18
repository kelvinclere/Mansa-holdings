"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState, useTransition } from "react";
import { MessageCircle, RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { PropertyCard } from "./property-card";
import { properties } from "@/data/properties";
import {
  applyFilters,
  bedroomOptions,
  effectiveDeal,
  filtersToParams,
  inScope,
  parseFilters,
  priceSteps,
  sortOptions,
  type Filters,
  type Scope,
} from "@/lib/filters";
import { counties, propertyTypes } from "@/lib/taxonomy";
import { formatKESShort } from "@/lib/format";
import { whatsappLink } from "@/lib/contact";
import { site } from "@/lib/site";
import type { CountySlug, PropertyType } from "@/lib/types";

const ANY = "any";

export function PropertyExplorer({ scope }: { scope: Scope }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();
  const filters = useMemo(() => parseFilters(new URLSearchParams(searchParams.toString())), [searchParams]);
  const [query, setQuery] = useState(filters.q);

  const scoped = useMemo(() => properties.filter((p) => inScope(p, scope)), [scope]);
  const results = useMemo(() => applyFilters(properties, scope, filters), [scope, filters]);

  const update = (patch: Partial<Filters>) => {
    const next = { ...filters, ...patch };
    // Price bands depend on buy vs rent, so reset them when the deal changes.
    if (patch.deal !== undefined && patch.deal !== filters.deal) {
      next.min = null;
      next.max = null;
    }
    if (patch.segment === "commercial") next.beds = null;
    const qs = filtersToParams(next).toString();
    startTransition(() => router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false }));
  };

  const reset = () => {
    setQuery("");
    startTransition(() => router.replace(pathname, { scroll: false }));
  };

  const activeFilters = [...filtersToParams({ ...filters, sort: "newest" }).keys()].length;

  const panel = (prefix: string) => (
    <FilterFields
      prefix={prefix}
      scope={scope}
      filters={filters}
      scoped={scoped}
      query={query}
      setQuery={setQuery}
      update={update}
    />
  );

  return (
    <div>
      {/* Desktop filters */}
      <div className="hidden rounded-md border border-border bg-card p-5 shadow-[0_10px_30px_-24px_rgba(18,38,30,0.5)] lg:block">
        {panel("d")}
      </div>

      {/* Mobile filters */}
      <div className="flex gap-2 lg:hidden">
        <form
          className="relative flex-1"
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            update({ q: query.trim() });
          }}
        >
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search area, type or ref"
            aria-label="Search properties"
            className="h-11 bg-card pl-9"
          />
        </form>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" className="h-11 bg-card px-4">
              <SlidersHorizontal /> Filters
              {activeFilters > 0 && (
                <span className="ml-1 grid size-5 place-items-center rounded-full bg-forest text-[0.7rem] text-ivory">
                  {activeFilters}
                </span>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent side="bottom" className="max-h-[88vh] overflow-y-auto rounded-t-xl bg-ivory">
            <SheetHeader>
              <SheetTitle className="font-display text-2xl text-forest">Filter properties</SheetTitle>
              <SheetDescription>Results update as you choose.</SheetDescription>
            </SheetHeader>
            <div className="px-4">{panel("m")}</div>
            <SheetFooter>
              <p className="text-center text-sm text-muted-foreground">
                {results.length} {results.length === 1 ? "property" : "properties"} match
              </p>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>

      {/* Results header */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground" aria-live="polite">
          Showing <strong className="font-semibold text-charcoal">{results.length}</strong> of {scoped.length}{" "}
          {scoped.length === 1 ? "property" : "properties"}
        </p>
        <div className="flex items-center gap-3">
          {activeFilters > 0 && (
            <Button variant="ghost" size="lg" onClick={reset}>
              <RotateCcw /> Clear filters
            </Button>
          )}
          <Label htmlFor="sort" className="sr-only">
            Sort by
          </Label>
          <Select value={filters.sort} onValueChange={(v) => update({ sort: v as Filters["sort"] })}>
            <SelectTrigger id="sort" className="h-10 min-w-48 bg-card">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map((o) => (
                <SelectItem key={o.value} value={o.value}>
                  {o.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {results.length > 0 ? (
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {results.map((p, i) => (
            <li key={p.slug} className="flex">
              <PropertyCard property={p} priority={i < 3} className="w-full" />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-6 rounded-md border border-dashed border-border bg-card px-6 py-16 text-center">
          <h2 className="font-display text-3xl text-forest">No listings match those filters</h2>
          <p className="mx-auto mt-3 max-w-md text-muted-foreground">
            Try widening your search, or tell us what you need. Many properties are shared privately before they are
            advertised.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button variant="outline" size="xl" onClick={reset}>
              <RotateCcw /> Clear filters
            </Button>
            <Button asChild variant="whatsapp" size="xl">
              <a
                href={whatsappLink(`Hello ${site.name}, I'm looking for a property and couldn't find a match on your website. Here is what I need:`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle /> Tell us on WhatsApp
              </a>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

function FilterFields({
  prefix,
  scope,
  filters,
  scoped,
  query,
  setQuery,
  update,
}: {
  prefix: string;
  scope: Scope;
  filters: Filters;
  scoped: typeof properties;
  query: string;
  setQuery: (v: string) => void;
  update: (patch: Partial<Filters>) => void;
}) {
  const deal = effectiveDeal(scope, filters);
  const steps = deal ? priceSteps[deal] : [];
  const segmentFiltered =
    filters.segment === "any" ? scoped : scoped.filter((p) => p.segment === filters.segment);
  const typeOptions = [...new Set(segmentFiltered.map((p) => p.type))].sort((a, b) =>
    propertyTypes[a].label.localeCompare(propertyTypes[b].label),
  );
  const locationOptions = [...new Set(scoped.map((p) => p.location.county))].sort((a, b) =>
    counties[a].name.localeCompare(counties[b].name),
  );
  const showBeds = scope !== "commercial" && filters.segment !== "commercial";
  const showDeal = scope === "all" || scope === "commercial";
  const showSegment = scope === "all" || scope === "sale";

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <form
        role="search"
        className="hidden flex-col gap-2 lg:col-span-4 lg:flex"
        onSubmit={(e) => {
          e.preventDefault();
          update({ q: query.trim() });
        }}
      >
        <Label htmlFor={`${prefix}-q`} className="eyebrow text-[0.65rem] text-muted-foreground">
          Keyword
        </Label>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <Input
              id={`${prefix}-q`}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Neighbourhood, town, property type or reference (e.g. Kilimani, warehouse, MH-S-0101)"
              className="h-11 bg-ivory/40 pl-9"
            />
          </div>
          <Button type="submit" size="xl">
            Search
          </Button>
        </div>
      </form>

      {showDeal && (
        <Field label={scope === "commercial" ? "Buy or lease" : "Buy or rent"} id={`${prefix}-deal`}>
          <Select value={filters.deal} onValueChange={(v) => update({ deal: v as Filters["deal"] })}>
            <SelectTrigger id={`${prefix}-deal`} className="h-11 w-full bg-ivory/40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ANY}>Buy or {scope === "commercial" ? "lease" : "rent"}</SelectItem>
              <SelectItem value="sale">Buy</SelectItem>
              <SelectItem value="rent">{scope === "commercial" ? "Lease" : "Rent"}</SelectItem>
            </SelectContent>
          </Select>
        </Field>
      )}

      {showSegment && (
        <Field label="Category" id={`${prefix}-segment`}>
          <Select
            value={filters.segment}
            onValueChange={(v) => update({ segment: v as Filters["segment"], type: "any" })}
          >
            <SelectTrigger id={`${prefix}-segment`} className="h-11 w-full bg-ivory/40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ANY}>Residential & commercial</SelectItem>
              <SelectItem value="residential">Residential</SelectItem>
              <SelectItem value="commercial">Commercial</SelectItem>
            </SelectContent>
          </Select>
        </Field>
      )}

      <Field label="Location" id={`${prefix}-location`}>
        <Select value={filters.location} onValueChange={(v) => update({ location: v as CountySlug | "any" })}>
          <SelectTrigger id={`${prefix}-location`} className="h-11 w-full bg-ivory/40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ANY}>All locations</SelectItem>
            {locationOptions.map((c) => (
              <SelectItem key={c} value={c}>
                {counties[c].name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>

      <Field label="Property type" id={`${prefix}-type`}>
        <Select value={filters.type} onValueChange={(v) => update({ type: v as PropertyType | "any" })}>
          <SelectTrigger id={`${prefix}-type`} className="h-11 w-full bg-ivory/40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ANY}>All types</SelectItem>
            {typeOptions.map((t) => (
              <SelectItem key={t} value={t}>
                {propertyTypes[t].label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>

      <Field label="Min price" id={`${prefix}-min`} hint={deal ? undefined : `Choose buy or ${scope === "commercial" ? "lease" : "rent"} first`}>
        <Select
          disabled={!deal}
          value={filters.min !== null ? String(filters.min) : ANY}
          onValueChange={(v) => update({ min: v === ANY ? null : Number(v) })}
        >
          <SelectTrigger id={`${prefix}-min`} className="h-11 w-full bg-ivory/40">
            <SelectValue placeholder="No minimum" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ANY}>No minimum</SelectItem>
            {steps
              .filter((s) => filters.max === null || s < filters.max)
              .map((s) => (
                <SelectItem key={s} value={String(s)}>
                  {formatKESShort(s)}
                  {deal === "rent" ? " / month" : ""}
                </SelectItem>
              ))}
          </SelectContent>
        </Select>
      </Field>

      <Field label="Max price" id={`${prefix}-max`} hint={deal ? undefined : `Choose buy or ${scope === "commercial" ? "lease" : "rent"} first`}>
        <Select
          disabled={!deal}
          value={filters.max !== null ? String(filters.max) : ANY}
          onValueChange={(v) => update({ max: v === ANY ? null : Number(v) })}
        >
          <SelectTrigger id={`${prefix}-max`} className="h-11 w-full bg-ivory/40">
            <SelectValue placeholder="No maximum" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ANY}>No maximum</SelectItem>
            {steps
              .filter((s) => filters.min === null || s > filters.min)
              .map((s) => (
                <SelectItem key={s} value={String(s)}>
                  {formatKESShort(s)}
                  {deal === "rent" ? " / month" : ""}
                </SelectItem>
              ))}
          </SelectContent>
        </Select>
      </Field>

      {showBeds && (
        <Field label="Bedrooms" id={`${prefix}-beds`}>
          <Select
            value={filters.beds !== null ? String(filters.beds) : ANY}
            onValueChange={(v) => update({ beds: v === ANY ? null : Number(v) })}
          >
            <SelectTrigger id={`${prefix}-beds`} className="h-11 w-full bg-ivory/40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ANY}>Any bedrooms</SelectItem>
              {bedroomOptions.map((o) => (
                <SelectItem key={o.value} value={String(o.value)}>
                  {o.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      )}
    </div>
  );
}

function Field({
  label,
  id,
  hint,
  children,
}: {
  label: string;
  id: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id} className="eyebrow text-[0.65rem] text-muted-foreground">
        {label}
      </Label>
      {children}
      {hint && <p className="text-xs text-muted-foreground/80">{hint}</p>}
    </div>
  );
}

