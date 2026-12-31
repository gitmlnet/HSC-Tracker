import { rounds, problemsIn } from "../content";
import { useSettings } from "../lib/i18n";
import { useProgress } from "../lib/progress";
import { CATEGORY_LABELS, useProfile } from "../lib/profile";
import { navigate } from "../lib/router";
import { DifficultyDots } from "../components/ui";
import { MathText } from "../components/MathText";
import { CategoryEmpty } from "../components/CategoryEmpty";

export function Home() {
  const { t, L, lang } = useSettings();
  const prog = useProgress();
  const { name, category } = useProfile();

  const catProblems = problemsIn(category);
  const statusOf = (id: string) => prog.problems[id]?.status ?? "new";
  const isSolved = (id: string) => statusOf(id) === "solved" || statusOf(id) === "mastered";

  const solved = catProblems.filter((p) => isSolved(p.id)).length;
  const mastered = catProblems.filter((p) => statusOf(p.id) === "mastered").length;
  const verified = catProblems.filter((p) => p.verified).length;

  const next =
    catProblems.find((p) => statusOf(p.id) === "new" || statusOf(p.id) === "learning") ??
    catProblems[0];
  const nextRound = next ? rounds.find((r) => r.id === next.roundId) : undefined;

  const review = catProblems
    .filter((p) => statusOf(p.id) === "solved" && p.id !== next?.id)
    .sort((a, b) => (prog.problems[b.id]?.lastSeen ?? 0) - (prog.problems[a.id]?.lastSeen ?? 0))[0];

  const openRounds = rounds
    .map((r) => ({ r, list: catProblems.filter((p) => p.roundId === r.id) }))
    .filter((x) => x.list.length > 0);
  const solvedIn = (list: typeof catProblems) => list.filter((p) => isSolved(p.id)).length;

  const pct = catProblems.length ? Math.round((solved / catProblems.length) * 100) : 0;
  const greeting = name ? `${t("welcome")}, ${name}` : t("welcome");

  const plan = next
    ? [
        {
          key: "learn",
          label: t("hub_learn"),
          title: L(next.concept.title),
          state: statusOf(next.id) === "learning" ? t("hub_in_progress") : t("hub_start"),
          go: () => navigate(`/problem/${next.id}`),
        },
        {
          key: "solve",
          label: t("hub_solve"),
          title: `${t("problem")} ${next.problemNo} · ${L(CATEGORY_LABELS[category])}`,
          state: (prog.problems[next.id]?.attempts ?? 0) > 0 ? t("hub_in_progress") : t("hub_open"),
          go: () => navigate(`/problem/${next.id}`),
        },
        {
          key: "review",
          label: t("hub_review"),
          title: review
            ? `${t("problem")} ${review.problemNo} · ${L(CATEGORY_LABELS[category])}`
            : lang === "bn"
              ? "কিছু বাকি নেই"
              : "Nothing due",
          state: review ? t("hub_due") : t("hub_clear"),
          go: review ? () => navigate(`/problem/${review.id}`) : undefined,
        },
      ]
    : [];

  const why = [
    { tt: t("why_1_t"), dd: t("why_1_d") },
    { tt: t("why_2_t"), dd: t("why_2_d") },
    { tt: t("why_3_t"), dd: t("why_3_d") },
  ];

  return (
    <div className="page hub">
      <section className="hub-hero">
        <div className="hub-copy">
          <p className="kicker">{t("hero_kicker")}</p>
          <p className="profile-line">
            <span className="profile-dot" aria-hidden="true" />
            <span>
              {greeting} · {L(CATEGORY_LABELS[category])}
            </span>
            <button type="button" className="link profile-edit" onClick={() => navigate("/settings")}>
              {t("nav_settings")}
            </button>
          </p>
          <h1>{t("hero_title")}</h1>
          <p className="hero-sub">{t("hero_sub")}</p>
          <div className="hero-actions">
            {next ? (
              <button type="button" className="btn btn-primary btn-lg" onClick={() => navigate(`/problem/${next.id}`)}>
                {t("hub_resume")} · {t("problem")} {next.problemNo} →
              </button>
            ) : null}
            <button type="button" className="btn btn-ghost btn-lg" onClick={() => navigate("/rounds")}>
              {t("cta_rounds")}
            </button>
          </div>
          <div className="stat-row">
            <div className="stat">
              <span className="stat-num">{catProblems.length}</span>
              <span className="stat-lbl">{t("stat_problems")}</span>
            </div>
            <div className="stat">
              <span className="stat-num">{verified}</span>
              <span className="stat-lbl">{t("stat_verified")}</span>
            </div>
            <div className="stat">
              <span className="stat-num">{solved}</span>
              <span className="stat-lbl">{t("stat_solved")}</span>
            </div>
          </div>
        </div>

        {plan.length > 0 ? (
          <aside className="plan-card" aria-label={t("hub_today")}>
            <div className="plan-head">
              <span className="eyebrow">{t("hub_today")}</span>
              <span className="plan-meta">{t("hub_minutes")}</span>
            </div>
            <div className="plan-list">
              {plan.map((p, i) => (
                <button
                  key={p.key}
                  type="button"
                  className={p.go ? "plan-row" : "plan-row is-clear"}
                  onClick={p.go}
                  disabled={!p.go}
                >
                  <span className="plan-num">{i + 1}</span>
                  <span className="plan-body">
                    <span className="plan-kicker">{p.label}</span>
                    <span className="plan-title"><MathText text={p.title} /></span>
                  </span>
                  <span className="plan-state">{p.state}</span>
                </button>
              ))}
            </div>
            <p className="plan-foot">{t("hub_plan_foot")}</p>
          </aside>
        ) : null}
      </section>

      {catProblems.length === 0 ? <CategoryEmpty /> : null}

      {catProblems.length > 0 ? (
        <>
          <section className="path-band">
            <div className="path-head">
              <span className="eyebrow">{t("hub_path")}</span>
              <strong>
                {solved} / {catProblems.length} {t("hub_solved")}
              </strong>
            </div>
            <div className="path-track" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
              <span className="path-fill" style={{ width: `${pct}%` }} />
            </div>
            <div className="path-meta">
              <span>{pct}%</span>
              <span>
                {mastered} {t("hub_mastered")}
              </span>
            </div>
          </section>

          <section>
            <div className="section-head">
              <h2>{t("hub_rounds")}</h2>
              <button type="button" className="link" onClick={() => navigate("/rounds")}>
                {t("hub_all_rounds")} →
              </button>
            </div>
            <div className="round-rail">
              {openRounds.map(({ r, list }) => {
                const done = solvedIn(list);
                const w = Math.round((done / list.length) * 100);
                return (
                  <button key={r.id} type="button" className="round-pill" onClick={() => navigate(`/round/${r.id}`)}>
                    <span className="round-pill-top">
                      <span className="round-pill-name">{L(r.name)}</span>
                      <span className="round-pill-count">
                        {done}/{list.length}
                      </span>
                    </span>
                    <span className="round-pill-bar">
                      <span style={{ width: `${w}%` }} />
                    </span>
                    <span className="round-pill-foot">
                      {r.kind === "national" ? t("national") : t("regional")} · {r.date}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {next ? (
            <section className="spotlight">
              <div className="spotlight-main">
                <span className="eyebrow">{t("hub_spotlight")}</span>
                <h2><MathText text={L(next.concept.title)} /></h2>
                <p className="muted"><MathText text={L(next.concept.intro)} /></p>
                <button type="button" className="btn btn-primary" onClick={() => navigate(`/problem/${next.id}`)}>
                  {t("hub_open_lesson")} →
                </button>
              </div>
              <aside className="spotlight-side">
                <span className="eyebrow">
                  {t("problem")} {next.problemNo}
                </span>
                <p className="spotlight-round">{nextRound ? L(nextRound.name) : ""}</p>
                <DifficultyDots level={next.difficulty} />
                <p className="muted small">
                  {next.minutes} {t("minutes_short")}
                </p>
              </aside>
            </section>
          ) : null}
        </>
      ) : null}

      <section>
        <div className="section-head">
          <h2>{t("hub_why")}</h2>
        </div>
        <div className="principle-grid">
          {why.map((w) => (
            <div key={w.tt} className="principle-card">
              <span className="principle-tt">{w.tt}</span>
              <p className="muted">{w.dd}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
