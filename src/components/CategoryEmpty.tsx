import { useSettings } from "../lib/i18n";
import { setProfile } from "../lib/profile";
import { navigate } from "../lib/router";

export function CategoryEmpty() {
  const { t } = useSettings();
  return (
    <div className="card empty-category">
      <h3>{t("empty_cat_title")}</h3>
      <p className="muted">{t("empty_cat_body")}</p>
      <div className="btn-row">
        <button type="button" className="btn btn-primary" onClick={() => setProfile({ category: "Higher Secondary" })}>
          {t("empty_cat_switch")}
        </button>
        <button type="button" className="btn btn-ghost" onClick={() => navigate("/settings")}>
          {t("nav_settings")}
        </button>
      </div>
    </div>
  );
}
