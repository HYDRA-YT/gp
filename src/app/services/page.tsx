import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { Crumb } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import ServiceCta from "@/components/ServiceCta";
import { siteConfig } from "@/data/siteData";
import { servicePages } from "@/data/servicePages";
import {
  absoluteUrl,
  breadcrumbSchema,
  buildMetadata,
  itemListSchema,
  webPageSchema,
} from "@/lib/seo";

const META_TITLE = "Printing, Designing & Publishing Services";
const META_DESCRIPTION =
  "Explore printing, graphic designing and publishing services from Guruji Prints in Laxmi Nagar, New Delhi. Book printing, catalogue design, branding and more.";

export const metadata: Metadata = buildMetadata({
  title: META_TITLE,
  description: META_DESCRIPTION,
  path: "/services",
});

const breadcrumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
];

const breadcrumbId = `${absoluteUrl("/services")}#breadcrumb`;
const listId = `${absoluteUrl("/services")}#services-list`;

const pageGraph = {
  "@context": "https://schema.org",
  "@graph": [
    webPageSchema({
      path: "/services",
      name: "Printing, Designing and Publishing Services",
      description: META_DESCRIPTION,
      type: "CollectionPage",
      mainEntityId: listId,
      breadcrumbId,
    }),
    breadcrumbSchema(breadcrumbs),
    itemListSchema(
      "/services",
      servicePages.map((page) => ({
        name: page.title,
        url: `/services/${page.slug}`,
      }))
    ),
  ],
};

const serviceAreas = [
  {
    title: "Printing",
    description:
      "Commercial and custom printing for books, catalogues, brochures, business cards, invitations, educational material and more.",
    links: [
      { label: "Printing Services", href: "/services/printing-services" },
      {
        label: "Book Printing & Production",
        href: "/services/book-printing-and-production",
      },
      {
        label: "Catalogue & Magazine Printing",
        href: "/services/catalogue-and-magazine-printing",
      },
    ],
  },
  {
    title: "Graphic Designing",
    description:
      "Creative design for book covers, catalogues, brochures, packaging, business stationery and complete brand identities.",
    links: [
      {
        label: "Graphic Designing Services",
        href: "/services/graphic-designing-services",
      },
      {
        label: "Catalogue & Magazine Printing",
        href: "/services/catalogue-and-magazine-printing",
      },
      {
        label: "Book Printing & Production",
        href: "/services/book-printing-and-production",
      },
    ],
  },
  {
    title: "Publishing",
    description:
      "Book publishing support from manuscript and cover design to typesetting, printing, binding and finished copies.",
    links: [
      {
        label: "Publishing Services",
        href: "/services/publishing-services",
      },
      {
        label: "Book Printing & Production",
        href: "/services/book-printing-and-production",
      },
      {
        label: "Printing Services",
        href: "/services/printing-services",
      },
    ],
  },
];

export default function ServicesHubPage() {
  return (
    <main id="main-content">
      <JsonLd data={pageGraph} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-ink pt-28 pb-16 text-cream md:pt-32 md:pb-20">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -top-40 -left-32 h-[420px] w-[420px] rounded-full bg-gold-500/10 blur-[120px]" />
          <div className="absolute top-1/3 -right-40 h-[460px] w-[460px] rounded-full bg-primary-500/25 blur-[130px]" />
        </div>

        <div className="container-custom relative z-10">
          <Breadcrumbs items={breadcrumbs} className="mb-7" />
          <div className="max-w-4xl">
            <span className="kicker text-gold-400">Our Services</span>
            <h1 className="display-title mt-4 text-3xl text-cream sm:text-5xl lg:text-6xl">
              Printing, Designing and Publishing Services in Delhi
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-cream/70 md:text-lg">
              Guruji Prints is a printing, designing and publishing studio in
              Laxmi Nagar, New Delhi. Choose a service below to see what is
              included, how we work and examples of finished projects.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Link href="/#quote" className="btn-gold">
                Request a Quote
              </Link>
              <a
                href={`tel:${siteConfig.phone}`}
                className="btn-outline-light"
              >
                Call {siteConfig.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Service pages */}
      <section className="section-padding bg-cream text-ink">
        <div className="container-custom">
          <div className="mb-10 max-w-3xl md:mb-14">
            <span className="kicker text-gold-700">Service Pages</span>
            <h2 className="display-title mt-3 text-3xl text-ink sm:text-4xl lg:text-5xl">
              Find the right service for your project
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink/65 md:text-lg">
              Each service page explains the work we handle, the options
              available and the projects we have completed.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 md:gap-6">
            {servicePages.map((page) => {
              const image = page.images[0];
              return (
                <article
                  key={page.slug}
                  className="group flex flex-col overflow-hidden rounded-xl border border-ink/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/50 hover:shadow-xl"
                >
                  <Link
                    href={`/services/${page.slug}`}
                    className="relative block aspect-[16/10] overflow-hidden bg-cream-200"
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      quality={85}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className={
                        image.fit === "contain"
                          ? "object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                          : "object-cover transition-transform duration-500 group-hover:scale-105"
                      }
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-5 md:p-6">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-700">
                      {page.kicker}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-bold uppercase tracking-wide text-ink transition-colors group-hover:text-primary-500">
                      {page.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/60">
                      {page.metaDescription}
                    </p>
                    <Link
                      href={`/services/${page.slug}`}
                      className="mt-4 inline-flex items-center text-xs font-semibold uppercase tracking-wider text-primary-500 underline underline-offset-4 transition-colors hover:text-primary-700"
                    >
                      Explore {page.title}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Three connected strengths */}
      <section className="section-padding bg-cream-200 text-ink">
        <div className="container-custom">
          <div className="mb-10 max-w-3xl md:mb-14">
            <span className="kicker text-gold-700">One Studio</span>
            <h2 className="display-title mt-3 text-3xl text-ink sm:text-4xl lg:text-5xl">
              Printing, designing and publishing under one roof
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink/65 md:text-lg">
              Our teams work together, so a project can move from an idea to a
              finished printed piece without unnecessary handovers.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3 md:gap-6">
            {serviceAreas.map((area, index) => (
              <article
                key={area.title}
                className="rounded-xl border border-ink/10 bg-white p-6 md:p-7"
              >
                <span className="font-display text-3xl font-bold leading-none text-gold-600">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold uppercase tracking-wide text-ink">
                  {area.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">
                  {area.description}
                </p>
                <ul className="mt-4 space-y-2 border-t border-ink/10 pt-4">
                  {area.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm font-medium text-primary-500 underline underline-offset-4 transition-colors hover:text-primary-700"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ServiceCta
        tone="cream-200"
        title="Not sure which service fits your project?"
      />
    </main>
  );
}
