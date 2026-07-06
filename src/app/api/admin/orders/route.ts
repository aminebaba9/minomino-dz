import { db } from "@/db";
import { orders } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

// GET all orders
export async function GET() {
  const all = await db.select().from(orders).orderBy(desc(orders.createdAt));
  return Response.json(all);
}

// PUT update order status
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const id = body.id;
    if (!id || !body.status) {
      return Response.json({ error: "ID et status requis" }, { status: 400 });
    }

    const result = await db
      .update(orders)
      .set({ status: body.status })
      .where(eq(orders.id, parseInt(id)))
      .returning();

    if (!result.length) {
      return Response.json({ error: "Commande non trouvée" }, { status: 404 });
    }

    return Response.json(result[0]);
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Erreur" }, { status: 500 });
  }
}
