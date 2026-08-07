"use client";

import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import { filters, products, type Category } from "@/lib/products";

type FilterId = "all" | Category;

const VALID = new Set<string>(filters.map((f) => f.id));

export default function ShopGrid() {
  const [active, setActive] = useState<FilterId>("all");

  // Footer deep-links land as ?filter=new. Read it after mount so the page
  // stays a plain pre-rendered static file.
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("filter");
    if (requested && VALID.has(requested)) setActive(requested as FilterId);
  }, []);

  const visible =
    active === "all" ? products : products.filter((p) => p.categories.includes(active));

  return (
    <>
      <div className="shop-bar">
        <div className="filters" role="group" aria-label="Filter the catalogue">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              data-active={active === f.id}
              aria-pressed={active === f.id}
              onClick={() => setActive(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
        <span className="stamp stamp-ink">
          {visible.length} {visible.length === 1 ? "piece" : "pieces"} on the tray
        </span>
      </div>

      {visible.length === 0 ? (
        <p className="empty">Nothing cut to this profile yet. Check back next week.</p>
      ) : (
        <div className="pgrid" key={active}>
          {visible.map((product, i) => (
            <ProductCard
              key={product.slug}
              product={product}
              index={i}
              priority={i < 4}
            />
          ))}
        </div>
      )}
    </>
  );
}
