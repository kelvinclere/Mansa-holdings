import { Listings } from "./listings";
import { PageHero } from "@/components/shared/page-hero";
import { DemoNotice } from "@/components/shared/demo-notice";
import type { Scope } from "@/lib/filters";
import type { PhotoKey } from "@/lib/photos";
import type { ReactNode } from "react";

export function ListingsPage({
  scope,
  eyebrow,
  title,
  intro,
  image,
  children,
}: {
  scope: Scope;
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  image: PhotoKey;
  children?: ReactNode;
}) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} intro={intro} image={image} />
      <section className="container-page py-12 md:py-16">
        <DemoNotice className="mb-8" />
        <Listings scope={scope} />
      </section>
      {children}
    </>
  );
}
