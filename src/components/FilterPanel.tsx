"use client";

import { useState } from "react";
import { TAXONOMY, type CategoryKey } from "@/data/taxonomy";

interface FilterPanelProps {
  selected: Set<string>;
  onToggleCategory: (key: CategoryKey) => void;
  onToggleSub: (subKey: string) => void;
}

export default function FilterPanel({
  selected,
  onToggleCategory,
  onToggleSub,
}: FilterPanelProps) {
  const [open, setOpen] = useState(true);

  return (
    <div className="absolute right-4 top-4 z-[1000] w-72 max-w-[85vw] rounded-xl border border-neutral-800 bg-neutral-950/95 p-3 shadow-none backdrop-blur">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between text-left text-sm font-medium text-neutral-200"
      >
        <span>Filtres</span>
        <span className="text-neutral-500">{open ? "−" : "+"}</span>
      </button>

      {open && (
        <div className="mt-3 max-h-[70vh] space-y-4 overflow-y-auto pr-1">
          {TAXONOMY.map((category) => {
            const categoryChecked = selected.has(category.key);
            return (
              <div key={category.key}>
                <label className="flex cursor-pointer items-center gap-2 text-sm text-neutral-100">
                  <input
                    type="checkbox"
                    checked={categoryChecked}
                    onChange={() => onToggleCategory(category.key)}
                    className="h-3.5 w-3.5 accent-neutral-100"
                  />
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: category.color }}
                  />
                  {category.label}
                </label>
                <div className="ml-5 mt-1.5 space-y-1.5">
                  {category.subCategories.map((sub) => (
                    <label
                      key={sub.key}
                      className="flex cursor-pointer items-center gap-2 text-xs text-neutral-400"
                    >
                      <input
                        type="checkbox"
                        checked={selected.has(sub.key)}
                        onChange={() => onToggleSub(sub.key)}
                        className="h-3 w-3 accent-neutral-400"
                      />
                      {sub.label}
                    </label>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
