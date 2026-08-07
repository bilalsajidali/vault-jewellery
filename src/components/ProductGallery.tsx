"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

export default function ProductGallery({
  images,
  alt,
}: {
  images: string[];
  alt: string;
}) {
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);

  const step = useCallback(
    (delta: number) => {
      setIndex((i) => (i + delta + images.length) % images.length);
    },
    [images.length],
  );

  // Arrow keys walk the gallery while the lightbox is up; Escape closes it.
  useEffect(() => {
    if (!zoom) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoom(false);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [zoom, step]);

  return (
    <div>
      <button
        type="button"
        className="gallery-main"
        onClick={() => setZoom(true)}
        aria-label="Open the full-size photograph"
      >
        <Image
          key={images[index]}
          src={images[index]}
          alt={alt}
          width={1100}
          height={1375}
          sizes="(max-width: 900px) 100vw, 46vw"
          priority
        />
      </button>

      {images.length > 1 && (
        <div className="gallery-strip">
          {images.map((src, i) => (
            <button
              key={src + i}
              type="button"
              data-active={i === index}
              aria-label={`View photograph ${i + 1} of ${images.length}`}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              <Image src={src} alt="" width={180} height={225} />
            </button>
          ))}
        </div>
      )}

      {zoom && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          onClick={() => setZoom(false)}
        >
          <button type="button" className="lightbox-close">
            Close
          </button>
          <Image
            key={images[index]}
            src={images[index]}
            alt={alt}
            width={1400}
            height={1750}
            sizes="90vw"
          />
        </div>
      )}
    </div>
  );
}
