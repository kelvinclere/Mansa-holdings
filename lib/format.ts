import type { Property } from "./types";

const kes = new Intl.NumberFormat("en-KE", { maximumFractionDigits: 0 });

/** "KES 18,500,000" */
export function formatKES(value: number) {
  return `KES ${kes.format(value)}`;
}

/** Short form for cards and filters: "KES 18.5M", "KES 95K". */
export function formatKESShort(value: number) {
  if (value >= 1_000_000_000) return `KES ${trim(value / 1_000_000_000)}B`;
  if (value >= 1_000_000) return `KES ${trim(value / 1_000_000)}M`;
  if (value >= 1_000) return `KES ${trim(value / 1_000)}K`;
  return `KES ${value}`;
}

function trim(n: number) {
  return Number(n.toFixed(n < 10 ? 2 : 1)).toString();
}

export function priceLabel(p: Property) {
  return p.listing === "rent" ? `${formatKES(p.price)} / month` : formatKES(p.price);
}

const SQFT_PER_SQM = 10.7639;
const n0 = new Intl.NumberFormat("en-KE", { maximumFractionDigits: 0 });

export function formatArea(sqm: number) {
  return `${n0.format(sqm)} m² (${n0.format(sqm * SQFT_PER_SQM)} ft²)`;
}

export function formatAreaShort(sqm: number) {
  return `${n0.format(sqm)} m²`;
}

const fractions: Record<number, string> = { 0.125: "⅛", 0.25: "¼", 0.5: "½", 0.75: "¾" };

export function formatAcres(acres: number) {
  const f = fractions[acres];
  if (f) return `${f} acre`;
  return `${acres} ${acres === 1 ? "acre" : "acres"}`;
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-KE", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
