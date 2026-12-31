import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Lang, L10n } from "../content/types";

type Dict = Record<string, L10n>;

const dict: Dict = {
  appName: { en: "BDMO Ascend", bn: "BDMO Ascend" },
  tagline: { en: "Concept-first olympiad training", bn: "কনসেপ্ট-প্রথম অলিম্পিয়াড প্রস্তুতি" },
  nav_home: { en: "Home", bn: "হোম" },
  nav_rounds: { en: "Rounds", bn: "রাউন্ড" },
  nav_tracks: { en: "Tracks", bn: "টপিক" },
  nav_mock: { en: "Mock Test", bn: "মক টেস্ট" },
  nav_progress: { en: "Progress", bn: "অগ্রগতি" },
  nav_about: { en: "About", bn: "পরিচিতি" },
  nav_settings: { en: "Settings", bn: "সেটিংস" },
  hero_kicker: { en: "BDMO 2026", bn: "BDMO 2026" },
  hero_title: { en: "Master the concept. Then win the problem.", bn: "আগে ধারণা আয়ত্ত করো। তারপর সমস্যা জিতে নাও।" },
  hero_sub: {
    en: "A deadline-driven trainer for the BDMO olympiad: learn the tool, attempt the real problem, then reveal a rigorous bilingual solution.",
    bn: "BDMO অলিম্পিয়াডের জন্য ডেডলাইন-কেন্দ্রিক ট্রেনার: আগে হাতিয়ার শেখো, তারপর আসল সমস্যায় চেষ্টা করো, শেষে দেখো কঠোর দ্বিভাষিক সমাধান।",
  },
  cta_start: { en: "Start where you left off", bn: "যেখানে থেমেছিলে সেখান থেকে শুরু করো" },
  cta_rounds: { en: "Browse rounds", bn: "রাউন্ড দেখো" },
  hub_today: { en: "Today's plan", bn: "আজকের পরিকল্পনা" },
  hub_minutes: { en: "~25 min", bn: "~২৫ মিনিট" },
  hub_learn: { en: "Learn the tool", bn: "হাতিয়ার শেখো" },
  hub_solve: { en: "Attempt the problem", bn: "সমস্যায় চেষ্টা করো" },
  hub_review: { en: "Review one", bn: "একটি পুনরালোচনা" },
  hub_next: { en: "Next", bn: "পরবর্তী" },
  hub_open: { en: "Open", bn: "খোলো" },
  hub_in_progress: { en: "In progress", bn: "চলছে" },
  hub_due: { en: "Due", bn: "বাকি" },
  hub_clear: { en: "Clear", bn: "শেষ" },
  hub_path: { en: "Your path", bn: "তোমার পথ" },
  hub_solved: { en: "solved", bn: "সমাধান" },
  hub_mastered: { en: "mastered", bn: "দক্ষতা" },
  hub_rounds: { en: "Your rounds", bn: "তোমার রাউন্ড" },
  hub_all_rounds: { en: "All rounds", bn: "সব রাউন্ড" },
  hub_spotlight: { en: "Concept of the day", bn: "আজকের ধারণা" },
  hub_open_lesson: { en: "Open the lesson", bn: "লেসন খোলো" },
  hub_why: { en: "Why this works", bn: "এটি কেন কাজ করে" },
  why_1_t: { en: "Concept before problem", bn: "সমস্যার আগে ধারণা" },
  why_1_d: { en: "Every problem opens with the one idea it needs, worked numerically.", bn: "প্রতিটি সমস্যা তার প্রয়োজনীয় একমাত্র ধারণা দিয়ে শুরু, সংখ্যাসহ।" },
  why_2_t: { en: "Verified, not guessed", bn: "অনুমান নয়, যাচাই" },
  why_2_d: { en: "Answers are checked, and every step is shown.", bn: "উত্তর যাচাইকৃত, প্রতিটি ধাপ দেখানো।" },
  why_3_t: { en: "Bilingual by design", bn: "দ্বিভাষিক" },
  why_3_d: { en: "Bangla and English carry the same mathematics.", bn: "বাংলা ও ইংরেজি একই গণিত বহন করে।" },
  hub_resume: { en: "Continue", bn: "চালিয়ে যাও" },
  hub_start: { en: "Start", bn: "শুরু" },
  hub_plan_foot: { en: "Concept first. Then the real problem. Then review.", bn: "আগে ধারণা। তারপর আসল সমস্যা। তারপর পুনরালোচনা।" },
  stat_problems: { en: "Problems", bn: "সমস্যা" },
  stat_verified: { en: "Verified answers", bn: "যাচাইকৃত উত্তর" },
  stat_solved: { en: "Solved", bn: "সমাধান হয়েছে" },
  how_title: { en: "How it works", bn: "যেভাবে কাজ করে" },
  how_1_t: { en: "1 · Learn", bn: "1 · শেখো" },
  how_1_d: { en: "A tight micro-lesson on the one tool the problem needs.", bn: "সমস্যার প্রয়োজনীয় একটি হাতিয়ারের সংক্ষিপ্ত মাইক্রো-লেসন।" },
  how_2_t: { en: "2 · Attempt", bn: "2 · চেষ্টা করো" },
  how_2_d: { en: "The real olympiad problem, with a timer and staged hints.", bn: "আসল অলিম্পিয়াড সমস্যা, টাইমার ও ধাপে ধাপে ইঙ্গিতসহ।" },
  how_3_t: { en: "3 · Reveal", bn: "3 · উত্তর দেখো" },
  how_3_d: { en: "A full step-by-step solution, and the transferable technique.", bn: "পূর্ণ ধাপে ধাপে সমাধান, এবং স্থানান্তরযোগ্য কৌশল।" },
  how_4_t: { en: "4 · Track", bn: "4 · ট্র্যাক করো" },
  how_4_d: { en: "Progress, mastery and a review queue.", bn: "অগ্রগতি, দক্ষতা ও পুনরালোচনা তালিকা।" },
  rounds_title: { en: "Rounds", bn: "রাউন্ড" },
  rounds_sub: { en: "Seven regional rounds plus the National round.", bn: "সাতটি আঞ্চলিক রাউন্ড এবং জাতীয় রাউন্ড।" },
  national: { en: "National", bn: "জাতীয়" },
  regional: { en: "Regional", bn: "আঞ্চলিক" },
  coming_soon: { en: "Content coming soon", bn: "কনটেন্ট শীঘ্রই আসছে" },
  settings_title: { en: "Settings", bn: "সেটিংস" },
  settings_sub: { en: "Your name and category shape what you see. Choose once; change any time.", bn: "আপনার নাম ও ক্যাটাগরি ঠিক করে আপনি কী দেখবেন। একবার বেছে নিন; যখন খুশি বদলান।" },
  name_label: { en: "Your name", bn: "আপনার নাম" },
  name_ph: { en: "Type your name", bn: "আপনার নাম লিখুন" },
  category_label: { en: "Your category", bn: "আপনার ক্যাটাগরি" },
  category_help: { en: "Rounds, tracks, mock tests and progress follow this choice.", bn: "রাউন্ড, টপিক, মক টেস্ট ও অগ্রগতি এই পছন্দ অনুসরণ করে।" },
  cat_soon: { en: "coming soon", bn: "শীঘ্রই আসছে" },
  empty_cat_title: { en: "Problems for this category are on the way", bn: "এই ক্যাটাগরির সমস্যা শীঘ্রই আসছে" },
  empty_cat_body: { en: "The app currently has Higher Secondary problems. Switch to Higher Secondary to practise now, or change your category in Settings.", bn: "এই অ্যাপে এখন উচ্চ মাধ্যমিকের সমস্যা আছে। এখনই অনুশীলন করতে উচ্চ মাধ্যমিকে যান, অথবা সেটিংসে ক্যাটাগরি বদলান।" },
  empty_cat_switch: { en: "Practise Higher Secondary", bn: "উচ্চ মাধ্যমিক অনুশীলন করো" },
  welcome: { en: "Welcome", bn: "স্বাগতম" },
  settings_note: { en: "Saved on this device.", bn: "এই ডিভাইসে সংরক্ষিত।" },
  open_round: { en: "Open round", bn: "রাউন্ড খোলো" },
  problem: { en: "Problem", bn: "সমস্যা" },
  back_to_round: { en: "Back to round", bn: "রাউন্ডে ফিরো" },
  difficulty: { en: "Difficulty", bn: "কঠিনতা" },
  est_time: { en: "Est. time", bn: "আনুমানিক সময়" },
  minutes_short: { en: "min", bn: "মিনিট" },
  verified: { en: "Verified", bn: "যাচাইকৃত" },
  concept: { en: "Concept", bn: "ধারণা" },
  key_ideas: { en: "Key ideas", bn: "মূল ধারণা" },
  worked_example: { en: "Worked example", bn: "উদাহরণ" },
  attempt_title: { en: "Your turn", bn: "এবার তোমার পালা" },
  attempt_hint: { en: "Solve it on paper first. Reveal hints only when truly needed.", bn: "আগে কাগজে সমাধান করো। সত্যিই দরকার হলেই ইঙ্গিত দেখো।" },
  start_timer: { en: "Start", bn: "শুরু" },
  pause_timer: { en: "Pause", bn: "বিরতি" },
  reset_timer: { en: "Reset", bn: "রিসেট" },
  show_hint: { en: "Show next hint", bn: "পরের ইঙ্গিত দেখাও" },
  hint: { en: "Hint", bn: "ইঙ্গিত" },
  hints: { en: "Hints", bn: "ইঙ্গিত" },
  hide_hints: { en: "Hide hints", bn: "ইঙ্গিত লুকাও" },
  reveal_solution: { en: "Reveal solution", bn: "সমাধান দেখাও" },
  solution: { en: "Solution", bn: "সমাধান" },
  final_answer: { en: "Final answer", bn: "চূড়ান্ত উত্তর" },
  pitfalls: { en: "Common pitfalls", bn: "সাধারণ ভুল" },
  transfer: { en: "Transfer check", bn: "স্থানান্তর যাচাই" },
  transfer_d: { en: "Can you reuse the idea? Try this sibling problem.", bn: "ধারণাটি পুনরায় ব্যবহার করতে পারো? এই অনুরূপ সমস্যাটি চেষ্টা করো।" },
  show_transfer_answer: { en: "Show answer", bn: "উত্তর দেখাও" },
  mark_learning: { en: "Mark: Learning", bn: "চিহ্নিত: শিখছি" },
  mark_solved: { en: "Mark: Solved", bn: "চিহ্নিত: সমাধান হয়েছে" },
  mark_mastered: { en: "Mark: Mastered", bn: "চিহ্নিত: আয়ত্ত" },
  next_problem: { en: "Next problem", bn: "পরের সমস্যা" },
  prev_problem: { en: "Previous", bn: "আগের" },
  topics: { en: "Topics", bn: "টপিক" },
  tracks_title: { en: "Topic tracks", bn: "টপিক ট্র্যাক" },
  tracks_sub: { en: "Repair a weak area across all rounds.", bn: "সব রাউন্ড জুড়ে দুর্বল দিক ঠিক করো।" },
  progress_title: { en: "Your progress", bn: "তোমার অগ্রগতি" },
  solved: { en: "Solved", bn: "সমাধান" },
  mastered: { en: "Mastered", bn: "আয়ত্ত" },
  learning: { en: "Learning", bn: "শিখছি" },
  not_started: { en: "Not started", bn: "শুরু হয়নি" },
  reset_progress: { en: "Reset progress", bn: "অগ্রগতি মুছো" },
  export_progress: { en: "Export backup", bn: "ব্যাকআপ সংরক্ষণ" },
  import_progress: { en: "Restore backup", bn: "ব্যাকআপ পুনরুদ্ধার" },
  exported_msg: { en: "Backup saved", bn: "ব্যাকআপ সংরক্ষিত হয়েছে" },
  imported_msg: { en: "Backup restored", bn: "ব্যাকআপ পুনরুদ্ধার হয়েছে" },
  import_invalid: { en: "Invalid backup file", bn: "অবৈধ ব্যাকআপ ফাইল" },
  about_title: { en: "How to use this trainer", bn: "এই ট্রেনার যেভাবে ব্যবহার করবে" },
  mock_title: { en: "Mock test", bn: "মক টেস্ট" },
  mock_sub: { en: "Full timed paper, no hints. Then a scored review.", bn: "পূর্ণ সময়বদ্ধ পত্র, ইঙ্গিত ছাড়া। শেষে স্কোরসহ পুনরালোচনা।" },
  mock_start: { en: "Start mock test", bn: "মক টেস্ট শুরু" },
  plain_toggle: { en: "Plain math", bn: "সহজ গণিত" },
  notes: { en: "Notes", bn: "নোট" },
  note_placeholder: { en: "What will you remember for next time?", bn: "পরেরবারের জন্য কী মনে রাখবে?" },
  save: { en: "Save", bn: "সংরক্ষণ" },
  close: { en: "Close", bn: "বন্ধ" },
  status_label: { en: "Status", bn: "অবস্থা" },
  footer: { en: "Built for BDMO aspirants. Answers independently verified.", bn: "BDMO শিক্ষার্থীদের জন্য নির্মিত। উত্তর স্বাধীনভাবে যাচাইকৃত।" },
  empty_topic: { en: "No problems tagged here yet.", bn: "এখানে এখনো কোনো সমস্যা নেই।" },
  all_rounds: { en: "All rounds", bn: "সব রাউন্ড" },
  reveal_next_step: { en: "Reveal next step", bn: "পরের ধাপ দেখাও" },
  show_all_steps: { en: "Reveal all steps", bn: "সব ধাপ দেখাও" },
  step: { en: "Step", bn: "ধাপ" },
  glossary: { en: "Glossary", bn: "পরিভাষা" },
  glossary_title: { en: "Glossary of symbols and terms", bn: "প্রতীক ও পরিভাষার অভিধান" },
  glossary_sub: { en: "Tap a term for a plain-language meaning.", bn: "সহজ ভাষায় অর্থ দেখতে শব্দে চাপ দাও।" },
  figure_label: { en: "Diagram", bn: "চিত্র" },
  related_title: { en: "Related problems", bn: "সম্পর্কিত সমস্যা" },
  related_sub: { en: "Same idea, different surface - practise the transfer.", bn: "একই ধারণা, ভিন্ন রূপ - স্থানান্তর অনুশীলন করো।" },
  view_tracks: { en: "View topic tracks", bn: "টপিক ট্র্যাক দেখো" },
  skip_to_content: { en: "Skip to content", bn: "মূল কন্টেন্টে যাও" },
  theme_toggle: { en: "Toggle theme", bn: "থিম বদলাও" },
  why_title: { en: "Why it's true", bn: "এটা কেন সত্য" },
  if_new_title: { en: "New to this? Start here", bn: "এটা নতুন? এখান থেকে শুরু করো" },
  check_title: { en: "Check yourself", bn: "নিজেকে যাচাই করো" },
  formal_title: { en: "Formal statement", bn: "আনুষ্ঠানিক রূপ" },
  prereq_label: { en: "Builds on", bn: "যার উপর দাঁড়িয়ে" },
  correct: { en: "Correct", bn: "সঠিক" },
  not_quite: { en: "Not quite — think about the pairs", bn: "ঠিক নয় — জোড়াগুলো ভাবো" },
  symbols_title: { en: "Symbols you need", bn: "যে চিহ্নগুলো দরকার" },
  terms_title: { en: "Words you need", bn: "যে শব্দগুলো দরকার" },
  lesson_title: { en: "The idea, step by step", bn: "ধারণাটি ধাপে ধাপে" },
  traps_title: { en: "Common traps", bn: "সাধারণ ভুল" },
  fp_title: { en: "Factor pairs", bn: "উৎপাদক জোড়া" },
  fp_same: { en: "pairs with itself", bn: "নিজের সাথে জোড়া" },
  fp_count: { en: "divisors", bn: "উৎপাদক" },
  fp_caption: { en: "Every divisor d pairs with n ÷ d; the square root is the only one that pairs with itself.", bn: "প্রতিটি উৎপাদক d জোড়া বাঁধে n ÷ d-এর সাথে; কেবল বর্গমূলই নিজের সাথে জোড়া বাঁধে।" },
};

interface Ctx {
  lang: Lang;
  setLang: (l: Lang) => void;
  plain: boolean;
  setPlain: (p: boolean) => void;
  t: (key: keyof typeof dict) => string;
  L: (x: L10n) => string;
}

const SettingsContext = createContext<Ctx | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const v = localStorage.getItem("bdmo.lang");
    return v === "bn" ? "bn" : "en";
  });
  const [plain, setPlainState] = useState<boolean>(() => localStorage.getItem("bdmo.plain") === "1");

  useEffect(() => {
    localStorage.setItem("bdmo.lang", lang);
    document.documentElement.lang = lang;
  }, [lang]);
  useEffect(() => {
    localStorage.setItem("bdmo.plain", plain ? "1" : "0");
  }, [plain]);

  const value = useMemo<Ctx>(
    () => ({
      lang,
      setLang: setLangState,
      plain,
      setPlain: setPlainState,
      t: (key) => (dict[key] ? dict[key][lang] : String(key)),
      L: (x) => (lang === "bn" ? x.bn : x.en),
    }),
    [lang, plain]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings(): Ctx {
  const c = useContext(SettingsContext);
  if (!c) throw new Error("useSettings must be used within SettingsProvider");
  return c;
}
