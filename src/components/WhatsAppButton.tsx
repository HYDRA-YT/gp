"use client";

import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import { siteConfig } from "@/data/siteData";

export default function WhatsAppButton() {
  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
    "Hello Guruji Prints, I would like to know more about your printing and design services."
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Guruji Prints on WhatsApp"
      title="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 flex items-center justify-center w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-green-600 text-white shadow-xl shadow-black/25 hover:bg-green-500 hover:scale-105 active:scale-95 transition-all duration-300"
      style={{ width: "3.25rem", height: "3.25rem" }}
    >
      <FaWhatsapp className="w-7 h-7" />
    </a>
  );
}
