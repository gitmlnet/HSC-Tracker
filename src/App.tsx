import { SettingsProvider } from "./lib/i18n";
import { Layout } from "./components/Layout";
import { useHashRoute, segments } from "./lib/router";
import { Home } from "./pages/Home";
import { Rounds } from "./pages/Rounds";
import { Round } from "./pages/Round";
import { Problem } from "./pages/Problem";
import { Concept } from "./pages/Concept";
import { Tracks } from "./pages/Tracks";
import { ProgressPage } from "./pages/ProgressPage";
import { Mock } from "./pages/Mock";
import { About } from "./pages/About";
import { Settings } from "./pages/Settings";

function NotFound() {
  return (
    <div className="page">
      <div className="page-head">
        <h1>404</h1>
        <p className="muted">Page not found.</p>
      </div>
      <a className="btn btn-primary" href="#/">Home</a>
    </div>
  );
}

function Shell() {
  const route = useHashRoute();
  const seg = segments(route);
  let page: React.ReactNode;
  if (route === "/" || route === "") page = <Home />;
  else if (seg[0] === "rounds") page = <Rounds />;
  else if (seg[0] === "round" && seg[1]) page = <Round roundId={seg[1]} />;
  else if (seg[0] === "problem" && seg[1]) page = <Problem problemId={seg[1]} key={seg[1]} />;
  else if (seg[0] === "concept" && seg[1]) page = <Concept slug={seg[1]} key={seg[1]} />;
  else if (seg[0] === "tracks") page = <Tracks />;
  else if (seg[0] === "progress") page = <ProgressPage />;
  else if (seg[0] === "mock") page = <Mock />;
  else if (seg[0] === "settings") page = <Settings />;
  else if (seg[0] === "about") page = <About />;
  else page = <NotFound />;
  return <Layout>{page}</Layout>;
}

export default function App() {
  return (
    <SettingsProvider>
      <Shell />
    </SettingsProvider>
  );
}
