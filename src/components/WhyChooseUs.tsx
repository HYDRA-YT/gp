"use client";

import React from "react";
import { whyChooseUs } from "@/data/siteData";
import { useReveal } from "@/hooks/useReveal";

export default function WhyChooseUs() {
  const { ref, isRevealed } = useReveal();

  return (
    <section
      id="why-choose-us"
      ref={ref}
      className={`section-padding bg-cream-200 text-ink relative overflow-hidden ${
        isRevealed ? "is-revealed" : ""
      }`}
    >
      <div className="container-custom">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 md:mb-16 reveal reveal-up">
          <span className="kicker text-gold-700">Why Choose Us</span>
          <h2 className="display-title text-4xl sm:text-5xl lg:text-6xl mt-4 text-ink">
            What Makes Us <span className="text-primary-500">Different</span>
          </h2>
          <p className="mt-5 text-base md:text-lg text-ink/65 leading-relaxed">
            We combine creativity, technology and care to deliver strong
            results for every client, every time.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {whyChooseUs.map((item, index) => (
            <article
              key={item.title}
              className={`group rounded-xl bg-white border border-ink/10 p-6 md:p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/10 reveal reveal-up reveal-delay-${Math.min(
                (index % 3) + 1,
                6
              )}`}
            >
              <div className="flex items-start justify-between mb-5">
                <span className="w-12 h-12 rounded-lg bg-primary-500/10 flex items-center justify-center text-2xl group-hover:bg-gold-500/20 transition-colors">
                  {item.icon}
                </span>
                <span className="font-display text-3xl font-bold leading-none text-ink/10 group-hover:text-gold-500/50 transition-colors">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="font-display text-xl font-bold uppercase tracking-wide text-ink mb-2 group-hover:text-primary-500 transition-colors">
                {item.title}
              </h3>
              <p className="text-sm text-ink/60 leading-relaxed">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
