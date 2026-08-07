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
  /** Bench data. Shown in the spec table on the product page and on hover in the tray. */
  spec: {
    /** The profile the band is cut to. */
    cut: string;
    /** Surface treatment, polished vs brushed. */
    finish: string;
    /** What sits at the crown, if anything. */
    stone: string;
    /** Finished weight at size 8, in grams. */
    grams: number;
  };
  details: string;
  care: string;
  shipping: string;
  sizes: number[];
};

export const filters: { id: "all" | Category; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "bestsellers", label: "Most cut" },
  { id: "new", label: "Off the bench" },
  { id: "stone-set", label: "Stone set" },
  { id: "plain-band", label: "Plain band" },
];

const DEFAULT_SIZES = [6, 7, 8, 9, 10, 11];

const CARE =
  "Sterling darkens. Keep it in the pouch, off it in chlorine, and bring the shine back with the cloth in the box.";
const SHIPPING =
  "Cut to order — 5 to 7 days on the bench. Free delivery inside Lahore, cash on delivery nationwide.";

export const products: Product[] = [
  {
    slug: "ridge-band",
    name: "Ridge Band",
    price: 8500,
    images: ["/images/ridge-band.jpg", "/images/step-band.jpg", "/images/worn-bands.jpg"],
    alt: "Ridge Band — a stepped sterling silver band lit from one side on dark timber",
    tag: "New",
    categories: ["new", "stone-set"],
    description:
      "A single ridge runs the circumference, high enough to catch a light source and throw it back. Cut from solid stock, so the band carries weight you notice on the hand.",
    spec: {
      cut: "Single ridge, 4.2 mm face",
      finish: "Polished ridge, brushed channel",
      stone: "White zircon, 2.4 mm, flush",
      grams: 6.8,
    },
    details:
      "925 sterling silver. The ridge is filed by hand, then polished on the high line only — the channel either side stays brushed so the two surfaces read differently as the hand turns.",
    care: CARE,
    shipping: SHIPPING,
    sizes: DEFAULT_SIZES,
  },
  {
    slug: "facet-solitaire",
    name: "Facet Solitaire",
    price: 11200,
    images: [
      "/images/facet-solitaire.jpg",
      "/images/vault-signature.jpg",
      "/images/open-book.jpg",
    ],
    alt: "Facet Solitaire — a faceted sterling silver band carrying a raised solitaire on black",
    categories: ["bestsellers", "stone-set"],
    description:
      "Every plane on the shoulders is cut separately, so light breaks across the band instead of sliding over it. The crown sits raised on four claws.",
    spec: {
      cut: "Faceted shoulders, raised crown",
      finish: "Mirror throughout",
      stone: "White zircon, 5 mm, four claw",
      grams: 5.9,
    },
    details:
      "925 sterling silver. Twelve hand-cut planes across the shoulders. The claws are raised and filed after setting so nothing catches on fabric.",
    care: CARE,
    shipping: SHIPPING,
    sizes: DEFAULT_SIZES,
  },
  {
    slug: "cross-cut",
    name: "Cross Cut",
    price: 9800,
    images: ["/images/cross-cut.jpg", "/images/diamond-point.jpg", "/images/worn-stack.jpg"],
    alt: "Cross Cut — a grooved sterling silver cluster ring on dark slate",
    tag: "Bestseller",
    categories: ["bestsellers", "stone-set"],
    description:
      "Grooves run either side of a cross-set cluster. The heaviest thing we make, and the one that wears in best — the high points go soft after a year and the low ones stay dark.",
    spec: {
      cut: "Twin groove, cross-set cluster",
      finish: "Polished high points, dark recesses",
      stone: "Seven white zircon, 2 mm",
      grams: 9.4,
    },
    details:
      "925 sterling silver. Grooves are milled, not stamped, so the walls stay square. Seven stones grain-set into the cross.",
    care: CARE,
    shipping: SHIPPING,
    sizes: DEFAULT_SIZES,
  },
  {
    slug: "step-band",
    name: "Step Band",
    price: 7900,
    images: ["/images/step-band.jpg", "/images/triple-row.jpg", "/images/worn-bands.jpg"],
    alt: "Step Band — squared sterling silver bands cut in stepped tiers under blue light",
    categories: ["plain-band"],
    description:
      "A squared band cut down in two steps. The most restrained piece in the tray and the easiest to wear every day — nothing on it to snag.",
    spec: {
      cut: "Two-step square, 5 mm face",
      finish: "Satin on the flats, polished edge",
      stone: "None",
      grams: 7.1,
    },
    details:
      "925 sterling silver. Squared profile turned down in two steps, edges broken by hand so the corners sit soft against the next finger.",
    care: CARE,
    shipping: SHIPPING,
    sizes: DEFAULT_SIZES,
  },
  {
    slug: "triple-row",
    name: "Triple Row",
    price: 12400,
    images: ["/images/triple-row.jpg", "/images/step-band.jpg", "/images/worn-stack.jpg"],
    alt: "Triple Row — three sterling silver rows worked into one band",
    categories: ["bestsellers", "plain-band"],
    description:
      "Reads as three rings stacked. It is one — cut from a single blank, with the middle row standing proud of the two beside it.",
    spec: {
      cut: "Three row, raised centre",
      finish: "Polished centre, brushed outers",
      stone: "None",
      grams: 10.2,
    },
    details:
      "925 sterling silver. Milled from one blank rather than soldered from three, which is why the rows never separate and the ring keeps its weight.",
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
      "/images/facet-solitaire.jpg",
      "/images/worn-dark.jpg",
      "/images/open-book.jpg",
    ],
    alt: "Vault Signature — a stepped, faceted sterling silver band photographed in a black field",
    categories: ["bestsellers", "stone-set"],
    description:
      "The piece the bench is judged on. Stepped, faceted, centre-set, and finished to the point where the file marks are gone but the geometry is not.",
    spec: {
      cut: "Stepped facet, centre set",
      finish: "Mirror crown, satin shank",
      stone: "White zircon, 6 mm, halo",
      grams: 8.6,
    },
    details:
      "925 sterling silver. Roughly nine hours on the bench per ring. Each one is stamped inside the shank before it leaves.",
    care: CARE,
    shipping: SHIPPING,
    sizes: DEFAULT_SIZES,
  },
  {
    slug: "slant-cut",
    name: "Slant Cut",
    price: 8900,
    images: ["/images/slant-cut.jpg", "/images/ridge-band.jpg", "/images/worn-bands.jpg"],
    alt: "Slant Cut — a sterling silver band with angled facets running across the face",
    tag: "New",
    categories: ["new", "plain-band"],
    description:
      "Facets run diagonally across the face, so the band takes light on one side and holds shadow on the other. No stone, nothing to distract from the angle.",
    spec: {
      cut: "Diagonal facet, 4 mm face",
      finish: "Alternating polish and brush",
      stone: "None",
      grams: 6.2,
    },
    details:
      "925 sterling silver. Facets cut at 30° across the face. Alternate planes are left brushed so the band reads as stripes at arm's length.",
    care: CARE,
    shipping: SHIPPING,
    sizes: DEFAULT_SIZES,
  },
  {
    slug: "diamond-point",
    name: "Diamond Point",
    price: 10300,
    images: ["/images/diamond-point.jpg", "/images/cross-cut.jpg", "/images/carnelian.jpg"],
    alt: "Diamond Point — a pavé-set sterling silver band with a diamond-point crown",
    categories: ["stone-set"],
    description:
      "The sharpest geometry in the catalogue. A diamond point at the crown, cornered by four claws, with the shoulders set right down to the shank.",
    spec: {
      cut: "Diamond point crown, pavé shoulders",
      finish: "Mirror throughout",
      stone: "Twenty-two white zircon, 1.5 mm",
      grams: 5.4,
    },
    details:
      "925 sterling silver. Crown cut to four sharp planes meeting at a point. Shoulders bead-set by hand, two rows either side.",
    care: CARE,
    shipping: SHIPPING,
    sizes: DEFAULT_SIZES,
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function relatedProducts(slug: string, count = 4): Product[] {
  return products.filter((p) => p.slug !== slug).slice(0, count);
}

/** Smallest and largest ring size we cut, read off the catalogue. */
export const sizeRange: [number, number] = [
  Math.min(...products.flatMap((p) => p.sizes)),
  Math.max(...products.flatMap((p) => p.sizes)),
];
