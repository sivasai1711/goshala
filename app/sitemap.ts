import type { MetadataRoute } from "next";
import { cows } from "@/data/cows";
import { events } from "@/data/events";
import { posts } from "@/data/posts";
import { siteConfig } from "@/lib/site";

const lastModified = new Date("2026-11-30T00:00:00+05:30");

const staticRoutes: Array<{ path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }> = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" },
  { path: "/our-work", priority: 0.8, changeFrequency: "monthly" },
  { path: "/cows", priority: 0.9, changeFrequency: "weekly" },
  { path: "/adopt", priority: 0.95, changeFrequency: "monthly" },
  { path: "/donate", priority: 0.95, changeFrequency: "monthly" },
  { path: "/volunteer", priority: 0.8, changeFrequency: "monthly" },
  { path: "/products", priority: 0.7, changeFrequency: "monthly" },
  { path: "/events", priority: 0.75, changeFrequency: "weekly" },
  { path: "/gallery", priority: 0.6, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.75, changeFrequency: "weekly" },
  { path: "/transparency", priority: 0.7, changeFrequency: "monthly" },
  { path: "/visit", priority: 0.75, changeFrequency: "yearly" },
  { path: "/faq", priority: 0.6, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.7, changeFrequency: "yearly" },
  { path: "/privacy-policy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.2, changeFrequency: "yearly" },
  { path: "/refund-policy", priority: 0.2, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries = staticRoutes.map((route) => ({
    url: route.path === "/" ? siteConfig.url : `${siteConfig.url}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const cowEntries = cows.map((cow) => ({
    url: `${siteConfig.url}/cows/${cow.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const eventEntries = events.map((event) => ({
    url: `${siteConfig.url}/events/${event.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const postEntries = posts.map((post) => ({
    url: `${siteConfig.url}/blog/${post.slug}`,
    lastModified: new Date(`${post.date}T09:00:00+05:30`),
    changeFrequency: "yearly" as const,
    priority: 0.65,
  }));

  return [...staticEntries, ...cowEntries, ...eventEntries, ...postEntries];
}