import type { Metadata } from "next";
import { siteConfig } from "@/data/siteData";

export const SITE_URL = siteConfig.url;
export const SITE_NAME = siteConfig.name;
export const LOGO_PATH = siteConfig.logo;
export const OG_IMAGE_PATH = "/images/og-image.jpg";
export const OG_IMAGE_ALT =
  "Guruji Prints — professional printing, designing and publishing services in Laxmi Nagar, New Delhi";

export const DEFAULT_TITLE =
  "Guruji Prints | Printing, Designing & Publishing Services";
export const DEFAULT_DESCRIPTION =
  "Guruji Prints offers professional printing, designing and publishing services in Laxmi Nagar, New Delhi. Book printing, catalogue design, branding and more.";

export const DEFAULT_KEYWORDS = [
  "Guruji Prints",
  "printing services Laxmi Nagar",
  "printing press Delhi",
  "graphic designing services",
  "book publishing Delhi",
  "book printing",
  "catalogue printing",
  "custom printing",
];

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

type BuildMetadataInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  absoluteTitle?: boolean;
};

export function buildMetadata({
  title,
  description,
  path,
  keywords = DEFAULT_KEYWORDS,
  image = OG_IMAGE_PATH,
  imageAlt = OG_IMAGE_ALT,
  type = "website",
  absoluteTitle = false,
}: BuildMetadataInput): Metadata {
  const canonicalPath = path === "/" ? "/" : path.replace(/\/+$/, "");
  const canonicalUrl = absoluteUrl(canonicalPath);

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type,
      locale: "en_IN",
      siteName: SITE_NAME,
      url: canonicalUrl,
      title,
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export const SCHEMA_IDS = {
  organization: `${SITE_URL}/#organization`,
  localBusiness: `${SITE_URL}/#localbusiness`,
  website: `${SITE_URL}/#website`,
  logo: `${SITE_URL}/#logo`,
};

type JsonLdNode = Record<string, unknown>;
type JsonLdGraph = {
  "@context": "https://schema.org";
  "@graph": JsonLdNode[];
};

function socialProfiles(): string[] {
  return [siteConfig.social.instagram, siteConfig.social.linkedin]
    .filter(Boolean)
    .map((url) => url.split("?")[0]);
}

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress:
    "Arora's Ground Floor, GRD Nagar, Laxmi Nagar, Behind Apollo Pharmacy",
  addressLocality: "New Delhi",
  addressRegion: "Delhi",
  postalCode: "110092",
  addressCountry: "IN",
};

const geoCoordinates = {
  "@type": "GeoCoordinates",
  latitude: 28.6366,
  longitude: 77.2777,
};

const openingHours = [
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
];

const logoNode = {
  "@type": "ImageObject",
  "@id": SCHEMA_IDS.logo,
  url: absoluteUrl(LOGO_PATH),
  contentUrl: absoluteUrl(LOGO_PATH),
  width: 256,
  height: 256,
  caption: SITE_NAME,
};

const organizationNode = {
  "@type": "Organization",
  "@id": SCHEMA_IDS.organization,
  name: SITE_NAME,
  url: SITE_URL,
  logo: { "@id": SCHEMA_IDS.logo },
  image: { "@id": SCHEMA_IDS.logo },
  description: siteConfig.description,
  email: siteConfig.email,
  telephone: siteConfig.phone,
  foundingDate: String(siteConfig.established),
  address: postalAddress,
  sameAs: socialProfiles(),
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: siteConfig.phone,
      email: siteConfig.email,
      contactType: "customer service",
      areaServed: "IN",
    },
  ],
};

const localBusinessNode = {
  "@type": "LocalBusiness",
  "@id": SCHEMA_IDS.localBusiness,
  name: SITE_NAME,
  url: SITE_URL,
  image: [absoluteUrl("/images/banner.jpeg")],
  logo: { "@id": SCHEMA_IDS.logo },
  description: siteConfig.description,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  address: postalAddress,
  geo: geoCoordinates,
  openingHoursSpecification: openingHours,
  priceRange: "$$",
  parentOrganization: { "@id": SCHEMA_IDS.organization },
  sameAs: socialProfiles(),
};

const websiteNode = {
  "@type": "WebSite",
  "@id": SCHEMA_IDS.website,
  url: SITE_URL,
  name: SITE_NAME,
  description: siteConfig.description,
  inLanguage: "en-IN",
  publisher: { "@id": SCHEMA_IDS.organization },
};

export function globalJsonLd(): JsonLdGraph {
  return {
    "@context": "https://schema.org",
    "@graph": [logoNode, organizationNode, localBusinessNode, websiteNode],
  };
}

export type Crumb = {
  name: string;
  path: string;
};

export function breadcrumbSchema(items: Crumb[]): JsonLdNode {
  const lastPath = items[items.length - 1]?.path || "/";
  return {
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(lastPath)}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

type WebPageSchemaInput = {
  path: string;
  name: string;
  description: string;
  type?: "WebPage" | "CollectionPage";
  mainEntityId?: string;
  breadcrumbId?: string;
};

export function webPageSchema({
  path,
  name,
  description,
  type = "WebPage",
  mainEntityId,
  breadcrumbId,
}: WebPageSchemaInput): JsonLdNode {
  const url = absoluteUrl(path);
  const node: JsonLdNode = {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: "en-IN",
    isPartOf: { "@id": SCHEMA_IDS.website },
    about: { "@id": SCHEMA_IDS.organization },
    primaryImageOfPage: { "@id": SCHEMA_IDS.logo },
  };

  if (mainEntityId) node.mainEntity = { "@id": mainEntityId };
  if (breadcrumbId) node.breadcrumb = { "@id": breadcrumbId };

  return node;
}

type ServiceSchemaInput = {
  slug: string;
  name: string;
  description: string;
  serviceType: string;
};

export function serviceSchema({
  slug,
  name,
  description,
  serviceType,
}: ServiceSchemaInput): JsonLdNode {
  const url = absoluteUrl(`/services/${slug}`);
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    serviceType,
    description,
    url,
    provider: { "@id": SCHEMA_IDS.localBusiness },
    areaServed: [
      { "@type": "City", name: "New Delhi" },
      { "@type": "Country", name: "India" },
    ],
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: url,
      servicePhone: siteConfig.phone,
      serviceLocation: { "@id": SCHEMA_IDS.localBusiness },
    },
  };
}

export function itemListSchema(
  path: string,
  items: { name: string; url: string }[]
): JsonLdNode {
  const url = absoluteUrl(path);
  return {
    "@type": "ItemList",
    "@id": `${url}#services-list`,
    name: "Guruji Prints services",
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.url),
    })),
  };
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
