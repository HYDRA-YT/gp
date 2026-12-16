"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  HiStar,
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
  HiOutlineChatAlt2,
} from "react-icons/hi";
import { testimonials } from "@/data/siteData";
import { useReveal } from "@/hooks/useReveal";

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const { ref, isRevealed } = useReveal();

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next, paused]);

  const testimonial = testimonials[current];

  return (
    <section
      id="testimonials"
      ref={ref}
      className={`section-padding bg-primary-900 text-cream relative overflow-hidden ${
        isRevealed ? "is-revealed" : ""
      }`}
    >
      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 reveal reveal-up">
          <span className="kicker text-gold-400">Testimonials</span>
          <h2 className="display-title text-4xl sm:text-5xl lg:text-6xl mt-4 text-cream">
            What Our <span className="text-gold-500">Clients Say</span>
          </h2>
          <p className="mt-5 text-base md:text-lg text-cream/70 leading-relaxed">
            Read what our clients say about working with Guruji Prints.
          </p>
        </div>

        {/* Testimonial Card */}
        <div
          className="max-w-3xl reveal reveal-up"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div
            key={testimonial.id}
            className="rounded-2xl bg-cream/[0.06] border border-cream/15 p-6 sm:p-8 md:p-10"
          >
            <div className="flex items-center justify-between gap-4 mb-5">
              <div className="flex items-center gap-1" aria-label={`${testimonial.rating} out of 5 stars`}>
                {[...Array(5)].map((_, i) => (
                  <HiStar
                    key={i}
                    className={`w-5 h-5 ${
                      i < testimonial.rating ? "text-gold-500" : "text-cream/20"
                    }`}
                  />
                ))}
              </div>
              <HiOutlineChatAlt2 className="w-8 h-8 text-gold-500/60" />
            </div>

            <blockquote className="text-base sm:text-lg md:text-xl text-cream/90 leading-relaxed">
              &ldquo;{testimonial.content}&rdquo;
            </blockquote>

            <div className="mt-7 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gold-500 flex items-center justify-center text-ink font-display font-bold text-lg shrink-0">
                {testimonial.avatar}
              </div>
              <div className="min-w-0">
                <div className="font-semibold text-cream">{testimonial.name}</div>
                <div className="text-sm text-cream/60">{testimonial.role}</div>
              </div>
              <span className="ml-auto hidden sm:inline-flex rounded-full border border-gold-500/30 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-400">
                {testimonial.industry}
              </span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between gap-4 mt-6">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="w-11 h-11 rounded-full border border-cream/20 text-cream flex items-center justify-center hover:bg-gold-500 hover:text-ink hover:border-gold-500 transition-colors"
              >
                <HiOutlineChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="w-11 h-11 rounded-full border border-cream/20 text-cream flex items-center justify-center hover:bg-gold-500 hover:text-ink hover:border-gold-500 transition-colors"
              >
                <HiOutlineChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              {testimonials.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setCurrent(i)}
                  aria-label={`Show testimonial from ${t.name}`}
                  aria-current={i === current}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    i === current
                      ? "w-7 bg-gold-500"
                      : "w-2.5 bg-cream/25 hover:bg-cream/50"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
