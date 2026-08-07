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
    ...items.map(
      (i) => `• ${i.name} (size ${i.size}) × ${i.qty} — ${formatPrice(i.price * i.qty)}`,
    ),
    `Total: ${formatPrice(total)}`,
  ].join("\n");

  return (
    <>
      <div className="scrim" onClick={close} aria-hidden="true" />
      <aside className="drawer" role="dialog" aria-modal="true" aria-label="Your bag">
        <div className="drawer-head">
          <h2 className="d3" style={{ fontSize: 17, letterSpacing: "0.1em" }}>
            Your bag
          </h2>
          <button type="button" className="bag-drop" onClick={close}>
            Close
          </button>
        </div>

        <div className="drawer-body">
          {items.length === 0 ? (
            <p className="drawer-empty">
              Nothing here yet.{" "}
              <Link href="/shop" onClick={close} className="tlink">
                Open the tray
              </Link>
            </p>
          ) : (
            items.map((item) => (
              <div className="bag-item" key={item.id}>
                <Link href={`/shop/${item.slug}`} onClick={close} className="bag-thumb">
                  <Image src={item.image} alt={item.name} width={124} height={156} />
                </Link>

                <div>
                  <h3 className="bag-name">{item.name}</h3>
                  <span className="stamp" style={{ marginTop: 6 }}>
                    Size {item.size} · {formatPrice(item.price)}
                  </span>
                  <div className="qty">
                    <button
                      type="button"
                      onClick={() => setQty(item.id, item.qty - 1)}
                      aria-label={`One fewer ${item.name}`}
                    >
                      −
                    </button>
                    <span>{item.qty}</span>
                    <button
                      type="button"
                      onClick={() => setQty(item.id, item.qty + 1)}
                      aria-label={`One more ${item.name}`}
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  className="bag-drop"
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
              className="btn btn-solid"
              href={waLink(orderMessage)}
              target="_blank"
              rel="noreferrer"
            >
              Confirm on WhatsApp
            </a>
            <p className="fine">
              Sizing and payment are settled over WhatsApp. Nothing is charged here.
            </p>
          </div>
        )}
      </aside>
    </>
  );
}
