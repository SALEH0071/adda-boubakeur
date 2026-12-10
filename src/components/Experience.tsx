import SectionHead from "./SectionHead";
import Reveal from "./Reveal";

const JOBS = [
  {
    period: "OCT 2026 — DEC 2026",
    role: "Founder & Security Architect",
    org: "minimoch — Digital Currency & Platform",
    points: [
      "Created minimoch — a digital currency — and brought it into circulation.",
      "Built the full-stack platform end-to-end (front-end + back-end): real-time messaging, video and image sharing, image uploads, voice messages, native transfers of the currency, and integrated payments.",
      "Ran a 60-day manual penetration test of the entire platform (Oct 10 → Dec 10, 2026), assisted by Artex Agent — verifying every layer against real attacks before launch.",
    ],
  },
  {
    period: "2023 — PRESENT",
    role: "Penetration Tester",
    org: "Algerian Company",
    points: [
      "Led a 54-day certified penetration testing engagement for a large-scale enterprise web application, following OWASP and PTES methodologies.",
      "Identified 32 critical/high-severity vulnerabilities, including SQL Injection, XSS, Authentication Bypass, and IDOR.",
      "Delivered comprehensive technical reports with detailed remediation guidance — driving a 95% remediation rate within two months.",
      "Delivered 5+ hours of technical briefings to 20+ developers and managers, improving secure coding practices.",
      "Received Certificate of Appreciation and a financial reward for outstanding performance.",
    ],
  },
  {
    period: "2023 — 2026",
    role: "Security Researcher",
    org: "Roke — United Kingdom",
    points: [
      "Discovered a confirmed security vulnerability in Samsung systems and responsibly disclosed it to their security team.",
      "Achieved Hall of Fame recognition from Roke UK (2025).",
      "Earned 3 achievement badges on the HackerOne platform (2025) by identifying vulnerabilities in national security systems through responsible disclosures.",
    ],
  },
  {
    period: "2021 — 2023",
    role: "Advanced Training",
    org: "Self-Directed",
    points: [
      "Web application security and vulnerability research.",
      "Python / JavaScript / PHP programming.",
      "Professional English and French communication.",
    ],
  },
  {
    period: "2016 — 2021",
    role: "Foundation Phase",
    org: "Self-Directed",
    points: [
      "Cybersecurity principles and ethical hacking methodologies.",
      "Penetration testing tools and security research mindset.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHead index="03" kicker="OPERATION HISTORY" title="Field Experience" />

        <div className="tl space-y-12">
          {JOBS.map((job, i) => (
            <div key={job.role} className="relative">
              <span className="tl-dot" aria-hidden="true" />
              <Reveal delay={i * 60}>
                <div className="font-mono text-[11px] tracking-[0.22em] text-ember mb-2">
                  {job.period}
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-bone">
                  {job.role}
                </h3>
                <div className="font-mono text-xs text-fog mt-1 mb-5">
                  @ {job.org}
                </div>
                <ul className="space-y-3 max-w-3xl">
                  {job.points.map((p) => (
                    <li key={p} className="flex gap-3 text-sm text-fog leading-relaxed">
                      <span className="text-blood font-mono shrink-0 mt-[2px]">
                        ▸
                      </span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
