"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { HiOutlineBadgeCheck, HiOutlineLightBulb, HiOutlineHeart, HiOutlineStar } from "react-icons/hi";
import { stats } from "@/data/siteData";
import { useReveal } from "@/hooks/useReveal";
import CountUp from "./CountUp";

const values = [
  {
    icon: HiOutlineBadgeCheck,
    title: "Uncompromising Quality",
    description: "Every project meets our strict quality standards before it reaches you.",
  },
  {
    icon: HiOutlineLightBulb,
    title: "Creative Excellence",
    description: "Our team pushes creative boundaries to deliver designs that stand out.",
  },
  {
    icon: HiOutlineHeart,
    title: "Customer First",
    description: "Your satisfaction is our top priority. We listen, adapt, and deliver.",
  },
  {
    icon: HiOutlineStar,
    title: "Innovation Driven",
    description: "We use modern technology and techniques to serve you better.",
  },
];

export default function About() {
  const { ref: sectionRef, isRevealed } = useReveal();
  const { ref: statsRef, isRevealed: statsVisible } = useReveal({ margin: "-80px" });

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`section-padding bg-cream text-ink relative overflow-hidden ${
        isRevealed ? "is-revealed" : ""
      }`}
    >
      <div className="container-custom">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 md:mb-16 reveal reveal-up">
          <span className="kicker text-gold-700">About Us</span>
          <h2 className="display-title text-4xl sm:text-5xl lg:text-6xl mt-4 text-ink">
            Your Vision, Our <span className="text-primary-500">Expertise</span>
          </h2>
          <p className="mt-5 text-base md:text-lg text-ink/65 leading-relaxed">
            With over 15 years of experience, Guruji Prints has been turning
            ideas into extraordinary print and design solutions for clients
            across India.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16 md:mb-20">
          {/* Image side */}
          <div className="relative reveal reveal-left">
            <div className="relative rounded-2xl overflow-hidden bg-cream-200 ring-1 ring-ink/10 shadow-xl">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/books-3d/suprabhat-title.webp"
                  alt="Suprabhat book cover printed by Guruji Prints"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between gap-4 rounded-xl bg-white border border-ink/10 px-5 py-4 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-lg bg-primary-500/10 flex items-center justify-center text-primary-500">
                  <HiOutlineBadgeCheck className="w-5 h-5" />
                </span>
                <span className="text-sm font-semibold text-ink">
                  Trusted by 1,800+ clients
                </span>
              </div>
              <span className="font-display text-2xl font-bold text-gold-600 leading-none">
                15+
              </span>
            </div>
          </div>

          {/* Content side */}
          <div className="reveal reveal-right">
            <h3 className="display-title text-3xl md:text-4xl text-ink">
              Crafting Excellence in Print &amp; Design Since 2009
            </h3>
            <p className="mt-5 text-ink/65 leading-relaxed">
              At Guruji Prints, we believe every project tells a story. From
              concept to creation, we partner with our clients to bring their
              vision to life through exceptional print quality and innovative
              design.
            </p>
            <p className="mt-4 text-ink/65 leading-relaxed">
              Our modern facility and creative team let us handle projects of
              any scale — from business cards to complete publishing runs.
              Explore our{" "}
              <Link
                href="/services/printing-services"
                className="font-semibold text-primary-500 underline decoration-primary-500/30 underline-offset-4 hover:text-primary-700"
              >
                printing services
              </Link>
              ,{" "}
              <Link
                href="/services/graphic-designing-services"
                className="font-semibold text-primary-500 underline decoration-primary-500/30 underline-offset-4 hover:text-primary-700"
              >
                graphic designing services
              </Link>{" "}
              and{" "}
              <Link
                href="/services/publishing-services"
                className="font-semibold text-primary-500 underline decoration-primary-500/30 underline-offset-4 hover:text-primary-700"
              >
                publishing services
              </Link>
              .
            </p>

            {/* Values */}
            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="flex items-start gap-3 p-4 rounded-xl bg-white border border-ink/10"
                >
                  <span className="w-9 h-9 rounded-lg bg-primary-500/10 flex items-center justify-center shrink-0">
                    <value.icon className="w-5 h-5 text-primary-500" />
                  </span>
                  <div>
                    <h4 className="font-sans text-sm font-semibold text-ink">
                      {value.title}
                    </h4>
                    <p className="mt-1 text-xs text-ink/55 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Statistics Counter */}
        <div ref={statsRef} className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl bg-white border border-ink/10 p-6 md:p-7"
            >
              <div className="font-display text-4xl md:text-5xl font-bold text-primary-500 leading-none">
                {statsVisible ? <CountUp end={stat.value} duration={1.6} /> : "0"}
                {stat.suffix}
              </div>
              <div className="mt-2 text-xs md:text-sm uppercase tracking-wider text-ink/55 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
