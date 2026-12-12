"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { serviceCategories } from "@/lib/service-data";
import { seoContent } from "@/lib/seo-content";
import Lightbox from "@/components/ui/Lightbox";
import ContactForm from "@/components/ui/ContactForm";
import { WHATSAPP_URL } from "@/lib/contact";
import type { ServiceCategory } from "@/types";

const GALLERY_PREVIEW_COUNT = 6;

export default function ServicePageClient({
  service,
}: {
  service: ServiceCategory;
}) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showAllImages, setShowAllImages] = useState(false);
  const visibleImages = showAllImages
    ? service.images
    : service.images.slice(0, GALLERY_PREVIEW_COUNT);

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % service.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex(
      (prev) => (prev - 1 + service.images.length) % service.images.length
    );
  };

  const otherServices = serviceCategories.filter(
    (cat) => cat.id !== service.id
  );

  const seo = seoContent[service.slug];

  return (
    <>
      <div className="bg-white">
        {/* Hero Section */}
        <section className="bg-[#3d4f6b] text-white py-20">
          <div className="container-custom">
            <div className="mb-4">
              <Link
                href="/services"
                className="inline-flex items-center text-gray-300 hover:text-white transition-colors"
              >
                <svg
                  className="w-5 h-5 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                Back to Services
              </Link>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              {service.title}
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl">
              {service.description}
            </p>
            {seo?.priceNote && (
              <p className="inline-block mt-6 px-4 py-3 text-lg bg-white/10 border border-white/20 rounded-lg">
                {seo.priceNote}
              </p>
            )}
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <a
                href="#quote"
                className="btn-primary text-lg px-8 py-4 text-center"
              >
                Get a Free Estimate
              </a>
              <a
                href="tel:+14157553313"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-semibold rounded-lg border-2 border-white/40 hover:border-white transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                (415) 755-3313
              </a>
            </div>
          </div>
        </section>

        {/* LiquidView Videos — digital-windows only */}
        {service.slug === "digital-windows" && (
          <section className="bg-[#1e2d45] py-14">
            <div className="container-custom">
              {/* Hero video */}
              <div className="mb-4">
                <video autoPlay muted loop playsInline preload="metadata" className="w-full rounded-xl shadow-2xl aspect-video object-cover">
                  <source src="/videos/liquidview-usecases.mp4" type="video/mp4" />
                </video>
                <p className="text-gray-400 text-sm mt-2 text-center">Use Cases — Homes, Offices & Beyond</p>
              </div>

              {/* Remaining 3 videos */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                <div>
                  <video controls muted playsInline preload="metadata" className="w-full rounded-xl shadow-lg aspect-video object-cover">
                    <source src="/videos/liquidview-sharktank.mp4" type="video/mp4" />
                  </video>
                  <p className="text-gray-400 text-sm mt-2 text-center">As Seen on Shark Tank — Season 17</p>
                </div>
                <div>
                  <video controls muted playsInline preload="metadata" className="w-full rounded-xl shadow-lg aspect-video object-cover">
                    <source src="/videos/liquidview-todayshow.mp4" type="video/mp4" />
                  </video>
                  <p className="text-gray-400 text-sm mt-2 text-center">Featured on Today Show — CES 2025 Top Innovation</p>
                </div>
                <div>
                  <video controls muted playsInline preload="metadata" className="w-full rounded-xl shadow-lg aspect-video object-cover">
                    <source src="/videos/liquidview-stanford.mp4" type="video/mp4" />
                  </video>
                  <p className="text-gray-400 text-sm mt-2 text-center">Stanford University Clinical Research</p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Service Details & Gallery */}
        <section className="bg-gray-50 py-12">
          <div className="container-custom">
            <h2 className="text-3xl font-bold mb-4 text-center">
              Project Gallery
            </h2>
            <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
              Browse our completed installations. Click any image to view in
              full size.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleImages.map((image, index) => (
                <button
                  key={image.id}
                  onClick={() => openLightbox(index)}
                  className="group relative aspect-[4/3] overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  <Image
                    src={image.url}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                    <svg
                      className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7"
                      />
                    </svg>
                  </div>
                </button>
              ))}
            </div>
            {!showAllImages && service.images.length > GALLERY_PREVIEW_COUNT && (
              <div className="text-center mt-8">
                <button
                  type="button"
                  onClick={() => setShowAllImages(true)}
                  className="btn-primary"
                >
                  Show all {service.images.length} photos
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Quote Form */}
        <section
          id="quote"
          className="section-padding bg-[#1e2d45] text-white scroll-mt-20"
        >
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Get a Free Estimate
                </h2>
                <p className="text-xl text-gray-300 mb-6">
                  Tell us what you need and we&apos;ll get back to you within
                  24 hours. Estimates are free and come with no obligation.
                </p>
                <p className="text-lg text-gray-300">
                  Prefer to talk? Call{" "}
                  <a
                    href="tel:+14157553313"
                    className="font-bold text-white hover:underline"
                  >
                    (415) 755-3313
                  </a>{" "}
                  or{" "}
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-white hover:underline"
                  >
                    message us on WhatsApp
                  </a>
                  .
                </p>
              </div>
              <div className="bg-gray-50 text-gray-900 p-8 rounded-xl shadow-lg">
                <ContactForm service={service.title} />
              </div>
            </div>
          </div>
        </section>

        {/* SEO Content */}
        {seo && (
          <section className="section-padding bg-white">
            <div className="container-custom max-w-4xl">
              {/* About */}
              <h2 className="text-3xl md:text-4xl font-bold mb-8">
                {seo.aboutTitle}
              </h2>
              {seo.aboutParagraphs.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-gray-700 leading-relaxed mb-6 text-lg [&_a]:text-accent [&_a]:font-semibold [&_a:hover]:underline"
                  dangerouslySetInnerHTML={{ __html: paragraph }}
                />
              ))}

              {/* What's Included */}
              <h2 className="text-3xl md:text-4xl font-bold mt-16 mb-8">
                {seo.featuresTitle}
              </h2>
              <ul className="space-y-4 mb-16">
                {seo.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <svg
                      className="w-6 h-6 text-primary flex-shrink-0 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-gray-700 text-lg">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* FAQ */}
              <h2 className="text-3xl md:text-4xl font-bold mb-8">
                {seo.faqTitle}
              </h2>
              <div className="space-y-4">
                {seo.faqs.map((faq, i) => (
                  <details
                    key={i}
                    className="group border border-gray-200 rounded-lg"
                  >
                    <summary className="flex items-center justify-between cursor-pointer px-6 py-4 font-semibold text-lg text-gray-900 hover:text-primary transition-colors">
                      {faq.question}
                      <svg
                        className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </summary>
                    <p className="px-6 pb-4 text-gray-700 leading-relaxed">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Other Services */}
        <section className="section-padding bg-gray-50">
          <div className="container-custom">
            <h2 className="text-3xl font-bold mb-8 text-center">
              Explore More Services
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {otherServices.slice(0, 4).map((cat) => (
                <Link key={cat.id} href={`/services/${cat.slug}`} className="group">
                  <div className="relative aspect-[4/3] rounded-lg mb-3 group-hover:shadow-lg transition-all overflow-hidden">
                    <Image
                      src={cat.coverImage}
                      alt={cat.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                  <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                    {cat.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding">
          <div className="container-custom text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl mb-8 text-gray-700">
              Contact us for a free consultation
            </p>
            <Link href="/contact" className="btn-primary text-lg px-10 py-4">
              Get In Touch
            </Link>
          </div>
        </section>
      </div>

      {lightboxOpen && (
        <Lightbox
          images={service.images}
          currentIndex={currentImageIndex}
          onClose={closeLightbox}
          onNext={nextImage}
          onPrev={prevImage}
        />
      )}
    </>
  );
}
