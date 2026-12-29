import { useMemo } from "react";
import { allProblems, rounds, problemsByRound, getProblem } from "../content";
import { useSettings } from "../lib/i18n";
import { useProgress } from "../lib/progress";
import { navigate } from "../lib/router";
import { ProgressRing } from "../components/ui";

export function Home() {
  const { t, L, lang } = useSettings();
  const prog = useProgress();

  const solved = Object.values(prog.problems).filter((p) => p.status === "solved" || p.status === "mastered").length;
  const verified = allProblems.filter((p) => p.verified).length;

  const resumeId = useMemo(() => {
    const entries = Object.entries(prog.problems)
      .filter(([, v]) => v.status !== "new")
      .sort((a, b) => b[1].lastSeen - a[1].lastSeen);
    if (entries.length) return entries[0][0];
    return allProblems[0]?.id ?? "";
  }, [prog]);

  const resume = resumeId ? getProblem(resumeId) : undefined;
  const chattogram = rounds.find((r) => r.id === "chattogram");
  const chTotal = problemsByRound("chattogram").length;

  const how = [
    { tt: t("how_1_t"), dd: t("how_1_d") },
    { tt: t("how_2_t"), dd: t("how_2_d") },
    { tt: t("how_3_t"), dd: t("how_3_d") },
    { tt: t("how_4_t"), dd: t("how_4_d") },
  ];

  return (
    <div className="page">
      <section className="hero">
        <p className="kicker">{t("hero_kicker")}</p>
        <h1>{t("hero_title")}</h1>
        <p className="hero-sub">{t("hero_sub")}</p>
        <div className="hero-actions">
          {resume ? (
            <button type="button" className="btn btn-primary btn-lg" onClick={() => navigate(`/problem/${resume.id}`)}>
              {t("cta_start")} →
            </button>
          ) : null}
          <button type="button" className="btn btn-ghost btn-lg" onClick={() => navigate("/rounds")}>
            {t("cta_rounds")}
          </button>
        </div>
        <div className="stat-row">
          <div className="stat">
            <span className="stat-num">{allProblems.length}</span>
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
      </section>

      {chattogram ? (
        <section className="focus-card">
          <div className="focus-ring">
            <ProgressRing value={solved} total={allProblems.length} size={76} />
          </div>
          <div className="focus-body">
            <span className="eyebrow">{lang === "bn" ? "এই মুহূর্তে" : "Now available"}</span>
            <h3>{L(chattogram.name)} · Higher Secondary</h3>
            <p className="muted">
              {chTotal} {lang === "bn" ? "টি সমস্যা — ধারণা, ইঙ্গিত ও পূর্ণ সমাধানসহ।" : "problems with concept, hints and full solutions."}
            </p>
          </div>
          <button type="button" className="btn btn-primary" onClick={() => navigate("/round/chattogram")}>
            {t("open_round")} →
          </button>
        </section>
      ) : null}

      <section>
        <div className="section-head">
          <h2>{t("how_title")}</h2>
        </div>
        <div className="how-grid">
          {how.map((h) => (
            <div key={h.tt} className="how-card">
              <span className="how-tt">{h.tt}</span>
              <p className="muted">{h.dd}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
