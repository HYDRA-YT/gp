import type { Metadata } from "next";
import { Barlow_Condensed, Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";
import { siteConfig } from "@/data/siteData";
import "./globals.css";

const display = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gurujiprints.com"),
  title: "Guruji Prints | Premium Print, Publishing & Design Services, Laxmi Nagar Delhi",
  description:
    "Guruji Prints, Laxmi Nagar, New Delhi — book publishing, brochure and catalogue design, packaging, business cards and custom print solutions. Call +91 98118 39880.",
  keywords:
    "printing, printing press Laxmi Nagar, design, book publishing, brochure design, catalogue design, business cards, corporate branding, packaging design, New Delhi, Delhi 110092",
  authors: [{ name: "Guruji Prints" }],
  openGraph: {
    title: "Guruji Prints | Premium Print, Publishing & Design Services",
    description:
      "Bringing your ideas to life through exceptional print quality and innovative design. Laxmi Nagar, New Delhi.",
    type: "website",
    locale: "en_IN",
    siteName: "Guruji Prints",
  },
  robots: {
    index: true,
    follow: true,
  },
  other: {
    "application/ld+json": JSON.stringify({
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: "Guruji Prints",
      "@id": "https://gurujiprints.com",
      url: "https://gurujiprints.com",
      telephone: "+91-9811839880",
      email: siteConfig.emails[0],
      address: {
        "@type": "PostalAddress",
        streetAddress: "128, Guru Ram Das Nagar, Laxmi Nagar",
        addressLocality: "New Delhi",
        addressRegion: "Delhi",
        postalCode: "110092",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 28.6366,
        longitude: 77.2777,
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
        siteConfig.social.facebook,
        siteConfig.social.instagram,
        siteConfig.social.linkedin,
      ],
      priceRange: "$$",
      description: siteConfig.description,
    }),
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <Navbar />
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
