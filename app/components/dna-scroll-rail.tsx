"use client";

import { useEffect, useRef } from "react";

const RAIL_HEIGHT = 320;
const AMPLITUDE = 14;
const TURNS = 3;
const CENTER = 22;

function strandPath(phase: number) {
  const points: string[] = [];
  const segments = 64;
  for (let i = 0; i <= segments; i += 1) {
    const y = (i / segments) * RAIL_HEIGHT;
    const angle = (y / RAIL_HEIGHT) * Math.PI * 2 * TURNS + phase;
    const x = CENTER + Math.sin(angle) * AMPLITUDE;
    points.push(`${i === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  return points.join(" ");
}

const STRAND_A = strandPath(0);
const STRAND_B = strandPath(Math.PI);

const RUNGS = Array.from({ length: 23 }, (_, index) => {
  const y = 8 + index * 14;
  const angle = (y / RAIL_HEIGHT) * Math.PI * 2 * TURNS;
  const x1 = CENTER + Math.sin(angle) * AMPLITUDE;
  const x2 = CENTER - Math.sin(angle) * AMPLITUDE;
  return { y, x1, x2, depth: Math.abs(Math.cos(angle)) };
});

export default function DnaScrollRail() {
  const clipRef = useRef<SVGRectElement | null>(null);
  const dotRef = useRef<SVGGElement | null>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      const y = progress * RAIL_HEIGHT;

      if (clipRef.current) {
        clipRef.current.setAttribute("height", y.toFixed(2));
      }

      if (dotRef.current) {
        const angle = (y / RAIL_HEIGHT) * Math.PI * 2 * TURNS;
        const x = CENTER + Math.sin(angle) * AMPLITUDE;
        dotRef.current.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)})`);
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="v-scroll-rail" aria-hidden="true">
      <svg viewBox={`0 0 44 ${RAIL_HEIGHT}`} fill="none">
        <defs>
          <linearGradient id="dna-scroll-gradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3ce4ff" />
            <stop offset="38%" stopColor="#3577ff" />
            <stop offset="72%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#f34279" />
          </linearGradient>
          <clipPath id="dna-scroll-clip">
            <rect ref={clipRef} x="0" y="0" width="44" height="0" />
          </clipPath>
        </defs>

        <g stroke="rgba(92, 132, 205, 0.26)" strokeLinecap="round">
          <path d={STRAND_A} strokeWidth="1.3" />
          <path d={STRAND_B} strokeWidth="1.3" />
          {RUNGS.map((rung) => (
            <line
              key={`base-${rung.y}`}
              x1={rung.x1}
              y1={rung.y}
              x2={rung.x2}
              y2={rung.y}
              strokeWidth="0.9"
              opacity={0.35 + rung.depth * 0.35}
            />
          ))}
        </g>

        <g clipPath="url(#dna-scroll-clip)">
          <g stroke="url(#dna-scroll-gradient)" strokeLinecap="round">
            <path d={STRAND_A} strokeWidth="2.2" />
            <path d={STRAND_B} strokeWidth="2.2" />
            {RUNGS.map((rung) => (
              <line
                key={`fill-${rung.y}`}
                x1={rung.x1}
                y1={rung.y}
                x2={rung.x2}
                y2={rung.y}
                strokeWidth="1.1"
                opacity={0.3 + rung.depth * 0.6}
              />
            ))}
          </g>
        </g>

        <g ref={dotRef} transform={`translate(${CENTER} 0)`}>
          <circle r="6" fill="rgba(60, 228, 255, 0.16)" />
          <circle r="2.6" fill="#dffbff" />
        </g>
      </svg>
      <span className="v-scroll-rail-label">SCROLL</span>
    </div>
  );
}
