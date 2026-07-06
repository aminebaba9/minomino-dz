"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Filter, X, ChevronDown } from "lucide-react";

interface FilterOption {
  label: string;
  value: string;
  hex?: string;
  border?: string;
}

interface ColorOption {
  name: string;
  value: string;
  hex: string;
  border: string;
}

interface ProductFiltersProps {
  categories: FilterOption[];
  ages: FilterOption[];
  colors: ColorOption[];
  sizes: string[];
  currentParams: { [key: string]: string | undefined };
}

export function ProductFilters({
  categories,
  ages,
  colors,
  sizes,
  currentParams,
}: ProductFiltersProps) {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    category: true,
    age: true,
    color: false,
    size: false,
  });

  const updateFilter = (key: string, value: string) => {
    const params = new URLSearchParams(window.location.search);
    if (value === "all") {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    if (key === "category") {
      params.delete("category");
      if (value !== "all") params.set("category", value);
    }
    router.push(`/boutique?${params.toString()}`);
  };

  const clearAll = () => {
    router.push("/boutique");
  };

  const toggleSection = (section: string) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const hasActiveFilters = currentParams.category && currentParams.category !== "all";
  const activeCount = Object.values(currentParams).filter((v) => v).length;

  const FilterSection = ({
    title,
    section,
    children,
  }: {
    title: string;
    section: string;
    children: React.ReactNode;
  }) => (
    <div className="border border-gray-200 rounded-xl overflow-hidden mb-4">
      <button
        onClick={() => toggleSection(section)}
        className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 transition-colors"
      >
        <span className="font-bold text-gray-800">{title}</span>
        <ChevronDown
          className={`w-4 h-4 text-gray-500 transition-transform ${
            openSections[section] ? "rotate-180" : ""
          }`}
        />
      </button>
      {openSections[section] && <div className="p-4">{children}</div>}
    </div>
  );

  const FiltersContent = () => (
    <div>
      {activeCount > 0 && (
        <button
          onClick={clearAll}
          className="w-full flex items-center justify-center gap-2 bg-pink-50 text-pink-600 font-semibold px-4 py-2 rounded-full hover:bg-pink-100 transition-colors mb-4 text-sm"
        >
          <X className="w-4 h-4" />
          Effacer tous les filtres
        </button>
      )}

      <FilterSection title="📁 Catégorie" section="category">
        <div className="space-y-1">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => updateFilter("category", cat.value)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                (currentParams.category === cat.value ||
                  (!currentParams.category && cat.value === "all"))
                  ? "bg-pink-500 text-white"
                  : "text-gray-700 hover:bg-pink-50"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="👶 Âge" section="age">
        <div className="space-y-1">
          {ages.map((age) => (
            <button
              key={age.value}
              onClick={() => updateFilter("age", age.value)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                currentParams.age === age.value
                  ? "bg-purple-500 text-white"
                  : "text-gray-700 hover:bg-purple-50"
              }`}
            >
              {age.label}
            </button>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="🎨 Couleur" section="color">
        <div className="grid grid-cols-4 gap-2">
          {colors.map((color) => (
            <button
              key={color.value}
              onClick={() => updateFilter("color", color.value)}
              className={`w-full aspect-square rounded-xl border-2 transition-all hover:scale-110 ${
                currentParams.color === color.value
                  ? "ring-2 ring-pink-400 ring-offset-2 scale-110"
                  : ""
              }`}
              style={{
                backgroundColor: color.hex,
                borderColor: color.border || "#ccc",
              }}
              title={color.name as string}
            />
          ))}
        </div>
        {currentParams.color && (
          <button
            onClick={() => updateFilter("color", "")}
            className="mt-2 text-xs text-pink-500 hover:underline"
          >
            ✕ Effacer couleur
          </button>
        )}
      </FilterSection>

      <FilterSection title="📏 Taille" section="size">
        <div className="flex flex-wrap gap-2">
          {sizes.map((size) => (
            <button
              key={size}
              onClick={() => updateFilter("size", size)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors ${
                currentParams.size === size
                  ? "bg-blue-500 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-blue-50 hover:text-blue-600"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
        {currentParams.size && (
          <button
            onClick={() => updateFilter("size", "")}
            className="mt-2 text-xs text-pink-500 hover:underline"
          >
            ✕ Effacer taille
          </button>
        )}
      </FilterSection>
    </div>
  );

  return (
    <>
      {/* Mobile Filter Toggle */}
      <button
        className="lg:hidden w-full flex items-center justify-center gap-2 bg-white border-2 border-pink-300 text-pink-600 font-bold px-6 py-3 rounded-full shadow-md hover:bg-pink-50 transition-colors mb-6"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        <Filter className="w-4 h-4" />
        Filtres ({activeCount})
      </button>

      {/* Mobile Filter Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute left-0 top-0 bottom-0 w-80 bg-white shadow-2xl overflow-y-auto animate-slide-down">
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h3 className="font-bold text-lg">Filtres</h3>
              <button
                onClick={() => setMobileOpen(false)}
                className="p-2 rounded-full hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4">
              <FiltersContent />
            </div>
          </div>
        </div>
      )}

      {/* Desktop Filters */}
      <div className="hidden lg:block sticky top-28">
        <FiltersContent />
      </div>
    </>
  );
}
