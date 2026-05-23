"use client";

import { useActionState } from "react";
import { loginAction, type AuthResult } from "../actions/auth";

const initial: AuthResult | null = null;

export default function LoginForm() {
  const [state, formAction, pending] = useActionState(loginAction, initial);

  return (
    <form action={formAction} className="mt-7 space-y-3">
      <input
        type="email"
        name="email"
        placeholder="Emailadres"
        autoComplete="email"
        required
        className="w-full px-5 py-3 rounded-full bg-[color:var(--color-off-white)] border border-[color:var(--color-sand)]/40 focus:border-[color:var(--color-brown)] focus:outline-none focus:ring-2 focus:ring-[color:var(--color-sand)]/40 transition placeholder:text-[color:var(--color-brown-deep)]/40 text-[color:var(--color-brown-deep)]"
      />
      <input
        type="password"
        name="password"
        placeholder="Wachtwoord"
        autoComplete="current-password"
        required
        className="w-full px-5 py-3 rounded-full bg-[color:var(--color-off-white)] border border-[color:var(--color-sand)]/40 focus:border-[color:var(--color-brown)] focus:outline-none focus:ring-2 focus:ring-[color:var(--color-sand)]/40 transition placeholder:text-[color:var(--color-brown-deep)]/40 text-[color:var(--color-brown-deep)]"
      />
      {state && !state.ok && (
        <p className="text-sm text-[color:var(--color-brown)] text-center pt-1">
          {state.error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="w-full px-5 py-3 rounded-full bg-[color:var(--color-brown)] text-[color:var(--color-off-white)] tracking-wide hover:bg-[color:var(--color-brown-deep)] disabled:opacity-60 disabled:cursor-not-allowed transition"
      >
        {pending ? "Bezig…" : "Inloggen"}
      </button>
    </form>
  );
}
