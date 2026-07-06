import { cookies } from "next/headers";

export async function checkAdminAuth(): Promise<boolean> {
  try {
    const cookieStore = await cookies();
    const auth = cookieStore.get("admin_auth");
    return auth?.value === "true";
  } catch {
    return false;
  }
}
