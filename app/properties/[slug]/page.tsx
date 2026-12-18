import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronRight, MapPin } from "lucide-react";
import { PropertyGallery } from "@/components/property/property-gallery";
import { EnquiryActions } from "@/components/property/enquiry-actions";
import { ShareButton } from "@/components/property/share-button";
import { PropertyCard } from "@/components/property/property-card";
import { listingText, StatusDot, statusText } from "@/components/property/status-badge";
import { MapEmbed } from "@/components/shared/map-embed";
import { DemoNotice } from "@/components/shared/demo-notice";
import { getAllProperties, getProperty, getRelated } from "@/lib/properties";
import { photos } from "@/lib/photos";
import { areaLabel, counties, placeLabel, propertyTypes } from "@/lib/taxonomy";
import { formatAcres, formatArea, formatDate, formatKES } from "@/lib/format";
import { propertyUrl } from "@/lib/contact";
import { site } from "@/lib/site";
import type { Property } from "@/lib/types";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllProperties().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/properties/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProperty(slug);
  if (!p) return {};
  const title = `${p.title} ${listingText(p).toLowerCase()} in ${areaLabel(p)}`;
  const cover = photos[p.images[0]];
  return {
    title,
    description: `${p.summary} ${p.listing === "rent" ? `${formatKES(p.price)} per month` : formatKES(p.price)}. Ref ${p.ref}.`,
    alternates: { canonical: `/properties/${p.slug}/` },
    openGraph: {
      type: "website",
      title,
      description: p.summary,
      url: `/properties/${p.slug}/`,
      images: [{ url: `${cover.src}?w=1200&h=630&fit=crop&q=80`, width: 1200, height: 630, alt: cover.alt }],
    },
  };
}

