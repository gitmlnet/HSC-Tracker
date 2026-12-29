import type { ReactNode } from "react";

export function ProgressRing({
  value,
  total,
  size = 88,
  stroke = 8,
}: {
  value: number;
  total: number;
  size?: number;
  stroke?: number;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = total > 0 ? Math.min(1, value / total) : 0;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="ring" aria-hidden="true">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--ring-track)" strokeWidth={stroke} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="var(--accent)"
        strokeWidth={stroke}
        strokeDasharray={c}
        strokeDashoffset={c * (1 - pct)}
        strokeLinecap="round"
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      <text x="50%" y="50%" textAnchor="middle" dominantBaseline="central" className="ring-label">
        {Math.round(pct * 100)}%
      </text>
    </svg>
  );
}

export function DifficultyDots({ level }: { level: number }) {
  return (
    <span className="diff" title={`Difficulty ${level}/5`} aria-label={`Difficulty ${level} of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={n <= level ? "dot on" : "dot"} />
      ))}
    </span>
  );
}

export function Badge({
  children,
  variant = "default",
}: {
  children: ReactNode;
  variant?: "default" | "accent" | "ok" | "warn" | "muted";
}) {
  return <span className={`badge badge-${variant}`}>{children}</span>;
}

export function Chip({ children, active, onClick }: { children: ReactNode; active?: boolean; onClick?: () => void }) {
  return (
    <button type="button" className={active ? "chip chip-active" : "chip"} onClick={onClick}>
      {children}
    </button>
  );
}

export function SectionHead({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="section-head">
      <h2>{title}</h2>
      {sub ? <p className="muted">{sub}</p> : null}
    </div>
  );
}
