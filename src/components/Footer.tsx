import Link from "next/link";
import { Star, Phone, MapPin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-800 to-gray-900 text-white">
      {/* Rainbow strip */}
      <div className="h-1.5 w-full bg-gradient-to-r from-red-400 via-yellow-400 via-green-400 via-blue-400 via-purple-400 to-pink-400" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo & About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Star className="w-8 h-8 text-yellow-400" fill="#FFD700" />
              <span className="text-xl font-extrabold">MinoMino Dz</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Des vêtements colorés et confortables pour vos petits anges.
              Livraison partout en Algérie 🇩🇿
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-pink-300">Liens rapides</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-pink-300 transition-colors text-sm">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/boutique" className="text-gray-400 hover:text-pink-300 transition-colors text-sm">
                  Boutique
                </Link>
              </li>
              <li>
                <Link href="/boutique?category=pyjamas" className="text-gray-400 hover:text-pink-300 transition-colors text-sm">
                  Pyjamas
                </Link>
              </li>
              <li>
                <Link href="/boutique?category=ensembles" className="text-gray-400 hover:text-pink-300 transition-colors text-sm">
                  Ensembles
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-pink-300">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-400 text-sm">
                <Phone className="w-4 h-4 text-green-400" />
                +213 555 123 456
              </li>
              <li className="flex items-center gap-2 text-gray-400 text-sm">
                <Mail className="w-4 h-4 text-blue-400" />
                contact@petitesetoiles.dz
              </li>
              <li className="flex items-center gap-2 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 text-red-400" />
                Alger, Algérie 🇩🇿
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-700 text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} MinoMino Dz ⭐ Tous droits réservés
          </p>
        </div>
      </div>
    </footer>
  );
}
