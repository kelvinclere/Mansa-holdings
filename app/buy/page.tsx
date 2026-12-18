import type { Metadata } from "next";
import { ListingsPage } from "@/components/property/listings-page";

export const metadata: Metadata = {
  title: "Property for Sale in Kenya",
  description:
    "Apartments, villas, mansions, bungalows, maisonettes, townhouses, penthouses, residential plots and commercial buildings for sale across Kenya. Prices in KES.",
  alternates: { canonical: "/buy/" },
};

export default function BuyPage() {
  return (
    <ListingsPage
      scope="sale"
      eyebrow="Properties for sale"
      title="Homes, land and investment property for sale"
      intro="Apartments, villas, mansions, bungalows, maisonettes, townhouses, penthouses, residential plots and commercial buildings, from Nairobi to the coast."
      image="duskMansion"
    />
  );
}
