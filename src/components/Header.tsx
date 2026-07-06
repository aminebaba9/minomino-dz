"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ShoppingBag, Star, Heart } from "lucide-react";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-lg border-b-4 border-pink-400">
      {/* Rainbow strip */}
      <div className="h-1.5 w-full bg-gradient-to-r from-red-400 via-yellow-400 via-green-400 via-blue-400 via-purple-400 to-pink-400" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative">
              <Star className="w-8 h-8 sm:w-10 sm:h-10 text-yellow-400 animate-float" fill="#FFD700" />
              <Heart className="w-4 h-4 text-pink-400 absolute -top-1 -right-2 animate-bounce" fill="#FF69B4" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-extrabold rainbow-text tracking-tight">
                MinoMino Dz
              </span>
              <span className="text-[10px] sm:text-xs text-gray-500 -mt-1 tracking-widest uppercase">
                ⭐ Vêtements pour Enfants
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            <Link
              href="/"
              className="px-4 py-2 text-sm font-semibold text-gray-700 hover:text-pink-500 transition-colors rounded-full hover:bg-pink-50"
            >
              Accueil
            </Link>
            <Link
              href="/boutique"
              className="px-4 py-2 text-sm font-semibold text-gray-700 hover:text-pink-500 transition-colors rounded-full hover:bg-pink-50"
            >
              Boutique
            </Link>
            <Link
              href="/boutique?category=pyjamas"
              className="px-4 py-2 text-sm font-semibold text-gray-700 hover:text-pink-500 transition-colors rounded-full hover:bg-pink-50"
            >
              Pyjamas
            </Link>
            <Link
              href="/boutique?category=ensembles"
              className="px-4 py-2 text-sm font-semibold text-gray-700 hover:text-pink-500 transition-colors rounded-full hover:bg-pink-50"
            >
              Ensembles
            </Link>
            <Link
              href="/admin"
              className="ml-2 px-4 py-2 text-sm font-semibold bg-purple-500 text-white rounded-full hover:bg-purple-600 transition-colors flex items-center gap-1"
            >
              <Star className="w-3.5 h-3.5" />
              Admin
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-full hover:bg-pink-100 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? (
              <X className="w-6 h-6 text-gray-700" />
            ) : (
              <Menu className="w-6 h-6 text-gray-700" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 animate-slide-down">
          <nav className="px-4 py-4 space-y-2">
            <Link
              href="/"
              className="block px-4 py-3 text-sm font-semibold text-gray-700 hover:text-pink-500 hover:bg-pink-50 rounded-xl transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              🏠 Accueil
            </Link>
            <Link
              href="/boutique"
              className="block px-4 py-3 text-sm font-semibold text-gray-700 hover:text-pink-500 hover:bg-pink-50 rounded-xl transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              🛍️ Boutique
            </Link>
            <Link
              href="/boutique?category=pyjamas"
              className="block px-4 py-3 text-sm font-semibold text-gray-700 hover:text-pink-500 hover:bg-pink-50 rounded-xl transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              🌙 Pyjamas
            </Link>
            <Link
              href="/boutique?category=ensembles"
              className="block px-4 py-3 text-sm font-semibold text-gray-700 hover:text-pink-500 hover:bg-pink-50 rounded-xl transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              👕 Ensembles
            </Link>
            <Link
              href="/admin"
              className="block px-4 py-3 text-sm font-semibold text-purple-500 hover:bg-purple-50 rounded-xl transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              ⭐ Administration
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
