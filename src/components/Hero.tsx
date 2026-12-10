"use client";

import MatrixRain from "./MatrixRain";

function FlagDZ({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 30 20" className={className} role="img" aria-label="Algeria">
      <rect width="15" height="20" fill="#006233" />
      <rect x="15" width="15" height="20" fill="#f2f2f2" />
      <mask id="dz-crescent">
        <rect width="30" height="20" fill="#ffffff" />
        <circle cx="16.7" cy="10" r="4.3" fill="#000000" />
      </mask>
      <circle cx="14.4" cy="10" r="4.9" fill="#d21034" mask="url(#dz-crescent)" />
      <path
        fill="#d21034"
        d="M18.6 8.1 L19.04 9.39 L20.41 9.41 L19.31 10.23 L19.72 11.54 L17.85 10 L17.48 11.54 L17.89 10.23 L16.79 9.41 L18.16 9.39 Z"
      />
    </svg>
  );
}

function GlobeIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" />
      <path d="M2.5 12h19" />
      <ellipse cx="12" cy="12" rx="4.2" ry="9.5" />
      <path d="M4.8 6.2c2.2 1.7 4.7 2.6 7.2 2.6s5-.9 7.2-2.6" />
      <path d="M4.8 17.8c2.2-1.7 4.7-2.6 7.2-2.6s5 .9 7.2 2.6" />
    </svg>
  );
}

/* ---------- chamfered button: glow + 2px frame + dark face ---------- */
function ChamferButton({
  href,
  variant,
  children,
}: {
  href: string;
  variant: "primary" | "ghost";
  children: React.ReactNode;
}) {
  return (
    <a href={href} className="btn-wrap group">
      {variant === "primary" && <span className="btn-glow" aria-hidden="true" />}
      <span className={`btn-frame ${variant === "primary" ? "btn-frame-red" : "btn-frame-grey"}`}>
        <span className={`btn-face ${variant === "primary" ? "btn-face-red" : "btn-face-grey"}`}>
          {children}
        </span>
      </span>
    </a>
  );
}

type EmberCfg = {
  id: number;
  left: string;
  bottom: string;
  size: number;
  dur: string;
  delay: string;
  drift: string;
  peak: number;
};

/* ---------------- ember particle field ---------------- */
/* deterministic pseudo-random (SSR-safe, no Math.random) */
const rnd = (seed: number) => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/* round every value so SSR and client render identical style strings */
const r2 = (v: number) => Math.round(v * 100) / 100;

const EMBERS: EmberCfg[] = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  left: `${r2(58 + rnd(i + 1) * 44)}%`,
  bottom: `${r2(-4 + rnd(i + 21) * 22)}%`,
  size: r2(2 + rnd(i + 41) * 3),
  dur: `${r2(7 + rnd(i + 61) * 9)}s`,
  delay: `${r2(rnd(i + 81) * 9)}s`,
  drift: `${r2((rnd(i + 101) - 0.5) * 44)}px`,
  peak: r2(0.35 + rnd(i + 121) * 0.5),
}));

