import katex from "katex";

export function renderTex(tex: string, display = false): string {
  try {
    return katex.renderToString(tex, {
      displayMode: display,
      throwOnError: false,
      strict: false,
      output: "htmlAndMathml",
    });
  } catch {
    return escapeHtml(tex);
  }
}

export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/** Best-effort TeX -> readable plain text (accessibility / plain mode). */
export function texToPlain(tex: string): string {
  let s = tex;
  const frac = (re: RegExp) => {
    s = s.replace(re, "($1)/($2)");
  };
  frac(/\\dfrac\{([^{}]*)\}\{([^{}]*)\}/g);
  frac(/\\tfrac\{([^{}]*)\}\{([^{}]*)\}/g);
  frac(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g);
  s = s
    .replace(/\\sqrt\{([^{}]*)\}/g, "sqrt($1)")
    .replace(/\\cdot/g, "·")
    .replace(/\\times/g, "×")
    .replace(/\\div/g, "÷")
    .replace(/\\leq?/g, "≤")
    .replace(/\\geq?/g, "≥")
    .replace(/\\neq?/g, "≠")
    .replace(/\\angle/g, "∠")
    .replace(/\\triangle/g, "△")
    .replace(/\\tau/g, "τ")
    .replace(/\\theta/g, "θ")
    .replace(/\\pi/g, "π")
    .replace(/\\circ/g, "°")
    .replace(/\\pmod\s*\{([^{}]*)\}/g, "(mod $1)")
    .replace(/\\equiv/g, "≡")
    .replace(/\\Rightarrow/g, "⇒")
    .replace(/\\ldots|\\dots/g, "…")
    .replace(/\\mid/g, "|")
    .replace(/\\lfloor/g, "floor(")
    .replace(/\\rfloor/g, ")")
    .replace(/\\sin/g, "sin")
    .replace(/\\cos/g, "cos")
    .replace(/\\tan/g, "tan")
    .replace(/\^\{([^{}]*)\}/g, "^$1")
    .replace(/_\{([^{}]*)\}/g, "_$1")
    .replace(/\\\{/g, "{")
    .replace(/\\\}/g, "}")
    .replace(/\\,/g, " ")
    .replace(/\\ /g, " ")
    .replace(/\\([a-zA-Z]+)/g, "$1");
  return s;
}
