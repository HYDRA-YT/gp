"use client";

import React, { useState, useCallback } from "react";
import { HiCheck, HiOutlineUpload, HiOutlinePaperAirplane } from "react-icons/hi";
import { services, siteConfig } from "@/data/siteData";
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
    service: "",
    quantity: "",
    requirements: "",
    name: "",
    email: "",
    phone: "",
    file: null,
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [dragOver, setDragOver] = useState(false);
  const { ref, isRevealed } = useReveal();

  
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setStatus("sending");

  try {
    const payload = new FormData();

    payload.append("name", formData.name);
    payload.append("phone", formData.phone);
    payload.append("email", formData.email);
    payload.append("service", formData.service);
    payload.append("quantity", formData.quantity);
    payload.append("requirements", formData.requirements);

    if (formData.file) {
      payload.append("file", formData.file);
    }

    const res = await fetch("/api/contact", {
      method: "POST",
      body: payload,
    });

    if (!res.ok) {
      const result = await res.json();
      throw new Error(result.error || "Failed to send");
    }

    setStatus("sent");

    setFormData({
      service: "",
      quantity: "",
      requirements: "",
      name: "",
      email: "",
      phone: "",
      file: null,
    });

    setTimeout(() => setStatus("idle"), 5000);

  } catch (err) {
    console.error("Form submission error:", err);
    setStatus("error");
    setTimeout(() => setStatus("idle"), 5000);
  }
};


  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  
