import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "MinoMino Dz ⭐ Vêtements pour Enfants Algérie",
  description: "Découvrez notre collection de vêtements colorés et confortables pour vos petits. Livraison partout en Algérie.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" dir="ltr">
      <body className="bg-gradient-to-b from-pink-50 via-white to-purple-50 text-gray-800 antialiased min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
