"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  createUser,
  findUserByEmail,
  signSession,
  verifyPassword,
  SESSION_COOKIE,
  SESSION_MAX_AGE_SEC,
} from "@/lib/auth";

const ACCESS_CODE = process.env.ACCESS_CODE ?? "mothertree2026";

export type AuthResult = { ok: true } | { ok: false; error: string };

async function setSession(payload: {
  userId: string;
  email: string;
  name: string;
}) {
  const token = signSession(payload);
  const jar = await cookies();
  jar.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE_SEC,
  });
}

export async function loginAction(
  _prev: AuthResult | null,
  formData: FormData
): Promise<AuthResult> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { ok: false, error: "Vul je email en wachtwoord in." };
  }

  const user = await findUserByEmail(email);
  if (!user || !verifyPassword(password, user.passwordHash)) {
    return { ok: false, error: "Email of wachtwoord klopt niet." };
  }

  await setSession({ userId: user.id, email: user.email, name: user.name });
  redirect("/");
}

export async function registerAction(
  _prev: AuthResult | null,
  formData: FormData
): Promise<AuthResult> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const code = String(formData.get("code") ?? "").trim();

  if (!name || !email || !password || !code) {
    return { ok: false, error: "Vul alle velden in." };
  }
  if (password.length < 8) {
    return { ok: false, error: "Wachtwoord moet minstens 8 tekens zijn." };
  }
  if (code.toLowerCase() !== ACCESS_CODE.toLowerCase()) {
    return { ok: false, error: "De toegangscode klopt niet." };
  }

  try {
    const user = await createUser({ name, email, password });
    await setSession({ userId: user.id, email: user.email, name: user.name });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Er ging iets mis.";
    return { ok: false, error: msg };
  }
  redirect("/");
}

export async function logoutAction(): Promise<void> {
  const jar = await cookies();
  jar.delete(SESSION_COOKIE);
  redirect("/login");
}
