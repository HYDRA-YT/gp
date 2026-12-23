import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import ServiceLanding from "@/components/ServiceLanding";
import { getServicePage, servicePages } from "@/data/servicePages";
import {
  absoluteUrl,
  breadcrumbSchema,
  buildMetadata,
  serviceSchema,
  webPageSchema,
} from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map((page) => ({ slug: page.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const page = getServicePage(params.slug);
  if (!page) return {};

  return buildMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: `/services/${page.slug}`,
  });
}

export default function ServicePageRoute({
  params,
}: {
  params: { slug: string };
}) {
  const page = getServicePage(params.slug);
  if (!page) notFound();

  const path = `/services/${page.slug}`;
  const url = absoluteUrl(path);
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: page.title, path },
  ];
  const breadcrumbId = `${url}#breadcrumb`;

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      webPageSchema({
        path,
        name: page.h1,
        description: page.metaDescription,
        mainEntityId: `${url}#service`,
        breadcrumbId,
      }),
      breadcrumbSchema(breadcrumbs),
      serviceSchema({
        slug: page.slug,
        name: page.title,
        description: page.metaDescription,
        serviceType: page.serviceType,
      }),
    ],
  };

  return (
    <>
      <JsonLd data={graph} />
      <ServiceLanding page={page} />
    </>
  );
}
