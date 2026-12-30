import type { ConceptBlock, L10n, TermDef } from "./types";

const L = (en: string, bn: string): L10n => ({ en, bn });

interface Sym { def: TermDef; test: (t: string) => boolean; }

const SYMS: Sym[] = [
  { test: (t) => t.includes("\\prod"), def: {
      term: L("$\\prod$ — product (capital pi)", "$\\prod$ — গুণফল (ক্যাপিটাল পাই)"),
      meaning: L("$\\prod_{i=1}^{n} a_i$ means $a_1\\times a_2\\times\\cdots\\times a_n$: multiply the whole list.", "$\\prod_{i=1}^{n} a_i$ মানে $a_1\\times a_2\\times\\cdots\\times a_n$: পুরো তালিকা গুণ করো।"),
      example: L("$\\prod_{i=1}^{4} i = 1\\times2\\times3\\times4 = 24$.", "$\\prod_{i=1}^{4} i = 1\\times2\\times3\\times4 = 24$।") } },
  { test: (t) => t.includes("\\sum"), def: {
      term: L("$\\sum$ — sum (capital sigma)", "$\\sum$ — যোগফল (ক্যাপিটাল সিগমা)"),
      meaning: L("$\\sum_{i=1}^{n} a_i$ means $a_1+a_2+\\cdots+a_n$: add the whole list.", "$\\sum_{i=1}^{n} a_i$ মানে $a_1+a_2+\\cdots+a_n$: পুরো তালিকা যোগ করো।"),
      example: L("$\\sum_{i=1}^{4} i = 1+2+3+4 = 10$.", "$\\sum_{i=1}^{4} i = 1+2+3+4 = 10$।") } },
  { test: (t) => t.includes("\\mid"), def: {
      term: L("$a\\mid b$ — divides", "$a\\mid b$ — ভাগ করে"),
      meaning: L("$a\\mid b$ means $a$ divides $b$ with no remainder.", "$a\\mid b$ মানে $a$, $b$-কে ভাগশেষ ছাড়া ভাগ করে।"),
      example: L("$3\\mid12$, but $5\\nmid12$.", "$3\\mid12$, কিন্তু $5\\nmid12$।") } },
  { test: (t) => /\\in(?![a-zA-Z])/.test(t), def: {
      term: L("$\\in$ — is an element of", "$\\in$ — সেটের সদস্য"),
      meaning: L("$x\\in S$ means $x$ is one of the elements of the set $S$.", "$x\\in S$ মানে $x$, $S$ সেটের একটি সদস্য।"),
      example: L("$3\\in\\{1,2,3\\}$.", "$3\\in\\{1,2,3\\}$।") } },
  { test: (t) => t.includes("\\sqrt"), def: {
      term: L("$\\surd$ — square root", "$\\surd$ — বর্গমূল"),
      meaning: L("$\\sqrt{n}$ is the number whose square is $n$.", "$\\sqrt{n}$ হলো সেই সংখ্যা যার বর্গ $n$।"),
      example: L("$\\sqrt{49}=7$ because $7\\times7=49$.", "$\\sqrt{49}=7$, কারণ $7\\times7=49$।") } },
  { test: (t) => t.includes("\\lfloor"), def: {
      term: L("$\\lfloor x\\rfloor$ — floor", "$\\lfloor x\\rfloor$ — ফ্লোর"),
      meaning: L("The greatest whole number $\\le x$.", "$x$-এর চেয়ে ছোট বা সমান সবচেয়ে বড় পূর্ণসংখ্যা।"),
      example: L("$\\lfloor\\sqrt{100}\\rfloor=10$; $\\lfloor\\sqrt{10}\\rfloor=3$.", "$\\lfloor\\sqrt{100}\\rfloor=10$; $\\lfloor\\sqrt{10}\\rfloor=3$।") } },
  { test: (t) => t.includes("\\equiv"), def: {
      term: L("$a\\equiv b\\pmod{m}$ — congruent", "$a\\equiv b\\pmod{m}$ — সমতুল্য"),
      meaning: L("$a\\equiv b\\pmod{m}$ means $m$ divides $a-b$; both leave the same remainder on division by $m$.", "$a\\equiv b\\pmod{m}$ মানে $m$, $a-b$-কে ভাগ করে; $m$ দিয়ে ভাগ করলে দুটির একই ভাগশেষ থাকে।"),
      example: L("$17\\equiv2\\pmod5$ since $17-2=15$ is divisible by $5$.", "$17\\equiv2\\pmod5$, কারণ $17-2=15$, $5$ দ্বারা বিভাজ্য।") } },
  { test: (t) => t.includes("\\tau"), def: {
      term: L("$\\tau(n)$ — divisor count", "$\\tau(n)$ — উৎপাদকসংখ্যা"),
      meaning: L("The number of positive divisors of $n$.", "$n$-এর ধনাত্মক উৎপাদকের সংখ্যা।"),
      example: L("$360=2^3\\cdot3^2\\cdot5$, so $\\tau(360)=(3+1)(2+1)(1+1)=24$.", "$360=2^3\\cdot3^2\\cdot5$, তাই $\\tau(360)=(3+1)(2+1)(1+1)=24$।") } },
  { test: (t) => t.includes("\\varphi"), def: {
      term: L("$\\varphi(m)$ — Euler's phi", "$\\varphi(m)$ — অয়লারের ফাই"),
      meaning: L("How many numbers from $1$ to $m$ are coprime to $m$ (share no factor except $1$).", "$1$ থেকে $m$-এর মধ্যে কতগুলো $m$-এর সহমৌলিক (১ ছাড়া সাধারণ উৎপাদক নেই)।"),
      example: L("$\\varphi(6)=2$ (only $1$ and $5$).", "$\\varphi(6)=2$ (কেবল $1$ ও $5$)।") } },
  { test: (t) => t.includes("\\gcd"), def: {
      term: L("$\\gcd(a,b)$ — greatest common divisor", "$\\gcd(a,b)$ — গসাগু"),
      meaning: L("The largest number that divides both $a$ and $b$.", "$a$ ও $b$ উভয়কে ভাগ করা বৃহত্তম সংখ্যা।"),
      example: L("$\\gcd(12,18)=6$.", "$\\gcd(12,18)=6$।") } },
  { test: (t) => t.includes("\\angle"), def: {
      term: L("$\\angle$ — angle", "$\\angle$ — কোণ"),
      meaning: L("$\\angle ABC$ is the angle at $B$ between $BA$ and $BC$.", "$\\angle ABC$ হলো $B$-তে $BA$ ও $BC$-এর মধ্যবর্তী কোণ।"),
      example: L("$\\angle ABC=90^\\circ$ is a right angle.", "$\\angle ABC=90^\\circ$ একটি সমকোণ।") } },
  { test: (t) => t.includes("\\circ"), def: {
      term: L("$^\\circ$ — degree", "$^\\circ$ — ডিগ্রি"),
      meaning: L("A full turn is $360^\\circ$; a right angle is $90^\\circ$.", "পূর্ণ ঘূর্ণন $360^\\circ$; সমকোণ $90^\\circ$।"),
      example: L("$180^\\circ$ is a straight angle (a semicircle).", "$180^\\circ$ সরল কোণ (অর্ধবৃত্ত)।") } },
  { test: (t) => t.includes("\\parallel"), def: {
      term: L("$\\parallel$ — parallel", "$\\parallel$ — সমান্তরাল"),
      meaning: L("Two lines that never meet.", "দুটি রেখা যারা কখনো মেলে না।"),
      example: L("$PQ\\parallel AB$ means $PQ$ is parallel to $AB$.", "$PQ\\parallel AB$ মানে $PQ$, $AB$-এর সমান্তরাল।") } },
  { test: (t) => t.includes("\\cap"), def: {
      term: L("$\\cap$ — intersection", "$\\cap$ — ছেদ"),
      meaning: L("The common part of two sets or lines.", "দুটি সেট বা রেখার সাধারণ অংশ।"),
      example: L("$DF\\cap AC=P$ means the lines meet at $P$.", "$DF\\cap AC=P$ মানে রেখাদুটি $P$-তে মেলে।") } },
  { test: (t) => t.includes("\\iff"), def: {
      term: L("$\\iff$ — if and only if", "$\\iff$ — যদি এবং কেবল যদি"),
      meaning: L("Both directions are true: each side follows from the other.", "উভয় দিক সত্য: এক পক্ষ থেকে অন্য পক্ষ অনুসরণ করে।"),
      example: L("$n$ is a perfect square $\\iff$ its divisor count is odd.", "$n$ পূর্ণবর্গ $\\iff$ এর উৎপাদকসংখ্যা বিজোড়।") } },
  { test: (t) => t.includes("\\frac"), def: {
      term: L("$\\frac{a}{b}$ — fraction", "$\\frac{a}{b}$ — ভগ্নাংশ"),
      meaning: L("$a$ divided by $b$.", "$a$-কে $b$ দিয়ে ভাগ।"),
      example: L("$\\frac34=3\\div4=0.75$.", "$\\frac34=3\\div4=0.75$।") } },
];

export function symbolsFor(concept: ConceptBlock): TermDef[] {
  const parts: string[] = [];
  const walk = (o: unknown): void => {
    if (typeof o === "string") parts.push(o);
    else if (Array.isArray(o)) o.forEach(walk);
    else if (o && typeof o === "object") Object.values(o as Record<string, unknown>).forEach(walk);
  };
  walk(concept);
  const text = parts.join("\\n");
  return SYMS.filter((s) => s.test(text)).map((s) => s.def);
}
