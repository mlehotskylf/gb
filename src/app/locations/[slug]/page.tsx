import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { locations, locationSlugs } from "@/lib/locations";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.globalbunkers.us";

export function generateStaticParams() {
  return locationSlugs.map((slug) => ({ slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const loc = locations[params.slug];
  if (!loc) return {};

  const canonical = `${BASE_URL}/locations/${loc.slug}`;
  return {
    title: loc.metaTitle,
    description: loc.metaDescription,
    keywords: loc.keywords,
    alternates: { canonical },
    openGraph: {
      title: loc.metaTitle,
      description: loc.metaDescription,
      url: canonical,
    },
  };
}

export default function LocationPage({ params }: { params: { slug: string } }) {
  const loc = locations[params.slug];
  if (!loc) notFound();

  const canonical = `${BASE_URL}/locations/${loc.slug}`;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Locations", item: `${BASE_URL}/locations` },
      { "@type": "ListItem", position: 3, name: loc.city, item: canonical },
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Security Installations in ${loc.city}`,
    description: loc.metaDescription,
    url: canonical,
    provider: {
      "@type": "LocalBusiness",
      name: "Global Bunkers US",
      url: BASE_URL,
      telephone: "+14159908051",
    },
    areaServed: [
      { "@type": "City", name: loc.city },
      ...(loc.county ? [{ "@type": "AdministrativeArea", name: loc.county }] : []),
      { "@type": "AdministrativeArea", name: loc.region },
      { "@type": "State", name: "California" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `Security Services in ${loc.city}`,
      itemListElement: loc.servicesFocus.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.name,
          url: `${BASE_URL}/services/${s.slug}`,
        },
      })),
    },
  };

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      {/* Hero */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-20">
        <div className="container-custom">
          <div className="mb-4">
            <Link
              href="/locations"
              className="inline-flex items-center text-gray-300 hover:text-white transition-colors"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              All Locations
            </Link>
          </div>
          <p className="text-accent font-semibold tracking-widest uppercase text-sm mb-3">
            {loc.region}
            {loc.county ? ` · ${loc.county}` : ""}
          </p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">{loc.heroTagline}</h1>
          <p className="text-xl md:text-2xl max-w-3xl text-gray-200">{loc.heroSubhead}</p>
        </div>
      </section>

      {/* Intro */}
      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          {loc.introParagraphs.map((p, i) => (
            <p key={i} className="text-lg text-gray-700 leading-relaxed mb-6">
              {p}
            </p>
          ))}
        </div>
      </section>

      {/* Why this area */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">{loc.whyThisAreaTitle}</h2>
          <ul className="space-y-4">
            {loc.whyThisArea.map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <svg className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-gray-700 text-lg">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Services in this area */}
      <section className="section-padding">
        <div className="container-custom max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Services Available in {loc.city}</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-10 max-w-3xl">{loc.servicesIntro}</p>
          <div className="grid md:grid-cols-2 gap-6">
            {loc.servicesFocus.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group block bg-white border border-gray-200 hover:border-primary hover:shadow-lg rounded-xl p-6 transition-all"
              >
                <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-primary transition-colors">
                  {s.name}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">{s.angle}</p>
                <span className="text-accent font-semibold text-sm inline-flex items-center gap-1">
                  Learn more
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Considerations */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-10">{loc.considerationsTitle}</h2>
          <div className="space-y-8">
            {loc.considerations.map((c) => (
              <div key={c.title}>
                <h3 className="text-xl font-bold mb-2 text-gray-900">{c.title}</h3>
                <p className="text-gray-700 leading-relaxed text-lg">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="section-padding bg-gradient-to-br from-[#0a0a0f] via-secondary to-[#0a0a0f] text-white">
        <div className="container-custom max-w-3xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Considering a project in {loc.city}?
          </h2>
          <p className="text-xl mb-8 text-gray-300">{loc.closing}</p>
          <Link href="/contact" className="btn-secondary text-lg px-10 py-4 inline-flex items-center gap-2">
            Request a Free Consultation
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
}
