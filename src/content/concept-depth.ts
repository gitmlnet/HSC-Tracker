import type { ConceptBlock } from "./types";

export const conceptExtras: Record<string, Partial<ConceptBlock>> = {
  "chattogram-hs-1": {
    "depth": 2,
    "prereq": [
      {
        "en": "Expanding brackets",
        "bn": "বন্ধনী বিস্তার"
      },
      {
        "en": "Sum of squares",
        "bn": "বর্গের যোগফল"
      }
    ],
    "why": [
      {
        "en": "Expand $(a+b+c)^2=a^2+b^2+c^2+2(ab+bc+ca)$. The cross terms are exactly twice the pairwise sum, so knowing two of the three sums gives the third.",
        "bn": "$(a+b+c)^2=a^2+b^2+c^2+2(ab+bc+ca)$ বিস্তার করো। মিশ্র পদগুলো ঠিক জোড়া গুণফলের যোগফলের দ্বিগুণ, তাই তিনটির মধ্যে দুটি জানা থাকলে তৃতীয়টি পাওয়া যায়।"
      }
    ]
  },
  "chattogram-hs-2": {
    "depth": 3,
    "prereq": [
      {
        "en": "Prime factorization",
        "bn": "মৌলিক উৎপাদকে ভাঙা"
      },
      {
        "en": "Exponents",
        "bn": "ঘাত"
      }
    ],
    "why": [
      {
        "en": "Write $n=2^a\\cdot3^b\\cdots$. Dividing by $2$ lowers only $a$ by $1$; dividing by $3$ lowers only $b$ by $1$.",
        "bn": "$n=2^a\\cdot3^b\\cdots$ লেখো। $2$ দিয়ে ভাগ করলে কেবল $a$ এক কমে; $3$ দিয়ে ভাগ করলে কেবল $b$ এক কমে।"
      },
      {
        "en": "$n/2$ is a square exactly when all its exponents are even: $a-1$ even, and $b,\\ldots$ even.",
        "bn": "$n/2$ পূর্ণবর্গ হয় ঠিক যখন এর সব ঘাত জোড়: $a-1$ জোড়, এবং $b,\\ldots$ জোড়।"
      },
      {
        "en": "$n/3$ is a cube exactly when all its exponents are multiples of $3$: $b-1$ a multiple of $3$, and $a,\\ldots$ multiples of $3$. The least $n$ uses the smallest exponents meeting all of this.",
        "bn": "$n/3$ পূর্ণঘন হয় ঠিক যখন এর সব ঘাত $3$-এর গুণিতক: $b-1$ তিনের গুণিতক, এবং $a,\\ldots$ তিনের গুণিতক। সবচেয়ে ছোট $n$ হয় সেই ক্ষুদ্রতম ঘাতগুলো দিয়ে যা সব শর্ত মেনে চলে।"
      }
    ],
    "ifNew": [
      {
        "en": "Every integer factors uniquely into primes: $n=2^a\\cdot3^b\\cdot5^c\\cdots$.",
        "bn": "প্রতিটি পূর্ণসংখ্যা মৌলিক সংখ্যায় অনন্যভাবে ভাঙা যায়: $n=2^a\\cdot3^b\\cdot5^c\\cdots$।"
      },
      {
        "en": "A perfect square has every exponent even; a perfect cube has every exponent a multiple of $3$.",
        "bn": "পূর্ণবর্গের প্রতিটি ঘাত জোড়; পূর্ণঘনের প্রতিটি ঘাত $3$-এর গুণিতক।"
      },
      {
        "en": "Dividing by a prime lowers that prime's exponent by $1$ and leaves the others alone.",
        "bn": "কোনো মৌলিক দিয়ে ভাগ করলে সেই মৌলিকের ঘাত এক কমে, বাকিগুলো অপরিবর্তিত থাকে।"
      }
    ],
    "check": {
      "q": {
        "en": "$n/2$ is a square and $n/3$ is a cube. What is the smallest $n$?",
        "bn": "$n/2$ পূর্ণবর্গ এবং $n/3$ পূর্ণঘন। সবচেয়ে ছোট $n$ কত?"
      },
      "options": [
        {
          "en": "$648$",
          "bn": "$648$"
        },
        {
          "en": "$216$",
          "bn": "$216$"
        },
        {
          "en": "$1296$",
          "bn": "$1296$"
        }
      ],
      "answer": 0,
      "explain": {
        "en": "With $n=2^a3^b$: $n/2$ square gives $a$ odd, $b$ even; $n/3$ cube gives $a\\equiv0$, $b\\equiv1\\pmod3$. Least: $a=3$, $b=4$, so $n=2^3\\cdot3^4=648$.",
        "bn": "$n=2^a3^b$ নিলে: $n/2$ বর্গ ⇒ $a$ বিজোড়, $b$ জোড়; $n/3$ ঘন ⇒ $a\\equiv0$, $b\\equiv1\\pmod3$। ক্ষুদ্রতম: $a=3$, $b=4$, তাই $n=2^3\\cdot3^4=648$।"
      }
    },
    "formal": {
      "en": "For $n=\\prod p^{a_p}$: $n/2$ square means $a_2$ odd and other $a_p$ even; $n/3$ cube means $a_3\\equiv1$ and other $a_p\\equiv0\\pmod3$.",
      "bn": "$n=\\prod p^{a_p}$-এর জন্য: $n/2$ বর্গ ⇒ $a_2$ বিজোড় ও অন্য $a_p$ জোড়; $n/3$ ঘন ⇒ $a_3\\equiv1$ ও অন্য $a_p\\equiv0\\pmod3$।"
    }
  },
  "chattogram-hs-4": {
    "depth": 2,
    "prereq": [
      {
        "en": "Divisors",
        "bn": "উৎপাদক"
      },
      {
        "en": "Factoring",
        "bn": "উৎপাদকে ভাঙা"
      }
    ],
    "why": [
      {
        "en": "Rearrange the constraint into a product: $(x-a)(y-b)=ab$. Each factor is now a divisor of $ab$, so listing divisor pairs lists every solution.",
        "bn": "শর্তটিকে গুণফলে সাজাও: $(x-a)(y-b)=ab$। এখন প্রতিটি উৎপাদক $ab$-এর উৎপাদক, তাই উৎপাদক জোড়াগুলো তালিকাবদ্ধ করলেই সব সমাধান পাওয়া যায়।"
      }
    ]
  },
  "chattogram-hs-5": {
    "depth": 2,
    "prereq": [
      {
        "en": "Residues",
        "bn": "ভাগশেষ"
      },
      {
        "en": "Powers",
        "bn": "ঘাত"
      }
    ],
    "why": [
      {
        "en": "There are only $m$ residues, so $x,x^2,x^3,\\ldots$ must repeat within $m+1$ steps. After the first repeat it cycles, so the reachable set is one finite orbit.",
        "bn": "কেবল $m$টি ভাগশেষ আছে, তাই $x,x^2,x^3,\\ldots$ অবশ্যই $m+1$ ধাপের মধ্যে পুনরাবৃত্ত হবে। প্রথম পুনরাবৃত্তির পর এটি চক্রাকারে ঘোরে, তাই নাগালের সেট একটি সসীম কক্ষপথ।"
      }
    ]
  },
  "chattogram-hs-6": {
    "depth": 3,
    "prereq": [
      {
        "en": "Prime factorization",
        "bn": "মৌলিক উৎপাদকে ভাঙা"
      },
      {
        "en": "Perfect square",
        "bn": "পূর্ণবর্গ"
      }
    ],
    "why": [
      {
        "en": "Write $n=p_1^{a_1}\\cdots p_r^{a_r}$. A divisor chooses, independently, an exponent from $0$ to $a_i$ for each prime.",
        "bn": "$n=p_1^{a_1}\\cdots p_r^{a_r}$ লেখো। একটি উৎপাদক প্রতিটি মৌলিকের জন্য স্বাধীনভাবে $0$ থেকে $a_i$ পর্যন্ত একটি ঘাত বেছে নেয়।"
      },
      {
        "en": "So the number of divisors is $(a_1+1)(a_2+1)\\cdots(a_r+1)$.",
        "bn": "তাই উৎপাদকের সংখ্যা $(a_1+1)(a_2+1)\\cdots(a_r+1)$।"
      },
      {
        "en": "Here $\\tau(n)=\\sqrt n$, and $\\tau(n)$ is a whole number, so $\\sqrt n$ is a whole number: $n$ is a perfect square. Testing the squares below $400$ is then quick.",
        "bn": "এখানে $\\tau(n)=\\sqrt n$, এবং $\\tau(n)$ পূর্ণসংখ্যা, তাই $\\sqrt n$-ও পূর্ণসংখ্যা: $n$ পূর্ণবর্গ। তখন $400$-এর নিচের বর্গগুলো যাচাই করা দ্রুত।"
      }
    ],
    "ifNew": [
      {
        "en": "Every integer is a product of primes: $n=2^a\\cdot3^b\\cdot5^c\\cdots$.",
        "bn": "প্রতিটি পূর্ণসংখ্যা মৌলিকের গুণফল: $n=2^a\\cdot3^b\\cdot5^c\\cdots$।"
      },
      {
        "en": "A perfect square has every exponent even; its square root halves each exponent.",
        "bn": "পূর্ণবর্গের প্রতিটি ঘাত জোড়; তার বর্গমূল প্রতিটি ঘাত অর্ধেক করে।"
      },
      {
        "en": "For $n=p^a$ the divisors are $1,p,\\ldots,p^a$, so $\\tau(n)=a+1$.",
        "bn": "$n=p^a$-এর উৎপাদক $1,p,\\ldots,p^a$, তাই $\\tau(n)=a+1$।"
      }
    ],
    "check": {
      "q": {
        "en": "What is $\\tau(12)$?",
        "bn": "$\\tau(12)$ কত?"
      },
      "options": [
        {
          "en": "$6$",
          "bn": "$6$"
        },
        {
          "en": "$4$",
          "bn": "$4$"
        },
        {
          "en": "$12$",
          "bn": "$12$"
        }
      ],
      "answer": 0,
      "explain": {
        "en": "$12=2^2\\cdot3^1$, so $\\tau(12)=(2+1)(1+1)=6$.",
        "bn": "$12=2^2\\cdot3^1$, তাই $\\tau(12)=(2+1)(1+1)=6$।"
      }
    },
    "formal": {
      "en": "$\\tau\\big(\\prod p_i^{a_i}\\big)=\\prod(a_i+1)$.",
      "bn": "$\\tau\\big(\\prod p_i^{a_i}\\big)=\\prod(a_i+1)$।"
    }
  },
  "chattogram-hs-7": {
    "depth": 2,
    "prereq": [
      {
        "en": "Sine rule",
        "bn": "সাইন সূত্র"
      },
      {
        "en": "Triangle angles",
        "bn": "ত্রিভুজের কোণ"
      }
    ],
    "why": [
      {
        "en": "If the data fix the angles, then side / $\\sin(\\text{angle})$ is the same ratio for all three sides. Guessing an angle and checking that equality either confirms it or rules it out.",
        "bn": "যদি উপাত্ত কোণগুলো নির্ধারণ করে, তবে বাহু / $\\sin(\\text{কোণ})$ অনুপাত তিন বাহুর জন্যই একই। একটি কোণ অনুমান করে সেই সমতা যাচাই করলে সেটি নিশ্চিত হয় বা বাতিল হয়।"
      }
    ]
  },
  "chattogram-hs-8": {
    "depth": 2,
    "prereq": [
      {
        "en": "Coordinates",
        "bn": "স্থানাঙ্ক"
      },
      {
        "en": "Distance",
        "bn": "দূরত্ব"
      }
    ],
    "why": [
      {
        "en": "A result that never mentions the arbitrary point cannot depend on it. Choose coordinates for the special configuration and compute; the answer is independent of the choice.",
        "bn": "যে ফলাফলে অনির্দিষ্ট বিন্দুর উল্লেখ নেই, তা তার উপর নির্ভর করতে পারে না। বিশেষ বিন্যাসের জন্য স্থানাঙ্ক বেছে নিয়ে হিসাব করো; উত্তর পছন্দের উপর নির্ভর করে না।"
      }
    ]
  },
  "dhaka-hs-1": {
    "depth": 2,
    "prereq": [
      {
        "en": "Residues mod 3",
        "bn": "৩-এর ভাগশেষ"
      },
      {
        "en": "Primes",
        "bn": "মৌলিক সংখ্যা"
      }
    ],
    "why": [
      {
        "en": "Among three numbers spaced by $2$, exactly one is divisible by $3$. If all three are prime, that one must be $3$ itself, which pins the whole cluster.",
        "bn": "$2$ ব্যবধানে থাকা তিনটি সংখ্যার মধ্যে ঠিক একটি $3$ দ্বারা বিভাজ্য। তিনটিই মৌলিক হলে সেটি অবশ্যই $3$ হবে, যা পুরো গুচ্ছকে নির্ধারণ করে।"
      }
    ]
  },
  "dhaka-hs-2": {
    "depth": 2,
    "prereq": [
      {
        "en": "Colouring",
        "bn": "রঙ করা"
      },
      {
        "en": "Parity",
        "bn": "জোড়-বিজোড়"
      }
    ],
    "why": [
      {
        "en": "The $1\\times2$ and $2\\times1$ windows are the smallest test. Each forces its two cells to differ, and together they force a checkerboard colouring across the grid.",
        "bn": "$1\\times2$ ও $2\\times1$ জানালা সবচেয়ে ছোট পরীক্ষা। প্রতিটি তার দুই ঘরকে আলাদা হতে বাধ্য করে, এবং একসাথে পুরো গ্রিডে ছকবোর্ড রঙ চাপিয়ে দেয়।"
      }
    ]
  },
  "dhaka-hs-3": {
    "depth": 2,
    "prereq": [
      {
        "en": "Divisor count",
        "bn": "উৎপাদকসংখ্যা"
      },
      {
        "en": "Perfect square",
        "bn": "পূর্ণবর্গ"
      }
    ],
    "why": [
      {
        "en": "$\\tau(n)=\\sqrt n$ needs $\\sqrt n$ to be a whole number, so $n$ is a square. Then $n=d^2$ and $\\tau(d^2)$ is odd, which restricts $d$ sharply.",
        "bn": "$\\tau(n)=\\sqrt n$ হতে $\\sqrt n$ পূর্ণসংখ্যা দরকার, তাই $n$ পূর্ণবর্গ। তখন $n=d^2$ এবং $\\tau(d^2)$ বিজোড়, যা $d$-কে কঠোরভাবে সীমিত করে।"
      }
    ]
  },
  "dhaka-hs-4": {
    "depth": 2,
    "prereq": [
      {
        "en": "Digit sum",
        "bn": "অঙ্কের যোগফল"
      },
      {
        "en": "Rearrangement",
        "bn": "পুনর্বিন্যাস"
      }
    ],
    "why": [
      {
        "en": "Both numbers use the same digits, so their sum is divisible by $9$. Maximising the weighted difference is then a rearrangement inequality: pair large digits with large weights.",
        "bn": "দুটি সংখ্যাই একই অঙ্ক ব্যবহার করে, তাই তাদের যোগফল $9$ দ্বারা বিভাজ্য। ভারিত পার্থক্য সর্বাধিক করা তখন পুনর্বিন্যাস অসমতা: বড় অঙ্ককে বড় ওজনের সাথে জোড়া দাও।"
      }
    ]
  },
  "dhaka-hs-5": {
    "depth": 3,
    "prereq": [
      {
        "en": "gcd",
        "bn": "গসাগু"
      },
      {
        "en": "Euler's phi",
        "bn": "অয়লারের ফাই"
      }
    ],
    "why": [
      {
        "en": "Group the terms by the value $d=\\gcd(k,n)$. Each group contributes $d$ once per $k$ in it.",
        "bn": "$d=\\gcd(k,n)$ মান অনুযায়ী পদগুলো দল করো। প্রতিটি দল তার প্রতিটি $k$-এর জন্য একবার $d$ যোগ করে।"
      },
      {
        "en": "The $k$ with $\\gcd(k,n)=d$ are exactly $d\\cdot m$ with $\\gcd(m,n/d)=1$, so there are $\\varphi(n/d)$ of them.",
        "bn": "$\\gcd(k,n)=d$ হয় ঠিক $k=d\\cdot m$ যেখানে $\\gcd(m,n/d)=1$, তাই এমন $k$ আছে $\\varphi(n/d)$টি।"
      },
      {
        "en": "Therefore $\\sum_{k=1}^{n}\\gcd(k,n)=\\sum_{d\\mid n} d\\,\\varphi(n/d)$: only divisors of $n$ matter.",
        "bn": "তাই $\\sum_{k=1}^{n}\\gcd(k,n)=\\sum_{d\\mid n} d\\,\\varphi(n/d)$: কেবল $n$-এর উৎপাদকগুলোই গুরুত্বপূর্ণ।"
      }
    ],
    "ifNew": [
      {
        "en": "$\\gcd(k,n)$ is the largest number dividing both $k$ and $n$.",
        "bn": "$\\gcd(k,n)$ হলো $k$ ও $n$ উভয়কে ভাগ করা বৃহত্তম সংখ্যা।"
      },
      {
        "en": "$\\varphi(m)$ counts the numbers from $1$ to $m$ that are coprime to $m$.",
        "bn": "$\\varphi(m)$ হলো $1$ থেকে $m$ পর্যন্ত $m$-এর সাথে সহমৌলিক সংখ্যাগুলোর সংখ্যা।"
      },
      {
        "en": "If $\\gcd(k,n)=d$, write $k=dm$ and $n=d(n/d)$; then $\\gcd(m,n/d)=1$.",
        "bn": "যদি $\\gcd(k,n)=d$ হয়, $k=dm$ ও $n=d(n/d)$ লেখো; তখন $\\gcd(m,n/d)=1$।"
      }
    ],
    "check": {
      "q": {
        "en": "For $n=6$, how many $k$ in $1,\\ldots,6$ have $\\gcd(k,6)=2$?",
        "bn": "$n=6$-এর জন্য $1,\\ldots,6$-এর মধ্যে কতগুলো $k$-এর $\\gcd(k,6)=2$?"
      },
      "options": [
        {
          "en": "$2$",
          "bn": "$2$"
        },
        {
          "en": "$1$",
          "bn": "$1$"
        },
        {
          "en": "$3$",
          "bn": "$3$"
        }
      ],
      "answer": 0,
      "explain": {
        "en": "$\\gcd(k,6)=2$ means $k=2m$ with $\\gcd(m,3)=1$: $m=1,2$, so $k=2,4$ — two values, $\\varphi(3)=2$.",
        "bn": "$\\gcd(k,6)=2$ মানে $k=2m$ যেখানে $\\gcd(m,3)=1$: $m=1,2$, তাই $k=2,4$ — দুটি, $\\varphi(3)=2$।"
      }
    },
    "formal": {
      "en": "$\\sum_{k=1}^{n}\\gcd(k,n)=\\sum_{d\\mid n} d\\,\\varphi(n/d)$.",
      "bn": "$\\sum_{k=1}^{n}\\gcd(k,n)=\\sum_{d\\mid n} d\\,\\varphi(n/d)$।"
    }
  },
  "dhaka-hs-6": {
    "depth": 2,
    "prereq": [
      {
        "en": "Sine rule",
        "bn": "সাইন সূত্র"
      },
      {
        "en": "Angle chasing",
        "bn": "কোণ তাড়না"
      }
    ],
    "why": [
      {
        "en": "$R=\\dfrac{a}{2\\sin A}$ fixes $R$ as soon as one side and its opposite angle are known; the angle chase only finds $A$.",
        "bn": "$R=\\dfrac{a}{2\\sin A}$ একটি বাহু ও তার বিপরীত কোণ জানা থাকলেই $R$ নির্ধারণ করে; কোণ তাড়না কেবল $A$ বের করে।"
      }
    ]
  },
  "dhaka-hs-7": {
    "depth": 2,
    "prereq": [
      {
        "en": "Substitution",
        "bn": "প্রতিস্থাপন"
      },
      {
        "en": "Functional equations",
        "bn": "ফাংশনাল সমীকরণ"
      }
    ],
    "why": [
      {
        "en": "The substitution $a=\\frac{1}{1-x}$ is a bijection onto $\\mathbb{R}\\setminus\\{0\\}$; it turns the equation into d'Alembert's $f(a+y)+f(a-y)=2f(a)\\cos y$, whose solutions are cosines.",
        "bn": "$a=\\frac{1}{1-x}$ প্রতিস্থাপন $\\mathbb{R}\\setminus\\{0\\}$-এর উপর এক-এক; এটি সমীকরণকে ডি'আলেমবের $f(a+y)+f(a-y)=2f(a)\\cos y$-এ রূপ দেয়, যার সমাধান কোসাইন।"
      }
    ]
  },
  "dhaka-hs-8": {
    "depth": 2,
    "prereq": [
      {
        "en": "Coordinates",
        "bn": "স্থানাঙ্ক"
      },
      {
        "en": "Circumcircle",
        "bn": "পরিবৃত্ত"
      }
    ],
    "why": [
      {
        "en": "The answer is a fixed number while the triangle varies, so it is an invariant. Coordinates with the circumradius set to $1$ make that invariance visible in the algebra.",
        "bn": "ত্রিভুজ বদলালেও উত্তর একই সংখ্যা, তাই এটি একটি অপরিবর্তনীয় রাশি। পরিবৃত্তির ব্যাসার্ধ $1$ ধরে স্থানাঙ্ক নিলে এই অপরিবর্তনশীলতা বীজগণিতে স্পষ্ট হয়।"
      }
    ]
  },
  "national-hs-1": {
    "depth": 1,
    "prereq": [
      {
        "en": "Ratio",
        "bn": "অনুপাত"
      },
      {
        "en": "Substitution",
        "bn": "প্রতিস্থাপন"
      }
    ]
  },
  "national-hs-2": {
    "depth": 2,
    "prereq": [
      {
        "en": "Function symmetry",
        "bn": "ফাংশনের প্রতিসাম্য"
      },
      {
        "en": "Roots",
        "bn": "মূল"
      }
    ],
    "why": [
      {
        "en": "$f(1+x)=f(1-x)$ means the graph is unchanged by reflecting $x$ about $1$. So a root at $1+t$ forces a root at $1-t$, and the pair sums to $2$.",
        "bn": "$f(1+x)=f(1-x)$ মানে $1$-এর সাপেক্ষে $x$ প্রতিফলিত করলে গ্রাফ অপরিবর্তিত থাকে। তাই $1+t$-এ মূল থাকলে $1-t$-এও মূল থাকে, এবং জোড়ার যোগফল $2$।"
      }
    ]
  },
  "national-hs-3": {
    "depth": 3,
    "prereq": [
      {
        "en": "Inscribed angle",
        "bn": "অন্তর্লিখিত কোণ"
      },
      {
        "en": "Angle bisector",
        "bn": "কোণ সমদ্বিখণ্ডক"
      }
    ],
    "why": [
      {
        "en": "Let $M$ be the midpoint of the arc $AB$ not containing $C$. Equal arcs $AM$ and $MB$ subtend equal inscribed angles at $C$, so $\\angle ACM=\\angle MCB$.",
        "bn": "$C$ ধারণ করে না এমন চাপ $AB$-এর মধ্যবিন্দু $M$ ধরি। সমান চাপ $AM$ ও $MB$ $C$-তে সমান অন্তর্লিখিত কোণ উৎপন্ন করে, তাই $\\angle ACM=\\angle MCB$।"
      },
      {
        "en": "That makes $CM$ the internal angle bisector of $\\angle C$; conversely the bisector meets the circle again exactly at $M$.",
        "bn": "এতে $CM$, $\\angle C$-এর অন্তঃস্থ কোণ সমদ্বিখণ্ডক হয়; বিপরীতক্রমে সমদ্বিখণ্ডক বৃত্তকে আবার ঠিক $M$-এ মেলে।"
      },
      {
        "en": "So the construction is just 'intersect the bisector with the circle' — pure line-intersection, which coordinates handle cleanly.",
        "bn": "তাই নির্মাণটি শুধু 'সমদ্বিখণ্ডক ও বৃত্তের ছেদ' — নিছক রেখাছেদ, যা স্থানাঙ্কে সহজ।"
      }
    ],
    "ifNew": [
      {
        "en": "An inscribed angle equals half the arc it cuts off.",
        "bn": "অন্তর্লিখিত কোণ তার কাটা চাপের অর্ধেক।"
      },
      {
        "en": "Equal arcs give equal inscribed angles.",
        "bn": "সমান চাপ সমান অন্তর্লিখিত কোণ দেয়।"
      },
      {
        "en": "The internal angle bisector splits $\\angle C$ into two equal angles.",
        "bn": "অন্তঃস্থ কোণ সমদ্বিখণ্ডক $\\angle C$-কে দুই সমান কোণে ভাগ করে।"
      }
    ],
    "check": {
      "q": {
        "en": "$M$ is the midpoint of arc $AB$ not containing $C$. The line $CM$ is…",
        "bn": "$M$ হলো $C$ ধারণ করে না এমন চাপ $AB$-এর মধ্যবিন্দু। $CM$ রেখাটি…"
      },
      "options": [
        {
          "en": "the internal angle bisector of $\\angle C$",
          "bn": "$\\angle C$-এর অন্তঃস্থ কোণ সমদ্বিখণ্ডক"
        },
        {
          "en": "the median from $C$",
          "bn": "$C$ থেকে মধ্যমা"
        },
        {
          "en": "the altitude from $C$",
          "bn": "$C$ থেকে লম্ব"
        }
      ],
      "answer": 0,
      "explain": {
        "en": "Equal arcs $AM$ and $MB$ give $\\angle ACM=\\angle MCB$, so $CM$ bisects $\\angle C$.",
        "bn": "সমান চাপ $AM$ ও $MB$ থেকে $\\angle ACM=\\angle MCB$, তাই $CM$, $\\angle C$-কে সমদ্বিখণ্ডিত করে।"
      }
    },
    "formal": {
      "en": "If $M$ is the midpoint of arc $AB$ not containing $C$, then $CM$ is the internal angle bisector of $\\angle ACB$.",
      "bn": "যদি $M$ হয় $C$ ধারণ করে না এমন চাপ $AB$-এর মধ্যবিন্দু, তবে $CM$ হলো $\\angle ACB$-এর অন্তঃস্থ কোণ সমদ্বিখণ্ডক।"
    }
  },
  "national-hs-4": {
    "depth": 2,
    "prereq": [
      {
        "en": "Counting",
        "bn": "গণনা"
      },
      {
        "en": "Ordering",
        "bn": "ক্রম"
      }
    ],
    "why": [
      {
        "en": "Summing over pairs double-counts work; instead fix $k$ and count the pairs where $k$ is larger — that count depends only on $k$'s rank.",
        "bn": "জোড়ার উপর যোগ করলে কাজ দ্বিগুণ হয়; বরং $k$ স্থির করে গোনো কত জোড়ায় $k$ বড় — এই সংখ্যা কেবল $k$-এর ক্রমের উপর নির্ভর করে।"
      }
    ]
  },
  "national-hs-5": {
    "depth": 3,
    "prereq": [
      {
        "en": "Inscribed angle",
        "bn": "অন্তর্লিখিত কোণ"
      },
      {
        "en": "Thales",
        "bn": "থ্যালেস"
      }
    ],
    "why": [
      {
        "en": "$\\angle ACB$ is an inscribed angle; it equals half the arc $AB$ it cuts off.",
        "bn": "$\\angle ACB$ একটি অন্তর্লিখিত কোণ; এটি তার কাটা চাপ $AB$-এর অর্ধেক।"
      },
      {
        "en": "If $\\angle ACB=90^\\circ$, then arc $AB$ is $180^\\circ$ — a semicircle — so the chord $AB$ passes through the centre.",
        "bn": "যদি $\\angle ACB=90^\\circ$ হয়, তবে চাপ $AB$ হলো $180^\\circ$ — অর্ধবৃত্ত — তাই জ্যা $AB$ কেন্দ্র দিয়ে যায়।"
      },
      {
        "en": "That is Thales: a right angle at $C$ means $AB$ is a diameter, so the circumcentre is the midpoint of $AB$.",
        "bn": "এটাই থ্যালেস: $C$-তে সমকোণ মানে $AB$ ব্যাস, তাই পরিবৃত্তের কেন্দ্র $AB$-এর মধ্যবিন্দু।"
      }
    ],
    "ifNew": [
      {
        "en": "An inscribed angle is half the central angle on the same arc.",
        "bn": "একই চাপের উপর অন্তর্লিখিত কোণ কেন্দ্রীয় কোণের অর্ধেক।"
      },
      {
        "en": "A diameter cuts off a semicircle, an arc of $180^\\circ$.",
        "bn": "ব্যাস অর্ধবৃত্ত, অর্থাৎ $180^\\circ$ চাপ কাটে।"
      },
      {
        "en": "So any angle standing on a diameter is $90^\\circ$ (Thales), and conversely.",
        "bn": "তাই ব্যাসের উপর দাঁড়ানো যেকোনো কোণ $90^\\circ$ (থ্যালেস), এবং বিপরীতক্রমেও।"
      }
    ],
    "check": {
      "q": {
        "en": "A chord $AB$ subtends $90^\\circ$ at a point $C$ on the circle. What is $AB$?",
        "bn": "একটি জ্যা $AB$ বৃত্তের $C$ বিন্দুতে $90^\\circ$ কোণ উৎপন্ন করে। $AB$ কী?"
      },
      "options": [
        {
          "en": "a diameter",
          "bn": "একটি ব্যাস"
        },
        {
          "en": "a radius",
          "bn": "একটি ব্যাসার্ধ"
        },
        {
          "en": "a tangent",
          "bn": "একটি স্পর্শক"
        }
      ],
      "answer": 0,
      "explain": {
        "en": "$90^\\circ$ is half of $180^\\circ$, so arc $AB$ is a semicircle and $AB$ is a diameter.",
        "bn": "$90^\\circ$ হলো $180^\\circ$-এর অর্ধেক, তাই চাপ $AB$ অর্ধবৃত্ত এবং $AB$ ব্যাস।"
      }
    },
    "formal": {
      "en": "For $A,B,C$ on a circle, $\\angle ACB=90^\\circ\\iff AB$ is a diameter.",
      "bn": "বৃত্তের উপর $A,B,C$-এর জন্য $\\angle ACB=90^\\circ\\iff AB$ ব্যাস।"
    }
  },
  "national-hs-6": {
    "depth": 2,
    "prereq": [
      {
        "en": "Beta / Gamma",
        "bn": "বিটা / গামা"
      },
      {
        "en": "Integrals",
        "bn": "সমাকলন"
      }
    ],
    "why": [
      {
        "en": "The integral is exactly $B(a,b)$ with $a=n+1$, $b=\\frac32$; the Beta–Gamma identity turns it into a ratio of Gamma values.",
        "bn": "সমাকলনটি ঠিক $B(a,b)$ যেখানে $a=n+1$, $b=\\frac32$; বিটা–গামা অভেদ এটিকে গামা মানের অনুপাতে রূপ দেয়।"
      }
    ]
  },
  "national-hs-7": {
    "depth": 2,
    "prereq": [
      {
        "en": "Factorization",
        "bn": "উৎপাদকে ভাঙা"
      },
      {
        "en": "Coprime",
        "bn": "সহমৌলিক"
      }
    ],
    "why": [
      {
        "en": "A product of coprime integers that equals a prime power forces each factor to be a power of the same prime; the gcd condition then pins the exponents.",
        "bn": "সহমৌলিক পূর্ণসংখ্যার গুণফল যদি কোনো মৌলিকের ঘাত হয়, তবে প্রতিটি উৎপাদক সেই একই মৌলিকের ঘাত হতে বাধ্য; এরপর গসাগু শর্ত ঘাতগুলো নির্ধারণ করে।"
      }
    ]
  },
  "national-hs-8": {
    "depth": 2,
    "prereq": [
      {
        "en": "Sum of cubes",
        "bn": "ঘনকের যোগফল"
      },
      {
        "en": "gcd",
        "bn": "গসাগু"
      }
    ],
    "why": [
      {
        "en": "$a^3+b^3=(a+b)(a^2-ab+b^2)$. A product that is a prime power forces one factor to be small, and the gcd of the two factors divides $3\\gcd(a,b)$, which bounds it.",
        "bn": "$a^3+b^3=(a+b)(a^2-ab+b^2)$। গুণফল মৌলিকের ঘাত হলে একটি উৎপাদক ছোট হতে বাধ্য, এবং দুই উৎপাদকের গসাগু $3\\gcd(a,b)$-কে ভাগ করে, যা এটিকে সীমাবদ্ধ করে।"
      }
    ]
  },
  "national-hs-9": {
    "depth": 2,
    "prereq": [
      {
        "en": "Residues",
        "bn": "ভাগশেষ"
      },
      {
        "en": "Parity",
        "bn": "জোড়-বিজোড়"
      }
    ],
    "why": [
      {
        "en": "The claim is invariant, so test residues: modulo $5$ the differences are constrained, and modulo $2$ the total sum fixes the parity — together they force the conclusion.",
        "bn": "দাবিটি অপরিবর্তনশীল, তাই ভাগশেষ পরীক্ষা করো: মড $5$-এ পার্থক্য সীমিত, আর মড $2$-এ মোট যোগফল জোড়-বিজোড় নির্ধারণ করে — একসাথে সিদ্ধান্ত চাপিয়ে দেয়।"
      }
    ]
  },
  "national-hs-10": {
    "depth": 2,
    "prereq": [
      {
        "en": "Graph degrees",
        "bn": "গ্রাফের ডিগ্রি"
      },
      {
        "en": "Counting",
        "bn": "গণনা"
      },
      {
        "en": "Eigenvalues",
        "bn": "আইগেনমান"
      }
    ],
    "why": [
      {
        "en": "Counting length-$2$ paths two ways gives the degree equation. The parameters then fix the eigenvalues, and their multiplicities must be non-negative integers — that is the existence check.",
        "bn": "দৈর্ঘ্য-$2$ পথ দুইভাবে গুনলে ডিগ্রি সমীকরণ পাওয়া যায়। এরপর প্যারামিটার আইগেনমান নির্ধারণ করে, এবং তাদের গুণফল অঋণাত্মক পূর্ণসংখ্যা হতে হবে — এটাই অস্তিত্বের যাচাই।"
      }
    ]
  }
};
