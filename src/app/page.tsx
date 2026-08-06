import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { featured } from "@/lib/products";

const process = [
  { num: "01", title: "Solid 925", copy: "Sterling silver only — no plating, no fill." },
  { num: "02", title: "Hand-Faceted", copy: "Each band is individually cut for its angles." },
  { num: "03", title: "Unisex Sizing", copy: "Full range, sized the same for every hand." },
  { num: "04", title: "Made in Lahore", copy: "Produced and finished in-house." },
];

export default function HomePage() {
  return (
    <div className="section-dark">
      {/* ---------- Hero ---------- */}
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">925 Sterling — Lahore</span>
          <h1>
            Silver,
            <br />
            held to a
            <br />
            standard.
          </h1>
          <p>
            Faceted, architectural rings cut for anyone — no gendered collections, just
            precise silver.
          </p>
          <div className="cta-row">
            <Link className="btn solid" href="/shop">
              Shop the Collection
            </Link>
            <Link className="btn" href="/about">
              Our Story
            </Link>
          </div>
        </div>
        <div className="hero-img">
          <Image
            src="/images/hand-collection.jpg"
            alt="A handful of faceted sterling silver rings held up in the Vault workshop"
            width={1400}
            height={1800}
            className="cover"
            sizes="(max-width: 900px) 100vw, 48vw"
            priority
          />
        </div>
      </section>

      <div className="facet-divider on-charcoal" aria-hidden="true" />

      {/* ---------- Statement ---------- */}
      <section className="statement">
        <div className="wrap">
          <span className="eyebrow center">The Vault Standard</span>
          <h2>
            Every ring is cut, not cast — faceted by hand from solid sterling, built to be
            worn by anyone who wants weight, precision, and nothing decorative in the way.
          </h2>
        </div>
      </section>

      {/* ---------- Featured ---------- */}
      <section className="section-light featured">
        <div className="wrap">
          <div className="section-head">
            <h2>Featured Cuts</h2>
            <Link href="/shop">View All</Link>
          </div>
          <div className="grid4">
            {featured.map((product, i) => (
              <ProductCard key={product.slug} product={product} priority={i < 2} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Process ---------- */}
      <section className="process">
        <div className="wrap">
          <span className="eyebrow">How it&apos;s made</span>
          <div className="process-grid">
            {process.map((item) => (
              <div className="process-item" key={item.num}>
                <div className="num">{item.num}</div>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
