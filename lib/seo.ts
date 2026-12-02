import type { Metadata } from "next";
import { images } from "@/data/images";
import { siteConfig } from "@/lib/site";
import type { ImageAsset } from "@/types";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: ImageAsset;
  type?: "website" | "article";
  noIndex?: boolean;
}

export function createPageMetadata({
  title,
  description,
  path,
  image,
  type = "website",
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const canonical = path === "/" ? siteConfig.url : `${siteConfig.url}${path}`;
  const socialImage = image ?? images.og;

  return {
    title,
    description,
    alternates: { canonical },
    robots: noIndex ? { index: false, follow: true } : undefined,
    openGraph: {
      type,
      siteName: siteConfig.name,
      title,
      description,
      url: canonical,
      locale: siteConfig.locale,
      images: [
        {
          url: socialImage.src,
          alt: socialImage.alt,
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImage.src],
    },
  };
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "NGO",
  name: siteConfig.name,
  alternateName: siteConfig.nameHindi,
  url: siteConfig.url,
  logo: `${siteConfig.url}/icon.svg`,
  description: siteConfig.description,
  foundingDate: String(siteConfig.foundingYear),
  email: siteConfig.contact.email,
  telephone: siteConfig.contact.phoneDisplay,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${siteConfig.contact.address.line1}, ${siteConfig.contact.address.line2}`,
    addressLocality: siteConfig.contact.address.city,
    addressRegion: siteConfig.contact.address.state,
    postalCode: siteConfig.contact.address.postalCode,
    addressCountry: "IN",
  },
  areaServed: {
    "@type": "AdministrativeArea",
    name: "Hyderabad, Telangana",
  },
  sameAs: [
    siteConfig.social.instagram,
    siteConfig.social.facebook,
    siteConfig.social.youtube,
    siteConfig.social.linkedin,
  ],
  knowsAbout: ["Cow protection", "Gau Seva", "Animal rescue", "Panchagavya"],
};