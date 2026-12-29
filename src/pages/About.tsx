import { useSettings } from "../lib/i18n";

export function About() {
  const { t, lang } = useSettings();
  const bn = lang === "bn";
  return (
    <div className="page about">
      <div className="page-head">
        <h1>{t("about_title")}</h1>
      </div>

      <section className="card">
        <h3>{bn ? "এই ট্রেনার কীভাবে কাজ করে" : "How this trainer works"}</h3>
        <p>
          {bn
            ? "প্রতিটি সমস্যা চারটি ধাপে শেখানো হয়: ধারণা → চেষ্টা → সমাধান → স্থানান্তর। প্রথমে কোনো হাতিয়ার/কৌশল শেখো, তারপর আসল অলিম্পিয়াড সমস্যায় টাইমার ও ধাপে ধাপে ইঙ্গিতসহ চেষ্টা করো, তারপরই পূর্ণ সমাধান দেখো।"
            : "Each problem is taught in four stages: Concept → Attempt → Reveal → Transfer. First learn the tool, then attempt the real olympiad problem with a timer and staged hints, and only then reveal the full solution."}
        </p>
      </section>

      <section className="card">
        <h3>{bn ? "একটি পরীক্ষার আগে কীভাবে ব্যবহার করবে" : "How to use it before an exam"}</h3>
        <ul>
          <li>{bn ? "সময় কম থাকলে: প্রতিটি সমস্যায় ধারণা পড়ে ছোট ইঙ্গিত ১–২ দেখে নিজে চেষ্টা করো।" : "Short on time: read the concept, then attempt with hints 1–2 before revealing."}</li>
          <li>{bn ? "দুর্বল টপিক ঠিক করতে 'টপিক' পাতা ব্যবহার করো।" : "Use the Tracks page to repair weak topics across rounds."}</li>
          <li>{bn ? "পরীক্ষার আগে 'মক টেস্ট' দিয়ে পুরো পত্র সময়বদ্ধভাবে সমাধান করো — ইঙ্গিত ছাড়া।" : "Before the exam, use Mock Test to solve a full paper under time, without hints."}</li>
          <li>{bn ? "প্রতিটি সমাধানের পর এক লাইনে মনে রাখো 'পরেরবার কী মনে রাখব' — নোটে লিখে রাখো।" : "After each solution, write one line: what you'll remember next time (Notes)."}</li>
        </ul>
      </section>

      <section className="card">
        <h3>{bn ? "নির্ভুলতা" : "Accuracy"}</h3>
        <p>
          {bn
            ? "প্রতিটি সংখ্যাসূচক/জ্যামিতিক উত্তর স্বাধীনভাবে কোড দিয়ে যাচাই করা হয়; শুধু তখনই 'যাচাইকৃত' চিহ্ন দেওয়া হয়। ভুল পেলে জানাও — সাথে সাথে ঠিক করা হবে।"
            : "Every numeric/geometric answer is independently verified with code; the 'Verified' badge is applied only then. Spot an error? Report it and it will be fixed immediately."}
        </p>
      </section>

      <section className="card">
        <h3>{bn ? "দ্বিভাষিক ও সংখ্যা" : "Bilingual & digits"}</h3>
        <p>
          {bn
            ? "সব সমস্যা বাংলা ও ইংরেজিতে; উপরের সুইচ দিয়ে বদলাও। সব সংখ্যা সর্বদা ইংরেজি অঙ্কে (0–9)।"
            : "Every problem is in Bangla and English; switch with the toggle at the top. All digits are always Western (0–9)."}
        </p>
      </section>
    </div>
  );
}
