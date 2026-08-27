import type { CategoryKey } from "./taxonomy";

export interface Place {
  id: string;
  nom: string;
  categorie: CategoryKey;
  sousCategorie: string;
  adresse: string;
  latitude: number;
  longitude: number;
  linkedin?: string;
  logo?: string;
}
