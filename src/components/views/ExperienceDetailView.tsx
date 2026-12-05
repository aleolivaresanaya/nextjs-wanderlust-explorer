"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect } from "react";
import { experiences } from "@/data/experiences";
import type { FavoriteProps } from "@/types/favorites";

export default function ExperienceDetailView({
  favoriteIds,
  onToggleFavorite,
}: FavoriteProps) {
  const params = useParams<{ id: string }>();
  const experience = experiences.find((item) => item.id === params.id);

  useEffect(() => {
    document.title = experience
      ? `${experience.title} | Wanderlust Explorer`
      : "Experiencia no encontrada | Wanderlust Explorer";
  }, [experience]);

  if (!experience) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-3xl font-bold text-stone-900">
          Experiencia no encontrada
        </h1>
        <Link href="/experiences" className="mt-5 inline-block text-emerald-700">
          Volver a explorar
        </Link>
      </div>
    );
  }

  const isFavorite = favoriteIds.includes(experience.id);

  return (
    <article className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-2 lg:px-8">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={experience.imageUrl}
        alt={experience.title}
        className="h-[420px] w-full rounded-3xl object-cover"
      />
      <div className="flex flex-col justify-center">
        <Link
          href="/experiences"
          className="mb-6 w-fit text-sm font-semibold text-emerald-700 hover:text-emerald-900"
        >
          ← Volver a experiencias
        </Link>
        <p className="font-semibold uppercase tracking-wide text-emerald-700">
          {experience.category}
        </p>
        <h1 className="mt-2 text-4xl font-bold text-stone-900">
          {experience.title}
        </h1>
        <p className="mt-4 text-lg text-stone-600">{experience.description}</p>
        <dl className="mt-8 grid grid-cols-2 gap-4 text-stone-700">
          <div>
            <dt className="text-sm text-stone-500">Destino</dt>
            <dd className="font-semibold">{experience.destination}</dd>
          </div>
          <div>
            <dt className="text-sm text-stone-500">Valoración</dt>
            <dd className="font-semibold">★ {experience.rating.toFixed(1)}</dd>
          </div>
        </dl>
        <div className="mt-8 flex items-center gap-4">
          <span className="text-2xl font-bold text-stone-900">
            ${experience.price}
          </span>
          <button
            type="button"
            onClick={() => onToggleFavorite(experience.id)}
            aria-pressed={isFavorite}
            className={`rounded-full px-5 py-3 font-semibold transition ${
              isFavorite
                ? "bg-rose-100 text-rose-700 hover:bg-rose-200"
                : "bg-emerald-700 text-white hover:bg-emerald-800"
            }`}
          >
            {isFavorite ? "Quitar de favoritos" : "Agregar a favoritos"}
          </button>
        </div>
      </div>
    </article>
  );
}
