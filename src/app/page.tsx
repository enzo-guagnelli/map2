"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import FilterPanel from "@/components/FilterPanel";
import { TAXONOMY, type CategoryKey } from "@/data/taxonomy";
import placesData from "@/data/places.json";
import type { Place } from "@/data/types";

const MapView = dynamic(() => import("@/components/MapView"), {
  ssr: false,
});

const ALL_KEYS = TAXONOMY.flatMap((c) => [
  c.key as string,
  ...c.subCategories.map((s) => s.key),
]);

export default function Home() {
  const [selected, setSelected] = useState<Set<string>>(new Set(ALL_KEYS));
  const places = placesData as Place[];

  const toggleCategory = (key: CategoryKey) => {
    setSelected((prev) => {
      const next = new Set(prev);
      const category = TAXONOMY.find((c) => c.key === key)!;
      const subKeys = category.subCategories.map((s) => s.key);
      const isSelected = next.has(key);
      if (isSelected) {
        next.delete(key);
        subKeys.forEach((k) => next.delete(k));
      } else {
        next.add(key);
        subKeys.forEach((k) => next.add(k));
      }
      return next;
    });
  };

  const toggleSub = (subKey: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(subKey)) {
        next.delete(subKey);
      } else {
        next.add(subKey);
      }
      const category = TAXONOMY.find((c) =>
        c.subCategories.some((s) => s.key === subKey)
      )!;
      const allSubsSelected = category.subCategories.every((s) =>
        next.has(s.key)
      );
      if (allSubsSelected) {
        next.add(category.key);
      } else {
        next.delete(category.key);
      }
      return next;
    });
  };

  const filteredPlaces = useMemo(
    () => places.filter((p) => selected.has(p.sousCategorie)),
    [places, selected]
  );

  return (
    <div className="relative h-dvh w-dvw overflow-hidden bg-neutral-950">
      <MapView places={filteredPlaces} />
      <FilterPanel
        selected={selected}
        onToggleCategory={toggleCategory}
        onToggleSub={toggleSub}
      />
      <div className="pointer-events-none absolute left-4 top-4 z-[1000] rounded-xl border border-neutral-800 bg-neutral-950/95 px-4 py-2.5 backdrop-blur">
        <p className="text-sm font-medium text-neutral-100">
          Écosystème Paris
        </p>
        <p className="text-xs text-neutral-500">
          {filteredPlaces.length} lieu{filteredPlaces.length > 1 ? "x" : ""}
        </p>
      </div>
    </div>
  );
}
