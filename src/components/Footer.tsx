"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  HiOutlinePhone,
  HiOutlineMail,
  HiOutlineLocationMarker,
  HiOutlineClock,
  HiOutlineArrowUp,
} from "react-icons/hi";
import { FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { siteConfig, navbarLinks } from "@/data/siteData";
import { servicePages } from "@/data/servicePages";

const socialLinks = [
  { icon: FaInstagram, href: siteConfig.social.instagram, label: "Instagram" },
  { icon: FaLinkedinIn, href: siteConfig.social.linkedin, label: "LinkedIn" },
];

export default function Footer() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const sectionHref = (href: string) => (isHome ? href : `/${href}`);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!isHome) return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative bg-ink-900 text-cream overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gold-500 to-transparent" />

      <div className="container-custom relative z-10 py-14 md:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Company Info */}
          <div className="sm:col-span-2 lg:col-span-4">
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/images/logo.png"
                alt="Guruji Prints logo"
                width={44}
                height={44}
                className="w-11 h-11 object-contain"
              />
              <div>
                <div className="font-mistral text-2xl leading-none text-cream">
                  {siteConfig.name}
                </div>
                <span className="text-[10px] text-gold-400 font-semibold tracking-[0.2em] uppercase">
                  Publishers and Printers
                </span>
              </div>
            </div>
            <p className="text-sm text-cream/60 leading-relaxed mb-6 max-w-sm">
              Bringing your ideas to life through quality printing, creative
              designing and publishing support since {siteConfig.established}.
              Based in Laxmi Nagar, New Delhi and serving clients across India.
            </p>
            <div className="flex items-center gap-2.5">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${siteConfig.name} on ${social.label}`}
                  className="w-10 h-10 rounded-lg bg-cream/5 border border-cream/10 flex items-center justify-center text-cream/70 hover:bg-gold-500 hover:text-ink hover:border-gold-500 transition-colors"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h2 className="font-sans text-xs font-semibold text-gold-400 uppercase tracking-[0.18em] mb-4">
              Quick Links
            </h2>
            <ul className="space-y-2.5">
              {navbarLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={sectionHref(link.href)}
                    onClick={(e) => handleClick(e, link.href)}
                    className="text-sm text-cream/65 hover:text-gold-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  href="/portfolio"
                  className="text-sm text-cream/65 hover:text-gold-400 transition-colors"
                >
                  Portfolio Gallery
                </Link>
              </li>
              <li>
                <a
                  href={sectionHref("#quote")}
                  onClick={(e) => handleClick(e, "#quote")}
                  className="text-sm text-cream/65 hover:text-gold-400 transition-colors"
                >
                  Get a Quote
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold text-gold-400 uppercase tracking-[0.18em] mb-4">
              Our Services
            </h2>
            <ul className="space-y-2.5">
              {servicePages.map((page) => (
                <li key={page.slug}>
                  <Link
                    href={`/services/${page.slug}`}
                    className="text-sm text-cream/65 hover:text-gold-400 transition-colors"
                  >
                    {page.navTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="text-sm text-cream/65 hover:text-gold-400 transition-colors"
                >
                  All Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold text-gold-400 uppercase tracking-[0.18em] mb-4">
              Contact Us
            </h2>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-3">
                <HiOutlinePhone className="w-4 h-4 text-gold-400 shrink-0 mt-1" />
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="text-sm text-cream/70 hover:text-gold-400 transition-colors"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              {siteConfig.emails.map((email) => (
                <li key={email} className="flex items-start gap-3">
                  <HiOutlineMail className="w-4 h-4 text-gold-400 shrink-0 mt-1" />
                  <a
                    href={`mailto:${email}`}
                    className="text-sm text-cream/70 hover:text-gold-400 transition-colors break-all"
                  >
                    {email}
                  </a>
                </li>
              ))}
              <li className="flex items-start gap-3">
                <HiOutlineLocationMarker className="w-4 h-4 text-gold-400 shrink-0 mt-1" />
                <a
                  href={siteConfig.googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-cream/70 leading-relaxed hover:text-gold-400 transition-colors"
                >
                  {siteConfig.address}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <HiOutlineClock className="w-4 h-4 text-gold-400 shrink-0 mt-1" />
                <span className="text-sm text-cream/70 leading-relaxed">
                  {siteConfig.hours.weekdays}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-custom py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-cream/50 text-center sm:text-left">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cream/60 hover:text-gold-400 transition-colors"
          >
            Back to Top
            <HiOutlineArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
