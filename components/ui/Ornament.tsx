interface OrnamentProps {
  className?: string;
}

/** A small line-art mandala used as a recurring brand motif. */
export function Ornament({ className }: OrnamentProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 160 160"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="80" cy="80" r="64" opacity=".55" />
      <circle cx="80" cy="80" r="48" opacity=".35" strokeDasharray="2 7" />
      <circle cx="80" cy="80" r="7" />
      {Array.from({ length: 12 }).map((_, index) => (
        <path
          key={index}
          d="M80 73c-10-9-10-22 0-31 10 9 10 22 0 31Z"
          transform={`rotate(${index * 30} 80 80)`}
          opacity={index % 2 === 0 ? ".8" : ".45"}
        />
      ))}
      {Array.from({ length: 8 }).map((_, index) => (
        <circle
          key={`dot-${index}`}
          cx="80"
          cy="28"
          r="1.6"
          fill="currentColor"
          stroke="none"
          transform={`rotate(${index * 45 + 22.5} 80 80)`}
        />
      ))}
    </svg>
  );
}

/** A fine lotus divider used between long-form content blocks. */
export function LotusDivider() {
  return (
    <div className="divider-ornament" aria-hidden="true">
      <svg viewBox="0 0 40 28" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M20 24C14 20 8 17 8 11c5 0 9 3 12 8" />
        <path d="M20 24c6-4 12-7 12-13-5 0-9 3-12 8" />
        <path d="M20 24c-3-5-3-11 0-18 3 7 3 13 0 18Z" />
        <path d="M7 22c5-1 10 0 13 2 3-2 8-3 13-2" />
      </svg>
    </div>
  );
}