/**
 * Single source of truth for brand + contact details.
 * Change a value here and it updates everywhere on the site.
 */
export const site = {
  name: "VAULT",
  subline: "By Sajid & Majid Goldsmith",
  legalName: "Vault — Sajid & Majid Goldsmith",
  tagline: "925 sterling silver, faceted by hand in Lahore. One catalogue, worn by anyone.",
  description:
    "Faceted, architectural sterling silver rings — cut, not cast — by Sajid & Majid Goldsmith in Lahore. Solid 925, unisex sizing, made to order.",
  // Used for absolute URLs in metadata. Update after deploying.
  url: "https://vaultsilver.pk",

  contact: {
    city: "Lahore, Pakistan",
    // Digits only, international format — used to build wa.me links.
    whatsapp: "923000000000",
    whatsappDisplay: "+92 300 0000000",
    email: "hello@vaultsilver.pk",
    instagram: "vault.silverco",
    instagramUrl: "https://instagram.com/vault.silverco",
    hours: "Mon — Sat, 12pm to 9pm",
  },

  nav: [
    { href: "/", label: "Home" },
    { href: "/shop", label: "Shop" },
    { href: "/about", label: "About" },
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
