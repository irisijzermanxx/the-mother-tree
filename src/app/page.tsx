import Image from "next/image";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Section from "@/components/Section";
import { SESSION_COOKIE, verifySession } from "@/lib/auth";
import { logoutAction } from "./actions/auth";

const navItems = [
  { id: "intro", label: "Intro" },
  { id: "transmissie", label: "1. Overgave" },
  { id: "adem", label: "2. Bewustwording" },
  { id: "creatief", label: "3. Expansie" },
  { id: "tools", label: "4. Praktisch" },
];

export default async function Page() {
  const jar = await cookies();
  const session = verifySession(jar.get(SESSION_COOKIE)?.value);
  if (!session) redirect("/login");

  return (
    <>
      <div className="min-h-screen bg-[color:var(--color-sand-light)]">
        {/* Top nav */}
        <header className="sticky top-0 z-30 backdrop-blur-md bg-[color:var(--color-sand-light)]/85 border-b border-[color:var(--color-sand)]/30">
          <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
            <a href="#intro" className="flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="The Mother Tree"
                width={120}
                height={80}
                className="h-10 w-auto"
                style={{ filter: "invert(1) hue-rotate(180deg) brightness(1.35) contrast(0.85)" }}
              />
              <span className="font-display text-base tracking-[0.2em] text-[color:var(--color-brown)] hidden sm:inline">
                THE MOTHER TREE
              </span>
            </a>
            <nav className="hidden md:flex items-center gap-6 text-sm">
              {navItems.map((n) => (
                <a
                  key={n.id}
                  href={`#${n.id}`}
                  className="text-[color:var(--color-brown-deep)]/70 hover:text-[color:var(--color-brown)] transition"
                >
                  {n.label}
                </a>
              ))}
              <form action={logoutAction}>
                <button
                  type="submit"
                  className="text-[color:var(--color-brown-deep)]/60 hover:text-[color:var(--color-brown)] text-xs uppercase tracking-[0.2em] transition"
                  title={`Uitloggen ${session.name}`}
                >
                  Uitloggen
                </button>
              </form>
            </nav>
          </div>
        </header>

        {/* Hero / Intro */}
        <section
          id="intro"
          className="relative overflow-hidden scroll-mt-20 bg-[color:var(--color-sand-light)]"
        >
          <div className="grain absolute inset-0" />
          <div className="relative max-w-6xl mx-auto px-6 py-20 sm:py-28">
            <div className="grid lg:grid-cols-[auto_1fr] gap-12 lg:gap-16 items-center fade-up">
              {/* Foto links, klein */}
              <div className="mx-auto lg:mx-0 w-56 sm:w-64 shrink-0">
                <Image
                  src="/danielle-tree.jpg"
                  alt="Danielle in de natuur"
                  width={600}
                  height={800}
                  priority
                  className="w-full h-auto rounded-2xl shadow-xl shadow-[#6b3d0a]/15 ring-1 ring-[color:var(--color-sand)]/40 object-cover"
                />
              </div>

              {/* Tekst rechts */}
              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start gap-3 text-[color:var(--color-brown)]">
                  <Image
                    src="/logo.png"
                    alt="The Mother Tree"
                    width={60}
                    height={40}
                    priority
                    className="h-7 w-auto"
                    style={{ filter: "invert(1) hue-rotate(180deg) brightness(1.35) contrast(0.85)" }}
                  />
                  <span className="text-[10px] uppercase tracking-[0.4em]">
                    The Mother Tree
                  </span>
                </div>

                <p className="font-script text-3xl text-[color:var(--color-brown)] mt-6">
                  Welkom thuis, {session.name}
                </p>
                <span className="block mt-3 divider mx-auto lg:mx-0" />

                <h1 className="font-display text-5xl sm:text-6xl mt-6 text-[color:var(--color-brown)] leading-[1.05]">
                  <span className="italic text-[color:var(--color-forest)]">
                    How it feels
                  </span>
                  <br />
                  to be me
                </h1>

                <p className="mt-7 font-display italic text-xl sm:text-2xl leading-snug text-[color:var(--color-forest)] max-w-xl mx-auto lg:mx-0">
                  In 4 stappen meer veiligheid in jezelf.
                </p>

                <p className="mt-6 text-base leading-relaxed text-[color:var(--color-brown-deep)]/85 max-w-xl mx-auto lg:mx-0">
                  Ik neem je in 4 stappen mee dichterbij naar de veiligheid
                  in jezelf. Door deze 4 stappen te volgen kan je op een
                  laagdrempelige manier al een wereld van verschil ervaren.
                  Je krijgt praktische tips die je dagelijks kan gebruiken.
                </p>

                <p className="mt-4 text-base leading-relaxed text-[color:var(--color-brown-deep)]/85 max-w-xl mx-auto lg:mx-0">
                  Je leert echt hoe je dichtbij jezelf kan blijven ondanks de
                  situaties die extern gebeuren. Deze stappen gaan je helpen
                  met je terugbrengen naar wie jij werkelijk bent.
                </p>

                <div className="mt-9 flex flex-wrap gap-3 justify-center lg:justify-start">
                  <a
                    href="#video-intro"
                    className="px-7 py-3 rounded-full bg-[color:var(--color-brown)] text-[color:var(--color-off-white)] tracking-wide hover:bg-[color:var(--color-brown-deep)] transition"
                  >
                    Bekijk de intro
                  </a>
                  <a
                    href="#adem"
                    className="px-7 py-3 rounded-full border border-[color:var(--color-brown)]/30 text-[color:var(--color-brown)] hover:bg-white/60 transition"
                  >
                    Start je reis
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Intro video */}
        <section
          id="video-intro"
          className="relative scroll-mt-20 bg-[color:var(--color-off-white)] py-20 sm:py-28"
        >
          <div className="relative max-w-4xl mx-auto px-6">
            <div className="text-center">
              <p className="font-script text-3xl text-[color:var(--color-brown)]">
                Introductie
              </p>
              <span className="block mx-auto mt-3 divider" />
              <h2 className="font-display text-3xl sm:text-4xl mt-5 text-[color:var(--color-brown)]">
                Een woord van Danielle
              </h2>
              <p className="mt-4 text-base text-[color:var(--color-brown-deep)]/75 max-w-xl mx-auto">
                Klik op play om de intro te bekijken. Neem er rustig de tijd
                voor.
              </p>
            </div>

            <div className="mt-12 mx-auto max-w-3xl">
              <div className="relative aspect-video rounded-2xl overflow-hidden ring-1 ring-[color:var(--color-sand)]/40 shadow-2xl shadow-[#6b3d0a]/15 bg-[color:var(--color-forest)]">
                {/* Vervang de src hieronder door je eigen video bestand (bv. /intro.mp4) */}
                <video
                  controls
                  preload="metadata"
                  poster="/logo.png"
                  className="w-full h-full object-cover"
                >
                  <source src="/intro.mp4" type="video/mp4" />
                  Je browser ondersteunt geen video.
                </video>
                <div className="pointer-events-none absolute inset-0 grid place-items-center text-[color:var(--color-sand-light)]/60 text-sm font-light tracking-wide">
                  {/* Wordt overlapped door video zodra die laadt */}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stap 1: Overgave (Transmissie) */}
        <Section
          id="transmissie"
          step="Stap één"
          eyebrow="Overgave · Transmissie"
          tone="light"
          title="Voel hoe je in je eigen kracht kan staan"
          description="Voel met de transmissie hoe je weer in je eigen kracht kan staan en hoe je echt de veiligheid in jezelf kan voelen."
        >
          <div className="absolute inset-0 flex flex-col p-4 gap-3">
            <div className="relative w-full rounded-xl overflow-hidden bg-[color:var(--color-forest)]">
              <video
                controls
                preload="metadata"
                className="w-full h-auto"
              >
                <source src="/intro-transmissie.mp4" type="video/mp4" />
                Je browser ondersteunt geen video.
              </video>
            </div>
            <div className="mt-auto">
              <p className="font-script text-xl text-[color:var(--color-brown)] text-center">
                Roots of Love
              </p>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[color:var(--color-brown-deep)]/60 text-center mt-1">
                A new beginning · Transmissie
              </p>
              <audio
                controls
                preload="metadata"
                className="w-full mt-2"
              >
                <source src="/transmissie.m4a" type="audio/mp4" />
                Je browser ondersteunt geen audio.
              </audio>
            </div>
          </div>
        </Section>

        {/* Stap 2: Bewustwording (Ademhaling) */}
        <Section
          id="adem"
          step="Stap twee"
          eyebrow="Bewustwording · Ademhaling"
          tone="mint"
          reverse
          title="De kracht van je ademhaling"
          description="Wees je bewust van de kracht van je ademhaling en gebruik deze tool steeds opnieuw wanneer jij het nodig hebt."
        >
          <div className="absolute inset-0 grid place-items-center">
            <div className="text-center px-6">
              <div className="mx-auto w-20 h-20 rounded-full bg-[color:var(--color-mint)] grid place-items-center text-3xl text-[color:var(--color-forest)]">
                ✿
              </div>
              <p className="mt-4 text-sm text-[color:var(--color-brown-deep)]/50">
                [Audio ademhalingsoefening komt hier]
              </p>
            </div>
          </div>
        </Section>

        {/* Stap 3: Expansie (Creatieve opdracht) */}
        <Section
          id="creatief"
          step="Stap drie"
          eyebrow="Expansie · Creatieve opdracht"
          tone="sand"
          title="Geef je gevoel expressie"
          description="Geef expressie aan je gevoel op een laagdrempelige, maar ontzettend leuke manier."
        >
          <div className="absolute inset-0 grid place-items-center">
            <div className="text-center px-6">
              <div className="mx-auto w-20 h-20 rounded-full bg-[color:var(--color-sand)]/40 grid place-items-center text-3xl text-[color:var(--color-brown)]">
                ✦
              </div>
              <p className="mt-4 text-sm text-[color:var(--color-brown-deep)]/50">
                [Video of werkblad komt hier]
              </p>
            </div>
          </div>
        </Section>

        {/* Stap 4: Praktische stappen (Teaching) */}
        <Section
          id="tools"
          step="Stap vier"
          eyebrow="Praktische stappen · Teaching"
          tone="light"
          reverse
          title="Handvaten voor in je lichaam"
          description="Ik geef je diverse handvaten waarmee jij nog meer in je lichaam kunt zakken, je veilig kan voelen en rust kan ervaren."
        >
          <div className="absolute inset-0 grid place-items-center">
            <div className="text-center px-6">
              <div className="mx-auto w-20 h-20 rounded-full bg-[color:var(--color-mint)]/60 grid place-items-center text-2xl text-[color:var(--color-forest)]">
                ▶
              </div>
              <p className="mt-4 text-sm text-[color:var(--color-brown-deep)]/50">
                [Video met praktische tools komt hier]
              </p>
            </div>
          </div>
        </Section>

        {/* Footer */}
        <footer className="bg-[color:var(--color-forest)] text-[color:var(--color-sand-light)] py-20">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <Image
              src="/logo.png"
              alt="The Mother Tree"
              width={140}
              height={100}
              className="mx-auto h-20 w-auto opacity-90"
            />
            <p className="font-script text-3xl mt-6 text-[color:var(--color-sand)]">
              Met liefde, Danielle
            </p>
            <span className="block mx-auto mt-5 w-16 h-px bg-[color:var(--color-sand)]/40" />
            <p className="mt-6 text-xs uppercase tracking-[0.35em] text-[color:var(--color-sand-light)]/60">
              The Mother Tree · Powered by Nature
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
