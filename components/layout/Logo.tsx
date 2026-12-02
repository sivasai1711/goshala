import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function Logo() {
  return (
    <Link href="/" className="brand">
      <span className="brand__mark" aria-hidden="true">
        गौ
      </span>
      <span className="brand__text">
        <span className="brand__name">{siteConfig.name}</span>
        <span className="brand__sub">Cow sanctuary · Hyderabad</span>
      </span>
      <span className="sr-only"> — home</span>
    </Link>
  );
}