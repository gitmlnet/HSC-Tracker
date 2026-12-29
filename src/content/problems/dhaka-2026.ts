import type { Problem } from "../types";

export const dhaka2026: Problem[] = [
  {
    id: "dhaka-hs-1",
    year: 2026,
    roundId: "dhaka",
    problemNo: 1,
    category: "Higher Secondary",
    difficulty: 2,
    minutes: 8,
    topics: ["number-theory", "modular-arithmetic"],
    statement: {
      en: "Tiham listed all prime numbers $p$ such that both $p+2$ and $p+4$ are also prime numbers. Determine the sum of all possible values of $p$.",
      bn: "তিহাম এমন সব মৌলিক সংখ্যা $p$ তালিকাভুক্ত করল যার জন্য $(p+2)$ এবং $(p+4)$ উভয়ই মৌলিক সংখ্যা। $p$-এর সম্ভাব্য সব মানের যোগফল নির্ণয় কর।",
    },
    answer: {
      value: "3",
      note: {
        en: "Only $p=3$ works, giving $3,5,7$; the sum is $3$.",
        bn: "কেবল $p=3$ কাজ করে, ফলে $3,5,7$; যোগফল $3$।",
      },
    },
    concept: {
      title: { en: "The mod-3 sieve on prime clusters", bn: "মৌলিক গুচ্ছে mod-3 চালুনি" },
      intro: {
        en: "Whenever a problem asks for primes in an arithmetic pattern, look at residues modulo a small prime. Modulo 3 is the workhorse: among three numbers spaced by 2, exactly one is divisible by 3, and the only prime divisible by 3 is 3 itself.",
        bn: "যখনই কোনো সমস্যায় পাটিগণিতের ছাঁচে মৌলিক সংখ্যা চাইতে হয়, ছোট মৌলিক সংখ্যার মডিউলোয় ভাগশেষ দেখো। mod 3 হলো মূল হাতিয়ার: 2 ব্যবধানে সাজানো তিনটি সংখ্যার মধ্যে ঠিক একটি 3 দ্বারা বিভাজ্য, আর 3 দ্বারা বিভাজ্য একমাত্র মৌলিক সংখ্যা হলো 3 নিজে।",
      },
      points: [
        { en: "Residues of $p,\\ p+2,\\ p+4$ modulo 3 are $p,\\ p+2,\\ p+1$ — all three residues, so one of them is divisible by 3.", bn: "$p,\\ p+2,\\ p+4$-এর mod 3 ভাগশেষ $p,\\ p+2,\\ p+1$ — তিনটি ভাগশেষই থাকে, তাই এদের একটি 3 দ্বারা বিভাজ্য।" },
        { en: "A prime divisible by 3 must equal 3.", bn: "3 দ্বারা বিভাজ্য কোনো মৌলিক সংখ্যা অবশ্যই 3-এর সমান।" },
        { en: "So the three numbers can all be prime only in the exceptional case where the multiple of 3 is exactly 3.", bn: "তাই তিনটি সংখ্যাই মৌলিক হতে পারে কেবল সেই ব্যতিক্রমী ক্ষেত্রে যেখানে 3-এর গুণিতকটি ঠিক 3।" },
      ],
      example: {
        en: "Try $p=5$: the cluster is $5,7,9$, and $9=3^2$ is composite — it fails because $p+4=9$ is the multiple of 3.",
        bn: "$p=5$ নাও: গুচ্ছ $5,7,9$, এবং $9=3^2$ যৌগিক — এটি ব্যর্থ, কারণ $p+4=9$ হলো 3-এর গুণিতক।",
      },
    },
    hints: [
      { en: "Look at $p$, $p+2$, $p+4$ modulo 3.", bn: "$p$, $p+2$, $p+4$-কে mod 3-এ দেখো।" },
      { en: "Their residues are $p$, $p+1$, $p+2$ — one of the three is divisible by 3.", bn: "এদের ভাগশেষ $p$, $p+1$, $p+2$ — তিনটির একটি 3 দ্বারা বিভাজ্য।" },
      { en: "The only prime divisible by 3 is 3, so that member must equal 3.", bn: "3 দ্বারা বিভাজ্য একমাত্র মৌলিক 3, তাই সেই সদস্যটি 3 হতে হবে।" },
      { en: "Check the cases $p=3$, $p+2=3$, $p+4=3$ and dismiss the impossible ones.", bn: "$p=3$, $p+2=3$, $p+4=3$ ক্ষেত্রগুলো দেখো এবং অসম্ভবগুলো বাদ দাও।" },
    ],
    solution: {
      steps: [
        { title: { en: "Sieve modulo 3", bn: "mod 3 চালুনি" }, body: { en: "The residues of $p,\\ p+2,\\ p+4$ mod 3 are $p,\\ p+2,\\ p+1$, which are all three residues $0,1,2$. Hence one of the three numbers is divisible by 3.", bn: "$p,\\ p+2,\\ p+4$-এর mod 3 ভাগশেষ $p,\\ p+2,\\ p+1$, যা তিনটি ভাগশেষ $0,1,2$-ই। তাই তিনটির একটি 3 দ্বারা বিভাজ্য।" } },
        { title: { en: "Force it to be 3", bn: "এটিকে 3 বানাও" }, body: { en: "That divisible-by-3 number is prime, so it equals 3. Thus one of $p, p+2, p+4$ equals 3.", bn: "3 দ্বারা বিভাজ্য ওই সংখ্যাটি মৌলিক, তাই তা 3-এর সমান। ফলে $p, p+2, p+4$-এর একটি 3।" } },
        { title: { en: "Test the cases", bn: "ক্ষেত্র পরীক্ষা" }, body: { en: "$p=3$: $3,5,7$ are all prime ✓. $p+2=3\\Rightarrow p=1$ (not prime) ✗. $p+4=3\\Rightarrow p=-1$ ✗.", bn: "$p=3$: $3,5,7$ সবই মৌলিক ✓। $p+2=3\\Rightarrow p=1$ (মৌলিক নয়) ✗। $p+4=3\\Rightarrow p=-1$ ✗।" } },
        { title: { en: "Sum the answers", bn: "উত্তরগুলোর যোগফল" }, body: { en: "The only value is $p=3$, so the sum is $3$.", bn: "একমাত্র মান $p=3$, তাই যোগফল $3$।" } },
      ],
      finalAnswer: { en: "$3$", bn: "$3$" },
    },
    pitfalls: [
      { en: "Testing a few small primes and assuming there are more solutions.", bn: "কয়েকটি ছোট মৌলিক পরীক্ষা করে ধরে নেওয়া আরও সমাধান আছে।" },
      { en: "Ignoring $p=2$ — here $p+2=4$ is composite, so it correctly fails.", bn: "$p=2$ উপেক্ষা করা — এখানে $p+2=4$ যৌগিক, তাই এটি সঠিকভাবেই ব্যর্থ।" },
    ],
    transfer: {
      problem: { en: "Find the sum of all primes $p$ such that $p^2+2$ is also prime.", bn: "এমন সব মৌলিক $p$-এর যোগফল নির্ণয় কর যার জন্য $p^2+2$ ও মৌলিক।" },
      answer: { en: "$3$ (only $p=3$, since $3^2+2=11$; for $p\\ne3$, $p^2+2\\equiv 0\\pmod 3$)", bn: "$3$ (কেবল $p=3$, কারণ $3^2+2=11$; $p\\ne3$ হলে $p^2+2\\equiv 0\\pmod 3$)" },
    },
    verified: true,
  },
  {
    id: "dhaka-hs-5",
    year: 2026,
    roundId: "dhaka",
    problemNo: 5,
    category: "Higher Secondary",
    difficulty: 3,
    minutes: 12,
    topics: ["number-theory", "divisors"],
    statement: {
      en: "Samin defines $g(k)=\\gcd(k,2026)$. Find the value of $S=\\sum_{k=1}^{2026} g(k)$.",
      bn: "সামিন $g(k)=\\gcd(k,2026)$ সংজ্ঞায়িত করল। $S=\\sum_{k=1}^{2026} g(k)$-এর মান নির্ণয় কর।",
    },
    answer: {
      value: "6075",
      note: {
        en: "Since $2026=2\\cdot1013$ (1013 prime), $S=\\sum_{d\\mid2026} d\\,\\varphi(2026/d)=1012+2024+1013+2026=6075$.",
        bn: "যেহেতু $2026=2\\cdot1013$ (1013 মৌলিক), $S=\\sum_{d\\mid2026} d\\,\\varphi(2026/d)=1012+2024+1013+2026=6075$।",
      },
    },
    concept: {
      title: { en: "Summing gcd over a full range", bn: "সম্পূর্ণ পরিসরে gcd-এর যোগফল" },
      intro: {
        en: "Sums of $\\gcd(k,n)$ surrender to a single idea: group the terms by the value of the gcd. For each divisor $d$ of $n$, the number of $k$ with $\\gcd(k,n)=d$ is exactly $\\varphi(n/d)$.",
        bn: "$\\gcd(k,n)$-এর যোগফল একটি ধারণাতেই সহজ হয়: পদগুলোকে gcd-এর মান অনুযায়ী দলবদ্ধ করো। $n$-এর প্রতিটি উৎপাদক $d$-এর জন্য $\\gcd(k,n)=d$ হয় এমন $k$-এর সংখ্যা ঠিক $\\varphi(n/d)$।",
      },
      points: [
        { en: "Count first: for a fixed divisor $d$ of $n$, the $k$ with $\\gcd(k,n)=d$ are $k=d\\,m$ with $\\gcd(m,n/d)=1$, so there are $\\varphi(n/d)$ of them.", bn: "প্রথমে গোনো: $n$-এর নির্দিষ্ট উৎপাদক $d$-এর জন্য $\\gcd(k,n)=d$ হয় যখন $k=d\\,m$ ও $\\gcd(m,n/d)=1$, তাই এমন $k$ আছে $\\varphi(n/d)$টি।" },
        { en: "Therefore $\\sum_{k=1}^{n}\\gcd(k,n)=\\sum_{d\\mid n} d\\,\\varphi(n/d)$.", bn: "সুতরাং $\\sum_{k=1}^{n}\\gcd(k,n)=\\sum_{d\\mid n} d\\,\\varphi(n/d)$।" },
        { en: "Factor $n$ and evaluate $\\varphi$ on its divisors — Euler's function on a prime power $p^a$ is $p^a-p^{a-1}$.", bn: "$n$-কে উৎপাদকে ভাঙো এবং উৎপাদকে $\\varphi$ হিসাব করো — মৌলিক ঘাত $p^a$-এ অয়লারের ফাংশন $p^a-p^{a-1}$।" },
      ],
      example: {
        en: "For $n=6$: $\\sum_{k=1}^{6}\\gcd(k,6)=1+2+3+2+1+6=15$, matching $\\sum_{d\\mid6} d\\,\\varphi(6/d)=2+4+3+6$.",
        bn: "$n=6$-এর জন্য: $\\sum_{k=1}^{6}\\gcd(k,6)=1+2+3+2+1+6=15$, যা $\\sum_{d\\mid6} d\\,\\varphi(6/d)=2+4+3+6$-এর সমান।",
      },
    },
    hints: [
      { en: "Group the terms by the value $d=\\gcd(k,n)$.", bn: "পদগুলোকে $d=\\gcd(k,n)$ মান অনুযায়ী দলবদ্ধ করো।" },
      { en: "How many $k\\in[1,n]$ satisfy $\\gcd(k,n)=d$? It is $\\varphi(n/d)$.", bn: "$\\gcd(k,n)=d$ satisfy করে এমন কতটি $k\\in[1,n]$ আছে? তা $\\varphi(n/d)$।" },
      { en: "So $S=\\sum_{d\\mid n} d\\,\\varphi(n/d)$ — now you only need the divisors of $2026$.", bn: "তাই $S=\\sum_{d\\mid n} d\\,\\varphi(n/d)$ — এখন কেবল $2026$-এর উৎপাদক দরকার।" },
      { en: "Factor $2026=2\\cdot1013$ with 1013 prime, then use $\\varphi(1013)=1012$, $\\varphi(2026)=1012$.", bn: "$2026=2\\cdot1013$ যেখানে 1013 মৌলিক, তারপর $\\varphi(1013)=1012$, $\\varphi(2026)=1012$ ব্যবহার করো।" },
    ],
    solution: {
      steps: [
        { title: { en: "Regroup by gcd", bn: "gcd অনুযায়ী পুনর্গঠন" }, body: { en: "$\\sum_{k=1}^{n}\\gcd(k,n)=\\sum_{d\\mid n} d\\cdot\\#\\{k:\\gcd(k,n)=d\\}=\\sum_{d\\mid n} d\\,\\varphi(n/d)$.", bn: "$\\sum_{k=1}^{n}\\gcd(k,n)=\\sum_{d\\mid n} d\\cdot\\#\\{k:\\gcd(k,n)=d\\}=\\sum_{d\\mid n} d\\,\\varphi(n/d)$।" } },
        { title: { en: "Factor 2026", bn: "2026 উৎপাদকে ভাঙো" }, body: { en: "$2026=2\\cdot1013$ and 1013 is prime, so the divisors are $1,2,1013,2026$.", bn: "$2026=2\\cdot1013$ এবং 1013 মৌলিক, তাই উৎপাদক $1,2,1013,2026$।" } },
        { title: { en: "Evaluate the four terms", bn: "চারটি পদ হিসাব করো" }, body: { en: "$1\\cdot\\varphi(2026)=1012$, $2\\cdot\\varphi(1013)=2\\cdot1012=2024$, $1013\\cdot\\varphi(2)=1013$, $2026\\cdot\\varphi(1)=2026$.", bn: "$1\\cdot\\varphi(2026)=1012$, $2\\cdot\\varphi(1013)=2\\cdot1012=2024$, $1013\\cdot\\varphi(2)=1013$, $2026\\cdot\\varphi(1)=2026$।" } },
        { title: { en: "Add", bn: "যোগ করো" }, body: { en: "$S=1012+2024+1013+2026=6075$.", bn: "$S=1012+2024+1013+2026=6075$।" } },
      ],
      finalAnswer: { en: "$S=6075$", bn: "$S=6075$" },
    },
    pitfalls: [
      { en: "Dropping the divisor $2026$ (the term $2026\\cdot\\varphi(1)$) or the divisor $1$.", bn: "উৎপাদক $2026$ (অর্থাৎ $2026\\cdot\\varphi(1)$ পদ) বা উৎপাদক $1$ বাদ দেওয়া।" },
      { en: "Miscalculating $\\varphi$; for a prime $q$, $\\varphi(q)=q-1$, so $\\varphi(1013)=1012$.", bn: "$\\varphi$ ভুল হিসাব; মৌলিক $q$-এর জন্য $\\varphi(q)=q-1$, তাই $\\varphi(1013)=1012$।" },
    ],
    transfer: {
      problem: { en: "Find $\\sum_{k=1}^{12}\\gcd(k,12)$.", bn: "$\\sum_{k=1}^{12}\\gcd(k,12)$ নির্ণয় কর।" },
      answer: { en: "$40$", bn: "$40$" },
    },
    verified: true,
  },
];
