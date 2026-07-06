"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Plus, Edit, Trash2, Search, Star, ShoppingBag, Package,
  ChevronDown, Check, Loader2, X, Eye, TrendingUp, DollarSign, Users,
} from "lucide-react";
import { COLORS, AGES, CATEGORIES, SIZES, ADMIN_PASSWORD } from "@/data/constants";

type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  ages: string[];
  colors: string[];
  sizes: string[];
  image: string;
  inStock: boolean;
  featured: boolean;
  createdAt: string;
};

type Order = {
  id: number;
  customerName: string;
  phone: string;
  address: string;
  city: string;
  notes: string;
  items: any;
  total: number;
  status: string;
  createdAt: string;
};

const COLOR_NAMES: Record<string, string> = {
  blanc: "Blanc", noir: "Noir", rouge: "Rouge", orange: "Orange",
  jaune: "Jaune", vert: "Vert", bleu_clair: "Bleu clair", bleu: "Bleu",
  bleu_marine: "Bleu marine", violet: "Violet", rose: "Rose", lavande: "Lavande",
  corail: "Corail", beige: "Beige", gris: "Gris", sarcelle: "Sarcelle",
};

const AGE_LABELS: Record<string, string> = {
  naissance: "Naissance", "0-3_mois": "0-3 mois", "3-6_mois": "3-6 mois",
  "6-12_mois": "6-12 mois", "12-18_mois": "12-18 mois", "18-24_mois": "18-24 mois",
  "2_ans": "2 ans", "3_ans": "3 ans", "4_ans": "4 ans", "5_ans": "5 ans",
  "6_ans": "6 ans", "7_ans": "7 ans", "8_ans": "8 ans", "9_ans": "9 ans",
  "10_ans": "10 ans", "11_ans": "11 ans", "12_ans": "12 ans",
};

const STATUS_LABELS: Record<string, { label: string; color: string }> = {
  en_attente: { label: "En attente", color: "bg-yellow-100 text-yellow-700 border-yellow-300" },
  confirmé: { label: "Confirmée", color: "bg-blue-100 text-blue-700 border-blue-300" },
  en_cours: { label: "En cours de livraison", color: "bg-purple-100 text-purple-700 border-purple-300" },
  livré: { label: "Livré", color: "bg-green-100 text-green-700 border-green-300" },
  annulé: { label: "Annulé", color: "bg-red-100 text-red-700 border-red-300" },
};

const emptyProduct = {
  name: "",
  description: "",
  price: "",
  category: "hauts",
  ages: [] as string[],
  colors: [] as string[],
  sizes: [] as string[],
  image: "",
  inStock: true,
  featured: false,
};

