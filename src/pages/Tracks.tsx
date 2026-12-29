import { topics, problemsByTopic, getRound } from "../content";
import { useSettings } from "../lib/i18n";
import { navigate } from "../lib/router";
import { Badge } from "../components/ui";

export function Tracks() {
  const { t, lang } = useSettings();
  return (
    <div className="page">
      <div className="page-head">
        <h1>{t("tracks_title")}</h1>
        <p className="muted">{t("tracks_sub")}</p>
      </div>
      <div className="tracks-list">
        {topics.map((topic) => {
          const list = problemsByTopic(topic.id);
          return (
            <div key={topic.id} className="track-card">
              <div className="track-head">
                <h3>{lang === "bn" ? topic.name.bn : topic.name.en}</h3>
                <Badge variant="muted">{list.length}</Badge>
              </div>
              {list.length === 0 ? (
                <p className="muted small">{t("empty_topic")}</p>
              ) : (
                <div className="track-problems">
                  {list.map((p) => {
                    const r = getRound(p.roundId);
                    return (
                      <button
                        type="button"
                        key={p.id}
                        className="track-chip"
                        onClick={() => navigate(`/problem/${p.id}`)}
                      >
                        <span className="tc-round">{r ? (lang === "bn" ? r.name.bn : r.name.en) : ""}</span>
                        <span className="tc-num">#{p.problemNo}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
