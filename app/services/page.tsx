import type { Metadata } from "next";
import Image from "next/image";
import { Check, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { services } from "@/data/services";
import { photos } from "@/lib/photos";
import { site } from "@/lib/site";
import { telLink, whatsappLink } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Property sales, rentals and leasing, commercial space leasing, property management, property marketing, real estate consultancy and tenant placement across Kenya.",
  alternates: { canonical: "/services/" },
};

const buyingSteps = [
  {
    title: "Brief and shortlist",
    text: "We agree your requirements and budget, then shortlist properties, including some that are not publicly advertised.",
  },
  {
    title: "Viewings",
    text: "Accompanied viewings at times that suit you, in person or by video call for clients outside Kenya.",
  },
  {
    title: "Offer and negotiation",
    text: "We negotiate the price and terms on your behalf and confirm the agreed position in writing.",
  },
  {
    title: "Due diligence",
    text: "Your advocate carries out an official search at the Ministry of Lands, confirms ownership and encumbrances, and checks land rates and approvals. We coordinate the documents.",
  },
  {
    title: "Sale agreement and payment",
    text: "The advocates prepare the sale agreement. The deposit and balance are paid as the agreement specifies, usually through the advocates.",
  },
  {
    title: "Transfer and handover",
    text: "Stamp duty is assessed and paid, the transfer is registered, and we hand over the keys and documents.",
  },
];

const faqs = [
  {
    q: "How much stamp duty is paid when buying property in Kenya?",
    a: "Stamp duty on a property transfer is generally 4% of the value for property within a municipality and 2% for property outside municipalities, based on the government valuation. First-time home buyers using approved schemes may qualify for exemptions. Your advocate will confirm the exact amount for your transaction.",
  },
  {
    q: "What deposit is usual when renting a home?",
    a: "Most residential landlords ask for one to two months' rent as a refundable deposit, plus the first month's rent in advance. Water and electricity deposits are sometimes payable separately. We document everything in the lease and the check-in inventory.",
  },
  {
    q: "Can I buy property in Kenya from abroad?",
    a: "Yes. Many of our clients are in the diaspora. We can hold video viewings, coordinate with your advocate, and keep you updated at every stage. Under the Constitution, non-citizens can hold land on leasehold terms of up to 99 years, and agricultural land carries further restrictions; your advocate will explain how this applies to the property you choose.",
  },
  {
    q: "How are commercial rents quoted?",
    a: "Commercial space is usually quoted as a monthly rent per square foot or per square metre, plus a service charge and VAT where applicable. Leases commonly run for five years or more with agreed annual increases. We compare these terms for you so you see the full monthly cost.",
  },
  {
    q: "What does property management cost?",
    a: "Management fees are usually a percentage of the rent collected and depend on the size of the portfolio and the level of service. We agree fees in writing before we start, with no hidden charges.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Everything you need to buy, rent, lease or manage property"
        intro="One team for residential and commercial property across Kenya, from the first viewing to the last rent statement."
        image="penthouseLiving"
      />

      <nav aria-label="Services" className="sticky top-20 z-20 border-b border-border bg-ivory/95 backdrop-blur">
        <ul className="container-page flex gap-1 overflow-x-auto py-3 text-sm [scrollbar-width:none]">
          {services.map((s) => (
            <li key={s.id} className="shrink-0">
              <a href={`#${s.id}`} className="block rounded-full px-3.5 py-1.5 text-charcoal/80 transition hover:bg-ivory-deep hover:text-forest">
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="container-page py-16 md:py-24">
        <div className="space-y-20 md:space-y-28">
          {services.map((s, i) => {
            const Icon = s.icon;
            const photo = photos[s.image];
            return (
              <section key={s.id} id={s.id} className="scroll-mt-40 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <Reveal className={i % 2 ? "lg:order-2" : ""}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-md">
                    <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                  </div>
                </Reveal>
                <Reveal delay={0.1}>
                  <div className="flex items-center gap-3">
                    <span className="grid size-11 place-items-center rounded-full bg-forest text-champagne">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span className="eyebrow text-champagne">0{i + 1}</span>
                  </div>
                  <h2 className="mt-5 font-display text-4xl leading-tight text-forest md:text-5xl">{s.title}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-charcoal">{s.summary}</p>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{s.detail}</p>
                  <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {s.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-charcoal">
                        <Check className="mt-0.5 size-4 shrink-0 text-champagne" aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Button asChild variant="outline" size="xl" className="mt-8 bg-card">
                    <a
                      href={whatsappLink(`Hello ${site.name}, I'd like to know more about your ${s.title.toLowerCase()} service.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle /> Ask about {s.title.toLowerCase()}
                    </a>
                  </Button>
                </Reveal>
              </section>
            );
          })}
        </div>
      </div>

      <section className="bg-forest py-20 text-ivory md:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              tone="light"
              eyebrow="Buying in Kenya"
              title="How a purchase works, step by step"
              intro="A typical sale takes 60 to 90 days from accepted offer to registration of the transfer, depending on the title and the approvals involved."
            />
          </Reveal>
          <ol className="mt-14 grid gap-px overflow-hidden rounded-md bg-ivory/10 sm:grid-cols-2 lg:grid-cols-3">
            {buyingSteps.map((step, i) => (
              <li key={step.title} className="bg-forest p-7">
                <span className="font-display text-5xl text-champagne/70">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-display text-2xl text-ivory">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/70">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <SectionHeading eyebrow="Questions" title="Frequently asked questions" />
            <p className="mt-5 text-muted-foreground">
              General guidance only. Your advocate will confirm the legal and tax position for your transaction.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="xl">
                <a href={telLink()}>
                  <Phone /> Call us
                </a>
              </Button>
              <Button asChild size="xl" variant="whatsapp">
                <a href={whatsappLink(`Hello ${site.name}, I have a question.`)} target="_blank" rel="noopener noreferrer">
                  <MessageCircle /> WhatsApp
                </a>
              </Button>
            </div>
          </Reveal>
          <Accordion type="single" collapsible className="border-t border-border">
            {faqs.map((f) => (
              <AccordionItem key={f.q} value={f.q} className="border-b border-border">
                <AccordionTrigger className="py-5 text-left font-display text-xl text-forest hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-base leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </>
  );
}
