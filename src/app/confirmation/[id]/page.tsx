import { db } from "@/db";
import { orders } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Check, ShoppingBag, ArrowLeft, Phone } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ConfirmationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = (
    await db.select().from(orders).where(eq(orders.id, parseInt(id))).limit(1)
  )[0];

  if (!order) notFound();

  return (
    <div className="animate-fade-in min-h-[70vh] flex items-center justify-center py-16">
      <div className="max-w-lg mx-auto px-4 w-full">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border-4 border-green-200">
          {/* Success header */}
          <div className="bg-gradient-to-r from-green-400 to-emerald-500 p-8 text-center text-white">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full mb-4 animate-bounce-in">
              <Check className="w-10 h-10 text-green-500" strokeWidth={3} />
            </div>
            <h1 className="text-2xl font-extrabold mb-1">Commande confirmée ! 🎉</h1>
            <p className="text-green-100 text-sm">
              Commande n°{order.id}
            </p>
          </div>

          <div className="p-6 sm:p-8">
            {/* Order details */}
            <div className="space-y-4 mb-6">
              <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                <ShoppingBag className="w-5 h-5 text-pink-500 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-gray-700">Articles</p>
                  {order.items && Array.isArray(order.items) ? (
                    order.items.map((item: any, i: number) => (
                      <p key={i} className="text-sm text-gray-600">
                        {item.name} × {item.quantity} — {(item.price * item.quantity).toLocaleString("fr-FR")} DA
                      </p>
                    ))
                  ) : null}
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                <Phone className="w-5 h-5 text-green-500 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-gray-700">Client</p>
                  <p className="text-sm text-gray-600">{order.customerName}</p>
                  <p className="text-sm text-gray-600">{order.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                <div className="w-5 flex items-start justify-center mt-0.5">📍</div>
                <div>
                  <p className="text-sm font-semibold text-gray-700">Adresse de livraison</p>
                  <p className="text-sm text-gray-600">{order.address}, {order.city}</p>
                </div>
              </div>

              {order.notes && (
                <div className="flex items-start gap-3 p-3 bg-yellow-50 rounded-xl border border-yellow-200">
                  <div className="w-5 flex items-start justify-center mt-0.5">📝</div>
                  <div>
                    <p className="text-sm font-semibold text-gray-700">Notes</p>
                    <p className="text-sm text-gray-600">{order.notes}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Total */}
            <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl p-4 flex items-center justify-between border border-pink-200 mb-6">
              <span className="font-bold text-gray-700">Total à payer :</span>
              <span className="text-2xl font-extrabold text-pink-500">
                {order.total.toLocaleString("fr-FR")} DA
              </span>
            </div>

            {/* Status */}
            <div className="text-center mb-6">
              <div className="inline-flex items-center gap-2 bg-yellow-50 border border-yellow-200 px-4 py-2 rounded-full">
                <span className="animate-pulse">🟡</span>
                <span className="text-sm font-semibold text-yellow-700">En attente de confirmation</span>
              </div>
            </div>

            {/* Info box */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
              <p className="text-sm text-blue-700 leading-relaxed">
                💡 Nous vous contacterons bientôt sur votre numéro pour confirmer la commande et organiser la livraison. 
                Le paiement se fait à la livraison.
              </p>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <Link
                href="/boutique"
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold px-6 py-3 rounded-xl hover:from-pink-600 hover:to-purple-600 transition-all shadow-lg"
              >
                Continuer les achats
                <ShoppingBag className="w-4 h-4" />
              </Link>
              <Link
                href="/"
                className="w-full flex items-center justify-center gap-2 bg-gray-100 text-gray-700 font-semibold px-6 py-3 rounded-xl hover:bg-gray-200 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Retour à l'accueil
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
