import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import Portfolio from "@/components/Portfolio";
import type { Crumb } from "@/lib/seo";
import {
  absoluteUrl,
  breadcrumbSchema,
  buildMetadata,
  webPageSchema,
} from "@/lib/seo";

const META_TITLE = "Printing, Design & Publishing Portfolio";
const META_DESCRIPTION =
  "See the portfolio of Guruji Prints — book covers, catalogues, brochures, business cards, flyers and corporate branding designed and printed in Delhi.";

export const metadata: Metadata = buildMetadata({
  title: META_TITLE,
  description: META_DESCRIPTION,
  path: "/portfolio",
});

const breadcrumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Portfolio", path: "/portfolio" },
];

const pageGraph = {
  "@context": "https://schema.org",
  "@graph": [
    webPageSchema({
      path: "/portfolio",
      name: "Printing, Design and Publishing Portfolio",
      description: META_DESCRIPTION,
      type: "CollectionPage",
      breadcrumbId: `${absoluteUrl("/portfolio")}#breadcrumb`,
    }),
    breadcrumbSchema(breadcrumbs),
  ],
};

export default function PortfolioPage() {
  return (
    <main id="main-content">
      <JsonLd data={pageGraph} />

      <section className="relative overflow-hidden bg-ink pt-28 pb-14 text-cream md:pt-32 md:pb-16">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -top-40 -left-32 h-[420px] w-[420px] rounded-full bg-gold-500/10 blur-[120px]" />
          <div className="absolute top-1/3 -right-40 h-[460px] w-[460px] rounded-full bg-primary-500/25 blur-[130px]" />
        </div>

        <div className="container-custom relative z-10">
          <Breadcrumbs items={breadcrumbs} className="mb-7" />
          <div className="max-w-4xl">
            <span className="kicker text-gold-400">Our Portfolio</span>
            <h1 className="display-title mt-4 text-3xl text-cream sm:text-5xl lg:text-6xl">
              Printing, Design and Publishing Portfolio
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-cream/70 md:text-lg">
              Browse books, catalogues, brochures, flyers, visiting cards and
              corporate branding projects designed and printed by Guruji Prints.
              Open any category to see the individual pieces.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Link href="/#quote" className="btn-gold">
                Start a Project
              </Link>
              <Link href="/services" className="btn-outline-light">
                Explore Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Portfolio />
    </main>
  );
}
