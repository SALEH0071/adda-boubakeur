"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { href: "#about", label: "ABOUT" },
  { href: "#arsenal", label: "ARSENAL" },
  { href: "#experience", label: "EXPERIENCE" },
  { href: "#trophies", label: "TROPHIES" },
  { href: "#contact", label: "CONTACT" },
];

function LogoMark({ className = "" }: { className?: string }) {
  /* stylised angular "A" with wing strokes — the adda sigil */
  return (
    <svg
      viewBox="0 0 40 34"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <path
        d="M20 2 L36 32 L28.5 32 L20 12.5 L11.5 32 L4 32 Z"
        fill="#e10600"
      />
      <path
        d="M12.5 24.5 L27.5 24.5 L25 30 L15 30 Z"
        fill="#050505"
        opacity="0.55"
      />
      <path d="M0 22 L7 22" stroke="#e10600" strokeWidth="2.4" />
      <path d="M33 22 L40 22" stroke="#e10600" strokeWidth="2.4" />
      <circle cx="20" cy="2.6" r="2.1" fill="#e10600" />
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-ink/90 backdrop-blur-md border-b border-line"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="mx-auto max-w-[1400px] px-6 md:px-10 h-[72px] grid grid-cols-[auto_1fr_auto] items-center gap-6">
        {/* ---- logo block: sigil + wordmark + terminal prompt ---- */}
        <div className="flex items-center gap-3 min-w-0">
          <LogoMark className="logo-mark w-[30px] h-[26px] shrink-0" />
          <span className="font-sans font-bold text-[19px] tracking-tight text-bone whitespace-nowrap">
            adda<span className="text-blood">.</span><span className="text-bone/70 text-[13px]">.</span>
          </span>
          <span className="hidden md:block w-px h-[22px] bg-[#5a5a5a] mx-2" aria-hidden="true" />
          <span className="hidden md:inline font-mono text-xs whitespace-nowrap">
            <span className="text-bone font-semibold">root@adda</span>
            <span className="text-fog">:~$</span>
          </span>
        </div>

        {/* ---- links: spread across the middle ---- */}
        <div className="hidden md:flex items-center justify-evenly gap-7 px-6">
          {LINKS.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-[11px] tracking-[0.22em] text-bone/90 hover:text-white transition-colors whitespace-nowrap"
            >
              <span className="text-blood mr-1">0{i + 1}.</span> {l.label}
            </a>
          ))}
        </div>

        {/* ---- HIRE_ME ---- */}
        <div className="hidden md:block justify-self-end">
          <a
            href="#contact"
            className="btn-clip font-mono text-[11px] tracking-[0.22em] border border-blood text-ember px-5 py-[10px] bg-blood/[0.07] shadow-[0_0_16px_rgba(225,6,0,0.3)] hover:bg-blood/20 hover:shadow-[0_0_26px_rgba(225,6,0,0.55)] transition-all"
          >
            HIRE_ME <span className="text-blood">&gt;</span>
          </a>
        </div>

        {/* ---- mobile toggle ---- */}
        <button
          className="md:hidden flex flex-col gap-[5px] p-2 justify-self-end"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span
            className={`block w-6 h-[2px] bg-bone transition-all ${
              open ? "rotate-45 translate-y-[7px]" : ""
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-bone transition-all ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-bone transition-all ${
              open ? "-rotate-45 -translate-y-[7px]" : ""
            }`}
          />
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-ink/95 backdrop-blur-md border-b border-line">
          <div className="px-6 py-5 flex flex-col gap-5">
            {LINKS.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="font-mono text-sm tracking-[0.18em] text-fog hover:text-ember transition-colors"
              >
                <span className="text-blood">0{i + 1}.</span> {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="btn-clip font-mono text-xs tracking-[0.18em] border border-blood text-ember px-4 py-3 text-center hover:bg-blood/15 transition-colors"
            >
              HIRE_ME <span className="text-blood">&gt;</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
