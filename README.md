# Mansa Holdings — real estate website

A static marketing website for a Kenyan real estate company that sells, rents and leases residential and commercial property. It is built with Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui, Lucide icons and Motion.

There is no backend. Listings live in a TypeScript file, search and filtering run in the browser, and every enquiry goes out through WhatsApp, a phone call or the visitor's email app.

## Before going live

1. **Contact details.** Edit `lib/site.ts`: phone numbers, the WhatsApp number, the email address, the office address, business hours and `url` (or set the `NEXT_PUBLIC_SITE_URL` environment variable). Every call, WhatsApp and email button reads from this file. The phone numbers and email are set; the office address and site URL are still placeholders.
2. **Listings.** `data/properties.ts` contains **demonstration listings**. Replace them with real stock. The site labels them as demos on cards, on detail pages and in the footer. Once the listings are real, remove those notices: `components/shared/demo-notice.tsx`, the "Demo listing" badges in `property-card.tsx` and `app/properties/[slug]/page.tsx`, and the footer line.
3. **Photos.** Listing photos come from Unsplash (see `lib/photos.ts` and the `/credits` page). They illustrate each property type, not the actual properties. Add real photos to `public/` (or another image host) and reference them in `lib/photos.ts`.
4. **Copy.** Check the About and Services pages against how the company really works (for example, fees and the conveyancing process).

## Adding a property

Add an object to `data/properties.ts`. Its `slug` becomes the URL (`/properties/<slug>/`), and its `ref` is quoted in WhatsApp and email enquiries. Prices are in KES; for rentals, `price` is the monthly rent. Floor areas are in m² (ft² is calculated), and land is in acres. Use `images` to pick photos by their key in `lib/photos.ts`. Map pins use `lat`/`lng`, so give the neighbourhood rather than the exact plot.

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build   # static site written to out/
```

## Deployment

`next.config.ts` sets `output: "export"`, so `npm run build` writes a fully static site to `out/`. Upload that folder to any static host (Netlify, Cloudflare Pages, Vercel, S3, cPanel and so on). URLs use trailing slashes (`/buy/`, `/properties/<slug>/`).

Images are resized by the Unsplash CDN through a custom loader (`lib/image-loader.ts`), because static exports have no image-optimisation server. Photos hosted elsewhere are served as they are.

`cacheComponents` and `partialPrefetching` are switched off because Next.js does not yet support them with static exports.

## Structure

```
app/                    routes: /, /buy, /rent, /commercial, /properties, /properties/[slug],
                        /services, /about, /contact, /credits, sitemap.xml, robots.txt
components/layout/      header, footer, logo, WhatsApp button
components/home/        hero search
components/property/    cards, filters/explorer, gallery, share, enquiry actions
components/shared/      page hero, section heading, map, enquiry form, reveal animation
components/ui/          shadcn/ui components
data/                   properties and services content
lib/                    site config, photos, taxonomy, filters, formatting, contact links
```
