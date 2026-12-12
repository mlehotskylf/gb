"use client";

import { useState, FormEvent } from "react";
import { trackEvent } from "@/lib/analytics";

// With a `service`, this is the short quote form used on service pages: it asks
// for a phone number and city instead of an email and a service choice.
export default function ContactForm({ service }: { service?: string }) {
  const isQuote = service !== undefined;
  const emptyForm = {
    name: "",
    email: "",
    phone: "",
    city: "",
    service: service ?? "",
    message: "",
  };
  const [formData, setFormData] = useState(emptyForm);
  const [status, setStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: null, message: "" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        trackEvent("generate_lead", { service: formData.service });
        setStatus({
          type: "success",
          message: "Thank you! We'll be in touch within 24 hours.",
        });
        setFormData(emptyForm);
      } else {
        setStatus({
          type: "error",
          message:
            "Something went wrong. Please call us directly at (415) 755-3313.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        message:
          "Something went wrong. Please call us directly at (415) 755-3313.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Name */}
      <div>
        <label htmlFor="name" className="block text-sm font-semibold mb-2">
          Name *
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
          placeholder="Your name"
        />
      </div>

      {/* Email */}
      {!isQuote && (
        <div>
          <label htmlFor="email" className="block text-sm font-semibold mb-2">
            Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            placeholder="your.email@example.com"
          />
        </div>
      )}

      {/* Phone */}
      <div>
        <label htmlFor="phone" className="block text-sm font-semibold mb-2">
          Phone{isQuote && " *"}
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          required={isQuote}
          autoComplete="tel"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
          placeholder="(555) 555-5555"
        />
      </div>

      {/* City */}
      {isQuote && (
        <div>
          <label htmlFor="city" className="block text-sm font-semibold mb-2">
            City
          </label>
          <input
            type="text"
            id="city"
            name="city"
            value={formData.city}
            onChange={handleChange}
            autoComplete="address-level2"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            placeholder="Where is the property?"
          />
        </div>
      )}

      {/* Service */}
      {!isQuote && (
        <div>
          <label htmlFor="service" className="block text-sm font-semibold mb-2">
            Service *
          </label>
          <select
            id="service"
            name="service"
            value={formData.service}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
          >
            <option value="">Select a service</option>
            <option value="Panic & Safe Rooms">Panic & Safe Rooms</option>
            <option value="Vaults & Vault Doors">Vaults & Vault Doors</option>
            <option value="Bunkers & Bomb Shelters">Bunkers & Bomb Shelters</option>
            <option value="Bulletproof Glass">Bulletproof Glass</option>
            <option value="Any Type of Safes">Any Type of Safes</option>
            <option value="Bank Liquidation">Bank Liquidation</option>
            <option value="Safe Deposit Boxes">Safe Deposit Boxes</option>
            <option value="Liquid Digital Windows">Liquid Digital Windows</option>
            <option value="General Consultation">General Consultation</option>
            <option value="Emergency Service">Emergency Service</option>
            <option value="Other">Other</option>
          </select>
        </div>
      )}

      {/* Message */}
      <div>
        <label htmlFor="message" className="block text-sm font-semibold mb-2">
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={isQuote ? 4 : 6}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
          placeholder="Tell us about your project or security needs..."
        />
      </div>

      {/* Status Message */}
      {status.type && (
        <div
          className={`p-4 rounded-lg ${
            status.type === "success"
              ? "bg-green-50 text-green-800 border border-green-200"
              : "bg-red-50 text-red-800 border border-red-200"
          }`}
        >
          {status.message}
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isSubmitting ? (
          <>
            <svg
              className="animate-spin h-4 w-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
            Sending...
          </>
        ) : isQuote ? (
          "Get My Free Estimate"
        ) : (
          "Send Message"
        )}
      </button>

      <p className="text-sm text-gray-600 text-center">
        * Required fields. We typically respond within 24 hours.
      </p>
    </form>
  );
}
