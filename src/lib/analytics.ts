declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

// Sends a Google Analytics event; does nothing when GA is not loaded.
export function trackEvent(name: string, params?: Record<string, string>) {
  window.gtag?.("event", name, params);
}
