"use client";

import { ArrowUpRight, Check, MessageCircle, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ProductCard } from "@/components/products/ProductCard";
import { formatINR, whatsappHref } from "@/lib/site";
import { productCategories, products } from "@/data/products";
import type { Product, ProductCategory } from "@/types";

export function ProductsExplorer() {
  const [category, setCategory] = useState<ProductCategory | "All">("All");
  const [selected, setSelected] = useState<Product | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const filtered = products.filter((product) => category === "All" || product.category === category);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selected && !dialog.open) {
      dialog.showModal();
      document.documentElement.classList.add("no-scroll");
      return () => {
        document.documentElement.classList.remove("no-scroll");
      };
    }

    if (!selected && dialog.open) {
      dialog.close();
    }

    return () => {
      document.documentElement.classList.remove("no-scroll");
    };
  }, [selected]);

  useEffect(() => {
    return () => document.documentElement.classList.remove("no-scroll");
  }, []);

  return (
    <>
      <div className="filter-chips" role="group" aria-label="Filter products by category">
        {productCategories.map((item) => (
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

      <div className="results-row">
        <p>
          Showing <strong>{filtered.length}</strong> {filtered.length === 1 ? "product" : "products"}
          {category !== "All" ? ` in ${category}` : " from the goshala"}
        </p>
        <p>Enquire on WhatsApp for availability · no online checkout</p>
      </div>

      <div className="product-grid">
        {filtered.map((product) => (
          <ProductCard key={product.slug} product={product} onSelect={setSelected} />
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="modal product-modal"
        aria-labelledby="product-modal-title"
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) setSelected(null);
        }}
      >
        {selected ? (
          <div className="product-modal__grid">
            <div className="product-modal__media">
              <Image
                src={selected.image.src}
                alt={selected.image.alt}
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                placeholder={selected.image.blurDataURL ? "blur" : "empty"}
                blurDataURL={selected.image.blurDataURL}
              />
            </div>
            <div className="product-modal__body">
              <div className="product-modal__top">
                <div>
                  <span className="tag tag--saffron">{selected.category}</span>
                  <h2 className="product-modal__title" id="product-modal-title" style={{ marginBlockStart: "0.6rem" }}>
                    {selected.name}
                  </h2>
                  <p className="product-modal__price">
                    {formatINR(selected.price)} <span>{selected.unit}</span>
                  </p>
                </div>
                <button
                  type="button"
                  className="modal__close"
                  onClick={() => setSelected(null)}
                  aria-label="Close product details"
                >
                  <X aria-hidden="true" />
                </button>
              </div>

              <p className="product-modal__desc">{selected.description}</p>

              <ul className="product-modal__list">
                {selected.benefits.map((benefit) => (
                  <li key={benefit}>
                    <Check aria-hidden="true" />
                    {benefit}
                  </li>
                ))}
              </ul>

              <div className="product-modal__meta">
                <p><strong>Ingredients:</strong> {selected.ingredients}</p>
                <p><strong>How to use:</strong> {selected.usage}</p>
              </div>

              <p className="form__note">
                This is a demonstration catalogue. Prices are indicative and no online payment is
                accepted. Enquire on WhatsApp for current availability and delivery options.
              </p>

              <div className="product-modal__actions">
                <a
                  className="btn btn--primary"
                  href={whatsappHref(`Namaste! I would like to enquire about ${selected.name} (${selected.unit}) from ${formatINR(selected.price)}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle aria-hidden="true" />
                  Enquire on WhatsApp
                </a>
                <button type="button" className="btn btn--ghost" onClick={() => setSelected(null)}>
                  Continue browsing
                  <ArrowUpRight aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}