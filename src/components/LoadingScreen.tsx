"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2600);
    return () => clearTimeout(timer);
  }, []);

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-primary-900 loading-screen-fade">
      {/* Animated logo */}
      <div className="text-center animate-loading-fade-in">
        <div className="w-20 h-20 md:w-24 md:h-24 mx-auto mb-6">
          <Image
            src="/images/logo.png"
            alt="Guruji Prints logo"
            width={96}
            height={96}
            className="w-full h-full object-contain"
          />
        </div>

        <h1
          className="text-2xl md:text-3xl font-bold text-white font-heading mb-2 animate-loading-slide-up"
          style={{ animationDelay: "0.3s" }}
        >
          Guruji Prints
        </h1>

        <p
          className="text-gold-400 text-sm md:text-base animate-loading-slide-up"
          style={{ animationDelay: "0.5s" }}
        >
          Print & Design
        </p>
      </div>

      {/* Loading bar */}
      <div className="mt-10 w-48 h-1 rounded-full bg-white/20 overflow-hidden">
        <div className="h-full bg-gradient-to-r from-gold-400 to-gold-600 rounded-full animate-loading-bar" />
      </div>

      {/* Loading dots */}
      <div className="flex items-center gap-1 mt-4">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-gold-500 animate-loading-dot"
            style={{ animationDelay: `${i * 0.2}s` }}
          />
        ))}
      </div>
    </div>
  );
}
