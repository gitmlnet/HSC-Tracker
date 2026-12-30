import { useEffect, useState } from "react";
import { getProblem, problemsByRound, getRound, topicNameOf, relatedProblems } from "../content";
import { useSettings } from "../lib/i18n";
import { useProgress, setStatus as markStatus, setNote as storeNote, getProblemState } from "../lib/progress";
import type { Status } from "../lib/progress";
import { navigate } from "../lib/router";
import { MathText } from "../components/MathText";
import { HintLadder } from "../components/HintLadder";
import { ProblemFigure } from "../components/ProblemFigure";
import { Glossary } from "../components/Glossary";
import { Timer } from "../components/Timer";
import { Badge, DifficultyDots } from "../components/ui";

export function Problem({ problemId }: { problemId: string }) {
  const { t, L, lang } = useSettings();
  const prog = useProgress();
  const p = getProblem(problemId);
  const [stepsShown, setStepsShown] = useState(0);
  const [transferShown, setTransferShown] = useState(false);
  const [note, setNote] = useState(() => getProblemState(problemId).note);

  useEffect(() => {
    setStepsShown(0);
    setTransferShown(false);
    setNote(getProblemState(problemId).note);
  }, [problemId]);

  if (!p) return <div className="page"><p>Problem not found.</p></div>;

  const totalSteps = p.solution.steps.length;
  const related = relatedProblems(p.id);
  const round = getRound(p.roundId);
  const list = problemsByRound(p.roundId);
  const idx = list.findIndex((x) => x.id === p.id);
  const prev = idx > 0 ? list[idx - 1] : undefined;
  const next = idx >= 0 && idx < list.length - 1 ? list[idx + 1] : undefined;

  const st: Status = prog.problems[p.id]?.status ?? "new";
  const statusText =
    st === "mastered" ? t("mastered") : st === "solved" ? t("solved") : st === "learning" ? t("learning") : t("not_started");

  const revealNext = () => setStepsShown((n) => Math.min(n + 1, totalSteps));

  return (
    <div className="page problem-page">
      <button type="button" className="crumb" onClick={() => navigate(`/round/${p.roundId}`)}>
        ← {round ? L(round.name) : t("back_to_round")}
      </button>

      <header className="prob-head">
        <div className="prob-head-top">
          <span className="eyebrow">
            {round ? L(round.name) : ""} · {t("problem")} {p.problemNo} · Higher Secondary
          </span>
          {p.verified ? <Badge variant="ok">✓ {t("verified")}</Badge> : null}
        </div>
        <div className="prob-meta">
          <DifficultyDots level={p.difficulty} />
          <span className="muted small">~{p.minutes} {t("minutes_short")}</span>
          <span className="topics-inline">
            {p.topics.map((tp) => (
              <span key={tp} className="topic-chip">{lang === "bn" ? topicNameOf(tp).bn : topicNameOf(tp).en}</span>
            ))}
          </span>
          <Badge variant={st === "new" ? "muted" : st === "learning" ? "warn" : "ok"}>{statusText}</Badge>
        </div>
      </header>

      <section className="card statement-card">
        <div className="statement-top">
          <MathText text={L(p.statement)} className="statement" />
          <Glossary />
        </div>
        <ProblemFigure problemId={p.id} />
      </section>

      <section className="card concept-card">
        <div className="card-eyebrow">{t("concept")}</div>
        <h2 className="card-title">{L(p.concept.title)}</h2>
        <p><MathText text={L(p.concept.intro)} /></p>
        <div className="key-ideas">
          <h4>{t("key_ideas")}</h4>
          <ul>
            {p.concept.points.map((pt, i) => (
              <li key={i}><MathText text={L(pt)} /></li>
            ))}
          </ul>
        </div>
        {p.concept.example ? (
          <div className="worked">
            <h4>{t("worked_example")}</h4>
            <p><MathText text={L(p.concept.example)} /></p>
          </div>
        ) : null}
      </section>

      <section className="card attempt-card">
        <div className="attempt-head">
          <div>
            <div className="card-eyebrow">{t("attempt_title")}</div>
            <p className="muted small">{t("attempt_hint")}</p>
          </div>
          <Timer targetMin={p.minutes} />
        </div>
        <HintLadder hints={p.hints} />
        <div className="reveal-row">
          {stepsShown === 0 ? (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setStepsShown(1);
                if (st === "new") markStatus(p.id, "learning");
              }}
            >
              {t("reveal_solution")} →
            </button>
          ) : stepsShown < totalSteps ? (
            <>
              <button type="button" className="btn btn-primary" onClick={revealNext}>
                {t("reveal_next_step")} →
              </button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setStepsShown(totalSteps)}>
                {t("show_all_steps")}
              </button>
              <span className="muted small">{stepsShown} / {totalSteps}</span>
            </>
          ) : (
            <span className="muted small">✓ {t("solution")}</span>
          )}
        </div>
      </section>

      {stepsShown > 0 ? (
        <section className="card solution-card">
          <div className="card-eyebrow">
            {t("solution")} · {stepsShown} / {totalSteps}
          </div>
          <ol className="steps">
            {p.solution.steps.slice(0, stepsShown).map((s, i) => (
              <li key={i} className="step">
                <div className="step-title">
                  <span className="step-no">{i + 1}</span>
                  <MathText text={L(s.title)} />
                </div>
                <div className="step-body"><MathText text={L(s.body)} /></div>
              </li>
            ))}
          </ol>

          {stepsShown < totalSteps ? (
            <div className="step-actions">
              <button type="button" className="btn btn-primary" onClick={revealNext}>
                {t("reveal_next_step")} →
              </button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setStepsShown(totalSteps)}>
                {t("show_all_steps")}
              </button>
            </div>
          ) : (
            <>
              <div className="final-answer">
                <span className="fa-label">{t("final_answer")}</span>
                <span className="fa-val"><MathText text={L(p.solution.finalAnswer)} /></span>
              </div>

              {p.pitfalls && p.pitfalls.length ? (
                <div className="pitfalls">
                  <h4>{t("pitfalls")}</h4>
                  <ul>
                    {p.pitfalls.map((x, i) => (
                      <li key={i}><MathText text={L(x)} /></li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {p.transfer ? (
                <div className="transfer">
                  <div className="card-eyebrow">{t("transfer")}</div>
                  <p className="muted small">{t("transfer_d")}</p>
                  <p className="transfer-q"><MathText text={L(p.transfer.problem)} /></p>
                  {transferShown ? (
                    <div className="transfer-ans">
                      <span className="muted small">{t("final_answer")}: </span>
                      <MathText text={L(p.transfer.answer)} />
                    </div>
                  ) : (
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => setTransferShown(true)}>
                      {t("show_transfer_answer")}
                    </button>
                  )}
                </div>
              ) : null}
            </>
          )}
        </section>
      ) : null}

      <section className="card related-card">
        <div className="card-eyebrow">{t("related_title")}</div>
        <p className="muted small">{t("related_sub")}</p>
        {related.length ? (
          <div className="related-list">
            {related.map(({ problem, shared }) => {
              const rr = getRound(problem.roundId);
              return (
                <button
                  type="button"
                  key={problem.id}
                  className="related-item"
                  onClick={() => navigate(`/problem/${problem.id}`)}
                >
                  <span className="ri-round">{rr ? L(rr.name) : ""} · #{problem.problemNo}</span>
                  <DifficultyDots level={problem.difficulty} />
                  <span className="ri-concepts">
                    {shared.map((s) => (lang === "bn" ? topicNameOf(s).bn : topicNameOf(s).en)).join(" · ")}
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <p className="muted small">—</p>
        )}
        <button type="button" className="btn btn-sm btn-ghost" onClick={() => navigate("/tracks")}>
          {t("view_tracks")} →
        </button>
      </section>

      <section className="card notes-card">
        <h4>{t("notes")}</h4>
        <textarea
          value={note}
          placeholder={t("note_placeholder")}
          onChange={(e) => setNote(e.target.value)}
          rows={3}
        />
        <button type="button" className="btn btn-sm btn-ghost" onClick={() => storeNote(p.id, note)}>
          {t("save")}
        </button>
      </section>

      <section className="status-row">
        <span className="muted small">{t("status_label")}: {statusText}</span>
        <div className="status-btns">
          <button type="button" className={st === "learning" ? "btn btn-sm chip-active" : "btn btn-sm btn-ghost"} onClick={() => markStatus(p.id, "learning")}>
            {t("mark_learning")}
          </button>
          <button type="button" className={st === "solved" ? "btn btn-sm chip-active" : "btn btn-sm btn-ghost"} onClick={() => markStatus(p.id, "solved")}>
            {t("mark_solved")}
          </button>
          <button type="button" className={st === "mastered" ? "btn btn-sm chip-active" : "btn btn-sm btn-ghost"} onClick={() => markStatus(p.id, "mastered")}>
            {t("mark_mastered")}
          </button>
        </div>
      </section>

      <nav className="pager">
        {prev ? (
          <button type="button" className="btn btn-ghost" onClick={() => navigate(`/problem/${prev.id}`)}>
            ← {t("prev_problem")}
          </button>
        ) : <span />}
        {next ? (
          <button type="button" className="btn btn-primary" onClick={() => navigate(`/problem/${next.id}`)}>
            {t("next_problem")} →
          </button>
        ) : <span />}
      </nav>
    </div>
  );
}
