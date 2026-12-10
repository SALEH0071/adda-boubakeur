import SectionHead from "./SectionHead";
import Reveal from "./Reveal";
import SkillBar from "./SkillBar";

const CORE = [
  {
    title: "Web Application Penetration Testing",
    desc: "Full-scope security assessments following OWASP and PTES methodologies.",
  },
  {
    title: "Vulnerability Assessment & Risk Management",
    desc: "From discovery to prioritized, business-aware remediation plans.",
  },
  {
    title: "Ethical Hacking & Responsible Disclosure",
    desc: "82+ vulnerabilities reported ethically across international platforms.",
  },
  {
    title: "OWASP Top 10 & WSTG Methodology",
    desc: "Structured, repeatable testing against industry-standard frameworks.",
  },
  {
    title: "Security Auditing & Compliance",
    desc: "Audits mapped to compliance frameworks with actionable guidance.",
  },
  {
    title: "Secure Code Review & Threat Modeling",
    desc: "Finding the flaw before the code ever ships to production.",
  },
];

const TOOLS = [
  "Burp Suite Professional",
  "Nmap",
  "Metasploit",
  "Wireshark",
  "SQLMap",
  "Hydra",
  "Nikto",
  "Dirb",
  "Postman",
];

const PLATFORMS = [
  "HackerOne",
  "TryHackMe",
  "Hack The Box",
  "PortSwigger Web Security Academy",
];

const LANGS = [
  { name: "JavaScript", pct: 90, level: "Advanced" },
  { name: "HTML / CSS", pct: 90, level: "Advanced" },
  { name: "Python", pct: 65, level: "Intermediate" },
  { name: "PHP", pct: 65, level: "Intermediate" },
  { name: "SQL", pct: 65, level: "Intermediate" },
];

export default function Arsenal() {
  return (
    <section
      id="arsenal"
      className="py-24 md:py-32 bg-coal border-y border-line"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHead index="02" kicker="TOOLS OF THE TRADE" title="The Arsenal" />

        <div className="grid gap-14 lg:gap-20">
          {/* core competencies */}
          <div>
            <Reveal>
              <h3 className="font-mono text-xs tracking-[0.25em] text-fog mb-8">
                <span className="text-blood">##</span> CORE COMPETENCIES
              </h3>
            </Reveal>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {CORE.map((c, i) => (
                <Reveal key={c.title} delay={i * 70}>
                  <div className="card group p-6 h-full">
                    <div className="font-mono text-blood text-xs mb-3">
                      0{i + 1}
                    </div>
                    <h4 className="text-bone font-semibold mb-2.5 leading-snug group-hover:text-ember transition-colors">
                      {c.title}
                    </h4>
                    <p className="text-sm text-fog leading-relaxed">{c.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-14">
            {/* weapons + platforms */}
            <div className="space-y-12">
              <div>
                <Reveal>
                  <h3 className="font-mono text-xs tracking-[0.25em] text-fog mb-6">
                    <span className="text-blood">##</span> SECURITY TOOLS
                  </h3>
                </Reveal>
                <Reveal delay={80}>
                  <div className="flex flex-wrap gap-2.5">
                    {TOOLS.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </Reveal>
              </div>

              <div>
                <Reveal>
                  <h3 className="font-mono text-xs tracking-[0.25em] text-fog mb-6">
                    <span className="text-blood">##</span> TRAINING GROUNDS
                  </h3>
                </Reveal>
                <Reveal delay={80}>
                  <div className="flex flex-wrap gap-2.5">
                    {PLATFORMS.map((p) => (
                      <span key={p} className="chip">
                        {p}
                      </span>
                    ))}
                  </div>
                </Reveal>
              </div>
            </div>

            {/* programming bars */}
            <div>
              <Reveal>
                <h3 className="font-mono text-xs tracking-[0.25em] text-fog mb-6">
                  <span className="text-blood">##</span> PROGRAMMING
                </h3>
              </Reveal>
              <div className="card p-7">
                {LANGS.map((l, i) => (
                  <SkillBar key={l.name} {...l} delay={i * 120} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
