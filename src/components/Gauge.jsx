import { useEffect, useRef, useState } from 'react';

const R = 82;
const CIRC = 2 * Math.PI * R;
const ease = (x) => 1 - Math.pow(1 - x, 3);

export default function Gauge({ target = 500, goal = 1000, unit = 'Followers', label = 'of 1K goal' }) {
  const [val, setVal] = useState(0);
  const [frac, setFrac] = useState(0);
  const frameRef = useRef(null);

  useEffect(() => {
    const targetFrac = target / goal;
    const dur = 1500;
    const t0 = performance.now();
    const step = (t) => {
      const p = Math.min((t - t0) / dur, 1);
      const e = ease(p);
      setVal(Math.round(target * e));
      setFrac(targetFrac * e);
      if (p < 1) frameRef.current = requestAnimationFrame(step);
    };
    frameRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameRef.current);
  }, [target, goal]);

  return (
    <div className="gauge-housing">
      <div className="gauge-face" />
      <svg viewBox="0 0 200 200" role="img" aria-label="Follower gauge" className="gauge-svg">
        <defs>
          <linearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ff8c3a" />
            <stop offset="1" stopColor="#ff6a00" />
          </linearGradient>
        </defs>
        <circle cx="100" cy="100" r={R} fill="none" stroke="var(--line)" strokeWidth="10" />
        <circle
          cx="100"
          cy="100"
          r={R}
          fill="none"
          stroke="url(#gaugeGrad)"
          strokeWidth="10"
          strokeLinecap="round"
          transform="rotate(-90 100 100)"
          style={{
            strokeDasharray: CIRC,
            strokeDashoffset: CIRC * (1 - frac),
            filter: 'drop-shadow(0 3px 6px rgba(255,106,0,.4))',
          }}
        />
      </svg>
      <div className="gauge-center">
        <div className="g-val">{val.toLocaleString()}</div>
        <div className="g-unit">{unit}</div>
        <div className="g-label">{label}</div>
      </div>
    </div>
  );
}
