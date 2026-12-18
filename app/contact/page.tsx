import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/shared/page-hero";
import { EnquiryForm } from "@/components/shared/enquiry-form";
import { MapEmbed } from "@/components/shared/map-embed";
import { site } from "@/lib/site";
import { mailLink, telLink, whatsappLink } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Call, WhatsApp or email ${site.name}. Office in ${site.office.line2}. Business hours, directions and property enquiries.`,
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="We'd like to hear from you"
        intro="Call, send a WhatsApp message or email us. For a specific listing, include its reference so we can help straight away."
        image="westlands"
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild variant="gold" size="xl">
            <a href={telLink()}>
              <Phone /> Call {site.phones[0].display}
            </a>
          </Button>
          <Button asChild variant="onDark" size="xl">
            <a href={whatsappLink(`Hello ${site.name}, I have a property enquiry.`)} target="_blank" rel="noopener noreferrer">
              <MessageCircle /> WhatsApp us
            </a>
          </Button>
        </div>
      </PageHero>

      <section className="py-16 md:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="space-y-10">
            <ContactBlock icon={Phone} title="Telephone">
              <ul className="space-y-3">
                {site.phones.map((p) => (
                  <li key={p.tel}>
                    <a href={telLink(p.tel)} className="text-xl font-medium text-charcoal hover:text-forest">
                      {p.display}
                    </a>
                    <span className="block text-sm text-muted-foreground">{p.label}</span>
                  </li>
                ))}
              </ul>
            </ContactBlock>

            <ContactBlock icon={MessageCircle} title="WhatsApp">
              <a
                href={whatsappLink(`Hello ${site.name}, I have a property enquiry.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xl font-medium text-charcoal hover:text-forest"
              >
                {site.whatsappDisplay}
              </a>
              <p className="mt-1 text-sm text-muted-foreground">
                The fastest way to reach us. Send a listing reference, photos or your brief.
              </p>
            </ContactBlock>

            <ContactBlock icon={Mail} title="Email">
              <a href={mailLink("Property enquiry")} className="text-xl font-medium break-all text-charcoal hover:text-forest">
                {site.email}
              </a>
            </ContactBlock>

            <ContactBlock icon={MapPin} title="Office">
              <address className="text-lg leading-relaxed text-charcoal not-italic">
                {site.office.line1}
                <br />
                {site.office.line2}
                <br />
                {site.office.country}
              </address>
              <p className="mt-1 text-sm text-muted-foreground">Visits by appointment, so the right agent is available.</p>
            </ContactBlock>

            <ContactBlock icon={Clock} title="Business hours">
              <dl className="space-y-2">
                {site.hours.map((h) => (
                  <div key={h.days} className="flex flex-wrap justify-between gap-x-6 border-b border-border/70 pb-2 text-charcoal">
                    <dt>{h.days}</dt>
                    <dd className="text-muted-foreground">{h.time}</dd>
                  </div>
                ))}
              </dl>
            </ContactBlock>
          </div>

          <div>
            <div className="rounded-md border border-border bg-card p-6 shadow-[0_24px_60px_-40px_rgba(18,38,30,0.5)] md:p-10">
              <h2 className="font-display text-3xl text-forest">Send an enquiry</h2>
              <p className="mt-2 mb-8 text-muted-foreground">
                Fill in the details below and choose how you&apos;d like to send them.
              </p>
              <EnquiryForm tone="card" />
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="container-page">
          <h2 className="mb-6 font-display text-3xl text-forest">Find our office</h2>
          <MapEmbed query={site.office.mapQuery} title={`${site.name}: ${site.office.line1}, ${site.office.line2}`} zoom={15} />
        </div>
      </section>
    </>
  );
}

function ContactBlock({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof Phone;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-5">
      <span className="grid size-12 shrink-0 place-items-center rounded-full border border-border bg-card text-champagne">
        <Icon className="size-5" aria-hidden />
      </span>
      <div className="min-w-0 flex-1">
        <h2 className="eyebrow mb-3 text-muted-foreground">{title}</h2>
        {children}
      </div>
    </div>
  );
}
