export type CategoryKey =
  | "ecoles"
  | "startups"
  | "investisseurs"
  | "bureaux"
  | "lieux";

export interface SubCategory {
  key: string;
  label: string;
}

export interface Category {
  key: CategoryKey;
  label: string;
  color: string;
  subCategories: SubCategory[];
}

export const TAXONOMY: Category[] = [
  {
    key: "ecoles",
    label: "Écoles",
    color: "#7dd3fc",
    subCategories: [
      { key: "ingenieur", label: "Ingénieur" },
      { key: "commerce", label: "Commerce" },
      { key: "universite", label: "Université" },
    ],
  },
  {
    key: "startups",
    label: "Startups",
    color: "#86efac",
    subCategories: [
      { key: "seed", label: "Seed" },
      { key: "scale-up", label: "Scale-up" },
      { key: "late-stage", label: "Late-stage" },
    ],
  },
  {
    key: "investisseurs",
    label: "Investisseurs",
    color: "#fde047",
    subCategories: [
      { key: "vc", label: "VC" },
      { key: "business-angels", label: "Business Angels" },
      { key: "corporate-vc", label: "Corporate VC" },
    ],
  },
  {
    key: "bureaux",
    label: "Bureaux d'entreprises",
    color: "#fca5a5",
    subCategories: [
      { key: "tech", label: "Tech" },
      { key: "conseil", label: "Conseil" },
      { key: "finance", label: "Finance" },
      { key: "autre", label: "Autre" },
    ],
  },
  {
    key: "lieux",
    label: "Lieux clés",
    color: "#d8b4fe",
    subCategories: [
      { key: "incubateur", label: "Incubateur" },
      { key: "coworking", label: "Coworking" },
      { key: "evenement", label: "Lieu d'événements" },
    ],
  },
];

export const CATEGORY_MAP: Record<CategoryKey, Category> = Object.fromEntries(
  TAXONOMY.map((c) => [c.key, c])
) as Record<CategoryKey, Category>;
