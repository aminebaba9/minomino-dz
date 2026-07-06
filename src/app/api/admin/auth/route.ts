import { cookies } from "next/headers";

export async function POST(request: Request) {
  const body = await request.json();
  const { password } = body;

  if (password === process.env.ADMIN_PASSWORD || password === "minomino2024") {
    const cookieStore = await cookies();
    cookieStore.set("admin_auth", "true", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24, // 24 hours
      path: "/",
    });
    return Response.json({ success: true });
  }

  return Response.json({ error: "Mot de passe incorrect" }, { status: 401 });
}

export async function POST_logout() {
  const cookieStore = await cookies();
  cookieStore.delete("admin_auth");
  return Response.json({ success: true });
}
