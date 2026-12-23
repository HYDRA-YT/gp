import type { Metadata } from "next";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Process from "@/components/Process";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import QuoteRequest from "@/components/QuoteRequest";
import JsonLd from "@/components/JsonLd";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  absoluteUrl,
  buildMetadata,
  breadcrumbSchema,
  webPageSchema,
} from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  path: "/",
  absoluteTitle: true,
});

const homeGraph = {
  "@context": "https://schema.org",
  "@graph": [
    webPageSchema({
      path: "/",
      name: DEFAULT_TITLE,
      description: DEFAULT_DESCRIPTION,
      breadcrumbId: `${absoluteUrl("/")}#breadcrumb`,
    }),
    breadcrumbSchema([{ name: "Home", path: "/" }]),
  ],
};

export default function Home() {
  return (
    <main id="main-content">
      <JsonLd data={homeGraph} />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Process />
      <WhyChooseUs />
      <Testimonials />
      <Contact />
      <QuoteRequest />
    </main>
  );
}
