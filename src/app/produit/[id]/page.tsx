import { db } from "@/db";
import { products } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { OrderForm } from "@/components/OrderForm";
import { ArrowLeft, Star, Heart, Check, Shield } from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";

const COLOR_HEX_MAP: Record<string, string> = {
  blanc: "#FFFFFF",
  noir: "#1a1a1a",
  rouge: "#FF4136",
  orange: "#FF851B",
  jaune: "#FFDC00",
  vert: "#2ECC40",
  bleu_clair: "#7FDBCA",
  bleu: "#0074D9",
  bleu_marine: "#001F3F",
  violet: "#B10DC9",
  rose: "#FF69B4",
  lavande: "#E6E6FA",
  corail: "#FF7F50",
  beige: "#F5F5DC",
  gris: "#AAAAAA",
  sarcelle: "#39CCCC",
};

const COLOR_NAMES: Record<string, string> = {
  blanc: "Blanc",
  noir: "Noir",
  rouge: "Rouge",
  orange: "Orange",
  jaune: "Jaune",
  vert: "Vert",
  bleu_clair: "Bleu clair",
  bleu: "Bleu",
  bleu_marine: "Bleu marine",
  violet: "Violet",
  rose: "Rose",
  lavande: "Lavande",
  corail: "Corail",
  beige: "Beige",
  gris: "Gris",
  sarcelle: "Sarcelle",
};

const AGE_LABELS: Record<string, string> = {
  naissance: "Naissance",
  "0-3_mois": "0-3 mois",
  "3-6_mois": "3-6 mois",
  "6-12_mois": "6-12 mois",
  "12-18_mois": "12-18 mois",
  "18-24_mois": "18-24 mois",
  "2_ans": "2 ans",
  "3_ans": "3 ans",
  "4_ans": "4 ans",
  "5_ans": "5 ans",
  "6_ans": "6 ans",
  "7_ans": "7 ans",
  "8_ans": "8 ans",
  "9_ans": "9 ans",
  "10_ans": "10 ans",
  "11_ans": "11 ans",
  "12_ans": "12 ans",
};

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = (
    await db.select().from(products).where(eq(products.id, parseInt(id))).limit(1)
  )[0];

  if (!product) notFound();

  return (
    <div className="animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        {/* Breadcrumb */}
        <Link
          href="/boutique"
          className="inline-flex items-center gap-1 text-gray-500 hover:text-pink-500 transition-colors mb-6 text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Retour à la boutique
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image */}
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 aspect-square">
            {product.image ? (
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex items-center justify-center h-full">
                <span className="text-8xl">👶</span>
              </div>
            )}
            {product.featured && (
              <div className="absolute top-4 left-4 flex items-center gap-1 bg-yellow-400 text-yellow-900 font-bold px-4 py-2 rounded-full text-sm">
                <Star className="w-4 h-4" fill="#B8860B" />
                Best-seller
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-800 mb-2">
              {product.name}
            </h1>

            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl font-extrabold text-pink-500">
                {product.price.toLocaleString("fr-FR")}
              </span>
              <span className="text-lg text-gray-500">DA</span>
            </div>

            {/* Colors */}
            <div className="mb-6">
              <h3 className="font-bold text-gray-700 mb-3">🎨 Couleurs disponibles</h3>
              <div className="flex flex-wrap gap-2">
                {product.colors?.map((color) => (
                  <div key={color} className="flex items-center gap-1.5 bg-white border border-gray-200 rounded-full px-3 py-1.5 shadow-sm">
                    <span
                      className="w-5 h-5 rounded-full border border-gray-200"
                      style={{ backgroundColor: COLOR_HEX_MAP[color] || "#ccc" }}
                    />
                    <span className="text-sm text-gray-700">{COLOR_NAMES[color] || color}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div className="mb-6">
              <h3 className="font-bold text-gray-700 mb-3">📏 Tailles disponibles</h3>
              <div className="flex flex-wrap gap-2">
                {product.sizes?.map((size) => (
                  <span
                    key={size}
                    className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 text-blue-700 px-3 py-1.5 rounded-full text-sm font-semibold"
                  >
                    {size}
                  </span>
                ))}
              </div>
            </div>

            {/* Ages */}
            <div className="mb-6">
              <h3 className="font-bold text-gray-700 mb-3">👶 Âges</h3>
              <div className="flex flex-wrap gap-2">
                {product.ages?.map((age) => (
                  <span
                    key={age}
                    className="bg-gradient-to-r from-pink-50 to-rose-50 border border-pink-200 text-pink-700 px-3 py-1.5 rounded-full text-sm font-semibold"
                  >
                    {AGE_LABELS[age] || age}
                  </span>
                ))}
              </div>
            </div>

            {/* Description */}
            {product.description && (
              <div className="mb-6">
                <h3 className="font-bold text-gray-700 mb-2">📝 Description</h3>
                <p className="text-gray-600 leading-relaxed">{product.description}</p>
              </div>
            )}

            {/* Trust badges */}
            <div className="grid grid-cols-1 gap-3 mb-8 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl border border-green-200">
              <div className="flex items-center gap-3">
                <div className="bg-green-100 p-2 rounded-full">
                  <Shield className="w-5 h-5 text-green-600" />
                </div>
                <span className="text-sm font-medium text-green-800">Qualité garantie - Tissus doux</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-green-100 p-2 rounded-full">
                  <Check className="w-5 h-5 text-green-600" />
                </div>
                <span className="text-sm font-medium text-green-800">Paiement à la livraison</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-green-100 p-2 rounded-full">
                  <Heart className="w-5 h-5 text-green-600" fill="#2ECC40" />
                </div>
                <span className="text-sm font-medium text-green-800">Satisfait ou échangé</span>
              </div>
            </div>

            {/* Order Form */}
            <OrderForm product={product} />
          </div>
        </div>
      </div>
    </div>
  );
}
