import SectionHead from "./SectionHead";
import Reveal from "./Reveal";

const PROFILE = [
  { k: "NAME", v: "Boubakeur Adda Ould Bensaleh" },
  { k: "ROLE", v: "Web Application Penetration Tester" },
  { k: "BASE", v: "Algeria — UTC+1" },
  { k: "FOCUS", v: "Web apps, APIs, secure code review" },
  { k: "BUILD", v: "minimoch — currency & platform creator" },
  { k: "STATUS", v: "Open to opportunities", pulse: true },
];

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHead index="01" kicker="WHOAMI" title="The Human Firewall" />

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          <div className="lg:col-span-3 space-y-6">
            <Reveal>
              <p className="text-fog leading-[1.9]">
                I am a{" "}
                <span className="text-bone font-medium">
                  results-driven cybersecurity specialist
                </span>{" "}
                with 8+ years of experience in web application penetration
                testing, vulnerability assessment, and security auditing —
                built on OWASP Top 10 methodology, ethical hacking, and
                precision security reporting.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <p className="text-fog leading-[1.9]">
                My track record includes{" "}
                <span className="text-ember font-medium">
                  82+ vulnerabilities
                </span>{" "}
                identified for international organizations — among them a
                confirmed flaw in Samsung systems, disclosed responsibly to
                their security team. But finding bugs is only half the job:
                my reports are written to be acted on, driving a{" "}
                <span className="text-bone font-medium">95% remediation rate</span>{" "}
                on a recent enterprise engagement.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <p className="text-fog leading-[1.9]">
                And I don&apos;t just break systems —{" "}
                <span className="text-bone font-medium">I build them</span>.
                In 2026 I created{" "}
                <span className="text-ember font-medium">minimoch</span>, my
                own digital currency, engineered its full-stack platform from
                the ground up, then spent 60 days attacking it myself before
                putting it into circulation.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <p className="text-fog leading-[1.9]">
                A strong communicator who bridges security findings and
                engineering action — technical briefings, remediation
                workshops, and reports developers actually read. Fluent in{" "}
                <span className="text-bone">Arabic</span>,{" "}
                <span className="text-bone">French</span>, and{" "}
                <span className="text-bone">English</span>.
              </p>
            </Reveal>
            <Reveal delay={400}>
              <blockquote className="relative border-l-2 border-blood pl-6 py-2 mt-2">
                <p className="font-mono text-sm text-ember leading-relaxed">
                  &quot;The best defense is a relentless offense — executed
                  ethically.&quot;
                </p>
                <span className="absolute -left-[6px] top-1/2 -translate-y-1/2 w-[10px] h-[10px] bg-blood rotate-45" />
              </blockquote>
            </Reveal>
          </div>

          <div className="lg:col-span-2">
            <Reveal delay={150}>
              <div className="card p-7">
                <div className="font-mono text-[11px] tracking-[0.25em] text-fog mb-6">
                  $ cat profile.json
                </div>
                <dl className="space-y-5">
                  {PROFILE.map((row) => (
                    <div
                      key={row.k}
                      className="flex items-start justify-between gap-4 border-b border-line pb-4 last:border-0 last:pb-0"
                    >
                      <dt className="font-mono text-[10px] tracking-[0.2em] text-fog pt-1">
                        {row.k}
                      </dt>
                      <dd className="text-sm text-bone text-right flex items-center gap-2">
                        {row.pulse && (
                          <span className="pulse-dot" aria-hidden="true" />
                        )}
                        {row.v}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
