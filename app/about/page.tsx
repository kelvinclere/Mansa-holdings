import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Compass,
  Eye,
  HeartHandshake,
  KeyRound,
  Scale,
  ShieldCheck,
  Sparkles,
  Store,
  Target,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { photos } from "@/lib/photos";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `${site.name} is a Kenyan real estate company offering property sales, rentals, commercial leasing and property management. Learn about our mission, values and team.`,
  alternates: { canonical: "/about/" },
};

const values = [
  { icon: ShieldCheck, title: "Integrity", text: "We describe every property accurately and tell clients what we know — and what we don't." },
  { icon: Scale, title: "Diligence", text: "Title, approvals and paperwork are checked before money moves, never after." },
  { icon: HeartHandshake, title: "Service", text: "We answer quickly, keep appointments and keep clients informed at every step." },
  { icon: Sparkles, title: "Excellence", text: "From photography to handover, we present and manage property to a high standard." },
];

const team = [
  {
    icon: KeyRound,
    title: "Residential sales",
    text: "Advises buyers and sellers of homes and land, coordinates valuations and works with advocates through to completion.",
  },
  {
    icon: Users,
    title: "Lettings",
    text: "Matches tenants with homes, from bedsitters to diplomatic residences, and handles leases, deposits and inventories.",
  },
  {
    icon: Store,
    title: "Commercial leasing",
    text: "Helps businesses find offices, retail, warehouse and industrial space, and helps landlords secure good tenants.",
  },
  {
    icon: Building2,
    title: "Property management",
    text: "Looks after landlords' property day to day: rent collection, maintenance, inspections and reporting.",
  },
];

const regions = [
  {
    name: "Nairobi & environs",
    text: "Prime residential suburbs such as Karen, Runda, Muthaiga and Lavington; apartment markets in Kilimani, Kileleshwa and Westlands; and the commercial hubs of Upper Hill, Westlands and the CBD.",
  },
  {
    name: "Kiambu & Machakos",
    text: "Fast-growing commuter suburbs along Kiambu Road, Ruaka, Syokimau and Kangundo Road, and the logistics and industrial corridors around Ruiru, Mlolongo and Athi River.",
  },
  {
    name: "The coast",
    text: "Holiday homes and beach villas in Diani and along the north coast, ocean-view apartments in Nyali, and commercial property in Mombasa.",
  },
  {
    name: "Rift Valley & western Kenya",
    text: "Family homes and business premises in Nakuru, lakeside property in Kisumu, and highland plots and commercial buildings in Eldoret.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="A Kenyan real estate company built on trust"
        intro={`${site.name} helps families, investors and businesses buy, rent and lease property across Kenya, with honest advice and careful, document-first transactions.`}
        image="nairobiSkyline"
      />

      {/* Profile */}
      <section className="py-20 md:py-28">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHeading eyebrow="Company profile" title="Who we are" />
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">
              <p>
                {site.name} is a full-service real estate company working across Kenya&apos;s residential and commercial
                property markets. We sell, let and lease homes, land, offices, retail and industrial space, and we
                manage property on behalf of landlords.
              </p>
              <p>
                Buying, renting or leasing property is one of the biggest decisions our clients make, so we put
                accuracy and transparency first. Every listing carries a reference, every transaction goes through an
                advocate, and every client gets a straight answer.
              </p>
              <p>
                Our office is in {site.office.line2}, and we work with clients across the country and in the diaspora.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="grid grid-cols-2 gap-4">
            <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-md">
              <Image src={photos.westlands.src} alt={photos.westlands.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-md">
              <Image src={photos.coastTerrace.src} alt={photos.coastTerrace.alt} fill sizes="25vw" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-md">
              <Image src={photos.kisumu.src} alt={photos.kisumu.alt} fill sizes="25vw" className="object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="bg-forest py-20 text-ivory md:py-24">
        <div className="container-page">
        <div className="grid gap-px overflow-hidden rounded-md bg-ivory/10 md:grid-cols-2">
          <Reveal className="bg-forest p-8 md:p-12">
            <Target className="size-8 text-champagne" aria-hidden />
            <h2 className="mt-6 eyebrow text-champagne">Our mission</h2>
            <p className="mt-4 font-display text-3xl leading-snug text-ivory md:text-4xl">
              To make buying, renting and leasing property in Kenya clear, safe and straightforward, through honest
              advice and excellent service.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="bg-forest p-8 md:p-12">
            <Eye className="size-8 text-champagne" aria-hidden />
            <h2 className="mt-6 eyebrow text-champagne">Our vision</h2>
            <p className="mt-4 font-display text-3xl leading-snug text-ivory md:text-4xl">
              To be the most trusted name in Kenyan real estate, the first call for anyone looking for a home, an
              investment or a place to do business.
            </p>
          </Reveal>
        </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading eyebrow="Core values" title="What we stand for" align="center" />
          </Reveal>
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, text }, i) => (
              <li key={title}>
                <Reveal delay={i * 0.06} className="h-full rounded-md border border-border bg-card p-7">
                  <Icon className="size-7 text-champagne" aria-hidden />
                  <h3 className="mt-5 font-display text-2xl text-forest">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Team */}
      <section className="bg-ivory-deep/60 py-20 md:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Our team"
              title="Specialists for every kind of property"
              intro="Each part of the business is led by a dedicated team, so you deal with people who know your kind of property in depth."
            />
          </Reveal>
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {team.map(({ icon: Icon, title, text }, i) => (
              <li key={title}>
                <Reveal delay={(i % 2) * 0.08} className="flex h-full gap-5 rounded-md border border-border bg-card p-7">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-forest text-champagne">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-display text-2xl text-forest">{title}</h3>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Expertise */}
      <section className="py-20 md:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="Market expertise"
              title="Knowledge of Kenya's property markets"
              intro="Kenya's property markets differ sharply from one town to the next. We focus on the areas we know well."
            />
            <Button asChild size="xl" className="mt-8">
              <Link href="/properties">
                Browse properties <ArrowRight />
              </Link>
            </Button>
          </Reveal>
          <ul className="divide-y divide-border border-y border-border">
            {regions.map((r) => (
              <li key={r.name} className="grid gap-2 py-6 sm:grid-cols-[200px_1fr] sm:gap-8">
                <h3 className="flex items-center gap-2 font-display text-2xl text-forest">
                  <Compass className="size-5 text-champagne" aria-hidden /> {r.name}
                </h3>
                <p className="leading-relaxed text-muted-foreground">{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-6 rounded-md bg-forest-deep p-8 text-ivory md:flex-row md:items-center md:p-12">
            <div>
              <h2 className="font-display text-3xl md:text-4xl">Let&apos;s talk about your next property</h2>
              <p className="mt-2 text-ivory/70">Buying, renting, leasing or letting — we&apos;re ready to help.</p>
            </div>
            <Button asChild variant="gold" size="xl">
              <Link href="/contact">
                Contact us <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
