import { properties } from "@/data/properties";
import type { CountySlug, Property } from "./types";

export function getAllProperties() {
  return properties;
}

export function getProperty(slug: string) {
  return properties.find((p) => p.slug === slug);
}

export function getFeatured() {
  return properties.filter((p) => p.featured);
}

export function getRecent(limit = 6) {
  return [...properties].sort((a, b) => b.listedAt.localeCompare(a.listedAt)).slice(0, limit);
}

export function getRelated(p: Property, limit = 3) {
  const score = (o: Property) =>
    (o.type === p.type ? 3 : 0) +
    (o.segment === p.segment ? 2 : 0) +
    (o.listing === p.listing ? 2 : 0) +
    (o.location.county === p.location.county ? 1 : 0);
  return properties
    .filter((o) => o.slug !== p.slug)
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit);
}

export function countByCounty() {
  const counts = {} as Record<CountySlug, number>;
  for (const p of properties) counts[p.location.county] = (counts[p.location.county] ?? 0) + 1;
  return counts;
}
