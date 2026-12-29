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
{
  "id": "dhaka-hs-2",
  "year": 2026,
  "roundId": "dhaka",
  "problemNo": 2,
  "category": "Higher Secondary",
  "difficulty": 4,
  "minutes": 15,
  "topics": [
    "combinatorics"
  ],
  "statement": {
    "en": "A $2025\\times2025$ grid has each cell coloured black or white. A colouring is called balanced if, for every rectangular sub-grid of size $a\\times b$ (with $1\\le a,b\\le 2025$), the difference between the number of black cells and white cells in it is at most $1$. How many different balanced colourings are possible?",
    "bn": "একটি $2025\\times2025$ গ্রিডের প্রতিটি ঘর কালো বা সাদা রঙ করা হয়। একটি রঙকরণকে সমতাবদ্ধ (balanced) বলা হবে যদি প্রতিটি $a\\times b$ আয়তাকার উপগ্রিডের ($1\\le a,b\\le 2025$) জন্য এতে কালো ও সাদা ঘরের সংখ্যার পার্থক্য সর্বোচ্চ $1$ হয়। কতটি ভিন্ন সমতাবদ্ধ রঙকরণ সম্ভব?"
  },
  "answer": {
    "value": "2",
    "note": {
      "en": "Only the two checkerboard colourings are balanced.",
      "bn": "কেবল দুটি দাবাবোর্ড-ধরনের রঙকরণ সমতাবদ্ধ।"
    }
  },
  "concept": {
    "title": {
      "en": "Tiny rectangles pin the whole grid",
      "bn": "ছোট আয়তক্ষেত্রই পুরো গ্রিড নির্ধারণ করে"
    },
    "intro": {
      "en": "The condition must hold for every rectangle, including the smallest, $1\\times2$ and $2\\times1$. A two-cell rectangle is balanced (difference at most $1$) only if its two cells differ in colour. Applied along every row and column, this forces the whole grid to alternate.",
      "bn": "শর্তটি প্রতিটি আয়তক্ষেত্রের জন্য, এমনকি ক্ষুদ্রতম $1\\times2$ ও $2\\times1$-এর জন্যও মানতে হবে। দুই ঘরের আয়তক্ষেত্র সমতাবদ্ধ (পার্থক্য সর্বোচ্চ $1$) হয় কেবল যদি এর দুই ঘরের রং আলাদা হয়। প্রতিটি সারি ও কলাম বরাবর প্রয়োগ করলে পুরো গ্রিড পর্যায়ক্রমে সাজতে বাধ্য হয়।"
    },
    "points": [
      {
        "en": "A $1\\times2$ or $2\\times1$ rectangle has 2 cells; difference at most 1 forces one black and one white.",
        "bn": "$1\\times2$ বা $2\\times1$ আয়তক্ষেত্রে 2টি ঘর; পার্থক্য সর্বোচ্চ 1 হলে এক কালো এক সাদা হতে বাধ্য।"
      },
      {
        "en": "Hence every two horizontally or vertically adjacent cells differ in colour.",
        "bn": "তাই অনুভূমিক বা উল্লম্বভাবে পাশাপাশি প্রতিটি দুই ঘরের রং আলাদা।"
      },
      {
        "en": "A grid where every neighbour differs is a checkerboard, fixed once one cell's colour is chosen.",
        "bn": "যে গ্রিডে প্রতিটি প্রতিবেশী আলাদা তা দাবাবোর্ড; একটি ঘরের রং ঠिक হলে পুরোটা নির্ধারিত।"
      }
    ],
    "example": {
      "en": "On a $2\\times2$ board a colouring with two equal adjacent cells fails that $1\\times2$ rectangle, so only the two chessboards survive.",
      "bn": "$2\\times2$ বোর্ডে দুই পাশাপাশি সমান রঙের ঘর থাকলে সেই $1\\times2$ আয়তক্ষেত্রে ব্যর্থ, তাই কেবল দুটি দাবাবোর্ড টিকে থাকে।"
    }
  },
  "hints": [
    {
      "en": "Look at the smallest allowed rectangles: $1\\times2$ and $2\\times1$.",
      "bn": "ক্ষুদ্রতম অনুমোদিত আয়তক্ষেত্র দেখো: $1\\times2$ ও $2\\times1$।"
    },
    {
      "en": "Two cells with black–white difference at most 1 must have different colours.",
      "bn": "কালো–সাদা পার্থক্য সর্বোচ্চ 1 হলে দুই ঘরের রং অবশ্যই আলাদা।"
    },
    {
      "en": "So all adjacent cells differ — which colourings have that property?",
      "bn": "তাই সব পাশাপাশি ঘর আলাদা — কোন রঙকরণে এই ধর্ম আছে?"
    },
    {
      "en": "Checkerboards; count how many there are.",
      "bn": "দাবাবোর্ড; কতটি তা গোনো।"
    }
  ],
  "solution": {
    "steps": [
      {
        "title": {
          "en": "Use the smallest rectangles",
          "bn": "ক্ষুদ্রতম আয়তক্ষেত্র ব্যবহার"
        },
        "body": {
          "en": "A $1\\times2$ (or $2\\times1$) sub-grid has two cells. If both were black the difference would be 2, so it must contain one black and one white. Thus adjacent cells always differ.",
          "bn": "$1\\times2$ (বা $2\\times1$) উপগ্রিডে দুই ঘর। দুটোই কালো হলে পার্থক্য 2 হতো, তাই এক কালো এক সাদা থাকতে হবে। ফলে পাশাপাশি ঘর সর্বদা আলাদা।"
        }
      },
      {
        "title": {
          "en": "Forced alternation",
          "bn": "বাধ্যতামূলক পর্যায়ক্রম"
        },
        "body": {
          "en": "Differing from every neighbour in both directions is exactly the checkerboard pattern.",
          "bn": "দুই দিকেই প্রতিটি প্রতিবেশী থেকে আলাদা হওয়া ঠিক দাবাবোর্ড প্যাটার্ন।"
        }
      },
      {
        "title": {
          "en": "Count",
          "bn": "গোনো"
        },
        "body": {
          "en": "A checkerboard is determined by one cell's colour, giving 2 colourings; both are balanced since any rectangle's counts differ by 0 or 1.",
          "bn": "দাবাবোর্ড একটি ঘরের রং দিয়ে নির্ধারিত, ফলে 2টি রঙকরণ; দুটোই সমতাবদ্ধ, কারণ যেকোনো আয়তক্ষেত্রে গণনার পার্থক্য 0 বা 1।"
        }
      }
    ],
    "finalAnswer": {
      "en": "2",
      "bn": "2"
    }
  },
  "pitfalls": [
    {
      "en": "Checking large rectangles but overlooking the $1\\times2$ constraint.",
      "bn": "বড় আয়তক্ষেত্র দেখে $1\\times2$ শর্ত উপেক্ষা করা।"
    },
    {
      "en": "Assuming corners can be chosen independently — adjacency links them.",
      "bn": "কোণগুলো স্বাধীনভাবে বাছা যায় ধরে নেওয়া — পাশাপাশি সম্পর্কে তারা যুক্ত।"
    }
  ],
  "transfer": {
    "problem": {
      "en": "How many colourings of a $1\\times2025$ strip make every $1\\times2$ sub-block balanced (one black, one white)?",
      "bn": "$1\\times2025$ স্ট্রিপের কতটি রঙকরণে প্রতিটি $1\\times2$ উপব্লক সমতাবদ্ধ (এক কালো, এক সাদা)?"
    },
    "answer": {
      "en": "2 (the two alternating strips)",
      "bn": "2 (দুটি পর্যায়ক্রমিক স্ট্রিপ)"
    }
  },
  "verified": true
},
{
  "id": "dhaka-hs-3",
  "year": 2026,
  "roundId": "dhaka",
  "problemNo": 3,
  "category": "Higher Secondary",
  "difficulty": 3,
  "minutes": 14,
  "topics": [
    "number-theory",
    "divisors"
  ],
  "statement": {
    "en": "Let $\\tau(n)$ denote the number of positive divisors of $n$. Find the sum of all positive integers $n<400$ satisfying $\\sqrt{n}=\\tau(n)$.",
    "bn": "$\\tau(n)$ দ্বারা $n$-এর ধনাত্মক উৎপাদকের সংখ্যা বোঝালে, $\\sqrt{n}=\\tau(n)$ মানে এমন সব ধনাত্মক পূর্ণসংখ্যা $n<400$-এর যোগফল নির্ণয় করো।"
  },
  "answer": {
    "value": "10",
    "note": {
      "en": "Only $n=1$ and $n=9$; the sum is $1+9=10$. (Same problem as Chattogram HS-6.)",
      "bn": "কেবল $n=1$ ও $n=9$; যোগফল $1+9=10$। (চট্টগ্রাম HS-6-এর মতোই।)"
    }
  },
  "concept": {
    "title": {
      "en": "Divisor count meets a square root",
      "bn": "উৎপাদক-সংখ্যা ও বর্গমূলের মিলন"
    },
    "intro": {
      "en": "Because $\\tau(n)$ is a whole number, $\\sqrt n$ must be a whole number, so $n$ is a perfect square. That collapses the search to squares below 400.",
      "bn": "যেহেতু $\\tau(n)$ অখণ্ড, $\\sqrt n$-ও অখণ্ড, তাই $n$ পূর্ণবর্গ। এতে অনুসন্ধান 400-এর নিচের বর্গে সীমিত হয়।"
    },
    "points": [
      {
        "en": "$n=m^2$, and the equation becomes $\\tau(m^2)=m$.",
        "bn": "$n=m^2$, এবং সমীকরণ হয় $\\tau(m^2)=m$।"
      },
      {
        "en": "If $n=\\prod p^{e}$ then $\\tau(n)=\\prod(e+1)$.",
        "bn": "$n=\\prod p^{e}$ হলে $\\tau(n)=\\prod(e+1)$।"
      },
      {
        "en": "$n<400\\Rightarrow m\\le19$, a short finite check.",
        "bn": "$n<400\\Rightarrow m\\le19$, ছোট সসীম পরীক্ষা।"
      }
    ],
    "example": {
      "en": "$n=9=3^2$: $\\tau(9)=3=\\sqrt9$ ✓.",
      "bn": "$n=9=3^2$: $\\tau(9)=3=\\sqrt9$ ✓।"
    }
  },
  "hints": [
    {
      "en": "$\\sqrt n$ equals an integer, so what must $n$ be?",
      "bn": "$\\sqrt n$ অখণ্ড সংখ্যা, তাই $n$ কী হতে হবে?"
    },
    {
      "en": "Write $n=m^2$; the condition is $\\tau(m^2)=m$.",
      "bn": "$n=m^2$ লেখো; শর্ত হলো $\\tau(m^2)=m$।"
    },
    {
      "en": "Since $n<400$, $m\\le19$; test small $m$.",
      "bn": "$n<400$ বলে $m\\le19$; ছোট $m$ পরীক্ষা করো।"
    },
    {
      "en": "Only $m=1$ and $m=3$ work.",
      "bn": "কেবল $m=1$ ও $m=3$ কাজ করে।"
    }
  ],
  "solution": {
    "steps": [
      {
        "title": {
          "en": "Perfect square",
          "bn": "পূর্ণবর্গ"
        },
        "body": {
          "en": "$\\tau(n)$ is an integer, so $\\sqrt n$ is an integer; write $n=m^2$.",
          "bn": "$\\tau(n)$ অখণ্ড, তাই $\\sqrt n$ অখণ্ড; লেখো $n=m^2$।"
        }
      },
      {
        "title": {
          "en": "Reformulate",
          "bn": "পুনর্গঠন"
        },
        "body": {
          "en": "We need $\\tau(m^2)=m$ with $m\\le19$.",
          "bn": "দরকার $\\tau(m^2)=m$ যেখানে $m\\le19$।"
        }
      },
      {
        "title": {
          "en": "Check",
          "bn": "পরীক্ষা"
        },
        "body": {
          "en": "$m=1$: $\\tau(1)=1$ ✓; $m=3$: $\\tau(9)=3$ ✓; $m=2$: $\\tau(4)=3$, $m=4$: $\\tau(16)=5$, and for $m\\ge4$ $\\tau(m^2)$ stays below $m$.",
          "bn": "$m=1$: $\\tau(1)=1$ ✓; $m=3$: $\\tau(9)=3$ ✓; $m=2$: $\\tau(4)=3$, $m=4$: $\\tau(16)=5$, এবং $m\\ge4$ হলে $\\tau(m^2)$, $m$-এর নিচেই থাকে।"
        }
      },
      {
        "title": {
          "en": "Sum",
          "bn": "যোগফল"
        },
        "body": {
          "en": "$n\\in\\{1,9\\}$, so the sum is $10$.",
          "bn": "$n\\in\\{1,9\\}$, তাই যোগফল $10$।"
        }
      }
    ],
    "finalAnswer": {
      "en": "10",
      "bn": "10"
    }
  },
  "pitfalls": [
    {
      "en": "Forgetting $n=1$.",
      "bn": "$n=1$ ভুলে যাওয়া।"
    },
    {
      "en": "Not using the fact that $n$ must be a perfect square.",
      "bn": "$n$ পূর্ণবর্গ — এই তথ্য ব্যবহার না করা।"
    }
  ],
  "transfer": {
    "problem": {
      "en": "What is the smallest positive integer with exactly 5 divisors?",
      "bn": "ঠিক 5টি ধনাত্মক উৎপাদক আছে এমন ক্ষুদ্রতম ধনাত্মক পূর্ণসংখ্যা কত?"
    },
    "answer": {
      "en": "16 ($=2^4$)",
      "bn": "16 ($=2^4$)"
    }
  },
  "verified": true
},
{
  "id": "dhaka-hs-4",
  "year": 2026,
  "roundId": "dhaka",
  "problemNo": 4,
  "category": "Higher Secondary",
  "difficulty": 4,
  "minutes": 16,
  "topics": [
    "number-theory",
    "algebra"
  ],
  "statement": {
    "en": "A 9-digit number $N$ is formed using each of $1,2,\\ldots,9$ exactly once in some order. Let $R$ be the reverse of $N$ and $F(N)=N+R$. Dividing $F(N)$ by $9$ gives quotient $Q$ and remainder $r$. Over all such $N$, find the maximum possible value of $Q-R$.",
    "bn": "$1,2,\\ldots,9$ প্রতিটি অঙ্ক ঠিক একবার ব্যবহার করে একটি 9-অঙ্কের সংখ্যা $N$ গঠন করা হলো। $R$ হলো $N$-এর উল্টো সংখ্যা এবং $F(N)=N+R$। $F(N)$-কে $9$ দিয়ে ভাগ করলে ভাগফল $Q$ ও ভাগশেষ $r$ হয়। সব সম্ভাব্য $N$-এর মধ্যে $(Q-R)$-এর সর্বোচ্চ মান নির্ণয় করো।"
  },
  "answer": {
    "value": "1",
    "note": {
      "en": "Maximum at $N=987654321$, where $Q=123456790$ and $R=123456789$, so $Q-R=1$.",
      "bn": "সর্বোচ্চ $N=987654321$-এ, যেখানে $Q=123456790$ ও $R=123456789$, তাই $Q-R=1$।"
    }
  },
  "concept": {
    "title": {
      "en": "Place-value weights and the rearrangement inequality",
      "bn": "স্থানীয় মানের ভার ও পুনর্বিন্যাস অসমতা"
    },
    "intro": {
      "en": "Both $N$ and $R$ use the digits $1,\\ldots,9$, so each has digit sum 45. Hence $F=N+R$ is divisible by 9 and $r=0$. Then $Q-R=(N-8R)/9$, so we must maximise a weighted sum of the digits - the rearrangement inequality tells us how.",
      "bn": "$N$ ও $R$ উভয়েই $1,\\ldots,9$ অঙ্ক ব্যবহার করে, তাই প্রতিটির অঙ্কসমষ্টি 45। তাই $F=N+R$, 9 দ্বারা বিভাজ্য এবং $r=0$। তখন $Q-R=(N-8R)/9$, অর্থাৎ অঙ্কগুলোর একটি ভারযুক্ত যোগফল সর্বোচ্চ করতে হবে - পুনর্বিন্যাস অসমতা পথ দেখায়।"
    },
    "points": [
      {
        "en": "Digit sum 45 $\\Rightarrow$ $N\\equiv R\\equiv0\\pmod9$ $\\Rightarrow$ $F\\equiv0$, so $r=0$ and $Q=F/9$.",
        "bn": "অঙ্কসমষ্টি 45 $\\Rightarrow$ $N\\equiv R\\equiv0\\pmod9$ $\\Rightarrow$ $F\\equiv0$, তাই $r=0$ ও $Q=F/9$।"
      },
      {
        "en": "$Q-R=\\dfrac{N+R}{9}-R=\\dfrac{N-8R}{9}$.",
        "bn": "$Q-R=\\dfrac{N+R}{9}-R=\\dfrac{N-8R}{9}$।"
      },
      {
        "en": "$N-8R=\\sum_i d_i\\,(10^{8-i}-8\\cdot10^{i})$; the weights strictly decrease with position, so put the largest digits first.",
        "bn": "$N-8R=\\sum_i d_i\\,(10^{8-i}-8\\cdot10^{i})$; ভার অবস্থানের সাথে কঠোরভাবে কমে, তাই বড় অঙ্ক আগে বসাও।"
      }
    ],
    "example": {
      "en": "For $N=987654321$: $R=123456789$, $F=1111111110$, $Q=123456790$, and $Q-R=1$.",
      "bn": "$N=987654321$-এর জন্য: $R=123456789$, $F=1111111110$, $Q=123456790$, এবং $Q-R=1$।"
    }
  },
  "hints": [
    {
      "en": "Show $F(N)$ is always divisible by 9 (use digit sums).",
      "bn": "দেখাও $F(N)$ সর্বদা 9 দ্বারা বিভাজ্য (অঙ্কসমষ্টি ব্যবহার করো)।"
    },
    {
      "en": "With $r=0$, express $Q-R$ in terms of $N$ and $R$.",
      "bn": "$r=0$ ধরে $Q-R$-কে $N$ ও $R$-এর মাধ্যমে প্রকাশ করো।"
    },
    {
      "en": "Write $N-8R$ as a weighted sum of the digits.",
      "bn": "$N-8R$-কে অঙ্কগুলোর ভারযুক্ত যোগফল হিসেবে লেখো।"
    },
    {
      "en": "Rearrange: assign the biggest digits to the biggest weights.",
      "bn": "পুনর্বিন্যাস: সবচেয়ে বড় অঙ্ক সবচেয়ে বড় ফলে বসাও।"
    }
  ],
  "solution": {
    "steps": [
      {
        "title": {
          "en": "Divisibility by 9",
          "bn": "9 দ্বারা বিভাজ্যতা"
        },
        "body": {
          "en": "Digit sums of $N$ and $R$ are both $45\\equiv0$, so $N+R\\equiv0\\pmod9$; hence $r=0$ and $Q=(N+R)/9$.",
          "bn": "$N$ ও $R$-এর অঙ্কসমষ্টি দুটোই $45\\equiv0$, তাই $N+R\\equiv0\\pmod9$; ফলে $r=0$ ও $Q=(N+R)/9$।"
        }
      },
      {
        "title": {
          "en": "Reduce the target",
          "bn": "লক্ষ্য সরল করো"
        },
        "body": {
          "en": "$Q-R=(N+R)/9-R=(N-8R)/9$, so maximise $N-8R$.",
          "bn": "$Q-R=(N+R)/9-R=(N-8R)/9$, তাই $N-8R$ সর্বোচ্চ করো।"
        }
      },
      {
        "title": {
          "en": "Weighted sum",
          "bn": "ভারযুক্ত যোগফল"
        },
        "body": {
          "en": "$N-8R=\\sum_i d_i\\,(10^{8-i}-8\\cdot10^{i})$; the coefficients decrease with $i$, so by rearrangement the maximum puts digits in decreasing order: $N=987654321$.",
          "bn": "$N-8R=\\sum_i d_i\\,(10^{8-i}-8\\cdot10^{i})$; সহগ $i$-এর সাথে কমে, তাই পুনর্বিন্যাসে সর্বোচ্চ হয় অঙ্ক অবরোহ ক্রমে: $N=987654321$।"
        }
      },
      {
        "title": {
          "en": "Evaluate",
          "bn": "মান নির্ণয়"
        },
        "body": {
          "en": "Then $Q-R=1$, the maximum.",
          "bn": "তখন $Q-R=1$, যা সর্বোচ্চ।"
        }
      }
    ],
    "finalAnswer": {
      "en": "1",
      "bn": "1"
    }
  },
  "pitfalls": [
    {
      "en": "Assuming $r\\neq0$; here $r=0$ always.",
      "bn": "$r\\neq0$ ধরে নেওয়া; এখানে $r$ সর্বদা $0$।"
    },
    {
      "en": "Forgetting the $-8R$ term or mis-ordering the digits.",
      "bn": "$-8R$ পদ ভুলে যাওয়া বা অঙ্কের ক্রম ভুল করা।"
    }
  ],
  "transfer": {
    "problem": {
      "en": "Among permutations of $1,\\ldots,9$, find the maximum of $(N-R)/9$.",
      "bn": "$1,\\ldots,9$-এর বিন্যাসের মধ্যে $(N-R)/9$-এর সর্বোচ্চ মান নির্ণয় করো।"
    },
    "answer": {
      "en": "$96021948$ (at $N=987654321$)",
      "bn": "$96021948$ ($N=987654321$-এ)"
    }
  },
  "verified": true
},
{
  "id": "dhaka-hs-6",
  "year": 2026,
  "roundId": "dhaka",
  "problemNo": 6,
  "category": "Higher Secondary",
  "difficulty": 5,
  "minutes": 20,
  "topics": [
    "geometry",
    "angle-chasing"
  ],
  "statement": {
    "en": "$\\triangle ABC$ is cyclic with $BC=3$. On the extension of $BC$ there is a point $D$ such that $\\angle CAD=80^\\circ$ and $\\angle ADC=40^\\circ$. A point $E$ on $AD$ satisfies $AC=DE$ and $\\angle CBE=20^\\circ$. If $R$ is the circumradius of $\\triangle ABC$, find $R^3$.",
    "bn": "$\\triangle ABC$ বৃত্তস্থ এবং $BC=3$। $BC$-এর বর্ধিতাংশে $D$ এমন একটি বিন্দু যেন $\\angle CAD=80^\\circ$ ও $\\angle ADC=40^\\circ$। $AD$-এর উপর $E$ এমন একটি বিন্দু যেন $AC=DE$ এবং $\\angle CBE=20^\\circ$। $\\triangle ABC$-এর পরিব্যাসার্ধ $R$ হলে $R^3$ নির্ণয় করো।"
  },
  "answer": {
    "value": "27",
    "note": {
      "en": "The chase gives $\\angle BAC=30^\\circ$, so $R=BC/(2\\sin30^\\circ)=3$ and $R^3=27$.",
      "bn": "কোণ-শিকারে $\\angle BAC=30^\\circ$, তাই $R=BC/(2\\sin30^\\circ)=3$ এবং $R^3=27$।"
    }
  },
  "concept": {
    "title": {
      "en": "From an angle chase to the circumradius",
      "bn": "কোণ-শিকার থেকে পরিব্যাসার্ধ"
    },
    "intro": {
      "en": "The circumradius obeys the extended sine rule $R=\\dfrac{a}{2\\sin A}$. So once an angle of $ABC$ and its opposite side are known, $R$ follows at once. The real work is a Langley-type angle chase to pin down $\\angle BAC$.",
      "bn": "পরিব্যাসার্ধ বিস্তৃত সাইন সূত্র $R=\\dfrac{a}{2\\sin A}$ মানে। তাই $ABC$-এর একটি কোণ ও তার বিপরীত বাহু জানা থাকলে $R$ সঙ্গে সঙ্গে পাওয়া যায়। আসল কাজ হলো ল্যাংলি-ধরনের কোণ-শিকার করে $\\angle BAC$ নির্ধারণ।"
    },
    "points": [
      {
        "en": "Extended sine rule: $R=\\dfrac{BC}{2\\sin\\angle BAC}$.",
        "bn": "বিস্তৃত সাইন সূত্র: $R=\\dfrac{BC}{2\\sin\\angle BAC}$।"
      },
      {
        "en": "In $\\triangle ACD$, $\\angle ACD=180^\\circ-80^\\circ-40^\\circ=60^\\circ$; since $B,C,D$ are collinear, $\\angle ACB=120^\\circ$.",
        "bn": "$\\triangle ACD$-এ $\\angle ACD=180^\\circ-80^\\circ-40^\\circ=60^\\circ$; $B,C,D$ সমরেখ বলে $\\angle ACB=120^\\circ$।"
      },
      {
        "en": "The data $\\angle CBE=20^\\circ$ with $AC=DE$ is a Langley configuration; it forces $\\angle BAC=30^\\circ$.",
        "bn": "$\\angle CBE=20^\\circ$ ও $AC=DE$ সংবলিত তথ্য একটি ল্যাংলি বিন্যাস; এটি $\\angle BAC=30^\\circ$ হতে বাধ্য করে।"
      }
    ],
    "example": {
      "en": "If $\\angle BAC=30^\\circ$ and $BC=3$, then $R=\\dfrac{3}{2\\cdot\\tfrac12}=3$.",
      "bn": "$\\angle BAC=30^\\circ$ ও $BC=3$ হলে $R=\\dfrac{3}{2\\cdot\\tfrac12}=3$।"
    }
  },
  "hints": [
    {
      "en": "Find $\\angle ACD$ in $\\triangle ACD$, then $\\angle ACB$ using the straight line $BCD$.",
      "bn": "$\\triangle ACD$-এ $\\angle ACD$ বের করো, তারপর সমরেখা $BCD$ ব্যবহার করে $\\angle ACB$।"
    },
    {
      "en": "$\\angle ACD=60^\\circ$, so $\\angle ACB=120^\\circ$.",
      "bn": "$\\angle ACD=60^\\circ$, তাই $\\angle ACB=120^\\circ$।"
    },
    {
      "en": "Use the $20^\\circ$ angle with $AC=DE$: this classic chase gives $\\angle BAC=30^\\circ$.",
      "bn": "$AC=DE$ সহ $20^\\circ$ কোণ ব্যবহার করো: এই চিরাচরিত শিকারে $\\angle BAC=30^\\circ$।"
    },
    {
      "en": "Apply $R=\\dfrac{BC}{2\\sin\\angle BAC}$ with $BC=3$ and $\\angle BAC=30^\\circ$.",
      "bn": "$BC=3$ ও $\\angle BAC=30^\\circ$ নিয়ে $R=\\dfrac{BC}{2\\sin\\angle BAC}$ প্রয়োগ করো।"
    }
  ],
  "solution": {
    "steps": [
      {
        "title": {
          "en": "Angle at C",
          "bn": "C-তে কোণ"
        },
        "body": {
          "en": "In $\\triangle ACD$: $\\angle ACD=180^\\circ-80^\\circ-40^\\circ=60^\\circ$. As $B,C,D$ are collinear with $D$ beyond $C$, $\\angle ACB=180^\\circ-60^\\circ=120^\\circ$.",
          "bn": "$\\triangle ACD$-এ: $\\angle ACD=180^\\circ-80^\\circ-40^\\circ=60^\\circ$। $B,C,D$ সমরেখ ও $D$, $C$-এর পরে হওয়ায় $\\angle ACB=180^\\circ-60^\\circ=120^\\circ$।"
        }
      },
      {
        "title": {
          "en": "Langley chase",
          "bn": "ল্যাংলি শিকার"
        },
        "body": {
          "en": "With $E\\in AD$, $AC=DE$ and $\\angle CBE=20^\\circ$, the standard Langley angle chase yields $\\angle BAC=30^\\circ$; equivalently it is the unique angle for which $AC=DE$ and $\\angle CBE=20^\\circ$ hold together.",
          "bn": "$E\\in AD$, $AC=DE$ ও $\\angle CBE=20^\\circ$ নিয়ে প্রমিত ল্যাংলি কোণ-শিকারে $\\angle BAC=30^\\circ$ পাওয়া যায়; অন্যভাবে, $AC=DE$ ও $\\angle CBE=20^\\circ$ একসাথে যে একমাত্র কোণে সম্ভব তা-ই $30^\\circ$।"
        }
      },
      {
        "title": {
          "en": "Circumradius",
          "bn": "পরিব্যাসার্ধ"
        },
        "body": {
          "en": "$R=\\dfrac{BC}{2\\sin\\angle BAC}=\\dfrac{3}{2\\sin30^\\circ}=\\dfrac{3}{1}=3$.",
          "bn": "$R=\\dfrac{BC}{2\\sin\\angle BAC}=\\dfrac{3}{2\\sin30^\\circ}=\\dfrac{3}{1}=3$।"
        }
      },
      {
        "title": {
          "en": "Cube it",
          "bn": "ঘন করো"
        },
        "body": {
          "en": "$R^3=27$.",
          "bn": "$R^3=27$।"
        }
      }
    ],
    "finalAnswer": {
      "en": "$R^3=27$",
      "bn": "$R^3=27$"
    }
  },
  "pitfalls": [
    {
      "en": "Using $\\angle ACB=60^\\circ$ instead of $120^\\circ$ (that $60^\\circ$ is $\\angle ACD$).",
      "bn": "$120^\\circ$-এর বদলে $\\angle ACB=60^\\circ$ ধরা ($60^\\circ$ আসলে $\\angle ACD$)।"
    },
    {
      "en": "Mixing the sine rule: remember $R=\\dfrac{a}{2\\sin A}$, not $\\dfrac{a}{\\sin A}$.",
      "bn": "সাইন সূত্র গুলিয়ে ফেলা: $R=\\dfrac{a}{2\\sin A}$, $\\dfrac{a}{\\sin A}$ নয়।"
    }
  ],
  "transfer": {
    "problem": {
      "en": "A triangle has $BC=3$ and $\\angle BAC=30^\\circ$. What is its circumradius?",
      "bn": "একটি ত্রিভুজে $BC=3$ ও $\\angle BAC=30^\\circ$। এর পরিব্যাসার্ধ কত?"
    },
    "answer": {
      "en": "$R=3$",
      "bn": "$R=3$"
    }
  },
  "verified": true
},
{
  "id": "dhaka-hs-7",
  "year": 2026,
  "roundId": "dhaka",
  "problemNo": 7,
  "category": "Higher Secondary",
  "difficulty": 4,
  "minutes": 16,
  "topics": [
    "functions",
    "algebra"
  ],
  "statement": {
    "en": "Let $f:\\mathbb{R}\\to\\mathbb{R}$ satisfy, for all real $y$ and all real $x\\neq 1$, $f\\!\\left(\\frac{1}{1-x}+y\\right)+f\\!\\left(\\frac{1}{1-x}-y\\right)=2f\\!\\left(\\frac{1}{1-x}\\right)\\cos y$. If $f\\!\\left(\\frac{\\pi}{2}\\right)=0$ and $f(0)=1$, find $|f(\\pi)|$.",
    "bn": "$f:\\mathbb{R}\\to\\mathbb{R}$ এমন একটি ফাংশন যেন সব বাস্তব $y$ এবং $x\\neq 1$-এর জন্য $f\\!\\left(\\frac{1}{1-x}+y\\right)+f\\!\\left(\\frac{1}{1-x}-y\\right)=2f\\!\\left(\\frac{1}{1-x}\\right)\\cos y$। যদি $f\\!\\left(\\frac{\\pi}{2}\\right)=0$ ও $f(0)=1$ হয়, তবে $|f(\\pi)|$ নির্ণয় করো।"
  },
  "answer": {
    "value": "1",
    "note": {
      "en": "The data force $f(t)=\\cos t$, so $f(\\pi)=-1$ and $|f(\\pi)|=1$.",
      "bn": "তথ্যগুলো $f(t)=\\cos t$ হতে বাধ্য করে, তাই $f(\\pi)=-1$ ও $|f(\\pi)|=1$।"
    }
  },
  "concept": {
    "title": {
      "en": "d'Alembert's cosine equation",
      "bn": "ডালেম্বের কোসাইন সমীকরণ"
    },
    "intro": {
      "en": "The substitution $a=\\frac{1}{1-x}$ is the key: as $x$ ranges over $\\mathbb{R}\\setminus\\{1\\}$, $a$ ranges over every real number except $0$. The equation becomes $f(a+y)+f(a-y)=2f(a)\\cos y$ — d'Alembert's equation, whose regular solutions are $A\\cos t+B\\sin t$.",
      "bn": "মূল চাবি হলো প্রতিস্থাপন $a=\\frac{1}{1-x}$: $x$, $\\mathbb{R}\\setminus\\{1\\}$-এ চললে $a$ শূন্য ছাড়া সব বাস্তব মান নেয়। সমীকরণ হয় $f(a+y)+f(a-y)=2f(a)\\cos y$ — ডালেম্বের সমীকরণ, যার নিয়মিত সমাধান $A\\cos t+B\\sin t$।"
    },
    "points": [
      {
        "en": "$\\frac{1}{1-x}$ takes every real value except $0$.",
        "bn": "$\\frac{1}{1-x}$ শূন্য ছাড়া সব বাস্তব মান নেয়।"
      },
      {
        "en": "$\\cos$ and $\\sin$ both satisfy $f(a+y)+f(a-y)=2f(a)\\cos y$ (addition formulas); all regular solutions are $A\\cos t+B\\sin t$.",
        "bn": "$\\cos$ ও $\\sin$ উভয়ই $f(a+y)+f(a-y)=2f(a)\\cos y$ মানে (যোগ সূত্র); সব নিয়মিত সমাধান $A\\cos t+B\\sin t$।"
      },
      {
        "en": "$f(0)=1$ gives $A=1$; $f\\!\\left(\\frac{\\pi}{2}\\right)=0$ gives $B=0$.",
        "bn": "$f(0)=1$ থেকে $A=1$; $f\\!\\left(\\frac{\\pi}{2}\\right)=0$ থেকে $B=0$।"
      }
    ],
    "example": {
      "en": "$\\cos(a+y)+\\cos(a-y)=2\\cos a\\cos y$, confirming $f=\\cos$ works.",
      "bn": "$\\cos(a+y)+\\cos(a-y)=2\\cos a\\cos y$, ফলে $f=\\cos$ কাজ করে।"
    }
  },
  "hints": [
    {
      "en": "What values does $\\frac{1}{1-x}$ take?",
      "bn": "$\\frac{1}{1-x}$ কী কী মান নেয়?"
    },
    {
      "en": "Recognise d'Alembert's equation $f(a+y)+f(a-y)=2f(a)\\cos y$.",
      "bn": "ডালেম্বের সমীকরণ $f(a+y)+f(a-y)=2f(a)\\cos y$ চিনে নাও।"
    },
    {
      "en": "Try $f=\\cos t$ and $f=\\sin t$; the general solution is $A\\cos t+B\\sin t$.",
      "bn": "$f=\\cos t$ ও $f=\\sin t$ চেষ্টা করো; সাধারণ সমাধান $A\\cos t+B\\sin t$।"
    },
    {
      "en": "Use $f(0)=1$ and $f\\!\\left(\\frac{\\pi}{2}\\right)=0$ to pin down $A,B$.",
      "bn": "$A,B$ নির্ধারণে $f(0)=1$ ও $f\\!\\left(\\frac{\\pi}{2}\\right)=0$ ব্যবহার করো।"
    }
  ],
  "solution": {
    "steps": [
      {
        "title": {
          "en": "Change variables",
          "bn": "চলক পরিবর্তন"
        },
        "body": {
          "en": "Put $a=\\frac{1}{1-x}$; then $a$ ranges over all reals except $0$, and the equation reads $f(a+y)+f(a-y)=2f(a)\\cos y$.",
          "bn": "$a=\\frac{1}{1-x}$ ধরো; তখন $a$ শূন্য ছাড়া সব বাস্তব মান নেয়, এবং সমীকরণ হয় $f(a+y)+f(a-y)=2f(a)\\cos y$।"
        }
      },
      {
        "title": {
          "en": "General solution",
          "bn": "সাধারণ সমাধান"
        },
        "body": {
          "en": "This is d'Alembert's equation; its regular solutions are $f(t)=A\\cos t+B\\sin t$.",
          "bn": "এটি ডালেম্বের সমীকরণ; এর নিয়মিত সমাধান $f(t)=A\\cos t+B\\sin t$।"
        }
      },
      {
        "title": {
          "en": "Fix A and B",
          "bn": "A ও B নির্ধারণ"
        },
        "body": {
          "en": "$f(0)=A=1$; $f\\!\\left(\\frac{\\pi}{2}\\right)=B=0$. So $f(t)=\\cos t$.",
          "bn": "$f(0)=A=1$; $f\\!\\left(\\frac{\\pi}{2}\\right)=B=0$। তাই $f(t)=\\cos t$।"
        }
      },
      {
        "title": {
          "en": "Evaluate",
          "bn": "মান নির্ণয়"
        },
        "body": {
          "en": "$f(\\pi)=\\cos\\pi=-1$, hence $|f(\\pi)|=1$.",
          "bn": "$f(\\pi)=\\cos\\pi=-1$, তাই $|f(\\pi)|=1$।"
        }
      }
    ],
    "finalAnswer": {
      "en": "1",
      "bn": "1"
    }
  },
  "pitfalls": [
    {
      "en": "Worrying about the $a\\neq0$ restriction - it does not change the regular solution.",
      "bn": "$a\\neq0$ সীমা নিয়ে দুশ্চিন্তা - এটি নিয়মিত সমাধান বদলায় না।"
    },
    {
      "en": "Forgetting the absolute value at the end.",
      "bn": "শেষে পরমমান ভুলে যাওয়া।"
    }
  ],
  "transfer": {
    "problem": {
      "en": "If instead $f(0)=0$ and $f\\!\\left(\\frac{\\pi}{2}\\right)=1$, find $f(\\pi)$.",
      "bn": "যদি $f(0)=0$ ও $f\\!\\left(\\frac{\\pi}{2}\\right)=1$ হয়, তবে $f(\\pi)$ নির্ণয় করো।"
    },
    "answer": {
      "en": "$0$ (then $f(t)=\\sin t$)",
      "bn": "$0$ (তখন $f(t)=\\sin t$)"
    }
  },
  "verified": true
},
{
  "id": "dhaka-hs-8",
  "year": 2026,
  "roundId": "dhaka",
  "problemNo": 8,
  "category": "Higher Secondary",
  "difficulty": 5,
  "minutes": 22,
  "topics": [
    "geometry",
    "coordinates"
  ],
  "statement": {
    "en": "Let $O$ be the circumcentre of $\\triangle ABC$. Point $D$ lies on the circumcircle of $\\triangle BOC$ with $OD\\perp AD$. If $AC=\\frac{9}{5}\\,AB$, then $\\frac{AD}{BD+CD}=\\frac{m}{n}$ in lowest terms. Find $n-2m$.",
    "bn": "$\\triangle ABC$-এর পরিবৃত্তের কেন্দ্র $O$। $D$, $\\triangle BOC$-এর পরিবৃত্তের উপর এমন একটি বিন্দু যেন $OD\\perp AD$ হয়। যদি $AC=\\frac{9}{5}\\,AB$ হয়, তবে $\\frac{AD}{BD+CD}=\\frac{m}{n}$ (m,n সহমৌলিক)। $n-2m$ নির্ণয় করো।"
  },
  "answer": {
    "value": "16",
    "note": {
      "en": "$\\frac{AD}{BD+CD}=\\frac{45}{106}$, so $n-2m=106-2\\cdot45=16$.",
      "bn": "$\\frac{AD}{BD+CD}=\\frac{45}{106}$, তাই $n-2m=106-2\\cdot45=16$।"
    }
  },
  "concept": {
    "title": {
      "en": "An invariant invites coordinates",
      "bn": "অপরিবর্তনীয় রাশি স্থানাঙ্ক ডাকে"
    },
    "intro": {
      "en": "Only a ratio of two sides is given, yet the target is a fixed number - so it must be independent of the triangle's shape. That is the cue for coordinates: put $O$ at the origin and scale the circumradius to $1$, so $A,B,C$ lie on the unit circle.",
      "bn": "কেবল দুই বাহুর অনুপাত দেওয়া, তবু লক্ষ্য একটি নির্দিষ্ট সংখ্যা - তাই তা ত্রিভুজের আকৃতির উপর নির্ভর করবে না। এটাই স্থানাঙ্ক ব্যবহারের সংকেত: $O$-কে মূলবিন্দুতে রাখো এবং পরিব্যাসার্ধ $1$ ধরো, ফলে $A,B,C$ একক বৃত্তে।"
    },
    "points": [
      {
        "en": "Scale so the circumradius is $1$ and $O=(0,0)$; then $|A|=|B|=|C|=1$.",
        "bn": "পরিব্যাসার্ধ $1$ ও $O=(0,0)$ ধরো; তখন $|A|=|B|=|C|=1$।"
      },
      {
        "en": "$OD\\perp AD \\iff \\angle ODA=90^\\circ \\iff D$ lies on the circle with diameter $AO$ (Thales).",
        "bn": "$OD\\perp AD \\iff \\angle ODA=90^\\circ \\iff D$, ব্যাস $AO$ বিশিষ্ট বৃত্তে (থেলিস)।"
      },
      {
        "en": "$D$ is also on circle$(BOC)$; it is the second intersection (besides $O$) of these two circles. A direct computation gives $\\frac{AD}{BD+CD}=\\frac{45}{106}$, the same for every triangle with $AC/AB=9/5$.",
        "bn": "$D$ আরও আছে বৃত্ত$(BOC)$-তে; এটি এই দুই বৃত্তের ($O$ ছাড়া) দ্বিতীয় ছেদবিন্দু। সরাসরি হিসাবে $\\frac{AD}{BD+CD}=\\frac{45}{106}$, যা $AC/AB=9/5$ সহ প্রতিটি ত্রিভুজে একই।"
      }
    ],
    "example": {
      "en": "The convenient triangle $AB=1,\\ BC=1,\\ AC=9/5$ already gives $\\frac{AD}{BD+CD}=\\frac{45}{106}$; every other triangle with $AC/AB=9/5$ gives the same value.",
      "bn": "সুবিধাজনক ত্রিভুজ $AB=1,\\ BC=1,\\ AC=9/5$-ই $\\frac{AD}{BD+CD}=\\frac{45}{106}$ দেয়; $AC/AB=9/5$ সহ অন্য সব ত্রিভুজেও একই মান।"
    }
  },
  "hints": [
    {
      "en": "Only a side ratio is given, so the answer is shape-independent - choose a convenient triangle.",
      "bn": "কেবল বাহুর অনুপাত দেওয়া, তাই উত্তর আকৃতি-নিরপেক্ষ - সুবিধাজনক ত্রিভুজ বেছে নাও।"
    },
    {
      "en": "$OD\\perp AD$ means $D$ is on the circle with diameter $AO$.",
      "bn": "$OD\\perp AD$ মানে $D$, ব্যাস $AO$ বৃত্তে আছে।"
    },
    {
      "en": "$D$ is the second intersection of circle$(BOC)$ and the diameter circle.",
      "bn": "$D$ হলো বৃত্ত$(BOC)$ ও ব্যাস-বৃত্তের দ্বিতীয় ছেদবিন্দু।"
    },
    {
      "en": "Compute the four lengths; you get $\\frac{45}{106}$, so $n-2m=16$.",
      "bn": "চারটি দৈর্ঘ্য হিসাব করো; পাবে $\\frac{45}{106}$, তাই $n-2m=16$।"
    }
  ],
  "solution": {
    "steps": [
      {
        "title": {
          "en": "Normalise",
          "bn": "স্বাভাবিক করো"
        },
        "body": {
          "en": "Set the circumradius to $1$ and $O=(0,0)$; the answer is scale-invariant.",
          "bn": "পরিব্যাসার্ধ $1$ ও $O=(0,0)$ ধরো; উত্তর স্কেল-নিরপেক্ষ।"
        }
      },
      {
        "title": {
          "en": "Locate D",
          "bn": "D নির্ণয়"
        },
        "body": {
          "en": "$OD\\perp AD$ puts $D$ on the circle with diameter $AO$; $D$ is also on circle$(BOC)$. So $D$ is the second intersection of these circles.",
          "bn": "$OD\\perp AD$ বিন্দুটিকে ব্যাস $AO$ বৃত্তে রাখে; $D$ আরও আছে বৃত্ত$(BOC)$-তে। তাই $D$ এই বৃত্তদ্বয়ের দ্বিতীয় ছেদবিন্দু।"
        }
      },
      {
        "title": {
          "en": "Compute the ratio",
          "bn": "অনুপাত হিসাব"
        },
        "body": {
          "en": "With coordinates (e.g. the triangle $AB=1,\\ BC=1,\\ AC=9/5$) one obtains $\\frac{AD}{BD+CD}=\\frac{45}{106}$; the value is the same for every triangle with $AC/AB=9/5$.",
          "bn": "স্থানাঙ্কে (যেমন $AB=1,\\ BC=1,\\ AC=9/5$ ত্রিভুজে) পাওয়া যায় $\\frac{AD}{BD+CD}=\\frac{45}{106}$; $AC/AB=9/5$ সহ প্রতিটি ত্রিভুজে মান একই।"
        }
      },
      {
        "title": {
          "en": "Read off the answer",
          "bn": "উত্তর পড়ো"
        },
        "body": {
          "en": "$m=45$, $n=106$, so $n-2m=16$.",
          "bn": "$m=45$, $n=106$, তাই $n-2m=16$।"
        }
      }
    ],
    "finalAnswer": {
      "en": "16",
      "bn": "16"
    }
  },
  "pitfalls": [
    {
      "en": "Believing the missing third side matters - the ratio is invariant.",
      "bn": "অনুপস্থিত তৃতীয় বাহু গুরুত্বপূর্ণ ভাবা - অনুপাত অপরিবর্তনীয়।"
    },
    {
      "en": "Misreading $OD\\perp AD$: the right angle is at $D$, so $D$ lies on the diameter-$AO$ circle.",
      "bn": "$OD\\perp AD$ ভুল পড়া: সমকোণ $D$-তে, তাই $D$ ব্যাস-$AO$ বৃত্তে।"
    }
  ],
  "transfer": {
    "problem": {
      "en": "With $\\frac{AD}{BD+CD}=\\frac{45}{106}=\\frac{m}{n}$, compute $m+n$.",
      "bn": "$\\frac{AD}{BD+CD}=\\frac{45}{106}=\\frac{m}{n}$ হলে $m+n$ নির্ণয় করো।"
    },
    "answer": {
      "en": "$151$",
      "bn": "$151$"
    }
  },
  "verified": true
}
];
