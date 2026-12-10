import SectionHead from "./SectionHead";
import Reveal from "./Reveal";

const ICONS: Record<string, React.ReactNode> = {
  hof: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
    </svg>
  ),
  badge: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
  award: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="8" r="6" />
      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
    </svg>
  ),
  shield: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
  target: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  ),
  coin: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="8" cy="8" r="6" />
      <path d="M18.09 10.37A6 6 0 1 1 10.34 18" />
      <path d="M7 6h1v4" />
      <path d="m16.71 13.88.7.71-2.82 2.82" />
    </svg>
  ),
};

const TROPHIES = [
  {
    icon: "coin",
    year: "2026",
    title: "minimoch — Currency Launch",
    org: "Creator & Security Architect",
    desc: "Created the minimoch digital currency and built its full-stack platform — manually penetration-tested for 60 days before entering circulation.",
  },
  {
    icon: "hof",
    year: "2025",
    title: "Hall of Fame Recognition",
    org: "Roke — United Kingdom",
    desc: "Recognized in Roke UK's Hall of Fame for security research contributions.",
  },
  {
    icon: "badge",
    year: "2025",
    title: "3 Achievement Badges",
    org: "HackerOne Platform",
    desc: "Vulnerabilities identified in national security systems after responsible disclosures.",
  },
  {
    icon: "award",
    year: "2025",
    title: "Certificate of Appreciation + Reward",
    org: "Algerian Company",
    desc: "Awarded for outstanding performance on a 54-day enterprise penetration testing engagement.",
  },
  {
    icon: "shield",
    year: "CONFIRMED",
    title: "Samsung Vulnerability",
    org: "Responsible Disclosure",
    desc: "Discovered a confirmed security vulnerability in Samsung systems and disclosed it to their security team.",
  },
  {
    icon: "target",
    year: "82+",
    title: "Responsible Disclosures",
    org: "International Platforms",
    desc: "Vulnerabilities discovered and responsibly reported across international platforms.",
  },
];

export default function Trophies() {
  return (
    <section id="trophies" className="py-24 md:py-32 bg-coal border-y border-line relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(225,6,0,0.13) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <SectionHead index="05" kicker="PROOF OF WORK" title="Trophy Room" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {TROPHIES.map((t, i) => (
            <Reveal key={t.title} delay={i * 70}>
              <div className="card group p-7 h-full flex flex-col">
                <div className="flex items-start justify-between mb-6">
                  <span className="text-ember group-hover:text-blood transition-colors">
                    {ICONS[t.icon]}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.2em] border border-line text-fog px-2.5 py-1 group-hover:border-blood/60 group-hover:text-ember transition-colors">
                    {t.year}
                  </span>
                </div>
                <h3 className="text-bone font-semibold text-lg leading-snug mb-1.5">
                  {t.title}
                </h3>
                <div className="font-mono text-[11px] text-ember/80 mb-4">
                  {t.org}
                </div>
                <p className="text-sm text-fog leading-relaxed">{t.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
