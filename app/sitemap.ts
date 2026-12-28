import type { MetadataRoute } from "next";
import { LOCALES, SITE_URL } from "@/lib/seo";

const PUBLIC_PATHS = ["", "/plans", "/explore", "/reels", "/privacy", "/terms", "/community-rules"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLIC_PATHS.flatMap((path) =>
    LOCALES.map((locale) => ({
      url: `${SITE_URL}/${locale}${path}`,
      alternates: {
        languages: {
          fr: `${SITE_URL}/fr${path}`,
          en: `${SITE_URL}/en${path}`,
        },
      },
    })),
  );
}