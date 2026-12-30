import { problemsByRoundIn, problemsIn, getRound } from "../content";
import { useSettings } from "../lib/i18n";
import { useProgress } from "../lib/progress";
import { navigate } from "../lib/router";
import { Badge, DifficultyDots } from "../components/ui";
import { topicNameOf } from "../content";
import { useProfile, CATEGORY_LABELS } from "../lib/profile";
import { CategoryEmpty } from "../components/CategoryEmpty";

export function Round({ roundId }: { roundId: string }) {
  const { t, L, lang } = useSettings();
  const prog = useProgress();
  const { category } = useProfile();
  const catProblems = problemsIn(category);
  const round = getRound(roundId);
  const list = problemsByRoundIn(roundId, category);

  if (!round) return <div className="page"><p>Round not found.</p></div>;

  const statusOf = (id: string) => prog.problems[id]?.status ?? "new";
  const statusLabel = (s: string) =>
    s === "mastered" ? t("mastered") : s === "solved" ? t("solved") : s === "learning" ? t("learning") : t("not_started");
  const statusVariant = (s: string) =>
    s === "mastered" ? "ok" : s === "solved" ? "ok" : s === "learning" ? "warn" : "muted";

  return (
    <div className="page">
      <button type="button" className="crumb" onClick={() => navigate("/rounds")}>
        ← {t("rounds_title")}
      </button>
      <div className="page-head">
        <h1>{L(round.name)} · {L(CATEGORY_LABELS[category])}</h1>
        <p className="muted">
          {round.date} · {list.length} {lang === "bn" ? "টি সমস্যা" : "problems"}
        </p>
      </div>

      {list.length === 0 ? (
        catProblems.length === 0 ? <CategoryEmpty /> : (
          <div className="empty-state">
            <p className="muted">{t("coming_soon")}</p>
          </div>
        )
      ) : (
        <div className="problem-list">
          {list.map((p) => {
            const st = statusOf(p.id);
            return (
              <button type="button" key={p.id} className="problem-row" onClick={() => navigate(`/problem/${p.id}`)}>
                <div className="pr-left">
                  <span className="pr-num">{p.problemNo}</span>
                  <div>
                    <div className="pr-head">
                      <span className="pr-title">
                        {t("problem")} {p.problemNo}
                      </span>
                      <Badge variant={statusVariant(st) as "ok" | "warn" | "muted"}>{statusLabel(st)}</Badge>
                    </div>
                    <div className="pr-meta">
                      <DifficultyDots level={p.difficulty} />
                      <span className="muted small">
                        ~{p.minutes} {t("minutes_short")}
                      </span>
                      <span className="topics-inline">
                        {p.topics.slice(0, 2).map((tp) => (
                          <span key={tp} className="topic-chip">
                            {lang === "bn" ? topicNameOf(tp).bn : topicNameOf(tp).en}
                          </span>
                        ))}
                      </span>
                    </div>
                  </div>
                </div>
                <span className="pr-arrow">→</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
