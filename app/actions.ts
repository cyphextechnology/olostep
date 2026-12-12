"use server";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { login, lifetime, revoke } from "../lib/auth";
import { cookieName } from "./session";
export async function signIn(_state: string, form: FormData) {
  const input = z
    .object({
      username: z.string().trim().min(1).max(64),
      password: z.string().min(1).max(128),
    })
    .safeParse({
      username: form.get("username"),
      password: form.get("password"),
    });
  if (!input.success) return "Enter your username and password.";
  try {
    const result = await login(input.data.username, input.data.password);
    if (!result.token) return result.error ?? "Sign-in failed.";
    const secure =
      !!process.env.VERCEL ||
      (await headers()).get("x-forwarded-proto") === "https";
    (await cookies()).set(cookieName, result.token, {
      httpOnly: true,
      secure,
      sameSite: "lax",
      maxAge: lifetime,
      path: "/",
    });
  } catch (e) {
    return (e as { code?: string }).code === "P2021"
      ? "Sign-in needs database setup. Run npm run auth:setup in the project folder."
      : "Cannot reach the sign-in database. Please try again.";
  }
  redirect("/");
}
export async function signOut() {
  const jar = await cookies();
  const token = jar.get(cookieName)?.value;
  if (token)
    await revoke(token).catch(() =>
      console.error("Could not revoke the database session during sign-out."),
    );
  jar.delete(cookieName);
  redirect("/login");
}
