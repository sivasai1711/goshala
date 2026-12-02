"use client";

import dynamic from "next/dynamic";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { testimonials } from "@/data/testimonials";

const TestimonialSlider = dynamic(
  () => import("@/components/home/TestimonialSlider").then((module) => module.TestimonialSlider),
  { ssr: false },
);

function StaticTestimonial() {
  const first = testimonials[0];
  if (!first) return null;

  return (
    <div className="testimonial-slider">
      <div className="testimonial-slider__media">
        <Image
          src={first.image.src}
          alt={first.image.alt}
          fill
          sizes="(max-width: 900px) 100vw, 36vw"
          placeholder={first.image.blurDataURL ? "blur" : "empty"}
          blurDataURL={first.image.blurDataURL}
        />
        <span className="testimonial-slider__quote-mark" aria-hidden="true">
          <Quote />
        </span>
      </div>
      <div className="testimonial-slider__content">
        <blockquote className="testimonial-slider__text">
          “{first.quote}”
          <footer className="testimonial-slider__meta">
            <span className="testimonial-slider__avatar">
              <Image src={first.image.src} alt="" fill sizes="46px" />
            </span>
            <div>
              <cite className="testimonial-slider__name">{first.name}</cite>
              <p className="testimonial-slider__role">
                {first.role} · {first.location}
              </p>
            </div>
          </footer>
        </blockquote>
        <div className="testimonial-slider__controls" aria-hidden="true">
          <div className="testimonial-slider__progress">
            {testimonials.map((testimonial, index) => (
              <span
                key={testimonial.id}
                className={`testimonial-slider__dot${index === 0 ? " is-active" : ""}`}
              />
            ))}
          </div>
          <div className="testimonial-slider__arrows">
            <span className="testimonial-slider__arrow">
              <ChevronLeft />
            </span>
            <span className="testimonial-slider__arrow">
              <ChevronRight />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Defers the Framer Motion carousel bundle until the testimonial section is near
 * the viewport. The first testimonial is server-rendered as a visually complete,
 * non-interactive fallback, so content and layout are available without JS.
 */
export function DeferredTestimonial() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (shouldLoad) return;

    const element = containerRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [shouldLoad]);

  return <div ref={containerRef}>{shouldLoad ? <TestimonialSlider testimonials={testimonials} /> : <StaticTestimonial />}</div>;
}