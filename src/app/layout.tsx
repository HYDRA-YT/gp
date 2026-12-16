import type { Metadata } from "next";
import { ThemeProvider } from "@/context/ThemeContext";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";
import LoadingScreen from "@/components/LoadingScreen";
import "./globals.css";

export const metadata: Metadata = {
  title: "Guruji Prints | Premium Print & Design Services",
  description:
    "Bringing your ideas to life through exceptional print quality and innovative design. Book publishing, graphic design, branding, and custom print solutions.",
  keywords:
    "printing, design, book publishing, brochure design, catalogue design, business cards, corporate branding, packaging design, India",
  authors: [{ name: "Guruji Prints" }],
  openGraph: {
    title: "Guruji Prints | Premium Print & Design Services",
    description:
      "Bringing your ideas to life through exceptional print quality and innovative design.",
    type: "website",
    locale: "en_IN",
  },
  robots: {
    index: true,
    follow: true,
  },
  // Local business schema markup
  other: {
    "application/ld+json": JSON.stringify({
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: "Guruji Prints",
      image: "https://gurujiprints.com/og-image.jpg",
      "@id": "https://gurujiprints.com",
      url: "https://gurujiprints.com",
      telephone: "+91-98118-39880",
      email: "gurujiprints2017@gmail.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "123, Print Plaza, Industrial Area",
        addressLocality: "New Delhi",
        postalCode: "110001",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 28.6,
        longitude: 77.2,
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
          opens: "09:00",
          closes: "19:00",
        },
      ],
      sameAs: [
        "https://facebook.com/gurujiprints",
        "https://instagram.com/gurujiprints",
        "https://linkedin.com/company/gurujiprints",
      ],
      priceRange: "$$",
      description:
        "Premier printing and design company offering book publishing, graphic design, branding, and custom print solutions.",
    }),
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Preconnect to Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="antialiased">
        <ThemeProvider>
          <LoadingScreen />
          <Navbar />
          {children}
          <WhatsAppButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
