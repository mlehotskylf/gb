"use client";

import Link from "next/link";

const serviceLinks = [
  { label: "Panic & Safe Rooms", href: "/services/panic-safe-rooms" },
  { label: "Vault Doors and Room", href: "/services/vault-rooms" },
  { label: "Bunkers & Bomb Shelters", href: "/services/bunkers" },
  { label: "Bulletproof Glass", href: "/services/bulletproof-glass" },
  { label: "Any Type of Safes", href: "/services/safes" },
  { label: "Bank Liquidation", href: "/services/bank-liquidation" },
  { label: "Safe Deposit Boxes", href: "/services/safe-deposit-boxes" },
  { label: "Liquid Digital Windows", href: "/services/digital-windows" },
];

export default function VideoHero() {
  return (
    <section className="bg-[#3d4f6b]">
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-5 min-h-[320px] md:min-h-[340px]">

          {/* Left — service CTA buttons */}
          <div className="col-span-1 md:col-span-1 flex flex-col justify-center gap-2 py-6 pr-3 md:py-10 md:pr-8">
            <p className="text-white/50 text-xs font-semibold uppercase tracking-widest mb-1">
              Our Services
            </p>
            {serviceLinks.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="w-full text-left font-semibold text-white bg-white/10 hover:bg-accent border border-white/20 hover:border-accent px-3 py-2 md:px-5 md:py-3 rounded-lg transition-all duration-200 flex items-center justify-between group text-xs md:text-sm"
              >
                <span className="leading-tight">{s.label}</span>
                <svg className="w-3 h-3 md:w-4 md:h-4 opacity-50 group-hover:opacity-100 transition-opacity flex-shrink-0 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            ))}
          </div>

          {/* Middle — headline & text (desktop) / right column top (mobile) */}
          <div className="col-span-1 md:col-span-2 flex flex-col justify-start md:justify-center py-6 pl-3 md:py-10 md:px-8 md:border-l md:border-r md:border-white/10">
            <p className="text-accent font-semibold tracking-widest uppercase text-xs md:text-sm mb-2 md:mb-4">
              Since 1988
            </p>
            <h1 className="text-lg md:text-4xl lg:text-5xl font-bold text-white mb-3 md:mb-5 leading-tight">
              Bunkers, Panic Rooms, Bulletproof Security &amp; More
            </h1>
            <p className="text-xs md:text-lg text-gray-300 mb-3 md:mb-8">
              Custom design, fabrication, and installation across California.
              When safety isn&apos;t optional.
            </p>
            <Link
              href="/contact"
              className="inline-block self-start bg-accent hover:bg-accent-light text-white font-bold px-4 py-2 md:px-8 md:py-4 text-xs md:text-base rounded-lg transition-all duration-200 transform hover:scale-105"
            >
              Free Consultation
            </Link>

            {/* Video — shown only on mobile, below the slogan */}
            <div className="md:hidden relative mt-3 rounded-lg overflow-hidden" style={{aspectRatio: "16/9"}}>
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
            </div>
          </div>

          {/* Right — video (desktop only) */}
          <div className="hidden md:block md:col-span-2 relative overflow-hidden">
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
            <p className="absolute bottom-2 right-3 text-white/40 text-xs italic z-10">
              Bunker interior walkthrough
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
