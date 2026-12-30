import { rounds, problemsIn, problemsByRoundIn } from "../content";
import { useSettings } from "../lib/i18n";
import { useProgress } from "../lib/progress";
import { navigate } from "../lib/router";
import { ProgressRing, Badge } from "../components/ui";
import { useProfile, CATEGORY_LABELS } from "../lib/profile";
import { CategoryEmpty } from "../components/CategoryEmpty";

export function Rounds() {
  const { t, L, lang } = useSettings();
  const prog = useProgress();
  const { category } = useProfile();
  const catProblems = problemsIn(category);

  const doneFor = (roundId: string) => {
    const ids = new Set(problemsByRoundIn(roundId, category).map((p) => p.id));
    return Object.entries(prog.problems).filter(
      ([id, v]) => ids.has(id) && (v.status === "solved" || v.status === "mastered")
    ).length;
  };

  return (
    <div className="page">
      <div className="page-head">
        <h1>{t("rounds_title")}</h1>
        <p className="muted">{t("rounds_sub")}</p>
        <p className="muted small">{L(CATEGORY_LABELS[category])}</p>
      </div>

      {catProblems.length === 0 ? (
        <CategoryEmpty />
      ) : (
        <div className="rounds-grid">
          {rounds.map((r) => {
            const list = problemsByRoundIn(r.id, category);
            const total = list.length;
            const done = doneFor(r.id);
            const has = total > 0;
            return (
              <div key={r.id} className={`round-card ${r.kind === "national" ? "is-national" : ""} ${has ? "" : "is-empty"}`}>
                <div className="round-top">
                  <Badge variant={r.kind === "national" ? "accent" : "muted"}>
                    {r.kind === "national" ? t("national") : t("regional")}
                  </Badge>
                  <span className="round-idx">{String(r.index).padStart(2, "0")}</span>
                </div>
                <h3>{L(r.name)}</h3>
                <p className="muted small">{r.date}</p>
                {has ? (
                  <>
                    <div className="round-progress">
                      <ProgressRing value={done} total={total} size={56} stroke={6} />
                      <span className="muted small">
                        {done}/{total} {lang === "bn" ? "সমাধান" : "solved"}
                      </span>
                    </div>
                    <button type="button" className="btn btn-primary btn-block" onClick={() => navigate(`/round/${r.id}`)}>
                      {t("open_round")} →
                    </button>
                  </>
                ) : (
                  <div className="coming">
                    <span className="muted small">{t("coming_soon")}</span>
                    <div className="bar"><span style={{ width: "8%" }} /></div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
