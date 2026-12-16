"use client";

import React from "react";
import { processSteps } from "@/data/siteData";
import { useReveal } from "@/hooks/useReveal";

export default function Process() {
  const { ref, isRevealed } = useReveal();

  return (
    <section id="process" className={`section-padding bg-[var(--section-alt)] relative overflow-hidden ${isRevealed ? "is-revealed" : ""}`} ref={ref}>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 reveal reveal-up">
          <span className="text-gold-500 font-semibold text-sm tracking-widest uppercase">Our Process</span>
          <h2 className="section-title mt-2">How We <span className="gold-text">Work</span></h2>
          <p className="section-subtitle">A streamlined workflow designed to ensure quality, consistency, and complete satisfaction from concept to delivery.</p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 via-gold-500 to-primary-500 transform -translate-x-1/2" />

          <div className="space-y-8 lg:space-y-16">
            {processSteps.map((step, index) => (
              <div key={step.step}
                className={`relative flex flex-col lg:flex-row items-center gap-6 lg:gap-8 reveal reveal-up reveal-delay-${Math.min(index + 1, 6)} ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
              >
                <div className={`flex-1 w-full lg:w-1/2 ${index % 2 === 0 ? "lg:text-right" : "lg:text-left"}`}>
                  <div className={`p-6 rounded-2xl bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-xl transition-all duration-300 ${index % 2 === 0 ? "lg:mr-8" : "lg:ml-8"}`}>
                    <div className={`flex items-center gap-3 mb-3 ${index % 2 === 0 ? "lg:flex-row-reverse" : ""}`}>
                      <div className="w-12 h-12 rounded-xl bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center text-2xl flex-shrink-0">{step.icon}</div>
                      <h3 className="text-xl font-bold font-heading text-charcoal dark:text-white">{step.title}</h3>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{step.description}</p>
                  </div>
                </div>

                <div className="relative flex-shrink-0 z-10">
                  <div className="w-14 h-14 rounded-full bg-primary-500 dark:bg-primary-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-primary-500/30 border-4 border-white dark:border-[#0f0f0f]">{index + 1}</div>
                </div>

                <div className="flex-1 hidden lg:block" />
              </div>
            ))}
          </div>
        </div>

        {/* Process CTA */}
        <div className="text-center mt-16 reveal reveal-up">
          <div className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl bg-gradient-to-r from-primary-500/10 to-gold-500/10 border border-primary-200 dark:border-primary-800/30">
            <span className="text-2xl">⏱️</span>
            <div className="text-left">
              <p className="text-sm font-semibold text-charcoal dark:text-white">Typical turnaround: 3-5 business days</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Rush orders available upon request</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
