import Link from "next/link";
import { Star, Eye } from "lucide-react";

interface ProductCardProps {
  product: {
    id: number;
    name: string;
    price: number;
    image: string;
    colors: string[];
    featured: boolean;
    inStock: boolean;
  };
}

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

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/produit/${product.id}`}
      className="group relative bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 border-transparent hover:border-pink-300 transform hover:-translate-y-1"
    >
      {/* Image */}
      <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-br from-pink-100 to-purple-100">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-6xl">👶</span>
          </div>
        )}

        {/* Badges */}
        {product.featured && (
          <div className="absolute top-2 left-2 flex items-center gap-1 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-full animate-bounce-in">
            <Star className="w-3 h-3" fill="#B8860B" />
            Best-seller
          </div>
        )}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="bg-red-500 text-white font-bold px-4 py-2 rounded-full text-sm">
              Rupture de stock
            </span>
          </div>
        )}

        {/* Quick view */}
        <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="bg-white rounded-full p-2 shadow-lg">
            <Eye className="w-4 h-4 text-gray-600" />
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="p-3 sm:p-4">
        <h3 className="font-semibold text-gray-800 text-sm sm:text-base line-clamp-1 group-hover:text-pink-500 transition-colors">
          {product.name}
        </h3>
        <div className="flex items-center gap-1 mt-2">
          <span className="text-lg sm:text-xl font-extrabold text-pink-500">
            {product.price.toLocaleString("fr-FR")}
          </span>
          <span className="text-xs text-gray-500">DA</span>
        </div>

        {/* Color dots */}
        <div className="flex items-center gap-1 mt-2 flex-wrap">
          {product.colors.slice(0, 5).map((color, i) => (
            <span
              key={i}
              className="w-4 h-4 rounded-full border border-gray-200 shadow-sm"
              style={{
                backgroundColor: COLOR_HEX_MAP[color] || "#ccc",
                borderColor: color === "blanc" ? "#ccc" : COLOR_HEX_MAP[color] || "#ccc",
              }}
              title={color}
            />
          ))}
          {product.colors.length > 5 && (
            <span className="text-xs text-gray-400 ml-1">+{product.colors.length - 5}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
