"use client";

import { useEffect, useRef, useState } from "react";

export default function SkillBar({
  name,
  pct,
  level,
  delay,
}: {
  name: string;
  pct: number;
  level: string;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setOn(true);
          obs.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className="mb-6 last:mb-0">
      <div className="flex justify-between font-mono text-xs mb-2">
        <span className="text-bone">{name}</span>
        <span className="text-fog">
          {level} — <span className="text-ember">{pct}%</span>
        </span>
      </div>
      <div className="bar">
        <span
          style={{ width: on ? `${pct}%` : 0, transitionDelay: `${delay}ms` }}
        />
      </div>
    </div>
  );
}
