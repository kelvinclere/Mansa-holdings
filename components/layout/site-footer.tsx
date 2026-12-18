import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Logo } from "./logo";
import { site } from "@/lib/site";
import { mailLink, telLink, whatsappLink } from "@/lib/contact";

const columns = [
  {
    title: "Properties",
    links: [
      { href: "/buy", label: "Properties for sale" },
      { href: "/rent", label: "Properties to rent" },
      { href: "/commercial", label: "Commercial property" },
      { href: "/properties", label: "Search all listings" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/services", label: "Our services" },
      { href: "/about", label: "About us" },
      { href: "/contact", label: "Contact us" },
      { href: "/credits", label: "Photo credits" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="bg-forest-deep text-ivory/80">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:py-20">
        <div className="max-w-sm">
          <Logo tone="light" />
          <p className="mt-6 text-sm leading-relaxed text-ivory/70">{site.description}</p>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h2 className="eyebrow text-champagne">{col.title}</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition-colors hover:text-ivory">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h2 className="eyebrow text-champagne">Get in touch</h2>
          <ul className="mt-5 space-y-3.5 text-sm">
            {site.phones.map((p) => (
              <li key={p.tel}>
                <a href={telLink(p.tel)} className="flex items-start gap-3 hover:text-ivory">
                  <Phone className="mt-0.5 size-4 text-champagne" aria-hidden />
                  <span>
                    {p.display}
                    <span className="block text-xs text-ivory/50">{p.label}</span>
                  </span>
                </a>
              </li>
            ))}
            <li>
              <a
                href={whatsappLink(`Hello ${site.name}, I have a property enquiry.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-ivory"
              >
                <MessageCircle className="size-4 text-champagne" aria-hidden />
                WhatsApp {site.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href={mailLink("Property enquiry")} className="flex items-center gap-3 break-all hover:text-ivory">
                <Mail className="size-4 shrink-0 text-champagne" aria-hidden />
                {site.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-champagne" aria-hidden />
              <span>
                {site.office.line1}, {site.office.line2}
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="mt-0.5 size-4 shrink-0 text-champagne" aria-hidden />
              <span>
                {site.hours[0].days}, {site.hours[0].time}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-page flex flex-col gap-3 py-6 text-xs text-ivory/50 md:flex-row md:items-center md:justify-between">
          <p>© {site.legalName}. All rights reserved.</p>
          <p>
            Listings shown on this website are demonstration listings. Photography courtesy of{" "}
            <Link href="/credits" className="underline underline-offset-2 hover:text-ivory">
              Unsplash photographers
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
