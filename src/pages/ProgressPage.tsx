import { useRef } from "react";
import { allProblems, rounds, problemsByRound } from "../content";
import { useSettings } from "../lib/i18n";
import { useProgress, counts, resetAll, exportProgress, importProgress } from "../lib/progress";
import { ProgressRing } from "../components/ui";

export function ProgressPage() {
  const { t, L, lang } = useSettings();
  const prog = useProgress();
  const c = counts();
  const doneAll = c.solved + c.mastered;
  const fileRef = useRef<HTMLInputElement>(null);

  const doneForRound = (roundId: string) => {
    const ids = new Set(problemsByRound(roundId).map((p) => p.id));
    return Object.entries(prog.problems).filter(
      ([id, v]) => ids.has(id) && (v.status === "solved" || v.status === "mastered")
    ).length;
  };

  const onExport = () => {
    const data = exportProgress();
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "bdmo-progress.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const onImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") importProgress(reader.result);
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  return (
    <div className="page">
      <div className="page-head">
        <h1>{t("progress_title")}</h1>
      </div>

      <div className="progress-top">
        <div className="progress-ring-wrap">
          <ProgressRing value={doneAll} total={allProblems.length} size={132} stroke={12} />
        </div>
        <div className="progress-stats">
          <div className="pstat"><span className="pstat-num">{c.mastered}</span><span className="muted small">{t("mastered")}</span></div>
          <div className="pstat"><span className="pstat-num">{c.solved}</span><span className="muted small">{t("solved")}</span></div>
          <div className="pstat"><span className="pstat-num">{c.learning}</span><span className="muted small">{t("learning")}</span></div>
          <div className="pstat"><span className="pstat-num">{allProblems.length - doneAll - c.learning}</span><span className="muted small">{t("not_started")}</span></div>
        </div>
      </div>

      <div className="cards-block">
        {rounds.map((r) => {
          const total = problemsByRound(r.id).length;
          if (total === 0) return null;
          const done = doneForRound(r.id);
          const pct = Math.round((done / total) * 100);
          return (
            <div key={r.id} className="pbar-row">
              <span className="pbar-label">{L(r.name)}</span>
              <div className="pbar"><span style={{ width: `${pct}%` }} /></div>
              <span className="muted small pbar-val">{done}/{total}</span>
            </div>
          );
        })}
      </div>

      <div className="btn-row">
        <button type="button" className="btn btn-ghost btn-sm" onClick={onExport}>{t("export_progress")}</button>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => fileRef.current?.click()}>{t("import_progress")}</button>
        <button
          type="button"
          className="btn btn-sm btn-ghost danger"
          onClick={() => {
            if (window.confirm(lang === "bn" ? "সব অগ্রগতি মুছে ফেলবে?" : "Reset all progress?")) resetAll();
          }}
        >
          {t("reset_progress")}
        </button>
        <input ref={fileRef} type="file" accept="application/json" hidden onChange={onImport} />
      </div>
    </div>
  );
}
