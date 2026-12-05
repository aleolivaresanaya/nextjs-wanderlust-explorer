"use client";

import ExperienceCard from "@/components/ExperienceCard";
import FilterBar from "@/components/FilterBar";
import SearchBar from "@/components/SearchBar";
import { experiences } from "@/data/experiences";
import { useExperiences } from "@/hooks/useExperiences";
import type { FavoriteProps } from "@/types/favorites";

export default function ExperiencesView(props: FavoriteProps) {
  const {
    filteredExperiences,
    search,
    category,
    destination,
    setSearch,
    setCategory,
    setDestination,
  } = useExperiences(experiences);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-stone-900">
        Explorar experiencias
      </h1>
      <p className="mt-2 text-stone-600">
        Descubre actividades seleccionadas alrededor del mundo.
      </p>

      <div className="mt-6 space-y-4 rounded-2xl bg-white p-4 shadow-sm sm:p-6">
        <SearchBar value={search} onChange={setSearch} />
        <FilterBar
          category={category}
          destination={destination}
          onCategoryChange={setCategory}
          onDestinationChange={setDestination}
        />
      </div>

      <p className="mt-5 text-sm text-stone-500">
        {filteredExperiences.length} experiencias encontradas
      </p>

      {filteredExperiences.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredExperiences.map((experience) => (
            <ExperienceCard
              key={experience.id}
              experience={experience}
              {...props}
            />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center text-lg font-medium text-stone-600">
          No se encontraron resultados
        </div>
      )}
    </div>
  );
}
