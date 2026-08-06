import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/products";
import { formatPrice } from "@/lib/site";

export default function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  return (
    <Link href={`/shop/${product.slug}`} className="p-card">
      <div className="thumb">
        {product.tag && <span className="tag">{product.tag}</span>}
        <Image
          src={product.images[0]}
          alt={product.alt}
          width={600}
          height={800}
          sizes="(max-width: 560px) 50vw, (max-width: 900px) 50vw, 25vw"
          priority={priority}
        />
      </div>
      <div className="meta">
        <h3>{product.name}</h3>
        <div className="price">{formatPrice(product.price)}</div>
      </div>
    </Link>
  );
}
