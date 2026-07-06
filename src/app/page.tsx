import { db } from "@/db";
import { products } from "@/db/schema";
import { ProductCard } from "@/components/ProductCard";
import Link from "next/link";
import { ArrowRight, Star, Heart, Shield, Truck, Zap } from "lucide-react";
import { desc } from "drizzle-orm";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const allProducts = await db
    .select()
    .from(products)
    .orderBy(desc(products.createdAt))
    .limit(100);

  const featuredProducts = allProducts.filter((p) => p.featured).slice(0, 8);
  const latestProducts = allProducts.slice(0, 8);

  const categories = [
    { name: "Hauts", icon: "👕", color: "from-pink-400 to-rose-500", href: "/boutique?category=hauts" },
    { name: "Bas", icon: "👖", color: "from-blue-400 to-indigo-500", href: "/boutique?category=bas" },
    { name: "Robes", icon: "👗", color: "from-purple-400 to-fuchsia-500", href: "/boutique?category=robes" },
    { name: "Pyjamas", icon: "🌙", color: "from-indigo-400 to-blue-500", href: "/boutique?category=pyjamas" },
    { name: "Ensembles", icon: "👔", color: "from-green-400 to-emerald-500", href: "/boutique?category=ensembles" },
    { name: "Vestes", icon: "🧥", color: "from-orange-400 to-red-500", href: "/boutique?category=vestes" },
    { name: "Combinaisons", icon: "🩲", color: "from-teal-400 to-cyan-500", href: "/boutique?category=combinaisons" },
    { name: "Accessoires", icon: "🧦", color: "from-yellow-400 to-amber-500", href: "/boutique?category=accessoires" },
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200" />
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-10 left-10 text-6xl animate-float">⭐</div>
          <div className="absolute top-20 right-20 text-5xl animate-float" style={{ animationDelay: "0.5s" }}>🌈</div>
          <div className="absolute bottom-10 left-1/4 text-4xl animate-float" style={{ animationDelay: "1s" }}>🎈</div>
          <div className="absolute bottom-20 right-1/3 text-5xl animate-float" style={{ animationDelay: "1.5s" }}>🦋</div>
          <div className="absolute top-1/2 left-1/2 text-6xl animate-float" style={{ animationDelay: "0.8s" }}>🌸</div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <span className="text-lg">🇩🇿</span>
              <span className="text-sm font-semibold text-gray-700">Livraison partout en Algérie</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold mb-6">
              <span className="rainbow-text">Des vêtements adorables</span>
              <br />
              <span className="text-gray-800">pour vos petits</span>
              <span className="inline-block ml-2 animate-bounce">✨</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-8">
              Découvrez notre collection de vêtements colorés, doux et confortables 
              pour les enfants de la naissance à 12 ans.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/boutique"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold px-8 py-4 rounded-full text-lg hover:from-pink-600 hover:to-purple-600 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                <span>Découvrir la boutique</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/boutique?category=pyjamas"
                className="inline-flex items-center justify-center gap-2 bg-white text-pink-500 font-bold px-8 py-4 rounded-full text-lg border-2 border-pink-300 hover:bg-pink-50 transition-all"
              >
                Pyjamas 🌙
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="bg-white py-6 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex items-center justify-center gap-3 p-4">
              <div className="bg-green-100 p-3 rounded-full">
                <Truck className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="font-bold text-sm">Livraison nationale</p>
                <p className="text-xs text-gray-500">Partout en Algérie</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3 p-4">
              <div className="bg-blue-100 p-3 rounded-full">
                <Shield className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="font-bold text-sm">Qualité garantie</p>
                <p className="text-xs text-gray-500">Tissus doux et sûrs</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3 p-4">
              <div className="bg-pink-100 p-3 rounded-full">
                <Zap className="w-5 h-5 text-pink-600" />
              </div>
              <div>
                <p className="font-bold text-sm">Commande facile</p>
                <p className="text-xs text-gray-500">Paiement à la livraison</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-800">
            🛍️ Nos Catégories
          </h2>
          <p className="text-gray-500 mt-2">Trouvez le vêtement parfait pour chaque occasion</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              href={cat.href}
              className="group relative overflow-hidden rounded-2xl p-6 text-white transition-all hover:shadow-xl hover:-translate-y-1"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-90`} />
              <div className="relative text-center">
                <span className="text-4xl block mb-2 group-hover:scale-125 transition-transform">
                  {cat.icon}
                </span>
                <span className="font-bold text-sm sm:text-base">{cat.name}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="bg-gradient-to-b from-pink-50 to-white py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-800">
                  ⭐ Meilleures Ventes
                </h2>
                <p className="text-gray-500 mt-1">Les articles les plus aimés par nos clients</p>
              </div>
              <Link
                href="/boutique"
                className="hidden sm:flex items-center gap-1 text-pink-500 font-semibold hover:text-pink-600 transition-colors"
              >
                Voir tout
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Latest Products */}
      {latestProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-800">
                🆕 Nouveautés
              </h2>
              <p className="text-gray-500 mt-1">Les derniers arrivages de la collection</p>
            </div>
            <Link
              href="/boutique"
              className="hidden sm:flex items-center gap-1 text-pink-500 font-semibold hover:text-pink-600 transition-colors"
            >
              Voir tout
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {latestProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* Empty state */}
      {allProducts.length === 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <span className="text-6xl mb-4 block">🛍️</span>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Bientôt disponible !</h2>
          <p className="text-gray-500">
            Nous préparons une belle collection pour vos enfants.
            <br />
            Revenez bientôt pour découvrir nos articles !
          </p>
        </section>
      )}

      {/* CTA Banner */}
      <section className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="w-8 h-8 animate-bounce" fill="white" />
            <span className="text-2xl sm:text-3xl font-extrabold">Faites plaisir à vos petits !</span>
          </div>
          <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
            Commandez facilement et payez à la livraison. Des vêtements de qualité pour vos enfants.
          </p>
          <Link
            href="/boutique"
            className="inline-flex items-center gap-2 bg-white text-pink-600 font-bold px-8 py-4 rounded-full text-lg hover:bg-pink-50 transition-all shadow-lg"
          >
            Commander maintenant
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
