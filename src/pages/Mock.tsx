import { useEffect, useState } from "react";
import { rounds, problemsByRoundIn } from "../content";
import { useSettings } from "../lib/i18n";
import { navigate } from "../lib/router";
import { MathText } from "../components/MathText";
import { Timer } from "../components/Timer";
import { Badge } from "../components/ui";
import { useProfile, CATEGORY_LABELS } from "../lib/profile";
import { CategoryEmpty } from "../components/CategoryEmpty";

export function Mock() {
  const { t, L, lang } = useSettings();
  const { category } = useProfile();
  const available = rounds.filter((r) => problemsByRoundIn(r.id, category).length > 0);
  const [roundId, setRoundId] = useState(available[0]?.id ?? "");
  const [started, setStarted] = useState(false);
  const [reveal, setReveal] = useState(false);
  const list = problemsByRoundIn(roundId, category);
  const totalMin = list.reduce((a, p) => a + p.minutes, 0);

  useEffect(() => {
    if (!available.some((r) => r.id === roundId)) {
      setRoundId(available[0]?.id ?? "");
      setStarted(false);
    }
  }, [category]);

  if (available.length === 0) {
    return <div className="page"><CategoryEmpty /></div>;
  }

  return (
    <div className="page">
      <div className="page-head">
        <h1>{t("mock_title")}</h1>
        <p className="muted">{t("mock_sub")}</p>
      </div>

      {!started ? (
        <div className="card mock-start">
          <label className="field">
            <span className="muted small">{t("rounds_title")}</span>
            <select value={roundId} onChange={(e) => setRoundId(e.target.value)}>
              {available.map((r) => (
                <option key={r.id} value={r.id}>
                  {lang === "bn" ? r.name.bn : r.name.en}
                </option>
              ))}
            </select>
          </label>
          <div className="mock-info">
            <Badge variant="muted">{list.length} {lang === "bn" ? "সমস্যা" : "problems"}</Badge>
            <Badge variant="muted">~{totalMin} {t("minutes_short")}</Badge>
          </div>
          <button type="button" className="btn btn-primary btn-lg" onClick={() => setStarted(true)}>
            {t("mock_start")} →
          </button>
        </div>
      ) : (
        <>
          <div className="mock-bar">
            <strong>{L(rounds.find((r) => r.id === roundId)?.name ?? { en: "", bn: "" })} · {L(CATEGORY_LABELS[category])}</strong>
            <Timer targetMin={totalMin} />
          </div>
          <div className="paper">
            {list.map((p) => (
              <div key={p.id} className="paper-problem">
                <div className="paper-no">{t("problem")} {p.problemNo}</div>
                <div className="paper-stmt"><MathText text={L(p.statement)} /></div>
                {reveal ? (
                  <div className="paper-answer">
                    <span className="muted small">{t("final_answer")}: </span>
                    <MathText text={L(p.answer.note)} />
                    <button type="button" className="link" onClick={() => navigate(`/problem/${p.id}`)}>
                      {t("solution")} →
                    </button>
                  </div>
                ) : null}
              </div>
            ))}
          </div>
          <div className="btn-row">
            {!reveal ? (
              <button type="button" className="btn btn-primary" onClick={() => setReveal(true)}>
                {t("reveal_solution")}
              </button>
            ) : (
              <button type="button" className="btn btn-ghost" onClick={() => setStarted(false)}>
                {t("back_to_round")}
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
