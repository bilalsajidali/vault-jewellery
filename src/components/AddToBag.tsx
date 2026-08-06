"use client";

import Link from "next/link";
import { useState } from "react";
import { useBag } from "@/lib/bag";
import type { Product } from "@/lib/products";

export default function AddToBag({ product }: { product: Product }) {
  const { add } = useBag();
  const [size, setSize] = useState<number>(product.sizes[1] ?? product.sizes[0]);

  return (
    <>
      <div className="size-select">
        <div className="label" id={`size-label-${product.slug}`}>
          Ring Size (US)
        </div>
        <div className="sizes" role="group" aria-labelledby={`size-label-${product.slug}`}>
          {product.sizes.map((s) => (
            <button
              key={s}
              type="button"
              data-active={s === size}
              aria-pressed={s === size}
              onClick={() => setSize(s)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="p-cta">
        <button
          type="button"
          className="btn dark solid"
          onClick={() =>
            add({
              slug: product.slug,
              name: product.name,
              price: product.price,
              image: product.images[0],
              size,
            })
          }
        >
          Add to Bag
        </button>
        <Link className="btn dark" href="/size-guide">
          Size Guide
        </Link>
      </div>
    </>
  );
}
