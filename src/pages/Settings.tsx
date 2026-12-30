import { problemsIn } from "../content";
import { useSettings } from "../lib/i18n";
import { CATEGORY_LABELS, CATEGORY_ORDER, setProfile, useProfile } from "../lib/profile";

export function Settings() {
  const { t, L } = useSettings();
  const profile = useProfile();

  return (
    <div className="page">
      <div className="page-head">
        <h1>{t("settings_title")}</h1>
        <p className="muted">{t("settings_sub")}</p>
      </div>

      <div className="card settings-card">
        <label className="field">
          <span className="field-label">{t("name_label")}</span>
          <input
            className="name-input"
            type="text"
            value={profile.name}
            maxLength={40}
            placeholder={t("name_ph")}
            autoComplete="name"
            onChange={(e) => setProfile({ name: e.target.value })}
          />
        </label>

        <div className="field">
          <span className="field-label">{t("category_label")}</span>
          <p className="muted small">{t("category_help")}</p>
          <div className="cat-grid" role="radiogroup" aria-label={t("category_label")}>
            {CATEGORY_ORDER.map((cat) => {
              const count = problemsIn(cat).length;
              const on = profile.category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  className={"cat-card" + (on ? " on" : "")}
                  onClick={() => setProfile({ category: cat })}
                >
                  <span className="cat-name">{L(CATEGORY_LABELS[cat])}</span>
                  <span className="cat-meta">
                    {count > 0 ? `${count} ${t("stat_problems")}` : t("cat_soon")}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <p className="muted small">{t("settings_note")}</p>
      </div>
    </div>
  );
}
