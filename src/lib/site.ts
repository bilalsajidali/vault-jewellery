/**
 * Single source of truth for brand + contact details.
 * Change a value here and it updates everywhere on the site.
 */
export const site = {
  name: "VAULT",
  subline: "Sajid & Majid Goldsmith",
  legalName: "Vault — Sajid & Majid Goldsmith",
  /** Stamped inside every shank. Used as the utility-type motif across the site. */
  hallmark: "925 · S&M · LHR",
  tagline: "Sterling silver cut by hand in Lahore. One tray, sized for anyone.",
  description:
    "Faceted sterling silver rings, cut rather than cast, by Sajid & Majid Goldsmith in Lahore. Solid 925, one size range for every hand, made to order.",
  // Used for absolute URLs in metadata. Update after deploying.
  url: "https://vaultsilver.pk",

  contact: {
    city: "Lahore, Pakistan",
    street: "Bench 4, Anarkali Bazaar",
    // Digits only, international format — used to build wa.me links.
    whatsapp: "923000000000",
    whatsappDisplay: "+92 300 0000000",
    email: "hello@vaultsilver.pk",
    instagram: "vault.silverco",
    instagramUrl: "https://instagram.com/vault.silverco",
    hours: "Mon — Sat, 12pm to 9pm",
  },

  nav: [
    { href: "/shop", label: "The Tray" },
    { href: "/about", label: "The Bench" },
    { href: "/size-guide", label: "Sizing" },
    { href: "/contact", label: "Contact" },
  ],
} as const;

export const currency = "Rs";

export function formatPrice(value: number): string {
  return `${currency} ${value.toLocaleString("en-PK")}`;
}

export function waLink(message: string): string {
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}
