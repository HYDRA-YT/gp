"use client";

import React, { useState, useCallback } from "react";
import { HiCheck, HiUpload, HiPaperAirplane } from "react-icons/hi";
import { services } from "@/data/siteData";
import { useReveal } from "@/hooks/useReveal";

interface QuoteForm {
  service: string;
  quantity: string;
  requirements: string;
  name: string;
  email: string;
  phone: string;
  file: File | null;
}

export default function QuoteRequest() {
  const [formData, setFormData] = useState<QuoteForm>({
    service: "", quantity: "", requirements: "", name: "", email: "", phone: "", file: null,
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const { ref, isRevealed } = useReveal();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
    } catch (err) {
      console.error("Form submission error:", err);
    }
    setSending(false);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) setFormData((prev) => ({ ...prev, file }));
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setFormData((prev) => ({ ...prev, file }));
  };

  return (
    <section id="quote" className={`section-padding bg-[var(--section-alt)] relative overflow-hidden ${isRevealed ? "is-revealed" : ""}`} ref={ref}>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gold-500/5 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 reveal reveal-up">
          <span className="text-gold-500 font-semibold text-sm tracking-widest uppercase">Get a Quote</span>
          <h2 className="section-title mt-2">Request a <span className="gold-text">Quote</span></h2>
          <p className="section-subtitle">Tell us about your project and we&apos;ll provide a detailed quote within 24 hours.</p>
        </div>

        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="p-6 md:p-8 rounded-2xl bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-700 shadow-xl reveal reveal-up">
            {/* Service Selection */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Select Service *</label>
              <select name="service" value={formData.service} onChange={handleChange} required
                className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-charcoal dark:text-white focus:border-primary-500 dark:focus:border-gold-500 focus:ring-2 focus:ring-primary-500/20 dark:focus:ring-gold-500/20 outline-none transition-all duration-300 appearance-none"
              >
                <option value="">Choose a service...</option>
                {services.map((service) => (
                  <option key={service.id} value={service.title}>{service.icon} {service.title}</option>
                ))}
                <option value="Other">Other (Custom Requirement)</option>
              </select>
            </div>

            {/* Quantity */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Estimated Quantity</label>
              <input type="text" name="quantity" value={formData.quantity} onChange={handleChange} placeholder="e.g., 500 copies, 1000 pieces"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-charcoal dark:text-white placeholder-gray-400 focus:border-primary-500 dark:focus:border-gold-500 focus:ring-2 focus:ring-primary-500/20 dark:focus:ring-gold-500/20 outline-none transition-all duration-300" />
            </div>

            {/* File Upload */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Upload Design File (Optional)</label>
              <div onDragOver={(e) => { e.preventDefault(); setDragOver(true); }} onDragLeave={() => setDragOver(false)} onDrop={handleDrop}
                className={`relative p-6 rounded-xl border-2 border-dashed transition-all duration-300 ${dragOver ? "border-primary-500 bg-primary-50 dark:bg-primary-900/20" : formData.file ? "border-green-500 bg-green-50 dark:bg-green-900/20" : "border-gray-300 dark:border-gray-600 hover:border-primary-400"}`}
              >
                {formData.file ? (
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center"><HiCheck className="w-5 h-5 text-green-600 dark:text-green-400" /></div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-charcoal dark:text-white truncate">{formData.file.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{(formData.file.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                    <button type="button" onClick={() => setFormData((prev) => ({ ...prev, file: null }))} className="text-sm text-red-500 hover:text-red-700">Remove</button>
                  </div>
                ) : (
                  <div className="text-center">
                    <HiUpload className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                    <p className="text-sm text-gray-500 dark:text-gray-400">Drag & drop your file here, or <label className="text-primary-500 dark:text-gold-400 cursor-pointer hover:underline">browse<input type="file" onChange={handleFileChange} className="hidden" accept=".pdf,.ai,.psd,.indd,.png,.jpg,.jpeg,.doc,.docx" /></label></p>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">PDF, AI, PSD, INDD, PNG, JPG, DOC (Max 50MB)</p>
                  </div>
                )}
              </div>
            </div>

            {/* Requirements */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Your Requirements *</label>
              <textarea name="requirements" value={formData.requirements} onChange={handleChange} required rows={4} placeholder="Describe your project requirements, specifications, deadlines, etc."
                className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-charcoal dark:text-white placeholder-gray-400 focus:border-primary-500 dark:focus:border-gold-500 focus:ring-2 focus:ring-primary-500/20 dark:focus:ring-gold-500/20 outline-none transition-all duration-300 resize-none" />
            </div>

            {/* Contact Info */}
            <div className="grid sm:grid-cols-3 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Your Name *</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="Your name"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-charcoal dark:text-white placeholder-gray-400 focus:border-primary-500 dark:focus:border-gold-500 focus:ring-2 focus:ring-primary-500/20 dark:focus:ring-gold-500/20 outline-none transition-all duration-300" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Email *</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="email@example.com"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-charcoal dark:text-white placeholder-gray-400 focus:border-primary-500 dark:focus:border-gold-500 focus:ring-2 focus:ring-primary-500/20 dark:focus:ring-gold-500/20 outline-none transition-all duration-300" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Phone *</label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required placeholder="+91 98118 39880"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-charcoal dark:text-white placeholder-gray-400 focus:border-primary-500 dark:focus:border-gold-500 focus:ring-2 focus:ring-primary-500/20 dark:focus:ring-gold-500/20 outline-none transition-all duration-300" />
              </div>
            </div>

            <button type="submit" disabled={sending} className="btn-gold w-full group disabled:opacity-50 disabled:cursor-not-allowed">
              {sending ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Sending Request...
                </span>
              ) : submitted ? (
                <span className="flex items-center justify-center gap-2"><HiCheck className="w-5 h-5" /> Quote Request Submitted!</span>
              ) : (
                <span className="flex items-center justify-center gap-2">Request a Quote <HiPaperAirplane className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /></span>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
