# Écosystème Paris

Carte interactive de l'écosystème corporate/startup parisien (écoles, startups, investisseurs, bureaux, lieux clés).

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS
- Leaflet / react-leaflet pour la carte (fond de carte CARTO dark, pas de clé API requise)
- Données stockées dans `src/data/places.json`

## Développement

```bash
npm install
npm run dev
```

## Structure des données

Chaque lieu suit ce schéma (`src/data/types.ts`) :

```ts
{
  id: string;
  nom: string;
  categorie: "ecoles" | "startups" | "investisseurs" | "bureaux" | "lieux";
  sousCategorie: string; // voir src/data/taxonomy.ts
  adresse: string;
  latitude: number;
  longitude: number;
  linkedin?: string;
  logo?: string; // URL
}
```

La taxonomie des catégories/sous-catégories est définie dans `src/data/taxonomy.ts`.

## Importer un CSV

Convertir le CSV en JSON respectant le schéma ci-dessus et remplacer `src/data/places.json`. Les colonnes attendues : `nom, categorie, sousCategorie, adresse, latitude, longitude, linkedin, logo`.
