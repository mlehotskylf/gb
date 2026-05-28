import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServiceBySlug } from "@/lib/service-data";
import { serviceMetaMap } from "@/lib/service-metadata";
import { seoContent } from "@/lib/seo-content";
import ServicePageClient from "./ServicePageClient";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.globalbunkers.us";

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const meta = serviceMetaMap[params.slug];
  if (!meta) return {};

  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    alternates: {
      canonical: meta.canonical,
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: meta.canonical,
    },
  };
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = getServiceBySlug(params.slug);

  if (!service) {
    notFound();
  }

  const meta = serviceMetaMap[params.slug];
  const seo = seoContent[params.slug];

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: meta.title.split("|")[0].trim(),
    description: meta.description,
    url: meta.canonical,
    image: `${BASE_URL}${service.coverImage}`,
    provider: {
      "@type": "HomeAndConstructionBusiness",
      name: "Global Bunkers US",
      url: BASE_URL,
      telephone: "+14159908051",
    },
    areaServed: [
      { "@type": "State", name: "California" },
      { "@type": "AdministrativeArea", name: "Bay Area" },
    ],
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: BASE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: `${BASE_URL}/services`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: meta.title.split("|")[0].trim(),
        item: meta.canonical,
      },
    ],
  };

  const faqSchema = seo
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: seo.faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.answer,
          },
        })),
      }
    : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <ServicePageClient service={service} />
    </>
  );
}
