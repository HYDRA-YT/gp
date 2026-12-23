"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { HiOutlineArrowRight, HiOutlineArrowLeft, HiOutlinePhone, HiOutlineLocationMarker, HiOutlineClock } from "react-icons/hi";
import { siteConfig, stats, portfolioItems } from "@/data/siteData";

export default function Hero() {
  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  // One slide per project image, so every type of work is shown.
  const slides = useMemo(
    () =>
      portfolioItems.flatMap((item) =>
        item.images.map((src, index) => ({
          src,
          category: item.category,
          caption: item.captions?.[index] || item.title,
        }))
      ),
    []
  );

  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [paused, slides.length]);

  const nextSlide = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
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
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Text side */}
          <div className="lg:col-span-7">
            <p className="kicker text-gold-400 mb-6">
              Printing · Designing · Publishing · Laxmi Nagar, New Delhi
            </p>

            <h1 className="display-title text-[2rem] sm:text-4xl md:text-5xl xl:text-[4rem] text-cream">
              Guruji Prints{" "}
              <span className="block text-gold-500">– Professional Printing,</span>{" "}
              <span className="block text-gold-500">Designing &amp;</span>{" "}
              <span className="block text-gold-500">Publishing Services</span>
            </h1>

            <p className="mt-6 text-base md:text-lg text-cream/70 leading-relaxed max-w-xl">
              Guruji Prints is a professional printing, designing and publishing
              studio in Laxmi Nagar, New Delhi. From the first manuscript and
              cover design to the final finished copy, we bring your ideas to
              life with quality you can see and feel.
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
                    GRD Nagar, Laxmi Nagar, Delhi 110092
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

          {/* Visual side: auto-playing featured projects slideshow */}
          <div className="lg:col-span-5">
            <div className="relative">
              <div
                className="absolute -inset-3 rounded-2xl border border-gold-500/25 pointer-events-none"
                aria-hidden="true"
              />
              <div
                role="link"
                tabIndex={0}
                onClick={(e) => scrollTo(e as unknown as React.MouseEvent<HTMLAnchorElement>, "#portfolio")}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    document.querySelector("#portfolio")?.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
                aria-label="View featured projects"
                className="relative aspect-[4/3] rounded-xl overflow-hidden bg-cream-200 ring-1 ring-cream/10 shadow-2xl cursor-pointer"
              >
                {slides.map((slide, index) => (
                  <div
                    key={slide.src}
                    aria-hidden={index !== current}
                    className={`absolute inset-0 transition-opacity duration-700 ${
                      index === current ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <Image
                      src={slide.src}
                      alt={`${slide.caption} — ${slide.category} work by Guruji Prints`}
                      fill
                      priority={index === 0}
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-contain p-4"
                    />
                  </div>
                ))}

                <span className="absolute top-4 left-4 rounded-full bg-ink/85 backdrop-blur-sm px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-gold-400">
                  Featured · {slides[current].category}
                </span>

                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-ink/90 via-ink/60 to-transparent px-4 pb-4 pt-12 pointer-events-none">
                  <p className="text-sm font-medium text-cream">
                    {slides[current].caption}
                  </p>
                </div>

                {/* Manual arrows */}
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous project"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-ink/75 text-cream flex items-center justify-center hover:bg-ink transition-colors"
                >
                  <HiOutlineArrowLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next project"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-ink/75 text-cream flex items-center justify-center hover:bg-ink transition-colors"
                >
                  <HiOutlineArrowRight className="w-5 h-5" />
                </button>

                {/* Dots */}
                <div className="absolute bottom-4 right-4 flex items-center gap-1.5">
                  {slides.map((slide, index) => (
                    <span
                      key={slide.src}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        index === current ? "w-4 bg-gold-500" : "w-1.5 bg-cream/50"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Banner */}
        <div className="mt-10 md:mt-12 relative rounded-2xl overflow-hidden ring-1 ring-gold-500/25 shadow-2xl">
          <Image
            src="/images/banner.jpeg"
            alt="Guruji Prints banner showing composing, typesetting, designing and printing"
            width={1600}
            height={467}
            loading="lazy"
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
