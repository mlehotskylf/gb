"use client";

import Link from "next/link";
import Image from "next/image";

const serviceLinks = [
  { label: "Panic & Safe Rooms", href: "/services/panic-safe-rooms" },
  { label: "Vault Rooms", href: "/services/vault-rooms" },
  { label: "Bunkers & Bomb Shelters", href: "/services/bunkers" },
  { label: "Bulletproof Glass", href: "/services/bulletproof-glass" },
  { label: "Any Type of Safes", href: "/services/safes" },
  { label: "Bank Liquidation", href: "/services/bank-liquidation" },
];

export default function VideoHero() {
  return (
    <div>
      {/* Video hero */}
      <section className="relative h-[560px] md:h-[620px] overflow-hidden bg-gray-900">
        {/* LCP image — paints immediately while video loads. priority loads it eagerly. */}
        <Image
          src="/images/hero/hero-1.jpg"
          alt=""
          aria-hidden="true"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        {/* Video background — preload metadata only, poster matches LCP image */}
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/hero/hero-1.jpg"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/videos/globalbunkers.mp4" type="video/mp4" />
        </video>

        {/* Dark gradient overlay — extra dark at bottom for service strip legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />

        {/* Content */}
        <div className="absolute inset-0 flex items-center">
          <div className="container-custom">
            <div className="max-w-3xl text-white">
              <p className="text-accent font-semibold tracking-widest uppercase text-sm mb-3">
                Since 1988
              </p>
              <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
                Bunkers, Panic Rooms &amp; Bulletproof Security
              </h1>
              <p className="text-lg md:text-xl mb-8 text-gray-200 max-w-xl">
                Custom design, fabrication, and installation across California.
                When safety isn&apos;t optional.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-block bg-accent hover:bg-accent-light text-white font-bold px-8 py-4 rounded-lg transition-all duration-200 transform hover:scale-105"
                >
                  Free Consultation
                </Link>
                <Link
                  href="/services"
                  className="inline-block bg-white/15 hover:bg-white/25 border border-white/40 text-white font-bold px-8 py-4 rounded-lg transition-all duration-200 backdrop-blur-sm"
                >
                  Our Services
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Service quick-nav strip — desktop only, pinned to bottom of hero */}
        <div className="absolute bottom-0 left-0 right-0 z-10 hidden md:block">
          <div className="container-custom">
            <p className="text-white/40 text-xs italic text-right pb-1">Bunker interior walkthrough</p>
            <div className="flex flex-wrap gap-2 pb-5">
              {serviceLinks.map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  className="text-sm font-semibold text-white bg-white/10 hover:bg-accent border border-white/25 hover:border-accent px-4 py-2 rounded-full backdrop-blur-sm transition-all duration-200"
                >
                  {s.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service quick-nav strip — mobile only, below the video as a dark bar */}
      <div className="md:hidden bg-[#0a0a0f] px-4 py-4">
        <div className="flex flex-wrap gap-2 justify-center">
          {serviceLinks.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="text-sm font-semibold text-white bg-white/10 hover:bg-accent border border-white/25 hover:border-accent px-4 py-2 rounded-full transition-all duration-200"
            >
              {s.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
