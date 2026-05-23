import Image from "next/image";
import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, verifySession } from "@/lib/auth";
import RegisterForm from "./RegisterForm";

export default async function RegisterPage() {
  const jar = await cookies();
  if (verifySession(jar.get(SESSION_COOKIE)?.value)) redirect("/");

  return (
    <main className="relative min-h-screen flex items-center justify-center bg-[color:var(--color-sand-light)] overflow-hidden py-12">
      <div className="grain absolute inset-0" />
      <div className="relative z-10 w-full max-w-md mx-auto px-6">
        <div className="bg-white/70 backdrop-blur-md rounded-2xl shadow-xl shadow-[#6b3d0a]/10 p-10 fade-up">
          <div className="flex justify-center">
            <Image
              src="/logo.png"
              alt="The Mother Tree"
              width={220}
              height={150}
              priority
              className="h-auto w-40"
              style={{ filter: "invert(1) hue-rotate(180deg) brightness(1.35) contrast(0.85)" }}
            />
          </div>
          <p className="text-[10px] uppercase tracking-[0.35em] text-[color:var(--color-sand)] text-center mt-4">
            Powered by Nature
          </p>
          <h1 className="font-display text-3xl mt-5 text-center text-[color:var(--color-brown)]">
            Maak je account aan
          </h1>
          <span className="block mx-auto mt-3 divider" />
          <p className="text-sm mt-5 text-center text-[color:var(--color-brown-deep)]/80">
            Vul je gegevens in en je toegangscode.
          </p>

          <RegisterForm />

          <p className="mt-8 text-xs text-center text-[color:var(--color-brown-deep)]/60">
            Heb je al een account?{" "}
            <Link
              href="/login"
              className="text-[color:var(--color-brown)] underline underline-offset-2"
            >
              Log in
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
