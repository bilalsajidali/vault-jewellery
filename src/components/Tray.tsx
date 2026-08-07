"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Product } from "@/lib/products";
import { formatPrice } from "@/lib/site";

/**
 * The tray.
 *
 * A jeweller lays the day's work on a velvet tray and pulls it under the bench
 * lamp one piece at a time. That is the whole interaction: the section pins,
 * the tray slides sideways as you scroll, and whichever piece is standing in
 * the beam lifts, brightens, and gives up its weight and price.
 *
 * Below 900px — and whenever reduced motion is asked for — none of this runs.
 * The rail falls back to a native snap carousel and the page scrolls normally.
 */
export default function Tray({ products }: { products: Product[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const [focus, setFocus] = useState(0);
  const [pinned, setPinned] = useState(false);

  /** Every piece, plus the card that closes the run. */
  const stops = products.length + 1;
  /** The gauge only measures rings, so the end card parks on the last tick. */
  const gauge = Math.min(focus, products.length - 1);

  useEffect(() => {
    const section = sectionRef.current;
    const rail = railRef.current;
    if (!section || !rail) return;

    const still = window.matchMedia(
      "(max-width: 900px), (prefers-reduced-motion: reduce)",
    );

    let frame = 0;

    const draw = () => {
      frame = 0;
      const travel = section.offsetHeight - window.innerHeight;
      const passed = window.scrollY - section.offsetTop;
      const p = travel > 0 ? Math.min(1, Math.max(0, passed / travel)) : 0;

      // Distance from the first piece's centre to the last one's. Measured off
      // the children rather than scrollWidth, which silently drops a flex
      // row's end padding and leaves every piece short of the beam.
      const first = rail.firstElementChild as HTMLElement | null;
      const last = rail.lastElementChild as HTMLElement | null;
      const slide = first && last ? last.offsetLeft - first.offsetLeft : 0;

      rail.style.transform = `translate3d(${-(slide * p).toFixed(2)}px,0,0)`;

      setFocus(Math.round(p * (stops - 1)));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const attach = () => {
      if (still.matches) {
        setPinned(false);
        rail.style.transform = "";
        setFocus(0);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
        return;
      }
      setPinned(true);
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll, { passive: true });
      draw();
    };

    attach();
    still.addEventListener("change", attach);

    return () => {
      still.removeEventListener("change", attach);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [stops]);

  /**
   * Tabbing through the tray has to move the page, not just the focus ring —
   * otherwise the browser lands on a piece that is still off to the right.
   */
  const followFocus = useCallback(
    (index: number) => {
      const section = sectionRef.current;
      if (!section || !pinned) return;
      const travel = section.offsetHeight - window.innerHeight;
      const p = stops > 1 ? index / (stops - 1) : 0;
      window.scrollTo({ top: section.offsetTop + travel * p, behavior: "smooth" });
    },
    [pinned, stops],
  );

  return (
    <section
      className="tray"
      ref={sectionRef}
      data-pinned={pinned}
      style={
        {
          // The scroll runway only exists while the section is pinning. Unpinned
          // — small screens, reduced motion, no script — it is a normal band.
          height: pinned ? `${stops * 54}vh` : undefined,
          "--tray-n": products.length,
          "--tray-p": products.length > 1 ? gauge / (products.length - 1) : 0,
        } as React.CSSProperties
      }
      aria-label="The tray"
    >
      <div className="tray-stick">
        <div className="tray-beam" aria-hidden="true" />

        <div className="tray-head">
          <div>
            <span className="stamp stamp-tick">Under the lamp</span>
            <h2 className="d3" style={{ marginTop: 14 }}>
              Eight cuts, one tray
            </h2>
          </div>
          <Link className="tlink" href="/shop">
            Open the catalogue
          </Link>
        </div>

        <div className="tray-rail" ref={railRef}>
          {products.map((product, i) => (
            <Link
              key={product.slug}
              href={`/shop/${product.slug}`}
              className="tray-piece"
              data-focus={i === focus}
              onFocus={() => followFocus(i)}
            >
              <div className="tray-frame">
                <Image
                  src={product.images[0]}
                  alt={product.alt}
                  width={760}
                  height={950}
                  sizes="(max-width: 900px) 74vw, 380px"
                  priority={i < 2}
                />
              </div>
              <div className="tray-meta">
                <span className="pcard-name">{product.name}</span>
                <span className="price">{formatPrice(product.price)}</span>
              </div>
              <span className="stamp tray-spec">{product.spec.cut}</span>
            </Link>
          ))}

          {/* Closes the run, so the tray ends on an offer rather than on an
              empty stretch of bench. */}
          <Link
            href="/shop"
            className="tray-piece tray-end"
            data-focus={focus === products.length}
            onFocus={() => followFocus(products.length)}
          >
            <div className="tray-frame tray-end-frame">
              <span className="stamp stamp-straw">That is the tray</span>
              <span className="d3">
                All {products.length},
                <br />
                side by side
              </span>
              <span className="tlink">Open the catalogue</span>
            </div>
          </Link>
        </div>

        <div className="tray-gauge" aria-hidden="true">
          <span className="stamp" style={{ marginBottom: 10 }}>
            Bench weight at size 8
          </span>
          <div className="tray-gauge-line">
            {products.map((product, i) => (
              <span
                className="tray-gauge-tick"
                key={product.slug}
                data-focus={i === gauge}
              >
                <span>{product.spec.grams} g</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
