import type { Metadata } from "next";
import ShopGrid from "@/components/ShopGrid";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "The full Vault catalogue — faceted 925 sterling silver rings, hand-cut in Lahore. One size range, worn by anyone.",
};

export default function ShopPage() {
  return (
    <section className="page-section">
      <div className="wrap">
        <div className="shop-head">
          <h1>All Rings</h1>
        </div>
        <ShopGrid />
      </div>
    </section>
  );
}
