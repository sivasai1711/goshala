import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  Heart,
  HeartHandshake,
  ShieldCheck,
  Sprout,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Ornament } from "@/components/ui/Ornament";
import { images } from "@/data/images";

const trustPoints = [
  { icon: ShieldCheck, label: "80G & 12A details published" },
  { icon: BadgeCheck, label: "Independent audit each year" },
  { icon: Sprout, label: "94% spent on animal care" },
];

export function Hero() {
  return (
    <section className="home-hero">
      <div className="container home-hero__inner">
        <div className="hero__copy">
          <p className="hero__eyebrow">
            <span className="hero__eyebrow-mark" aria-hidden="true">
              <HeartHandshake />
            </span>
            Since 2014 · A cow sanctuary near Hyderabad
          </p>
          <h1 className="hero__title">
            <span className="hero__title-line">Every Cow Deserves</span>
            <span className="hero__title-line">
              <em>Love,</em> Shelter
            </span>
            <span className="hero__title-line">and Care.</span>
          </h1>
          <p className="hero__lede">
            We give rescued, abandoned and elderly cows a safe home for life — and the daily care
            that a safe home actually requires. This is <span className="deva">गौ सेवा</span>:
            ordinary mornings, kept faithfully.
          </p>
          <div className="hero__actions">
            <Link href="/donate" className="btn btn--primary btn--lg">
              <Heart aria-hidden="true" />
              Donate now
            </Link>
            <Link href="/adopt" className="btn btn--secondary btn--lg">
              Adopt a cow
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
          <div className="hero__proof">
            {trustPoints.map(({ icon: Icon, label }) => (
              <span key={label}>
                <Icon aria-hidden="true" />
                {label}
              </span>
            ))}
          </div>
        </div>

        <div className="hero__visual">
          <Ornament className="ornament ornament--top-right" />
          <figure className="hero__figure">
            <Image
              src={images.hero.src}
              alt={images.hero.alt}
              fill
              priority
              sizes="(max-width: 928px) 92vw, 44vw"
              placeholder={images.hero.blurDataURL ? "blur" : "empty"}
              blurDataURL={images.hero.blurDataURL}
            />
          </figure>
          <div className="hero__seal" aria-hidden="true">
            <div>
              <span>12</span>
              <small>years of seva</small>
            </div>
          </div>
          <div className="hero__floating">
            <p className="hero__floating-label">
              <CalendarDays aria-hidden="true" />
              Today at the goshala
            </p>
            <strong>124 cows are home.</strong>
            <p>Fodder cut, water changed, evening mash served. Every single day.</p>
          </div>
          <Sprout className="hero__sprig" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}