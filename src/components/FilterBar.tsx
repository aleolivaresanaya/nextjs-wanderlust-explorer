"use client";

import type { ExperienceCategory } from "@/types/experience";

type CategoryFilter = ExperienceCategory | "All";

interface FilterBarProps {
  category: CategoryFilter;
  destination: string;
  onCategoryChange: (category: CategoryFilter) => void;
  onDestinationChange: (destination: string) => void;
}

const categories: CategoryFilter[] = [
  "All",
  "Adventure",
  "Culture",
  "Food",
  "Wellness",
  "Nature",
];

export default function FilterBar({
  category,
  destination,
  onCategoryChange,
  onDestinationChange,
}: FilterBarProps) {
  const hasFilters = category !== "All" || destination !== "";

  const clearFilters = () => {
    onCategoryChange("All");
    onDestinationChange("");
  };

  return (
    <div className="grid gap-4 md:grid-cols-[1fr_1fr_auto] md:items-end">
      <label className="flex flex-col gap-1 text-sm font-medium text-stone-700">
        Categoría
        <select
          value={category}
          onChange={(event) =>
            onCategoryChange(event.target.value as CategoryFilter)
          }
          className="rounded-xl border border-stone-300 bg-white px-3 py-2.5 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item === "All" ? "Todas" : item}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1 text-sm font-medium text-stone-700">
        Destino
        <input
          type="search"
          value={destination}
          onChange={(event) => onDestinationChange(event.target.value)}
          placeholder="Ciudad o país..."
          className="rounded-xl border border-stone-300 px-3 py-2.5 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
        />
      </label>

      <button
        type="button"
        onClick={clearFilters}
        disabled={!hasFilters}
        className="h-[42px] rounded-xl border border-stone-300 px-4 text-sm font-semibold text-stone-700 transition hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Limpiar filtros
      </button>
    </div>
  );
}
