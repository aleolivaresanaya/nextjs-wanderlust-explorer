"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { Experience, ExperienceCategory } from "@/types/experience";

type FilterName = "search" | "category" | "destination";
type CategoryFilter = ExperienceCategory | "All";

interface ExperienceFilters {
  search: string;
  category: CategoryFilter;
  destination: string;
}

function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function filterExperiences(
  experiences: Experience[],
  { search, category, destination }: ExperienceFilters,
) {
  const searchRegex = new RegExp(escapeRegex(search.trim()), "i");
  const categoryQuery = category.toLocaleLowerCase();
  const destinationQuery = destination.trim().toLocaleLowerCase();

  return experiences.filter((experience) => {
    const matchesSearch = searchRegex.test(experience.title);
    const matchesCategory =
      category === "All" ||
      experience.category.toLocaleLowerCase() === categoryQuery;
    const matchesDestination =
      !destinationQuery ||
      experience.destination.toLocaleLowerCase().includes(destinationQuery);

    return matchesSearch && matchesCategory && matchesDestination;
  });
}

export function useExperiences(experiences: Experience[]) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const filters: ExperienceFilters = {
    search: searchParams.get("search") ?? "",
    category: (searchParams.get("category") as CategoryFilter | null) ?? "All",
    destination: searchParams.get("destination") ?? "",
  };
  const [filteredExperiences, setFilteredExperiences] = useState(() =>
    filterExperiences(experiences, filters),
  );

  const updateFilter = useCallback(
    (name: FilterName, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (!value || value === "All") {
        params.delete(name);
      } else {
        params.set(name, value);
      }

      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      });
    },
    [pathname, router, searchParams],
  );

  useEffect(() => {
    // Results are intentionally synchronized from the URL-derived filters in an effect.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFilteredExperiences(
      filterExperiences(experiences, {
        search: filters.search,
        category: filters.category,
        destination: filters.destination,
      }),
    );
  }, [experiences, filters.category, filters.destination, filters.search]);

  return {
    filteredExperiences,
    search: filters.search,
    category: filters.category,
    destination: filters.destination,
    setSearch: (value: string) => updateFilter("search", value),
    setCategory: (value: CategoryFilter) => updateFilter("category", value),
    setDestination: (value: string) => updateFilter("destination", value),
  };
}
