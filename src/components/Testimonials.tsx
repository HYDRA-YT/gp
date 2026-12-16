"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiStar, HiChevronLeft, HiChevronRight, HiAnnotation } from "react-icons/hi";
import { testimonials } from "@/data/siteData";
import { useReveal } from "@/hooks/useReveal";

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);
  const { ref, isRevealed } = useReveal();

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const variants = {
    enter: (direction: number) => ({ x: direction > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (direction: number) => ({ x: direction > 0 ? -300 : 300, opacity: 0 }),
  };

  const testimonial = testimonials[current];

  return (
    <section id="testimonials" className={`section-padding bg-[var(--section-alt)] relative overflow-hidden ${isRevealed ? "is-revealed" : ""}`} ref={ref}>
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-gold-500/5 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 reveal reveal-up">
          <span className="text-gold-500 font-semibold text-sm tracking-widest uppercase">Testimonials</span>
          <h2 className="section-title mt-2">What Our <span className="gold-text">Clients Say</span></h2>
          <p className="section-subtitle">Don&apos;t just take our word for it. Here&apos;s what our clients have to say about working with Guruji Prints.</p>
        </div>

        {/* Testimonial Carousel */}
        <div className="max-w-3xl mx-auto relative reveal reveal-up">
          <div className="relative min-h-[320px] md:min-h-[280px] flex items-center justify-center">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div key={current} custom={direction} variants={variants} initial="enter" animate="center" exit="exit"
                transition={{ type: "spring", damping: 25, stiffness: 200 }} className="absolute w-full"
              >
                <div className="relative p-8 md:p-10 rounded-2xl bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-700 shadow-xl">
                  <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-primary-500 flex items-center justify-center text-white shadow-lg">
                    <HiAnnotation className="w-5 h-5 rotate-180" />
                  </div>
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <HiStar key={i} className={`w-5 h-5 ${i < testimonial.rating ? "text-gold-500" : "text-gray-300 dark:text-gray-600"}`} />
                    ))}
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-base md:text-lg italic mb-6">&ldquo;{testimonial.content}&rdquo;</p>
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white font-bold text-lg shadow-md">{testimonial.avatar}</div>
                    <div>
                      <h4 className="font-bold text-charcoal dark:text-white">{testimonial.name}</h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{testimonial.role}</p>
                      <span className="text-xs text-gold-500 font-medium">{testimonial.industry}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button onClick={prev}
              className="w-12 h-12 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center text-charcoal dark:text-white hover:bg-primary-50 dark:hover:bg-primary-900/30 hover:border-primary-500/50 transition-all duration-300 shadow-md"
            >
              <HiChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                  className={`transition-all duration-300 rounded-full ${i === current ? "w-8 h-3 bg-primary-500" : "w-3 h-3 bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500"}`}
                />
              ))}
            </div>
            <button onClick={next}
              className="w-12 h-12 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center text-charcoal dark:text-white hover:bg-primary-50 dark:hover:bg-primary-900/30 hover:border-primary-500/50 transition-all duration-300 shadow-md"
            >
              <HiChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
