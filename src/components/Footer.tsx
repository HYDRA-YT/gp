"use client";

import React from "react";
import { HiPhone, HiMail, HiLocationMarker } from "react-icons/hi";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter, FaYoutube } from "react-icons/fa";
import { siteConfig, services, navbarLinks } from "@/data/siteData";
import { useReveal } from "@/hooks/useReveal";

const socialLinks = [
  { icon: FaFacebookF, href: siteConfig.social.facebook, label: "Facebook" },
  { icon: FaInstagram, href: siteConfig.social.instagram, label: "Instagram" },
  { icon: FaLinkedinIn, href: siteConfig.social.linkedin, label: "LinkedIn" },
  { icon: FaTwitter, href: siteConfig.social.twitter, label: "Twitter" },
  { icon: FaYoutube, href: siteConfig.social.youtube, label: "YouTube" },
];

export default function Footer() {
  const { ref, isRevealed } = useReveal();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative bg-primary-900 dark:bg-black text-white overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" viewBox="0 0 1440 900" fill="none">
          <path d="M0 100 Q 360 0, 720 100 T 1440 100" stroke="white" strokeWidth="1" />
          <path d="M0 300 Q 360 200, 720 300 T 1440 300" stroke="white" strokeWidth="0.5" />
        </svg>
      </div>
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent" />

      <div className={`container-custom relative z-10 py-16 md:py-20 ${isRevealed ? "is-revealed" : ""}`} ref={ref}>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Company Info */}
          <div className="sm:col-span-2 lg:col-span-1 reveal reveal-up">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-primary-700 flex items-center justify-center text-white font-bold text-xl font-heading">GP</div>
              <div>
                <h3 className="text-xl font-bold font-heading text-white">{siteConfig.name}</h3>
                <span className="text-xs text-gold-400 font-medium tracking-widest uppercase">Print & Design</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">Bringing your ideas to life through exceptional print quality and innovative design since 2009.</p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label}
                  className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white/60 hover:bg-gold-500 hover:text-primary-900 transition-all duration-300"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="reveal reveal-up reveal-delay-1">
            <h4 className="text-sm font-bold text-gold-400 uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {navbarLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} onClick={(e) => handleClick(e, link.href)}
                    className="text-sm text-gray-400 hover:text-gold-400 transition-colors duration-300 flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-gold-500/50" />{link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="reveal reveal-up reveal-delay-2">
            <h4 className="text-sm font-bold text-gold-400 uppercase tracking-wider mb-4">Our Services</h4>
            <ul className="space-y-3">
              {services.slice(0, 8).map((service) => (
                <li key={service.id}>
                  <a href="#services" onClick={(e) => handleClick(e, "#services")}
                    className="text-sm text-gray-400 hover:text-gold-400 transition-colors duration-300 flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-gold-500/50" />{service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="reveal reveal-up reveal-delay-3">
            <h4 className="text-sm font-bold text-gold-400 uppercase tracking-wider mb-4">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <HiPhone className="w-5 h-5 text-gold-400 flex-shrink-0 mt-0.5" />
                <a href={`tel:${siteConfig.phone}`} className="text-sm text-gray-400 hover:text-gold-400 transition-colors">{siteConfig.phoneDisplay}</a>
              </li>
              <li className="flex items-start gap-3">
                <HiMail className="w-5 h-5 text-gold-400 flex-shrink-0 mt-0.5" />
                <a href={`mailto:${siteConfig.email}`} className="text-sm text-gray-400 hover:text-gold-400 transition-colors">{siteConfig.email}</a>
              </li>
              <li className="flex items-start gap-3">
                <HiLocationMarker className="w-5 h-5 text-gold-400 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-gray-400 leading-relaxed">{siteConfig.address}</p>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
            <div className="flex items-center gap-6 text-sm">
              <a href="#" className="text-gray-500 hover:text-gold-400 transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-500 hover:text-gold-400 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
