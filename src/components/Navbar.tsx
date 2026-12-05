"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavbarProps {
  favoriteIds: string[];
}

const links = [
  { href: "/", label: "Home" },
  { href: "/experiences", label: "Explorar" },
  { href: "/favorites", label: "Favoritos" },
  { href: "/profile", label: "Perfil" },
];

export default function Navbar({ favoriteIds }: NavbarProps) {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-white/95 backdrop-blur">
      <nav
        className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
        aria-label="Navegación principal"
      >
        <Link href="/" className="shrink-0 text-lg font-bold text-emerald-800">
          Wanderlust
        </Link>

        <ul className="flex items-center gap-1 overflow-x-auto text-sm font-medium sm:gap-2">
          {links.map(({ href, label }) => {
            const isActive =
              href === "/"
                ? pathname === href
                : pathname === href || pathname.startsWith(`${href}/`);

            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex items-center gap-2 rounded-full px-3 py-2 transition-colors sm:px-4 ${
                    isActive
                      ? "bg-emerald-700 text-white"
                      : "text-stone-600 hover:bg-emerald-50 hover:text-emerald-800"
                  }`}
                >
                  <span>{label}</span>
                  {href === "/favorites" && (
                    <span
                      className={`min-w-5 rounded-full px-1.5 py-0.5 text-center text-xs ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-emerald-100 text-emerald-800"
                      }`}
                      aria-label={`${favoriteIds.length} favoritos`}
                    >
                      {favoriteIds.length}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
