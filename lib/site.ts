/**
 * Company details used across the site.
 *
 * Every call, WhatsApp and email button on the site reads from here.
 * The office address and site URL are still placeholders to confirm.
 */
export const site = {
  name: "Mansa Holdings",
  legalName: "Mansa Holdings",
  tagline: "Property sales, rentals and commercial leasing across Kenya",
  description:
    "Mansa Holdings helps clients buy, rent and lease residential and commercial property across Kenya — from Nairobi and Kiambu to Mombasa, Nakuru, Kisumu and Eldoret.",
  /** Public URL of the deployed site, used for canonical links, sharing and the sitemap. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.mansaholdings.co.ke",

  phones: [
    { label: "Sales & lettings", display: "+254 790 793 622", tel: "+254790793622" },
    { label: "Commercial leasing", display: "+254 712 830 785", tel: "+254712830785" },
  ],
  /** WhatsApp number in international format, digits only (no +). */
  whatsapp: "254790793622",
  whatsappDisplay: "+254 790 793 622",
  email: "kelvinclere24@gmail.com",

  office: {
    line1: "Waiyaki Way",
    line2: "Westlands, Nairobi",
    country: "Kenya",
    /** Used for the Google Maps embed and directions link. */
    mapQuery: "Waiyaki Way, Westlands, Nairobi, Kenya",
  },

  hours: [
    { days: "Monday – Friday", time: "8:00 am – 5:30 pm" },
    { days: "Saturday", time: "9:00 am – 1:00 pm" },
    { days: "Sunday & public holidays", time: "Viewings by appointment" },
  ],
} as const;

export const nav = [
  { href: "/buy", label: "Buy" },
  { href: "/rent", label: "Rent" },
  { href: "/commercial", label: "Commercial" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
