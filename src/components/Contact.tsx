"use client";

import React, { useState } from "react";
import {
  HiOutlinePhone,
  HiOutlineMail,
  HiOutlineChat,
  HiOutlineLocationMarker,
  HiOutlineClock,
  HiOutlinePaperAirplane,
  HiCheck,
} from "react-icons/hi";
import { siteConfig } from "@/data/siteData";
import { useReveal } from "@/hooks/useReveal";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const { ref, isRevealed } = useReveal();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const payload = new FormData();
      payload.append("name", formData.name);
      payload.append("phone", formData.phone);
      payload.append("email", formData.email);
      payload.append("message", formData.message);

      const res = await fetch("/api/contact", {
        method: "POST",
        body: payload,
      });
      if (!res.ok) throw new Error("Failed to send");
      setStatus("sent");
      setFormData({ name: "", phone: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 5000);
    } catch (err) {
      console.error("Form submission error:", err);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const whatsappHref = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
    "Hello Guruji Prints, I would like to know more about your printing and design services."
  )}`;

  return (
    <section
      id="contact"
      ref={ref}
      className={`section-padding bg-cream text-ink relative overflow-hidden ${
        isRevealed ? "is-revealed" : ""
      }`}
    >
      <div className="container-custom">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 reveal reveal-up">
          <span className="kicker text-gold-700">Contact Us</span>
          <h2 className="display-title text-4xl sm:text-5xl lg:text-6xl mt-4 text-ink">
            Let&apos;s Start Your <span className="text-primary-500">Project</span>
          </h2>
          <p className="mt-5 text-base md:text-lg text-ink/65 leading-relaxed">
            Ready to bring your ideas to life? Get in touch and tell us how we
            can help.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-10 items-start">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-5 reveal reveal-left">
            {/* Quick Contact Buttons */}
            <div className="grid grid-cols-3 gap-3">
              <a
                href={`tel:${siteConfig.phone}`}
                className="flex flex-col items-center gap-2 p-4 rounded-xl bg-ink text-cream hover:bg-ink-700 transition-colors group"
              >
                <HiOutlinePhone className="w-5 h-5 text-gold-400 group-hover:scale-110 transition-transform" />
                <span className="text-xs font-semibold uppercase tracking-wider">Call</span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-2 p-4 rounded-xl bg-green-600 text-white hover:bg-green-700 transition-colors group"
              >
                <HiOutlineChat className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span className="text-xs font-semibold uppercase tracking-wider">WhatsApp</span>
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex flex-col items-center gap-2 p-4 rounded-xl bg-gold-500 text-ink hover:bg-gold-400 transition-colors group"
              >
                <HiOutlineMail className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span className="text-xs font-semibold uppercase tracking-wider">Email</span>
              </a>
            </div>

            {/* Details */}
            <div className="space-y-3">
              <div className="flex items-start gap-4 rounded-xl bg-white border border-ink/10 p-4">
                <span className="w-11 h-11 rounded-lg bg-primary-500/10 flex items-center justify-center text-primary-500 shrink-0">
                  <HiOutlinePhone className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-ink/50 mb-0.5">
                    Phone
                  </h3>
                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="text-sm font-medium text-ink hover:text-primary-500 transition-colors"
                  >
                    {siteConfig.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-xl bg-white border border-ink/10 p-4">
                <span className="w-11 h-11 rounded-lg bg-primary-500/10 flex items-center justify-center text-primary-500 shrink-0">
                  <HiOutlineMail className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-ink/50 mb-0.5">
                    Email
                  </h3>
                  {siteConfig.emails.map((email) => (
                    <a
                      key={email}
                      href={`mailto:${email}`}
                      className="block text-sm font-medium text-ink hover:text-primary-500 transition-colors break-all"
                    >
                      {email}
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-xl bg-white border border-ink/10 p-4">
                <span className="w-11 h-11 rounded-lg bg-primary-500/10 flex items-center justify-center text-primary-500 shrink-0">
                  <HiOutlineLocationMarker className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-ink/50 mb-0.5">
                    Address
                  </h3>
                  <a
                    href={siteConfig.googleMapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-ink leading-relaxed hover:text-primary-500 transition-colors"
                  >
                    {siteConfig.address}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-xl bg-white border border-ink/10 p-4">
                <span className="w-11 h-11 rounded-lg bg-primary-500/10 flex items-center justify-center text-primary-500 shrink-0">
                  <HiOutlineClock className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-ink/50 mb-0.5">
                    Business Hours
                  </h3>
                  <p className="text-sm font-medium text-ink">{siteConfig.hours.weekdays}</p>
                  <p className="text-sm text-ink/60">{siteConfig.hours.sunday}</p>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="rounded-xl overflow-hidden border border-ink/10 h-[220px] bg-cream-200">
              <iframe
                src={siteConfig.googleMapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Guruji Prints location — Arora's Ground Floor, GRD Nagar, Laxmi Nagar, Behind Apollo Pharmacy, Delhi-110092"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3 reveal reveal-right">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-white border border-ink/10 shadow-xl p-6 md:p-8"
            >
              <h3 className="display-title text-2xl md:text-3xl text-ink mb-6">
                Send Us a Message
              </h3>

              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label htmlFor="contact-name" className="field-label">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    autoComplete="name"
                    placeholder="Your full name"
                    className="field-input"
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="field-label">
                    Phone Number *
                  </label>
                  <input
                    id="contact-phone"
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

              <div className="mb-4">
                <label htmlFor="contact-email" className="field-label">
                  Email Address *
                </label>
                <input
                  id="contact-email"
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

              <div className="mb-6">
                <label htmlFor="contact-message" className="field-label">
                  Your Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell us about your project requirements..."
                  className="field-input resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="btn-dark w-full group"
              >
                {status === "sending" ? (
                  <>
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Sending...
                  </>
                ) : status === "sent" ? (
                  <>
                    <HiCheck className="w-5 h-5 text-gold-400" />
                    Message Sent Successfully!
                  </>
                ) : status === "error" ? (
                  <>Could not send. Please call or email us.</>
                ) : (
                  <>
                    Send Message
                    <HiOutlinePaperAirplane className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
                  </>
                )}
              </button>

              {status === "sent" && (
                <p className="mt-3 text-sm text-green-700" role="status">
                  Thank you. We will get back to you within 24 hours.
                </p>
              )}
              {status === "error" && (
                <p className="mt-3 text-sm text-red-600" role="alert">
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
