import type { Problem } from "../types";

export const chattogram2026: Problem[] = [
  {
    id: "chattogram-hs-1",
    year: 2026,
    roundId: "chattogram",
    problemNo: 1,
    category: "Higher Secondary",
    difficulty: 2,
    minutes: 6,
    topics: ["algebra", "number-theory"],
    statement: {
      en: "A king's magic chest opens with three positive integers $x, y, z$ satisfying $x+y+z=18$ and $xy+yz+zx=107$. The secret code is $k=x^{2}+y^{2}+z^{2}$. Find $k$.",
      bn: "এক রাজার জাদু সিন্দুক খুলতে তিনটি ধনাত্মক পূর্ণসংখ্যা $x, y, z$ প্রয়োজন, যারা $x+y+z=18$ এবং $xy+yz+zx=107$ শর্ত দুটি মানে। গোপন কোড হলো $k=x^{2}+y^{2}+z^{2}$। $k$-এর মান নির্ণয় করো।",
    },
    answer: {
      value: "110",
      note: {
        en: "$k=(x+y+z)^{2}-2(xy+yz+zx)=324-214=110$.",
        bn: "$k=(x+y+z)^{2}-2(xy+yz+zx)=324-214=110$।",
      },
    },
    concept: {
      title: { en: "The three-square identity", bn: "তিন বর্গের অভেদ" },
      intro: {
        en: "One identity links the sum of the numbers, the sum of squares, and the sum of pairwise products. When a problem gives you two of these three, it is really asking for the third.",
        bn: "একটি অভেদ সংখ্যাগুলোর যোগফল, বর্গের যোগফল এবং জোড়ায় জোড়ায় গুণফলের যোগফলকে যুক্ত করে। সমস্যায় এই তিনটির দুইটি দেওয়া থাকলে আসলে তৃতীয়টিই চাওয়া হয়।",
      },
      points: [
        {
          en: "$(x+y+z)^{2}=x^{2}+y^{2}+z^{2}+2(xy+yz+zx)$ — every square appears once, every cross term twice.",
          bn: "$(x+y+z)^{2}=x^{2}+y^{2}+z^{2}+2(xy+yz+zx)$ — প্রতিটি বর্গ একবার, প্রতিটি ক্রস-পদ দুইবার আসে।",
        },
        {
          en: "So $x^{2}+y^{2}+z^{2}=(x+y+z)^{2}-2(xy+yz+zx)$.",
          bn: "সুতরাং $x^{2}+y^{2}+z^{2}=(x+y+z)^{2}-2(xy+yz+zx)$।",
        },
        {
          en: "You almost never need to find $x, y, z$ individually — the combination is what matters.",
          bn: "সাধারণত $x, y, z$-কে আলাদাভাবে বের করার দরকার হয় না — সমন্বয়টাই আসল।",
        },
      ],
      example: {
        en: "For $(x,y,z)=(5,6,7)$: sum $=18$, pairwise sum $=30+42+35=107$, and $5^{2}+6^{2}+7^{2}=110$.",
        bn: "$(x,y,z)=(5,6,7)$-এর জন্য: যোগফল $=18$, জোড়া যোগফল $=30+42+35=107$, এবং $5^{2}+6^{2}+7^{2}=110)$।",
      },
    },
    hints: [
      {
        en: "You are given the sum and the sum of pairwise products; you want the sum of squares. Which single identity connects all three?",
        bn: "যোগফল এবং জোড়া গুণফলের যোগফল দেওয়া আছে; চাওয়া বর্গের যোগফল। কোন একটি অভেদ এই তিনটিকে যুক্ত করে?",
      },
      {
        en: "Expand $(x+y+z)^{2}$ and see how the pieces appear.",
        bn: "$(x+y+z)^{2}$ বিস্তার করো এবং দেখো পদগুলো কীভাবে আসে।",
      },
      {
        en: "Set the known values into $(x+y+z)^{2}=x^{2}+y^{2}+z^{2}+2(xy+yz+zx)$.",
        bn: "জানা মানগুলো $(x+y+z)^{2}=x^{2}+y^{2}+z^{2}+2(xy+yz+zx)$-এ বসাও।",
      },
      {
        en: "So $x^{2}+y^{2}+z^{2}=18^{2}-2\\cdot 107$.",
        bn: "তাই $x^{2}+y^{2}+z^{2}=18^{2}-2\\cdot 107$।",
      },
    ],
    solution: {
      steps: [
        {
          title: { en: "Expand the square of the sum", bn: "যোগফলের বর্গ বিস্তার করো" },
          body: {
            en: "$(x+y+z)^{2}=x^{2}+y^{2}+z^{2}+2(xy+yz+zx)$. Squaring collects each square once and each product twice.",
            bn: "$(x+y+z)^{2}=x^{2}+y^{2}+z^{2}+2(xy+yz+zx)$। বর্গ করলে প্রতিটি বর্গ একবার ও প্রতিটি গুণফল দুইবার আসে।",
          },
        },
        {
          title: { en: "Substitute the given values", bn: "প্রদত্ত মান বসাও" },
          body: {
            en: "$18^{2}=x^{2}+y^{2}+z^{2}+2\\cdot 107$, i.e. $324=x^{2}+y^{2}+z^{2}+214$.",
            bn: "$18^{2}=x^{2}+y^{2}+z^{2}+2\\cdot 107$, অর্থাৎ $324=x^{2}+y^{2}+z^{2}+214$।",
          },
        },
        {
          title: { en: "Solve for k", bn: "k-এর জন্য সমাধান করো" },
          body: {
            en: "$x^{2}+y^{2}+z^{2}=324-214=110$.",
            bn: "$x^{2}+y^{2}+z^{2}=324-214=110$।",
          },
        },
        {
          title: { en: "Sanity check", bn: "যাচাই" },
          body: {
            en: "$(5,6,7)$ satisfies both conditions, and $25+36+49=110$ — consistent.",
            bn: "$(5,6,7)$ উভয় শর্ত মানে, এবং $25+36+49=110$ — সামঞ্জস্যপূর্ণ।",
          },
        },
      ],
      finalAnswer: { en: "$k=110$", bn: "$k=110$" },
    },
    pitfalls: [
      {
        en: "Forgetting the factor $2$ on the pairwise term.",
        bn: "জোড়া পদের উপর $2$ গুণনীয়ক ভুলে যাওয়া।",
      },
      {
        en: "Trying to solve for $x, y, z$ one by one — unnecessary and often messy.",
        bn: "$x, y, z$ আলাদাভাবে সমাধান করতে যাওয়া — অপ্রয়োজনীয় ও জটিল।",
      },
    ],
    transfer: {
      problem: {
        en: "If $x+y+z=10$ and $x^{2}+y^{2}+z^{2}=40$, find $xy+yz+zx$.",
        bn: "যদি $x+y+z=10$ এবং $x^{2}+y^{2}+z^{2}=40$ হয়, তবে $xy+yz+zx$ নির্ণয় করো।",
      },
      answer: { en: "$30$", bn: "$30$" },
    },
    related: ["chattogram-hs-7"],
    verified: true,
  },

  {
    id: "chattogram-hs-2",
    year: 2026,
    roundId: "chattogram",
    problemNo: 2,
    category: "Higher Secondary",
    difficulty: 3,
    minutes: 10,
    topics: ["number-theory", "perfect-powers"],
    statement: {
      en: "Find the smallest positive integer $n$ such that $\\dfrac{n}{2}$ is a perfect square and $\\dfrac{n}{3}$ is a perfect cube.",
      bn: "ক্ষুদ্রতম ধনাত্মক পূর্ণসংখ্যা $n$ নির্ণয় করো যেন $\\dfrac{n}{2}$ একটি পূর্ণবর্গ এবং $\\dfrac{n}{3}$ একটি পূর্ণঘন হয়।",
    },
    answer: {
      value: "648",
      note: {
        en: "$n=2^{3}\\cdot 3^{4}=648$: $648/2=18^{2}$, $648/3=6^{3}$.",
        bn: "$n=2^{3}\\cdot 3^{4}=648$: $648/2=18^{2}$, $648/3=6^{3}$।",
      },
    },
    concept: {
      title: { en: "Perfect powers via prime exponents", bn: "মৌলিক উৎপাদকের ঘাত দিয়ে পূর্ণঘাত" },
      intro: {
        en: "A number is a perfect square exactly when every prime-exponent is even, and a perfect cube exactly when every prime-exponent is a multiple of 3. Dividing by a prime just lowers its exponent by one. That turns 'smallest n' into a tiny bookkeeping problem.",
        bn: "একটি সংখ্যা পূর্ণবর্গ হয় ঠিক যখন প্রতিটি মৌলিক উৎপাদকের ঘাত জোড়, এবং পূর্ণঘন হয় ঠিক যখন প্রতিটি ঘাত 3-এর গুণিতক। কোনো মৌলিক সংখ্যা দিয়ে ভাগ করলে তার ঘাত এক কমে যায়। এতে 'ক্ষুদ্রতম n' একটি ছোট হিসাবের সমস্যা হয়ে যায়।",
      },
      points: [
        {
          en: "Write $n=2^{a}\\cdot 3^{b}$ (only the primes that appear in the divisions matter).",
          bn: "$n=2^{a}\\cdot 3^{b}$ লেখো (ভাগে যে মৌলিকগুলো আসে কেবল সেগুলোই প্রাসঙ্গিক)।",
        },
        {
          en: "$n/2$ square $\\Rightarrow a-1$ even (so $a$ odd) and $b$ even.",
          bn: "$n/2$ বর্গ $\\Rightarrow a-1$ জোড় (তাই $a$ বিজোড়) এবং $b$ জোড়।",
        },
        {
          en: "$n/3$ cube $\\Rightarrow a$ multiple of 3 and $b-1$ multiple of 3 (so $b\\equiv 1 \\pmod 3$).",
          bn: "$n/3$ ঘন $\\Rightarrow a$, 3-এর গুণিতক এবং $b-1$, 3-এর গুণিতক (তাই $b\\equiv 1 \\pmod 3$)।",
        },
        {
          en: "Smallest $n$ means smallest feasible exponents: take the least value satisfying both rules for each prime.",
          bn: "ক্ষুদ্রতম $n$ মানে ক্ষুদ্রতম সম্ভব ঘাত: প্রতিটি মৌলিকের জন্য উভয় নিয়ম মেনে চলা ক্ষুদ্রতম মান নাও।",
        },
      ],
      example: {
        en: "Smallest $a$ that is odd and a multiple of 3 is $3$; smallest $b$ that is even and $\\equiv 1 \\pmod 3$ is $4$.",
        bn: "বিজোড় ও 3-এর গুণিতক হওয়া ক্ষুদ্রতম $a$ হলো $3$; জোড় ও $\\equiv 1 \\pmod 3$ হওয়া ক্ষুদ্রতম $b$ হলো $4$।",
      },
    },
    hints: [
      {
        en: "Write $n=2^{a}\\cdot 3^{b}$. What does 'n/2 is a perfect square' do to the exponent $a$?",
        bn: "$n=2^{a}\\cdot 3^{b}$ লেখো। 'n/2 পূর্ণবর্গ' বলতে $a$ ঘাতের কী হয়?",
      },
      {
        en: "Dividing by 2 lowers $a$ by 1. So $a-1$ must be even and $b$ must be even.",
        bn: "2 দিয়ে ভাগ করলে $a$ এক কমে। তাই $a-1$ জোড় এবং $b$ জোড় হতে হবে।",
      },
      {
        en: "'n/3 is a perfect cube' forces $a$ to be a multiple of 3 and $b-1$ to be a multiple of 3.",
        bn: "'n/3 পূর্ণঘন' বাধ্য করে $a$, 3-এর গুণিতক এবং $b-1$, 3-এর গুণিতক হতে।",
      },
      {
        en: "Combine: $a$ odd AND multiple of 3 $\\Rightarrow 3$; $b$ even AND $\\equiv 1 \\pmod 3 \\Rightarrow 4$. So $n=2^{3}\\cdot 3^{4}$.",
        bn: "মিলাও: $a$ বিজোড় এবং 3-এর গুণিতক $\\Rightarrow 3$; $b$ জোড় এবং $\\equiv 1 \\pmod 3 \\Rightarrow 4$। তাই $n=2^{3}\\cdot 3^{4}$।",
      },
    ],
    solution: {
      steps: [
        {
          title: { en: "Set up the prime form", bn: "মৌলিক রূপ সাজাও" },
          body: {
            en: "Only primes $2$ and $3$ can appear, since dividing by them is what is constrained. Write $n=2^{a}\\cdot 3^{b}$.",
            bn: "কেবল $2$ ও $3$ মৌলিক আসতে পারে, কারণ এদের দিয়েই ভাগ করা হচ্ছে। লেখো $n=2^{a}\\cdot 3^{b}$।",
          },
        },
        {
          title: { en: "Apply the square condition", bn: "বর্গ শর্ত প্রয়োগ" },
          body: {
            en: "$n/2=2^{a-1}\\cdot 3^{b}$ must be a square, so $a-1$ and $b$ are both even: $a$ odd, $b$ even.",
            bn: "$n/2=2^{a-1}\\cdot 3^{b}$ অবশ্যই বর্গ, তাই $a-1$ ও $b$ উভয়ই জোড়: $a$ বিজোড়, $b$ জোড়।",
          },
        },
        {
          title: { en: "Apply the cube condition", bn: "ঘন শর্ত প্রয়োগ" },
          body: {
            en: "$n/3=2^{a}\\cdot 3^{b-1}$ must be a cube, so $a$ and $b-1$ are multiples of 3.",
            bn: "$n/3=2^{a}\\cdot 3^{b-1}$ অবশ্যই ঘন, তাই $a$ ও $b-1$, 3-এর গুণিতক।",
          },
        },
        {
          title: { en: "Take the smallest exponents", bn: "ক্ষুদ্রতম ঘাত নাও" },
          body: {
            en: "$a$ odd and divisible by 3 $\\Rightarrow a=3$; $b$ even and $b\\equiv 1 \\pmod 3 \\Rightarrow b=4$. Thus $n=2^{3}\\cdot 3^{4}=8\\cdot 81=648$.",
            bn: "$a$ বিজোড় ও 3-দ্বারা বিভাজ্য $\\Rightarrow a=3$; $b$ জোড় ও $b\\equiv 1 \\pmod 3 \\Rightarrow b=4$। অতএব $n=2^{3}\\cdot 3^{4}=8\\cdot 81=648$।",
          },
        },
      ],
      finalAnswer: { en: "$n=648$", bn: "$n=648$" },
    },
    pitfalls: [
      {
        en: "Reading $n/2$ as $n^{2}$ — then the problem is trivial and meaningless.",
        bn: "$n/2$-কে $n^{2}$ পড়া — তাহলে সমস্যা তুচ্ছ ও অর্থহীন হয়ে যায়।",
      },
      {
        en: "Forgetting that $n/2$ itself must be an integer.",
        bn: "$n/2$ নিজেই পূর্ণসংখ্যা হতে হবে — এটি ভুলে যাওয়া।",
      },
    ],
    transfer: {
      problem: {
        en: "Find the smallest $n$ such that $2n$ is a perfect square and $3n$ is a perfect cube.",
        bn: "ক্ষুদ্রতম $n$ নির্ণয় করো যেন $2n$ পূর্ণবর্গ এবং $3n$ পূর্ণঘন হয়।",
      },
      answer: { en: "$72$", bn: "$72$" },
    },
    verified: true,
  },
  {
    id: "chattogram-hs-3",
    year: 2026,
    roundId: "chattogram",
    problemNo: 3,
    category: "Higher Secondary",
    difficulty: 2,
    minutes: 8,
    topics: ["number-theory", "divisors"],
    statement: {
      en: "There are 100 boxes numbered 1 to 100, all with closed lids. Cat 1 opens every lid. Cat 2 flips the lids of boxes 2, 4, 6, ... Cat 3 flips the lids of boxes 3, 6, 9, ... In general cat $k$ flips the lid of every box whose number is a multiple of $k$, for $k = 1, 2, \\ldots, 100$. After the 100th cat, how many lids are open?",
      bn: "1 থেকে 100 নম্বরের 100টি বাক্স আছে, সবগুলোর ঢাকনা বন্ধ। 1 নম্বর বিড়াল সব ঢাকনা খোলে। 2 নম্বর বিড়াল 2, 4, 6, ... নম্বর বাক্সের ঢাকনা উল্টায় (খোলা থাকলে বন্ধ, বন্ধ থাকলে খোলা)। 3 নম্বর বিড়াল 3, 6, 9, ... নম্বর বাক্সের ঢাকনা উল্টায়। সাধারণভাবে $k$ নম্বর বিড়াল সেই সব বাক্সের ঢাকনা উল্টায় যাদের নম্বর $k$-এর গুণিতক, যেখানে $k = 1, 2, \\ldots, 100$। 100তম বিড়ালের পরে কতটি ঢাকনা খোলা থাকবে?",
    },
    answer: {
      value: "10",
      note: {
        en: "A lid stays open iff its box has an odd number of divisors, i.e. is a perfect square. There are 10 perfect squares up to 100.",
        bn: "একটি ঢাকনা খোলা থাকে ঠিক যখন তার বাক্সের উৎপাদক সংখ্যা বিজোড়, অর্থাৎ বাক্সটি পূর্ণবর্গ। 100 পর্যন্ত 10টি পূর্ণবর্গ আছে।",
      },
    },
    concept: {
      title: { en: "Divisor parity and perfect squares", bn: "উৎপাদকের জোড়-বিজোড় ও পূর্ণবর্গ" },
      depth: 3,
      prereq: [
        { en: "Divisor", bn: "উৎপাদক" },
        { en: "Factor pairs", bn: "উৎপাদক জোড়া" },
        { en: "Perfect square", bn: "পূর্ণবর্গ" },
      ],
      intro: {
        en: "Each lid is flipped once for every divisor of its box number. So the question becomes: which numbers are flipped an odd number of times? The answer hides in how divisors pair up.",
        bn: "প্রতিটি ঢাকনা তার বাক্স-নম্বরের প্রতিটি উৎপাদকের জন্য একবার উল্টায়। তাই প্রশ্ন দাঁড়ায়: কোন সংখ্যাগুলো বিজোড়বার উল্টায়? উত্তর লুকিয়ে আছে উৎপাদকগুলো কীভাবে জোড়া বাঁধে তার মধ্যে।",
      },
      points: [
        { en: "Box $i$ is flipped once for each divisor of $i$.", bn: "$i$ নম্বর বাক্স $i$-এর প্রতিটি উৎপাদকের জন্য একবার উল্টায়।" },
        { en: "It ends open exactly when it is flipped an odd number of times.", bn: "এটি খোলা থাকে ঠিক যখন বিজোড় সংখ্যকবার উল্টায়।" },
        { en: "An odd number of divisors happens exactly for perfect squares.", bn: "বিজোড় সংখ্যক উৎপাদক হয় ঠিক পূর্ণবর্গগুলোর ক্ষেত্রে।" },
      ],
      why: [
        { en: "Look at $24$. Its divisors come in pairs that multiply to $24$: $1\\times24$, $2\\times12$, $3\\times8$, $4\\times6$. Eight divisors — an even number, so a lid on box $24$ ends where it started.", bn: "$24$-কে দেখো। এর উৎপাদকগুলো জোড়ায় আসে, গুণফল $24$: $1\\times24$, $2\\times12$, $3\\times8$, $4\\times6$। আটটি উৎপাদক — জোড় সংখ্যা, তাই $24$ নম্বর বাক্সের ঢাকনা যেখানে ছিল সেখানেই ফিরে আসে।" },
        { en: "Now $25$: its pairs are $1\\times25$ and $5\\times5$. The $5$ pairs with itself, so it is counted once, not twice. That leaves three divisors — odd.", bn: "এবার $25$: এর জোড়া $1\\times25$ এবং $5\\times5$। $5$ নিজের সাথে জোড়া বাঁধে, তাই এটি একবারই গোনা হয়, দুইবার নয়। ফলে থাকে তিনটি উৎপাদক — বিজোড়।" },
        { en: "In any number $n$, a divisor $d$ always has the partner $n/d$. The partner is a different number unless $d=n/d$, i.e. $n=d^2$. So the only unpaired divisor is the square root — which is why exactly the perfect squares have an odd number of divisors.", bn: "যেকোনো সংখ্যা $n$-এ প্রতিটি উৎপাদক $d$-এর সঙ্গী থাকে $n/d$। সঙ্গীটি আলাদা সংখ্যা, যদি না $d=n/d$, অর্থাৎ $n=d^2$। তাই একমাত্র জোড়াহীন উৎপাদকটি বর্গমূল — এজন্যই কেবল পূর্ণবর্গগুলোর উৎপাদকসংখ্যা বিজোড়।" },
        { en: "Back to the cats: the open lids are the perfect squares up to $100$ — $1,4,9,\\ldots,100$ — so $\\lfloor\\sqrt{100}\\rfloor=10$ lids stay open.", bn: "বিড়ালদের কাছে ফিরে আসি: খোলা ঢাকনাগুলো $100$ পর্যন্ত পূর্ণবর্গ — $1,4,9,\\ldots,100$ — তাই $\\lfloor\\sqrt{100}\\rfloor=10$টি ঢাকনা খোলা থাকে।" },
      ],
      ifNew: [
        { en: "A divisor of $n$ is a whole number that divides $n$ with no remainder. Every $n$ has at least $1$ and $n$ as divisors.", bn: "$n$-এর উৎপাদক হলো এমন পূর্ণসংখ্যা যা $n$-কে ভাগশেষ ছাড়া ভাগ করে। প্রতিটি $n$-এর অন্তত $1$ ও $n$ উৎপাদক থাকে।" },
        { en: "Divisors come in pairs: if $d$ divides $n$, so does $n/d$. For $12$ the pairs are $1\\times12$, $2\\times6$, $3\\times4$.", bn: "উৎপাদক জোড়ায় আসে: $d$ যদি $n$-কে ভাগ করে, তবে $n/d$-ও ভাগ করে। $12$-এর জোড়া $1\\times12$, $2\\times6$, $3\\times4$।" },
        { en: "A perfect square is a number you get by multiplying a whole number by itself: $9=3\\times3$, $25=5\\times5$, $36=6\\times6$.", bn: "পূর্ণবর্গ হলো এমন সংখ্যা যা একটি পূর্ণসংখ্যাকে নিজের সাথে গুণ করে পাওয়া যায়: $9=3\\times3$, $25=5\\times5$, $36=6\\times6$।" },
        { en: "With just those three ideas — divisors, factor pairs, squares — the whole problem unfolds.", bn: "শুধু এই তিনটি ধারণা — উৎপাদক, উৎপাদক জোড়া, পূর্ণবর্গ — নিয়েই পুরো সমস্যাটি খুলে যায়।" },
      ],
      example: {
        en: "Box $9$: divisors $1,3,9$ — three flips, so it ends open. Box $10$: divisors $1,2,5,10$ — four flips, so it ends closed.",
        bn: "বাক্স $9$: উৎপাদক $1,3,9$ — তিনবার উল্টায়, তাই খোলা থাকে। বাক্স $10$: উৎপাদক $1,2,5,10$ — চারবার উল্টায়, তাই বন্ধ থাকে।",
      },
      visual: { kind: "factor-pairs", items: [{ n: 24 }, { n: 25 }] },
      check: {
        q: { en: "Box $36$ is a perfect square. If its lid follows the same rule, how many flips does it get — odd or even?", bn: "বাক্স $36$ একটি পূর্ণবর্গ। একই নিয়মে চললে এর ঢাকনা কতবার উল্টায় — বিজোড় না জোড়?" },
        options: [
          { en: "$9$ flips — odd, so it ends open", bn: "$9$ বার — বিজোড়, তাই খোলা থাকে" },
          { en: "$10$ flips — even, so it ends closed", bn: "$10$ বার — জোড়, তাই বন্ধ থাকে" },
          { en: "$8$ flips — even, so it ends closed", bn: "$8$ বার — জোড়, তাই বন্ধ থাকে" },
        ],
        answer: 0,
        explain: { en: "$36=6^2$. Its pairs are $1\\times36$, $2\\times18$, $3\\times12$, $4\\times9$, and $6\\times6$; the $6$ pairs with itself, giving $9$ divisors — odd.", bn: "$36=6^2$। এর জোড়া $1\\times36$, $2\\times18$, $3\\times12$, $4\\times9$ এবং $6\\times6$; $6$ নিজের সাথে জোড়া বাঁধে, ফলে $9$টি উৎপাদক — বিজোড়।" },
      },
      formal: {
        en: "Let $n=\\prod p_i^{a_i}$. Then $\\tau(n)=\\prod(a_i+1)$ is odd iff every $a_i$ is even — that is, iff $n$ is a perfect square.",
        bn: "ধরি $n=\\prod p_i^{a_i}$। তাহলে $\\tau(n)=\\prod(a_i+1)$ বিজোড় হবে ঠিক যখন প্রতিটি $a_i$ জোড় — অর্থাৎ $n$ পূর্ণবর্গ।",
      }
    },
    hints: [
      { en: "For box $i$, how many times is its lid toggled in total?", bn: "$i$ নম্বর বাক্সের ঢাকনা মোট কতবার উল্টায়?" },
      { en: "Once for each divisor of $i$ — so the total is the number of divisors of $i$.", bn: "$i$-এর প্রতিটি উৎপাদকের জন্য একবার — তাই মোট হলো $i$-এর উৎপাদকসংখ্যা।" },
      { en: "A box ends open iff it is toggled an odd number of times. Which numbers have an odd number of divisors?", bn: "বাক্স খোলা থাকে ঠিক যখন বিজোড়বার উল্টায়। কোন সংখ্যাগুলোর উৎপাদকসংখ্যা বিজোড়?" },
      { en: "Exactly the perfect squares. Count perfect squares up to 100.", bn: "ঠিক পূর্ণবর্গগুলো। 100 পর্যন্ত পূর্ণবর্গ গোনো।" },
    ],
    solution: {
      steps: [
        { title: { en: "Count the flips", bn: "উল্টানোর সংখ্যা গোনো" }, body: { en: "Box $i$ is flipped once for each of its divisors (cat $k$ flips it iff $k \\mid i$).", bn: "$i$ নম্বর বাক্স তার প্রতিটি উৎপাদকের জন্য একবার উল্টায় ($k \\mid i$ হলে $k$ নম্বর বিড়াল উল্টায়)।" } },
        { title: { en: "Pair the divisors", bn: "উৎপাদক জোড়া বাঁধো" }, body: { en: "Divisors come in pairs $d$ and $i/d$. The only divisor equal to its partner is $d=\\sqrt{i}$, which happens exactly when $i$ is a perfect square.", bn: "উৎপাদক $d$ ও $i/d$ জোড়ায় আসে। কেবল $d=\\sqrt{i}$ নিজের সঙ্গীর সমান, যা ঠিক যখন $i$ পূর্ণবর্গ।" } },
        { title: { en: "Conclude", bn: "সিদ্ধান্ত" }, body: { en: "So a box ends open iff it is a perfect square. Up to 100 these are $1, 4, 9, \\ldots, 100$, giving $\\lfloor\\sqrt{100}\\rfloor = 10$ boxes.", bn: "তাই বাক্স খোলা থাকে ঠিক যখন পূর্ণবর্গ। 100 পর্যন্ত এগুলো $1, 4, 9, \\ldots, 100$, অর্থাৎ $\\lfloor\\sqrt{100}\\rfloor = 10$টি বাক্স।" } },
      ],
      finalAnswer: { en: "$10$ lids are open.", bn: "$10$টি ঢাকনা খোলা থাকবে।" },
    },
    pitfalls: [
      { en: "Simulating all 100 lids by hand — slow and error-prone.", bn: "হাতে 100টি ঢাকনা অনুকরণ করা — ধীর ও ভুলপ্রবণ।" },
      { en: "Forgetting that $1 = 1^2$ and $100 = 10^2$ are perfect squares.", bn: "$1 = 1^2$ এবং $100 = 10^2$ পূর্ণবর্গ — এটি ভুলে যাওয়া।" },
    ],
    transfer: {
      problem: { en: "The same game with 1000 boxes: how many lids are open at the end?", bn: "একই খেলা 1000টি বাক্সে: শেষে কতটি ঢাকনা খোলা থাকবে?" },
      answer: { en: "$\\lfloor\\sqrt{1000}\\rfloor = 31$", bn: "$\\lfloor\\sqrt{1000}\\rfloor = 31$" },
    },
    verified: true,
  },

  {
    id: "chattogram-hs-4",
    year: 2026,
    roundId: "chattogram",
    problemNo: 4,
    category: "Higher Secondary",
    difficulty: 4,
    minutes: 18,
    topics: ["number-theory", "diophantine", "divisors"],
    statement: {
      en: "A 'Perfect Box' is a rectangular cuboid with positive integer side lengths $x \\le y \\le z$ whose volume equals its total surface area numerically: $xyz = 2(xy+yz+zx)$. How many distinct Perfect Boxes are there?",
      bn: "একটি 'পারফেক্ট বক্স' হলো এমন আয়তাকার ঘনবস্তু যার ধনাত্মক পূর্ণসংখ্যা বাহু $x \\le y \\le z$ এবং যার আয়তন সংখ্যাগতভাবে তার সমগ্র পৃষ্ঠতলের ক্ষেত্রফলের সমান: $xyz = 2(xy+yz+zx)$। কতটি ভিন্ন পারফেক্ট বক্স আছে?",
    },
    answer: {
      value: "10",
      note: {
        en: "Dividing by $xyz$ gives $\\tfrac1x+\\tfrac1y+\\tfrac1z=\\tfrac12$ with $x \\le y \\le z$, which has exactly 10 solutions.",
        bn: "$xyz$ দিয়ে ভাগ করলে $\\tfrac1x+\\tfrac1y+\\tfrac1z=\\tfrac12$ পাওয়া যায়, $x \\le y \\le z$ সহ, যার ঠিক 10টি সমাধান আছে।",
      },
    },
    concept: {
      title: { en: "From a geometry equation to a unit-fraction equation", bn: "জ্যামিতিক সমীকরণ থেকে একক-ভগ্নাংশ সমীকরণ" },
      intro: {
        en: "Geometric constraints often collapse into a small number-theory equation. Here, dividing by the volume turns an integer geometry condition into a bounded search over unit fractions.",
        bn: "জ্যামিতিক শর্ত প্রায়ই ছোট সংখ্যাতত্ত্ব সমীকরণে নেমে আসে। এখানে আয়তন দিয়ে ভাগ করলে পূর্ণসংখ্যার জ্যামিতিক শর্ত একটি সীমাবদ্ধ একক-ভগ্নাংশ অনুসন্ধানে পরিণত হয়।",
      },
      points: [
        { en: "Volume $=xyz$, surface area $=2(xy+yz+zx)$; equate and divide by $xyz$: $\\tfrac1x+\\tfrac1y+\\tfrac1z=\\tfrac12$.", bn: "আয়তন $=xyz$, পৃষ্ঠতল $=2(xy+yz+zx)$; সমান করে $xyz$ দিয়ে ভাগ করো: $\\tfrac1x+\\tfrac1y+\\tfrac1z=\\tfrac12$।" },
        { en: "With $x \\le y \\le z$, bound $x$: $\\tfrac{3}{x} \\ge \\tfrac12 \\Rightarrow x \\le 6$, and $\\tfrac1x < \\tfrac12 \\Rightarrow x \\ge 3$.", bn: "$x \\le y \\le z$ হলে $x$-এর সীমা: $\\tfrac{3}{x} \\ge \\tfrac12 \\Rightarrow x \\le 6$, এবং $\\tfrac1x < \\tfrac12 \\Rightarrow x \\ge 3$।" },
        { en: "Fix $x, y$, then $z$ is forced: $z = \\dfrac{2xy}{xy-2x-2y}$; keep integer $z \\ge y$.", bn: "$x, y$ নির্দিষ্ট করলে $z$ নির্ধারিত: $z = \\dfrac{2xy}{xy-2x-2y}$; পূর্ণসংখ্যা $z \\ge y$ রাখো।" },
      ],
      example: {
        en: "For $x=3$, $\\tfrac1y+\\tfrac1z=\\tfrac16$, so $z=\\dfrac{6y}{y-6}=6+\\dfrac{36}{y-6}$ — integer when $y-6$ divides 36.",
        bn: "$x=3$-এর জন্য $\\tfrac1y+\\tfrac1z=\\tfrac16$, তাই $z=\\dfrac{6y}{y-6}=6+\\dfrac{36}{y-6}$ — পূর্ণসংখ্যা যখন $y-6$, 36-কে ভাগ করে।",
      },
    },
    hints: [
      { en: "Write 'volume = surface area' as an equation in $x, y, z$.", bn: "'আয়তন = পৃষ্ঠতল' শর্তটি $x, y, z$-এর সমীকরণ হিসেবে লেখো।" },
      { en: "Divide both sides by $xyz$ to get a condition on $\\tfrac1x, \\tfrac1y, \\tfrac1z$.", bn: "উভয় পক্ষকে $xyz$ দিয়ে ভাগ করো যাতে $\\tfrac1x, \\tfrac1y, \\tfrac1z$-এর শর্ত পাও।" },
      { en: "Since $x \\le y \\le z$, the smallest side satisfies $3/x \\ge 1/2$, so $x$ is only 3, 4, 5 or 6.", bn: "$x \\le y \\le z$ বলে ক্ষুদ্রতম বাহুর জন্য $3/x \\ge 1/2$, তাই $x$ কেবল 3, 4, 5 বা 6।" },
      { en: "For each such $x$ and each $y \\ge x$, check whether $z=2xy/(xy-2x-2y)$ is an integer with $z \\ge y$.", bn: "প্রতিটি এমন $x$ এবং প্রতিটি $y \\ge x$-এর জন্য দেখো $z=2xy/(xy-2x-2y)$ পূর্ণসংখ্যা ও $z \\ge y$ কিনা।" },
    ],
    solution: {
      steps: [
        { title: { en: "Reduce the equation", bn: "সমীকরণ সরল করো" }, body: { en: "$xyz = 2(xy+yz+zx)$. Divide by $xyz$: $\\tfrac1x+\\tfrac1y+\\tfrac1z=\\tfrac12$.", bn: "$xyz = 2(xy+yz+zx)$। $xyz$ দিয়ে ভাগ করো: $\\tfrac1x+\\tfrac1y+\\tfrac1z=\\tfrac12$।" } },
        { title: { en: "Bound the smallest side", bn: "ক্ষুদ্রতম বাহুর সীমা" }, body: { en: "$x \\le y \\le z$ gives $\\tfrac{3}{x} \\ge \\tfrac12$, so $x \\le 6$; and $\\tfrac1x < \\tfrac12$ gives $x \\ge 3$. Thus $x \\in \\{3,4,5,6\\}$.", bn: "$x \\le y \\le z$ থেকে $\\tfrac{3}{x} \\ge \\tfrac12$, তাই $x \\le 6$; এবং $\\tfrac1x < \\tfrac12$ থেকে $x \\ge 3$। তাই $x \\in \\{3,4,5,6\\}$।" } },
        { title: { en: "Enumerate", bn: "গণনা করো" }, body: { en: "$x=3$: $(3,7,42),(3,8,24),(3,9,18),(3,10,15),(3,12,12)$; $x=4$: $(4,5,20),(4,6,12),(4,8,8)$; $x=5$: $(5,5,10)$; $x=6$: $(6,6,6)$.", bn: "$x=3$: $(3,7,42),(3,8,24),(3,9,18),(3,10,15),(3,12,12)$; $x=4$: $(4,5,20),(4,6,12),(4,8,8)$; $x=5$: $(5,5,10)$; $x=6$: $(6,6,6)$।" } },
        { title: { en: "Count", bn: "গোনো" }, body: { en: "That is $5+3+1+1 = 10$ distinct boxes.", bn: "অর্থাৎ $5+3+1+1 = 10$টি ভিন্ন বাক্স।" } },
      ],
      finalAnswer: { en: "$10$ Perfect Boxes.", bn: "$10$টি পারফেক্ট বক্স।" },
    },
    pitfalls: [
      { en: "Counting permutations of the same box many times instead of forcing $x \\le y \\le z$.", bn: "$x \\le y \\le z$ না ধরে একই বাক্সের বিন্যাস বহুবার গোনা।" },
      { en: "Forgetting to require $z$ to be an integer and $z \\ge y$.", bn: "$z$ পূর্ণসংখ্যা এবং $z \\ge y$ হওয়া আবশ্যক — ভুলে যাওয়া।" },
    ],
    transfer: {
      problem: { en: "How many triples $x \\le y \\le z$ of positive integers satisfy $\\tfrac1x+\\tfrac1y+\\tfrac1z=1$?", bn: "$\\tfrac1x+\\tfrac1y+\\tfrac1z=1$ মানে এমন কতটি ত্রয়ী $x \\le y \\le z$ ধনাত্মক পূর্ণসংখ্যা আছে?" },
      answer: { en: "$3$: $(3,3,3),(2,4,4),(2,3,6)$", bn: "$3$টি: $(3,3,3),(2,4,4),(2,3,6)$" },
    },
    verified: true,
  },
  {
    id: "chattogram-hs-5",
    year: 2026,
    roundId: "chattogram",
    problemNo: 5,
    category: "Higher Secondary",
    difficulty: 3,
    minutes: 12,
    topics: ["number-theory", "modular-arithmetic"],
    statement: {
      en: "A clock has positions numbered 1 to 60 (not 1 to 12) with a single hand. It starts at position 1. In each jump, from position $n$ it moves to position $3n$; if $3n$ exceeds 60 it takes the remainder after dividing by 60 (a remainder of 0 means position 60). Counting the start as reached, how many positions can the hand never reach?",
      bn: "একটি ঘড়িতে 1 থেকে 60 নম্বরের অবস্থান আছে (1 থেকে 12 নয়) এবং একটি কাঁটা আছে। এটি 1 নম্বরে শুরু করে। প্রতি লাফে $n$ অবস্থান থেকে $3n$ অবস্থানে যায়; $3n$, 60 ছাড়ালে 60 দিয়ে ভাগের ভাগশেষ নেয় (ভাগশেষ 0 মানে 60 নম্বর অবস্থান)। শুরুর অবস্থানকে পৌঁছানো ধরে, কাঁটাটি কতটি অবস্থানে কখনো পৌঁছাতে পারবে না?",
    },
    answer: {
      value: "55",
      note: {
        en: "The orbit from 1 is $1 \\to 3 \\to 9 \\to 27 \\to 21 \\to 3$; only 5 positions are reachable, so $60-5=55$ are never reached.",
        bn: "1 থেকে কক্ষপথ: $1 \\to 3 \\to 9 \\to 27 \\to 21 \\to 3$; কেবল 5টি অবস্থানে পৌঁছায়, তাই $60-5=55$টিতে কখনো পৌঁছাবে না।",
      },
    },
    concept: {
      title: { en: "Orbits of multiplication mod m", bn: "মডিউলো m-এ গুণনের কক্ষপথ" },
      intro: {
        en: "Repeatedly multiplying modulo $m$ always eventually repeats a value, after which the sequence cycles forever. So the reachable set is a single finite orbit — trace it until it repeats, then count what is left out.",
        bn: "$m$ মডিউলোতে বারবার গুণ করলে একসময় একটি মান পুনরাবৃত্তি হয়, এরপর ক্রমটি চিরকাল চক্রাকারে ঘোরে। তাই পৌঁছানোর সেটটি একটি সসীম কক্ষপথ — পুনরাবৃত্তি পর্যন্ত অনুসরণ করো, তারপর বাদ পড়াগুলো গোনো।",
      },
      points: [
        { en: "The reachable positions are $1, 3, 3^2, 3^3, \\ldots \\pmod{60}$.", bn: "পৌঁছানোর অবস্থানগুলো $1, 3, 3^2, 3^3, \\ldots \\pmod{60}$।" },
        { en: "As soon as a value repeats, everything after is a cycle — no new positions appear.", bn: "একটি মান পুনরাবৃত্তি হলেই পরের সব চক্র — নতুন অবস্থান আসে না।" },
        { en: "Unreachable count $=60-$(size of the orbit).", bn: "অপৌঁছানো সংখ্যা $=60-$(কক্ষপথের আকার)।" },
      ],
      example: {
        en: "Starting at 1 with $\\times 3 \\pmod{7}$: $1 \\to 3 \\to 2 \\to 6 \\to 4 \\to 5 \\to 1$ — all 7 positions reached; the orbit has size 7.",
        bn: "$\\times 3 \\pmod{7}$-এ 1 থেকে শুরু: $1 \\to 3 \\to 2 \\to 6 \\to 4 \\to 5 \\to 1$ — 7টি অবস্থানই পৌঁছায়; কক্ষপথের আকার 7।",
      },
    },
    hints: [
      { en: "Don't look for a formula yet — just trace the hand: $1 \\to 3 \\to 9 \\to \\ldots$", bn: "এখনই সূত্র খুঁজো না — শুধু কাঁটাটি অনুসরণ করো: $1 \\to 3 \\to 9 \\to \\ldots$" },
      { en: "Keep multiplying by 3 and reducing mod 60. Watch for a value you have already seen.", bn: "3 দিয়ে গুণ করতে থাকো ও 60 মডিউলোতে কমাও। আগে দেখা কোনো মানের জন্য খেয়াল করো।" },
      { en: "Once a value repeats, the rest is a loop — stop and list the distinct positions.", bn: "একটি মান পুনরাবৃত্তি হলেই বাকিটা লুপ — থামো এবং ভিন্ন অবস্থানগুলো তালিকাভুক্ত করো।" },
      { en: "Count the distinct reached positions, then subtract from 60. (Remember remainder 0 means position 60.)", bn: "ভিন্নভাবে পৌঁছানো অবস্থান গোনো, তারপর 60 থেকে বিয়োগ করো। (মনে রাখো ভাগশেষ 0 মানে 60 নম্বর।)" },
    ],
    solution: {
      steps: [
        { title: { en: "Trace the orbit", bn: "কক্ষপথ অনুসরণ করো" }, body: { en: "$1 \\to 3 \\to 9 \\to 27 \\to 81 \\equiv 21 \\to 63 \\equiv 3$. The value 3 has appeared before, so the sequence now cycles.", bn: "$1 \\to 3 \\to 9 \\to 27 \\to 81 \\equiv 21 \\to 63 \\equiv 3$। 3 আগে এসেছে, তাই এখন ক্রমটি চক্রাকারে ঘোরে।" } },
        { title: { en: "List the reached positions", bn: "পৌঁছানো অবস্থান তালিকাভুক্ত করো" }, body: { en: "Reached: $\\{1, 3, 9, 27, 21\\}$ — that is 5 distinct positions.", bn: "পৌঁছায়: $\\{1, 3, 9, 27, 21\\}$ — অর্থাৎ 5টি ভিন্ন অবস্থান।" } },
        { title: { en: "Count the misses", bn: "বাদ পড়াগুলো গোনো" }, body: { en: "Of the 60 positions, $60 - 5 = 55$ are never reached.", bn: "60টি অবস্থানের মধ্যে $60 - 5 = 55$টিতে কখনো পৌঁছাবে না।" } },
      ],
      finalAnswer: { en: "$55$ positions.", bn: "$55$টি অবস্থান।" },
    },
    pitfalls: [
      { en: "Assuming every position eventually appears — the orbit may be very small.", bn: "ধরে নেওয়া সব অবস্থান একসময় আসবে — কক্ষপথ অনেক ছোট হতে পারে।" },
      { en: "Forgetting that a remainder of 0 means position 60.", bn: "ভাগশেষ 0 মানে 60 নম্বর অবস্থান — ভুলে যাওয়া।" },
      { en: "Not counting the starting position 1.", bn: "শুরুর 1 অবস্থান না গোনা।" },
    ],
    transfer: {
      problem: { en: "Positions 1 to 10, start at 1, each jump $\\times 3 \\pmod{10}$ (remainder 0 means 10). How many positions are never reached?", bn: "1 থেকে 10 অবস্থান, 1-এ শুরু, প্রতি লাফে $\\times 3 \\pmod{10}$ (ভাগশেষ 0 মানে 10)। কতটি অবস্থানে কখনো পৌঁছাবে না?" },
      answer: { en: "$6$ (reached $\\{1,3,9,7\\}$)", bn: "$6$টি (পৌঁছায় $\\{1,3,9,7\\}$)" },
    },
    verified: true,
  },

  {
    id: "chattogram-hs-6",
    year: 2026,
    roundId: "chattogram",
    problemNo: 6,
    category: "Higher Secondary",
    difficulty: 3,
    minutes: 14,
    topics: ["number-theory", "divisors"],
    statement: {
      en: "Let $\\tau(n)$ denote the number of positive divisors of $n$. Find the sum of all positive integers $n < 400$ that satisfy $\\sqrt{n} = \\tau(n)$.",
      bn: "$\\tau(n)$ দ্বারা $n$-এর ধনাত্মক উৎপাদকের সংখ্যা বোঝালে, $\\sqrt{n} = \\tau(n)$ সন্তুষ্ট করে এমন সব ধনাত্মক পূর্ণসংখ্যা $n < 400$-এর যোগফল নির্ণয় করো।",
    },
    answer: {
      value: "10",
      note: {
        en: "Only $n=1$ ($\\sqrt1=1=\\tau(1)$) and $n=9$ ($\\sqrt9=3=\\tau(9)$) work; sum $=1+9=10$.",
        bn: "কেবল $n=1$ ($\\sqrt1=1=\\tau(1)$) এবং $n=9$ ($\\sqrt9=3=\\tau(9)$) কাজ করে; যোগফল $=1+9=10$।",
      },
    },
    concept: {
      title: { en: "The divisor-count function $\\tau(n)$", bn: "উৎপাদক-গণনা ফাংশন $\\tau(n)$" },
      intro: {
        en: "$\\tau(n)$ counts divisors. Because $\\tau(n)$ is a whole number, the equation $\\sqrt n=\\tau(n)$ forces $\\sqrt n$ to be a whole number, so $n$ must be a perfect square. That slashes the search enormously.",
        bn: "$\\tau(n)$ উৎপাদক গোনে। যেহেতু $\\tau(n)$ অখণ্ড সংখ্যা, সমীকরণ $\\sqrt n=\\tau(n)$ বাধ্য করে $\\sqrt n$-কে অখণ্ড হতে, তাই $n$ অবশ্যই পূর্ণবর্গ। এটি অনুসন্ধানকে ব্যাপকভাবে কমিয়ে দেয়।",
      },
      points: [
        { en: "If $n = p_1^{e_1}\\cdots p_k^{e_k}$ then $\\tau(n)=(e_1+1)(e_2+1)\\cdots(e_k+1)$.", bn: "যদি $n = p_1^{e_1}\\cdots p_k^{e_k}$ হয় তবে $\\tau(n)=(e_1+1)(e_2+1)\\cdots(e_k+1)$।" },
        { en: "$\\sqrt n = \\tau(n)$ integer $\\Rightarrow n=m^2$ for some $m$, and the equation becomes $\\tau(m^2)=m$.", bn: "$\\sqrt n = \\tau(n)$ অখণ্ড $\\Rightarrow$ কোনো $m$-এর জন্য $n=m^2$, এবং সমীকরণ হয় $\\tau(m^2)=m$।" },
        { en: "Since $n<400$, we have $m\\le 19$ — a short finite check.", bn: "$n<400$ বলে $m\\le 19$ — ছোট সসীম পরীক্ষা।" },
      ],
      example: {
        en: "$n=9=3^2$: $\\tau(9)=3$ and $\\sqrt9=3$ — it works.",
        bn: "$n=9=3^2$: $\\tau(9)=3$ এবং $\\sqrt9=3$ — এটি কাজ করে।",
      },
    },
    hints: [
      { en: "$\\sqrt n$ must be an integer (it equals $\\tau(n)$). What does that tell you about $n$?", bn: "$\\sqrt n$ অবশ্যই অখণ্ড (এটি $\\tau(n)$-এর সমান)। এটি $n$ সম্পর্কে কী বলে?" },
      { en: "So $n=m^2$. Rewrite the condition as $\\tau(m^2)=m$.", bn: "তাই $n=m^2$। শর্তটি লেখো $\\tau(m^2)=m$।" },
      { en: "Because $n<400$, $m\\le 19$. Test $m=1,2,\\ldots,19$.", bn: "$n<400$ বলে $m\\le 19$। $m=1,2,\\ldots,19$ পরীক্ষা করো।" },
      { en: "Only $m=1$ and $m=3$ satisfy $\\tau(m^2)=m$; their $n$ are $1$ and $9$.", bn: "কেবল $m=1$ ও $m=3$, $\\tau(m^2)=m$ সন্তুষ্ট করে; তাদের $n$ হলো $1$ ও $9$।" },
    ],
    solution: {
      steps: [
        { title: { en: "Force a perfect square", bn: "পূর্ণবর্গ বাধ্য করো" }, body: { en: "$\\tau(n)$ is an integer, so $\\sqrt n$ is an integer; write $n=m^2$.", bn: "$\\tau(n)$ অখণ্ড, তাই $\\sqrt n$ অখণ্ড; লেখো $n=m^2$।" } },
        { title: { en: "Reformulate", bn: "পুনর্গঠন" }, body: { en: "The condition $\\sqrt n=\\tau(n)$ becomes $m=\\tau(m^2)$. Also $n<400 \\Rightarrow m \\le 19$.", bn: "শর্ত $\\sqrt n=\\tau(n)$ হয় $m=\\tau(m^2)$। এছাড়া $n<400 \\Rightarrow m \\le 19$।" } },
        { title: { en: "Check small m", bn: "ছোট m পরীক্ষা" }, body: { en: "$m=1$: $\\tau(1)=1$ ✓. $m=2$: $\\tau(4)=3\\ne2$. $m=3$: $\\tau(9)=3$ ✓. $m=4$: $\\tau(16)=5\\ne4$. For all $m\\ge 4$, $\\tau(m^2)$ is too small to equal $m$ (e.g. $m=6$: $\\tau(36)=9\\ne6$), and none work.", bn: "$m=1$: $\\tau(1)=1$ ✓। $m=2$: $\\tau(4)=3\\ne2$। $m=3$: $\\tau(9)=3$ ✓। $m=4$: $\\tau(16)=5\\ne4$। সব $m\\ge 4$-এর জন্য $\\tau(m^2)$, $m$-এর সমান হতে পারে না (যেমন $m=6$: $\\tau(36)=9\\ne6$), কোনোটি কাজ করে না।" } },
        { title: { en: "Sum the answers", bn: "উত্তরগুলোর যোগফল" }, body: { en: "$n\\in\\{1,9\\}$, so the sum is $1+9=10$.", bn: "$n\\in\\{1,9\\}$, তাই যোগফল $1+9=10$।" } },
      ],
      finalAnswer: { en: "$10$", bn: "$10$" },
    },
    pitfalls: [
      { en: "Forgetting $n=1$ (where $\\tau(1)=1$).", bn: "$n=1$ ভুলে যাওয়া (যেখানে $\\tau(1)=1$)।" },
      { en: "Not realizing $n$ must be a perfect square.", bn: "$n$ অবশ্যই পূর্ণবর্গ — এটি না বোঝা।" },
    ],
    transfer: {
      problem: { en: "What is the smallest positive integer with exactly 5 positive divisors?", bn: "ঠিক 5টি ধনাত্মক উৎপাদক আছে এমন ক্ষুদ্রতম ধনাত্মক পূর্ণসংখ্যা কত?" },
      answer: { en: "16 (since $\\tau(p^4)=5$, smallest is $2^4$)", bn: "16 (যেহেতু $\\tau(p^4)=5$, ক্ষুদ্রতম $2^4$)" },
    },
    verified: true,
  },
  {
    id: "chattogram-hs-7",
    year: 2026,
    roundId: "chattogram",
    problemNo: 7,
    category: "Higher Secondary",
    difficulty: 5,
    minutes: 20,
    topics: ["geometry", "angle-chasing"],
    statement: {
      en: "In quadrilateral $ABCD$, $\\angle BCA = 30^\\circ$, $\\angle ACD = 10^\\circ$, and $\\angle ADB = \\angle BDC = 60^\\circ$. Find $\\angle ABD$.",
      bn: "চতুর্ভুজ $ABCD$-এ $\\angle BCA = 30^\\circ$, $\\angle ACD = 10^\\circ$, এবং $\\angle ADB = \\angle BDC = 60^\\circ$। $\\angle ABD$ নির্ণয় করো।",
    },
    answer: {
      value: "20°",
      note: {
        en: "$\\angle ABD = 20^\\circ$, found by angle chasing in triangles $BCD$ and $ACD$, then the Law of Sines in triangle $ABD$.",
        bn: "$\\angle ABD = 20^\\circ$, ত্রিভুজ $BCD$ ও $ACD$-এ কোণ-শিকার করে, তারপর ত্রিভুজ $ABD$-এ সাইন সূত্র দিয়ে পাওয়া যায়।",
      },
    },
    concept: {
      title: { en: "When angle chasing stalls: the Law of Sines rescue", bn: "কোণ-শিকার আটকে গেলে: সাইন সূত্রের উদ্ধার" },
      intro: {
        en: "Some angle problems cannot be solved by adding angles alone: the data fix side lengths, not just angles. The rigorous tool is the Law of Sines - turn a guess for the angle into an equation and verify it.",
        bn: "কিছু কোণ-সমস্যা কেবল কোণ যোগ করে সমাধান হয় না: তথ্য বাহুর দৈর্ঘ্য নির্ধারণ করে, শুধু কোণ নয়। নির্ভরযোগ্য হাতিয়ার সাইন সূত্র - কোণের একটি অনুমানকে সমীকরণে রূপ দিয়ে যাচাই করা।",
      },
      points: [
        { en: "First harvest every angle you can from the given triangles.", bn: "প্রথমে প্রদত্ত ত্রিভুজগুলো থেকে যত কোণ পাওয়া যায় সব সংগ্রহ করো।" },
        { en: "The figure is rigid up to scale, so set one convenient length to 1.", bn: "চিত্রটি স্কেল পর্যন্ত অনড়, তাই একটি সুবিধাজনক দৈর্ঘ্য 1 ধরো।" },
        { en: "Law of Sines: in a triangle, $\\dfrac{a}{\\sin A}=\\dfrac{b}{\\sin B}$ (sides opposite the angles).", bn: "সাইন সূত্র: ত্রিভুজে $\\dfrac{a}{\\sin A}=\\dfrac{b}{\\sin B}$ (কোণের বিপরীত বাহু)।" },
      ],
      example: {
        en: "If you suspect the answer is $20^\\circ$, plug it into the Law of Sines equation; if both sides agree (using $\\sin 100^\\circ=\\sin 80^\\circ$), it is proven.",
        bn: "যদি সন্দেহ করো উত্তর $20^\\circ$, এটি সাইন সূত্রের সমীকরণে বসাও; উভয় পক্ষ মিললে ($\\sin 100^\\circ=\\sin 80^\\circ$ ব্যবহার করে) প্রমাণ হয়ে যায়।",
      },
    },
    hints: [
      { en: "Find $\\angle BCD$ and $\\angle CDA$ first: $\\angle BCD=\\angle BCA+\\angle ACD$ and $\\angle CDA=\\angle ADB+\\angle BDC$.", bn: "প্রথমে $\\angle BCD$ ও $\\angle CDA$ বের করো: $\\angle BCD=\\angle BCA+\\angle ACD$ এবং $\\angle CDA=\\angle ADB+\\angle BDC$।" },
      { en: "In triangle $BCD$ get $\\angle CBD=80^\\circ$; in triangle $ACD$ get $\\angle CAD=50^\\circ$.", bn: "ত্রিভুজ $BCD$-এ পাও $\\angle CBD=80^\\circ$; ত্রিভুজ $ACD$-এ পাও $\\angle CAD=50^\\circ$।" },
      { en: "Set $BD=1$ and use the Law of Sines to express $CD$, then $AD$.", bn: "$BD=1$ ধরে সাইন সূত্র দিয়ে $CD$, তারপর $AD$ প্রকাশ করো।" },
      { en: "In triangle $ABD$, $\\angle ADB=60^\\circ$. Let $x=\\angle ABD$; test $x=20^\\circ$ in the sine-rule ratio.", bn: "ত্রিভুজ $ABD$-এ $\\angle ADB=60^\\circ$। $x=\\angle ABD$ ধরে সাইন-সূত্রের অনুপাতে $x=20^\\circ$ পরীক্ষা করো।" },
    ],
    solution: {
      steps: [
        { title: { en: "Angle chase in BCD and ACD", bn: "BCD ও ACD-এ কোণ-শিকার" }, body: { en: "$\\angle BCD=30^\\circ+10^\\circ=40^\\circ$, so $\\angle CBD=80^\\circ$. Also $\\angle CDA=60^\\circ+60^\\circ=120^\\circ$, so $\\angle CAD=50^\\circ$.", bn: "$\\angle BCD=30^\\circ+10^\\circ=40^\\circ$, তাই $\\angle CBD=80^\\circ$। এছাড়া $\\angle CDA=60^\\circ+60^\\circ=120^\\circ$, তাই $\\angle CAD=50^\\circ$।" } },
        { title: { en: "Measure with the Law of Sines", bn: "সাইন সূত্রে পরিমাপ" }, body: { en: "Set $BD=1$; in $\\triangle BCD$, $CD=\\dfrac{\\sin 80^\\circ}{\\sin 40^\\circ}$; in $\\triangle ACD$, $AD=CD\\cdot\\dfrac{\\sin 10^\\circ}{\\sin 50^\\circ}$.", bn: "$BD=1$ ধরো; $\\triangle BCD$-এ $CD=\\dfrac{\\sin 80^\\circ}{\\sin 40^\\circ}$; $\\triangle ACD$-এ $AD=CD\\cdot\\dfrac{\\sin 10^\\circ}{\\sin 50^\\circ}$।" } },
        { title: { en: "Set up triangle ABD", bn: "ত্রিভুজ ABD সাজাও" }, body: { en: "In $\\triangle ABD$, $\\angle ADB=60^\\circ$. Let $x=\\angle ABD$, so $\\angle DAB=120^\\circ-x$. Then $\\dfrac{AD}{BD}=\\dfrac{\\sin x}{\\sin(120^\\circ-x)}$.", bn: "$\\triangle ABD$-এ $\\angle ADB=60^\\circ$। $x=\\angle ABD$ ধরে $\\angle DAB=120^\\circ-x$। তখন $\\dfrac{AD}{BD}=\\dfrac{\\sin x}{\\sin(120^\\circ-x)}$।" } },
        { title: { en: "Verify x = 20 degrees", bn: "x = 20 ডিগ্রি যাচাই" }, body: { en: "With $x=20^\\circ$ the right side is $\\dfrac{\\sin 20^\\circ}{\\sin 80^\\circ}$, which equals the left side $\\dfrac{\\sin 10^\\circ\\sin 80^\\circ}{\\sin 50^\\circ\\sin 40^\\circ}$ (standard sine identity). Hence $x=20^\\circ$.", bn: "$x=20^\\circ$ হলে ডান পক্ষ $\\dfrac{\\sin 20^\\circ}{\\sin 80^\\circ}$, যা বাম পক্ষ $\\dfrac{\\sin 10^\\circ\\sin 80^\\circ}{\\sin 50^\\circ\\sin 40^\\circ}$-এর সমান (প্রমিত সাইন অভেদ)। অতএব $x=20^\\circ$।" } },
      ],
      finalAnswer: { en: "$\\angle ABD = 20^\\circ$", bn: "$\\angle ABD = 20^\\circ$" },
    },
    pitfalls: [
      { en: "Expecting a pure angle-addition solution; this needs metric input.", bn: "শুধু কোণ-যোগে সমাধান আশা করা; এখানে মেট্রিক তথ্য দরকার।" },
      { en: "Pairing the wrong side with the wrong angle in the Law of Sines.", bn: "সাইন সূত্রে ভুল বাহুকে ভুল কোণের সাথে জোড়া দেওয়া।" },
    ],
    transfer: {
      problem: { en: "In triangle $BCD$ with $\\angle B=80^\\circ$, $\\angle C=40^\\circ$, $\\angle D=60^\\circ$, which side is longest?", bn: "$\\angle B=80^\\circ$, $\\angle C=40^\\circ$, $\\angle D=60^\\circ$ ত্রিভুজ $BCD$-এ কোন বাহুটি দীর্ঘতম?" },
      answer: { en: "$CD$ (opposite the largest angle $80^\\circ$)", bn: "$CD$ (বৃহত্তম কোণ $80^\\circ$-এর বিপরীত বাহু)" },
    },
    verified: true,
  },
  {
    id: "chattogram-hs-8",
    year: 2026,
    roundId: "chattogram",
    problemNo: 8,
    category: "Higher Secondary",
    difficulty: 4,
    minutes: 16,
    topics: ["geometry", "coordinates"],
    statement: {
      en: "$ABCD$ is a square with an inscribed circle touching $AB, BC, CD, DA$ at $E, F, G, H$ respectively. A point $P$ is taken on side $AD$. The line through $F$ parallel to $CP$ meets line $BA$ at $K$. Let $O$ be the center of the incircle. Find $\\angle KOP$.",
      bn: "$ABCD$ একটি বর্গ যার অন্তর্লিখিত বৃত্ত $AB, BC, CD, DA$-কে যথাক্রমে $E, F, G, H$-এ স্পর্শ করে। $AD$ বাহুতে একটি বিন্দু $P$ নেওয়া হলো। $F$ দিয়ে $CP$-এর সমান্তরাল রেখা $BA$ রেখাকে $K$-এ ছেদ করে। $O$ বৃত্তের কেন্দ্র হলে $\\angle KOP$ নির্ণয় করো।",
    },
    answer: {
      value: "45°",
      note: {
        en: "$\\angle KOP=45^\\circ$, independent of the position of $P$ on $AD$.",
        bn: "$\\angle KOP=45^\\circ$, যা $AD$-এ $P$-এর অবস্থানের উপর নির্ভর করে না।",
      },
    },
    concept: {
      title: { en: "Coordinates tame slippery configurations", bn: "স্থানাঙ্ক জটিল চিত্রকে সহজ করে" },
      intro: {
        en: "When a problem contains an arbitrary point and asks for a fixed angle, the answer is independent of that point. Coordinates turn the construction into algebra and make that independence obvious.",
        bn: "সমস্যায় একটি স্বেচ্ছাচারী বিন্দু থাকলে এবং একটি নির্দিষ্ট কোণ চাইলে উত্তর সেই বিন্দুর উপর নির্ভর করে না। স্থানাঙ্ক নির্মাণকে বীজগণিতে রূপ দেয় ও এই স্বাধীনতা স্পষ্ট করে।",
      },
      points: [
        { en: "Place the center $O$ at the origin and give the square side 2, so the incircle is the unit circle.", bn: "$O$ কেন্দ্রকে মূলবিন্দুতে রাখো এবং বর্গের বাহু 2 ধরো, ফলে অন্তর্বৃত্ত একক বৃত্ত।" },
        { en: "Write $P=(-1,t)$ on $AD$. The parallel line through $F$ meets $AB$ at a point $K$ you can compute.", bn: "$AD$-এ $P=(-1,t)$ লেখো। $F$ দিয়ে সমান্তরাল রেখা $AB$-কে $K$-এ মেলে, যা হিসাব করা যায়।" },
        { en: "The angle between two vectors comes from $\\cos\\theta=\\dfrac{u\\cdot v}{|u||v|}$ (or $\\tan\\theta=\\dfrac{|u\\times v|}{u\\cdot v}$).", bn: "দুটি ভেক্টরের মধ্যবর্তী কোণ: $\\cos\\theta=\\dfrac{u\\cdot v}{|u||v|}$ (বা $\\tan\\theta=\\dfrac{|u\\times v|}{u\\cdot v}$)।" },
      ],
      example: {
        en: "Take $P=H=(-1,0)$: then $K=A=(-1,1)$, and $\\angle AOP=45^\\circ$ - a quick special case hinting at the general answer.",
        bn: "$P=H=(-1,0)$ নাও: তখন $K=A=(-1,1)$, এবং $\\angle AOP=45^\\circ$ - একটি দ্রুত বিশেষ ক্ষেত্র যা সাধারণ উত্তর ইঙ্গিত করে।",
      },
    },
    hints: [
      { en: "Put coordinates on the square: $O=(0,0)$, side 2, so $A=(-1,1)$, $B=(1,1)$, $C=(1,-1)$, $D=(-1,-1)$.", bn: "বর্গে স্থানাঙ্ক বসাও: $O=(0,0)$, বাহু 2, তাই $A=(-1,1)$, $B=(1,1)$, $C=(1,-1)$, $D=(-1,-1)$।" },
      { en: "Touch points: $E=(0,1)$, $F=(1,0)$, $G=(0,-1)$, $H=(-1,0)$. Write $P=(-1,t)$ on $AD$.", bn: "স্পর্শবিন্দু: $E=(0,1)$, $F=(1,0)$, $G=(0,-1)$, $H=(-1,0)$। $AD$-এ $P=(-1,t)$ লেখো।" },
      { en: "$CP$ direction is $P-C=(-2,t+1)$; the parallel through $F=(1,0)$ meets $y=1$ at $K=\\left(\\dfrac{t-1}{t+1},1\\right)$.", bn: "$CP$-এর দিক $P-C=(-2,t+1)$; $F=(1,0)$ দিয়ে সমান্তরাল রেখা $y=1$-এ $K=\\left(\\dfrac{t-1}{t+1},1\\right)$-এ মেলে।" },
      { en: "With $u=OP=(-1,t)$ and $v=OK$, $\\tan\\angle KOP=1$, so the angle is $45^\\circ$.", bn: "$u=OP=(-1,t)$ ও $v=OK$ সহ $\\tan\\angle KOP=1$, তাই কোণ $45^\\circ$।" },
    ],
    solution: {
      steps: [
        { title: { en: "Coordinates", bn: "স্থানাঙ্ক" }, body: { en: "$O=(0,0)$, $A=(-1,1)$, $B=(1,1)$, $C=(1,-1)$, $D=(-1,-1)$; touch points $E=(0,1)$, $F=(1,0)$, $G=(0,-1)$, $H=(-1,0)$; $P=(-1,t)$, $-1\\le t\\le 1$.", bn: "$O=(0,0)$, $A=(-1,1)$, $B=(1,1)$, $C=(1,-1)$, $D=(-1,-1)$; স্পর্শবিন্দু $E=(0,1)$, $F=(1,0)$, $G=(0,-1)$, $H=(-1,0)$; $P=(-1,t)$, $-1\\le t\\le 1$।" } },
        { title: { en: "Locate K", bn: "K নির্ণয়" }, body: { en: "$CP$ direction $=P-C=(-2,t+1)$. Through $F=(1,0)$: $(1-2s,\\,s(t+1))$. Setting $y=1$ gives $s=\\dfrac{1}{t+1}$, so $K=\\left(1-\\dfrac{2}{t+1},1\\right)=\\left(\\dfrac{t-1}{t+1},1\\right)$.", bn: "$CP$ দিক $=P-C=(-2,t+1)$। $F=(1,0)$ দিয়ে: $(1-2s,\\,s(t+1))$। $y=1$ বসালে $s=\\dfrac{1}{t+1}$, তাই $K=\\left(1-\\dfrac{2}{t+1},1\\right)=\\left(\\dfrac{t-1}{t+1},1\\right)$।" } },
        { title: { en: "Angle via vectors", bn: "ভেক্টরে কোণ" }, body: { en: "With $u=OP=(-1,t)$ and $v=OK=\\left(\\dfrac{t-1}{t+1},1\\right)$: $u\\cdot v=\\dfrac{t^2+1}{t+1}$ and $|u\\times v|=\\dfrac{t^2+1}{t+1}$, so $\\tan\\angle KOP=\\dfrac{|u\\times v|}{u\\cdot v}=1$.", bn: "$u=OP=(-1,t)$ ও $v=OK=\\left(\\dfrac{t-1}{t+1},1\\right)$ সহ: $u\\cdot v=\\dfrac{t^2+1}{t+1}$ এবং $|u\\times v|=\\dfrac{t^2+1}{t+1}$, তাই $\\tan\\angle KOP=\\dfrac{|u\\times v|}{u\\cdot v}=1$।" } },
        { title: { en: "Conclude", bn: "সিদ্ধান্ত" }, body: { en: "Thus $\\angle KOP=45^\\circ$ for every position of $P$.", bn: "সুতরাং $P$-এর যেকোনো অবস্থানের জন্য $\\angle KOP=45^\\circ$।" } },
      ],
      finalAnswer: { en: "$\\angle KOP=45^\\circ$", bn: "$\\angle KOP=45^\\circ$" },
    },
    pitfalls: [
      { en: "Hunting a synthetic proof under time pressure when coordinates finish it quickly.", bn: "সময়ের চাপে সিন্থেটিক প্রমাণ খোঁজা, অথচ স্থানাঙ্ক দ্রুত শেষ করে।" },
      { en: "Sign errors in the vectors; check $u\\times v$ carefully.", bn: "ভেক্টরে চিহ্নের ভুল; $u\\times v$ সাবধানে দেখো।" },
    ],
    transfer: {
      problem: { en: "In the same square (side 2, incircle centered at $O$), what is the radius of the incircle?", bn: "একই বর্গে (বাহু 2, কেন্দ্র $O$), অন্তর্বৃত্তের ব্যাসার্ধ কত?" },
      answer: { en: "$1$", bn: "$1$" },
    },
    verified: true,
  },
];
