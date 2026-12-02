"use client";

import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { galleryCategories, galleryItems } from "@/data/gallery";
import { cx } from "@/lib/utils";
import type { GalleryCategory } from "@/types";

export function GalleryGrid() {
  const [category, setCategory] = useState<GalleryCategory | "All">("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const filtered = galleryItems.filter((item) => category === "All" || item.category === category);
  const activeItem = activeIndex !== null ? filtered[activeIndex] : undefined;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex !== null) {
      if (!dialog.open) dialog.showModal();
      document.documentElement.classList.add("no-scroll");
    } else if (dialog.open) {
      dialog.close();
      document.documentElement.classList.remove("no-scroll");
    }

    return () => {
      document.documentElement.classList.remove("no-scroll");
    };
  }, [activeIndex]);

  useEffect(() => {
    return () => document.documentElement.classList.remove("no-scroll");
  }, []);

  const close = () => setActiveIndex(null);
  const goPrevious = () => {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex - 1 + filtered.length) % filtered.length);
  };
  const goNext = () => {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex + 1) % filtered.length);
  };

  return (
    <>
      <div className="filter-chips" role="group" aria-label="Filter gallery by category">
        {galleryCategories.map((item) => (
          <button
            key={item}
            type="button"
            className={`chip${category === item ? " is-active" : ""}`}
            onClick={() => setCategory(item)}
            aria-pressed={category === item}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="gallery-grid">
        {filtered.map((item, index) => (
          <button
            key={item.id}
            type="button"
            className="gallery-tile"
            onClick={() => setActiveIndex(index)}
            aria-label={`Open image: ${item.title} (${item.category})`}
          >
            <span className={cx("gallery-tile__inner", `gallery-tile__inner--${item.aspect}`)}>
              <Image
                src={item.image.src}
                alt={item.image.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                placeholder={item.image.blurDataURL ? "blur" : "empty"}
                blurDataURL={item.image.blurDataURL}
              />
            </span>
            <span className="gallery-tile__caption">
              <Expand aria-hidden="true" />
              {item.title}
            </span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label="Gallery image viewer"
        onClose={() => setActiveIndex(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            goPrevious();
          }
          if (event.key === "ArrowRight") {
            event.preventDefault();
            goNext();
          }
        }}
      >
        {activeItem ? (
          <>
            <div className="lightbox__top">
              <p className="lightbox__counter">
                {activeIndex !== null ? activeIndex + 1 : 0} / {filtered.length} · {activeItem.category}
              </p>
              <button type="button" className="lightbox__close" onClick={close} aria-label="Close gallery viewer">
                <X aria-hidden="true" />
              </button>
            </div>
            <div className="lightbox__stage">
              <figure className="lightbox__figure">
                <Image
                  src={activeItem.image.src}
                  alt={activeItem.image.alt}
                  fill
                  sizes="95vw"
                  placeholder={activeItem.image.blurDataURL ? "blur" : "empty"}
                  blurDataURL={activeItem.image.blurDataURL}
                />
                <figcaption className="lightbox__caption">
                  {activeItem.title} · {activeItem.category}
                </figcaption>
              </figure>
            </div>
            <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={goPrevious} aria-label="Previous image">
              <ChevronLeft aria-hidden="true" />
            </button>
            <button type="button" className="lightbox__nav lightbox__nav--next" onClick={goNext} aria-label="Next image">
              <ChevronRight aria-hidden="true" />
            </button>
          </>
        ) : null}
      </dialog>
    </>
  );
}