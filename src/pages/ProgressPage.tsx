import { useRef, useState } from "react";
import { problemsIn, problemsByRoundIn, rounds } from "../content";
import { useSettings } from "../lib/i18n";
import { useProgress, resetAll, exportProgress, importProgress } from "../lib/progress";
import { ProgressRing } from "../components/ui";
import { useProfile, CATEGORY_LABELS } from "../lib/profile";
import { CategoryEmpty } from "../components/CategoryEmpty";

export function ProgressPage() {
  const { t, L, lang } = useSettings();
  const prog = useProgress();
  const { category } = useProfile();
  const catProblems = problemsIn(category);
  const catIds = new Set(catProblems.map((p) => p.id));
  const mastered = Object.entries(prog.problems).filter(([id, v]) => catIds.has(id) && v.status === "mastered").length;
  const solved = Object.entries(prog.problems).filter(([id, v]) => catIds.has(id) && v.status === "solved").length;
  const learning = Object.entries(prog.problems).filter(([id, v]) => catIds.has(id) && v.status === "learning").length;
  const doneAll = mastered + solved;
  const fileRef = useRef<HTMLInputElement>(null);
  const [flash, setFlash] = useState("");

  const say = (msg: string) => {
    setFlash(msg);
    window.setTimeout(() => setFlash(""), 2600);
  };

  const doneForRound = (roundId: string) => {
    const ids = new Set(problemsByRoundIn(roundId, category).map((p) => p.id));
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
    document.body.appendChild(a);
    a.click();
    a.remove();
    // Defer revocation so browsers that cancel an immediate revoke still save the file.
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
    say(t("exported_msg"));
  };

  const onImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") return;
      const ok = importProgress(reader.result);
      say(ok ? t("imported_msg") : t("import_invalid"));
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const confirmImport = () => {
    const msg = lang === "bn" ? "বর্তমান অগ্রগতি প্রতিস্থাপন করবে?" : "Replace your current progress with this file?";
    if (window.confirm(msg)) fileRef.current?.click();
  };

  return (
    <div className="page">
      <div className="page-head">
        <h1>{t("progress_title")}</h1>
        <p className="muted small">{L(CATEGORY_LABELS[category])}</p>
      </div>
      {catProblems.length === 0 ? <CategoryEmpty /> : null}

      <div className="progress-top">
        <div className="progress-ring-wrap">
          <ProgressRing value={doneAll} total={catProblems.length} size={132} stroke={12} />
        </div>
        <div className="progress-stats">
          <div className="pstat"><span className="pstat-num">{mastered}</span><span className="muted small">{t("mastered")}</span></div>
          <div className="pstat"><span className="pstat-num">{solved}</span><span className="muted small">{t("solved")}</span></div>
          <div className="pstat"><span className="pstat-num">{learning}</span><span className="muted small">{t("learning")}</span></div>
          <div className="pstat"><span className="pstat-num">{catProblems.length - doneAll - learning}</span><span className="muted small">{t("not_started")}</span></div>
        </div>
      </div>

      <div className="cards-block">
        {rounds.map((r) => {
          const total = problemsByRoundIn(r.id, category).length;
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
        <button type="button" className="btn btn-ghost btn-sm" onClick={confirmImport}>{t("import_progress")}</button>
        <button
          type="button"
          className="btn btn-sm btn-ghost danger"
          onClick={() => {
            if (window.confirm(lang === "bn" ? "সব অগ্রগতি মুছে ফেলবে?" : "Reset all progress?")) resetAll();
          }}
        >
          {t("reset_progress")}
        </button>
        <span className="muted small" role="status" aria-live="polite">{flash}</span>
        <input ref={fileRef} type="file" accept="application/json" hidden onChange={onImport} />
      </div>
    </div>
  );
}
