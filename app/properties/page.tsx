import type { Metadata } from "next";
import { ListingsPage } from "@/components/property/listings-page";

export const metadata: Metadata = {
  title: "Search All Properties",
  description:
    "Search every property for sale, to rent and to lease across Kenya. Filter by location, category, price, bedrooms and property type.",
  alternates: { canonical: "/properties/" },
};

export default function PropertiesPage() {
  return (
    <ListingsPage
      scope="all"
      eyebrow="All properties"
      title="Search every listing"
      intro="Filter by location, category, price, bedrooms and property type. Your search is saved in the page address, so you can share it."
      image="nairobiSkyline2"
    />
  );
}
