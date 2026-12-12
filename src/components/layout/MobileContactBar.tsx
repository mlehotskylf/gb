import Link from "next/link";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { WHATSAPP_URL } from "@/lib/contact";

export default function MobileContactBar() {
  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 grid grid-cols-3 h-14 text-white text-sm font-semibold shadow-[0_-2px_8px_rgba(0,0,0,0.15)]">
      <a
        href="tel:+14157553313"
        className="flex items-center justify-center gap-2 bg-accent"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
          />
        </svg>
        Call
      </a>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 bg-[#075E54]"
      >
        <WhatsAppIcon className="w-5 h-5" />
        WhatsApp
      </a>
      <Link
        href="/contact#contact-form"
        className="flex items-center justify-center bg-[#1e2d45]"
      >
        Free Estimate
      </Link>
    </div>
  );
}
