import type { MetadataRoute } from "next";
import { LOCALES, SITE_URL } from "@/lib/seo";

const PRIVATE_PATHS = ["/profile", "/notifications", "/onboarding", "/sign-in", "/sign-up", "/plans/new"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: LOCALES.flatMap((locale) => PRIVATE_PATHS.map((path) => `/${locale}${path}`)),
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}