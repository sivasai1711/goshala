export function CowDoodle({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 160 150"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M38 59c-6-9-4-22 3-27 6 3 11 12 11 22M122 59c6-9 4-22-3-27-6 3-11 12-11 22" />
      <path d="M37 60c0-24 19-41 43-41s43 17 43 41v20c0 29-18 46-43 46S37 109 37 80V60Z" />
      <path d="M57 98c13 11 33 11 46 0" />
      <ellipse cx="61" cy="71" rx="5" ry="6" fill="currentColor" opacity=".15" />
      <ellipse cx="99" cy="71" rx="5" ry="6" fill="currentColor" opacity=".15" />
      <path d="M73 92c0-8 4-13 7-13s7 5 7 13c0 5-3 7-7 7s-7-2-7-7Z" fill="currentColor" opacity=".12" />
      <path d="M52 116c-4 10-5 18-3 25M108 116c4 10 5 18 3 25M54 131h-7M106 131h7" />
      <path d="M34 91c-7 2-11 6-12 11" opacity=".5" />
      <path d="M126 91c7 2 11 6 12 11" opacity=".5" />
    </svg>
  );
}