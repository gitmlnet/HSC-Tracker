import type { L10n } from "./types";

export interface ConceptExample {
  value: L10n;
  why: L10n;
}

export interface ConceptArticle {
  slug: string;
  term: L10n;
  oneLine: L10n;
  formal: L10n;
  intuition: L10n[];
  examples: ConceptExample[];
  nonExamples: ConceptExample[];
  whyDefinition: L10n[];
  howTo: L10n[];
  worked: { title: L10n; body: L10n }[];
  mistakes: L10n[];
  practice: { q: L10n; a: L10n }[];
  usedIn?: { problemId: string; label: L10n };
}

export const conceptArticles: Record<string, ConceptArticle> = {
  "prime-power": {
    slug: "prime-power",
    term: { en: "Prime power", bn: "মৌলিক ঘাত" },
    oneLine: {
      en: "A positive integer whose prime factorization contains exactly one prime.",
      bn: "যে ধনাত্মক পূর্ণসংখ্যার মৌলিক উৎপাদকে ঠিক একটি মৌলিক সংখ্যা থাকে।",
    },
    formal: {
      en: "$n=p^k$ for some prime $p$ and some integer $k\\ge1$.",
      bn: "$n=p^k$, যেখানে $p$ মৌলিক এবং $k\\ge1$ পূর্ণসংখ্যা।",
    },
    intuition: [
      {
        en: "Every positive integer has a prime factorization. Most are mixtures: $12=2^2\\cdot3$ uses two different primes. A prime power is the opposite: its factorization contains a single prime, repeated some number of times.",
        bn: "প্রতিটি ধনাত্মক পূর্ণসংখ্যার মৌলিক উৎপাদক থাকে। বেশিরভাগ সংখ্যা মিশ্র: $12=2^2\\cdot3$-এ দুইটি ভিন্ন মৌলিক আছে। মৌলিক ঘাত তার বিপরীত: এর উৎপাদকে কেবল একটি মৌলিক, যা কয়েকবার গুণ করা হয়।",
      },
      {
        en: "The exponent counts the copies. $2^5=32$ means five copies of 2; $7^1=7$ means one copy of 7. So every prime is also a prime power.",
        bn: "ঘাত হলো সেই মৌলিকের কতগুলো নকল গুণ হয়েছে তার সংখ্যা। $2^5=32$ মানে 2-এর পাঁচটি নকল; $7^1=7$ মানে 7-এর একটি নকল। তাই প্রতিটি মৌলিক সংখ্যাও একটি মৌলিক ঘাত।",
      },
      {
        en: "The number 1 is deliberately excluded. It has no prime factor at all, so there is no prime to raise to a power.",
        bn: "১ নম্বরটি ইচ্ছাকৃতভাবে বাদ। এর কোনো মৌলিক উৎপাদক নেই, তাই ঘাত হিসেবে তোলার মতো কোনো মৌলিক নেই।",
      },
    ],
    examples: [
      { value: { en: "$7=7^1$", bn: "$7=7^1$" }, why: { en: "One prime, exponent 1.", bn: "একটি মৌলিক, ঘাত 1।" } },
      { value: { en: "$8=2^3$", bn: "$8=2^3$" }, why: { en: "Only the prime 2 appears.", bn: "কেবল 2 মৌলিকটি আছে।" } },
      { value: { en: "$9=3^2$", bn: "$9=3^2$" }, why: { en: "Only the prime 3 appears.", bn: "কেবল 3 মৌলিকটি আছে।" } },
      { value: { en: "$25=5^2$", bn: "$25=5^2$" }, why: { en: "Only the prime 5 appears.", bn: "কেবল 5 মৌলিকটি আছে।" } },
      { value: { en: "$81=3^4$", bn: "$81=3^4$" }, why: { en: "Four copies of 3.", bn: "3-এর চারটি নকল।" } },
      { value: { en: "$343=7^3$", bn: "$343=7^3$" }, why: { en: "Three copies of 7.", bn: "7-এর তিনটি নকল।" } },
    ],
    nonExamples: [
      { value: { en: "$1$", bn: "$1$" }, why: { en: "No prime factor, so not $p^k$ with $k\\ge1$.", bn: "মৌলিক উৎপাদক নেই, তাই $k\\ge1$ নিয়ে $p^k$ নয়।" } },
      { value: { en: "$6=2\\cdot3$", bn: "$6=2\\cdot3$" }, why: { en: "Two different primes.", bn: "দুইটি ভিন্ন মৌলিক।" } },
      { value: { en: "$12=2^2\\cdot3$", bn: "$12=2^2\\cdot3$" }, why: { en: "Two different primes.", bn: "দুইটি ভিন্ন মৌলিক।" } },
      { value: { en: "$36=6^2$", bn: "$36=6^2$" }, why: { en: "A perfect square, but $36=2^2\\cdot3^2$ uses two primes.", bn: "পূর্ণবর্গ, কিন্তু $36=2^2\\cdot3^2$-এ দুইটি মৌলিক।" } },
      { value: { en: "$72=2^3\\cdot3^2$", bn: "$72=2^3\\cdot3^2$" }, why: { en: "Two different primes.", bn: "দুইটি ভিন্ন মৌলিক।" } },
      { value: { en: "$0$", bn: "$0$" }, why: { en: "Not positive; $p^k>0$.", bn: "ধনাত্মক নয়; $p^k>0$।" } },
    ],
    whyDefinition: [
      {
        en: "Why $p$ must be prime: if the base were composite, the number would hide more than one prime. $36=6^2$ looks like a single power, but $36=2^2\\cdot3^2$ contains two primes, so it is not a prime power.",
        bn: "$p$ মৌলিক কেন: ভিত্তি যৌগিক হলে সংখ্যাটি একাধিক মৌলিক লুকিয়ে রাখে। $36=6^2$ একক ঘাতের মতো দেখায়, কিন্তু $36=2^2\\cdot3^2$-এ দুইটি মৌলিক, তাই এটি মৌলিক ঘাত নয়।",
      },
      {
        en: "Why $k\\ge1$: if $k=0$ were allowed, $p^0=1$ for every prime $p$, so 1 would be a prime power in many different ways. The condition $k\\ge1$ excludes 1 and makes the prime and exponent unique.",
        bn: "$k\\ge1$ কেন: $k=0$ অনুমোদন করলে প্রতিটি মৌলিক $p$-এর জন্য $p^0=1$, তাই ১ অনেকভাবে মৌলিক ঘাত হয়ে যেত। $k\\ge1$ শর্ত ১ বাদ দেয় এবং মৌলিক ও ঘাতকে একক করে।",
      },
      {
        en: "Why positive: $p^k>0$ for every prime and every positive exponent, so a prime power is always a positive integer.",
        bn: "ধনাত্মক কেন: প্রতিটি মৌলিক ও ধনাত্মক ঘাতে $p^k>0$, তাই মৌলিক ঘাত সর্বদা ধনাত্মক পূর্ণসংখ্যা।",
      },
      {
        en: "Why the form is unique: if $p^k=q^\\ell$ with $p,q$ prime, unique factorization forces $p=q$ and $k=\\ell$. So we may speak of the prime and the exponent.",
        bn: "রূপটি একক কেন: $p^k=q^\\ell$ ও $p,q$ মৌলিক হলে মৌলিক উৎপাদকের এককতা $p=q$ ও $k=\\ell$ বাধ্য করে। তাই নির্দিষ্ট মৌলিক ও নির্দিষ্ট ঘাতের কথা বলা যায়।",
      },
    ],
    howTo: [
      { en: "Factor $n$ completely into primes.", bn: "$n$-কে সম্পূর্ণ মৌলিক উৎপাদকে ভাঙো।" },
      { en: "List the distinct primes that appear.", bn: "যে ভিন্ন মৌলিকগুলো আছে তাদের তালিকা করো।" },
      { en: "If exactly one distinct prime appears, $n$ is a prime power; its exponent is the power of that prime.", bn: "ঠিক একটি ভিন্ন মৌলিক থাকলে $n$ মৌলিক ঘাত; ঘাত হলো সেই মৌলিকের পাওয়ার।" },
      { en: "If none or more than one appears, $n$ is not a prime power.", bn: "একটিও না বা একাধিক থাকলে $n$ মৌলিক ঘাত নয়।" },
    ],
    worked: [
      {
        title: { en: "Is 216 a prime power?", bn: "২১৬ কি মৌলিক ঘাত?" },
        body: {
          en: "$216=6^3$ looks promising, but $6=2\\cdot3$. Fully factored, $216=2^3\\cdot3^3$, which contains two primes. So 216 is not a prime power. Always factor the base.",
          bn: "$216=6^3$ আশাজনক, কিন্তু $6=2\\cdot3$। সম্পূর্ণ ভাঙলে $216=2^3\\cdot3^3$, দুইটি মৌলিক। তাই ২১৬ মৌলিক ঘাত নয়। ভিত্তিকে সবসময় ভাঙো।",
        },
      },
      {
        title: { en: "Is 128 a prime power?", bn: "১২৮ কি মৌলিক ঘাত?" },
        body: {
          en: "$128=2^7$. Only the prime 2 appears, so yes: $p=2$, $k=7$.",
          bn: "$128=2^7$। কেবল 2 মৌলিক, তাই হ্যাঁ: $p=2$, $k=7$।",
        },
      },
      {
        title: { en: "List all prime powers from 1 to 30.", bn: "১ থেকে ৩০ পর্যন্ত সব মৌলিক ঘাত লেখো।" },
        body: {
          en: "$2,3,4,5,7,8,9,11,13,16,17,19,23,25,27,29$. The number 1 is excluded; numbers such as 6, 10, 12, 18 and 30 contain at least two primes.",
          bn: "$2,3,4,5,7,8,9,11,13,16,17,19,23,25,27,29$। ১ বাদ; 6, 10, 12, 18, 30-এর মতো সংখ্যায় অন্তত দুইটি মৌলিক আছে।",
        },
      },
      {
        title: { en: "Write 81 in the form $p^k$.", bn: "৮১-কে $p^k$ আকারে লেখো।" },
        body: {
          en: "$81=3^4$. We can also write $81=9^2$, but 9 is not prime, so the prime-power form is $3^4$.",
          bn: "$81=3^4$। $81=9^2$-ও লেখা যায়, কিন্তু 9 মৌলিক নয়, তাই মৌলিক ঘাতের রূপ $3^4$।",
        },
      },
    ],
    mistakes: [
      { en: "Calling any perfect power a prime power. $36=6^2$ is a perfect square but not a prime power.", bn: "যেকোনো পূর্ণঘাতকে মৌলিক ঘাত বলা। $36=6^2$ পূর্ণবর্গ, কিন্তু মৌলিক ঘাত নয়।" },
      { en: "Including 1. The number 1 has no prime factor.", bn: "১ অন্তর্ভুক্ত করা। ১-এর কোনো মৌলিক উৎপাদক নেই।" },
      { en: "Forgetting exponent 1. Every prime is a prime power.", bn: "ঘাত ১ ভুলে যাওয়া। প্রতিটি মৌলিকই মৌলিক ঘাত।" },
      { en: "Stopping at a composite base. $216=6^3$ hides $2^3\\cdot3^3$.", bn: "যৌগিক ভিত্তিতে থেমে যাওয়া। $216=6^3$ আসলে $2^3\\cdot3^3$।" },
    ],
    practice: [
      { q: { en: "Is 125 a prime power?", bn: "১২৫ কি মৌলিক ঘাত?" }, a: { en: "Yes: $125=5^3$.", bn: "হ্যাঁ: $125=5^3$।" } },
      { q: { en: "Is 100 a prime power?", bn: "১০০ কি মৌলিক ঘাত?" }, a: { en: "No: $100=2^2\\cdot5^2$ uses two primes.", bn: "না: $100=2^2\\cdot5^2$-এ দুইটি মৌলিক।" } },
      { q: { en: "Is 243 a prime power?", bn: "২৪৩ কি মৌলিক ঘাত?" }, a: { en: "Yes: $243=3^5$.", bn: "হ্যাঁ: $243=3^5$।" } },
      { q: { en: "Write 49 in the form $p^k$.", bn: "৪৯-কে $p^k$ আকারে লেখো।" }, a: { en: "$49=7^2$.", bn: "$49=7^2$।" } },
    ],
    usedIn: {
      problemId: "national-hs-7",
      label: { en: "National Round · Problem 7", bn: "জাতীয় রাউন্ড · সমস্যা ৭" },
    },
  },
};

export const getConcept = (slug: string): ConceptArticle | undefined => conceptArticles[slug];
