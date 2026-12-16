"use client";

import React from "react";
import { whyChooseUs } from "@/data/siteData";
import { useReveal } from "@/hooks/useReveal";

export default function WhyChooseUs() {
  const { ref, isRevealed } = useReveal();

  return (
    <section id="why-choose-us" className={`section-padding bg-[var(--section-bg)] relative overflow-hidden ${isRevealed ? "is-revealed" : ""}`} ref={ref}>
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 reveal reveal-up">
          <span className="text-gold-500 font-semibold text-sm tracking-widest uppercase">Why Choose Us</span>
          <h2 className="section-title mt-2">What Makes Us <span className="gold-text">Different</span></h2>
          <p className="section-subtitle">We combine creativity, technology, and dedication to deliver exceptional results every time.</p>
        </div>

        {/* Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {whyChooseUs.map((item, index) => (
            <div key={item.title}
              className={`group relative p-8 rounded-2xl bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-700 gold-glow-hover reveal reveal-up reveal-delay-${Math.min(index + 1, 6)}`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
              <div className={`relative mb-5 w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} bg-opacity-10 flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                <div className="absolute inset-0 rounded-2xl bg-white/80 dark:bg-gray-900/80" />
                <span className="relative">{item.icon}</span>
              </div>
              <h3 className="relative text-xl font-bold font-heading text-charcoal dark:text-white mb-3 group-hover:text-primary-500 dark:group-hover:text-gold-400 transition-colors duration-300">{item.title}</h3>
              <p className="relative text-gray-600 dark:text-gray-400 leading-relaxed">{item.description}</p>
              <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute top-0 right-0 w-10 h-10 bg-gradient-to-br from-gold-500/20 to-transparent rounded-bl-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
