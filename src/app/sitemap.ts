import type { MetadataRoute } from "next";
import { rajasthanDestinations } from "@/lib/content/destinations";
import { blogPosts } from "@/lib/content/blog";

export const dynamic = "force-static";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://wedding-flora.web.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/about/director",
    "/services",
    "/services/full-service",
    "/destinations",
    "/working-process",
    "/gallery",
    "/gallery/photos",
    "/gallery/videos",
    "/celebrations",
    "/blog",
    "/contact",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/services" || route === "/destinations" ? 0.9 : 0.8,
  }));

  const cityEntries: MetadataRoute.Sitemap = rajasthanDestinations.map((city) => ({
    url: `${BASE_URL}/destinations/${city.id}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const blogEntries: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...staticEntries, ...cityEntries, ...blogEntries];
}
