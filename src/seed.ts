import "dotenv/config";
import { db } from "@/db";
import { products } from "@/db/schema";

const sampleProducts = [
  // HAUTS
  {
    name: "T-shirt Arc-en-ciel Licorne",
    description: "T-shirt en coton bio doux et confortable avec un motif licorne arc-en-ciel. Parfait pour les petites filles.",
    price: 1500,
    category: "hauts",
    ages: ["2_ans", "3_ans", "4_ans", "5_ans", "6_ans"],
    colors: ["rose", "blanc", "lavande"],
    sizes: ["2T", "3T", "4T", "5", "6"],
    image: "",
    inStock: true,
    featured: true,
  },
  {
    name: "T-shirt Dinosaure",
    description: "Superbe t-shirt avec des dinosaures colorés. Tissu 100% coton doux.",
    price: 1200,
    category: "hauts",
    ages: ["2_ans", "3_ans", "4_ans", "5_ans", "6_ans", "7_ans", "8_ans"],
    colors: ["vert", "bleu", "gris"],
    sizes: ["2T", "3T", "4T", "5", "6", "7", "8"],
    image: "",
    inStock: true,
    featured: true,
  },
  {
    name: "Body Bétoile Étoilé",
    description: "Body manches longues avec motif d'étoiles pour les bébés. Fermeture par pressions.",
    price: 800,
    category: "hauts",
    ages: ["naissance", "0-3_mois", "3-6_mois", "6-12_mois"],
    colors: ["blanc", "bleu_clair", "rose"],
    sizes: ["NB", "0-3M", "3-6M", "6-9M", "9-12M"],
    image: "",
    inStock: true,
    featured: false,
  },
  {
    name: "Polo Classique Marine",
    description: "Polo élégant en coton piqué avec col boutonné. Pour les petites occasions.",
    price: 2000,
    category: "hauts",
    ages: ["4_ans", "5_ans", "6_ans", "7_ans", "8_ans", "9_ans", "10_ans"],
    colors: ["bleu_marine", "blanc", "rouge"],
    sizes: ["4T", "5", "6", "7", "8", "10"],
    image: "",
    inStock: true,
    featured: false,
  },

  // BAS
  {
    name: "Legging Arc-en-ciel",
    description: "Legging extensible confortable avec des rayures arc-en-ciel.",
    price: 1200,
    category: "bas",
    ages: ["2_ans", "3_ans", "4_ans", "5_ans", "6_ans"],
    colors: ["rose", "violet", "bleu"],
    sizes: ["2T", "3T", "4T", "5", "6"],
    image: "",
    inStock: true,
    featured: false,
  },
  {
    name: "Short en Jean Décontracté",
    description: "Short en jean souple et confortable pour les garçons. Idéal pour l'été.",
    price: 1800,
    category: "bas",
    ages: ["3_ans", "4_ans", "5_ans", "6_ans", "7_ans", "8_ans"],
    colors: ["bleu", "bleu_marine"],
    sizes: ["3T", "4T", "5", "6", "7", "8"],
    image: "",
    inStock: true,
    featured: false,
  },

  // ROBES
  {
    name: "Robe Papillon Fleurie",
    description: "Magnifique robe avec motif de papillons et fleurs. Tissu léger et aérien.",
    price: 2500,
    category: "robes",
    ages: ["2_ans", "3_ans", "4_ans", "5_ans", "6_ans", "7_ans"],
    colors: ["rose", "lavande", "corail"],
    sizes: ["2T", "3T", "4T", "5", "6", "7"],
    image: "",
    inStock: true,
    featured: true,
  },
  {
    name: "Robe de Princesse",
    description: "Robe de fête en tulle avec paillettes. Votre petite fille se sentira comme une princesse !",
    price: 3500,
    category: "robes",
    ages: ["3_ans", "4_ans", "5_ans", "6_ans", "7_ans", "8_ans"],
    colors: ["rose", "violet", "blanc"],
    sizes: ["3T", "4T", "5", "6", "7", "8"],
    image: "",
    inStock: true,
    featured: true,
  },

  // PYJAMAS
  {
    name: "Pyjama Étoiles du Ciel",
    description: "Pyjama deux pièces en coton avec motif étoiles et lune. Doux et chaud.",
    price: 2000,
    category: "pyjamas",
    ages: ["2_ans", "3_ans", "4_ans", "5_ans", "6_ans", "7_ans", "8_ans"],
    colors: ["bleu_marine", "bleu", "gris"],
    sizes: ["2T", "3T", "4T", "5", "6", "7", "8"],
    image: "",
    inStock: true,
    featured: true,
  },
  {
    name: "Pyjama Lapin Rose",
    description: "Pyjama en flanelle avec motif de lapin rose. Ultra doux pour les nuits douillettes.",
    price: 1800,
    category: "pyjamas",
    ages: ["6-12_mois", "12-18_mois", "18-24_mois", "2_ans", "3_ans"],
    colors: ["rose", "blanc", "lavande"],
    sizes: ["6-9M", "9-12M", "12-18M", "18-24M", "2T", "3T"],
    image: "",
    inStock: true,
    featured: true,
  },
  {
    name: "Pyjama Grenouille",
    description: "Pyjama une pièce en forme de grenouille avec capuche. Amusant et confortable.",
    price: 2200,
    category: "pyjamas",
    ages: ["12-18_mois", "18-24_mois", "2_ans", "3_ans", "4_ans"],
    colors: ["vert", "jaune"],
    sizes: ["12-18M", "18-24M", "2T", "3T", "4T"],
    image: "",
    inStock: true,
    featured: false,
  },

  // ENSEMBLES
  {
    name: "Ensemble Sportif Coloré",
    description: "Ensemble sweat + jogging avec rayures colorées. Parfait pour jouer et courir.",
    price: 3000,
    category: "ensembles",
    ages: ["3_ans", "4_ans", "5_ans", "6_ans", "7_ans", "8_ans", "9_ans"],
    colors: ["rouge", "bleu", "noir"],
    sizes: ["3T", "4T", "5", "6", "7", "8", "10"],
    image: "",
    inStock: true,
    featured: true,
  },
  {
    name: "Ensemble Chemisier + Jupe",
    description: "Élégant ensemble avec chemisier blanc et jupe plissée. Pour les petites dames.",
    price: 3200,
    category: "ensembles",
    ages: ["4_ans", "5_ans", "6_ans", "7_ans", "8_ans"],
    colors: ["blanc", "rose", "bleu_marine"],
    sizes: ["4T", "5", "6", "7", "8"],
    image: "",
    inStock: true,
    featured: false,
  },

  // VESTES
  {
    name: "Gilet en Tricot Doux",
    description: "Gilet en maille douce avec boutons en bois. Chaud et élégant.",
    price: 2800,
    category: "vestes",
    ages: ["2_ans", "3_ans", "4_ans", "5_ans", "6_ans"],
    colors: ["beige", "gris", "rose"],
    sizes: ["2T", "3T", "4T", "5", "6"],
    image: "",
    inStock: true,
    featured: false,
  },
  {
    name: "Veste Imperméable Arc-en-ciel",
    description: "Veste de pluie imperméable avec capuche et motif arc-en-ciel.",
    price: 3500,
    category: "vestes",
    ages: ["3_ans", "4_ans", "5_ans", "6_ans", "7_ans", "8_ans"],
    colors: ["jaune", "rose", "bleu_clair"],
    sizes: ["3T", "4T", "5", "6", "7", "8"],
    image: "",
    inStock: true,
    featured: true,
  },

  // COMBINAISONS
  {
    name: "Combinaison Bébé Ourson",
    description: "Combinaison en polaire douce avec capuche oreilles d'ourson. Trop mignonne !",
    price: 2200,
    category: "combinaisons",
    ages: ["naissance", "0-3_mois", "3-6_mois", "6-12_mois"],
    colors: ["beige", "blanc", "gris"],
    sizes: ["NB", "0-3M", "3-6M", "6-9M", "9-12M"],
    image: "",
    inStock: true,
    featured: true,
  },

  // ACCESSOIRES
  {
    name: "Lot 3 Chaussettes Rigolotes",
    description: "Lot de 3 paires de chaussettes avec motifs animaux amusants.",
    price: 600,
    category: "accessoires",
    ages: ["0-3_mois", "3-6_mois", "6-12_mois", "12-18_mois", "18-24_mois"],
    colors: ["jaune", "orange", "vert"],
    sizes: ["0-3M", "3-6M", "6-9M", "12-18M", "18-24M"],
    image: "",
    inStock: true,
    featured: false,
  },
  {
    name: "Bonnet Écharde et Gants",
    description: "Ensemble bonnet + écharpe + gants en laine douce. Pour les journées froides.",
    price: 1500,
    category: "accessoires",
    ages: ["2_ans", "3_ans", "4_ans", "5_ans", "6_ans", "7_ans"],
    colors: ["rose", "rouge", "bleu"],
    sizes: ["2T", "3T", "4T", "5", "6", "7"],
    image: "",
    inStock: true,
    featured: false,
  },
];

async function main() {
  console.log("Seeding products...");
  const existing = await db.select({ id: products.id }).from(products);
  if (existing.length > 0) {
    console.log(`Skipping: ${existing.length} products already exist.`);
    return;
  }
  await db.insert(products).values(sampleProducts);
  console.log(`✅ Seeded ${sampleProducts.length} products!`);
}

main().catch(console.error);
