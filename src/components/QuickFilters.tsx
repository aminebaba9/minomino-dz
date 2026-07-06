"use client";

import { useRouter } from "next/navigation";
import { COLORS, AGES } from "@/data/constants";

interface QuickFiltersProps {
  currentParams: { [key: string]: string | undefined };
}

export function QuickFilters({ currentParams }: QuickFiltersProps) {
  const router = useRouter();

  const updateFilter = (key: string, value: string) => {
    const params = new URLSearchParams(window.location.search);
    if (value === "" || value === "all") {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    router.push(`/boutique?${params.toString()}`);
  };

  const clearAll = () => {
    router.push("/boutique");
  };

  return (
    <div className="mb-6 space-y-3">
      {/* Clear button */}
      {(currentParams.age || currentParams.color || currentParams.size) && (
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-gray-600">Filtres actifs :</span>
          <button
            onClick={clearAll}
            className="text-sm text-pink-500 font-semibold hover:text-pink-600 underline"
          >
            Tout effacer ✕
          </button>
        </div>
      )}

      {/* Age Filter */}
      <div>
        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-1">
          👶 Âge
        </p>
        <div className="flex flex-wrap gap-2">
          {AGES.map((age) => {
            const isActive = currentParams.age === age.value;
            return (
              <button
                key={age.value}
                onClick={() => updateFilter("age", isActive ? "" : age.value)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold border-2 transition-all hover:scale-105 ${
                  isActive
                    ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white border-transparent shadow-md"
                    : "bg-white text-gray-600 border-gray-200 hover:border-pink-300 hover:text-pink-500"
                }`}
              >
                {age.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Color Filter */}
      <div>
        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-1">
          🎨 Couleur
        </p>
        <div className="flex flex-wrap gap-2 items-center">
          {COLORS.map((color) => {
            const isActive = currentParams.color === color.value;
            return (
              <button
                key={color.value}
                onClick={() => updateFilter("color", isActive ? "" : color.value)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border-2 transition-all hover:scale-105 ${
                  isActive
                    ? "border-pink-400 shadow-md ring-1 ring-pink-200"
                    : "border-gray-200 hover:border-gray-300"
                }`}
                style={{
                  backgroundColor: isActive ? "#FDF2F8" : "white",
                }}
              >
                <span
                  className="w-4 h-4 rounded-full border border-gray-200"
                  style={{ backgroundColor: color.hex }}
                />
                <span className={isActive ? "text-pink-600" : "text-gray-600"}>
                  {color.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
