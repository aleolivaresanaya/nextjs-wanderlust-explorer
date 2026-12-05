"use client";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor="experience-search" className="text-sm font-medium text-stone-700">
        Buscar
      </label>
      <div className="relative">
        <input
          id="experience-search"
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Busca por título..."
          className="w-full rounded-xl border border-stone-300 bg-white py-2.5 pl-3 pr-20 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="absolute inset-y-0 right-2 my-auto h-8 rounded-lg px-2 text-sm font-medium text-stone-500 hover:bg-stone-100 hover:text-stone-900"
          >
            Limpiar
          </button>
        )}
      </div>
    </div>
  );
}
