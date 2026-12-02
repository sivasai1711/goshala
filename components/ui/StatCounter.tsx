"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface StatCounterProps {
  value: number;
  label: string;
  prefix?: string;
  suffix?: string;
  detail?: string;
}

const numberFormatter = new Intl.NumberFormat("en-IN");

export function StatCounter({ value, label, prefix, suffix, detail }: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(prefersReducedMotion ? value : 0);

  useEffect(() => {
    if (!isInView || prefersReducedMotion) return;

    let frame = 0;
    const duration = 1500;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(value * eased));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isInView, prefersReducedMotion, value]);

  return (
    <div className="stat-counter" ref={ref}>
      <p className="stat-counter__value" aria-hidden="true">
        {prefix}
        {numberFormatter.format(displayValue)}
        {suffix}
      </p>
      <span className="sr-only">
        {prefix}
        {numberFormatter.format(value)}
        {suffix} {label}
      </span>
      <p className="stat-counter__label">{label}</p>
      {detail ? <p className="stat-counter__detail">{detail}</p> : null}
    </div>
  );
}