import { getConcept } from "../content/concepts";
import { useSettings } from "../lib/i18n";
import { navigate } from "../lib/router";
import { MathText } from "../components/MathText";

export function Concept({ slug }: { slug: string }) {
  const { L, lang } = useSettings();
  const a = getConcept(slug);
  const h = (en: string, bn: string) => (lang === "bn" ? bn : en);

  if (!a) {
    return (
      <div className="page concept-page">
        <div className="page-head">
          <h1>{h("Concept not found", "ধারণা পাওয়া যায়নি")}</h1>
          <p className="muted">{h("This concept page does not exist yet.", "এই ধারণার পৃষ্ঠা এখনো নেই।")}</p>
        </div>
        <a className="btn btn-primary" href="#/">
          {h("Home", "হোম")}
        </a>
      </div>
    );
  }

  return (
    <div className="page concept-page">
      <button
        type="button"
        className="link concept-back"
        onClick={() => (window.history.length > 1 ? window.history.back() : navigate("/"))}
      >
        ← {h("Back", "ফিরে যাও")}
      </button>

      <header className="concept-hero">
        <p className="kicker">{h("CONCEPT", "ধারণা")}</p>
        <h1><MathText text={L(a.term)} /></h1>
        <p className="concept-oneline"><MathText text={L(a.oneLine)} /></p>
        <div className="def-card">
          <span className="eyebrow">{h("Formal definition", "আনুষ্ঠানিক সংজ্ঞা")}</span>
          <p><MathText text={L(a.formal)} /></p>
        </div>
      </header>

      <section className="concept-block">
        <h2>{h("What it means", "এর অর্থ কী")}</h2>
        {a.intuition.map((p, i) => (
          <p className="concept-prose" key={i}><MathText text={L(p)} /></p>
        ))}
      </section>

      <section className="concept-block">
        <h2>{h("Examples", "উদাহরণ")}</h2>
        <div className="ex-grid">
          {a.examples.map((ex, i) => (
            <div className="ex-item good" key={i}>
              <span className="ex-val"><MathText text={L(ex.value)} /></span>
              <span className="ex-why"><MathText text={L(ex.why)} /></span>
            </div>
          ))}
        </div>
      </section>

      <section className="concept-block">
        <h2>{h("Non-examples", "যা উদাহরণ নয়")}</h2>
        <div className="ex-grid">
          {a.nonExamples.map((ex, i) => (
            <div className="ex-item bad" key={i}>
              <span className="ex-val"><MathText text={L(ex.value)} /></span>
              <span className="ex-why"><MathText text={L(ex.why)} /></span>
            </div>
          ))}
        </div>
      </section>

      <section className="concept-block">
        <h2>{h("Why the definition has these conditions", "সংজ্ঞায় এই শর্তগুলো কেন")}</h2>
        <ul className="concept-list">
          {a.whyDefinition.map((p, i) => (
            <li key={i}><MathText text={L(p)} /></li>
          ))}
        </ul>
      </section>

      <section className="concept-block">
        <h2>{h("How to test a number", "কোনো সংখ্যা কীভাবে পরীক্ষা করবে")}</h2>
        <ol className="concept-list">
          {a.howTo.map((p, i) => (
            <li key={i}><MathText text={L(p)} /></li>
          ))}
        </ol>
      </section>

      <section className="concept-block">
        <h2>{h("Worked examples", "সমাধান করা উদাহরণ")}</h2>
        <div className="worked-grid">
          {a.worked.map((w, i) => (
            <div className="worked-card" key={i}>
              <h3><MathText text={L(w.title)} /></h3>
              <p><MathText text={L(w.body)} /></p>
            </div>
          ))}
        </div>
      </section>

      <section className="concept-block">
        <h2>{h("Common mistakes", "সাধারণ ভুল")}</h2>
        <ul className="concept-list mistakes">
          {a.mistakes.map((p, i) => (
            <li key={i}><MathText text={L(p)} /></li>
          ))}
        </ul>
      </section>

      {a.usedIn ? (
        <section className="concept-block used-in">
          <h2>{h("Where this is used", "এটি কোথায় ব্যবহৃত হয়")}</h2>
          <button type="button" className="btn btn-ghost" onClick={() => navigate(`/problem/${a.usedIn!.problemId}`)}>
            <MathText text={L(a.usedIn.label)} /> →
          </button>
        </section>
      ) : null}

      <section className="concept-block">
        <h2>{h("Practice", "অনুশীলন")}</h2>
        <div className="practice-list">
          {a.practice.map((p, i) => (
            <details className="practice-item" key={i}>
              <summary>
                <span className="practice-no">{i + 1}</span>
                <span><MathText text={L(p.q)} /></span>
              </summary>
              <p><MathText text={L(p.a)} /></p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
