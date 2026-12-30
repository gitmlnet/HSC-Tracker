import { useState, type ReactNode } from "react";
import { useSettings } from "../lib/i18n";
import { MathText } from "./MathText";
import type { ConceptBlock, ConceptVisual, ConceptCheck } from "../content/types";

function Disclosure({ title, defaultOpen = false, children }: { title: string; defaultOpen?: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={"concept-layer" + (open ? " open" : "")}>
      <button type="button" className="layer-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className="layer-chev" aria-hidden="true">{open ? "▾" : "▸"}</span>
        <span>{title}</span>
      </button>
      {open ? <div className="layer-body">{children}</div> : null}
    </div>
  );
}

function pairsOf(n: number): Array<[number, number]> {
  const out: Array<[number, number]> = [];
  for (let d = 1; d * d <= n; d++) if (n % d === 0) out.push([d, n / d]);
  return out;
}

function FactorPairs({ items }: { items: { n: number }[] }) {
  const { t } = useSettings();
  return (
    <div className="fp">
      {items.map(({ n }) => {
        const pairs = pairsOf(n);
        const count = pairs.reduce((sum, [a, b]) => sum + (a === b ? 1 : 2), 0);
        return (
          <div className="fp-item" key={n}>
            <div className="fp-head">
              <span className="fp-n">{n}</span>
              <span className="fp-sub">{t("fp_title")} · {count} {t("fp_count")}</span>
            </div>
            <div className="fp-pairs">
              {pairs.map(([a, b], i) => (
                <span key={i} className={"fp-pair" + (a === b ? " same" : "")}>
                  {a} × {b}
                  {a === b ? <em>· {t("fp_same")}</em> : null}
                </span>
              ))}
            </div>
          </div>
        );
      })}
      <p className="fp-caption">{t("fp_caption")}</p>
    </div>
  );
}

function Visual({ visual }: { visual: ConceptVisual }) {
  if (visual.kind === "factor-pairs") return <FactorPairs items={visual.items} />;
  return null;
}

function Check({ check }: { check: ConceptCheck }) {
  const { t, L } = useSettings();
  const [sel, setSel] = useState<number | null>(null);
  const answered = sel !== null;
  const ok = sel === check.answer;
  return (
    <div className="check">
      <p className="check-q"><MathText text={L(check.q)} /></p>
      <div className="check-opts" role="group">
        {check.options.map((o, i) => (
          <button
            key={i}
            type="button"
            className={"check-opt" + (sel === i ? (i === check.answer ? " correct" : " wrong") : "")}
            aria-pressed={sel === i}
            onClick={() => setSel(i)}
          >
            <MathText text={L(o)} />
          </button>
        ))}
      </div>
      <div className="check-feedback" role="status" aria-live="polite">
        {answered && ok ? (
          <><strong className="ok-text">✓ {t("correct")}</strong><MathText text={L(check.explain)} /></>
        ) : answered ? (
          <strong className="wrong-text">{t("not_quite")}</strong>
        ) : null}
      </div>
    </div>
  );
}

export function ConceptSection({ concept, openFoundation = false }: { concept: ConceptBlock; openFoundation?: boolean }) {
  const { t, L } = useSettings();
  const depth = concept.depth ?? 1;
  return (
    <section className="card concept-card">
      <div className="card-eyebrow">{t("concept")}</div>
      <h2 className="card-title">{L(concept.title)}</h2>
      <p><MathText text={L(concept.intro)} /></p>

      {concept.prereq && concept.prereq.length ? (
        <div className="prereq">
          <span className="prereq-label">{t("prereq_label")}</span>
          {concept.prereq.map((x, i) => (<span key={i} className="topic-chip">{L(x)}</span>))}
        </div>
      ) : null}

      {concept.ifNew && concept.ifNew.length ? (
        <Disclosure title={t("if_new_title")} defaultOpen={openFoundation}>
          <ul className="ifnew-list">
            {concept.ifNew.map((m, i) => (<li key={i}><MathText text={L(m)} /></li>))}
          </ul>
        </Disclosure>
      ) : null}

      <div className="key-ideas">
        <h4>{t("key_ideas")}</h4>
        <ul>{concept.points.map((pt, i) => (<li key={i}><MathText text={L(pt)} /></li>))}</ul>
      </div>

      {concept.example ? (
        <div className="worked">
          <h4>{t("worked_example")}</h4>
          <p><MathText text={L(concept.example)} /></p>
        </div>
      ) : null}

      {depth >= 2 && concept.why && concept.why.length ? (
        <Disclosure title={t("why_title")} defaultOpen>
          {concept.visual ? <Visual visual={concept.visual} /> : null}
          {concept.why.length === 1 ? (
            <ul className="why-list">
              <li><MathText text={L(concept.why[0])} /></li>
            </ul>
          ) : (
            <ol className="why-list">
              {concept.why.map((m, i) => (<li key={i}><MathText text={L(m)} /></li>))}
            </ol>
          )}
        </Disclosure>
      ) : null}

      {concept.check ? (
        <div className="concept-layer check-layer">
          <div className="layer-heading">{t("check_title")}</div>
          <Check check={concept.check} />
        </div>
      ) : null}

      {concept.formal ? (
        <Disclosure title={t("formal_title")}>
          <p><MathText text={L(concept.formal)} /></p>
        </Disclosure>
      ) : null}
    </section>
  );
}
