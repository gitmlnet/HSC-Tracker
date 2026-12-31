import { useState, type ReactNode } from "react";
import { useSettings } from "../lib/i18n";
import { MathText } from "./MathText";
import { symbolsFor } from "../content/symbols";
import type {
  ConceptBlock,
  ConceptVisual,
  ConceptCheck,
  LessonStep,
  TermDef,
  L10n,
} from "../content/types";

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

function Terms({ title, terms }: { title?: string; terms: TermDef[] }) {
  const { t, L } = useSettings();
  return (
    <div className="terms">
      <h4 className="layer-heading">{title ?? t("terms_title")}</h4>
      <div className="terms-grid">
        {terms.map((tm, i) => (
          <div className="term-card" key={i}>
            {tm.slug ? (
              <a className="term-name term-link" href={`#/concept/${tm.slug}`}>
                <MathText text={L(tm.term)} />
              </a>
            ) : (
              <div className="term-name"><MathText text={L(tm.term)} /></div>
            )}
            <div className="term-meaning"><MathText text={L(tm.meaning)} /></div>
            {tm.example ? <div className="term-example"><MathText text={L(tm.example)} /></div> : null}
          </div>
        ))}
      </div>
    </div>
  );
}

function Lesson({ steps }: { steps: LessonStep[] }) {
  const { t, L } = useSettings();
  return (
    <div className="lesson">
      <h4 className="layer-heading">{t("lesson_title")}</h4>
      <ol className="lesson-steps">
        {steps.map((s, i) => (
          <li className="lesson-step" key={i}>
            <div className="lesson-step-head">
              <span className="lesson-step-no">{i + 1}</span>
              <span className="lesson-step-title"><MathText text={L(s.title)} /></span>
            </div>
            <div className="lesson-step-body"><MathText text={L(s.body)} /></div>
            {s.example ? <div className="lesson-step-example"><MathText text={L(s.example)} /></div> : null}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Traps({ traps }: { traps: L10n[] }) {
  const { t, L } = useSettings();
  return (
    <div className="traps">
      <h4 className="layer-heading">{t("traps_title")}</h4>
      <ul className="traps-list">
        {traps.map((tr, i) => (<li key={i}><MathText text={L(tr)} /></li>))}
      </ul>
    </div>
  );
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
  const hasLesson = !!(concept.lesson && concept.lesson.length);
  const checks = concept.checks && concept.checks.length ? concept.checks : concept.check ? [concept.check] : [];
  const syms = symbolsFor(concept);

  return (
    <section className="card concept-card">
      <div className="card-eyebrow">{t("concept")}</div>
      <h2 className="card-title"><MathText text={L(concept.title)} /></h2>
      <p><MathText text={L(concept.intro)} /></p>

      {concept.prereq && concept.prereq.length ? (
        <div className="prereq">
          <span className="prereq-label">{t("prereq_label")}</span>
          {concept.prereq.map((x, i) => (<span key={i} className="topic-chip"><MathText text={L(x)} /></span>))}
        </div>
      ) : null}

      {syms.length ? <Terms title={t("symbols_title")} terms={syms} /> : null}

      {hasLesson ? (
        <>
          {concept.terms && concept.terms.length ? <Terms terms={concept.terms} /> : null}
          {concept.visual ? <div className="layer-body"><Visual visual={concept.visual} /></div> : null}
          <Lesson steps={concept.lesson!} />
          {concept.traps && concept.traps.length ? <Traps traps={concept.traps} /> : null}
        </>
      ) : (
        <>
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
        </>
      )}

      {checks.length ? (
        <div className="concept-layer check-layer">
          <div className="layer-heading">{t("check_title")}</div>
          {checks.map((c, i) => (<Check key={i} check={c} />))}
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
