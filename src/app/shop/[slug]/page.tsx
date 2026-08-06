import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Accordion from "@/components/Accordion";
import AddToBag from "@/components/AddToBag";
import ProductCard from "@/components/ProductCard";
import ProductGallery from "@/components/ProductGallery";
import { getProduct, products, relatedProducts } from "@/lib/products";
import { formatPrice } from "@/lib/site";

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
      <section className="page-section">
        <div className="wrap">
          <div className="breadcrumb">
            <Link href="/shop">Shop</Link> / {product.name}
          </div>

          <div className="product-grid">
            <ProductGallery images={product.images} alt={product.alt} />

            <div className="p-info">
              <span className="eyebrow dark">925 Sterling Silver</span>
              <h1>{product.name}</h1>
              <div className="p-price">{formatPrice(product.price)}</div>
              <p className="p-desc">{product.description}</p>

              <AddToBag product={product} />

              <Accordion
                items={[
                  { title: "Details", body: product.details },
                  { title: "Care", body: product.care },
                  { title: "Shipping", body: product.shipping },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section-light featured" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <h2>More Cuts</h2>
            <Link href="/shop">View All</Link>
          </div>
          <div className="grid4">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
