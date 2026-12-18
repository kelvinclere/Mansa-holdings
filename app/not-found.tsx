import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[70vh] flex-col items-start justify-center pt-32 pb-20">
      <p className="eyebrow text-champagne">Page not found</p>
      <h1 className="mt-4 max-w-2xl font-display text-5xl leading-tight text-forest md:text-6xl">
        This page has moved, or the property is no longer listed.
      </h1>
      <p className="mt-5 max-w-xl text-lg text-muted-foreground">
        Browse our current listings, or get in touch and we&apos;ll help you find what you&apos;re looking for.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild size="xl">
          <Link href="/properties">
            Browse properties <ArrowRight />
          </Link>
        </Button>
        <Button asChild size="xl" variant="outline" className="bg-card">
          <Link href="/contact">Contact us</Link>
        </Button>
      </div>
    </div>
  );
}
