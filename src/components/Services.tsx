"use client";

import React, { useState } from "react";
import Link from "next/link";
import { HiOutlineArrowRight } from "react-icons/hi";
import { services, serviceCategories } from "@/data/siteData";
import { getServicePageHref } from "@/data/servicePages";
import { useReveal } from "@/hooks/useReveal";

export default function Services() {
  const [activeCategory, setActiveCategory] = useState("all");
  const { ref, isRevealed } = useReveal();

  const filtered =
    activeCategory === "all"
      ? services
      : services.filter((s) => s.title === activeCategory);

  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="services"
      ref={ref}
      className={`section-padding bg-ink-800 text-cream relative overflow-hidden ${
        isRevealed ? "is-revealed" : ""
      }`}
    >
      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-10 md:mb-14 reveal reveal-up">
          <span className="kicker text-gold-400">Our Services</span>
          <h2 className="display-title text-4xl sm:text-5xl lg:text-6xl mt-4 text-cream">
            Complete Print &amp; <span className="text-gold-500">Design Solutions</span>
          </h2>
          <p className="mt-5 text-base md:text-lg text-cream/65 leading-relaxed">
            From concept to creation, we offer end-to-end printing and design
            services tailored to your needs.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-10 reveal reveal-up">
          {serviceCategories.map((cat) => (
            <button
              key={cat.value}
              type="button"
              onClick={() => setActiveCategory(cat.value)}
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 border ${
                activeCategory === cat.value
                  ? "bg-gold-500 text-ink border-gold-500"
                  : "bg-transparent text-cream/70 border-cream/15 hover:border-gold-500/60 hover:text-cream"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((service, index) => {
            const serviceHref = getServicePageHref(service.id);
            return (
            <article
              key={service.id}
              className={`group flex flex-col rounded-xl bg-cream/[0.04] border border-cream/10 p-6 transition-all duration-300 hover:border-gold-500/50 hover:bg-cream/[0.07] hover:-translate-y-1 reveal reveal-up reveal-delay-${Math.min(
                (index % 4) + 1,
                6
              )}`}
            >
              <div className="flex items-start justify-between mb-4">
                <span className="w-12 h-12 rounded-lg bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-2xl">
                  {service.icon}
                </span>
                <span className="font-display text-2xl font-bold text-cream/15 group-hover:text-gold-500/40 transition-colors">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="font-display text-xl font-bold uppercase tracking-wide text-cream mb-2 group-hover:text-gold-400 transition-colors">
                {service.title}
              </h3>
              <p className="text-sm text-cream/60 leading-relaxed mb-4">
                {service.description}
              </p>

              <ul className="space-y-1.5 mb-5">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-xs text-cream/55"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-500 shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                {serviceHref && (
                  <Link
                    href={serviceHref}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-cream hover:text-gold-400 transition-colors"
                  >
                    Learn More
                    <HiOutlineArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
                <a
                  href="#contact"
                  onClick={scrollToContact}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-400 hover:gap-3 transition-all"
                >
                  Enquire Now
                  <HiOutlineArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-xl border border-cream/10 bg-cream/[0.04] p-6 reveal reveal-up">
          <p className="text-cream/70 text-sm md:text-base">
            Don&apos;t see what you need? We also build custom print solutions.{" "}
            <Link
              href="/services"
              className="font-semibold text-gold-400 underline underline-offset-4 hover:text-gold-300"
            >
              Explore all service pages
            </Link>
            .
          </p>
          <a href="#contact" onClick={scrollToContact} className="btn-gold group shrink-0">
            Discuss Your Project
            <HiOutlineArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}
