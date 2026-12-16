"use client";

import React from "react";
import { motion } from "framer-motion";
import { HiArrowRight, HiPlay } from "react-icons/hi";
import { siteConfig } from "@/data/siteData";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#671A22]"
    >
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#D4AF37] rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#D4AF37] rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 container-custom text-center px-4 max-w-5xl">
        {/* Badge */}
        <div className="mb-8 animate-hero-fade-in flex justify-center">
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#f5f3e8]/10 backdrop-blur-md border border-[#D4AF37]/30 text-[#D4AF37] text-sm font-semibold tracking-wide shadow-xl">
            <span className="w-2 h-2 bg-[#D4AF37] rounded-full animate-pulse" />
            Premium Print & Design Services
          </span>
        </div>

        {/* Main Heading */}
        <div className="mb-8 relative">
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black font-heading text-[#f5f3e8] leading-[1.1] animate-hero-slide-up">
            <span className="block gold-text mb-2 drop-shadow-2xl">Guruji Prints</span>
            <span className="block text-white/90">Print & Design</span>
          </h1>
        </div>

        {/* Tagline */}
        <p className="text-xl sm:text-2xl md:text-3xl text-[#f5f3e8]/80 max-w-3xl mx-auto mb-12 leading-relaxed font-light animate-hero-slide-up">
          {siteConfig.tagline}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-20 animate-hero-slide-up">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn-gold group text-lg px-10 py-5 w-full sm:w-auto shadow-2xl hover:scale-105 transition-transform"
          >
            Get a Quote
            <HiArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform" />
          </a>
          <a
            href="#portfolio"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#portfolio")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn-outline group text-lg px-10 py-5 text-[#f5f3e8] border-[#f5f3e8]/30 hover:bg-[#f5f3e8]/10 hover:border-[#D4AF37] w-full sm:w-auto shadow-xl"
          >
            <HiPlay className="mr-3 w-6 h-6" />
            View Our Work
          </a>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 animate-hero-slide-up">
          {[
            { label: "Projects", value: "2500+" },
            { label: "Happy Clients", value: "1800+" },
            { label: "Years Experience", value: "15+" },
            { label: "Cities Served", value: "50+" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="text-center p-6 rounded-2xl bg-[#f5f3e8]/5 backdrop-blur-xl border border-[#f5f3e8]/10 hover:bg-[#f5f3e8]/10 hover:border-[#D4AF37]/30 transition-all duration-500 group shadow-lg"
            >
              <div className="text-3xl md:text-4xl font-black gold-text mb-1 group-hover:scale-110 transition-transform">
                {stat.value}
              </div>
              <div className="text-sm md:text-base text-[#f5f3e8]/60 font-medium tracking-wide uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-hero-fade-in opacity-50">
        <div className="w-7 h-12 rounded-full border-2 border-[#D4AF37]/50 flex items-start justify-center pt-3 animate-hero-scroll">
          <div className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full" />
        </div>
      </div>
    </section>
  );
}
