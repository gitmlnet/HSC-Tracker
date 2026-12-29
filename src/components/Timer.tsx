import { useEffect, useState } from "react";
import { useSettings } from "../lib/i18n";

export function Timer({ targetMin }: { targetMin?: number }) {
  const { t } = useSettings();
  const [sec, setSec] = useState(0);
  const [run, setRun] = useState(false);
  useEffect(() => {
    if (!run) return;
    const id = window.setInterval(() => setSec((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [run]);
  const mm = String(Math.floor(sec / 60)).padStart(2, "0");
  const ss = String(sec % 60).padStart(2, "0");
  const over = targetMin ? sec > targetMin * 60 : false;
  return (
    <div className="timer" role="group" aria-label="Timer">
      <span className={over ? "clock over" : "clock"}>{mm}:{ss}</span>
      {targetMin ? <span className="muted small">/ {targetMin} {t("minutes_short")}</span> : null}
      <div className="timer-btns">
        <button type="button" className="btn btn-sm" onClick={() => setRun((r) => !r)}>
          {run ? t("pause_timer") : t("start_timer")}
        </button>
        <button
          type="button"
          className="btn btn-sm btn-ghost"
          onClick={() => {
            setRun(false);
            setSec(0);
          }}
        >
          {t("reset_timer")}
        </button>
      </div>
    </div>
  );
}
