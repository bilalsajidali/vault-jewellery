import type { Metadata } from "next";
import ShopGrid from "@/components/ShopGrid";
import { products, sizeRange } from "@/lib/products";

export const metadata: Metadata = {
  title: "The Tray",
  description:
    "The full Vault catalogue — faceted 925 sterling silver rings, cut by hand in Lahore. One size range, priced the same at both ends.",
};

export default function ShopPage() {
  return (
    <>
      <section className="mast dark">
        <div className="wrap-wide mast-inner">
          <span className="stamp stamp-tick" data-enter>
            The catalogue
          </span>
          <h1 className="d2 raked" data-enter style={{ "--d": "90ms" } as React.CSSProperties}>
            The tray
          </h1>
          <p className="lede" data-enter style={{ "--d": "180ms" } as React.CSSProperties}>
            Everything on the bench right now — {products.length} cuts, each made from
            size {sizeRange[0]} to {sizeRange[1]}, each cut to order in five to seven
            days.
          </p>
        </div>
      </section>

      <section className="light block">
        <div className="wrap-wide">
          <ShopGrid />
        </div>
      </section>
    </>
  );
}
