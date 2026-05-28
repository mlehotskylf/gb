"use client";

import Link from "next/link";

const serviceLinks = [
  { label: "Panic & Safe Rooms", href: "/services/panic-safe-rooms" },
  { label: "Vault Rooms", href: "/services/vault-rooms" },
  { label: "Bunkers & Bomb Shelters", href: "/services/bunkers" },
  { label: "Bulletproof Glass", href: "/services/bulletproof-glass" },
  { label: "Any Type of Safes", href: "/services/safes" },
  { label: "Bank Liquidation", href: "/services/bank-liquidation" },
  { label: "Safe Deposit Boxes", href: "/services/safe-deposit-boxes" },
  { label: "Liquid Digital Windows", href: "/services/digital-windows" },
];

export default function VideoHero() {
  return (
    <section className="bg-gray-900">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-5 min-h-[320px] md:min-h-[340px]">

          {/* Left — service CTA buttons */}
          <div className="md:col-span-1 flex flex-col justify-center gap-3 py-8 md:py-10 md:pr-8">
            <p className="text-white/50 text-xs font-semibold uppercase tracking-widest mb-1">
              Our Services
            </p>
            {serviceLinks.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="w-full text-left font-semibold text-gray-900 px-5 py-3 rounded-lg transition-all duration-200 flex items-center justify-between group border border-white/30 hover:border-white/60 hover:brightness-110"
                style={{
                  backgroundImage: "url('/images/brushed-steel.png')",
                  backgroundSize: "100% 100%",
                  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.6), inset 0 -1px 0 rgba(0,0,0,0.3), 0 3px 8px rgba(0,0,0,0.5)",
                  textShadow: "0 1px 0 rgba(255,255,255,0.5)",
                  color: "#111",
                  border: "1px solid #606468",
                }}
              >
                {s.label}
                <svg className="w-4 h-4 opacity-40 group-hover:opacity-70 transition-opacity flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            ))}
          </div>

          {/* Middle — headline & text */}
          <div className="md:col-span-2 flex flex-col justify-center py-8 md:py-10 md:px-8 border-t border-white/10 md:border-t-0 md:border-l md:border-r md:border-white/10">
            <p className="text-accent font-semibold tracking-widest uppercase text-sm mb-4">
              Since 1988
            </p>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-5 leading-tight">
              Bunkers, Panic Rooms &amp; Bulletproof Security
            </h1>
            <p className="text-lg text-gray-300 mb-8">
              Custom design, fabrication, and installation across California.
              When safety isn&apos;t optional.
            </p>
            <Link
              href="/contact"
              className="inline-block self-start bg-accent hover:bg-accent-light text-white font-bold px-8 py-4 rounded-lg transition-all duration-200 transform hover:scale-105"
            >
              Free Consultation
            </Link>
          </div>

          {/* Right — video */}
          <div className="md:col-span-2 relative min-h-[280px] md:min-h-0 overflow-hidden border-t border-white/10 md:border-t-0">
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
