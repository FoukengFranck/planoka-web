import type { Metadata } from "next";

/** Source unique de l'URL publique du site (sans slash final). */
export const SITE_URL = (process.env.NEXT_PUBLIC_APP_URL || "https://planoka.app").replace(/\/+$/, "");
export const SITE_NAME = "Planoka";
export const LOCALES = ["fr", "en"] as const;
export const DEFAULT_LOCALE = "fr";

type PageMetadataInput = {
  locale: string;
  /** Chemin sans la langue : "" pour l'accueil, "/plans", "/privacy"… */
  path: string;
  title: string;
  description: string;
  /** true : le titre est utilisé tel quel, sans le suffixe « | Planoka ». */
  absoluteTitle?: boolean;
};

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  absoluteTitle = false,
}: PageMetadataInput): Metadata {
  const url = `/${locale}${path}`;
  // Image générée par app/[locale]/opengraph-image.tsx
  const image = { url: `/${locale}/opengraph-image`, width: 1200, height: 630, alt: SITE_NAME };

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      languages: {
        fr: `/fr${path}`,
        en: `/en${path}`,
        "x-default": `/${DEFAULT_LOCALE}${path}`,
      },
    },
    // Next.js remplace tout l'objet openGraph d'un parent : il doit être complet ici.
    openGraph: {
      type: "website",
      url,
      siteName: SITE_NAME,
      locale: locale === "en" ? "en_US" : "fr_CM",
      title,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}