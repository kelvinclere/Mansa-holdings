import type { Metadata } from "next";
import { ListingsPage } from "@/components/property/listings-page";

export const metadata: Metadata = {
  title: "Houses & Apartments to Rent in Kenya",
  description:
    "Apartments, bedsitters, studios, furnished apartments, family homes and luxury residences to rent in Nairobi, Kiambu, Mombasa and across Kenya.",
  alternates: { canonical: "/rent/" },
};

export default function RentPage() {
  return (
    <ListingsPage
      scope="rent"
      eyebrow="Properties to rent"
      title="Homes to rent, from studios to luxury residences"
      intro="Apartments, bedsitters, studios, furnished apartments, family homes and luxury residences, with monthly rents shown in Kenya shillings."
      image="westlandsLiving"
    />
  );
}
