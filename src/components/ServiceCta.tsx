import Link from "next/link";
import { siteConfig } from "@/data/siteData";

export default function ServiceCta({
  title = "Have a printing, design or publishing project in mind?",
  tone = "cream",
}: {
  title?: string;
  tone?: "cream" | "cream-200";
}) {
  return (
    <section
      className={`${
        tone === "cream-200" ? "bg-cream-200" : "bg-cream"
      } pb-16 text-ink md:pb-24`}
    >
      <div className="container-custom">
        <div className="flex flex-col gap-6 rounded-2xl bg-ink p-8 text-cream shadow-xl md:flex-row md:items-center md:justify-between md:p-10">
          <div>
            <span className="kicker text-gold-400">Start a Project</span>
            <h2 className="display-title mt-3 text-3xl text-cream sm:text-4xl">
              {title}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-cream/70 md:text-base">
              Tell us what you need to print, design or publish. Share your
              requirement through our quote form, or call and email us directly.
            </p>
            <p className="mt-2 text-sm text-cream/60">
              {siteConfig.phoneDisplay} · {siteConfig.email}
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row md:flex-col">
            <Link href="/#quote" className="btn-gold justify-center">
              Request a Quote
            </Link>
            <a
              href={`tel:${siteConfig.phone}`}
              className="btn-outline-light justify-center"
            >
              Call {siteConfig.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
