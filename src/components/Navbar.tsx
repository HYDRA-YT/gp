"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { HiOutlineMenu, HiX, HiOutlinePhone, HiOutlineMail, HiOutlineLocationMarker } from "react-icons/hi";
import { navbarLinks, siteConfig } from "@/data/siteData";

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    if (!isHome) {
      setActiveSection("");
      return;
    }

    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const sections = navbarLinks.map((link) => link.href.slice(1));
      for (const section of [...sections].reverse()) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      if (!isHome) {
        setIsOpen(false);
        return;
      }
      e.preventDefault();
      setIsOpen(false);
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        window.history.replaceState(null, "", href);
      }
    },
    [isHome]
  );

  const sectionHref = (href: string) => (isHome ? href : `/${href}`);

  return (
    <>
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || isOpen
          ? "bg-ink/95 backdrop-blur-md border-b border-cream/10 shadow-lg shadow-black/20"
          : "bg-ink/40 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 md:h-20 gap-4">
          {/* Logo */}
          <a
            href={sectionHref("#home")}
            onClick={(e) => handleClick(e, "#home")}
            className="flex items-center gap-2.5 shrink-0 group"
            aria-label="Guruji Prints — Home"
          >
            <Image
              src="/images/logo.png"
              alt="Guruji Prints logo"
              width={44}
              height={44}
              priority
              className="w-10 h-10 md:w-11 md:h-11 object-contain"
            />
            <span className="flex flex-col leading-none">
              <span className="font-mistral text-2xl md:text-3xl leading-none text-cream">
                {siteConfig.name}
              </span>
              <span className="text-[10px] text-gold-400 font-semibold tracking-[0.2em] uppercase mt-0.5">
                Publishers and Printers
              </span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {navbarLinks.map((link) => {
              const isActive = isHome && activeSection === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={sectionHref(link.href)}
                  onClick={(e) => handleClick(e, link.href)}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative px-3.5 py-2 text-xs font-semibold uppercase tracking-wider rounded-md transition-colors duration-200 ${
                    isActive
                      ? "text-gold-400"
                      : "text-cream/75 hover:text-cream"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute left-3.5 right-3.5 -bottom-0.5 h-0.5 bg-gold-500 rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={`tel:${siteConfig.phone}`}
              className="hidden xl:inline-flex items-center gap-2 text-xs font-semibold text-cream/80 hover:text-gold-400 transition-colors"
            >
              <HiOutlinePhone className="w-4 h-4 text-gold-400" />
              {siteConfig.phoneDisplay}
            </a>
            <a
              href={sectionHref("#contact")}
              onClick={(e) => handleClick(e, "#contact")}
              className="hidden lg:inline-flex btn-gold px-5 py-2.5 text-xs"
            >
              Get a Quote
            </a>

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden w-10 h-10 rounded-lg flex items-center justify-center bg-cream/10 text-cream hover:bg-cream/20 transition-colors"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              {isOpen ? <HiX className="w-6 h-6" /> : <HiOutlineMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>
    </header>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        className={`lg:hidden fixed inset-0 top-16 md:top-20 bg-ink z-40 overflow-y-auto transition-all duration-300 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <div className="container-custom py-8 flex flex-col min-h-full">
          <nav className="flex flex-col" aria-label="Mobile navigation">
            {navbarLinks.map((link) => {
              const isActive = isHome && activeSection === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={sectionHref(link.href)}
                  onClick={(e) => handleClick(e, link.href)}
                  aria-current={isActive ? "location" : undefined}
                  className={`py-3.5 border-b border-cream/10 font-display text-2xl font-bold uppercase tracking-wide transition-colors ${
                    isActive ? "text-gold-400" : "text-cream hover:text-gold-400"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="mt-8 grid gap-3">
            <a
              href={sectionHref("#contact")}
              onClick={(e) => handleClick(e, "#contact")}
              className="btn-gold w-full"
            >
              Get a Quote
            </a>
            <a href={`tel:${siteConfig.phone}`} className="btn-outline-light w-full">
              <HiOutlinePhone className="w-4 h-4" />
              Call {siteConfig.phoneDisplay}
            </a>
          </div>

          <div className="mt-8 pt-6 border-t border-cream/10 space-y-3 text-sm text-cream/70">
            {siteConfig.emails.map((email) => (
              <a
                key={email}
                href={`mailto:${email}`}
                className="flex items-start gap-3 hover:text-gold-400 transition-colors break-all"
              >
                <HiOutlineMail className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                {email}
              </a>
            ))}
            <p className="flex items-start gap-3">
              <HiOutlineLocationMarker className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
              {siteConfig.address}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
