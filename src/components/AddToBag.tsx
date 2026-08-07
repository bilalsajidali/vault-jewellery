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
      <div className="gauge">
        <div className="gauge-row">
          <span className="stamp stamp-ink" id={`size-label-${product.slug}`}>
            Ring size, US
          </span>
          <Link className="tlink" href="/size-guide">
            How to measure
          </Link>
        </div>

        <div
          className="gauge-ticks"
          role="group"
          aria-labelledby={`size-label-${product.slug}`}
        >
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

      <div className="btn-row" style={{ margin: "30px 0 40px" }}>
        <button
          type="button"
          className="btn btn-ink btn-solid"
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
          Add to bag — size {size}
        </button>
      </div>
    </>
  );
}
