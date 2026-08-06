import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Vault started in Lahore with one idea: silver rings should be judged by their cut, not their gender label. Solid 925, faceted by hand.",
};

const values = [
  {
    num: "01",
    title: "Solid Sterling",
    copy: "Every piece is 925 silver through and through — never plated.",
  },
  {
    num: "02",
    title: "Unisex by Design",
    copy: "One size range, one catalogue, worn by anyone.",
  },
  {
    num: "03",
    title: "Hand-Faceted",
    copy: "Each band is individually cut, not stamped from a mould.",
  },
  {
    num: "04",
    title: "Made in Lahore",
    copy: "Designed, cut, and finished locally, order to order.",
  },
];

export default function AboutPage() {
  return (
    <div className="section-dark">
      <section className="about-hero wrap">
        <span className="eyebrow center">Our Story</span>
        <h1>Built on principle, not on trend.</h1>
      </section>

      <section className="about-split">
        <div className="img-side">
          <Image
            src="/images/vault-signature.jpg"
            alt="Rings from the Vault range held across a hand in the Lahore workshop"
            width={1400}
            height={1800}
            className="cover"
            sizes="(max-width: 900px) 100vw, 50vw"
          />
        </div>
        <div className="copy-side">
          <span className="eyebrow">Since Day One</span>
          <p>
            Vault started in Lahore with one idea: silver rings should be judged by their
            cut, not their gender label. Every band in this shop is faceted by hand from
            solid 925 sterling — no plating, no shortcuts.
          </p>
          <p>
            We don&apos;t split the catalogue into &ldquo;men&apos;s&rdquo; and
            &ldquo;women&apos;s.&rdquo; A ring here is sized the same way for every hand
            that wears it, because a good cut looks right on anyone.
          </p>
          <p>
            Each piece is made to order by Sajid &amp; Majid Goldsmith, finished in-house,
            and checked by hand before it leaves the bench.
          </p>
          <div className="cta-row">
            <Link className="btn" href="/shop">
              See the Collection
            </Link>
          </div>
        </div>
      </section>

      <section className="values">
        <div className="wrap">
          <span className="eyebrow dark">What We Hold To</span>
          <div className="values-grid">
            {values.map((v) => (
              <div className="value-card" key={v.num}>
                <span className="eyebrow dark">{v.num}</span>
                <h3>{v.title}</h3>
                <p>{v.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
