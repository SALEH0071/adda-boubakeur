"use client";

import { useEffect, useRef, useState } from "react";

const STATS = [
  { value: 82, suffix: "+", label: "Vulnerabilities Discovered & Responsibly Disclosed" },
  { value: 8, suffix: "+", label: "Years in Offensive Security" },
  { value: 32, suffix: "", label: "Critical / High Findings in a Single Engagement" },
  { value: 95, suffix: "%", label: "Remediation Rate Within Two Months" },
  { value: 3, suffix: "", label: "HackerOne Achievement Badges" },
  { value: 1, suffix: "", label: "Digital Currency in Circulation — minimoch" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setStarted(true);
          obs.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    const duration = 1500;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(eased * value));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, value]);

  return (
    <span ref={ref}>
      {display}
      <span className="text-ember">{suffix}</span>
    </span>
  );
}

export default function Stats() {
  return (
    <section id="stats" className="border-y border-line bg-coal">
      <div className="mx-auto max-w-6xl px-5 md:px-8 py-14">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-10">
          {STATS.map((s) => (
            <div key={s.label} className="text-center lg:text-left">
              <div className="text-4xl lg:text-5xl font-bold text-bone tabular-nums">
                <Counter value={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-3 font-mono text-[10px] leading-relaxed tracking-[0.12em] text-fog uppercase">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