export default function AdminDashboard() {
  const router = useRouter();
  const [tab, setTab] = useState<"products" | "orders">("products");
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState(emptyProduct);
  const [search, setSearch] = useState("");
  const [viewOrder, setViewOrder] = useState<Order | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    const [prodRes, ordRes] = await Promise.all([
      fetch("/api/admin/products"),
      fetch("/api/admin/orders"),
    ]);
    if (prodRes.ok) setProducts(await prodRes.json());
    if (ordRes.ok) setOrders(await ordRes.json());
    setLoading(false);
  };

  const handleSave = async () => {
    if (!formData.name || !formData.price || !formData.category) return;

    const method = editProduct ? "PUT" : "POST";
    const body = { ...formData, id: editProduct?.id, price: parseFloat(formData.price as any) };

    const res = await fetch("/api/admin/products", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (res.ok) {
      fetchData();
      setShowForm(false);
      setEditProduct(null);
      setFormData(emptyProduct);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Êtes-vous sûr de vouloir supprimer cet article ?")) return;
    const res = await fetch(`/api/admin/products?id=${id}`, { method: "DELETE" });
    if (res.ok) fetchData();
  };

  const updateOrderStatus = async (id: number, status: string) => {
    const res = await fetch("/api/admin/orders", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) fetchData();
  };

  const toggleField = (field: "ages" | "colors" | "sizes", value: string) => {
    setFormData((prev) => {
      const arr = prev[field] as string[];
      return { ...prev, [field]: arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value] };
    });
  };

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  );

  const filteredOrders = orders.filter(
    (o) =>
      o.customerName.toLowerCase().includes(search.toLowerCase()) ||
      o.phone.includes(search) ||
      o.city.toLowerCase().includes(search.toLowerCase())
  );

  const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-32">
        <Loader2 className="w-8 h-8 animate-spin text-pink-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen animate-fade-in pb-12">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-white py-6 sm:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Star className="w-8 h-8 text-yellow-300" fill="#FFD700" />
              <div>
                <h1 className="text-2xl font-extrabold">MinoMino Dz - Tableau de bord</h1>
                <p className="text-white/80 text-sm">Gérez vos articles et commandes</p>
              </div>
            </div>
            <a
              href="/"
              className="flex items-center gap-2 text-white/80 hover:text-white text-sm transition-colors"
            >
              ← Voir le site
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-2xl p-5 shadow-md border border-pink-100">
            <div className="flex items-center gap-3">
              <div className="bg-pink-100 p-3 rounded-full"><Package className="w-6 h-6 text-pink-500" /></div>
              <div>
                <p className="text-sm text-gray-500">Articles</p>
                <p className="text-2xl font-extrabold text-gray-800">{products.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-md border border-blue-100">
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 p-3 rounded-full"><ShoppingBag className="w-6 h-6 text-blue-500" /></div>
              <div>
                <p className="text-sm text-gray-500">Commandes</p>
                <p className="text-2xl font-extrabold text-gray-800">{orders.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-md border border-green-100">
            <div className="flex items-center gap-3">
              <div className="bg-green-100 p-3 rounded-full"><DollarSign className="w-6 h-6 text-green-500" /></div>
              <div>
                <p className="text-sm text-gray-500">Chiffre d'affaires</p>
                <p className="text-2xl font-extrabold text-green-600">{totalRevenue.toLocaleString("fr-FR")} DA</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setTab("products")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm transition-all ${
              tab === "products"
                ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg"
                : "bg-white text-gray-600 hover:bg-pink-50"
            }`}
          >
            <Package className="w-4 h-4" />
            Articles ({products.length})
          </button>
          <button
            onClick={() => setTab("orders")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm transition-all ${
              tab === "orders"
                ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg"
                : "bg-white text-gray-600 hover:bg-pink-50"
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            Commandes ({orders.length})
          </button>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={tab === "products" ? "Rechercher un article..." : "Rechercher une commande..."}
            className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-gray-200 focus:border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-200 transition-colors"
          />
        </div>

        {/* PRODUCTS TAB */}
        {tab === "products" && (
          <div>
            {/* Add button */}
            <button
              onClick={() => {
                setEditProduct(null);
                setFormData(emptyProduct);
                setShowForm(true);
              }}
              className="flex items-center gap-2 bg-gradient-to-r from-green-400 to-emerald-500 text-white font-bold px-5 py-3 rounded-xl hover:from-green-500 hover:to-emerald-600 transition-all shadow-lg mb-6"
            >
              <Plus className="w-5 h-5" />
              Ajouter un article
            </button>

            {/* Form Modal */}
            {showForm && (
              <div className="fixed inset-0 z-50 bg-black/50 flex items-start justify-center overflow-y-auto py-8">
                <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-4 animate-bounce-in">
                  <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between rounded-t-2xl z-10">
                    <h2 className="text-lg font-bold">
                      {editProduct ? "✏️ Modifier l'article" : "➕ Nouvel article"}
                    </h2>
                    <button onClick={() => setShowForm(false)} className="p-2 hover:bg-gray-100 rounded-full">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
                    {/* Name */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">Nom *</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Ex: T-shirt coloré licorne"
                        className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-200"
                      />
                    </div>

                    {/* Description */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">Description</label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        placeholder="Décrivez l'article..."
                        rows={3}
                        className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-200 resize-none"
                      />
                    </div>

                    {/* Price & Category */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Prix (DA) *</label>
                        <input
                          type="number"
                          value={formData.price}
                          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                          placeholder="2500"
                          className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-200"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Catégorie *</label>
                        <select
                          value={formData.category}
                          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-200 bg-white"
                        >
                          {CATEGORIES.filter((c) => c.value !== "all").map((cat) => (
                            <option key={cat.value} value={cat.value}>{cat.label}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Image URL */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">URL de l'image</label>
                      <input
                        type="text"
                        value={formData.image}
                        onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                        placeholder="https://..."
                        className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-200"
                      />
                      {formData.image && (
                        <div className="mt-2 w-32 h-32 rounded-xl overflow-hidden bg-gray-100">
                          <img src={formData.image} alt="" className="w-full h-full object-cover" />
                        </div>
                      )}
                    </div>

                    {/* Ages */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">👶 Âges</label>
                      <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
                        {AGES.map((age) => (
                          <button
                            key={age.value}
                            type="button"
                            onClick={() => toggleField("ages", age.value)}
                            className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-colors ${
                              (formData.ages as string[]).includes(age.value)
                                ? "bg-pink-500 text-white"
                                : "bg-gray-100 text-gray-700 hover:bg-pink-50"
                            }`}
                          >
                            {age.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Colors */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">🎨 Couleurs</label>
                      <div className="flex flex-wrap gap-2">
                        {COLORS.map((color) => (
                          <button
                            key={color.value}
                            type="button"
                            onClick={() => toggleField("colors", color.value)}
                            className={`w-8 h-8 rounded-full border-2 transition-all hover:scale-110 ${
                              (formData.colors as string[]).includes(color.value)
                                ? "ring-2 ring-pink-400 ring-offset-1 scale-110"
                                : ""
                            }`}
                            style={{ backgroundColor: color.hex, borderColor: color.border || "#ccc" }}
                            title={color.name}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Sizes */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">📏 Tailles</label>
                      <div className="flex flex-wrap gap-1.5">
                        {SIZES.map((size) => (
                          <button
                            key={size}
                            type="button"
                            onClick={() => toggleField("sizes", size)}
                            className={`px-2.5 py-1 rounded-full text-xs font-bold transition-colors ${
                              (formData.sizes as string[]).includes(size)
                                ? "bg-blue-500 text-white"
                                : "bg-gray-100 text-gray-700 hover:bg-blue-50"
                            }`}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Stock & Featured */}
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.inStock}
                          onChange={(e) => setFormData({ ...formData, inStock: e.target.checked })}
                          className="w-4 h-4 text-green-500 rounded focus:ring-green-400"
                        />
                        <span className="text-sm font-medium text-gray-700">En stock</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.featured}
                          onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                          className="w-4 h-4 text-yellow-500 rounded focus:ring-yellow-400"
                        />
                        <span className="text-sm font-medium text-gray-700">⭐ Best-seller</span>
                      </label>
                    </div>
                  </div>

                  <div className="sticky bottom-0 bg-white border-t border-gray-200 p-4 flex gap-3 rounded-b-2xl">
                    <button
                      onClick={() => setShowForm(false)}
                      className="flex-1 px-4 py-2.5 rounded-xl border-2 border-gray-200 font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      Annuler
                    </button>
                    <button
                      onClick={handleSave}
                      className="flex-1 px-4 py-2.5 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold hover:from-pink-600 hover:to-purple-600 transition-all shadow-lg"
                    >
                      {editProduct ? "Mettre à jour" : "Créer"}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Products list */}
            <div className="space-y-3">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-2xl p-4 shadow-md border border-gray-100 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-gradient-to-br from-pink-100 to-purple-100 flex-shrink-0">
                      {product.image ? (
                        <img src={product.image} alt="" className="w-full h-full object-cover" />
                      ) : (
                        <div className="flex items-center justify-center h-full text-xl">👶</div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-gray-800 truncate">{product.name}</h3>
                        {product.featured && <Star className="w-4 h-4 text-yellow-400" fill="#FFD700" />}
                        {!product.inStock && (
                          <span className="bg-red-100 text-red-600 text-xs px-2 py-0.5 rounded-full font-semibold">
                            Rupture
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-500">
                        {product.price.toLocaleString("fr-FR")} DA • {product.category}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setEditProduct(product);
                          setFormData({
                            name: product.name,
                            description: product.description,
                            price: String(product.price),
                            category: product.category,
                            ages: product.ages || [],
                            colors: product.colors || [],
                            sizes: product.sizes || [],
                            image: product.image,
                            inStock: product.inStock,
                            featured: product.featured,
                          });
                          setShowForm(true);
                        }}
                        className="p-2 rounded-full hover:bg-blue-50 text-gray-400 hover:text-blue-500 transition-colors"
                        title="Modifier"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(product.id)}
                        className="p-2 rounded-full hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors"
                        title="Supprimer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {filteredProducts.length === 0 && (
                <div className="text-center py-16 bg-white rounded-2xl border-2 border-dashed border-gray-200">
                  <span className="text-5xl block mb-4">📦</span>
                  <h3 className="font-bold text-gray-600">Aucun article trouvé</h3>
                  <p className="text-gray-400 text-sm mt-1">Commencez par ajouter vos articles</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ORDERS TAB */}
        {tab === "orders" && (
          <div>
            {viewOrder ? (
              <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
                <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-gradient-to-r from-blue-50 to-purple-50">
                  <h2 className="font-bold text-lg">
                    Commande n°{viewOrder.id}
                  </h2>
                  <button
                    onClick={() => setViewOrder(null)}
                    className="p-2 hover:bg-white rounded-full transition-colors"
                  >
                    <X className="w-5 h-5 text-gray-500" />
                  </button>
                </div>
                <div className="p-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-gray-50 rounded-xl p-4">
                      <p className="text-sm text-gray-500 mb-1">Client</p>
                      <p className="font-semibold text-gray-800">{viewOrder.customerName}</p>
                      <p className="text-sm text-gray-600">{viewOrder.phone}</p>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-4">
                      <p className="text-sm text-gray-500 mb-1">Adresse</p>
                      <p className="font-semibold text-gray-800">{viewOrder.address}</p>
                      <p className="text-sm text-gray-600">{viewOrder.city}</p>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-4">
                    <p className="text-sm text-gray-500 mb-2">Articles</p>
                    {viewOrder.items && Array.isArray(viewOrder.items)
                      ? viewOrder.items.map((item: any, i: number) => (
                          <div key={i} className="flex items-center justify-between py-1.5">
                            <span className="text-sm font-medium text-gray-700">
                              {item.name} × {item.quantity}
                            </span>
                            <span className="text-sm font-bold text-pink-500">
                              {(item.price * item.quantity).toLocaleString("fr-FR")} DA
                            </span>
                          </div>
                        ))
                      : null}
                  </div>

                  {viewOrder.notes && (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                      <p className="text-sm text-yellow-700">📝 {viewOrder.notes}</p>
                    </div>
                  )}

                  <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl p-4 flex items-center justify-between border border-pink-200">
                    <span className="font-bold text-gray-700">Total</span>
                    <span className="text-2xl font-extrabold text-pink-500">
                      {viewOrder.total.toLocaleString("fr-FR")} DA
                    </span>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-gray-700 mb-2">Changer le statut :</p>
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(STATUS_LABELS).map(([key, val]) => (
                        <button
                          key={key}
                          onClick={() => updateOrderStatus(viewOrder.id, key)}
                          className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-all ${
                            val.color
                          } ${
                            viewOrder.status === key
                              ? "ring-2 ring-offset-1 ring-pink-300 scale-105"
                              : ""
                          }`}
                        >
                          {val.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <p className="text-xs text-gray-400">
                    Créée le {viewOrder.createdAt ? new Date(viewOrder.createdAt).toLocaleDateString("fr-FR") : "N/A"}
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredOrders.map((order) => {
                  const statusInfo = STATUS_LABELS[order.status] || STATUS_LABELS.en_attente;
                  return (
                    <div
                      key={order.id}
                      className="bg-white rounded-2xl p-4 shadow-md border border-gray-100 hover:shadow-lg transition-shadow cursor-pointer"
                      onClick={() => setViewOrder(order)}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                        <div className="flex items-center gap-3 flex-1">
                          <div className="bg-pink-100 w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0">
                            <ShoppingBag className="w-5 h-5 text-pink-500" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-gray-800">#{order.id}</span>
                              <span className={`px-2 py-0.5 rounded-full text-xs font-bold border ${statusInfo.color}`}>
                                {statusInfo.label}
                              </span>
                            </div>
                            <p className="text-sm text-gray-500">
                              {order.customerName} • {order.city} • {order.phone}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between sm:justify-end gap-4">
                          <span className="text-lg font-extrabold text-pink-500">
                            {order.total.toLocaleString("fr-FR")} DA
                          </span>
                          <span className="text-xs text-gray-400">
                            {order.createdAt ? new Date(order.createdAt).toLocaleDateString("fr-FR") : ""}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
                {filteredOrders.length === 0 && (
                  <div className="text-center py-16 bg-white rounded-2xl border-2 border-dashed border-gray-200">
                    <span className="text-5xl block mb-4">🛍️</span>
                    <h3 className="font-bold text-gray-600">Aucune commande</h3>
                    <p className="text-gray-400 text-sm mt-1">Les commandes apparaîtront ici</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
