export type Category = "bestsellers" | "new" | "stone-set" | "plain-band";

export type Product = {
  slug: string;
  name: string;
  price: number;
  /** First image is the card thumbnail and the gallery's opening frame. */
  images: string[];
  alt: string;
  tag?: string;
  categories: Category[];
  description: string;
  details: string;
  care: string;
  shipping: string;
  sizes: number[];
};

export const filters: { id: "all" | Category; label: string }[] = [
  { id: "all", label: "All" },
  { id: "bestsellers", label: "Bestsellers" },
  { id: "new", label: "New Arrivals" },
  { id: "stone-set", label: "Stone Set" },
  { id: "plain-band", label: "Plain Band" },
];

const DEFAULT_SIZES = [6, 7, 8, 9, 10, 11];

const CARE =
  "Store in the pouch provided, avoid chlorine and perfume contact, polish with a soft cloth.";
const SHIPPING =
  "Made to order — 5 to 7 days. Free delivery across Lahore, nationwide COD available.";

export const products: Product[] = [
  {
    slug: "ridge-band",
    name: "Ridge Band",
    price: 8500,
    images: ["/images/ridge-band.jpg", "/images/step-band.jpg", "/images/facet-solitaire.jpg"],
    alt: "Ridge Band — stepped sterling silver band with a set centre stone",
    tag: "New",
    categories: ["new", "stone-set"],
    description:
      "A ridged, stepped band with a single set stone at centre. Cut in solid sterling for a heavier, architectural feel. Fits either hand; sized the same across the full range.",
    details:
      "925 sterling silver, hand-cut ridge profile, single centre stone, high-polish finish on the ridges with a brushed channel between.",
    care: CARE,
    shipping: SHIPPING,
    sizes: DEFAULT_SIZES,
  },
  {
    slug: "facet-solitaire",
    name: "Facet Solitaire",
    price: 11200,
    images: ["/images/facet-solitaire.jpg", "/images/cross-cut.jpg", "/images/hand-collection.jpg"],
    alt: "Facet Solitaire — faceted sterling silver band with a raised solitaire",
    categories: ["bestsellers", "stone-set"],
    description:
      "A fully faceted band carrying a raised solitaire. Every plane is cut by hand, so the light breaks across the shoulders rather than sitting flat.",
    details:
      "925 sterling silver, hand-faceted shoulders, four-prong raised setting, mirror-polished crown.",
    care: CARE,
    shipping: SHIPPING,
    sizes: DEFAULT_SIZES,
  },
  {
    slug: "cross-cut",
    name: "Cross Cut",
    price: 9800,
    images: ["/images/cross-cut.jpg", "/images/vault-signature.jpg", "/images/ridge-band.jpg"],
    alt: "Cross Cut — grooved sterling silver band with a cross-set centre stone",
    tag: "Bestseller",
    categories: ["bestsellers", "stone-set"],
    description:
      "Deep parallel grooves running either side of a cross-set centre stone. The heaviest cut in the range, and the one that wears in best.",
    details:
      "925 sterling silver, milled parallel grooves, cross-prong centre setting, contrast brushed and polished surfaces.",
    care: CARE,
    shipping: SHIPPING,
    sizes: DEFAULT_SIZES,
  },
  {
    slug: "step-band",
    name: "Step Band",
    price: 7900,
    images: ["/images/step-band.jpg", "/images/ridge-band.jpg", "/images/hand-collection.jpg"],
    alt: "Step Band — squared sterling silver band cut in stepped tiers",
    categories: ["plain-band", "stone-set"],
    description:
      "A squared band cut in stepped tiers, with a small flush stone at the crown. The most restrained piece we make — easiest to wear daily.",
    details:
      "925 sterling silver, stepped square profile, flush-set crown stone, satin finish on the flats.",
    care: CARE,
    shipping: SHIPPING,
    sizes: DEFAULT_SIZES,
  },
  {
    slug: "triple-row",
    name: "Triple Row",
    price: 12400,
    images: ["/images/hand-collection.jpg", "/images/vault-signature.jpg", "/images/cross-cut.jpg"],
    alt: "Triple Row — three-row sterling silver band with a raised centre",
    categories: ["bestsellers", "stone-set"],
    description:
      "Three cut rows stacked into one band, with the centre row raised and set. Reads as a stack, made as a single solid piece.",
    details:
      "925 sterling silver, three-row profile milled from one blank, raised set centre row, polished edges.",
    care: CARE,
    shipping: SHIPPING,
    sizes: DEFAULT_SIZES,
  },
  {
    slug: "vault-signature",
    name: "Vault Signature",
    price: 14900,
    images: [
      "/images/vault-signature.jpg",
      "/images/cross-cut.jpg",
      "/images/facet-solitaire.jpg",
      "/images/hand-collection.jpg",
    ],
    alt: "Vault Signature — stepped, faceted sterling silver band with a centre-set stone",
    categories: ["bestsellers", "stone-set"],
    description:
      "A stepped, faceted band with a centre-set stone — cut in solid sterling for a heavier, architectural feel. Fits either hand; sized the same across the full range.",
    details:
      "925 sterling silver, hand-faceted band, single centre stone, rhodium-optional finish.",
    care: CARE,
    shipping: SHIPPING,
    sizes: DEFAULT_SIZES,
  },
  {
    slug: "slant-cut",
    name: "Slant Cut",
    price: 8900,
    images: ["/images/ridge-band.jpg", "/images/facet-solitaire.jpg", "/images/step-band.jpg"],
    alt: "Slant Cut — sterling silver band with angled facets running across the face",
    tag: "New",
    categories: ["new", "plain-band"],
    description:
      "Angled facets run diagonally across the face, so the band catches light from one side and holds shadow on the other. No stone, no distraction.",
    details:
      "925 sterling silver, diagonal hand-cut facets, no stone setting, alternating polish and brush.",
    care: CARE,
    shipping: SHIPPING,
    sizes: DEFAULT_SIZES,
  },
  {
    slug: "diamond-point",
    name: "Diamond Point",
    price: 10300,
    images: ["/images/cross-cut.jpg", "/images/step-band.jpg", "/images/vault-signature.jpg"],
    alt: "Diamond Point — sterling silver band with a diamond-point cut centre stone",
    categories: ["stone-set"],
    description:
      "A diamond-point cut at the crown, cornered by four raised claws. The sharpest geometry in the catalogue.",
    details:
      "925 sterling silver, diamond-point crown, four raised claws, hand-finished shoulders.",
    care: CARE,
    shipping: SHIPPING,
    sizes: DEFAULT_SIZES,
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

/** Home page shows the first four cuts. */
export const featured = products.slice(0, 4);

export function relatedProducts(slug: string, count = 4): Product[] {
  return products.filter((p) => p.slug !== slug).slice(0, count);
}
