import type { PhotoKey } from "./photos";
import type { CountySlug, Property, PropertyType, Segment } from "./types";

export const propertyTypes: Record<
  PropertyType,
  { label: string; plural: string; segment: Segment }
> = {
  apartment: { label: "Apartment", plural: "Apartments", segment: "residential" },
  mansion: { label: "Mansion", plural: "Mansions", segment: "residential" },
  villa: { label: "Villa", plural: "Villas", segment: "residential" },
  bungalow: { label: "Bungalow", plural: "Bungalows", segment: "residential" },
  maisonette: { label: "Maisonette", plural: "Maisonettes", segment: "residential" },
  townhouse: { label: "Townhouse", plural: "Townhouses", segment: "residential" },
  penthouse: { label: "Penthouse", plural: "Penthouses", segment: "residential" },
  plot: { label: "Residential plot", plural: "Residential plots", segment: "residential" },
  bedsitter: { label: "Bedsitter", plural: "Bedsitters", segment: "residential" },
  studio: { label: "Studio", plural: "Studios", segment: "residential" },
  "furnished-apartment": { label: "Furnished apartment", plural: "Furnished apartments", segment: "residential" },
  "family-home": { label: "Family home", plural: "Family homes", segment: "residential" },
  "luxury-residence": { label: "Luxury residence", plural: "Luxury residences", segment: "residential" },
  "mall-space": { label: "Mall space", plural: "Shopping mall spaces", segment: "commercial" },
  "retail-shop": { label: "Retail shop", plural: "Retail shops", segment: "commercial" },
  office: { label: "Office space", plural: "Office spaces", segment: "commercial" },
  "business-premises": { label: "Business premises", plural: "Business premises", segment: "commercial" },
  restaurant: { label: "Restaurant space", plural: "Restaurants", segment: "commercial" },
  warehouse: { label: "Warehouse", plural: "Warehouses", segment: "commercial" },
  industrial: { label: "Industrial space", plural: "Industrial spaces", segment: "commercial" },
  showroom: { label: "Showroom", plural: "Showrooms", segment: "commercial" },
  "commercial-building": { label: "Commercial building", plural: "Commercial buildings", segment: "commercial" },
};

export const counties: Record<
  CountySlug,
  { name: string; county: string; headline: string; blurb: string; image: PhotoKey }
> = {
  nairobi: {
    name: "Nairobi",
    county: "Nairobi",
    headline: "The capital",
    blurb: "Karen, Runda, Westlands, Kilimani, Lavington, Upper Hill and the CBD.",
    image: "nairobiSkyline",
  },
  kiambu: {
    name: "Kiambu",
    county: "Kiambu",
    headline: "Nairobi's northern suburbs",
    blurb: "Kiambu Road, Ruaka and Ruiru: family homes and growing industrial parks.",
    image: "modernHouse",
  },
  machakos: {
    name: "Machakos",
    county: "Machakos",
    headline: "Logistics and new suburbs",
    blurb: "Syokimau, Athi River and Kangundo Road: townhouses, plots and warehouses.",
    image: "plots",
  },
  mombasa: {
    name: "Mombasa",
    county: "Mombasa",
    headline: "The coast's commercial capital",
    blurb: "Nyali, Shanzu and the island: ocean-view homes and city-centre commerce.",
    image: "mombasa",
  },
  kwale: {
    name: "Kwale",
    county: "Kwale",
    headline: "Diani and the south coast",
    blurb: "Beach villas and holiday homes along Diani's white-sand coastline.",
    image: "coastTerrace",
  },
  nakuru: {
    name: "Nakuru",
    county: "Nakuru",
    headline: "Rift Valley city",
    blurb: "Milimani and the CBD: bungalows, family homes and business premises.",
    image: "bungalow",
  },
  kisumu: {
    name: "Kisumu",
    county: "Kisumu",
    headline: "The lakeside city",
    blurb: "Riat Hills, Milimani and the CBD on the shores of Lake Victoria.",
    image: "kisumu",
  },
  "uasin-gishu": {
    name: "Eldoret",
    county: "Uasin Gishu",
    headline: "Uasin Gishu County",
    blurb: "Elgon View and the CBD: highland plots and commercial buildings.",
    image: "grassland",
  },
};

/** "Karen, Nairobi County" or "Elgon View, Eldoret, Uasin Gishu County". */
export function placeLabel(p: Property) {
  const county = counties[p.location.county].county;
  const { neighbourhood, town } = p.location;
  return town === county || neighbourhood === town
    ? `${neighbourhood}, ${county} County`
    : `${neighbourhood}, ${town}, ${county} County`;
}

/** "Karen, Nairobi", or just "Ruaka" when the neighbourhood is the town. */
export function areaLabel(p: Property) {
  const { neighbourhood, town } = p.location;
  return neighbourhood === town ? town : `${neighbourhood}, ${town}`;
}
