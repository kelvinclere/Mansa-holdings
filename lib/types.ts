import type { PhotoKey } from "./photos";

/** How the property is offered. */
export type ListingType = "sale" | "rent";

export type Segment = "residential" | "commercial";

export type PropertyType =
  // Residential
  | "apartment"
  | "mansion"
  | "villa"
  | "bungalow"
  | "maisonette"
  | "townhouse"
  | "penthouse"
  | "plot"
  | "bedsitter"
  | "studio"
  | "furnished-apartment"
  | "family-home"
  | "luxury-residence"
  // Commercial
  | "mall-space"
  | "retail-shop"
  | "office"
  | "business-premises"
  | "restaurant"
  | "warehouse"
  | "industrial"
  | "showroom"
  | "commercial-building";

export type Availability = "available" | "under-offer" | "available-soon";

export type CountySlug =
  | "nairobi"
  | "kiambu"
  | "machakos"
  | "mombasa"
  | "kwale"
  | "nakuru"
  | "kisumu"
  | "uasin-gishu";

export type Property = {
  slug: string;
  /** Reference quoted in enquiries, e.g. MH-S-0101. */
  ref: string;
  title: string;
  listing: ListingType;
  segment: Segment;
  type: PropertyType;
  location: {
    neighbourhood: string;
    town: string;
    county: CountySlug;
    /** Approximate neighbourhood coordinates — not the exact plot. */
    lat: number;
    lng: number;
  };
  /** KES. For rentals this is the monthly rent. */
  price: number;
  /** Optional note shown beside the price, e.g. "+ service charge". */
  priceNote?: string;
  bedrooms?: number;
  bathrooms?: number;
  /** Built-up / lettable floor area in square metres. */
  floorArea?: number;
  /** Land size in acres. */
  landArea?: number;
  parking?: number;
  furnished?: boolean;
  status: Availability;
  availableFrom?: string;
  featured?: boolean;
  /** ISO date the listing was added. */
  listedAt: string;
  summary: string;
  description: string[];
  amenities: string[];
  images: PhotoKey[];
};
