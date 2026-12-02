import type { ReactNode } from "react";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/ui/Breadcrumbs";
import { cx } from "@/lib/utils";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs?: BreadcrumbItem[];
  aside?: ReactNode;
  actions?: ReactNode;
  center?: boolean;
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  aside,
  actions,
  center = false,
}: PageHeroProps) {
  return (
    <section className={cx("page-hero", center && "page-hero--center")} aria-labelledby="page-title">
      <div className="container page-hero__inner">
        <div className="page-hero__copy">
          {breadcrumbs ? <Breadcrumbs items={breadcrumbs} /> : null}
          <p className="eyebrow" style={{ marginBlockStart: breadcrumbs ? "1.5rem" : undefined }}>
            {eyebrow}
          </p>
          <h1 className="title-xl" id="page-title">
            {title}
          </h1>
          <p className="lede" style={{ marginBlockStart: "1.2rem" }}>
            {description}
          </p>
          {actions ? <div className="hero__actions">{actions}</div> : null}
        </div>
        {aside ? <div className="page-hero__aside">{aside}</div> : null}
      </div>
    </section>
  );
}