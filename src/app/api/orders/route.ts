import { db } from "@/db";
import { products, orders } from "@/db/schema";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { customerName, phone, address, city, notes, items, total } = body;

    if (!customerName || !phone || !address || !city || !items || !total) {
      return Response.json({ error: "Tous les champs sont requis" }, { status: 400 });
    }

    const order = await db
      .insert(orders)
      .values({
        customerName,
        phone,
        address,
        city,
        notes: notes || "",
        items: items,
        total,
        status: "en_attente",
      })
      .returning({ id: orders.id });

    return Response.json({ orderId: order[0].id });
  } catch (error) {
    console.error("Error creating order:", error);
    return Response.json({ error: "Erreur lors de la création de la commande" }, { status: 500 });
  }
}
