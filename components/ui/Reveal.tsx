import type { CSSProperties, ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Progressive fade-up on scroll using CSS scroll-driven animations.
 * In browsers without support, content is visible immediately.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const classes = className ? `reveal ${className}` : "reveal";
  const style: CSSProperties = delay > 0 ? { animationDelay: `${delay}s` } : {};

  return (
    <div className={classes} style={style}>
      {children}
    </div>
  );
}