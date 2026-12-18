"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { properties } from "@/data/properties";
import { inScope, priceSteps } from "@/lib/filters";
import { formatKESShort } from "@/lib/format";
import { counties, propertyTypes } from "@/lib/taxonomy";
import { cn } from "@/lib/utils";

type Tab = "sale" | "rent" | "commercial";

const tabs: { value: Tab; label: string; path: string }[] = [
  { value: "sale", label: "Buy", path: "/buy" },
  { value: "rent", label: "Rent", path: "/rent" },
  { value: "commercial", label: "Commercial", path: "/commercial" },
];

const ANY = "any";

export function HeroSearch() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("sale");
  const [location, setLocation] = useState(ANY);
  const [type, setType] = useState(ANY);
  const [third, setThird] = useState(ANY);

  const scoped = properties.filter((p) => inScope(p, tab));
  const types = [...new Set(scoped.map((p) => p.type))].sort((a, b) =>
    propertyTypes[a].label.localeCompare(propertyTypes[b].label),
  );
  const locations = [...new Set(scoped.map((p) => p.location.county))].sort((a, b) =>
    counties[a].name.localeCompare(counties[b].name),
  );

  const switchTab = (t: Tab) => {
    setTab(t);
    setType(ANY);
    setThird(ANY);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (location !== ANY) params.set("location", location);
    if (type !== ANY) params.set("type", type);
    if (third !== ANY) params.set(tab === "commercial" ? "deal" : "max", third);
    const path = tabs.find((t) => t.value === tab)!.path;
    const qs = params.toString();
    router.push(qs ? `${path}?${qs}` : path);
  };

  return (
    <form
      onSubmit={submit}
      role="search"
      aria-label="Property search"
      className="w-full max-w-4xl overflow-hidden rounded-md bg-ivory/97 shadow-2xl shadow-black/30 backdrop-blur"
    >
      <div role="group" aria-label="Search type" className="flex border-b border-border">
        {tabs.map((t) => (
          <button
            key={t.value}
            type="button"
            aria-pressed={tab === t.value}
            onClick={() => switchTab(t.value)}
            className={cn(
              "relative flex-1 px-4 py-4 text-sm font-semibold tracking-[0.14em] uppercase transition-colors sm:flex-none sm:px-8",
              tab === t.value ? "text-forest" : "text-muted-foreground hover:text-forest",
              "after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-champagne after:transition-transform",
              tab === t.value ? "after:scale-x-100" : "after:scale-x-0",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end">
        <div className="grid gap-1.5">
          <Label htmlFor="hs-location" className="eyebrow text-[0.62rem] text-muted-foreground">
            Location
          </Label>
          <Select value={location} onValueChange={setLocation}>
            <SelectTrigger id="hs-location" className="h-12 w-full border-border bg-card text-[0.95rem]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ANY}>All of Kenya</SelectItem>
              {locations.map((c) => (
                <SelectItem key={c} value={c}>
                  {counties[c].name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-1.5">
          <Label htmlFor="hs-type" className="eyebrow text-[0.62rem] text-muted-foreground">
            Property type
          </Label>
          <Select value={type} onValueChange={setType}>
            <SelectTrigger id="hs-type" className="h-12 w-full border-border bg-card text-[0.95rem]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ANY}>All types</SelectItem>
              {types.map((t) => (
                <SelectItem key={t} value={t}>
                  {propertyTypes[t].label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-1.5">
          <Label htmlFor="hs-third" className="eyebrow text-[0.62rem] text-muted-foreground">
            {tab === "commercial" ? "Buy or lease" : "Max price"}
          </Label>
          <Select value={third} onValueChange={setThird}>
            <SelectTrigger id="hs-third" className="h-12 w-full border-border bg-card text-[0.95rem]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {tab === "commercial" ? (
                <>
                  <SelectItem value={ANY}>Buy or lease</SelectItem>
                  <SelectItem value="sale">Buy</SelectItem>
                  <SelectItem value="rent">Lease</SelectItem>
                </>
              ) : (
                <>
                  <SelectItem value={ANY}>Any price</SelectItem>
                  {priceSteps[tab].map((s) => (
                    <SelectItem key={s} value={String(s)}>
                      Up to {formatKESShort(s)}
                      {tab === "rent" ? " / month" : ""}
                    </SelectItem>
                  ))}
                </>
              )}
            </SelectContent>
          </Select>
        </div>

        <Button type="submit" size="xl" className="h-12 sm:col-span-2 lg:col-span-1 lg:px-8">
          <Search /> Search
        </Button>
      </div>
    </form>
  );
}
