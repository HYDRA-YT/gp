"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiX, HiArrowLeft, HiArrowRight, HiExternalLink } from "react-icons/hi";
import { portfolioItems, categories } from "@/data/siteData";
import { useReveal } from "@/hooks/useReveal";

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<(typeof portfolioItems)[0] | null>(null);
  const [lightboxImageIndex, setLightboxImageIndex] = useState(0);
  const { ref, isRevealed } = useReveal();

  const filtered = activeCategory === "All"
    ? portfolioItems
    : portfolioItems.filter((item) => item.category === activeCategory);

  const openLightbox = (project: (typeof portfolioItems)[0]) => {
    setSelectedProject(project);
    setLightboxImageIndex(0);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setSelectedProject(null);
    document.body.style.overflow = "";
  };

  return (
    <section id="portfolio" className={`section-padding bg-[var(--section-bg)] relative overflow-hidden ${isRevealed ? "is-revealed" : ""}`} ref={ref}>
      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 reveal reveal-up">
          <span className="text-gold-500 font-semibold text-sm tracking-widest uppercase">Our Portfolio</span>
          <h2 className="section-title mt-2">Featured <span className="gold-text">Projects</span></h2>
          <p className="section-subtitle">Explore our latest work showcasing the quality and diversity of our printing and design expertise.</p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 reveal reveal-up">
          {categories.map((cat) => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-primary-500 text-white shadow-lg shadow-primary-500/25"
                  : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-primary-50 dark:hover:bg-primary-900/20 hover:text-primary-500 dark:hover:text-gold-400"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="masonry-grid">
          {filtered.map((item, index) => (
            <div key={item.id} className={`masonry-item reveal reveal-up reveal-delay-${Math.min(index + 1, 6)}`}>
              <div onClick={() => openLightbox(item)}
                className="group relative rounded-2xl overflow-hidden cursor-pointer bg-gray-100 dark:bg-gray-800 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative overflow-hidden" style={{ paddingBottom: `${Math.random() * 20 + 60}%` }}>
                  <img src={item.images[0]} alt={item.title} loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <span className="text-xs font-semibold text-gold-400 uppercase tracking-wider">{item.category}</span>
                      <h3 className="text-lg font-bold text-white mt-1">{item.title}</h3>
                      <p className="text-sm text-white/70 mt-1 line-clamp-2">{item.description}</p>
                      <div className="flex items-center gap-2 mt-3 text-xs text-white/50">
                        <HiExternalLink className="w-4 h-4" />
                        <span>Click to view details</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 dark:bg-black/70 text-xs font-semibold text-primary-500 dark:text-gold-400 backdrop-blur-sm">{item.category}</div>
                {item.featured && <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-gold-500 text-xs font-semibold text-primary-900">Featured</div>}
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && <div className="text-center py-20"><p className="text-gray-500 dark:text-gray-400 text-lg">No projects found in this category.</p></div>}
      </div>

      {/* Lightbox - still uses framer-motion for transitions */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] lightbox-overlay flex items-center justify-center p-4" onClick={closeLightbox}
          >
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-4xl w-full max-h-[90vh] bg-white dark:bg-[#1a1a1a] rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button onClick={closeLightbox} className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors">
                <HiX className="w-5 h-5" />
              </button>
              <div className="grid md:grid-cols-2 max-h-[90vh]">
                <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[400px] bg-gray-100 dark:bg-gray-800">
                  <img src={selectedProject.images[lightboxImageIndex]} alt={selectedProject.title} className="absolute inset-0 w-full h-full object-cover" />
                  {selectedProject.images.length > 1 && (
                    <div className="absolute inset-0 flex items-center justify-between px-4">
                      <button onClick={(e) => { e.stopPropagation(); setLightboxImageIndex((prev) => prev === 0 ? selectedProject.images.length - 1 : prev - 1); }}
                        className="w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors">
                        <HiArrowLeft className="w-5 h-5" />
                      </button>
                      <button onClick={(e) => { e.stopPropagation(); setLightboxImageIndex((prev) => prev === selectedProject.images.length - 1 ? 0 : prev + 1); }}
                        className="w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors">
                        <HiArrowRight className="w-5 h-5" />
                      </button>
                    </div>
                  )}
                  <div className="absolute bottom-4 left-4 px-3 py-1.5 rounded-full bg-black/50 text-white text-xs">{lightboxImageIndex + 1} / {selectedProject.images.length}</div>
                </div>
                <div className="p-6 md:p-8 overflow-y-auto">
                  <span className="text-xs font-semibold text-gold-500 uppercase tracking-wider">{selectedProject.category}</span>
                  <h3 className="text-2xl font-bold font-heading text-charcoal dark:text-white mt-2 mb-4">{selectedProject.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">{selectedProject.description}</p>
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-charcoal dark:text-white mb-3">Services Used</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.services.map((service) => (
                        <span key={service} className="px-3 py-1.5 rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-500 dark:text-gold-400 text-xs font-medium">{service}</span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50">
                    <div className="w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-500 dark:text-gold-400 font-bold">{selectedProject.client.charAt(0)}</div>
                    <div>
                      <div className="text-sm font-medium text-charcoal dark:text-white">Client</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">{selectedProject.client}</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
