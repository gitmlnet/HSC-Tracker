import { useEffect, useRef, useState, type ReactNode } from "react";
import { useSettings } from "../lib/i18n";
import { useHashRoute, navigate } from "../lib/router";

export function Layout({ children }: { children: ReactNode }) {
  const { t, lang, setLang, plain, setPlain } = useSettings();
  const route = useHashRoute();
  const [theme, setTheme] = useState<"dark" | "light">(
    () => (localStorage.getItem("bdmo.theme") === "light" ? "light" : "dark")
  );
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("bdmo.theme", theme);
  }, [theme]);

  const activeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [route]);

  const nav = [
    { key: "nav_home", path: "/", label: t("nav_home") },
    { key: "nav_rounds", path: "/rounds", label: t("nav_rounds") },
    { key: "nav_tracks", path: "/tracks", label: t("nav_tracks") },
    { key: "nav_mock", path: "/mock", label: t("nav_mock") },
    { key: "nav_progress", path: "/progress", label: t("nav_progress") },
    { key: "nav_settings", path: "/settings", label: t("nav_settings") },
    { key: "nav_about", path: "/about", label: t("nav_about") },
  ] as const;

  const isActive = (path: string) => (path === "/" ? route === "/" : route.startsWith(path));

  return (
    <div className="app">
      <a href="#main" className="skip-link">{t("skip_to_content")}</a>
      <header className="topbar">
        <a className="brand" href="#/" aria-label={t("appName")}>
          <span className="brand-mark" aria-hidden="true" />
          <span className="brand-name">{t("appName")}</span>
        </a>
        <nav className="nav" aria-label="Primary">
          {nav.map((n) => (
            <button
              key={n.key}
              ref={isActive(n.path) ? activeRef : undefined}
              type="button"
              className={isActive(n.path) ? "navlink active" : "navlink"}
              aria-current={isActive(n.path) ? "page" : undefined}
              onClick={() => navigate(n.path)}
            >
              {n.label}
            </button>
          ))}
        </nav>
        <div className="controls">
          <div className="lang-switch" role="group" aria-label="Language">
            <button type="button" aria-pressed={lang === "en"} className={lang === "en" ? "on" : ""} onClick={() => setLang("en")}>
              EN
            </button>
            <button type="button" aria-pressed={lang === "bn"} className={lang === "bn" ? "on" : ""} onClick={() => setLang("bn")}>
              বাংলা
            </button>
          </div>
          <button
            type="button"
            className="icon-btn"
            aria-pressed={plain}
            aria-label={t("plain_toggle")}
            title={t("plain_toggle")}
            onClick={() => setPlain(!plain)}
          >
            <span className="plain-label" aria-hidden="true">∑</span>
          </button>
          <button
            type="button"
            className="icon-btn"
            aria-label={t("theme_toggle")}
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            <span aria-hidden="true">{theme === "dark" ? "☀" : "☾"}</span>
          </button>
        </div>
      </header>
      <main id="main" className="main" tabIndex={-1}>{children}</main>
      <footer className="footer">
        <span>{t("footer")}</span>
      </footer>
    </div>
  );
}
