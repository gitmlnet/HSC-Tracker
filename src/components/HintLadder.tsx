import { useState } from "react";
import type { L10n } from "../content/types";
import { useSettings } from "../lib/i18n";
import { MathText } from "./MathText";

export function HintLadder({ hints }: { hints: L10n[] }) {
  const { t, L } = useSettings();
  const [shown, setShown] = useState(0);
  return (
    <div className="hints">
      <div className="hints-head">
        <span className="eyebrow">{t("hints")}</span>
        <span className="muted hint-count">{shown}/{hints.length}</span>
      </div>
      <ol className="hint-list">
        {hints.slice(0, shown).map((h, i) => (
          <li key={i} className="hint-item">
            <span className="hint-no">{i + 1}</span>
            <span>
              <MathText text={L(h)} />
            </span>
          </li>
        ))}
      </ol>
      {shown < hints.length ? (
        <button type="button" className="btn btn-ghost" onClick={() => setShown((s) => s + 1)}>
          {shown === 0 ? t("show_hint") : `${t("hint")} ${shown + 1}`}
        </button>
      ) : (
        <p className="muted small">All hints revealed. Now try the solution only if still stuck.</p>
      )}
    </div>
  );
}
