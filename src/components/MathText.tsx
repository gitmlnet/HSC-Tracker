import { Fragment, type ReactNode } from "react";
import { useSettings } from "../lib/i18n";
import { renderTex, texToPlain, escapeHtml } from "../lib/math";

interface Token {
  type: "text" | "math";
  value: string;
  display: boolean;
}

function tokenize(text: string): Token[] {
  const out: Token[] = [];
  const re = /(\$\$[^$]+\$\$|\$[^$]+\$)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) out.push({ type: "text", value: text.slice(last, m.index), display: false });
    const tok = m[0];
    if (tok.startsWith("$$")) out.push({ type: "math", value: tok.slice(2, -2), display: true });
    else out.push({ type: "math", value: tok.slice(1, -1), display: false });
    last = m.index + tok.length;
  }
  if (last < text.length) out.push({ type: "text", value: text.slice(last), display: false });
  return out;
}

/** Renders text containing inline $...$ and display $$...$$ math via KaTeX.
 *  In "plain" mode, math is converted to readable text instead. */
export function MathText({ text, className }: { text: string; className?: string }): ReactNode {
  const { plain } = useSettings();
  const tokens = tokenize(text);
  return (
    <span className={className}>
      {tokens.map((t, i) => {
        if (t.type === "text") return <Fragment key={i}>{t.value}</Fragment>;
        if (plain) {
          const p = texToPlain(t.value);
          return t.display ? (
            <span key={i} className="mathblock plain-math">{p}</span>
          ) : (
            <span key={i} className="plain-math">{p}</span>
          );
        }
        const html = renderTex(t.value, t.display);
        return t.display ? (
          <span key={i} className="mathblock" dangerouslySetInnerHTML={{ __html: html }} />
        ) : (
          <span dangerouslySetInnerHTML={{ __html: html }} />
        );
      })}
    </span>
  );
}

export function MathInline({ tex }: { tex: string }): ReactNode {
  const { plain } = useSettings();
  if (plain) return <span className="plain-math">{escapeHtml(texToPlain(tex))}</span>;
  return <span dangerouslySetInnerHTML={{ __html: renderTex(tex) }} />;
}
