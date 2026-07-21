/**
 * LIVE LOCAL HIMALAYA — UTILITY FUNCTIONS
 */

/**
 * Formats a price number as Indian Rupees (₹).
 * Returns "Price on Request" if price is null — per RULES.md 3.5.
 */
export function formatPrice(price: number | null): string {
  if (price === null) return "Price on Request";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

/**
 * Formats a duration in days.
 * Returns "Duration on Request" if null.
 */
export function formatDuration(days: number | null): string {
  if (days === null) return "Duration on Request";
  const nights = days - 1;
  return `${days}D / ${nights}N`;
}

/**
 * Generates the WhatsApp enquiry URL for a package or general enquiry.
 * Replace WHATSAPP_NUMBER with the real number in Phase 6.
 */
export function getWhatsAppUrl(packageName?: string): string {
  // TODO Phase 6: Replace with real WhatsApp Business number
  const WHATSAPP_NUMBER = "91XXXXXXXXXX"; // placeholder
  const message = packageName
    ? `Hi, I'm interested in the ${packageName} package. Can you share more details?`
    : "Hi, I'd like to know more about your Uttarakhand travel packages.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * Returns a slug-friendly string.
 */
export function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

/**
 * Type guard — checks if a package is in published status.
 */
export function isPublished<T extends { status: "content-pending" | "published" }>(
  item: T
): boolean {
  return item.status === "published";
}
