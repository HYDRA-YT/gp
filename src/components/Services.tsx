"use client";

import React, { useState } from "react";
import { HiArrowRight } from "react-icons/hi";
import { services, serviceCategories } from "@/data/siteData";
import { useReveal } from "@/hooks/useReveal";

export default function Services() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const { ref, isRevealed } = useReveal();

  const filtered = activeCategory === "all"
    ? services
    : services.filter((s) => {
        const catValue = activeCategory.toLowerCase();
        const title = s.title.toLowerCase();
        return title.includes(catValue) || catValue.includes(title.split(" ")[0]);
      });

  return (
    <section id="services" className={`section-padding bg-[var(--section-alt)] relative overflow-hidden ${isRevealed ? "is-revealed" : ""}`} ref={ref}>
      <div className="absolute top-40 left-0 w-64 h-64 bg-primary-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-40 right-0 w-64 h-64 bg-gold-500/5 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 reveal reveal-up">
          <span className="text-gold-500 font-semibold text-sm tracking-widest uppercase">Our Services</span>
          <h2 className="section-title mt-2">Comprehensive Print & <span className="gold-text">Design Solutions</span></h2>
          <p className="section-subtitle">From concept to creation, we offer end-to-end printing and design services tailored to your unique requirements.</p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 reveal reveal-up">
          {serviceCategories.map((cat) => (
            <button key={cat.value} onClick={() => setActiveCategory(cat.value)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat.value
                  ? "bg-primary-500 text-white shadow-lg shadow-primary-500/25"
                  : "bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-primary-50 dark:hover:bg-primary-900/20 hover:text-primary-500 dark:hover:text-gold-400 border border-gray-200 dark:border-gray-700"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((service, index) => (
            <div key={service.id}
              onMouseEnter={() => setHoveredId(service.id)}
              onMouseLeave={() => setHoveredId(null)}
              className={`service-card group relative p-6 rounded-2xl bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-700 gold-glow-hover reveal reveal-up reveal-delay-${Math.min(index + 1, 6)}`}
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary-500/5 to-gold-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative mb-4">
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl transition-all duration-300 ${hoveredId === service.id ? "scale-110" : ""} bg-primary-50 dark:bg-primary-900/30 group-hover:bg-primary-100 dark:group-hover:bg-primary-900/50`}>
                  {service.icon}
                </div>
              </div>

              <div className="relative">
                <h3 className="text-lg font-bold font-heading text-charcoal dark:text-white mb-2 group-hover:text-primary-500 dark:group-hover:text-gold-400 transition-colors duration-300">{service.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-4 line-clamp-3">{service.description}</p>
                <div className="space-y-1.5 mb-4">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold-500/60 flex-shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative flex items-center gap-2 text-xs font-medium text-primary-500 dark:text-gold-400 group-hover:gap-3 transition-all duration-300">
                <span>Learn More</span>
                <HiArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12 reveal reveal-up">
          <p className="text-gray-500 dark:text-gray-400 mb-4">Don&apos;t see what you&apos;re looking for? We offer custom solutions too.</p>
          <a href="#contact" onClick={(e) => { e.preventDefault(); document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }); }} className="btn-primary group">
            Discuss Your Project
            <HiArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}
