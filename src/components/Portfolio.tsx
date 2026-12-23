"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  HiX,
  HiOutlineArrowLeft,
  HiOutlineArrowRight,
  HiOutlineExternalLink,
} from "react-icons/hi";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { portfolioItems, portfolioProducts, categories } from "@/data/siteData";
import { useReveal } from "@/hooks/useReveal";

type LightboxProject = {
  title: string;
  category: string;
  description: string;
  services: string[];
  client: string;
  images: string[];
  captions?: string[];
};

export default function Portfolio() {
  const pathname = usePathname();
  const quoteHref = pathname === "/" ? "#quote" : "/#quote";
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<LightboxProject | null>(null);
  const [imageIndex, setImageIndex] = useState(0);
  const { ref, isRevealed } = useReveal();
  const prefersReducedMotion = useReducedMotion();

  const isAll = activeCategory === "All";
  const activeMeta = portfolioItems.find((item) => item.category === activeCategory);
  const activeProducts = isAll
    ? []
    : portfolioProducts.filter((item) => item.category === activeCategory);

  const countForCategory = (category: string) =>
    portfolioProducts.filter((item) => item.category === category).length;

  const openProduct = (index: number) => {
    if (!activeMeta || activeProducts.length === 0) return;
    setSelectedProject({
      title: activeMeta.title,
      category: activeMeta.category,
      description: activeMeta.description,
      services: activeMeta.services,
      client: activeMeta.client,
      images: activeProducts.map((item) => item.image),
      captions: activeProducts.map((item) => item.title),
    });
    setImageIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setSelectedProject(null);
  }, []);

  const nextImage = useCallback(() => {
    setImageIndex((prev) =>
      selectedProject ? (prev + 1) % selectedProject.images.length : 0
    );
  }, [selectedProject]);

  const prevImage = useCallback(() => {
    setImageIndex((prev) =>
      selectedProject
        ? (prev - 1 + selectedProject.images.length) % selectedProject.images.length
        : 0
    );
  }, [selectedProject]);

  useEffect(() => {
    document.body.style.overflow = selectedProject ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject, closeLightbox, nextImage, prevImage]);

  return (
    <section
      id="portfolio"
      ref={ref}
      className={`section-padding bg-cream text-ink relative overflow-hidden ${
        isRevealed ? "is-revealed" : ""
      }`}
    >
      <div className="container-custom">
        {/* Section Header */}
        <div className="max-w-3xl mb-10 md:mb-14 reveal reveal-up">
          <span className="kicker text-gold-700">Our Portfolio</span>
          <h2 className="display-title text-4xl sm:text-5xl lg:text-6xl mt-4 text-ink">
            Featured <span className="text-primary-500">Projects</span>
          </h2>
          <p className="mt-5 text-base md:text-lg text-ink/65 leading-relaxed">
            A look at our recent work and the quality, detail and variety of
            our print and design services.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-10 reveal reveal-up">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 border ${
                activeCategory === cat
                  ? "bg-ink text-cream border-ink"
                  : "bg-white text-ink/70 border-ink/15 hover:border-ink/50 hover:text-ink"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <AnimatePresence mode="wait" initial={false}>
          {isAll ? (
            <motion.div
              key="all"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6"
            >
              {portfolioItems.map((item, index) => {
                const count = countForCategory(item.category);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveCategory(item.category)}
                    aria-label={`Open ${item.title} category`}
                    className={`group relative text-left rounded-xl overflow-hidden bg-white border border-ink/10 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 reveal reveal-up reveal-delay-${Math.min(
                      (index % 3) + 1,
                      6
                    )}`}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-cream-200">
                      <Image
                        src={item.images[0]}
                        alt={`${item.captions?.[0] ?? item.title} — ${item.title} portfolio by Guruji Prints`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-contain p-2 group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                        <p className="text-sm text-cream/85 line-clamp-2">
                          {item.description}
                        </p>
                        <span className="mt-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-400">
                          Open Category
                          <HiOutlineExternalLink className="w-4 h-4" />
                        </span>
                      </div>
                      <span className="absolute top-3 left-3 rounded-full bg-ink/85 backdrop-blur-sm px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-400">
                        {item.category}
                      </span>
                      {item.featured && (
                        <span className="absolute top-3 right-3 rounded-full bg-gold-500 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-ink">
                          Featured
                        </span>
                      )}
                    </div>
                    <div className="flex items-start justify-between gap-3 p-5">
                      <div>
                        <h3 className="font-display text-xl font-bold uppercase tracking-wide text-ink group-hover:text-primary-500 transition-colors">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs uppercase tracking-wider text-ink/50 font-medium">
                          {item.client}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full bg-primary-500/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary-500">
                        {count} {count === 1 ? "item" : "items"}
                      </span>
                    </div>
                  </button>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {/* Category cover opens up */}
              <motion.div
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, rotateX: -80, y: 18 }
                }
                animate={{ opacity: 1, rotateX: 0, y: 0 }}
                transition={{
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
                }}
                style={{
                  transformPerspective: 1200,
                  transformOrigin: "top center",
                }}
                className="mb-8 rounded-xl bg-ink text-cream p-6 md:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-lg"
              >
                <div>
                  <span className="kicker text-gold-400">Category</span>
                  <h3 className="display-title text-2xl sm:text-3xl text-cream mt-2">
                    {activeCategory}
                  </h3>
                  {activeMeta?.description && (
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-cream/65">
                      {activeMeta.description}
                    </p>
                  )}
                </div>
                <span className="inline-flex shrink-0 items-center justify-center rounded-full bg-gold-500 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-ink">
                  {activeProducts.length}{" "}
                  {activeProducts.length === 1 ? "item" : "items"}
                </span>
              </motion.div>

              {/* Products fan out of the stack */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
                {activeProducts.map((product, index) => (
                  <motion.button
                    key={product.id}
                    type="button"
                    onClick={() => openProduct(index)}
                    aria-label={`View details for ${product.title}`}
                    initial={
                      prefersReducedMotion
                        ? false
                        : {
                            opacity: 0,
                            y: 70,
                            scale: 0.6,
                            rotate: index % 2 === 0 ? -4 : 4,
                          }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                    transition={{
                      type: "spring",
                      stiffness: 240,
                      damping: 22,
                      delay: 0.28 + Math.min(index, 12) * 0.05,
                    }}
                    className="group relative text-left rounded-xl overflow-hidden bg-white border border-ink/10 shadow-sm hover:shadow-xl transition-shadow duration-300"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-cream-200">
                      <Image
                        src={product.image}
                        alt={`${product.title} — ${product.category} work by Guruji Prints`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-contain p-3 group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-400">
                          View Details
                          <HiOutlineExternalLink className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                    <div className="p-4 md:p-5">
                      <h3 className="font-display text-lg font-bold uppercase tracking-wide leading-snug text-ink group-hover:text-primary-500 transition-colors line-clamp-2">
                        {product.title}
                      </h3>
                    </div>
                  </motion.button>
                ))}
              </div>

              {activeProducts.length === 0 && (
                <div className="text-center py-16">
                  <p className="text-ink/60 text-lg">
                    No projects found in this category.
                  </p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Next one can be yours CTA */}
        <div className="mt-6 md:mt-8 rounded-xl bg-ink text-cream p-8 md:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6 reveal reveal-up">
          <div>
            <span className="kicker text-gold-400">Your Project</span>
            <h3 className="display-title text-2xl sm:text-3xl md:text-4xl mt-2">
              Next one can be <span className="text-gold-400">yours</span>
            </h3>
            <p className="mt-3 text-cream/70 text-sm md:text-base max-w-xl">
              Have a book, catalogue, brochure or branding job in mind? Tell us
              what you need and we will get it printed for you.
            </p>
          </div>
          <a
            href={quoteHref}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-ink hover:bg-gold-400 transition-colors shrink-0"
          >
            Order Now
            <HiOutlineArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Lightbox */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[70] bg-ink/95 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-4xl max-h-[90vh] bg-cream rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-ink/80 text-cream flex items-center justify-center hover:bg-ink transition-colors"
            >
              <HiX className="w-5 h-5" />
            </button>

            {/* Image area */}
            <div className="relative md:w-1/2 bg-cream-300 aspect-[4/3] md:aspect-auto md:min-h-[420px] shrink-0">
              <Image
                src={selectedProject.images[imageIndex]}
                alt={
                  selectedProject.captions?.[imageIndex]
                    ? `${selectedProject.captions[imageIndex]} — ${selectedProject.category} project by Guruji Prints`
                    : `${selectedProject.title} — image ${imageIndex + 1} of ${selectedProject.images.length}`
                }
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain p-4"
              />
              {selectedProject.captions?.[imageIndex] && (
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-ink/90 via-ink/60 to-transparent px-4 pb-4 pt-12 pointer-events-none">
                  <p className="text-sm font-medium text-cream">
                    {selectedProject.captions[imageIndex]}
                  </p>
                </div>
              )}
              {selectedProject.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      prevImage();
                    }}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-ink/70 text-cream flex items-center justify-center hover:bg-ink transition-colors"
                  >
                    <HiOutlineArrowLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      nextImage();
                    }}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-ink/70 text-cream flex items-center justify-center hover:bg-ink transition-colors"
                  >
                    <HiOutlineArrowRight className="w-5 h-5" />
                  </button>
                  <span className="absolute top-3 left-3 rounded-full bg-ink/75 px-3 py-1 text-xs text-cream">
                    {imageIndex + 1} / {selectedProject.images.length}
                  </span>
                </>
              )}
            </div>

            {/* Details */}
            <div className="p-6 md:p-8 overflow-y-auto md:w-1/2">
              <span className="text-xs font-semibold uppercase tracking-wider text-gold-700">
                {selectedProject.category}
              </span>
              <h3 className="display-title text-3xl text-ink mt-2 mb-4">
                {selectedProject.title}
              </h3>
              <p className="text-ink/65 text-sm leading-relaxed mb-6">
                {selectedProject.description}
              </p>

              <div className="mb-6">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-ink/50 mb-2.5">
                  Services Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.services.map((service) => (
                    <span
                      key={service}
                      className="px-3 py-1.5 rounded-full bg-primary-500/10 text-primary-500 text-xs font-medium"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl bg-white border border-ink/10 p-4">
                <div className="w-11 h-11 rounded-lg bg-primary-500 flex items-center justify-center text-cream font-display font-bold text-lg">
                  {selectedProject.client.charAt(0)}
                </div>
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-ink/50">
                    Client
                  </div>
                  <div className="text-sm font-medium text-ink">
                    {selectedProject.client}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
