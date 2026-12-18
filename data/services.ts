import {
  Building2,
  ClipboardCheck,
  Compass,
  KeyRound,
  Megaphone,
  Store,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { PhotoKey } from "@/lib/photos";

export type Service = {
  id: string;
  title: string;
  icon: LucideIcon;
  summary: string;
  detail: string;
  includes: string[];
  image: PhotoKey;
};

export const services: Service[] = [
  {
    id: "property-sales",
    title: "Property sales",
    icon: KeyRound,
    summary: "Buying or selling homes, land and commercial buildings, from valuation advice to the transfer of title.",
    detail:
      "Whether you are buying your first apartment or selling a family home, we guide you through every stage of the transaction. We work alongside your advocate so that due diligence — title searches, land rates and rent clearance, and the sale agreement — is complete before any money changes hands.",
    includes: [
      "Market appraisal and pricing advice",
      "Professional photography and listing",
      "Accompanied viewings",
      "Offer negotiation",
      "Coordination with advocates, valuers and surveyors",
      "Support through to completion and handover",
    ],
    image: "glowVilla",
  },
  {
    id: "rentals-and-leasing",
    title: "Property rentals and leasing",
    icon: Users,
    summary: "Homes to rent across Kenya, from bedsitters to diplomatic residences, matched to your budget and move-in date.",
    detail:
      "We help tenants find the right home quickly and help landlords let their properties with confidence. Each tenancy is documented with a clear lease, a deposit receipt and a check-in inventory, so both parties know exactly where they stand.",
    includes: [
      "Shortlists matched to your brief",
      "Accompanied viewings, including weekends by appointment",
      "Lease preparation and renewals",
      "Deposit handling and inventories",
      "Furnished and corporate lets",
    ],
    image: "westlandsLiving",
  },
  {
    id: "commercial-leasing",
    title: "Commercial space leasing",
    icon: Store,
    summary: "Offices, mall units, shops, warehouses and industrial space for businesses of every size.",
    detail:
      "We advise occupiers and landlords on commercial space across Kenya's main business centres and logistics corridors. For occupiers, we shortlist, compare service charges and negotiate fit-out periods and lease terms. For landlords, we position the space, find suitable tenants and manage the letting through to occupation.",
    includes: [
      "Requirement briefing and market search",
      "Comparison of rent, service charge and lease terms",
      "Heads of terms and lease negotiation",
      "Fit-out and rent-free period negotiation",
      "Landlord letting and tenant-mix advice",
    ],
    image: "brightOffice",
  },
  {
    id: "property-management",
    title: "Property management",
    icon: Building2,
    summary: "Rent collection, maintenance, statutory compliance and clear monthly reporting for landlords.",
    detail:
      "Our management service looks after your property and your tenants so you don't have to. We collect rent, follow up arrears, arrange maintenance with vetted contractors and keep you informed with clear monthly statements.",
    includes: [
      "Rent and service-charge collection",
      "Arrears follow-up",
      "Planned and reactive maintenance",
      "Routine inspections",
      "Monthly landlord statements",
      "Support with service-charge budgets for developments",
    ],
    image: "nairobiApartments",
  },
  {
    id: "property-marketing",
    title: "Property marketing",
    icon: Megaphone,
    summary: "Professional photography, compelling listings and targeted promotion that reach serious buyers and tenants.",
    detail:
      "Good marketing shortens the time a property sits empty. We present each property with professional photography, accurate floor areas and honest descriptions, and promote it directly to our network of buyers and tenants, as well as through online channels.",
    includes: [
      "Professional photography",
      "Listing copy and floor-area verification",
      "Online and social media promotion",
      "WhatsApp broadcast to registered clients",
      "Launch campaigns for new developments",
    ],
    image: "penthouseLiving",
  },
  {
    id: "consultancy",
    title: "Real estate consultancy",
    icon: Compass,
    summary: "Independent advice on where and what to buy, develop or lease, grounded in local market knowledge.",
    detail:
      "Before you commit to a purchase, a development or a long lease, we help you test the decision. We look at location, demand, pricing, rental yields and the practicalities of title and approvals, and give you a straightforward recommendation.",
    includes: [
      "Location and site-selection advice",
      "Rental and pricing comparisons",
      "Investment and yield analysis",
      "Development feasibility input",
      "Advice for diaspora buyers and investors",
    ],
    image: "nairobiSkyline2",
  },
  {
    id: "tenant-placement",
    title: "Tenant placement",
    icon: ClipboardCheck,
    summary: "Finding, vetting and settling reliable tenants for landlords who manage their own property.",
    detail:
      "For landlords who prefer to manage their own property, we take care of the part that matters most: finding the right tenant. We market the property, conduct viewings, check references and employment, and prepare the lease and check-in.",
    includes: [
      "Marketing and viewings",
      "Tenant referencing and vetting",
      "Lease preparation",
      "Deposit and first-month rent collection",
      "Check-in inventory",
    ],
    image: "duskHouse",
  },
];
