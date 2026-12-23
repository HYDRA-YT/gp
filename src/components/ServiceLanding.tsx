import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import ServiceCta from "@/components/ServiceCta";
import { siteConfig } from "@/data/siteData";
import {
  getRelatedPages,
  type ServicePage,
} from "@/data/servicePages";

export default function ServiceLanding({ page }: { page: ServicePage }) {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: page.title, path: `/services/${page.slug}` },
  ];
  const related = getRelatedPages(page);
  const [primaryImage, ...secondaryImages] = page.images;

  return (
    <main id="main-content">
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink pt-28 pb-16 text-cream md:pt-32 md:pb-20">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -top-40 -left-32 h-[420px] w-[420px] rounded-full bg-gold-500/10 blur-[120px]" />
          <div className="absolute top-1/3 -right-40 h-[460px] w-[460px] rounded-full bg-primary-500/25 blur-[130px]" />
        </div>

        <div className="container-custom relative z-10">
          <Breadcrumbs items={breadcrumbs} className="mb-7" />

          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <span className="kicker text-gold-400">{page.kicker}</span>
              <h1 className="display-title mt-4 text-3xl text-cream sm:text-5xl lg:text-6xl">
                {page.h1}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-cream/70 md:text-lg">
                {page.intro}
              </p>

              <ul className="mt-6 flex flex-wrap gap-2.5">
                {page.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="inline-flex items-center gap-2 rounded-full border border-cream/15 bg-cream/[0.04] px-3.5 py-1.5 text-xs font-medium text-cream/80"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-gold-500"
                    />
                    {highlight}
                  </li>
                ))}
              </ul>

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

            {/* Work images */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-cream-100 shadow-2xl ring-1 ring-cream/10">
                <Image
                  src={primaryImage.src}
                  alt={primaryImage.alt}
                  fill
                  priority
                  quality={85}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-contain p-4"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 via-ink/50 to-transparent px-4 pt-12 pb-4">
                  <p className="text-sm font-medium text-cream">
                    {primaryImage.caption}
                  </p>
                </div>
              </div>

              {secondaryImages.length > 0 && (
                <div className="mt-3 grid grid-cols-2 gap-3">
                  {secondaryImages.map((image) => (
                    <div
                      key={image.src}
                      className="relative aspect-[4/3] overflow-hidden rounded-xl bg-cream-100 ring-1 ring-cream/10"
                    >
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        quality={85}
                        sizes="(max-width: 1024px) 50vw, 20vw"
                        className="object-contain p-3"
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent px-3 pt-8 pb-2.5">
                        <p className="line-clamp-2 text-[11px] font-medium text-cream">
                          {image.caption}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Service details */}
      <section className="section-padding bg-cream text-ink">
        <div className="container-custom space-y-14 md:space-y-20">
          {page.sections.map((section, index) => (
            <div
              key={section.heading}
              className={
                index === 0
                  ? ""
                  : "border-t border-ink/10 pt-12 md:pt-16"
              }
            >
              <div className="max-w-3xl">
                <span className="kicker text-gold-700">
                  {String(index + 1).padStart(2, "0")} · {page.title}
                </span>
                <h2 className="display-title mt-3 text-3xl text-ink sm:text-4xl lg:text-5xl">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-4 text-base leading-relaxed text-ink/65 md:text-lg"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {section.items && section.items.length > 0 && (
                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-5">
                  {section.items.map((item, itemIndex) => (
                    <article
                      key={item.title}
                      className="rounded-xl border border-ink/10 bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-500/50 hover:shadow-lg md:p-6"
                    >
                      <span className="font-display text-2xl font-bold leading-none text-gold-600">
                        {String(itemIndex + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-3 font-display text-xl font-bold uppercase tracking-wide text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink/60">
                        {item.description}
                      </p>
                    </article>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Related services */}
      <section className="bg-cream pb-16 text-ink md:pb-24">
        <div className="container-custom">
          <div className="grid items-start gap-8 border-t border-ink/10 pt-12 lg:grid-cols-12 lg:gap-12 md:pt-16">
            <div className="lg:col-span-5">
              <span className="kicker text-gold-700">Related Services</span>
              <h2 className="display-title mt-3 text-3xl text-ink sm:text-4xl">
                Other ways we can help
              </h2>
              <p className="mt-4 leading-relaxed text-ink/65">
                Our printing, designing and publishing teams work together.
                Explore a related service, or view every service we offer.
              </p>
              <Link
                href="/services"
                className="mt-5 inline-flex text-sm font-semibold uppercase tracking-wider text-primary-500 underline underline-offset-4 transition-colors hover:text-primary-700"
              >
                View all services
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className="group rounded-xl border border-ink/10 bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-500/60 hover:shadow-lg"
                >
                  <h3 className="font-display text-xl font-bold uppercase tracking-wide text-ink transition-colors group-hover:text-primary-500">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink/60">
                    {item.metaDescription}
                  </p>
                  <span className="mt-3 inline-flex text-xs font-semibold uppercase tracking-wider text-primary-500">
                    Explore service →
                  </span>
                </Link>
              ))}
              <Link
                href="/services"
                className="group rounded-xl border border-dashed border-ink/20 bg-cream-100 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-500/60 hover:shadow-lg"
              >
                <h3 className="font-display text-xl font-bold uppercase tracking-wide text-ink transition-colors group-hover:text-primary-500">
                  All Services
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">
                  Compare all printing, graphic designing and publishing
                  services offered by Guruji Prints.
                </p>
                <span className="mt-3 inline-flex text-xs font-semibold uppercase tracking-wider text-primary-500">
                  View all services →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ServiceCta />
    </main>
  );
}
