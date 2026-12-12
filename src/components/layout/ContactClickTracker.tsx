"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

// Reports clicks on any phone, WhatsApp or email link to Google Analytics.
export default function ContactClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!(e.target instanceof Element)) return;
      const href = e.target.closest("a")?.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) trackEvent("click_to_call");
      else if (href.startsWith("https://wa.me/")) trackEvent("click_to_whatsapp");
      else if (href.startsWith("mailto:")) trackEvent("click_to_email");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
