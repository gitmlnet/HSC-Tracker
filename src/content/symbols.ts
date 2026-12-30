import type { ConceptBlock, L10n, TermDef } from "./types";

const L = (en: string, bn: string): L10n => ({ en, bn });

interface Sym { def: TermDef; test: (t: string) => boolean; }

const SYMS: Sym[] = [
  { test: (t) => t.includes("\\prod") || t.includes("∏"), def: {
      term: L("∏ — product (capital pi)", "∏ — গুণফল (ক্যাপিটাল পাই)"),
      meaning: L("Multiply a whole list together. ∏ from i = 1 to n of aᵢ means a₁ × a₂ × ⋯ × aₙ.", "একটি তালিকার সব সংখ্যা একসাথে গুণ করা। i = 1 থেকে n পর্যন্ত ∏ aᵢ মানে a₁ × a₂ × ⋯ × aₙ।"),
      example: L("∏ from i = 1 to 4 of i = 1 × 2 × 3 × 4 = 24.", "i = 1 থেকে 4 পর্যন্ত ∏ i = 1 × 2 × 3 × 4 = 24।") } },
  { test: (t) => t.includes("\\sum") || t.includes("∑"), def: {
      term: L("∑ — sum (capital sigma)", "∑ — যোগফল (ক্যাপিটাল সিগমা)"),
      meaning: L("Add a whole list together. ∑ from i = 1 to n of aᵢ means a₁ + a₂ + ⋯ + aₙ.", "একটি তালিকার সব সংখ্যা একসাথে যোগ করা। i = 1 থেকে n পর্যন্ত ∑ aᵢ মানে a₁ + a₂ + ⋯ + aₙ।"),
      example: L("∑ from i = 1 to 4 of i = 1 + 2 + 3 + 4 = 10.", "i = 1 থেকে 4 পর্যন্ত ∑ i = 1 + 2 + 3 + 4 = 10।") } },
  { test: (t) => t.includes("\\mid"), def: {
      term: L("a | b — divides", "a | b — ভাগ করে"),
      meaning: L("a | b means a divides b with no remainder.", "a | b মানে a, b-কে ভাগশেষ ছাড়া ভাগ করে।"),
      example: L("3 | 12, but 5 does not divide 12.", "3 | 12, কিন্তু 5, 12-কে ভাগ করে না।") } },
  { test: (t) => /\\in(?![a-zA-Z])/.test(t) || t.includes("∈"), def: {
      term: L("∈ — is an element of", "∈ — সেটের সদস্য"),
      meaning: L("x ∈ S means x is one of the elements of the set S.", "x ∈ S মানে x, S সেটের একটি সদস্য।"),
      example: L("3 ∈ {1, 2, 3}.", "3 ∈ {1, 2, 3}।") } },
  { test: (t) => t.includes("\\sqrt"), def: {
      term: L("√ — square root", "√ — বর্গমূল"),
      meaning: L("√n is the number whose square is n.", "√n হলো সেই সংখ্যা যার বর্গ n।"),
      example: L("√49 = 7 because 7 × 7 = 49.", "√49 = 7, কারণ 7 × 7 = 49।") } },
  { test: (t) => t.includes("\\lfloor"), def: {
      term: L("⌊x⌋ — floor", "⌊x⌋ — ফ্লোর"),
      meaning: L("The greatest whole number less than or equal to x.", "x-এর চেয়ে ছোট বা সমান সবচেয়ে বড় পূর্ণসংখ্যা।"),
      example: L("⌊√100⌋ = 10; ⌊√10⌋ = 3.", "⌊√100⌋ = 10; ⌊√10⌋ = 3।") } },
  { test: (t) => t.includes("\\equiv"), def: {
      term: L("≡ (mod m) — congruent", "≡ (mod m) — সমতুল্য"),
      meaning: L("a ≡ b (mod m) means m divides a − b; they leave the same remainder on division by m.", "a ≡ b (mod m) মানে m, a − b-কে ভাগ করে; m দিয়ে ভাগ করলে দুটির একই ভাগশেষ থাকে।"),
      example: L("17 ≡ 2 (mod 5) since 17 − 2 = 15 is divisible by 5.", "17 ≡ 2 (mod 5), কারণ 17 − 2 = 15, 5 দ্বারা বিভাজ্য।") } },
  { test: (t) => t.includes("\\tau"), def: {
      term: L("τ(n) — divisor count", "τ(n) — উৎপাদকসংখ্যা"),
      meaning: L("The number of positive divisors of n.", "n-এর ধনাত্মক উৎপাদকের সংখ্যা।"),
      example: L("360 = 2³ · 3² · 5, so τ(360) = (3+1)(2+1)(1+1) = 24.", "360 = 2³ · 3² · 5, তাই τ(360) = (3+1)(2+1)(1+1) = 24।") } },
  { test: (t) => t.includes("\\varphi"), def: {
      term: L("φ(m) — Euler's phi", "φ(m) — অয়লারের ফাই"),
      meaning: L("How many numbers from 1 to m are coprime to m (share no factor except 1).", "1 থেকে m-এর মধ্যে কতগুলো m-এর সহমৌলিক (1 ছাড়া সাধারণ উৎপাদক নেই)।"),
      example: L("φ(6) = 2 (only 1 and 5).", "φ(6) = 2 (কেবল 1 ও 5)।") } },
  { test: (t) => t.includes("\\gcd"), def: {
      term: L("gcd(a, b) — greatest common divisor", "gcd(a, b) — গসাগু"),
      meaning: L("The largest number that divides both a and b.", "a ও b উভয়কে ভাগ করা বৃহত্তম সংখ্যা।"),
      example: L("gcd(12, 18) = 6.", "gcd(12, 18) = 6।") } },
  { test: (t) => t.includes("\\angle"), def: {
      term: L("∠ — angle", "∠ — কোণ"),
      meaning: L("∠ABC is the angle at B between the segments BA and BC.", "∠ABC হলো B-তে BA ও BC রেখাংশের মধ্যবর্তী কোণ।"),
      example: L("∠ABC = 90° is a right angle.", "∠ABC = 90° একটি সমকোণ।") } },
  { test: (t) => t.includes("\\circ"), def: {
      term: L("° — degree", "° — ডিগ্রি"),
      meaning: L("A full turn is 360°; a right angle is 90°.", "পূর্ণ ঘূর্ণন 360°; সমকোণ 90°।"),
      example: L("180° is a straight angle (a semicircle).", "180° সরল কোণ (অর্ধবৃত্ত)।") } },
  { test: (t) => t.includes("\\parallel"), def: {
      term: L("∥ — parallel", "∥ — সমান্তরাল"),
      meaning: L("Two lines that never meet.", "দুটি রেখা যারা কখনো মেলে না।"),
      example: L("PQ ∥ AB means PQ is parallel to AB.", "PQ ∥ AB মানে PQ, AB-এর সমান্তরাল।") } },
  { test: (t) => t.includes("\\cap"), def: {
      term: L("∩ — intersection", "∩ — ছেদ"),
      meaning: L("The common part of two sets or lines.", "দুটি সেট বা রেখার সাধারণ অংশ।"),
      example: L("DF ∩ AC = P means the lines meet at P.", "DF ∩ AC = P মানে রেখাদুটি P-তে মেলে।") } },
  { test: (t) => t.includes("\\iff"), def: {
      term: L("⇔ — if and only if", "⇔ — যদি এবং কেবল যদি"),
      meaning: L("Both directions are true: each side follows from the other.", "উভয় দিক সত্য: এক পক্ষ থেকে অন্য পক্ষ অনুসরণ করে।"),
      example: L("n is a perfect square ⇔ its divisor count is odd.", "n পূর্ণবর্গ ⇔ এর উৎপাদকসংখ্যা বিজোড়।") } },
  { test: (t) => t.includes("\\frac"), def: {
      term: L("a⁄b — fraction", "a⁄b — ভগ্নাংশ"),
      meaning: L("a divided by b.", "a-কে b দিয়ে ভাগ।"),
      example: L("3⁄4 means 3 ÷ 4 = 0.75.", "3⁄4 মানে 3 ÷ 4 = 0.75।") } },
];

export function symbolsFor(concept: ConceptBlock): TermDef[] {
  const parts: string[] = [];
  const walk = (o: unknown): void => {
    if (typeof o === "string") parts.push(o);
    else if (Array.isArray(o)) o.forEach(walk);
    else if (o && typeof o === "object") Object.values(o as Record<string, unknown>).forEach(walk);
  };
  walk(concept);
  const text = parts.join("\n");
  return SYMS.filter((s) => s.test(text)).map((s) => s.def);
}
