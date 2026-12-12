import { cookies } from "next/headers";
import { authenticated } from "../lib/auth";
export const cookieName = "scout_session";
export async function hasSession() {
  return authenticated((await cookies()).get(cookieName)?.value);
}
