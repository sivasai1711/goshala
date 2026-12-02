import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { cx } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  id?: string;
  action?: {
    label: string;
    href: string;
  };
  aside?: ReactNode;
  align?: "start" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  action,
  aside,
  align = "start",
}: SectionHeadingProps) {
  return (
    <div className={cx("section-heading", align === "center" && "section-heading--center")}>
      <div className="section-heading__main">
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={id}>{title}</h2>
        {description ? <p className="lede" style={{ marginBlockStart: "1rem" }}>{description}</p> : null}
        {aside}
      </div>
      {action ? (
        <div className="section-heading__aside">
          <Link href={action.href} className="text-link">
            {action.label}
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      ) : null}
    </div>
  );
}