"use client";

import React from "react";
import Image from "next/image";
import { HiOutlineArrowRight, HiOutlinePhone, HiOutlineLocationMarker, HiOutlineClock } from "react-icons/hi";
import { siteConfig, stats } from "@/data/siteData";

export default function Hero() {
  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative bg-ink text-cream overflow-hidden pt-28 md:pt-32 pb-16 md:pb-20"
    >
      {/* Subtle background accents */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-40 -left-32 w-[420px] h-[420px] rounded-full bg-gold-500/10 blur-[120px]" />
        <div className="absolute top-1/3 -right-40 w-[460px] h-[460px] rounded-full bg-primary-500/25 blur-[130px]" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      <div className="container-custom relative z-10">
        <div className="max-w-4xl">
          {/* Text side */}
          <div>
            <p className="kicker text-gold-400 mb-6">
              Guruji Prints · Since {siteConfig.established} · Laxmi Nagar, New Delhi
            </p>

            <h1 className="display-title text-[2.75rem] sm:text-6xl md:text-7xl xl:text-[5.75rem] text-cream">
              Ideas, Printed
              <span className="block text-gold-500">To Perfection.</span>
            </h1>

            <p className="mt-6 text-base md:text-lg text-cream/70 leading-relaxed max-w-xl">
              {siteConfig.description} From the first manuscript to the final
              finished copy, we bring your ideas to life with quality you can
              see and feel.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
              <a
                href="#contact"
                onClick={(e) => scrollTo(e, "#contact")}
                className="btn-gold group"
              >
                Get a Quote
                <HiOutlineArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#portfolio"
                onClick={(e) => scrollTo(e, "#portfolio")}
                className="btn-outline-light"
              >
                View Our Work
              </a>
            </div>

            {/* Quick info */}
            <div className="mt-10 pt-6 border-t border-cream/10 grid sm:grid-cols-3 gap-4">
              <a
                href={`tel:${siteConfig.phone}`}
                className="flex items-start gap-3 group"
              >
                <HiOutlinePhone className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                <span>
                  <span className="block text-[11px] uppercase tracking-widest text-cream/50 font-semibold">
                    Call Us
                  </span>
                  <span className="text-sm font-medium text-cream group-hover:text-gold-400 transition-colors">
                    {siteConfig.phoneDisplay}
                  </span>
                </span>
              </a>
              <div className="flex items-start gap-3">
                <HiOutlineLocationMarker className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                <span>
                  <span className="block text-[11px] uppercase tracking-widest text-cream/50 font-semibold">
                    Visit Us
                  </span>
                  <span className="text-sm font-medium text-cream leading-snug">
                    GRD Nagar, Delhi 110092
                  </span>
                </span>
              </div>
              <div className="flex items-start gap-3">
                <HiOutlineClock className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                <span>
                  <span className="block text-[11px] uppercase tracking-widest text-cream/50 font-semibold">
                    Open
                  </span>
                  <span className="text-sm font-medium text-cream leading-snug">
                    Mon – Sat, 9 AM – 7 PM
                  </span>
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Banner */}
        <div className="mt-10 md:mt-12 relative rounded-2xl overflow-hidden ring-1 ring-gold-500/25 shadow-2xl">
          <Image
            src="/images/banner.jpeg"
            alt="Guruji Prints — Composing, Typesetting, Designing, Printing"
            width={1600}
            height={467}
            priority
            sizes="(max-width: 1280px) 100vw, 1200px"
            className="w-full h-auto"
          />
        </div>

        {/* Stats strip */}
        <div className="mt-16 pt-8 border-t border-cream/10 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="font-display text-3xl md:text-4xl font-bold text-gold-500 leading-none">
                {stat.value.toLocaleString()}
                {stat.suffix}
              </div>
              <div className="mt-1.5 text-xs md:text-sm uppercase tracking-wider text-cream/60 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