const handleDrop = useCallback((e: React.DragEvent) => {
  e.preventDefault();
  setDragOver(false);
  const file = e.dataTransfer.files[0];

  if (file && file.size > 3 * 1024 * 1024) {
    alert("Please upload a file smaller than 3 MB.");
    return;
  }

  if (file) setFormData((prev) => ({ ...prev, file }));
}, []);


  
const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];

  if (file && file.size > 3 * 1024 * 1024) {
    alert("Please upload a file smaller than 3 MB.");
    e.target.value = "";
    return;
  }

  if (file) setFormData((prev) => ({ ...prev, file }));
};

  return (
    <section
      id="quote"
      ref={ref}
      className={`section-padding bg-ink-800 text-cream relative overflow-hidden ${
        isRevealed ? "is-revealed" : ""
      }`}
    >
      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Intro */}
          <div className="lg:col-span-4 reveal reveal-left">
            <span className="kicker text-gold-400">Get a Quote</span>
            <h2 className="display-title text-4xl sm:text-5xl mt-4 text-cream">
              Request a <span className="text-gold-500">Quote</span>
            </h2>
            <p className="mt-5 text-base text-cream/65 leading-relaxed">
              Tell us about your project and we will send a detailed quote
              within 24 hours. Prefer to talk first? Call or WhatsApp us.
            </p>

            <div className="mt-8 space-y-3">
              <a
                href={`tel:${siteConfig.phone}`}
                className="flex items-center justify-between gap-4 rounded-xl border border-cream/10 bg-cream/[0.04] px-5 py-4 hover:border-gold-500/50 transition-colors"
              >
                <span className="text-xs uppercase tracking-wider text-cream/50 font-semibold">
                  Call Us
                </span>
                <span className="text-sm font-semibold text-gold-400">
                  {siteConfig.phoneDisplay}
                </span>
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center justify-between gap-4 rounded-xl border border-cream/10 bg-cream/[0.04] px-5 py-4 hover:border-gold-500/50 transition-colors"
              >
                <span className="text-xs uppercase tracking-wider text-cream/50 font-semibold shrink-0">
                  Email
                </span>
                <span className="text-sm font-semibold text-gold-400 break-all text-right">
                  {siteConfig.email}
                </span>
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-8 reveal reveal-right">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-cream text-ink shadow-xl p-6 md:p-8"
            >
              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label htmlFor="quote-service" className="field-label">
                    Select Service *
                  </label>
                  <select
                    id="quote-service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="field-input appearance-none"
                  >
                    <option value="">Choose a service...</option>
                    {services.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                    <option value="Other">Other (Custom Requirement)</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="quote-quantity" className="field-label">
                    Estimated Quantity
                  </label>
                  <input
                    id="quote-quantity"
                    type="text"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    placeholder="e.g., 500 copies, 1000 pieces"
                    className="field-input"
                  />
                </div>
              </div>

              {/* File Upload */}
              <div className="mb-4">
                <label htmlFor="quote-file" className="field-label">
                  Upload Design File (Optional)
                </label>
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragOver(true);
                  }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={handleDrop}
                  className={`relative p-5 rounded-lg border-2 border-dashed transition-all duration-300 ${
                    dragOver
                      ? "border-primary-500 bg-primary-50"
                      : formData.file
                      ? "border-green-600 bg-green-50"
                      : "border-ink/20 bg-white hover:border-gold-500"
                  }`}
                >
                  {formData.file ? (
                    <div className="flex items-center gap-3">
                      <span className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center shrink-0">
                        <HiCheck className="w-5 h-5 text-green-700" />
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-ink truncate">
                          {formData.file.name}
                        </p>
                        <p className="text-xs text-ink/50">
                          {(formData.file.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setFormData((prev) => ({ ...prev, file: null }))}
                        className="text-xs font-semibold text-red-600 hover:text-red-800 shrink-0"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <div className="text-center">
                      <HiOutlineUpload className="w-7 h-7 mx-auto mb-2 text-ink/40" />
                      <p className="text-sm text-ink/60">
                        Drag &amp; drop your file here, or{" "}
                        <label
                          htmlFor="quote-file"
                          className="text-primary-500 cursor-pointer font-semibold hover:underline"
                        >
                          browse
                        </label>
                      </p>
                      <input
                        id="quote-file"
                        type="file"
                        onChange={handleFileChange}
                        className="hidden"
                        accept=".pdf,.ai,.psd,.indd,.png,.jpg,.jpeg,.doc,.docx"
                      />
                      <p className="text-xs text-ink/45 mt-1">
                        PDF, AI, PSD, INDD, PNG, JPG, DOC (Max 3MB)
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Requirements */}
              <div className="mb-4">
                <label htmlFor="quote-requirements" className="field-label">
                  Your Requirements *
                </label>
                <textarea
                  id="quote-requirements"
                  name="requirements"
                  value={formData.requirements}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="Describe your project requirements, specifications, deadlines, etc."
                  className="field-input resize-none"
                />
              </div>

              {/* Contact Info */}
              <div className="grid sm:grid-cols-3 gap-4 mb-6">
                <div>
                  <label htmlFor="quote-name" className="field-label">
                    Your Name *
                  </label>
                  <input
                    id="quote-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    className="field-input"
                  />
                </div>
                <div>
                  <label htmlFor="quote-email" className="field-label">
                    Email *
                  </label>
                  <input
                    id="quote-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="field-input"
                  />
                </div>
                <div>
                  <label htmlFor="quote-phone" className="field-label">
                    Phone *
                  </label>
                  <input
                    id="quote-phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    autoComplete="tel"
                    placeholder={siteConfig.phoneDisplay}
                    className="field-input"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="btn-gold w-full group"
              >
                {status === "sending" ? (
                  <>
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Sending Request...
                  </>
                ) : status === "sent" ? (
                  <>
                    <HiCheck className="w-5 h-5" />
                    Quote Request Submitted!
                  </>
                ) : status === "error" ? (
                  <>Could not send. Please call or email us.</>
                ) : (
                  <>
                    Request a Quote
                    <HiOutlinePaperAirplane className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
                  </>
                )}
              </button>

              {status === "sent" && (
                <p className="mt-3 text-sm text-green-700 text-center" role="status">
                  Thank you. We will send your quote within 24 hours.
                </p>
              )}
              {status === "error" && (
                <p className="mt-3 text-sm text-red-600 text-center" role="alert">
                  Something went wrong. Call {siteConfig.phoneDisplay} or email{" "}
                  {siteConfig.email}.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
