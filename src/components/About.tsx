"use client";

import React from "react";
import { HiBadgeCheck, HiLightBulb, HiHeart, HiStar } from "react-icons/hi";
import { useReveal } from "@/hooks/useReveal";
import CountUp from "./CountUp";

const values = [
  { icon: HiBadgeCheck, title: "Uncompromising Quality", description: "Every project meets our stringent quality standards before reaching your hands." },
  { icon: HiLightBulb, title: "Creative Excellence", description: "Our team pushes creative boundaries to deliver designs that stand out." },
  { icon: HiHeart, title: "Customer First", description: "Your satisfaction is our top priority. We listen, adapt, and deliver." },
  { icon: HiStar, title: "Innovation Driven", description: "We embrace the latest technology and techniques to serve you better." },
];

export default function About() {
  const { ref: sectionRef, isRevealed } = useReveal();
  const { ref: statsRef, isRevealed: statsVisible } = useReveal({ margin: "-100px" });

  return (
    <section id="about" className={`section-padding bg-[var(--section-bg)] relative overflow-hidden ${isRevealed ? "is-revealed" : ""}`} ref={sectionRef}>
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 reveal reveal-up">
          <span className="text-gold-500 font-semibold text-sm tracking-widest uppercase">About Us</span>
          <h2 className="section-title mt-2">Your Vision, Our <span className="gold-text">Expertise</span></h2>
          <p className="section-subtitle">With over 15 years of experience, Guruji Prints has been transforming ideas into extraordinary print and design solutions for clients across India.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          {/* Image side */}
          <div className="relative reveal reveal-left">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <div className="aspect-[4/3] bg-gradient-to-br from-primary-500 to-primary-800 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-white/20 flex items-center justify-center">
                    <span className="text-4xl">🖨️</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white font-heading">15+ Years of Excellence</h3>
                  <p className="text-white/70 mt-2">Transforming ideas into extraordinary prints</p>
                </div>
              </div>
              <div className="absolute -inset-1 bg-gold-500/20 rounded-2xl -z-10 blur-sm" />
            </div>

            {/* Floating card */}
            <div className="absolute -bottom-6 -right-6 glass-card gold-glow reveal reveal-up reveal-delay-2 hidden md:block">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900/50 flex items-center justify-center text-primary-500 dark:text-gold-400">
                  <HiBadgeCheck className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-lg font-bold text-charcoal dark:text-white">1800+</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">Happy Clients</div>
                </div>
              </div>
            </div>
          </div>

          {/* Content side */}
          <div className="reveal reveal-right">
            <h3 className="text-2xl md:text-3xl font-bold font-heading text-charcoal dark:text-white mb-6 gold-glow">
          Crafting Excellence in Print & Design Since 2009
        </h3>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">At Guruji Prints, we believe every project tells a story. From concept to creation, we partner with our clients to bring their vision to life through exceptional print quality and innovative design.</p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-8">Our state-of-the-art facility combined with our team of creative professionals allows us to handle projects of any scale — from intimate business cards to large-scale publishing runs.</p>

            {/* Values */}
            <div className="grid sm:grid-cols-2 gap-4">
              {values.map((value, index) => (
                <div key={value.title} className={`flex items-start gap-3 p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50 reveal reveal-up reveal-delay-${index + 1}`}>
                  <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center flex-shrink-0">
                    <value.icon className="w-5 h-5 text-primary-500 dark:text-gold-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-charcoal dark:text-white text-sm">{value.title}</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Statistics Counter */}
        <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: "Projects Completed", value: 2500, suffix: "+" },
            { label: "Happy Clients", value: 1800, suffix: "+" },
            { label: "Years of Experience", value: 15, suffix: "+" },
            { label: "Cities Served", value: 50, suffix: "+" },
          ].map((stat, index) => (
            <div key={stat.label} className={`relative p-6 md:p-8 rounded-2xl glass-card gold-glow reveal reveal-up reveal-delay-${index + 1}`}>
              <div className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading text-primary-500 dark:text-gold-400 mb-2">
                {statsVisible ? <CountUp end={stat.value} duration={2} /> : "0"}
                {stat.suffix}
              </div>
              <div className="text-sm md:text-base text-gray-600 dark:text-gray-400">{stat.label}</div>
              <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-gold-500/50" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
