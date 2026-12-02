"use client";

import Image from "next/image";
import { useState } from "react";
import type { ImageAsset } from "@/types";

interface CowGalleryProps {
  images: ImageAsset[];
  cowName: string;
}

export function CowGallery({ images, cowName }: CowGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = images[activeIndex] ?? images[0];

  if (!activeImage) return null;

  return (
    <div className="cow-gallery">
      <div className="cow-gallery__main">
        <Image
          src={activeImage.src}
          alt={activeImage.alt}
          fill
          priority
          sizes="(max-width: 928px) 100vw, 50vw"
          placeholder={activeImage.blurDataURL ? "blur" : "empty"}
          blurDataURL={activeImage.blurDataURL}
        />
      </div>
      {images.length > 1 ? (
        <div className="cow-gallery__thumbs" role="group" aria-label={`Photos of ${cowName}`}>
          {images.map((image, index) => (
            <button
              key={image.src}
              type="button"
              className={`cow-gallery__thumb${index === activeIndex ? " is-active" : ""}`}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show photo ${index + 1} of ${cowName}`}
              aria-pressed={index === activeIndex}
            >
              <Image
                src={image.src}
                alt=""
                fill
                sizes="(max-width: 928px) 30vw, 16vw"
                placeholder={image.blurDataURL ? "blur" : "empty"}
                blurDataURL={image.blurDataURL}
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}