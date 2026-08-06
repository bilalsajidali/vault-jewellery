"use client";

import Image from "next/image";
import { useState } from "react";

export default function ProductGallery({
  images,
  alt,
}: {
  images: string[];
  alt: string;
}) {
  const [index, setIndex] = useState(0);

  return (
    <div>
      <div className="p-gallery-main">
        <Image
          src={images[index]}
          alt={alt}
          width={1000}
          height={1250}
          sizes="(max-width: 900px) 100vw, 45vw"
          priority
        />
      </div>

      {images.length > 1 && (
        <div className="p-gallery-thumbs">
          {images.map((src, i) => (
            <button
              key={src + i}
              type="button"
              data-active={i === index}
              aria-label={`View image ${i + 1} of ${images.length}`}
              onClick={() => setIndex(i)}
            >
              <Image src={src} alt="" width={140} height={140} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
