import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileCheck2, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroSearch } from "@/components/home/hero-search";
import { PropertyCard } from "@/components/property/property-card";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { EnquiryForm } from "@/components/shared/enquiry-form";
import { DemoNotice } from "@/components/shared/demo-notice";
import { services } from "@/data/services";
import { countByCounty, getFeatured, getProperty, getRecent } from "@/lib/properties";
import { photos } from "@/lib/photos";
import { counties } from "@/lib/taxonomy";
import { formatKES } from "@/lib/format";
import { site } from "@/lib/site";
import { telLink, whatsappLink } from "@/lib/contact";
import type { CountySlug } from "@/lib/types";

export default function HomePage() {
  const spotlight = getProperty("five-bedroom-contemporary-villa-karen")!;
  const featured = getFeatured().filter((p) => p.slug !== spotlight.slug).slice(0, 6);
  const recent = getRecent(4);
  const counts = countByCounty();

  return (
    <>
      {/* ───────────── Hero ───────────── */}
      <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-forest-deep">
        <Image
          src={photos.glowVilla.src}
          alt={photos.glowVilla.alt}
          fill
          priority
          sizes="100vw"
          quality={80}
          className="-z-10 object-cover"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-deep via-forest-deep/55 to-forest-deep/35" />

        <div className="container-page pt-32 pb-12 md:pb-16">
          <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto]">
            <div>
              <Reveal>
                <p className="eyebrow flex items-center gap-3 text-champagne-soft">
                  <span aria-hidden className="h-px w-10 bg-current" />
                  Sales · Rentals · Commercial leasing
                </p>
                <h1 className="mt-6 max-w-4xl font-display text-[2.9rem] leading-[0.98] font-medium tracking-tight text-ivory sm:text-6xl lg:text-[5.6rem]">
                  Find your place
                  <br />
                  <em className="font-normal text-champagne-soft">in Kenya.</em>
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/85">
                  Homes, land and commercial space in Nairobi, Kiambu, Machakos, Mombasa, Nakuru, Kisumu, Eldoret and
                  the coast, with straight answers and a quick response on WhatsApp.
                </p>
              </Reveal>
              <Reveal delay={0.15} className="mt-10">
                <HeroSearch />
              </Reveal>
            </div>

            <Reveal delay={0.3} className="hidden lg:block">
              <Link
                href={`/properties/${spotlight.slug}`}
                className="group block w-72 overflow-hidden rounded-md border border-ivory/15 bg-forest-deep/60 text-ivory backdrop-blur-md transition hover:border-champagne/60"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={photos[spotlight.images[1]].src}
                    alt={photos[spotlight.images[1]].alt}
                    fill
                    sizes="288px"
                    className="object-cover"
                  />
                </div>
                <div className="p-4">
                  <p className="eyebrow text-[0.6rem] text-champagne">Featured · Demo listing</p>
                  <p className="mt-1.5 font-display text-xl leading-snug">
                    {spotlight.title}, {spotlight.location.neighbourhood}
                  </p>
                  <p className="mt-2 flex items-center justify-between text-sm text-ivory/75">
                    {formatKES(spotlight.price)}
                    <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </p>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────────── Promise strip ───────────── */}
      <section aria-label="How we work" className="border-b border-border bg-ivory">
        <div className="container-page grid divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
          {[
            {
              icon: FileCheck2,
              title: "Due diligence first",
              text: "We help you check title, approvals and outstanding rates before you commit.",
            },
            {
              icon: MapPin,
              title: "Local knowledge",
              text: "From Karen to Kisumu, we know the neighbourhoods, the prices and the practicalities.",
            },
            {
              icon: MessageCircle,
              title: "Quick response",
              text: "Every listing has a reference, so your WhatsApp enquiry reaches the right agent.",
            },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-4 py-8 md:px-8 md:first:pl-0 md:last:pr-0">
              <Icon className="mt-1 size-6 shrink-0 text-champagne" aria-hidden />
              <div>
                <h2 className="font-display text-xl font-semibold text-forest">{title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ───────────── Featured ───────────── */}
      <section className="py-20 md:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Featured properties"
              title="A selection of homes and spaces"
              intro="Residences, investment property and commercial space chosen for their location, quality and value."
              action={
                <Button asChild variant="outline" size="xl" className="bg-card">
                  <Link href="/properties">
                    View all properties <ArrowRight />
                  </Link>
                </Button>
              }
            />
          </Reveal>
          <DemoNotice className="mt-8" />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {featured.map((p, i) => (
              <li key={p.slug} className="flex">
                <Reveal delay={(i % 3) * 0.08} className="flex w-full">
                  <PropertyCard property={p} className="w-full" />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── Categories ───────────── */}
      <section className="bg-ivory-deep/60 py-20 md:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Property categories"
              title="Residential and commercial"
              intro="Search by the kind of space you need, from a bedsitter in Ruaka to a warehouse in Athi River."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <CategoryPanel
              title="Residential"
              image="duskMansion"
              href="/buy?category=residential"
              links={[
                { label: "Apartments", href: "/buy?type=apartment" },
                { label: "Villas", href: "/buy?type=villa" },
                { label: "Mansions", href: "/buy?type=mansion" },
                { label: "Maisonettes", href: "/buy?type=maisonette" },
                { label: "Townhouses", href: "/buy?type=townhouse" },
                { label: "Bungalows", href: "/buy?type=bungalow" },
                { label: "Penthouses", href: "/buy?type=penthouse" },
                { label: "Residential plots", href: "/buy?type=plot" },
                { label: "Homes to rent", href: "/rent" },
                { label: "Furnished apartments", href: "/rent?type=furnished-apartment" },
              ]}
            />
            <CategoryPanel
              title="Commercial"
              image="mallInterior"
              href="/commercial"
              links={[
                { label: "Shopping mall spaces", href: "/commercial?type=mall-space" },
                { label: "Retail shops", href: "/commercial?type=retail-shop" },
                { label: "Office spaces", href: "/commercial?type=office" },
                { label: "Business premises", href: "/commercial?type=business-premises" },
                { label: "Restaurants", href: "/commercial?type=restaurant" },
                { label: "Warehouses", href: "/commercial?type=warehouse" },
                { label: "Industrial spaces", href: "/commercial?type=industrial" },
                { label: "Showrooms", href: "/commercial?type=showroom" },
                { label: "Commercial buildings", href: "/commercial?type=commercial-building" },
              ]}
            />
          </div>
        </div>
      </section>

      {/* ───────────── Recently listed ───────────── */}
      <section className="py-20 md:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Recently listed"
              title="New to the market"
              action={
                <Button asChild variant="link" className="px-0 text-base">
                  <Link href="/properties?sort=newest">
                    See all new listings <ArrowRight />
                  </Link>
                </Button>
              }
            />
          </Reveal>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {recent.map((p, i) => (
              <li key={p.slug} className="flex">
                <Reveal delay={i * 0.06} className="flex w-full">
                  <PropertyCard property={p} className="w-full" />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── Locations ───────────── */}
      <section className="bg-forest py-20 text-ivory md:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              tone="light"
              eyebrow="Browse by location"
              title="Across Kenya"
              intro="From the capital's leafy suburbs to the lakeside, the Rift Valley and the Indian Ocean coast."
            />
          </Reveal>
          <ul className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {(Object.keys(counties) as CountySlug[]).map((slug, i) => {
              const c = counties[slug];
              const photo = photos[c.image];
              const large = i === 0 || i === 3 || i === 4 || i === 7;
              return (
                <li key={slug} className={large ? "col-span-2 md:row-span-1" : ""}>
                  <Link
                    href={`/properties?location=${slug}`}
                    className="group relative block aspect-[4/3] overflow-hidden rounded-md md:aspect-auto md:h-64"
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes={large ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/50 to-forest-deep/0" />
                    <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                      <p className="eyebrow text-[0.6rem] text-champagne-soft">{c.headline}</p>
                      <p className="mt-1 flex items-end justify-between gap-2 font-display text-2xl text-ivory md:text-3xl">
                        {c.name}
                        <span className="mb-1 font-sans text-xs font-medium text-ivory/70">
                          {counts[slug] ?? 0} {counts[slug] === 1 ? "listing" : "listings"}
                        </span>
                      </p>
                      {large && <p className="mt-1 hidden text-sm text-ivory/75 md:block">{c.blurb}</p>}
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ───────────── Services ───────────── */}
      <section className="py-20 md:py-28">
        <div className="container-page grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <SectionHeading
              eyebrow="Our services"
              title="Full-service real estate, from search to settlement"
              intro="One team for buying, selling, renting, leasing and managing property, so nothing falls between the cracks."
            />
            <Button asChild size="xl" className="mt-8">
              <Link href="/services">
                Explore our services <ArrowRight />
              </Link>
            </Button>
          </Reveal>
          <ul className="grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2">
            {services.map(({ id, title, icon: Icon, summary }) => (
              <li key={id} className="bg-ivory">
                <Link href={`/services#${id}`} className="group flex h-full flex-col p-6 transition-colors hover:bg-card">
                  <Icon className="size-6 text-champagne" aria-hidden />
                  <h3 className="mt-4 font-display text-2xl text-forest">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{summary}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-forest opacity-70 transition group-hover:opacity-100">
                    Learn more <ArrowRight className="size-4" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
            <li className="flex flex-col justify-center bg-forest p-6 text-ivory">
              <p className="font-display text-2xl">Have a property to let or sell?</p>
              <p className="mt-2 text-sm text-ivory/75">Tell us about it and we&apos;ll advise on price and next steps.</p>
              <Button asChild variant="gold" size="lg" className="mt-5 self-start">
                <a
                  href={whatsappLink(`Hello ${site.name}, I have a property I'd like to let or sell.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle /> Talk to us
                </a>
              </Button>
            </li>
          </ul>
        </div>
      </section>

      {/* ───────────── About ───────────── */}
      <section className="bg-ivory-deep/60 py-20 md:py-28">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-md">
              <Image src={photos.nairobiPark.src} alt={photos.nairobiPark.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="absolute -right-4 -bottom-6 hidden w-56 overflow-hidden rounded-md border-4 border-ivory shadow-xl md:block">
              <div className="relative aspect-square">
                <Image src={photos.carvedDoor.src} alt={photos.carvedDoor.alt} fill sizes="224px" className="object-cover" />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <SectionHeading
              eyebrow={`About ${site.name}`}
              title="A Kenyan property company built on trust"
            />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg">
              <p>
                {site.name} helps families, investors and businesses buy, rent and lease property across Kenya. We combine
                careful, document-first transactions with the personal service of a team that knows each neighbourhood.
              </p>
              <p>
                We tell you what we know and what we don&apos;t, we present every property accurately, and we keep you
                informed from the first viewing to the handover of keys.
              </p>
            </div>
            <ul className="mt-8 grid gap-3 text-sm text-charcoal sm:grid-cols-2">
              {["Honest, accurate listings", "Advocate-led conveyancing", "Clear fees, agreed upfront", "Responsive on WhatsApp"].map((t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <ShieldCheck className="size-4 text-champagne" aria-hidden /> {t}
                </li>
              ))}
            </ul>
            <Button asChild variant="outline" size="xl" className="mt-10 bg-card">
              <Link href="/about">
                More about us <ArrowRight />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>

      {/* ───────────── Enquiry ───────────── */}
      <section id="enquire" className="py-20 md:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="Property enquiry"
              title="Tell us what you're looking for"
              intro="Share your brief and we'll send you a shortlist, including properties that haven't been advertised yet."
            />
            <div className="mt-10 space-y-5">
              {site.phones.map((p) => (
                <a key={p.tel} href={telLink(p.tel)} className="group flex items-center gap-4">
                  <span className="grid size-12 place-items-center rounded-full border border-border bg-card text-forest transition group-hover:border-champagne">
                    <Phone className="size-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-xs tracking-wide text-muted-foreground uppercase">{p.label}</span>
                    <span className="text-lg font-medium text-charcoal">{p.display}</span>
                  </span>
                </a>
              ))}
              <a
                href={whatsappLink(`Hello ${site.name}, I have a property enquiry.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4"
              >
                <span className="grid size-12 place-items-center rounded-full bg-[#1f7a4d] text-white">
                  <MessageCircle className="size-5" aria-hidden />
                </span>
                <span>
                  <span className="block text-xs tracking-wide text-muted-foreground uppercase">WhatsApp</span>
                  <span className="text-lg font-medium text-charcoal">{site.whatsappDisplay}</span>
                </span>
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-md border border-border bg-card p-6 shadow-[0_24px_60px_-40px_rgba(18,38,30,0.5)] md:p-10">
              <EnquiryForm tone="card" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function CategoryPanel({
  title,
  image,
  href,
  links,
}: {
  title: string;
  image: keyof typeof photos;
  href: string;
  links: { label: string; href: string }[];
}) {
  const photo = photos[image];
  return (
    <Reveal className="overflow-hidden rounded-md border border-border bg-card">
      <Link href={href} className="group relative block aspect-[16/8] overflow-hidden">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 to-transparent" />
        <h3 className="absolute bottom-5 left-6 flex items-center gap-3 font-display text-4xl text-ivory">
          {title}
          <ArrowUpRight className="size-6 text-champagne transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden />
        </h3>
      </Link>
      <ul className="flex flex-wrap gap-2 p-6">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="inline-flex rounded-full border border-border px-3.5 py-1.5 text-sm text-charcoal/80 transition-colors hover:border-forest hover:bg-forest hover:text-ivory"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
