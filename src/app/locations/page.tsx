import type { Metadata } from "next";
import Link from "next/link";
import { locations } from "@/lib/locations";
import { serviceAreaGroups } from "@/lib/service-areas";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.globalbunkers.us";

export const metadata: Metadata = {
  title: "Locations We Serve | Bay Area & California | Global Bunkers US",
  description:
    "Custom panic rooms, vault rooms, bunkers, and bulletproof installations across the Bay Area and statewide California — Palo Alto, Atherton, Hillsborough, Marin County, Pacific Heights, and more.",
  keywords: [
    "Bay Area security installation",
    "California panic room",
    "Peninsula bunker contractor",
    "Marin County vault room",
    "San Francisco security",
  ],
  alternates: {
    canonical: `${BASE_URL}/locations`,
  },
  openGraph: {
    title: "Locations We Serve | Bay Area & California | Global Bunkers US",
    description:
      "Custom panic rooms, vault rooms, bunkers, and bulletproof installations across the Bay Area and statewide California.",
    url: `${BASE_URL}/locations`,
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
    { "@type": "ListItem", position: 2, name: "Locations", item: `${BASE_URL}/locations` },
  ],
};

// Featured order — tuned for highest-intent / highest-value markets first.
const FEATURED_ORDER = [
  "atherton",
  "hillsborough",
  "woodside",
  "palo-alto",
  "san-jose",
  "los-altos-hills",
  "sf-pacific-heights",
  "marin-county",
  "napa-valley",
];

export default function LocationsPage() {
  const sortedLocations = FEATURED_ORDER.map((slug) => locations[slug]).filter(Boolean);

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero */}
      <section className="bg-[#1e2d45] text-white py-20">
        <div className="container-custom">
          <p className="text-accent font-semibold tracking-widest uppercase text-sm mb-3">
            Where We Work
          </p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Locations We Serve</h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            Based in the San Francisco Bay Area and traveling statewide across California for
            projects that require it. Below are the areas where we&apos;ve done the most work —
            each page goes into detail on local considerations, common project types, and what to
            expect.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-14 border-b border-gray-100">
        <div className="container-custom max-w-4xl">
          <p className="text-lg text-gray-600 leading-relaxed mb-4">
            Most of our work is in and around the San Francisco Bay Area — San Francisco, the
            Peninsula (Palo Alto, Atherton, Hillsborough, Woodside, Los Altos Hills), Silicon
            Valley, Marin County, the East Bay, and the North Bay — along with nearby regions like
            the Sacramento area, Napa Valley, Sonoma, Monterey, and Carmel. When the project calls
            for it, we also travel farther across California — Lake Tahoe and the Sierra Nevada,
            down the Central Coast to San Luis Obispo, and up to Redding and Northern California.
            Out-of-area projects involve additional logistics planning, but the design and
            engineering process is the same as any local project.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed">
            Don&apos;t see your city listed? Get in touch — we routinely take on projects beyond
            the locations highlighted here.
          </p>
        </div>
      </section>

      {/* Locations grid — featured deep-dive pages */}
      <section className="section-padding">
        <div className="container-custom max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Featured Service Areas</h2>
          <p className="text-lg text-gray-600 mb-10 max-w-3xl">
            Detailed pages for the areas where we&apos;ve done the most work. Each page covers
            local considerations, common project types, and what to expect.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {sortedLocations.map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="group block bg-white border border-gray-200 hover:border-primary hover:shadow-lg rounded-xl p-6 transition-all"
              >
                <p className="text-accent font-semibold text-xs tracking-widest uppercase mb-2">
                  {loc.region}
                  {loc.county ? ` · ${loc.county}` : ""}
                </p>
                <h3 className="text-2xl font-bold mb-3 text-gray-900 group-hover:text-primary transition-colors">
                  {loc.city}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">{loc.metaDescription}</p>
                <span className="text-accent font-semibold text-sm inline-flex items-center gap-1">
                  Explore {loc.city}
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* We also serve — broader coverage */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">We Also Serve</h2>
          <p className="text-lg text-gray-600 mb-10 max-w-3xl">
            Beyond the featured locations above, we routinely take on projects across California —
            from Northern California to the Central Coast, from the Sierra Nevada to the Bay.
            Recent projects include work across the Peninsula, Marin County, San Francisco, and Napa Valley.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {serviceAreaGroups.map((group) => (
              <div key={group.label}>
                <h3 className="text-lg font-bold mb-3 text-gray-900">{group.label}</h3>
                <ul className="space-y-1.5">
                  {group.areas.map((area) => (
                    <li key={area.name} className="text-gray-600 leading-relaxed">
                      {area.name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="text-base text-gray-500 mt-10 max-w-3xl">
            Don&apos;t see your area listed? We take projects anywhere in California — and select
            projects beyond. Get in touch to discuss your location.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-br from-[#0a0a0f] via-secondary to-[#0a0a0f] text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Have a project somewhere else?</h2>
          <p className="text-xl mb-8 text-gray-300 max-w-2xl mx-auto">
            We take on projects anywhere in California. Contact us to discuss your location and
            timing.
          </p>
          <Link href="/contact" className="btn-secondary text-lg px-10 py-4">
            Request a Free Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
