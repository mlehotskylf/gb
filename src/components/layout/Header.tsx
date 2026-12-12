"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const navigation = [
  { name: "Home", href: "/" },
  {
    name: "Services",
    href: "/services",
    submenu: [
      { name: "Panic & Safe Rooms", href: "/services/panic-safe-rooms" },
      { name: "Vaults & Vault Doors", href: "/services/vault-rooms" },
      { name: "Bunkers & Bomb Shelters", href: "/services/bunkers" },
      { name: "Bulletproof Glass Doors & Windows", href: "/services/bulletproof-glass" },
      { name: "Any Type of Safes", href: "/services/safes" },
      { name: "Bank Liquidation", href: "/services/bank-liquidation" },
      { name: "Safe Deposit Boxes", href: "/services/safe-deposit-boxes" },
      { name: "Liquid Digital Windows", href: "/services/digital-windows" },
    ],
  },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <Image
              src="/images/logos/logo-main.png"
              alt="Global Bunkers - Security Solutions Since 1988"
              width={200}
              height={64}
              priority
              className="h-16 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:gap-6">
            {navigation.map((item) => (
              <div key={item.name} className="relative group">
                {item.submenu ? (
                  <>
                    <Link
                      href={item.href}
                      className={`font-bold text-base transition-all px-4 py-2 rounded-lg border-2 ${
                        pathname.startsWith("/services")
                          ? "bg-accent text-white border-accent shadow-md"
                          : "text-gray-700 border-transparent hover:border-accent/30 hover:bg-accent/5 hover:text-accent"
                      }`}
                    >
                      {item.name}
                      <svg
                        className="inline-block ml-1 w-4 h-4"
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
                    </Link>
                    <div className="absolute left-0 mt-2 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 bg-white shadow-lg rounded-lg py-2">
                      {item.submenu.map((subitem) => (
                        <Link
                          key={subitem.name}
                          href={subitem.href}
                          className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-primary transition-colors"
                        >
                          {subitem.name}
                        </Link>
                      ))}
                    </div>
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className={`font-bold text-base transition-all px-4 py-2 rounded-lg border-2 ${
                      pathname === item.href
                        ? "bg-accent text-white border-accent shadow-md"
                        : "text-gray-700 border-transparent hover:border-accent/30 hover:bg-accent/5 hover:text-accent"
                    }`}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Contact Info */}
          <div className="hidden lg:block">
            <a
              href="tel:+14157553313"
              className="text-lg font-bold text-primary hover:text-accent transition-colors"
            >
              (415) 755-3313
            </a>
            <p className="text-xs text-gray-600">24/7 Emergency</p>
          </div>

          {/* Mobile Call Button */}
          <a
            href="tel:+14157553313"
            className="lg:hidden ml-auto p-2 text-accent"
            aria-label="Call (415) 755-3313"
          >
            <svg
              className="h-6 w-6"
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
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="lg:hidden p-2 text-gray-700"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="sr-only">Toggle menu</span>
            {mobileMenuOpen ? (
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden pb-4">
            {navigation.map((item) => (
              <div key={item.name}>
                {item.submenu ? (
                  <>
                    <button
                      onClick={() => setServicesOpen(!servicesOpen)}
                      className={`block w-full text-left py-3 px-3 font-bold rounded-lg ${
                        pathname.startsWith("/services")
                          ? "bg-accent text-white"
                          : "text-gray-700 hover:bg-accent/10 hover:text-accent"
                      }`}
                    >
                      {item.name}
                      <svg
                        className={`inline-block ml-1 w-4 h-4 transition-transform ${
                          servicesOpen ? "rotate-180" : ""
                        }`}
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
                    </button>
                    {servicesOpen && (
                      <div className="pl-4 mt-2">
                        {item.submenu.map((subitem) => (
                          <Link
                            key={subitem.name}
                            href={subitem.href}
                            className={`block py-2 px-3 rounded-lg font-semibold mb-1 ${
                              pathname === subitem.href
                                ? "bg-primary/10 text-primary"
                                : "text-gray-600 hover:bg-gray-100 hover:text-primary"
                            }`}
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {subitem.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className={`block py-3 px-3 font-bold rounded-lg ${
                      pathname === item.href
                        ? "bg-accent text-white"
                        : "text-gray-700 hover:bg-accent/10 hover:text-accent"
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
            <div className="mt-4 pt-4 border-t border-gray-200">
              <a
                href="tel:+14157553313"
                className="block text-lg font-bold text-primary"
              >
                (415) 755-3313
              </a>
              <p className="text-sm text-gray-600">24/7 Emergency</p>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
