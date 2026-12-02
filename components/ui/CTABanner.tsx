import { ArrowRight, HeartHandshake } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Ornament } from "@/components/ui/Ornament";
import type { ImageAsset } from "@/types";

interface CTABannerProps {
  eyebrow?: string;
  title: string;
  description: string;
  image: ImageAsset;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CTABanner({
  eyebrow = "Give with confidence",
  title,
  description,
  image,
  primaryLabel = "Donate now",
  primaryHref = "/donate",
  secondaryLabel = "Adopt a cow",
  secondaryHref = "/adopt",
}: CTABannerProps) {
  return (
    <section className="section cta-section" aria-labelledby="cta-heading">
      <div className="container">
        <div className="cta-banner">
          <div className="cta-banner__media">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 900px) 100vw, 40vw"
              placeholder={image.blurDataURL ? "blur" : "empty"}
              blurDataURL={image.blurDataURL}
            />
          </div>
          <div className="cta-banner__body">
            <Ornament className="ornament cta-banner__ornament" />
            <p className="eyebrow">{eyebrow}</p>
            <h2 id="cta-heading">{title}</h2>
            <p>{description}</p>
            <div className="cta-banner__actions">
              <Link href={primaryHref} className="btn btn--primary btn--lg">
                <HeartHandshake aria-hidden="true" />
                {primaryLabel}
              </Link>
              <Link href={secondaryHref} className="btn btn--cream btn--lg">
                {secondaryLabel}
                <ArrowRight aria-hidden="true" />
              </Link>
            </div>
            <p className="cta-banner__note">
              80G receipts for eligible Indian donors · Monthly giving can be cancelled anytime
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}