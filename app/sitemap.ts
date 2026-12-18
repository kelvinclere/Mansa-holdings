import type { MetadataRoute } from "next";
import { getAllProperties } from "@/lib/properties";
import { photos } from "@/lib/photos";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "buy", "rent", "commercial", "properties", "services", "about", "contact"].map((path) => ({
    url: `${site.url}/${path ? `${path}/` : ""}`,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));
  const listings = getAllProperties().map((p) => ({
    url: `${site.url}/properties/${p.slug}/`,
    lastModified: p.listedAt,
    changeFrequency: "weekly" as const,
    priority: 0.7,
    images: [photos[p.images[0]].src],
  }));
  return [...pages, ...listings];
}
