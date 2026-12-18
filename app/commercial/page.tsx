import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/shared/page-hero";
import { DemoNotice } from "@/components/shared/demo-notice";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Listings } from "@/components/property/listings";
import { getAllProperties } from "@/lib/properties";
import { photos, type PhotoKey } from "@/lib/photos";
import { whatsappLink } from "@/lib/contact";
import { site } from "@/lib/site";
import type { PropertyType } from "@/lib/types";

export const metadata: Metadata = {
  title: "Commercial Property for Lease & Sale in Kenya",
  description:
    "Shopping mall spaces, retail shops, offices, business premises, restaurants, warehouses, industrial space, showrooms and commercial buildings across Kenya.",
  alternates: { canonical: "/commercial/" },
};

const categories: { type: PropertyType; title: string; text: string; image: PhotoKey }[] = [
  { type: "mall-space", title: "Shopping mall spaces", text: "Anchor-adjacent units with high footfall in established malls.", image: "mallAtrium" },
  { type: "retail-shop", title: "Retail shops", text: "Street-front shops in busy town centres and along main roads.", image: "retailStore" },
  { type: "office", title: "Office spaces", text: "From serviced suites to full floors of Grade A space.", image: "brightOffice" },
  { type: "business-premises", title: "Business premises", text: "Workshops, trade counters and depots with yard space.", image: "businessUnit" },
  { type: "restaurant", title: "Restaurants", text: "Fitted kitchens and dining rooms in lifestyle centres.", image: "restaurant" },
  { type: "warehouse", title: "Warehouses", text: "Godowns near Mombasa Road, the SGR and the bypasses.", image: "warehouse" },
  { type: "industrial", title: "Industrial spaces", text: "Manufacturing units with heavy power and crane capacity.", image: "industrial" },
  { type: "showroom", title: "Showrooms", text: "Double-height, glass-fronted space on high-visibility roads.", image: "showroom" },
  { type: "commercial-building", title: "Commercial buildings", text: "Income-producing office and mixed-use buildings for sale.", image: "officeTower" },
];

export default function CommercialPage() {
  const all = getAllProperties().filter((p) => p.segment === "commercial");
  const count = (t: PropertyType) => all.filter((p) => p.type === t).length;

  return (
    <>
      <PageHero
        eyebrow="Commercial property"
        title="Space for business to grow"
        intro="Mall units, shops, offices, business premises, restaurants, warehouses, industrial space, showrooms and whole buildings, to lease or to buy."
        image="mallInterior"
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild variant="gold" size="xl">
            <a href="#listings">
              View commercial listings <ArrowRight />
            </a>
          </Button>
          <Button asChild variant="onDark" size="xl">
            <a
              href={whatsappLink(`Hello ${site.name}, I'm looking for commercial space. My requirements are:`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle /> Send us your requirements
            </a>
          </Button>
        </div>
      </PageHero>

      <section className="py-16 md:py-24">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Categories"
              title="Commercial space by type"
              intro="Choose a category to see matching listings, or send us your requirements and we'll shortlist space that fits."
            />
          </Reveal>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c, i) => {
              const photo = photos[c.image];
              const n = count(c.type);
              return (
                <li key={c.type}>
                  <Reveal delay={(i % 3) * 0.06}>
                    <Link
                      href={`/commercial?type=${c.type}#listings`}
                      className="group flex h-full gap-4 rounded-md border border-border bg-card p-3 transition hover:border-champagne hover:shadow-[0_14px_30px_-22px_rgba(18,38,30,0.5)]"
                    >
                      <div className="relative aspect-square w-24 shrink-0 overflow-hidden rounded-sm sm:w-28">
                        <Image
                          src={photo.src}
                          alt=""
                          fill
                          sizes="112px"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="flex flex-col justify-center py-1 pr-2">
                        <h3 className="font-display text-xl leading-tight text-forest">{c.title}</h3>
                        <p className="mt-1 text-sm leading-snug text-muted-foreground">{c.text}</p>
                        <p className="mt-2 text-xs font-medium text-champagne">
                          {n} {n === 1 ? "listing" : "listings"}
                        </p>
                      </div>
                    </Link>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section id="listings" className="scroll-mt-24 border-t border-border bg-ivory-deep/40 py-16 md:py-20">
        <div className="container-page">
          <SectionHeading eyebrow="Listings" title="Commercial property available" className="mb-8" />
          <DemoNotice className="mb-8" />
          <Listings scope="commercial" />
        </div>
      </section>
    </>
  );
}