function Embers() {
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      {EMBERS.map((e) => (
        <span
          key={e.id}
          className="ember"
          style={
            {
              left: e.left,
              bottom: e.bottom,
              width: `${e.size}px`,
              height: `${e.size}px`,
              animationDuration: e.dur,
              animationDelay: e.delay,
              "--drift": e.drift,
              "--peak": e.peak.toFixed(3),
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen min-h-[720px] overflow-hidden"
    >
      {/* ---- mobile readability scrim ---- */}
      <div
        className="absolute inset-0 z-[6] bg-gradient-to-r from-ink via-ink/85 to-ink/30 md:hidden"
        aria-hidden="true"
      />

      {/* ---- faint tech grid background ---- */}
      <div className="absolute inset-0 grid-bg" aria-hidden="true" />

      {/* ---- full-bleed operative portrait (right side) ---- */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/operative.jpg"
        alt="Masked operative with a glowing red eye — the ethical hacker persona"
        className="operative-full"
        draggable={false}
      />
      <div className="operative-veil" aria-hidden="true" />

      {/* ---- faint red matrix rain ---- */}
      <MatrixRain className="absolute inset-0 h-full w-full opacity-[0.14]" />

      {/* ---- atmosphere: red smoke bottom-left + embers ---- */}
      <div className="smoke-layer" aria-hidden="true" />
      <Embers />

      {/* ---- HUD corner brackets ---- */}
      <div className="corner-tl" aria-hidden="true" />
      <div className="corner-tr" aria-hidden="true" />

      {/* ---- angular HUD sweeps ---- */}
      <div className="hud-sweep-tr" aria-hidden="true" />
      <div className="hud-sweep-bl" aria-hidden="true" />
      <div className="hud-sweep-nav" aria-hidden="true" />

      {/* ---- left content column ---- */}
      <div className="relative z-10 h-full flex flex-col justify-center mx-auto max-w-[1400px] w-full px-6 md:px-10 pt-[84px] pb-24 md:pt-[72px] md:pb-[210px]">
        <div className="max-w-[660px]">
          {/* status pill */}
          <div className="status-pill inline-flex items-center gap-3 px-4 py-[9px] mb-8">
            <span className="pulse-dot" aria-hidden="true" />
            <span className="font-mono text-[10px] md:text-[11px] tracking-[0.24em] text-bone/90">
              SYSTEM ONLINE — BREACHING ETHICALLY SINCE 2016
            </span>
          </div>

          {/* greeting */}
          <p className="font-mono text-blood text-sm md:text-[15px] tracking-[0.26em] mb-4">
            &gt; HELLO WORLD, I AM
          </p>

          {/* the name */}
          <h1 className="display-name text-[12.5vw] sm:text-[80px] lg:text-[96px] leading-none">
            <span className="glitch-block name-silver glitch" data-text="BOUBAKEUR">
              BOUBAKEUR
            </span>
            <span className="glitch-block name-red glitch -ml-[5px] text-[1.12em]" data-text="ADDA">
              ADDA
            </span>
          </h1>

          {/* location line */}
          <p className="mt-5 font-mono text-[13px] md:text-[15px] tracking-[0.22em] flex items-center gap-3">
            <span className="text-fog">OULD BENSALAH —</span>
            <span className="text-blood font-semibold">ALGERIA</span>
            <FlagDZ className="w-[26px] h-[17px]" />
          </p>

          {/* intro: three reference lines with hanging indent */}
          <p className="mt-8 max-w-[600px] font-sans font-light text-[16px] md:text-[18px] leading-[1.65] text-bone/85">
            <span className="float-left font-mono text-blood mr-3 mt-[3px]" aria-hidden="true">&gt;_</span>
            <span className="text-blood font-bold">8+</span> years breaking
            systems ethically — so criminals can&apos;t.
            <br className="hidden md:block" />
            I&apos;ve uncovered <span className="text-blood font-bold">82+</span>{" "}
            vulnerabilities for international organizations,
            <br className="hidden md:block" />
            including a confirmed flaw in{" "}
            <span className="text-blood font-bold">Samsung</span> systems, all
            disclosed responsibly.
          </p>

          {/* actions */}
          <div className="mt-10 flex flex-wrap items-center gap-7">
            <ChamferButton href="#arsenal" variant="primary">
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5 text-ember"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                aria-hidden="true"
              >
                <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              <span className="text-white">VIEW ARSENAL</span>
              <span className="text-blood text-base leading-none group-hover:translate-x-1 transition-transform">
                &gt;
              </span>
            </ChamferButton>

            <ChamferButton href="#contact" variant="ghost">
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5 text-bone/85"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M11 11l-2.5-2.5a1.8 1.8 0 0 0-2.6 2.6L8 13.2a2 2 0 0 1-2.8 2.8L3 14" />
                <path d="M14.5 9.5l-1.8-1.8a1.8 1.8 0 0 1 2.6-2.6l1.8 1.8" />
                <path d="M11 11l1.8 1.8a1.8 1.8 0 0 1-2.6 2.6L8.4 13.6" />
                <path d="M13 5l2-2 6 6-4 4-2-2" />
              </svg>
              <span className="text-bone">INITIATE CONTACT</span>
              <span className="text-fog text-base leading-none group-hover:translate-x-1 transition-transform">
                &gt;
              </span>
            </ChamferButton>
          </div>
        </div>
      </div>

      {/* ---- bottom strip (full width) ---- */}
      <div className="absolute bottom-0 left-0 right-0 z-10 pb-6 pt-14 bg-[linear-gradient(to_top,rgba(5,5,5,0.92),transparent)] pointer-events-none">
        <div className="strip-frame relative mx-auto max-w-[1400px] px-6 md:px-10">
          <span className="strip-line" aria-hidden="true" />
          <div className="flex items-end justify-between gap-6 pointer-events-auto">
            <span className="hidden sm:block font-mono text-[11px] tracking-[0.3em] text-bone/75">
              CYBERSECURITY <span className="text-blood">//</span>{" "}
              PENETRATION TESTER
            </span>

            {/* absolutely-centered scroll cue */}
            <a
              href="#stats"
              className="absolute left-1/2 -translate-x-1/2 bottom-6 flex flex-col items-center gap-2 group"
              aria-label="Scroll to explore"
            >
              <span className="mouse-icon" aria-hidden="true" />
              <span className="font-mono text-[10px] tracking-[0.34em] text-bone/90 group-hover:text-white transition-colors">
                SCROLL_TO_EXPLOIT
              </span>
              <span className="chevron-down text-[16px] tracking-[0.2em] leading-none" aria-hidden="true">
                ▾▾
              </span>
            </a>

            <span className="hidden sm:flex items-center gap-3 font-mono text-[11px] tracking-[0.3em] text-bone/90">
              <GlobeIcon className="w-[20px] h-[20px] text-blood" />
              ALGERIA
              <span className="w-px h-4 bg-[#4a4a4a]" aria-hidden="true" />
              <span className="text-blood font-mono text-[13px] leading-none">
                &gt;_
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
