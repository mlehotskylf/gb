import type { Metadata } from "next";
import { Raleway } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileContactBar from "@/components/layout/MobileContactBar";
import ContactClickTracker from "@/components/layout/ContactClickTracker";
import { serviceMetaMap } from "@/lib/service-metadata";
import { allServiceAreas } from "@/lib/service-areas";

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
  variable: "--font-raleway",
  display: "swap",
});

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.globalbunkers.us";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  authors: [{ name: "Global Bunkers US" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Global Bunkers US",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Global Bunkers US — Custom Bunkers, Panic Rooms & Security Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/og-image.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "Global Bunkers US",
  url: BASE_URL,
  telephone: "+14157553313",
  email: "contact@globalbunkers.us",
  foundingDate: "1988",
  priceRange: "$$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1592 Union St. Ste 216",
    addressLocality: "San Francisco",
    addressRegion: "CA",
    postalCode: "94123",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 37.7985,
    longitude: -122.4265,
  },
  openingHoursSpecification: [
    "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday",
  ].map((day) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: day,
    opens: "00:00",
    closes: "23:59",
  })),
  areaServed: allServiceAreas.map((a) => ({
    "@type": a.type,
    name: a.name,
  })),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Security Solutions",
    itemListElement: Object.entries(serviceMetaMap).map(([, meta]) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: meta.title.split("|")[0].trim(),
        url: meta.canonical,
        description: meta.description,
      },
    })),
  },
  // TODO: Uncomment and replace with real URLs when Facebook/YouTube pages are live
  // sameAs: [
  //   "https://www.facebook.com/REPLACE_WITH_REAL_PAGE",
  //   "https://www.youtube.com/@REPLACE_WITH_REAL_CHANNEL",
  //   "https://g.co/kgs/REPLACE_WITH_GOOGLE_BUSINESS_ID",
  // ],
};

const videoLd = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: "Global Bunkers US - Bunker Interior Walkthrough",
  description:
    "Interior walkthrough of a custom underground bunker built by Global Bunkers US in the San Francisco Bay Area.",
  thumbnailUrl: `${BASE_URL}/images/hero/hero-1.jpg`,
  contentUrl: `${BASE_URL}/videos/globalbunkers.mp4`,
  uploadDate: "2024-09-11",
  publisher: {
    "@type": "Organization",
    name: "Global Bunkers US",
    url: BASE_URL,
  },
};

const rawGaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "";
const gaMeasurementId = /^G-[A-Z0-9]+$/.test(rawGaId) ? rawGaId : undefined;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={raleway.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(videoLd) }}
        />
      </head>
      <body className="font-sans pb-14 lg:pb-0">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <MobileContactBar />
        <ContactClickTracker />
        {gaMeasurementId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaMeasurementId}');
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
