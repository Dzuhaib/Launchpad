import { cookies } from "next/headers";
import { AVZ_COOKIE_NAME, verifyAdminSessionToken } from "@/lib/avz/auth";

export async function isAdminAuthenticated() {
  const cookieStore = await cookies();
  return verifyAdminSessionToken(cookieStore.get(AVZ_COOKIE_NAME)?.value);
}
