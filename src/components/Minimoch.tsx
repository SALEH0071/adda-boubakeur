import SectionHead from "./SectionHead";
import Reveal from "./Reveal";

const ICONS: Record<string, React.ReactNode> = {
  message: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  ),
  video: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m22 8-6 4 6 4V8Z" />
      <rect x="2" y="6" width="14" height="12" rx="2" />
    </svg>
  ),
  image: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="9" cy="9" r="2" />
      <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
    </svg>
  ),
  mic: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <line x1="12" x2="12" y1="19" y2="22" />
    </svg>
  ),
  coins: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="8" cy="8" r="6" />
      <path d="M18.09 10.37A6 6 0 1 1 10.34 18" />
      <path d="M7 6h1v4" />
      <path d="m16.71 13.88.7.71-2.82 2.82" />
    </svg>
  ),
  card: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="14" x="2" y="5" rx="2" />
      <line x1="2" x2="22" y1="10" y2="10" />
    </svg>
  ),
};

const FEATURES = [
  { icon: "message", title: "Real-Time Messaging", desc: "Communicate instantly across the platform." },
  { icon: "video", title: "Video Sharing", desc: "Send and play video content natively." },
  { icon: "image", title: "Image Sharing & Uploads", desc: "Upload, store and share images." },
  { icon: "mic", title: "Voice Messages", desc: "Record and send audio in-chat." },
  { icon: "coins", title: "Currency Transfers", desc: "Send and receive minimoch — natively." },
  { icon: "card", title: "Integrated Payments", desc: "Pay through the built-in payment flow." },
];

const AUDIT = [
  { prompt: "./pentest --manual --assist artex", out: null },
  { prompt: null, out: "[INIT  ] 2026-10-10 — engagement window opened" },
  { prompt: null, out: "[RECON ] attack surface mapped — web, API, payment core" },
  { prompt: null, out: "[ATTACK] auth, uploads, media & wallet flows — OWASP Top 10" },
  { prompt: null, out: "[FIX   ] findings triaged and patched at the source" },
  { prompt: null, out: "[CLOSE ] 2026-12-10 — 60-day manual audit complete" },
  { prompt: null, out: "[STATUS] MINIMOCH — IN CIRCULATION" },
];

const AUDIT_STATS = [
  { v: "60", l: "DAYS — MANUAL PENTEST" },
  { v: "ARTEX", l: "AGENT-ASSISTED TESTING" },
  { v: "10.10→12.10", l: "2026 ENGAGEMENT WINDOW" },
];

const STACK_CHIPS = [
  "FULL-STACK",
  "FRONT-END",
  "BACK-END",
  "CRYPTOCURRENCY",
  "PAYMENTS",
  "REAL-TIME",
  "OWASP-DRIVEN",
];

export default function Minimoch() {
  return (
    <section id="minimoch" className="relative py-24 md:py-32 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 78% 30%, rgba(225,6,0,0.08), transparent 70%)",
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <SectionHead
          index="04"
          kicker="PROJECT VAULT"
          title="Flagship: minimoch"
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* ---- left: the build ---- */}
          <div>
            <Reveal>
              <div className="inline-flex items-center gap-3 border border-line bg-coal/80 px-4 py-2 mb-7">
                <span className="pulse-dot" aria-hidden="true" />
                <span className="font-mono text-[10px] tracking-[0.22em] text-fog">
                  FLAGSHIP BUILD // 2026 — LIVE IN CIRCULATION
                </span>
              </div>
            </Reveal>

            <Reveal delay={60}>
              <h3 className="text-2xl md:text-3xl font-bold text-bone leading-snug">
                A digital currency —{" "}
                <span className="text-ember">built, launched and attacked</span>{" "}
                by the same person.
              </h3>
              <p className="mt-5 text-fog leading-[1.9]">
                I created <span className="text-bone font-medium">minimoch</span>{" "}
                — my own digital currency — and brought it into circulation.
                Then I engineered the platform around it end-to-end, front-end
                and back-end, packed with modern features:
              </p>
            </Reveal>

            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {FEATURES.map((f, i) => (
                <Reveal key={f.title} delay={i * 60}>
                  <div className="card p-5 flex items-start gap-4 h-full">
                    <span className="text-ember shrink-0 mt-[2px]">
                      {ICONS[f.icon]}
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-bone">
                        {f.title}
                      </div>
                      <div className="text-[13px] text-fog mt-1 leading-relaxed">
                        {f.desc}
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={140}>
              <div className="mt-8 flex flex-wrap gap-2.5">
                {STACK_CHIPS.map((c) => (
                  <span key={c} className="chip">
                    {c}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          {/* ---- right: the audit ---- */}
          <div className="lg:sticky lg:top-24">
            <Reveal delay={100}>
              <div className="term">
                <div className="term-head">
                  <span className="term-dot" style={{ background: "#e10600" }} />
                  <span className="term-dot" style={{ background: "#5a0200" }} />
                  <span className="term-dot" style={{ background: "#2b2b2b" }} />
                  <span className="ml-3 font-mono text-[11px] text-fog">
                    root@minimoch:~ — security audit
                  </span>
                </div>
                <div className="p-5 font-mono text-[12.5px] leading-[2.1]">
                  {AUDIT.map((line, i) => (
                    <div
                      key={i}
                      className="term-line"
                      style={{ animationDelay: `${0.25 + i * 0.28}s` }}
                    >
                      {line.prompt !== null ? (
                        <>
                          <span className="text-ember">root@minimoch</span>
                          <span className="text-fog">:~$ </span>
                          <span className="text-bone">{line.prompt}</span>
                          <br />
                        </>
                      ) : (
                        <span
                          className={
                            line.out?.startsWith("[STATUS]")
                              ? "text-ember font-semibold"
                              : "text-blood"
                          }
                        >
                          {line.out}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <div className="mt-5 grid grid-cols-3 border border-line divide-x divide-line bg-coal/60">
                {AUDIT_STATS.map((s) => (
                  <div key={s.l} className="p-4 text-center">
                    <div className="font-mono text-lg md:text-xl font-bold text-bone tabular-nums">
                      {s.v}
                    </div>
                    <div className="mt-2 font-mono text-[9px] tracking-[0.18em] text-fog">
                      {s.l}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={220}>
              <p className="mt-6 font-mono text-[10px] text-fog/70 leading-[1.9]">
                $ echo &quot;I don&apos;t just break systems — I build them,
                then attack them myself until they hold.&quot;
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
