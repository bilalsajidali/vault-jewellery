import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Accordion from "@/components/Accordion";
import AddToBag from "@/components/AddToBag";
import ProductCard from "@/components/ProductCard";
import ProductGallery from "@/components/ProductGallery";
import { getProduct, products, relatedProducts } from "@/lib/products";
import { formatPrice, site } from "@/lib/site";

type Params = { slug: string };

/** One static HTML file per ring. */
export function generateStaticParams(): Params[] {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Not found" };

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: `${product.name} — ${formatPrice(product.price)}`,
      description: product.description,
      images: [product.images[0]],
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = relatedProducts(product.slug);

  return (
    <>
      <section className="mast dark">
        <div className="wrap-wide mast-inner">
          <nav className="crumb" aria-label="Breadcrumb">
            <Link href="/shop">The tray</Link>
            <span aria-hidden="true">/</span>
            <span>{product.name}</span>
          </nav>

          <h1 className="d2 raked">{product.name}</h1>

          <div style={{ display: "flex", gap: 26, flexWrap: "wrap" }}>
            <span className="stamp stamp-straw">{formatPrice(product.price)}</span>
            <span className="stamp">{product.spec.cut}</span>
            <span className="stamp">{site.hallmark}</span>
          </div>
        </div>
      </section>

      <section className="light block">
        <div className="wrap-wide">
          <div className="detail">
            <ProductGallery images={product.images} alt={product.alt} />

            <div>
              <p className="lede lede-ink">{product.description}</p>

              <div style={{ marginTop: 34 }}>
                <AddToBag product={product} />
              </div>

              <span className="stamp stamp-ink" style={{ marginBottom: 12 }}>
                Bench card
              </span>
              <dl className="spec">
                <div className="spec-row">
                  <dt>Cut</dt>
                  <dd>{product.spec.cut}</dd>
                </div>
                <div className="spec-row">
                  <dt>Finish</dt>
                  <dd>{product.spec.finish}</dd>
                </div>
                <div className="spec-row">
                  <dt>Stone</dt>
                  <dd>{product.spec.stone}</dd>
                </div>
                <div className="spec-row">
                  <dt>Weight</dt>
                  <dd>{product.spec.grams} g at size 8</dd>
                </div>
                <div className="spec-row">
                  <dt>Metal</dt>
                  <dd>925 sterling silver, solid — no plate, no fill</dd>
                </div>
              </dl>

              <div style={{ marginTop: 40 }}>
                <Accordion
                  items={[
                    { title: "On the bench", body: product.details },
                    { title: "Looking after it", body: product.care },
                    { title: "Making and delivery", body: product.shipping },
                  ]}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="light" style={{ paddingBottom: "clamp(72px, 10vw, 132px)" }}>
        <div className="wrap-wide">
          <div className="head head-ink">
            <div className="head-title">
              <span className="stamp stamp-ink stamp-tick">Also on the tray</span>
            </div>
            <Link className="tlink" href="/shop">
              See all {products.length}
            </Link>
          </div>

          <div className="pgrid">
            {related.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
