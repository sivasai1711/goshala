"use client";

import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { Testimonial } from "@/types";

interface TestimonialSliderProps {
  testimonials: Testimonial[];
}

export function TestimonialSlider({ testimonials }: TestimonialSliderProps) {
  const [index, setIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const active = testimonials[index];

  if (!active) return null;

  const goPrevious = () => setIndex((current) => (current - 1 + testimonials.length) % testimonials.length);
  const goNext = () => setIndex((current) => (current + 1) % testimonials.length);

  return (
    <LazyMotion features={domAnimation} strict>
      <div
        className="testimonial-slider"
        role="region"
        aria-roledescription="carousel"
        aria-label="What our supporters say"
      >
        <div className="testimonial-slider__media">
          <m.div
            key={active.id}
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            style={{ position: "absolute", inset: 0 }}
          >
            <Image
              src={active.image.src}
              alt={active.image.alt}
              fill
              sizes="(max-width: 900px) 100vw, 36vw"
              placeholder={active.image.blurDataURL ? "blur" : "empty"}
              blurDataURL={active.image.blurDataURL}
            />
          </m.div>
          <span className="testimonial-slider__quote-mark" aria-hidden="true">
            <Quote />
          </span>
        </div>

        <div className="testimonial-slider__content">
          <div aria-live="polite" aria-atomic="true">
            <m.blockquote
              key={active.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="testimonial-slider__text"
            >
              “{active.quote}”
              <footer className="testimonial-slider__meta">
                <span className="testimonial-slider__avatar">
                  <Image src={active.image.src} alt="" fill sizes="46px" />
                </span>
                <div>
                  <cite className="testimonial-slider__name">{active.name}</cite>
                  <p className="testimonial-slider__role">
                    {active.role} · {active.location}
                  </p>
                </div>
              </footer>
            </m.blockquote>
          </div>

          <div className="testimonial-slider__controls">
            <div
              className="testimonial-slider__progress"
              role="group"
              aria-label={`Testimonial ${index + 1} of ${testimonials.length}`}
            >
              {testimonials.map((testimonial, dotIndex) => (
                <span
                  key={testimonial.id}
                  className={`testimonial-slider__dot${dotIndex === index ? " is-active" : ""}`}
                  aria-hidden="true"
                />
              ))}
            </div>
            <div className="testimonial-slider__arrows">
              <button type="button" className="testimonial-slider__arrow" onClick={goPrevious} aria-label="Previous testimonial">
                <ChevronLeft aria-hidden="true" />
              </button>
              <button type="button" className="testimonial-slider__arrow" onClick={goNext} aria-label="Next testimonial">
                <ChevronRight aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </LazyMotion>
  );
}