import { useEffect, useRef, useState } from "react";
import { useSettings } from "../lib/i18n";
import { MathInline } from "./MathText";

interface Term {
  tex: string;
  label: { en: string; bn: string };
  def: { en: string; bn: string };
}

const TERMS: Term[] = [
  { tex: "\\tau(n)", label: { en: "Divisor count", bn: "উৎপাদক সংখ্যা" },
    def: { en: "τ(n) = number of positive divisors of n. Example: τ(12)=6.", bn: "τ(n) = n-এর ধনাত্মক উৎপাদকের সংখ্যা। যেমন: τ(12)=6।" } },
  { tex: "\\varphi(n)", label: { en: "Euler's phi", bn: "অয়লারের ফাই" },
    def: { en: "φ(n) = count of k in 1..n with gcd(k,n)=1. For a prime p, φ(p)=p−1.", bn: "φ(n) = 1..n-এ gcd(k,n)=1 এমন k-এর সংখ্যা। মৌলিক p-তে φ(p)=p−1।" } },
  { tex: "\\gcd(a,b)", label: { en: "GCD", bn: "গসাগু" },
    def: { en: "Greatest common divisor of a and b.", bn: "a ও b-এর গরিষ্ঠ সাধারণ গুণনীয়ক।" } },
  { tex: "p^k", label: { en: "Prime power", bn: "মৌলিক ঘাত" },
    def: { en: "A number p^k with p prime and k≥1, e.g. 27 = 3^3.", bn: "p মৌলিক ও k≥1 নিয়ে p^k, যেমন 27 = 3^3।" } },
  { tex: "a\\equiv b\\pmod{m}", label: { en: "Congruence", bn: "সমতুল্যতা" },
    def: { en: "m divides (a−b). Example: 13 ≡ 3 (mod 5).", bn: "m, (a−b)-কে ভাগ করে। যেমন: 13 ≡ 3 (mod 5)।" } },
  { tex: "B(a,b)", label: { en: "Beta function", bn: "বিটা ফাংশন" },
    def: { en: "B(a,b) = ∫₀¹ t^(a−1)(1−t)^(b−1) dt.", bn: "B(a,b) = ∫₀¹ t^(a−1)(1−t)^(b−1) dt।" } },
  { tex: "\\Gamma(x)", label: { en: "Gamma function", bn: "গামা ফাংশন" },
    def: { en: "Γ(n)=(n−1)! for integers; Γ(1/2)=√π.", bn: "পূর্ণাঙ্কে Γ(n)=(n−1)!; Γ(1/2)=√π।" } },
  { tex: "\\mathrm{srg}(v,k,\\lambda,\\mu)", label: { en: "Strongly regular graph", bn: "স্ট্রংলি রেগুলার গ্রাফ" },
    def: { en: "A k-regular graph where adjacent pairs share λ common neighbours and non-adjacent pairs share μ.", bn: "k-নিয়মিত গ্রাফ যেখানে সংলগ্ন জোড়ায় λ ও অসংলগ্ন জোড়ায় μ সাধারণ প্রতিবেশী।" } },
  { tex: "\\mp", label: { en: "Minus-or-plus", bn: "ঋণ-বা-যোগ" },
    def: { en: "The opposite of ±; e.g. ½(20 ∓ 4√7) uses − for the first value and + for the second.", bn: "±-এর বিপরীত; যেমন ½(20 ∓ 4√7)-এ প্রথমে বিয়োগ, দ্বিতীয়তে যোগ।" } },
];

export function Glossary() {
  const { lang, t } = useSettings();
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = () => {
    setOpen(false);
    btnRef.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    panelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        className="btn btn-sm btn-ghost glossary-btn"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
      >
        <span aria-hidden="true">∑</span> {t("glossary")}
      </button>
      {open ? (
        <div
          className="glossary-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={t("glossary_title")}
          onClick={close}
        >
          <div className="glossary-panel" ref={panelRef} tabIndex={-1} onClick={(e) => e.stopPropagation()}>
            <div className="glossary-head">
              <h3>{t("glossary_title")}</h3>
              <button type="button" className="btn btn-sm btn-ghost" onClick={close}>
                {t("close")}
              </button>
            </div>
            <p className="muted small">{t("glossary_sub")}</p>
            <dl className="glossary-list">
              {TERMS.map((term, i) => (
                <div className="gloss-item" key={i}>
                  <dt className="gloss-term">
                    <span className="gloss-tex"><MathInline tex={term.tex} /></span>
                    {lang === "bn" ? term.label.bn : term.label.en}
                  </dt>
                  <dd className="gloss-def">{lang === "bn" ? term.def.bn : term.def.en}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      ) : null}
    </>
  );
}
