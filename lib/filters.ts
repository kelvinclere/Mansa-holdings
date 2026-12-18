import { counties, propertyTypes } from "./taxonomy";
import type { CountySlug, ListingType, Property, PropertyType, Segment } from "./types";

/** Which slice of the catalogue a listings page shows. */
export type Scope = "all" | "sale" | "rent" | "commercial";

export type Filters = {
  q: string;
  deal: ListingType | "any";
  segment: Segment | "any";
  type: PropertyType | "any";
  location: CountySlug | "any";
  min: number | null;
  max: number | null;
  beds: number | null;
  sort: SortKey;
};

export type SortKey = "newest" | "price-asc" | "price-desc" | "size-desc";

export const sortOptions: { value: SortKey; label: string }[] = [
  { value: "newest", label: "Newest first" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "size-desc", label: "Largest first" },
];

export const priceSteps: Record<ListingType, number[]> = {
  sale: [1_000_000, 5_000_000, 10_000_000, 20_000_000, 50_000_000, 100_000_000, 250_000_000, 500_000_000],
  rent: [10_000, 25_000, 50_000, 100_000, 250_000, 500_000, 1_000_000],
};

export const bedroomOptions = [
  { value: 1, label: "1+ bedrooms" },
  { value: 2, label: "2+ bedrooms" },
  { value: 3, label: "3+ bedrooms" },
  { value: 4, label: "4+ bedrooms" },
  { value: 5, label: "5+ bedrooms" },
];

export function inScope(p: Property, scope: Scope) {
  if (scope === "sale") return p.listing === "sale";
  if (scope === "rent") return p.listing === "rent" && p.segment === "residential";
  if (scope === "commercial") return p.segment === "commercial";
  return true;
}

/** The deal type implied by the page, or chosen by the visitor. */
export function effectiveDeal(scope: Scope, f: Filters): ListingType | null {
  if (scope === "sale") return "sale";
  if (scope === "rent") return "rent";
  return f.deal === "any" ? null : f.deal;
}

const isType = (v: string): v is PropertyType => v in propertyTypes;
const isCounty = (v: string): v is CountySlug => v in counties;
const num = (v: string | null) => {
  if (!v) return null;
  const n = Number(v);
  return Number.isFinite(n) && n >= 0 ? n : null;
};

export function parseFilters(params: URLSearchParams): Filters {
  const deal = params.get("deal");
  const segment = params.get("category");
  const type = params.get("type") ?? "";
  const location = params.get("location") ?? "";
  const sort = params.get("sort") as SortKey | null;
  return {
    q: params.get("q")?.slice(0, 80) ?? "",
    deal: deal === "sale" || deal === "rent" ? deal : "any",
    segment: segment === "residential" || segment === "commercial" ? segment : "any",
    type: isType(type) ? type : "any",
    location: isCounty(location) ? location : "any",
    min: num(params.get("min")),
    max: num(params.get("max")),
    beds: num(params.get("beds")),
    sort: sortOptions.some((o) => o.value === sort) ? (sort as SortKey) : "newest",
  };
}

export function filtersToParams(f: Filters) {
  const p = new URLSearchParams();
  if (f.q) p.set("q", f.q);
  if (f.deal !== "any") p.set("deal", f.deal);
  if (f.segment !== "any") p.set("category", f.segment);
  if (f.type !== "any") p.set("type", f.type);
  if (f.location !== "any") p.set("location", f.location);
  if (f.min !== null) p.set("min", String(f.min));
  if (f.max !== null) p.set("max", String(f.max));
  if (f.beds !== null) p.set("beds", String(f.beds));
  if (f.sort !== "newest") p.set("sort", f.sort);
  return p;
}

export function applyFilters(list: Property[], scope: Scope, f: Filters) {
  const deal = effectiveDeal(scope, f);
  const q = f.q.trim().toLowerCase();
  const result = list.filter((p) => {
    if (!inScope(p, scope)) return false;
    if (deal && p.listing !== deal) return false;
    if (f.segment !== "any" && p.segment !== f.segment) return false;
    if (f.type !== "any" && p.type !== f.type) return false;
    if (f.location !== "any" && p.location.county !== f.location) return false;
    if (deal && f.min !== null && p.price < f.min) return false;
    if (deal && f.max !== null && p.price > f.max) return false;
    if (f.beds !== null && (p.bedrooms ?? -1) < f.beds) return false;
    if (q) {
      const hay = [
        p.title,
        p.ref,
        p.location.neighbourhood,
        p.location.town,
        counties[p.location.county].name,
        propertyTypes[p.type].label,
        p.summary,
      ]
        .join(" ")
        .toLowerCase();
      if (!q.split(/\s+/).every((word) => hay.includes(word))) return false;
    }
    return true;
  });

  const size = (p: Property) => p.floorArea ?? (p.landArea ?? 0) * 4046.86;
  return result.sort((a, b) => {
    switch (f.sort) {
      case "price-asc":
        return a.price - b.price;
      case "price-desc":
        return b.price - a.price;
      case "size-desc":
        return size(b) - size(a);
      default:
        return b.listedAt.localeCompare(a.listedAt);
    }
  });
}

export const emptyFilters: Filters = {
  q: "",
  deal: "any",
  segment: "any",
  type: "any",
  location: "any",
  min: null,
  max: null,
  beds: null,
  sort: "newest",
};
