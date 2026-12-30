import {
  UtensilsCrossed,
  Gamepad2,
  Music,
  ShoppingBag,
  Wrench,
  HeartPulse,
  GraduationCap,
  Dumbbell,
  Plane,
  Sparkles,
  Palette,
  Tag,
  Percent,
  Smartphone,
  PartyPopper,
  BedDouble,
  Building2,
  Shirt,
  Car,
  Coffee,
  type LucideIcon,
} from "lucide-react";
import type { Category, Plan } from "@/types";

const SLUG_ICON_MAP: Record<string, LucideIcon> = {
  restauration: UtensilsCrossed,
  restaurants: UtensilsCrossed,
  food: UtensilsCrossed,
  cafe: Coffee,
  loisirs: Gamepad2,
  sorties: Music,
  nightlife: Music,
  shopping: ShoppingBag,
  mode: Shirt,
  services: Wrench,
  sante: HeartPulse,
  "bien-etre": Sparkles,
  beaute: Sparkles,
  wellness: Sparkles,
  education: GraduationCap,
  culture: Palette,
  sport: Dumbbell,
  voyages: Plane,
  promotions: Percent,
  promo: Percent,
  technologie: Smartphone,
  "high-tech": Smartphone,
  evenements: PartyPopper,
  events: PartyPopper,
  hebergement: BedDouble,
  hotels: BedDouble,
  immobilier: Building2,
  auto: Car,
  transport: Car,
};

const LEGACY_ID_TO_META: Record<string, { slug: string; color: string; labelFr: string; labelEn: string }> = {
  "cat-1": { slug: "restauration", color: "#E8610A", labelFr: "Restauration", labelEn: "Restaurants" },
  "cat-2": { slug: "loisirs", color: "#7C3AED", labelFr: "Loisirs", labelEn: "Leisure" },
  "cat-3": { slug: "sorties", color: "#059669", labelFr: "Sorties", labelEn: "Outings" },
  "cat-4": { slug: "shopping", color: "#DC2626", labelFr: "Shopping", labelEn: "Shopping" },
  "cat-5": { slug: "services", color: "#2563EB", labelFr: "Services", labelEn: "Services" },
  "cat-6": { slug: "sante", color: "#DB2777", labelFr: "Santé", labelEn: "Health" },
  "cat-7": { slug: "education", color: "#D97706", labelFr: "Éducation", labelEn: "Education" },
  "cat-8": { slug: "sport", color: "#0891B2", labelFr: "Sport", labelEn: "Sport" },
};

export function getCategoryIcon(slug: string): LucideIcon {
  const normalized = slug
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
  return SLUG_ICON_MAP[normalized] ?? Tag;
}

export function getCategoryLabel(cat: Category, locale: string): string {
  return locale === "en" ? cat.nom_en || cat.nom_fr : cat.nom_fr || cat.nom_en;
}

/** Résout couleur, icône Lucide et libellé d'un plan (API réelle ou mock cat-1..8).
 *  Si `preferredCategory` est fourni (filtre actif), affiche en priorité cette catégorie. */
export function resolvePlanCategoryMeta(
  plan: Pick<Plan, "categorie_id" | "category"> & {
    categories?: Category[];
    category_ids?: string[];
  },
  categories: Category[],
  locale = "fr",
  preferredCategory?: string | null
): { color: string; icon: LucideIcon; label: string; slug: string } {
  let matched: Category | null = null;

  if (preferredCategory && preferredCategory !== "all") {
    matched =
      plan.categories?.find(
        (c) => c.id === preferredCategory || c.slug === preferredCategory
      ) ??
      categories.find(
        (c) => c.id === preferredCategory || c.slug === preferredCategory
      ) ??
      null;

    if (!matched && LEGACY_ID_TO_META[preferredCategory]) {
      const legacy = LEGACY_ID_TO_META[preferredCategory];
      return {
        color: legacy.color,
        icon: getCategoryIcon(legacy.slug),
        label: locale === "en" ? legacy.labelEn : legacy.labelFr,
        slug: legacy.slug,
      };
    }
  }

  if (!matched) {
    matched =
      plan.category ??
      plan.categories?.[0] ??
      categories.find((c) => c.id === plan.categorie_id) ??
      null;
  }

  if (matched) {
    return {
      color: matched.couleur || "#E8610A",
      icon: getCategoryIcon(matched.slug),
      label: getCategoryLabel(matched, locale),
      slug: matched.slug,
    };
  }

  const legacy = LEGACY_ID_TO_META[plan.categorie_id];
  if (legacy) {
    return {
      color: legacy.color,
      icon: getCategoryIcon(legacy.slug),
      label: locale === "en" ? legacy.labelEn : legacy.labelFr,
      slug: legacy.slug,
    };
  }

  return {
    color: "#E8610A",
    icon: Tag,
    label: "Plan",
    slug: "restauration",
  };
}

