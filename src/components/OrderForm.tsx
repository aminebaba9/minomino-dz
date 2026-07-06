"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CITIES } from "@/data/constants";
import { ShoppingBag, Check, Loader2, Phone, MapPin, User } from "lucide-react";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

export function OrderForm({ product }: { product: Product }) {
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    customerName: "",
    phone: "",
    address: "",
    city: "",
    notes: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const total = product.price * quantity;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrors({});

    // Validate
    const newErrors: Record<string, string> = {};
    if (!formData.customerName.trim()) newErrors.customerName = "Le nom est requis";
    if (!formData.phone.trim()) newErrors.phone = "Le numéro de téléphone est requis";
    if (!formData.address.trim()) newErrors.address = "L'adresse est requise";
    if (!formData.city) newErrors.city = "La ville est requise";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setSubmitting(false);
      return;
    }

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          items: [
            {
              productId: product.id,
              name: product.name,
              price: product.price,
              quantity,
            },
          ],
          total,
        }),
      });

      if (response.ok) {
        router.push(`/confirmation/${(await response.json()).orderId}`);
      } else {
        setErrors({ submit: "Une erreur est survenue. Veuillez réessayer." });
      }
    } catch {
      setErrors({ submit: "Une erreur est survenue. Veuillez réessayer." });
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Order Summary */}
      <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-4 sm:p-6 border border-pink-200">
        <h3 className="font-bold text-lg text-gray-800 mb-4 flex items-center gap-2">
          <ShoppingBag className="w-5 h-5 text-pink-500" />
          Passer la commande
        </h3>

        <div className="flex items-center gap-4 mb-4 p-3 bg-white rounded-xl">
          <div className="w-16 h-16 rounded-lg overflow-hidden bg-gradient-to-br from-pink-100 to-purple-100 flex-shrink-0">
            {product.image ? (
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            ) : (
              <div className="flex items-center justify-center h-full text-2xl">👶</div>
            )}
          </div>
          <div className="flex-1">
            <p className="font-semibold text-gray-800 text-sm">{product.name}</p>
            <p className="text-pink-500 font-bold">{product.price.toLocaleString("fr-FR")} DA</p>
          </div>
        </div>

        {/* Quantity */}
        <div className="flex items-center gap-3 mb-4">
          <label className="font-medium text-gray-700 text-sm">Quantité :</label>
          <div className="flex items-center bg-white rounded-full border border-gray-200 overflow-hidden">
            <button
              type="button"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="px-3 py-2 hover:bg-gray-100 transition-colors font-bold text-gray-600"
            >
              −
            </button>
            <span className="px-4 py-2 font-bold text-gray-800 min-w-[2rem] text-center">{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity(Math.min(10, quantity + 1))}
              className="px-3 py-2 hover:bg-gray-100 transition-colors font-bold text-gray-600"
            >
              +
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between p-3 bg-white rounded-xl border-2 border-pink-200">
          <span className="font-bold text-gray-700">Total :</span>
          <span className="text-2xl font-extrabold text-pink-500">
            {total.toLocaleString("fr-FR")} DA
          </span>
        </div>
      </div>

      {/* Form Fields */}
      <div className="space-y-4">
        {/* Name */}
        <div>
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-1.5">
            <User className="w-4 h-4 text-pink-500" />
            Nom complet *
          </label>
          <input
            type="text"
            name="customerName"
            value={formData.customerName}
            onChange={handleChange}
            placeholder="Entrez votre nom et prénom"
            className={`w-full px-4 py-3 rounded-xl border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-pink-300 ${
              errors.customerName ? "border-red-300 bg-red-50" : "border-gray-200 focus:border-pink-400"
            }`}
          />
          {errors.customerName && (
            <p className="text-red-500 text-xs mt-1">{errors.customerName}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-1.5">
            <Phone className="w-4 h-4 text-green-500" />
            Numéro de téléphone *
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="0555 123 456"
            className={`w-full px-4 py-3 rounded-xl border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-pink-300 ${
              errors.phone ? "border-red-300 bg-red-50" : "border-gray-200 focus:border-pink-400"
            }`}
          />
          {errors.phone && (
            <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
          )}
        </div>

        {/* City */}
        <div>
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-1.5">
            <MapPin className="w-4 h-4 text-blue-500" />
            Ville *
          </label>
          <select
            name="city"
            value={formData.city}
            onChange={handleChange}
            className={`w-full px-4 py-3 rounded-xl border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-pink-300 bg-white ${
              errors.city ? "border-red-300 bg-red-50" : "border-gray-200 focus:border-pink-400"
            }`}
          >
            <option value="">Sélectionnez votre ville</option>
            {CITIES.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
          {errors.city && (
            <p className="text-red-500 text-xs mt-1">{errors.city}</p>
          )}
        </div>

        {/* Address */}
        <div>
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-1.5">
            <MapPin className="w-4 h-4 text-purple-500" />
            Adresse complète *
          </label>
          <textarea
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Rue, quartier, commune..."
            rows={3}
            className={`w-full px-4 py-3 rounded-xl border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-pink-300 resize-none ${
              errors.address ? "border-red-300 bg-red-50" : "border-gray-200 focus:border-pink-400"
            }`}
          />
          {errors.address && (
            <p className="text-red-500 text-xs mt-1">{errors.address}</p>
          )}
        </div>

        {/* Notes */}
        <div>
          <label className="text-sm font-semibold text-gray-700 mb-1.5 block">
            📝 Notes (optionnel)
          </label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Couleur préférée, taille spécifique, message..."
            rows={2}
            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-300 resize-none transition-colors"
          />
        </div>
      </div>

      {errors.submit && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl text-sm">
          {errors.submit}
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold px-8 py-4 rounded-2xl text-lg hover:from-pink-600 hover:to-purple-600 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
      >
        {submitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Envoi en cours...
          </>
        ) : (
          <>
            <Check className="w-5 h-5" />
            Commander — {total.toLocaleString("fr-FR")} DA
          </>
        )}
      </button>

      <p className="text-center text-xs text-gray-500">
        🔒 Vos données sont sécurisées. Paiement à la livraison.
      </p>
    </form>
  );
}
