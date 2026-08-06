"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { useBag } from "@/lib/bag";
import { formatPrice, waLink } from "@/lib/site";

export default function BagDrawer() {
  const { items, total, isOpen, close, setQty, remove } = useBag();

  // Escape closes; lock body scroll while the drawer is up.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [isOpen, close]);

  if (!isOpen) return null;

  const orderMessage = [
    "Hi Vault — I'd like to order:",
    ...items.map((i) => `• ${i.name} (size ${i.size}) × ${i.qty} — ${formatPrice(i.price * i.qty)}`),
    `Total: ${formatPrice(total)}`,
  ].join("\n");

  return (
    <>
      <div className="drawer-backdrop" onClick={close} aria-hidden="true" />
      <aside
        className="drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Your bag"
      >
        <div className="drawer-head">
          <h2>Your Bag</h2>
          <button type="button" className="bag-remove" onClick={close}>
            Close
          </button>
        </div>

        <div className="drawer-body">
          {items.length === 0 ? (
            <p className="drawer-empty">
              Your bag is empty.{" "}
              <Link href="/shop" onClick={close} style={{ textDecoration: "underline" }}>
                Browse the collection
              </Link>
              .
            </p>
          ) : (
            items.map((item) => (
              <div className="bag-item" key={item.id}>
                <Link href={`/shop/${item.slug}`} onClick={close} className="bag-thumb">
                  <Image src={item.image} alt={item.name} width={64} height={80} />
                </Link>

                <div>
                  <h3>{item.name}</h3>
                  <div className="bag-meta">
                    Size {item.size} — {formatPrice(item.price)}
                  </div>
                  <div className="qty">
                    <button
                      type="button"
                      onClick={() => setQty(item.id, item.qty - 1)}
                      aria-label={`Decrease quantity of ${item.name}`}
                    >
                      −
                    </button>
                    <span>{item.qty}</span>
                    <button
                      type="button"
                      onClick={() => setQty(item.id, item.qty + 1)}
                      aria-label={`Increase quantity of ${item.name}`}
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  className="bag-remove"
                  onClick={() => remove(item.id)}
                >
                  Remove
                </button>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="drawer-foot">
            <div className="drawer-total">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
            <a
              className="btn dark solid"
              href={waLink(orderMessage)}
              target="_blank"
              rel="noreferrer"
            >
              Confirm on WhatsApp
            </a>
            <p className="fine">
              We confirm sizing and payment over WhatsApp — nothing is charged here.
            </p>
          </div>
        )}
      </aside>
    </>
  );
}
