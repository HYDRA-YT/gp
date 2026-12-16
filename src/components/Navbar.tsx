"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenu, HiX } from "react-icons/hi";
import { FiSun, FiMoon } from "react-icons/fi";
import { navbarLinks, siteConfig } from "@/data/siteData";
import { useTheme } from "@/context/ThemeContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = navbarLinks.map((link) => link.href.slice(1));
      for (const section of sections.reverse()) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#671A22]/95 backdrop-blur-lg shadow-xl border-b border-[#D4AF37]/20"
            : "bg-transparent"
        }`}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => handleClick(e, "#home")}
              className="flex items-center gap-2 group"
            >
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-[#D4AF37] flex items-center justify-center text-[#671A22] font-bold text-lg md:text-xl font-heading shadow-lg">
                GP
              </div>
              <div className="flex flex-col">
                <span className="text-sm md:text-lg font-bold font-heading text-[#f5f3e8] leading-tight">
                  {siteConfig.name}
                </span>
                <span className="text-[8px] md:text-[10px] text-[#D4AF37] font-medium tracking-widest uppercase leading-tight">
                  Print & Design
                </span>
              </div>
            </a>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navbarLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleClick(e, link.href)}
                  className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                    activeSection === link.href.slice(1)
                      ? "text-[#D4AF37]"
                      : "text-[#f5f3e8]/80 hover:text-[#D4AF37]"
                  }`}
                >
                  {link.label}
                  {activeSection === link.href.slice(1) && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute bottom-0 left-4 right-4 h-0.5 bg-[#D4AF37] rounded-full"
                    />
                  )}
                </a>
              ))}
            </div>

            {/* Right side */}
            <div className="flex items-center gap-3">
              {/* Desktop CTA */}
              <a
                href="#contact"
                onClick={(e) => handleClick(e, "#contact")}
                className="hidden lg:inline-flex btn-gold text-sm px-5 py-2.5"
              >
                Get a Quote
              </a>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center
                  bg-[#f5f3e8]/10 text-[#f5f3e8]
                  hover:bg-[#f5f3e8]/20
                  transition-all duration-300"
                aria-label="Toggle menu"
              >
                {isOpen ? (
                  <HiX className="w-5 h-5" />
                ) : (
                  <HiMenu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-black/50"
              onClick={() => setIsOpen(false)}
            />
            <div className="absolute right-0 top-0 bottom-0 w-[300px] max-w-[85vw] bg-white dark:bg-[#161616] shadow-2xl">
              <div className="pt-24 pb-8 px-8">
                <div className="flex flex-col gap-2">
                  {navbarLinks.map((link, index) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => handleClick(e, link.href)}
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.08 }}
                      className={`py-3 px-4 rounded-xl text-lg font-medium transition-all duration-300 ${
                        activeSection === link.href.slice(1)
                          ? "bg-primary-50 dark:bg-primary-900/30 text-primary-500 dark:text-gold-400"
                          : "text-charcoal dark:text-white/80 hover:bg-gray-50 dark:hover:bg-gray-800/50"
                      }`}
                    >
                      {link.label}
                    </motion.a>
                  ))}
                </div>
                <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
                  <a
                    href="#contact"
                    onClick={(e) => {
                      handleClick(e, "#contact");
                    }}
                    className="btn-primary w-full text-center"
                  >
                    Get a Quote
                  </a>
                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="btn-outline w-full text-center mt-3"
                  >
                    Call Us
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
