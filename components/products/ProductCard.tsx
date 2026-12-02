"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { formatINR } from "@/lib/site";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
}

export function ProductCard({ product, onSelect }: ProductCardProps) {
  return (
    <article className="product-card">
      <div className="product-card__media">
        <Image
          src={product.image.src}
          alt={product.image.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          placeholder={product.image.blurDataURL ? "blur" : "empty"}
          blurDataURL={product.image.blurDataURL}
        />
        {product.badge ? <span className="tag tag--saffron product-card__badge">{product.badge}</span> : null}
      </div>
      <div className="product-card__body">
        <p className="product-card__category">{product.category}</p>
        <h3 className="product-card__title">{product.name}</h3>
        <p className="product-card__tagline">{product.tagline}</p>
        <div className="product-card__footer">
          <p className="product-card__price">
            {formatINR(product.price)}
            <small>{product.unit}</small>
          </p>
          <button
            type="button"
            className="product-card__action"
            onClick={() => onSelect(product)}
            aria-haspopup="dialog"
            aria-label={`View details for ${product.name}`}
          >
            Details
            <ArrowUpRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}