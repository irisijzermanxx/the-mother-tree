import { ReactNode } from "react";

type SectionProps = {
  id: string;
  step: string;
  eyebrow: string;
  title: string;
  description: string;
  tone?: "light" | "mint" | "sand";
  reverse?: boolean;
  children?: ReactNode;
};

const toneMap = {
  light: "bg-[color:var(--color-off-white)]",
  mint: "bg-[color:var(--color-mint)]/40",
  sand: "bg-[color:var(--color-sand-light)]",
};

export default function Section({
  id,
  step,
  eyebrow,
  title,
  description,
  tone = "light",
  reverse,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`relative py-24 sm:py-32 scroll-mt-20 ${toneMap[tone]}`}
    >
      <div className="relative max-w-6xl mx-auto px-6">
        <div
          className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
            reverse ? "lg:[&>div:first-child]:order-2" : ""
          }`}
        >
          <div>
            <p className="font-script text-3xl text-[color:var(--color-brown)] leading-none">
              {step}
            </p>
            <span className="block mt-4 divider" />
            <p className="text-[11px] uppercase tracking-[0.35em] text-[color:var(--color-sage)] mt-5">
              {eyebrow}
            </p>
            <h2 className="font-display text-4xl sm:text-5xl mt-3 text-[color:var(--color-brown)] leading-tight">
              {title}
            </h2>
            <p className="mt-6 text-base sm:text-lg leading-relaxed text-[color:var(--color-brown-deep)]/85 max-w-xl">
              {description}
            </p>
          </div>
          <div>
            <div className="aspect-[4/5] sm:aspect-[5/4] rounded-2xl bg-white ring-1 ring-[color:var(--color-sand)]/30 shadow-xl shadow-[#6b3d0a]/5 overflow-hidden relative">
              {children ?? (
                <div className="absolute inset-0 grid place-items-center text-[color:var(--color-brown-deep)]/30 text-sm">
                  Plek voor jouw content
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
