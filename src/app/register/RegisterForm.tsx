"use client";

import { useActionState } from "react";
import { registerAction, type AuthResult } from "../actions/auth";

const initial: AuthResult | null = null;

export default function RegisterForm() {
  const [state, formAction, pending] = useActionState(registerAction, initial);

  const fieldClass =
    "w-full px-5 py-3 rounded-full bg-[color:var(--color-off-white)] border border-[color:var(--color-sand)]/40 focus:border-[color:var(--color-brown)] focus:outline-none focus:ring-2 focus:ring-[color:var(--color-sand)]/40 transition placeholder:text-[color:var(--color-brown-deep)]/40 text-[color:var(--color-brown-deep)]";

  return (
    <form action={formAction} className="mt-7 space-y-3">
      <input
        type="text"
        name="name"
        placeholder="Voornaam"
        autoComplete="given-name"
        required
        className={fieldClass}
      />
      <input
        type="email"
        name="email"
        placeholder="Emailadres"
        autoComplete="email"
        required
        className={fieldClass}
      />
      <input
        type="password"
        name="password"
        placeholder="Wachtwoord (min. 8 tekens)"
        autoComplete="new-password"
        minLength={8}
        required
        className={fieldClass}
      />
      <input
        type="text"
        name="code"
        placeholder="Toegangscode"
        autoComplete="off"
        required
        className={fieldClass}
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
        {pending ? "Bezig…" : "Account aanmaken"}
      </button>
    </form>
  );
}
