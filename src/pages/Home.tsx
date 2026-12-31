import { useMemo } from "react";
import { rounds, problemsIn } from "../content";
import { useSettings } from "../lib/i18n";
import { useProgress } from "../lib/progress";
import { CATEGORY_LABELS, useProfile } from "../lib/profile";
import { navigate } from "../lib/router";
import { ProgressRing } from "../components/ui";
import { CategoryEmpty } from "../components/CategoryEmpty";

export function Home() {
  const { t, L, lang } = useSettings();
  const prog = useProgress();
  const { name, category } = useProfile();

  const catProblems = problemsIn(category);
  const catIds = new Set(catProblems.map((p) => p.id));
  const solved = Object.entries(prog.problems).filter(
    ([id, v]) => catIds.has(id) && (v.status === "solved" || v.status === "mastered")
  ).length;
  const verified = catProblems.filter((p) => p.verified).length;

  const resumeId = useMemo(() => {
    const ids = new Set(problemsIn(category).map((p) => p.id));
    const entries = Object.entries(prog.problems)
      .filter(([id, v]) => ids.has(id) && v.status !== "new")
      .sort((a, b) => b[1].lastSeen - a[1].lastSeen);
    if (entries.length) return entries[0][0];
    return problemsIn(category)[0]?.id ?? "";
  }, [prog, category]);

  const resume = catProblems.find((p) => p.id === resumeId);
  const focusRound = rounds.find((r) => catProblems.some((p) => p.roundId === r.id));
  const focusTotal = focusRound ? catProblems.filter((p) => p.roundId === focusRound.id).length : 0;

  const how = [
    { tt: t("how_1_t"), dd: t("how_1_d") },
    { tt: t("how_2_t"), dd: t("how_2_d") },
    { tt: t("how_3_t"), dd: t("how_3_d") },
    { tt: t("how_4_t"), dd: t("how_4_d") },
  ];

  const greeting = name ? `${t("welcome")}, ${name}` : t("welcome");

  return (
    <div className="page">
      <section className="hero">
        <p className="kicker">{t("hero_kicker")}</p>
        <p className="profile-line">
          <span className="profile-dot" aria-hidden="true" />
          <span>{greeting} · {L(CATEGORY_LABELS[category])}</span>
          <button type="button" className="link profile-edit" onClick={() => navigate("/settings")}>
            {t("nav_settings")}
          </button>
        </p>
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
      </section>

      {catProblems.length === 0 ? <CategoryEmpty /> : null}

      {focusRound ? (
        <section className="focus-card">
          <div className="focus-ring">
            <ProgressRing value={solved} total={catProblems.length} size={76} />
          </div>
          <div className="focus-body">
            <span className="eyebrow">{lang === "bn" ? "এই মুহূর্তে" : "Now available"}</span>
            <h3>{L(focusRound.name)} · {L(CATEGORY_LABELS[category])}</h3>
            <p className="muted">
              {focusTotal} {lang === "bn" ? "টি সমস্যা — ধারণা, ইঙ্গিত ও পূর্ণ সমাধানসহ।" : "problems with concept, hints and full solutions."}
            </p>
          </div>
          <button type="button" className="btn btn-primary" onClick={() => navigate(`/round/${focusRound.id}`)}>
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
