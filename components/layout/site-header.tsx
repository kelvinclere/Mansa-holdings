"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Logo } from "./logo";
import { nav, site } from "@/lib/site";
import { telLink, whatsappLink } from "@/lib/contact";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const overHero = pathname === "/" && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    pathname === href || pathname === `${href}/` || pathname.startsWith(`${href}/`);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,border-color] duration-300",
        overHero
          ? "border-b border-transparent bg-transparent"
          : "border-b border-border/70 bg-ivory/90 shadow-[0_1px_0_rgba(0,0,0,0.02)] backdrop-blur-md",
      )}
    >
      <div className="container-page flex h-20 items-center justify-between gap-6">
        <Logo tone={overHero ? "light" : "dark"} />

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "relative px-3.5 py-2 text-sm font-medium tracking-wide transition-colors",
                "after:absolute after:inset-x-3.5 after:bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-champagne after:transition-transform hover:after:scale-x-100",
                "aria-[current=page]:after:scale-x-100",
                overHero ? "text-ivory/90 hover:text-ivory" : "text-charcoal/80 hover:text-forest",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Button asChild variant={overHero ? "onDark" : "outline"} size="lg">
            <a href={telLink()}>
              <Phone /> {site.phones[0].display}
            </a>
          </Button>
          <Button asChild variant={overHero ? "gold" : "default"} size="lg">
            <a href={whatsappLink(`Hello ${site.name}, I'd like help finding a property.`)} target="_blank" rel="noopener noreferrer">
              <MessageCircle /> WhatsApp
            </a>
          </Button>
        </div>

        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon-lg"
              className={cn("lg:hidden", overHero && "text-ivory hover:bg-ivory/10 hover:text-ivory")}
              aria-label="Open menu"
            >
              <Menu className="size-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[88%] bg-ivory p-0 sm:max-w-sm">
            <SheetHeader className="border-b border-border px-6 py-5">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <SheetDescription className="sr-only">Site navigation</SheetDescription>
              <Logo />
            </SheetHeader>
            <nav aria-label="Mobile" className="flex flex-col px-3 py-2">
              {[{ href: "/", label: "Home" }, ...nav, { href: "/properties", label: "All properties" }].map((item) => (
                <SheetClose asChild key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "rounded-md px-3 py-3.5 font-display text-2xl text-forest transition-colors hover:bg-ivory-deep",
                      (item.href === "/" ? pathname === "/" : isActive(item.href)) && "bg-ivory-deep",
                    )}
                  >
                    {item.label}
                  </Link>
                </SheetClose>
              ))}
            </nav>
            <div className="mt-auto grid gap-2 border-t border-border p-6">
              <Button asChild size="xl" variant="outline">
                <a href={telLink()}>
                  <Phone /> Call {site.phones[0].display}
                </a>
              </Button>
              <Button asChild size="xl" variant="whatsapp">
                <a href={whatsappLink(`Hello ${site.name}, I'd like help finding a property.`)} target="_blank" rel="noopener noreferrer">
                  <MessageCircle /> Chat on WhatsApp
                </a>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
