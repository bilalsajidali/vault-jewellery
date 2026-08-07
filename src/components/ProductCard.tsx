"use client";

import Image from "next/image";
import Link from "next/link";
import type { PointerEvent } from "react";
import type { Product } from "@/lib/products";
import { formatPrice } from "@/lib/site";

/**
 * The lamp follows the pointer across the card, and the second photograph
 * fades up underneath it — the same gesture as tilting a ring under a light.
 */
function trackLamp(e: PointerEvent<HTMLAnchorElement>) {
  const el = e.currentTarget;
  const box = el.getBoundingClientRect();
  el.style.setProperty("--lx", `${((e.clientX - box.left) / box.width) * 100}%`);
  el.style.setProperty("--ly", `${((e.clientY - box.top) / box.height) * 100}%`);
}

export default function ProductCard({
  product,
  priority = false,
  index = 0,
}: {
  product: Product;
  priority?: boolean;
  index?: number;
}) {
  const alt = product.images[1] ?? product.images[0];

  return (
    <Link
      href={`/shop/${product.slug}`}
      className="pcard"
      onPointerMove={trackLamp}
      style={{ "--d": `${Math.min(index, 11) * 55}ms` } as React.CSSProperties}
    >
      <div className="pcard-frame">
        {product.tag && <span className="pcard-tag">{product.tag}</span>}
        <Image
          src={product.images[0]}
          alt={product.alt}
          width={800}
          height={1000}
          sizes="(max-width: 560px) 50vw, (max-width: 900px) 50vw, 25vw"
          priority={priority}
        />
        <Image
          className="pcard-alt"
          src={alt}
          alt=""
          aria-hidden="true"
          width={800}
          height={1000}
          sizes="(max-width: 900px) 50vw, 25vw"
        />
        <span className="pcard-lamp" aria-hidden="true" />
      </div>

      <div className="pcard-meta">
        <h3 className="pcard-name">{product.name}</h3>
        <span className="pcard-price">{formatPrice(product.price)}</span>
      </div>
      <span className="stamp pcard-spec">
        {product.spec.cut} · {product.spec.grams} g
      </span>
    </Link>
  );
}
