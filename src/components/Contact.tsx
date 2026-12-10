"use client";

import { useState } from "react";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";

const EMAIL = "addaboubakeur0@gmail.com";
const PHONE_DISPLAY = "+213 780 137 738";
const PHONE_LINK = "+213780137738";

const CHANNELS = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
    k: "EMAIL",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
    k: "PHONE / WHATSAPP",
    value: PHONE_DISPLAY,
    href: `tel:${PHONE_LINK}`,
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    k: "BASE",
    value: "Algeria — UTC+1 · Remote Worldwide",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
    k: "LINKEDIN",
    value: "/in/boubakeur-adda",
    href: "https://qa.linkedin.com/in/boubakeur-adda",
  },
];

const OPEN_TO = [
  "Penetration Testing Engagements",
  "Security Assessments",
  "Bug Bounty Collaborations",
  "Full-Stack Security Engineering",
  "Full-time & Contract Roles",
];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <section
      id="contact"
      className="py-24 md:py-32 bg-coal border-t border-line relative overflow-hidden"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 110%, rgba(225,6,0,0.13), transparent)",
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <SectionHead index="07" kicker="OPEN CHANNEL" title="Initiate Contact" />

        <Reveal>
          <p className="max-w-2xl text-fog leading-[1.9] -mt-4 mb-12">
            Let&apos;s find your vulnerabilities —{" "}
            <span className="text-bone">before someone else does</span>.
            Whether it&apos;s a full penetration testing engagement, a
            security assessment, or a collaboration on the next big platform.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CHANNELS.map((c, i) => (
            <Reveal key={c.k} delay={i * 70}>
              {c.href ? (
                <a
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="card group p-6 h-full block"
                >
                  <span className="text-ember group-hover:text-blood transition-colors inline-block mb-5">
                    {c.icon}
                  </span>
                  <div className="font-mono text-[10px] tracking-[0.22em] text-fog mb-2">
                    {c.k}
                  </div>
                  <div className="text-sm text-bone group-hover:text-ember transition-colors break-words">
                    {c.value}
                  </div>
                </a>
              ) : (
                <div className="card p-6 h-full">
                  <span className="text-ember inline-block mb-5">{c.icon}</span>
                  <div className="font-mono text-[10px] tracking-[0.22em] text-fog mb-2">
                    {c.k}
                  </div>
                  <div className="text-sm text-bone">{c.value}</div>
                </div>
              )}
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-12 flex flex-wrap gap-2.5">
            {OPEN_TO.map((o) => (
              <span key={o} className="chip">
                {o}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={180}>
          <div className="mt-14 flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <a
              href={`mailto:${EMAIL}?subject=Security%20Engagement%20Request`}
              className="group font-mono text-xs tracking-[0.18em] bg-blood text-white px-8 py-4 hover:bg-ember transition-colors"
            >
              $ ./initiate_contact --secure
            </a>
            <button
              onClick={copyEmail}
              className="font-mono text-xs tracking-[0.18em] border border-line text-fog px-8 py-4 hover:border-blood hover:text-ember transition-colors cursor-pointer"
            >
              {copied ? "EMAIL_COPIED ✓" : "COPY_EMAIL"}
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
