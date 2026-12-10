import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import SkillBar from "./SkillBar";

const LANGUAGES = [
  { name: "Arabic", pct: 100, level: "Native" },
  { name: "French", pct: 90, level: "Fluent" },
  { name: "English", pct: 90, level: "Fluent" },
];

export default function Education() {
  return (
    <section id="education" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHead
          index="06"
          kicker="TRAINING LOG"
          title="Education & Languages"
        />

        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20">
          <div className="tl space-y-10">
            <div className="relative">
              <span className="tl-dot" aria-hidden="true" />
              <Reveal>
                <div className="font-mono text-[11px] tracking-[0.22em] text-ember mb-2">
                  2021
                </div>
                <h3 className="text-xl font-bold text-bone">
                  Baccalaureate in Management &amp; Economics
                </h3>
                <p className="text-sm text-fog mt-2 leading-relaxed max-w-md">
                  Formal education grounded in analytical thinking — later
                  redirected into a self-driven, 8-year journey through
                  offensive security.
                </p>
              </Reveal>
            </div>
            <div className="relative">
              <span className="tl-dot" aria-hidden="true" />
              <Reveal delay={80}>
                <div className="font-mono text-[11px] tracking-[0.22em] text-ember mb-2">
                  2016 — CONTINUOUS
                </div>
                <h3 className="text-xl font-bold text-bone">
                  Structured Self-Directed Training
                </h3>
                <p className="text-sm text-fog mt-2 leading-relaxed max-w-md">
                  Two disciplined phases — foundation (2016–2021) and advanced
                  training (2021–2023) — covering web application security,
                  vulnerability research, and secure programming. Education
                  that shows up in every engagement.
                </p>
              </Reveal>
            </div>
          </div>

          <div>
            <Reveal>
              <h3 className="font-mono text-xs tracking-[0.25em] text-fog mb-6">
                <span className="text-blood">##</span> SPOKEN LANGUAGES
              </h3>
            </Reveal>
            <div className="card p-7">
              {LANGUAGES.map((l, i) => (
                <SkillBar key={l.name} {...l} delay={i * 120} />
              ))}
              <p className="font-mono text-[10px] text-fog mt-5 leading-relaxed">
                $ locale — reporting and briefings delivered in all three.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