export default async function PropertyPage({ params }: PageProps<"/properties/[slug]">) {
  const { slug } = await params;
  const p = getProperty(slug);
  if (!p) notFound();

  const images = p.images.map((k) => photos[k]);
  const related = getRelated(p, 3);
  const listingHref = p.segment === "commercial" ? "/commercial" : p.listing === "sale" ? "/buy" : "/rent";
  const listingLabel = p.segment === "commercial" ? "Commercial" : p.listing === "sale" ? "For sale" : "To rent";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(p)).replace(/</g, "\\u003c") }}
      />
      <div className="pt-20">
        <div className="container-page py-6 md:py-8">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-forest">
                  Home
                </Link>
              </li>
              <ChevronRight className="size-3.5" aria-hidden />
              <li>
                <Link href={listingHref} className="hover:text-forest">
                  {listingLabel}
                </Link>
              </li>
              <ChevronRight className="size-3.5" aria-hidden />
              <li>
                <Link href={`${listingHref}?location=${p.location.county}`} className="hover:text-forest">
                  {counties[p.location.county].name}
                </Link>
              </li>
              <ChevronRight className="size-3.5" aria-hidden />
              <li aria-current="page" className="text-charcoal">
                {p.title}
              </li>
            </ol>
          </nav>

          <header className="mt-6 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-sm bg-forest px-2.5 py-1 font-semibold tracking-[0.14em] text-ivory uppercase">
                  {listingText(p)}
                </span>
                <span className="rounded-sm border border-border bg-card px-2.5 py-1 font-medium text-charcoal/80">
                  {propertyTypes[p.type].label}
                </span>
                <span className="rounded-sm border border-champagne/60 bg-champagne/10 px-2.5 py-1 font-medium text-charcoal/80">
                  Demo listing
                </span>
              </div>
              <h1 className="mt-4 font-display text-4xl leading-[1.05] font-medium tracking-tight text-forest md:text-5xl lg:text-6xl">
                {p.title}
              </h1>
              <p className="mt-3 flex items-center gap-2 text-base text-muted-foreground">
                <MapPin className="size-4 text-champagne" aria-hidden />
                {placeLabel(p)}
              </p>
            </div>
            <ShareButton title={`${p.title}, ${p.location.neighbourhood} — ${site.name}`} url={propertyUrl(p)} className="self-start md:self-auto" />
          </header>
        </div>

        <div className="container-page">
          <PropertyGallery images={images} title={p.title} />
        </div>

        <div className="container-page grid gap-12 py-12 lg:grid-cols-[1fr_380px] lg:gap-16 lg:py-16">
          <div className="min-w-0">
            <KeyFacts property={p} />

            <section className="mt-12" aria-labelledby="about-heading">
              <h2 id="about-heading" className="font-display text-3xl text-forest">
                About this property
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-charcoal">{p.summary}</p>
              <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
                {p.description.map((para) => (
                  <p key={para.slice(0, 32)}>{para}</p>
                ))}
              </div>
            </section>

            <section className="mt-12" aria-labelledby="amenities-heading">
              <h2 id="amenities-heading" className="font-display text-3xl text-forest">
                Amenities and facilities
              </h2>
              <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {p.amenities.map((a) => (
                  <li key={a} className="flex items-start gap-3 border-b border-border/70 pb-3 text-charcoal">
                    <Check className="mt-0.5 size-4 shrink-0 text-champagne" aria-hidden />
                    {a}
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-12" aria-labelledby="location-heading">
              <h2 id="location-heading" className="font-display text-3xl text-forest">
                Location
              </h2>
              <p className="mt-3 text-muted-foreground">
                {areaLabel(p)}. The map shows the general area; the exact address is
                shared when a viewing is confirmed.
              </p>
              <MapEmbed
                className="mt-6"
                query={`${p.location.lat},${p.location.lng}`}
                title={`Approximate location: ${areaLabel(p)}`}
                zoom={14}
              />
            </section>

            <DemoNotice className="mt-12" />
          </div>

          <aside className="order-first lg:sticky lg:top-28 lg:order-none lg:self-start" aria-label="Price and enquiry">
            <div className="rounded-md border border-border bg-card p-6 shadow-[0_24px_60px_-40px_rgba(18,38,30,0.55)]">
              <p className="eyebrow text-[0.65rem] text-muted-foreground">
                {p.listing === "sale" ? "Asking price" : "Rent"}
              </p>
              <p className="mt-2 font-display text-4xl font-semibold tracking-tight text-forest">
                {formatKES(p.price)}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {p.listing === "rent" ? (p.priceNote ?? "per month") : (p.priceNote ?? "Negotiable on enquiry")}
              </p>
              <dl className="mt-5 grid grid-cols-2 gap-3 border-y border-border py-4 text-sm">
                <div>
                  <dt className="text-muted-foreground">Status</dt>
                  <dd className="mt-0.5 font-medium text-charcoal">
                    <StatusDot property={p} />
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Reference</dt>
                  <dd className="mt-0.5 font-medium text-charcoal">{p.ref}</dd>
                </div>
              </dl>
              <div className="mt-5">
                <EnquiryActions property={p} />
              </div>
              <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                Quote reference <strong className="font-semibold text-charcoal">{p.ref}</strong> when you call. Our
                lines are open {site.hours[0].days}, {site.hours[0].time}.
              </p>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="border-t border-border bg-ivory-deep/50 py-16 md:py-20" aria-labelledby="related-heading">
            <div className="container-page">
              <h2 id="related-heading" className="font-display text-4xl text-forest">
                Related properties
              </h2>
              <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((r) => (
                  <li key={r.slug} className="flex">
                    <PropertyCard property={r} className="w-full" />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </div>
    </>
  );
}

function KeyFacts({ property: p }: { property: Property }) {
  const facts: { label: string; value: string }[] = [
    { label: "Property type", value: propertyTypes[p.type].label },
    { label: "Category", value: p.segment === "commercial" ? "Commercial" : "Residential" },
  ];
  if (p.bedrooms !== undefined)
    facts.push({
      label: "Bedrooms",
      value: p.bedrooms === 0 ? (p.type === "bedsitter" ? "Bedsitter (open plan)" : "Studio (open plan)") : String(p.bedrooms),
    });
  if (p.bathrooms !== undefined) facts.push({ label: "Bathrooms", value: String(p.bathrooms) });
  if (p.floorArea) facts.push({ label: p.segment === "commercial" ? "Lettable area" : "Floor area", value: formatArea(p.floorArea) });
  if (p.landArea) facts.push({ label: "Land size", value: `${formatAcres(p.landArea)} (${new Intl.NumberFormat("en-KE").format(Math.round(p.landArea * 4046.86))} m²)` });
  if (p.parking) facts.push({ label: "Parking", value: `${p.parking} ${p.parking === 1 ? "space" : "spaces"}` });
  if (p.furnished !== undefined) facts.push({ label: "Furnishing", value: p.furnished ? "Furnished" : "Unfurnished" });
  facts.push({ label: "Availability", value: statusText(p) });
  facts.push({ label: "Listed", value: formatDate(p.listedAt) });

  return (
    <section aria-labelledby="facts-heading">
      <h2 id="facts-heading" className="sr-only">
        Key facts
      </h2>
      <dl className="grid grid-cols-2 overflow-hidden rounded-md border-t border-l border-border bg-card sm:grid-cols-3">
        {facts.map((f) => (
          <div key={f.label} className="border-r border-b border-border px-5 py-4">
            <dt className="eyebrow text-[0.6rem] text-muted-foreground">{f.label}</dt>
            <dd className="mt-1.5 font-medium text-charcoal">{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function jsonLd(p: Property) {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: p.title,
    description: p.summary,
    url: propertyUrl(p),
    datePosted: p.listedAt,
    image: p.images.map((k) => photos[k].src),
    offers: {
      "@type": "Offer",
      price: p.price,
      priceCurrency: "KES",
      businessFunction: p.listing === "sale" ? "https://schema.org/Sell" : "https://schema.org/LeaseOut",
      availability: p.status === "under-offer" ? "https://schema.org/LimitedAvailability" : "https://schema.org/InStock",
      seller: { "@type": "RealEstateAgent", name: site.name, telephone: site.phones[0].tel },
    },
    contentLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: p.location.town,
        addressRegion: `${counties[p.location.county].county} County`,
        addressCountry: "KE",
      },
      geo: { "@type": "GeoCoordinates", latitude: p.location.lat, longitude: p.location.lng },
    },
  };
}
