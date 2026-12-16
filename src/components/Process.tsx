"use client";

import React from "react";
import { processSteps } from "@/data/siteData";
import { useReveal } from "@/hooks/useReveal";

export default function Process() {
  const { ref, isRevealed } = useReveal();

  return (
    <section
      id="process"
      ref={ref}
      className={`section-padding bg-ink text-cream relative overflow-hidden ${
        isRevealed ? "is-revealed" : ""
      }`}
    >
      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 md:mb-16 reveal reveal-up">
          <span className="kicker text-gold-400">Our Process</span>
          <h2 className="display-title text-4xl sm:text-5xl lg:text-6xl mt-4 text-cream">
            How We <span className="text-gold-500">Work</span>
          </h2>
          <p className="mt-5 text-base md:text-lg text-cream/65 leading-relaxed">
            A clear six-step workflow that keeps quality, timing and
            communication on track from idea to delivery.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {processSteps.map((step, index) => (
            <div
              key={step.step}
              className={`relative rounded-xl border border-cream/10 bg-cream/[0.04] p-6 md:p-7 transition-all duration-300 hover:border-gold-500/40 hover:-translate-y-1 reveal reveal-up reveal-delay-${Math.min(
                (index % 3) + 1,
                6
              )}`}
            >
              <div className="flex items-start justify-between mb-5">
                <span className="w-12 h-12 rounded-lg bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-2xl">
                  {step.icon}
                </span>
                <span className="font-display text-4xl font-bold leading-none text-cream/15">
                  {String(step.step).padStart(2, "0")}
                </span>
              </div>
              <h3 className="font-display text-xl font-bold uppercase tracking-wide text-cream mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-cream/60 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Turnaround note */}
        <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4 rounded-xl border border-gold-500/25 bg-gold-500/[0.06] p-6 reveal reveal-up">
          <span className="w-12 h-12 rounded-lg bg-gold-500/15 flex items-center justify-center text-2xl shrink-0">
            ⏱️
          </span>
          <div>
            <p className="font-display text-xl font-bold uppercase tracking-wide text-cream">
              Typical turnaround: 3–5 business days
            </p>
            <p className="text-sm text-cream/60 mt-1">
              Rush orders are available on request.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
