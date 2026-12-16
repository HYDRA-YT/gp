"use client";

import React, { useState } from "react";
import { HiPhone, HiMail, HiChat, HiLocationMarker, HiClock, HiPaperAirplane, HiCheck } from "react-icons/hi";
import { siteConfig } from "@/data/siteData";
import { useReveal } from "@/hooks/useReveal";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const { ref, isRevealed } = useReveal();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error("Failed to send");
    } catch (err) {
      console.error("Form submission error:", err);
    }
    setSending(false);
    setSubmitted(true);
    setFormData({ name: "", phone: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className={`section-padding bg-[var(--section-bg)] relative overflow-hidden ${isRevealed ? "is-revealed" : ""}`} ref={ref}>
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gold-500/5 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 reveal reveal-up">
          <span className="text-gold-500 font-semibold text-sm tracking-widest uppercase">Contact Us</span>
          <h2 className="section-title mt-2">Let&apos;s Start Your <span className="gold-text">Project</span></h2>
          <p className="section-subtitle">Ready to bring your ideas to life? Get in touch with us and let&apos;s discuss how we can help.</p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6 reveal reveal-left">
            {/* Quick Contact Buttons */}
            <div className="grid grid-cols-3 gap-3">
              <a href={`tel:${siteConfig.phone}`} className="flex flex-col items-center gap-2 p-4 rounded-xl bg-primary-500 text-white hover:bg-primary-600 transition-all duration-300 group">
                <HiPhone className="w-6 h-6 group-hover:scale-110 transition-transform" />
                <span className="text-xs font-medium">Call</span>
              </a>
              <a href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent("Hello Guruji Prints, I would like to know more about your printing and design services.")}`} target="_blank" rel="noopener noreferrer"
                className="flex flex-col items-center gap-2 p-4 rounded-xl bg-green-500 text-white hover:bg-green-600 transition-all duration-300 group"
              >
                <HiChat className="w-6 h-6 group-hover:scale-110 transition-transform" />
                <span className="text-xs font-medium">WhatsApp</span>
              </a>
              <a href={`mailto:${siteConfig.email}`} className="flex flex-col items-center gap-2 p-4 rounded-xl bg-gold-500 text-primary-900 hover:bg-gold-400 transition-all duration-300 group">
                <HiMail className="w-6 h-6 group-hover:scale-110 transition-transform" />
                <span className="text-xs font-medium">Email</span>
              </a>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-4 p-5 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
                <div className="w-12 h-12 rounded-xl bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center flex-shrink-0"><HiPhone className="w-5 h-5 text-primary-500 dark:text-gold-400" /></div>
                <div>
                  <h4 className="font-semibold text-charcoal dark:text-white text-sm">Phone</h4>
                  <a href={`tel:${siteConfig.phone}`} className="text-gray-600 dark:text-gray-400 hover:text-primary-500 dark:hover:text-gold-400 transition-colors">{siteConfig.phoneDisplay}</a>
                </div>
              </div>
              <div className="flex items-start gap-4 p-5 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
                <div className="w-12 h-12 rounded-xl bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center flex-shrink-0"><HiMail className="w-5 h-5 text-primary-500 dark:text-gold-400" /></div>
                <div>
                  <h4 className="font-semibold text-charcoal dark:text-white text-sm">Email</h4>
                  <a href={`mailto:${siteConfig.email}`} className="text-gray-600 dark:text-gray-400 hover:text-primary-500 dark:hover:text-gold-400 transition-colors">{siteConfig.email}</a>
                </div>
              </div>
              <div className="flex items-start gap-4 p-5 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
                <div className="w-12 h-12 rounded-xl bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center flex-shrink-0"><HiLocationMarker className="w-5 h-5 text-primary-500 dark:text-gold-400" /></div>
                <div>
                  <h4 className="font-semibold text-charcoal dark:text-white text-sm">Address</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">{siteConfig.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-5 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
                <div className="w-12 h-12 rounded-xl bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center flex-shrink-0"><HiClock className="w-5 h-5 text-primary-500 dark:text-gold-400" /></div>
                <div>
                  <h4 className="font-semibold text-charcoal dark:text-white text-sm">Business Hours</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Mon - Sat: 9:00 AM - 7:00 PM</p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Sunday: By appointment</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 h-[200px]">
              <iframe src={siteConfig.googleMapsEmbed} width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Guruji Prints Location" />
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3 reveal reveal-right">
            <form onSubmit={handleSubmit} className="p-6 md:p-8 rounded-2xl bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-700 shadow-xl">
              <h3 className="text-xl md:text-2xl font-bold font-heading text-charcoal dark:text-white mb-6">Send Us a Message</h3>
              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Your Name *</label>
                  <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-charcoal dark:text-white placeholder-gray-400 focus:border-primary-500 dark:focus:border-gold-500 focus:ring-2 focus:ring-primary-500/20 dark:focus:ring-gold-500/20 outline-none transition-all duration-300" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Phone Number *</label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required placeholder="+91 98118 39880"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-charcoal dark:text-white placeholder-gray-400 focus:border-primary-500 dark:focus:border-gold-500 focus:ring-2 focus:ring-primary-500/20 dark:focus:ring-gold-500/20 outline-none transition-all duration-300" />
                </div>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Email Address *</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="john@example.com"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-charcoal dark:text-white placeholder-gray-400 focus:border-primary-500 dark:focus:border-gold-500 focus:ring-2 focus:ring-primary-500/20 dark:focus:ring-gold-500/20 outline-none transition-all duration-300" />
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Your Message *</label>
                <textarea name="message" value={formData.message} onChange={handleChange} required rows={5} placeholder="Tell us about your project requirements..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-charcoal dark:text-white placeholder-gray-400 focus:border-primary-500 dark:focus:border-gold-500 focus:ring-2 focus:ring-primary-500/20 dark:focus:ring-gold-500/20 outline-none transition-all duration-300 resize-none" />
              </div>
              <button type="submit" disabled={sending} className="btn-primary w-full group disabled:opacity-50 disabled:cursor-not-allowed">
                {sending ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Sending...
                  </span>
                ) : submitted ? (
                  <span className="flex items-center gap-2"><HiCheck className="w-5 h-5" /> Message Sent Successfully!</span>
                ) : (
                  <span className="flex items-center gap-2">Send Message <HiPaperAirplane className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /></span>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
