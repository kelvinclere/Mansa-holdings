import { areaLabel } from "./taxonomy";
import { site } from "./site";
import type { Property } from "./types";

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function telLink(tel: string = site.phones[0].tel) {
  return `tel:${tel}`;
}

export function mailLink(subject: string, body = "") {
  const params = new URLSearchParams({ subject, body });
  // URLSearchParams encodes spaces as "+", which mail clients show literally.
  return `mailto:${site.email}?${params.toString().replace(/\+/g, "%20")}`;
}

export function propertyUrl(p: Pick<Property, "slug">) {
  return `${site.url}/properties/${p.slug}/`;
}

export function propertyEnquiryMessage(p: Property) {
  return [
    `Hello ${site.name}, I'm interested in this property:`,
    ``,
    `${p.title} — ${areaLabel(p)}`,
    `Reference: ${p.ref}`,
    propertyUrl(p),
    ``,
    `Please share more details.`,
  ].join("\n");
}

export function viewingMessage(p: Property, date?: string, time?: string, name?: string) {
  return [
    `Hello ${site.name}, I would like to schedule a viewing.`,
    ``,
    `Property: ${p.title} — ${areaLabel(p)}`,
    `Reference: ${p.ref}`,
    date ? `Preferred date: ${date}` : `Preferred date: (please suggest)`,
    time ? `Preferred time: ${time}` : null,
    name ? `Name: ${name}` : null,
    ``,
    propertyUrl(p),
  ]
    .filter((l) => l !== null)
    .join("\n");
}
