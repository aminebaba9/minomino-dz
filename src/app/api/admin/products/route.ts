import { db } from "@/db";
import { products, orders } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

// GET all products
export async function GET() {
  const all = await db.select().from(products).orderBy(desc(products.createdAt));
  return Response.json(all);
}

// POST create product
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = await db
      .insert(products)
      .values({
        name: body.name,
        description: body.description || "",
        price: parseFloat(body.price),
        category: body.category,
        ages: body.ages || [],
        colors: body.colors || [],
        sizes: body.sizes || [],
        image: body.image || "",
        inStock: body.inStock !== false,
        featured: body.featured || false,
      })
      .returning();
    return Response.json(result[0]);
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Erreur" }, { status: 500 });
  }
}

// PUT update product
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const id = body.id;
    if (!id) return Response.json({ error: "ID requis" }, { status: 400 });

    const result = await db
      .update(products)
      .set({
        name: body.name,
        description: body.description || "",
        price: parseFloat(body.price),
        category: body.category,
        ages: body.ages || [],
        colors: body.colors || [],
        sizes: body.sizes || [],
        image: body.image || "",
        inStock: body.inStock !== undefined ? body.inStock : true,
        featured: body.featured || false,
      })
      .where(eq(products.id, parseInt(id)))
      .returning();

    if (!result.length) {
      return Response.json({ error: "Produit non trouvé" }, { status: 404 });
    }

    return Response.json(result[0]);
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Erreur" }, { status: 500 });
  }
}

// DELETE product
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) return Response.json({ error: "ID requis" }, { status: 400 });

    await db.delete(products).where(eq(products.id, parseInt(id)));
    return Response.json({ success: true });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Erreur" }, { status: 500 });
  }
}
