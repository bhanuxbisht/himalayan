"use client";

/**
 * ContactForm — Booking enquiry form
 * "use client" for form submission handling.
 */

import React, { useState } from "react";
import { Button } from "@/components/ui/Button";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    interest: "Char Dham Yatra",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form handling
    setSubmitted(true);
  };

  const whatsappQueryUrl = `https://wa.me/91XXXXXXXXXX?text=${encodeURIComponent(
    `Hi Live Local Himalaya team, my name is ${formData.name || "Traveller"}. I'm interested in ${formData.interest}. ${formData.message}`
  )}`;

  return (
    <div className="p-8 rounded-[var(--radius-card)] bg-[var(--color-brand-earth-50)] border border-[var(--color-brand-earth-200)] shadow-[var(--shadow-card)]">
      <h2
        className="text-2xl font-bold mb-2 text-[var(--color-brand-earth-900)]"
        style={{ fontFamily: "var(--font-heading)" }}
      >
        Send an Enquiry
      </h2>
      <p className="text-sm text-[var(--color-brand-earth-600)] mb-6">
        Fill in your travel preferences and our Uttarakhand team will respond with clear itineraries and pricing.
      </p>

      {submitted ? (
        <div className="p-6 rounded-xl bg-[var(--color-brand-green-50)] border border-[var(--color-brand-green-200)] text-center">
          <span className="text-4xl mb-3 block">✅</span>
          <h3
            className="text-xl font-bold text-[var(--color-brand-green-900)] mb-2"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Enquiry Received!
          </h3>
          <p className="text-sm text-[var(--color-brand-green-700)] mb-4">
            Thank you, {formData.name || "traveller"}. We will reach out to you via WhatsApp or Email shortly.
          </p>
          <div className="pt-3 border-t border-[var(--color-brand-green-200)]">
            <p className="text-xs text-[var(--color-brand-earth-600)] mb-3">
              Need an instant answer? Chat with us directly on WhatsApp:
            </p>
            <Button variant="primary" size="sm" href={whatsappQueryUrl} external>
              Open in WhatsApp 💬
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-brand-earth-700)] mb-1">
              Your Full Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Rahul Sharma"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2.5 rounded-[var(--radius-button)] border border-[var(--color-brand-earth-300)] bg-white text-sm text-[var(--color-brand-earth-900)] focus:outline-none focus:border-[var(--color-brand-accent-500)]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-brand-earth-700)] mb-1">
                WhatsApp / Phone *
              </label>
              <input
                type="tel"
                required
                placeholder="+91 98765 43210"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-2.5 rounded-[var(--radius-button)] border border-[var(--color-brand-earth-300)] bg-white text-sm text-[var(--color-brand-earth-900)] focus:outline-none focus:border-[var(--color-brand-accent-500)]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-brand-earth-700)] mb-1">
                Email Address
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2.5 rounded-[var(--radius-button)] border border-[var(--color-brand-earth-300)] bg-white text-sm text-[var(--color-brand-earth-900)] focus:outline-none focus:border-[var(--color-brand-accent-500)]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-brand-earth-700)] mb-1">
              What are you interested in?
            </label>
            <select
              value={formData.interest}
              onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
              className="w-full px-4 py-2.5 rounded-[var(--radius-button)] border border-[var(--color-brand-earth-300)] bg-white text-sm text-[var(--color-brand-earth-900)] focus:outline-none focus:border-[var(--color-brand-accent-500)]"
            >
              <option value="Char Dham Yatra">Char Dham Yatra</option>
              <option value="Kedarnath Yatra">Kedarnath Yatra</option>
              <option value="Valley of Flowers / Chopta Trek">Valley of Flowers / Chopta Trek</option>
              <option value="Himalayan Village Homestay">Live Local Village Homestay</option>
              <option value="Remote Work Mountain Stay">Remote Work Stay (15–30 Days)</option>
              <option value="Custom Itinerary">Custom Uttarakhand Itinerary</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-brand-earth-700)] mb-1">
              Tell us about your trip (Dates, Group Size, Preferences)
            </label>
            <textarea
              rows={4}
              placeholder="e.g. Planning a family trip for 4 people in early October. Looking for comfortable homestays..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-4 py-2.5 rounded-[var(--radius-button)] border border-[var(--color-brand-earth-300)] bg-white text-sm text-[var(--color-brand-earth-900)] focus:outline-none focus:border-[var(--color-brand-accent-500)] resize-none"
            />
          </div>

          <Button variant="primary" size="lg" type="submit" className="w-full mt-2">
            Submit Travel Enquiry
          </Button>
        </form>
      )}
    </div>
  );
}
