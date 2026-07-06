import { db } from "@/db";
import { products } from "@/db/schema";
import { ProductCard } from "@/components/ProductCard";
import { ProductFilters } from "@/components/ProductFilters";
import { QuickFilters } from "@/components/QuickFilters";
import { COLORS, AGES, CATEGORIES, SIZES } from "@/data/constants";
import { desc } from "drizzle-orm";

export const dynamic = "force-dynamic";

export default async function BoutiquePage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>;
}) {
  const params = await searchParams;
  const allProducts = await db
    .select()
    .from(products)
    .orderBy(desc(products.createdAt));

  // Apply filters
  let filtered = allProducts;

  if (params.category && params.category !== "all") {
    filtered = filtered.filter((p) => p.category === params.category);
  }
  if (params.age) {
    filtered = filtered.filter((p) => p.ages?.includes(params.age!));
  }
  if (params.color) {
    filtered = filtered.filter((p) => p.colors?.includes(params.color!));
  }
  if (params.size) {
    filtered = filtered.filter((p) => p.sizes?.includes(params.size!));
  }

  return (
    <div className="animate-fade-in">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-pink-100 via-purple-100 to-blue-100 py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-800">
            🛍️ Notre Boutique
          </h1>
          <p className="text-gray-600 mt-2">
            {filtered.length} article{filtered.length > 1 ? "s" : ""} trouvé{filtered.length > 1 ? "s" : ""}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:w-72 flex-shrink-0">
            <ProductFilters
              categories={CATEGORIES}
              ages={AGES}
              colors={COLORS}
              sizes={SIZES}
              currentParams={params}
            />
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            {/* Quick Filters - Age & Color */}
            <QuickFilters currentParams={params} />

            {filtered.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-24">
                <span className="text-6xl block mb-4">😔</span>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Aucun article trouvé</h3>
                <p className="text-gray-500 mb-4">
                  Essayez de modifier vos filtres pour trouver ce que vous cherchez.
                </p>
                <a
                  href="/boutique"
                  className="inline-block bg-pink-500 text-white font-semibold px-6 py-2 rounded-full hover:bg-pink-600 transition-colors"
                >
                  Réinitialiser les filtres
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
