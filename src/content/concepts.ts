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
      en: "A positive integer that can be written as a power of one prime.",
      bn: "যে ধনাত্মক পূর্ণসংখ্যাকে একটি মাত্র মৌলিক সংখ্যার ঘাত হিসেবে লেখা যায়।",
    },
    formal: {
      en: "$n=p^k$ for a prime $p$ and an integer $k\\ge1$.",
      bn: "$n=p^k$; এখানে $p$ মৌলিক সংখ্যা (১ ও নিজে ছাড়া অন্য কোনো ধনাত্মক সংখ্যা দিয়ে ভাগ যায় না) এবং $k\\ge1$ পূর্ণসংখ্যা।",
    },
    intuition: [
      {
        en: "Write a number as a product of primes. Those primes are its prime factors. Most numbers have several: $12=2^2\\cdot3$. A prime power has only one prime factor, repeated.",
        bn: "কোনো সংখ্যাকে মৌলিক সংখ্যার গুণফল হিসেবে লেখো। ওই মৌলিক সংখ্যাগুলো তার মৌলিক উৎপাদক। বেশিরভাগ সংখ্যার একাধিক মৌলিক উৎপাদক থাকে: $12=2^2\\cdot3$। মৌলিক ঘাতের মৌলিক উৎপাদক একটিই, যা বারবার গুণ করা হয়।",
      },
      {
        en: "The exponent says how many times that prime is multiplied. $2^5=32$ means five 2s multiplied together; $7^1=7$ means one 7. So every prime is also a prime power.",
        bn: "ঘাত বলে দেয় ওই মৌলিকটি কতবার গুণ করা হয়েছে। $2^5=32$ মানে পাঁচটি 2 গুণ করা হয়েছে; $7^1=7$ মানে একটি 7। তাই প্রতিটি মৌলিক সংখ্যাও একটি মৌলিক ঘাত।",
      },
      {
        en: "The number 1 is excluded because it has no prime factor, so it cannot be written as $p^k$ with $k\\ge1$.",
        bn: "১ বাদ দেওয়া হয়েছে কারণ এর কোনো মৌলিক উৎপাদক নেই, তাই $k\\ge1$ নিয়ে ১-কে $p^k$ আকারে লেখা যায় না।",
      },
    ],
    examples: [
      { value: { en: "$7=7^1$", bn: "$7=7^1$" }, why: { en: "One prime, exponent 1.", bn: "একটি মৌলিক, ঘাত 1।" } },
      { value: { en: "$8=2^3$", bn: "$8=2^3$" }, why: { en: "Only the prime 2 appears.", bn: "কেবল 2 মৌলিকটি আছে।" } },
      { value: { en: "$9=3^2$", bn: "$9=3^2$" }, why: { en: "Only the prime 3 appears.", bn: "কেবল 3 মৌলিকটি আছে।" } },
      { value: { en: "$25=5^2$", bn: "$25=5^2$" }, why: { en: "Only the prime 5 appears.", bn: "কেবল 5 মৌলিকটি আছে।" } },
      { value: { en: "$81=3^4$", bn: "$81=3^4$" }, why: { en: "Four 3s multiplied together.", bn: "চারটি 3 গুণ করা হয়েছে।" } },
      { value: { en: "$343=7^3$", bn: "$343=7^3$" }, why: { en: "Three 7s multiplied together.", bn: "তিনটি 7 গুণ করা হয়েছে।" } },
    ],
    nonExamples: [
      { value: { en: "$1$", bn: "$1$" }, why: { en: "No prime factor, so not $p^k$ with $k\\ge1$.", bn: "কোনো মৌলিক উৎপাদক নেই; তাই $k\\ge1$ নিয়ে $p^k$ নয়।" } },
      { value: { en: "$6=2\\cdot3$", bn: "$6=2\\cdot3$" }, why: { en: "Two different primes.", bn: "দুইটি ভিন্ন মৌলিক আছে।" } },
      { value: { en: "$12=2^2\\cdot3$", bn: "$12=2^2\\cdot3$" }, why: { en: "Two different primes.", bn: "দুইটি ভিন্ন মৌলিক আছে।" } },
      { value: { en: "$36=6^2$", bn: "$36=6^2$" }, why: { en: "A perfect square, but $36=2^2\\cdot3^2$ uses two primes.", bn: "এটি পূর্ণবর্গ, কিন্তু $36=2^2\\cdot3^2$; দুইটি ভিন্ন মৌলিক আছে।" } },
      { value: { en: "$72=2^3\\cdot3^2$", bn: "$72=2^3\\cdot3^2$" }, why: { en: "Two different primes.", bn: "দুইটি ভিন্ন মৌলিক আছে।" } },
      { value: { en: "$0$", bn: "$0$" }, why: { en: "Not positive; $p^k>0$.", bn: "ধনাত্মক নয়; $p^k$ সর্বদা ধনাত্মক।" } },
    ],
    whyDefinition: [
      {
        en: "Why the base must be prime. If the base is composite, the number contains more than one prime. $36=6^2$ looks like a single power, but $36=2^2\\cdot3^2$ uses two primes, so it is not a prime power.",
        bn: "ভিত্তি মৌলিক হতে হবে কেন: ঘাতে যে সংখ্যাটিকে বারবার গুণ করা হয়, তাকে ভিত্তি বলে। ভিত্তি যৌগিক (১ ও নিজে ছাড়া অন্য সংখ্যা দিয়েও ভাগ যায়) হলে সংখ্যাটির ভিতরে একাধিক মৌলিক থাকে। $36=6^2$ দেখতে একটিমাত্র ঘাতের মতো, কিন্তু $36=2^2\\cdot3^2$; এখানে দুইটি মৌলিক আছে, তাই এটি মৌলিক ঘাত নয়।",
      },
      {
        en: "Why the exponent must be at least 1. If $k=0$ were allowed, every prime would give $p^0=1$, so 1 would be a prime power in many different ways. Requiring $k\\ge1$ excludes 1 and makes the prime and exponent unique.",
        bn: "ঘাত $k\\ge1$ হতে হবে কেন: $k=0$ অনুমোদন করলে প্রতিটি মৌলিক $p$-এর জন্য $p^0=1$ হয়; তখন ১-কে অনেকভাবে মৌলিক ঘাত বলা যেত। $k\\ge1$ শর্ত ১-কে বাদ দেয় এবং মৌলিক ও ঘাতকে একভাবে নির্ধারণ করে।",
      },
      {
        en: "Why the number must be positive. $p^k>0$ for every prime and every positive exponent, so every prime power is positive.",
        bn: "ধনাত্মক হতে হবে কেন: প্রতিটি মৌলিক ও ধনাত্মক ঘাতে $p^k>0$; তাই মৌলিক ঘাত সর্বদা ধনাত্মক।",
      },
      {
        en: "Why there is only one such form. If $p^k=q^\\ell$ with $p,q$ prime, both sides have the same prime factorization, so $p=q$ and $k=\\ell$.",
        bn: "রূপটি একটিই কেন: $p^k=q^\\ell$ এবং $p,q$ মৌলিক হলে দুই পক্ষের মৌলিক উৎপাদক একই হতে হয়; তাই $p=q$ এবং $k=\\ell$।",
      },
    ],
    howTo: [
      { en: "Factor $n$ completely into primes.", bn: "$n$-কে সম্পূর্ণভাবে মৌলিক সংখ্যার গুণফলে ভাঙো।" },
      { en: "List the different primes that appear.", bn: "কোন কোন ভিন্ন মৌলিক আছে, তালিকা করো।" },
      { en: "If exactly one prime appears, $n$ is a prime power; the exponent is the power of that prime.", bn: "ঠিক একটি ভিন্ন মৌলিক থাকলে $n$ মৌলিক ঘাত; সেই মৌলিকের ঘাতই উত্তর।" },
      { en: "If no prime or more than one prime appears, $n$ is not a prime power.", bn: "একটিও না বা একাধিক থাকলে $n$ মৌলিক ঘাত নয়।" },
    ],
    worked: [
      {
        title: { en: "Is 216 a prime power?", bn: "২১৬ কি মৌলিক ঘাত?" },
        body: {
          en: "At first $216=6^3$ looks like a power. But $6=2\\cdot3$, so $216=2^3\\cdot3^3$ contains two primes. Therefore 216 is not a prime power. Always factor the base.",
          bn: "প্রথমে $216=6^3$ দেখে মনে হতে পারে এটি একটি ঘাত। কিন্তু $6=2\\cdot3$; তাই $216=2^3\\cdot3^3$। এখানে দুইটি মৌলিক আছে, ফলে ২১৬ মৌলিক ঘাত নয়। ভিত্তিকে সবসময় ভাঙতে হবে।",
        },
      },
      {
        title: { en: "Is 128 a prime power?", bn: "১২৮ কি মৌলিক ঘাত?" },
        body: {
          en: "$128=2^7$; only the prime 2 appears. Yes: $p=2$, $k=7$.",
          bn: "$128=2^7$; কেবল 2 মৌলিক আছে। তাই হ্যাঁ, $p=2$, $k=7$।",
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
          en: "$81=3^4$. We can also write $81=9^2$, but 9 is not prime; the prime-power form is $3^4$.",
          bn: "$81=3^4$। $81=9^2$ও লেখা যায়, কিন্তু 9 মৌলিক নয়; তাই মৌলিক ঘাতের রূপ $3^4$।",
        },
      },
    ],
    mistakes: [
      { en: "Calling any power a prime power. $36=6^2$ is a perfect square, but it is not a prime power.", bn: "যেকোনো ঘাতকে মৌলিক ঘাত ভাবা। $36=6^2$ একটি পূর্ণবর্গ, কিন্তু মৌলিক ঘাত নয়।" },
      { en: "Counting 1 as a prime power. The number 1 has no prime factor.", bn: "১-কে মৌলিক ঘাত ভাবা। ১-এর কোনো মৌলিক উৎপাদক নেই।" },
      { en: "Forgetting exponent 1. Every prime is a prime power.", bn: "ঘাত ১ ভুলে যাওয়া। প্রতিটি মৌলিক সংখ্যাই একটি মৌলিক ঘাত।" },
      { en: "Not factoring the base completely. $216=6^3$, but $6=2\\cdot3$, so $216=2^3\\cdot3^3$.", bn: "ভিত্তিকে সম্পূর্ণ উৎপাদকে না ভাঙা। $216=6^3$, কিন্তু $6=2\\cdot3$, তাই $216=2^3\\cdot3^3$।" },
    ],
    practice: [
      { q: { en: "Is 125 a prime power?", bn: "১২৫ কি মৌলিক ঘাত?" }, a: { en: "Yes: $125=5^3$.", bn: "হ্যাঁ: $125=5^3$।" } },
      { q: { en: "Is 100 a prime power?", bn: "১০০ কি মৌলিক ঘাত?" }, a: { en: "No: $100=2^2\\cdot5^2$ uses two primes.", bn: "না: $100=2^2\\cdot5^2$; এখানে দুইটি মৌলিক আছে।" } },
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
