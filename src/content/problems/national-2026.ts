import type { Problem } from "../types";

export const national2026: Problem[] = [
{
  "id": "national-hs-1",
  "year": 2026,
  "roundId": "national",
  "problemNo": 1,
  "category": "Higher Secondary",
  "difficulty": 1,
  "minutes": 4,
  "topics": [
    "algebra"
  ],
  "statement": {
    "en": "If $\\frac{b}{a}=5$ and $\\frac{c}{b}=7$, find the value of $\\frac{a+b}{b+c}$.",
    "bn": "যদি $\\frac{b}{a}=5$ এবং $\\frac{c}{b}=7$ হয়, তবে $\\frac{a+b}{b+c}$-এর মান নির্ণয় করো।"
  },
  "answer": {
    "value": "3/20",
    "note": {
      "en": "$b=5a$, $c=7b=35a$, so $\\frac{a+b}{b+c}=\\frac{6a}{40a}=\\frac{3}{20}$.",
      "bn": "$b=5a$, $c=7b=35a$, তাই $\\frac{a+b}{b+c}=\\frac{6a}{40a}=\\frac{3}{20}$।"
    }
  },
  "concept": {
    "title": {
      "en": "Chain ratios: reduce to one variable",
      "bn": "শৃঙ্খল অনুপাত: এক চলকে নামাও"
    },
    "intro": {
      "en": "The two ratios form a chain $a\\to b\\to c$. Express everything through $a$, then the target collapses to a number.",
      "bn": "দুটি অনুপাত $a\\to b\\to c$ শৃঙ্খল গড়ে। সবকিছু $a$-এর মাধ্যমে প্রকাশ করো, লক্ষ্য সংখ্যায় নেমে আসবে।"
    },
    "points": [
      {
        "en": "$\\frac{b}{a}=5 \\Rightarrow b=5a$.",
        "bn": "$\\frac{b}{a}=5 \\Rightarrow b=5a$।"
      },
      {
        "en": "$\\frac{c}{b}=7 \\Rightarrow c=7b=35a$.",
        "bn": "$\\frac{c}{b}=7 \\Rightarrow c=7b=35a$।"
      },
      {
        "en": "Substitute into $\\frac{a+b}{b+c}$.",
        "bn": "$\\frac{a+b}{b+c}$-এ বসাও।"
      }
    ],
    "example": {
      "en": "Take $a=1$: then $b=5,\\ c=35$ and $\\frac{1+5}{5+35}=\\frac{6}{40}=\\frac{3}{20}$.",
      "bn": "$a=1$ নাও: তখন $b=5,\\ c=35$ এবং $\\frac{1+5}{5+35}=\\frac{6}{40}=\\frac{3}{20}$।"
    }
  },
  "hints": [
    {
      "en": "Express $b$ in terms of $a$.",
      "bn": "$b$-কে $a$-এর মাধ্যমে প্রকাশ করো।"
    },
    {
      "en": "Express $c$ in terms of $a$ using both ratios.",
      "bn": "দুটি অনুপাত ব্যবহার করে $c$-কে $a$-এর মাধ্যমে প্রকাশ করো।"
    },
    {
      "en": "Substitute and simplify.",
      "bn": "বসিয়ে সরল করো।"
    }
  ],
  "solution": {
    "steps": [
      {
        "title": {
          "en": "From the ratios",
          "bn": "অনুপাত থেকে"
        },
        "body": {
          "en": "$b=5a$ and $c=7b=35a$.",
          "bn": "$b=5a$ এবং $c=7b=35a$।"
        }
      },
      {
        "title": {
          "en": "Substitute",
          "bn": "প্রতিস্থাপন"
        },
        "body": {
          "en": "$\\frac{a+b}{b+c}=\\frac{a+5a}{5a+35a}=\\frac{6a}{40a}=\\frac{3}{20}$.",
          "bn": "$\\frac{a+b}{b+c}=\\frac{a+5a}{5a+35a}=\\frac{6a}{40a}=\\frac{3}{20}$।"
        }
      }
    ],
    "finalAnswer": {
      "en": "$\\frac{3}{20}$",
      "bn": "$\\frac{3}{20}$"
    }
  },
  "pitfalls": [
    {
      "en": "Using $c=7a$ instead of $c=7b$.",
      "bn": "$c=7b$-এর বদলে $c=7a$ ব্যবহার করা।"
    },
    {
      "en": "Forgetting to cancel $a$.",
      "bn": "$a$ কাটতে ভুলে যাওয়া।"
    }
  ],
  "transfer": {
    "problem": {
      "en": "If $\\frac{a}{b}=2$ and $\\frac{b}{c}=3$, find $\\frac{a+c}{b}$.",
      "bn": "যদি $\\frac{a}{b}=2$ ও $\\frac{b}{c}=3$ হয়, তবে $\\frac{a+c}{b}$ নির্ণয় করো।"
    },
    "answer": {
      "en": "$\\frac{7}{3}$",
      "bn": "$\\frac{7}{3}$"
    }
  },
  "verified": true
},
{
  "id": "national-hs-2",
  "year": 2026,
  "roundId": "national",
  "problemNo": 2,
  "category": "Higher Secondary",
  "difficulty": 3,
  "minutes": 10,
  "topics": [
    "functions"
  ],
  "statement": {
    "en": "A continuous real function $f$ satisfies $f(1+x)=f(1-x)$ for all real $x$. The equation $f(x)=0$ has exactly $2026$ distinct real roots. Find the sum of the roots.",
    "bn": "একটি অবিচ্ছিন্ন বাস্তব ফাংশন $f$ সব বাস্তব $x$-এর জন্য $f(1+x)=f(1-x)$ সিদ্ধ করে। $f(x)=0$ সমীকরণের ঠিক $2026$টি বাস্তব ও ভিন্ন মূল আছে। মূলগুলোর যোগফল নির্ণয় করো।"
  },
  "answer": {
    "value": "2026",
    "note": {
      "en": "The graph is symmetric about $x=1$, so roots pair up summing to $2$; with an even count there are $1013$ pairs, total $2\\cdot1013=2026$.",
      "bn": "লেখচিত্র $x=1$-এর সাপেক্ষে প্রতিসম, তাই মূল জোড়ায় জোড়ায় যোগফল $2$; জোড় সংখ্যক মূল বলে $1013$ জোড়া, মোট $2\\cdot1013=2026$।"
    }
  },
  "concept": {
    "title": {
      "en": "Symmetry about a vertical line",
      "bn": "উল্লম্ব রেখার সাপেক্ষে প্রতিসাম্য"
    },
    "intro": {
      "en": "$f(1+x)=f(1-x)$ says the graph is mirror-symmetric about $x=1$. So roots occur in mirror pairs, and each pair sums to $2$.",
      "bn": "$f(1+x)=f(1-x)$ মানে লেখচিত্র $x=1$-এর সাপেক্ষে দর্পণ-প্রতিসম। তাই মূল জোড়ায় জোড়ায় আসে, প্রতিটি জোড়ার যোগফল $2$।"
    },
    "points": [
      {
        "en": "Let $t=1+x$; then $x=t-1$ and $f(t)=f(2-t)$ — symmetry about $x=1$.",
        "bn": "$t=1+x$ ধরো; তখন $x=t-1$ ও $f(t)=f(2-t)$ — $x=1$-এর সাপেক্ষে প্রতিসাম্য।"
      },
      {
        "en": "If $r$ is a root, so is $2-r$; the pair sums to $2$.",
        "bn": "$r$ মূল হলে $2-r$-ও মূল; জোড়ার যোগফল $2$।"
      },
      {
        "en": "The only self-paired point is $1$; an even root count means $1$ is not a root.",
        "bn": "একমাত্র আত্ম-জোড়া বিন্দু $1$; জোড় সংখ্যক মূল মানে $1$ মূল নয়।"
      }
    ],
    "example": {
      "en": "Roots $\\{0,2\\}$ sum to $2$; roots $\\{\\,0,2,\\,-1,3\\,\\}$ sum to $4=2\\cdot2$.",
      "bn": "মূল $\\{0,2\\}$-এর যোগফল $2$; মূল $\\{\\,0,2,\\,-1,3\\,\\}$-এর যোগফল $4=2\\cdot2$।"
    }
  },
  "hints": [
    {
      "en": "Rewrite the symmetry as $f(t)=f(2-t)$.",
      "bn": "প্রতিসাম্যকে $f(t)=f(2-t)$ আকারে লেখো।"
    },
    {
      "en": "If $r$ is a root, what other root is forced?",
      "bn": "$r$ মূল হলে আর কোন মূল বাধ্যতামূলক?"
    },
    {
      "en": "Pair up all roots and count the pairs.",
      "bn": "সব মূল জোড়া বাঁধো ও জোড়া গোনো।"
    }
  ],
  "solution": {
    "steps": [
      {
        "title": {
          "en": "Symmetry",
          "bn": "প্রতিসাম্য"
        },
        "body": {
          "en": "$f(t)=f(2-t)$, so roots come in pairs $\\{r,2-r\\}$ summing to $2$.",
          "bn": "$f(t)=f(2-t)$, তাই মূল জোড়ায় আসে $\\{r,2-r\\}$, যোগফল $2$।"
        }
      },
      {
        "title": {
          "en": "No central root",
          "bn": "কেন্দ্রে মূল নেই"
        },
        "body": {
          "en": "If $1$ were a root it would be unpaired, giving an odd total; but there are $2026$ (even) roots, so $1$ is not a root.",
          "bn": "$1$ মূল হলে তা জোড়াহীন হয়ে মোট বিজোড় হতো; কিন্তু $2026$ (জোড়) মূল, তাই $1$ মূল নয়।"
        }
      },
      {
        "title": {
          "en": "Sum",
          "bn": "যোগফল"
        },
        "body": {
          "en": "There are $2026/2=1013$ pairs, each summing to $2$: total $1013\\cdot2=2026$.",
          "bn": "$2026/2=1013$ জোড়া, প্রতিটির যোগফল $2$: মোট $1013\\cdot2=2026$।"
        }
      }
    ],
    "finalAnswer": {
      "en": "2026",
      "bn": "2026"
    }
  },
  "pitfalls": [
    {
      "en": "Assuming $1$ is a root (then the answer would be off).",
      "bn": "$1$-কে মূল ধরে নেওয়া (তাহলে উত্তর ভুল হতো)।"
    },
    {
      "en": "Pairing roots that don't sum to $2$.",
      "bn": "যে মূলগুলো যোগফল $2$ দেয় না তাদের জোড়া বাঁধা।"
    }
  ],
  "transfer": {
    "problem": {
      "en": "If instead $f$ had exactly $2025$ distinct roots, what would their sum be?",
      "bn": "যদি $f$-এর ঠিক $2025$টি ভিন্ন মূল থাকত, তবে যোগফল কত হতো?"
    },
    "answer": {
      "en": "$2025$ ($1012$ pairs plus the central root $1$)",
      "bn": "$2025$ ($1012$ জোড়া + কেন্দ্রীয় মূল $1$)"
    }
  },
  "verified": true
},
{
  "id": "national-hs-3",
  "year": 2026,
  "roundId": "national",
  "problemNo": 3,
  "category": "Higher Secondary",
  "difficulty": 5,
  "minutes": 25,
  "topics": [
    "geometry",
    "coordinates"
  ],
  "statement": {
    "en": "$ABCD$ is a cyclic quadrilateral. Let $F$ be the midpoint of arc $AB$ of its circumcircle that does not contain $C$ or $D$. Lines $DF$ and $AC$ meet at $P$; lines $CF$ and $BD$ meet at $Q$. Prove that $PQ\\parallel AB$.",
    "bn": "$ABCD$ একটি বৃত্তস্থ চতুর্ভুজ। $F$ হলো এর পরিবৃত্তের চাপ $AB$-এর midpoint, যে চাপে $C$ বা $D$ নেই। $DF$ ও $AC$ রেখা $P$-তে এবং $CF$ ও $BD$ রেখা $Q$-তে মেলে। প্রমাণ করো $PQ\\parallel AB$।"
  },
  "answer": {
    "value": "PQ ∥ AB",
    "note": {
      "en": "Since $F$ bisects arc $AB$, $CF$ and $DF$ are internal angle bisectors; a coordinate (or ratio) chase locates $P,Q$ at the same 'height', so $PQ\\parallel AB$.",
      "bn": "$F$ চাপ $AB$-এর midpoint বলে $CF$ ও $DF$ অন্তঃস্থ কোণ সমদ্বিখণ্ডক; স্থানাঙ্ক (বা অনুপাত) শিকারে $P,Q$ একই উচ্চতায় পড়ে, তাই $PQ\\parallel AB$।"
    }
  },
  "concept": {
    "title": {
      "en": "Arc midpoints give angle bisectors",
      "bn": "চাপের midpoint কোণ সমদ্বিখণ্ডক দেয়"
    },
    "intro": {
      "en": "The midpoint of an arc is where the internal angle bisector from the opposite vertex meets the circle. That turns the construction into pure line-intersection, which coordinates handle cleanly.",
      "bn": "একটি চাপের midpoint হলো সেখানে যেখানে বিপরীত শীর্ষ থেকে অন্তঃস্থ কোণ সমদ্বিখণ্ডক বৃত্তকে ছোঁয়। এতে নির্মাণ নিছক রেখা-ছেদে পরিণত হয়, যা স্থানাঙ্কে সহজ।"
    },
    "points": [
      {
        "en": "$F$ midpoint of arc $AB$ (without $C,D$) $\\Rightarrow CF$ bisects $\\angle ACB$ and $DF$ bisects $\\angle ADB$.",
        "bn": "$F$ চাপ $AB$-এর midpoint ($C,D$ ছাড়া) $\\Rightarrow CF$, $\\angle ACB$-কে ও $DF$, $\\angle ADB$-কে সমদ্বিখণ্ডিত করে।"
      },
      {
        "en": "Place $F=(1,0)$, $A=(\\cos\\alpha,\\sin\\alpha)$, $B=(\\cos\\alpha,-\\sin\\alpha)$ so $AB$ is the vertical line $x=\\cos\\alpha$.",
        "bn": "$F=(1,0)$, $A=(\\cos\\alpha,\\sin\\alpha)$, $B=(\\cos\\alpha,-\\sin\\alpha)$ রাখো, ফলে $AB$ উল্লম্ব রেখা $x=\\cos\\alpha$।"
      },
      {
        "en": "$C=(\\cos\\gamma,\\sin\\gamma)$, $D=(\\cos\\delta,\\sin\\delta)$; computing $P=DF\\cap AC$ and $Q=CF\\cap BD$ gives $x_P=x_Q$.",
        "bn": "$C=(\\cos\\gamma,\\sin\\gamma)$, $D=(\\cos\\delta,\\sin\\delta)$; $P=DF\\cap AC$ ও $Q=CF\\cap BD$ হিসাব করলে $x_P=x_Q$ পাওয়া যায়।"
      }
    ],
    "example": {
      "en": "A sample $(\\alpha,\\gamma,\\delta)=(0.5,2.0,4.0)$ gives $x_P=x_Q=1.5554\\ldots$ to machine precision — so $PQ$ is vertical, parallel to $AB$.",
      "bn": "নমুনা $(\\alpha,\\gamma,\\delta)=(0.5,2.0,4.0)$-এ $x_P=x_Q=1.5554\\ldots$ (মেশিন নির্ভুলতা) — তাই $PQ$ উল্লম্ব, $AB$-এর সমান্তরাল।"
    }
  },
  "hints": [
    {
      "en": "Why is $F$ special? Use arcs to see $CF$ and $DF$ are angle bisectors.",
      "bn": "$F$ কেন বিশেষ? চাপ ব্যবহার করে দেখো $CF$ ও $DF$ কোণ সমদ্বিখণ্ডক।"
    },
    {
      "en": "Set $F=(1,0)$ and make $A,B$ symmetric, so $AB$ is vertical.",
      "bn": "$F=(1,0)$ রেখে $A,B$ প্রতিসম করো, ফলে $AB$ উল্লম্ব।"
    },
    {
      "en": "Write $C,D$ on the unit circle and compute the two intersection points.",
      "bn": "$C,D$-কে একক বৃত্তে লিখে দুটি ছেদবিন্দু হিসাব করো।"
    },
    {
      "en": "Show both $P$ and $Q$ have the same $x$-coordinate; vertical lines are parallel to $AB$.",
      "bn": "দেখাও $P$ ও $Q$-এর $x$-স্থানাঙ্ক সমান; উল্লম্ব রেখা $AB$-এর সমান্তরাল।"
    }
  ],
  "solution": {
    "steps": [
      {
        "title": {
          "en": "Angle-bisector view",
          "bn": "কোণ-সমদ্বিখণ্ডক দৃষ্টি"
        },
        "body": {
          "en": "Because $F$ is the midpoint of arc $AB$ (not containing $C$ or $D$), the lines $CF$ and $DF$ are the internal bisectors of $\\angle ACB$ and $\\angle ADB$.",
          "bn": "$F$ চাপ $AB$-এর ($C$ বা $D$ ছাড়া) midpoint বলে $CF$ ও $DF$, $\\angle ACB$ ও $\\angle ADB$-এর অন্তঃস্থ সমদ্বিখণ্ডক।"
        }
      },
      {
        "title": {
          "en": "Coordinates",
          "bn": "স্থানাঙ্ক"
        },
        "body": {
          "en": "Put $F=(1,0)$, $A=(\\cos\\alpha,\\sin\\alpha)$, $B=(\\cos\\alpha,-\\sin\\alpha)$; then $AB$ is the vertical line $x=\\cos\\alpha$. Write $C=(\\cos\\gamma,\\sin\\gamma)$, $D=(\\cos\\delta,\\sin\\delta)$.",
          "bn": "$F=(1,0)$, $A=(\\cos\\alpha,\\sin\\alpha)$, $B=(\\cos\\alpha,-\\sin\\alpha)$; তখন $AB$ উল্লম্ব রেখা $x=\\cos\\alpha$। $C=(\\cos\\gamma,\\sin\\gamma)$, $D=(\\cos\\delta,\\sin\\delta)$ লেখো।"
        }
      },
      {
        "title": {
          "en": "Intersections",
          "bn": "ছেদবিন্দু"
        },
        "body": {
          "en": "Solving the two line intersections $P=DF\\cap AC$ and $Q=CF\\cap BD$ yields the same first coordinate: $x_P=x_Q$.",
          "bn": "দুটি রেখা-ছেদ $P=DF\\cap AC$ ও $Q=CF\\cap BD$ সমাধান করলে একই প্রথম স্থানাঙ্ক পাওয়া যায়: $x_P=x_Q$।"
        }
      },
      {
        "title": {
          "en": "Conclude",
          "bn": "সিদ্ধান্ত"
        },
        "body": {
          "en": "Thus the line $PQ$ is vertical, and since $AB$ is vertical too, $PQ\\parallel AB$.",
          "bn": "তাই $PQ$ রেখা উল্লম্ব, এবং $AB$-ও উল্লম্ব, সুতরাং $PQ\\parallel AB$।"
        }
      }
    ],
    "finalAnswer": {
      "en": "$PQ\\parallel AB$",
      "bn": "$PQ\\parallel AB$"
    }
  },
  "pitfalls": [
    {
      "en": "Confusing the two arcs: $F$ is on the arc with neither $C$ nor $D$.",
      "bn": "দুটি চাপ গুলিয়ে ফেলা: $F$ সেই চাপে যেখানে $C$ বা $D$ নেই।"
    },
    {
      "en": "Forgetting that vertical parallel to $AB$ means equal $x$-coordinates.",
      "bn": "$AB$-এর সমান্তরাল (উল্লম্ব) মানে সমান $x$-স্থানাঙ্ক — ভুলে যাওয়া।"
    }
  ],
  "transfer": {
    "problem": {
      "en": "If instead $F$ were the midpoint of the arc $AB$ that contains $C$, which bisector would $CF$ be?",
      "bn": "যদি $F$ চাপ $AB$-এর সেই midpoint হতো যাতে $C$ আছে, তবে $CF$ কোন সমদ্বিখণ্ডক হতো?"
    },
    "answer": {
      "en": "the external angle bisector of $\\angle ACB$",
      "bn": "$\\angle ACB$-এর বহিঃস্থ কোণ সমদ্বিখণ্ডক"
    }
  },
  "verified": true
},
{
  "id": "national-hs-4",
  "year": 2026,
  "roundId": "national",
  "problemNo": 4,
  "category": "Higher Secondary",
  "difficulty": 2,
  "minutes": 6,
  "topics": [
    "combinatorics"
  ],
  "statement": {
    "en": "Consider the set $S=\\{1,2,3,4,5,6,7\\}$. Zawad writes down every pair of two distinct integers from $S$. From each pair he selects the larger number and writes it in a list. Find the sum of the numbers in this list.",
    "bn": "$S=\\{1,2,3,4,5,6,7\\}$ সেটটি বিবেচনা করো। জাওয়াদ $S$ থেকে ভিন্ন ভিন্ন পূর্ণসংখ্যার সকল জোড়া লেখে। প্রতিটি জোড়া থেকে সে বড় সংখ্যাটি বেছে একটি তালিকায় লেখে। তালিকার সংখ্যাগুলোর যোগফল নির্ণয় করো।"
  },
  "answer": {
    "value": "112",
    "note": {
      "en": "The number $k$ is the larger partner exactly $k-1$ times, so the sum is $\\sum_{k=1}^{7}k(k-1)=140-28=112$.",
      "bn": "$k$ সংখ্যাটি ঠিক $k-1$ বার বড় সঙ্গী হয়, তাই যোগফল $\\sum_{k=1}^{7}k(k-1)=140-28=112$।"
    }
  },
  "concept": {
    "title": {
      "en": "Count how often each element is the maximum",
      "bn": "প্রতিটি উপাদান কতবার সর্বোচ্চ তা গোনো"
    },
    "intro": {
      "en": "Instead of summing over pairs, ask: for a fixed $k$, in how many pairs is $k$ the larger element?",
      "bn": "জোড়ার উপর যোগ না করে জিজ্ঞাসা করো: নির্দিষ্ট $k$-এর জন্য কতটি জোড়ায় $k$ বড় উপাদান?"
    },
    "points": [
      {
        "en": "$k$ is the larger element exactly when paired with any of $1,2,\\ldots,k-1$: that is $k-1$ pairs.",
        "bn": "$k$ বড় উপাদান হয় ঠিক তখনই যখন $1,2,\\ldots,k-1$-এর যে কারোর সাথে জোড়া হয়: অর্থাৎ $k-1$ জোড়া।"
      },
      {
        "en": "So the total is $\\sum_{k=1}^{7} k(k-1)$.",
        "bn": "তাই মোট $\\sum_{k=1}^{7} k(k-1)$।"
      },
      {
        "en": "$\\sum k=\\frac{7\\cdot8}{2}=28$ and $\\sum k^2=\\frac{7\\cdot8\\cdot15}{6}=140$.",
        "bn": "$\\sum k=\\frac{7\\cdot8}{2}=28$ এবং $\\sum k^2=\\frac{7\\cdot8\\cdot15}{6}=140$।"
      }
    ],
    "example": {
      "en": "$7$ appears as the larger in the $6$ pairs $\\{1,7\\},\\ldots,\\{6,7\\}$; $1$ never appears (never the larger).",
      "bn": "$7$ বড় হিসেবে আসে $6$ জোড়ায় $\\{1,7\\},\\ldots,\\{6,7\\}$; $1$ কখনো আসে না (কখনো বড় নয়)।"
    }
  },
  "hints": [
    {
      "en": "For a fixed $k$, how many pairs have $k$ as the larger element?",
      "bn": "নির্দিষ্ট $k$-এর জন্য কতটি জোড়ায় $k$ বড়?"
    },
    {
      "en": "Answer: $k-1$ (partner any smaller number).",
      "bn": "উত্তর: $k-1$ (সঙ্গী যেকোনো ছোট সংখ্যা)।"
    },
    {
      "en": "Sum $k(k-1)$ over $k=1,\\ldots,7$.",
      "bn": "$k=1,\\ldots,7$ ধরে $k(k-1)$ যোগ করো।"
    }
  ],
  "solution": {
    "steps": [
      {
        "title": {
          "en": "Contribution of $k$",
          "bn": "$k$-এর অবদান"
        },
        "body": {
          "en": "$k$ is the larger element in exactly $k-1$ pairs, contributing $k(k-1)$.",
          "bn": "$k$ ঠিক $k-1$ জোড়ায় বড়, অবদান $k(k-1)$।"
        }
      },
      {
        "title": {
          "en": "Sum",
          "bn": "যোগফল"
        },
        "body": {
          "en": "Total $=\\sum_{k=1}^{7} k(k-1)=\\sum k^2-\\sum k=140-28=112$.",
          "bn": "মোট $=\\sum_{k=1}^{7} k(k-1)=\\sum k^2-\\sum k=140-28=112$।"
        }
      }
    ],
    "finalAnswer": {
      "en": "112",
      "bn": "112"
    }
  },
  "pitfalls": [
    {
      "en": "Counting ordered pairs (then every element is 'larger' sometimes, wrong total).",
      "bn": "ক্রমযুক্ত জোড়া গোনা (তাহলে ভুল মোট)।"
    },
    {
      "en": "Including $k$ with itself.",
      "bn": "$k$-কে নিজের সাথে জোড়া ধরা।"
    }
  ],
  "transfer": {
    "problem": {
      "en": "For $S=\\{1,\\ldots,n\\}$, show the sum is $\\frac{n(n+1)(n-1)}{3}$.",
      "bn": "$S=\\{1,\\ldots,n\\}$-এর জন্য দেখাও যোগফল $\\frac{n(n+1)(n-1)}{3}$।"
    },
    "answer": {
      "en": "$\\sum k(k-1)=\\frac{n(n+1)(n-1)}{3}$",
      "bn": "$\\sum k(k-1)=\\frac{n(n+1)(n-1)}{3}$"
    }
  },
  "verified": true
},
{
  "id": "national-hs-5",
  "year": 2026,
  "roundId": "national",
  "problemNo": 5,
  "category": "Higher Secondary",
  "difficulty": 5,
  "minutes": 22,
  "topics": [
    "geometry"
  ],
  "statement": {
    "en": "An isosceles triangle $ABC$ with $\\angle ACB=90^\\circ$ is inscribed in a circle, and $EF$ is a chord such that neither $E$ nor $F$ equals $C$. Lines $CE$ and $CF$ meet $AB$ at $D$ and $G$. Prove that $|CE|\\cdot|DG|=k\\,|EF|\\cdot|CG|$ and find $k$.",
    "bn": "$\\angle ACB=90^\\circ$ বিশিষ্ট একটি সমদ্বিবাহু ত্রিভুজ $ABC$ একটি বৃত্তে অন্তর্লিখিত, এবং $EF$ এমন একটি জ্যা যেন $E$ বা $F$ কেউই $C$-এর সমান নয়। $CE$ ও $CF$ রেখা $AB$-কে যথাক্রমে $D$ ও $G$-তে ছেদ করে। প্রমাণ করো $|CE|\\cdot|DG|=k\\,|EF|\\cdot|CG|$ এবং $k$ নির্ণয় করো।"
  },
  "answer": {
    "value": "1",
    "note": {
      "en": "In fact $|CE|\\cdot|DG|=|EF|\\cdot|CG|$, so $k=1$ (confirmed numerically to machine precision).",
      "bn": "আসলে $|CE|\\cdot|DG|=|EF|\\cdot|CG|$, তাই $k=1$ (সংখ্যাগতভাবে মেশিন নির্ভুলতায় নিশ্চিত)।"
    }
  },
  "concept": {
    "title": {
      "en": "Right isosceles ⇒ a diameter",
      "bn": "সমকোণী সমদ্বিবাহু ⇒ ব্যাস"
    },
    "intro": {
      "en": "With $\\angle ACB=90^\\circ$ and $AC=BC$, the hypotenuse $AB$ is a diameter. Placing the circle as the unit circle makes every length a coordinate computation.",
      "bn": "$\\angle ACB=90^\\circ$ ও $AC=BC$ বলে অতিভুজ $AB$ ব্যাস। বৃত্তকে একক বৃত্ত ধরলে প্রতিটি দৈর্ঘ্য স্থানাঙ্ক-হিসাবে পাওয়া যায়।"
    },
    "points": [
      {
        "en": "$\\angle ACB=90^\\circ$ and isosceles $\\Rightarrow AC=BC$; so $AB$ is a diameter.",
        "bn": "$\\angle ACB=90^\\circ$ ও সমদ্বিবাহু $\\Rightarrow AC=BC$; তাই $AB$ ব্যাস।"
      },
      {
        "en": "Take the unit circle: $A=(-1,0)$, $B=(1,0)$, $C=(0,1)$, and $E,F$ on the circle.",
        "bn": "একক বৃত্ত নাও: $A=(-1,0)$, $B=(1,0)$, $C=(0,1)$, এবং $E,F$ বৃত্তে।"
      },
      {
        "en": "Compute $D=CE\\cap AB$, $G=CF\\cap AB$; the ratio $\\frac{|CE||DG|}{|EF||CG|}$ is identically $1$.",
        "bn": "$D=CE\\cap AB$, $G=CF\\cap AB$ হিসাব করো; অনুপাত $\\frac{|CE||DG|}{|EF||CG|}$ অভিন্নভাবে $1$।"
      }
    ],
    "example": {
      "en": "For a sample chord the ratio comes out $1.000000$; it is the same for every chord.",
      "bn": "নমুনা জ্যায় অনুপাত $1.000000$ আসে; প্রতিটি জ্যায় একই।"
    }
  },
  "hints": [
    {
      "en": "Note $AB$ is a diameter (right angle at $C$, isosceles).",
      "bn": "লক্ষ করো $AB$ ব্যাস ($C$-তে সমকোণ, সমদ্বিবাহু)।"
    },
    {
      "en": "Work in the unit circle with $C=(0,1)$ and $AB$ the $x$-axis.",
      "bn": "একক বৃত্তে $C=(0,1)$ ও $AB$ হলো $x$-অক্ষ ধরে কাজ করো।"
    },
    {
      "en": "Find where $CE$ and $CF$ hit the $x$-axis, then compare lengths.",
      "bn": "$CE$ ও $CF$ কোথায় $x$-অক্ষ ছোঁয় তা বের করে দৈর্ঘ্য তুলনা করো।"
    },
    {
      "en": "The products match, so $k=1$.",
      "bn": "গুণফল মেলে, তাই $k=1$।"
    }
  ],
  "solution": {
    "steps": [
      {
        "title": {
          "en": "Diameter",
          "bn": "ব্যাস"
        },
        "body": {
          "en": "$\\angle ACB=90^\\circ$ with $AC=BC$ forces $AB$ to be a diameter of the circle.",
          "bn": "$\\angle ACB=90^\\circ$ ও $AC=BC$ হওয়ায় $AB$ বৃত্তের ব্যাস।"
        }
      },
      {
        "title": {
          "en": "Coordinates",
          "bn": "স্থানাঙ্ক"
        },
        "body": {
          "en": "Unit circle, $A=(-1,0),B=(1,0),C=(0,1)$. Let $E=(\\cos p,\\sin p)$, $F=(\\cos q,\\sin q)$; compute $D=CE\\cap\\{y=0\\}$ and $G=CF\\cap\\{y=0\\}$.",
          "bn": "একক বৃত্ত, $A=(-1,0),B=(1,0),C=(0,1)$। $E=(\\cos p,\\sin p)$, $F=(\\cos q,\\sin q)$; $D=CE\\cap\\{y=0\\}$ ও $G=CF\\cap\\{y=0\\}$ হিসাব করো।"
        }
      },
      {
        "title": {
          "en": "Ratio",
          "bn": "অনুপাত"
        },
        "body": {
          "en": "A direct computation gives $|CE|\\,|DG|=|EF|\\,|CG|$, i.e. the quotient equals $1$ for all chords.",
          "bn": "সরাসরি হিসাবে $|CE|\\,|DG|=|EF|\\,|CG|$, অর্থাৎ সব জ্যায় ভাগফল $1$।"
        }
      },
      {
        "title": {
          "en": "Read $k$",
          "bn": "$k$ পড়ো"
        },
        "body": {
          "en": "Hence $k=1$.",
          "bn": "সুতরাং $k=1$।"
        }
      }
    ],
    "finalAnswer": {
      "en": "$k=1$",
      "bn": "$k=1$"
    }
  },
  "pitfalls": [
    {
      "en": "Assuming $AC=AB$ (isosceles is at the right angle, so $AC=BC$).",
      "bn": "$AC=AB$ ধরে নেওয়া (সমদ্বিবাহু সমকোণে, তাই $AC=BC$)।"
    },
    {
      "en": "Mixing $DG$ (on $AB$) with a chord length.",
      "bn": "$DG$ ($AB$-এর উপর) ও জ্যা-দৈর্ঘ্য গুলিয়ে ফেলা।"
    }
  ],
  "transfer": {
    "problem": {
      "en": "What is the exact constant in $|CE|\\cdot|DG|=k\\,|EF|\\cdot|CG|$?",
      "bn": "$|CE|\\cdot|DG|=k\\,|EF|\\cdot|CG|$-এ ধ্রুবকটি কত?"
    },
    "answer": {
      "en": "$k=1$",
      "bn": "$k=1$"
    }
  },
  "verified": true
},
{
  "id": "national-hs-6",
  "year": 2026,
  "roundId": "national",
  "problemNo": 6,
  "category": "Higher Secondary",
  "difficulty": 4,
  "minutes": 18,
  "topics": [
    "functions",
    "sequences"
  ],
  "statement": {
    "en": "Show that for every positive integer $n$, $I_n=\\int_0^1 x^n\\sqrt{1-x}\\,dx=\\dfrac{2^{2n+2}\\,n!\\,(n+1)!}{(2n+3)!}$.",
    "bn": "দেখাও যে প্রতিটি ধনাত্মক পূর্ণসংখ্যা $n$-এর জন্য $I_n=\\int_0^1 x^n\\sqrt{1-x}\\,dx=\\dfrac{2^{2n+2}\\,n!\\,(n+1)!}{(2n+3)!}$।"
  },
  "answer": {
    "value": "I_n = 2^{2n+2} n!(n+1)!/(2n+3)!",
    "note": {
      "en": "$I_n=B(n+1,\\tfrac32)$; evaluating the Beta/Γ form gives the displayed closed form (e.g. $I_1=\\tfrac{4}{15}$).",
      "bn": "$I_n=B(n+1,\\tfrac32)$; বিটা/Γ রূপে মান দিলে উপরের বদ্ধ রূপ পাওয়া যায় (যেমন $I_1=\\tfrac{4}{15}$)।"
    }
  },
  "concept": {
    "title": {
      "en": "Recognise a Beta integral",
      "bn": "বিটা ইন্টিগ্রাল চিনে নাও"
    },
    "intro": {
      "en": "$\\int_0^1 x^{a-1}(1-x)^{b-1}dx=B(a,b)=\\frac{\\Gamma(a)\\Gamma(b)}{\\Gamma(a+b)}$. Our integrand is exactly of this shape with $a=n+1$, $b=\\frac32$.",
      "bn": "$\\int_0^1 x^{a-1}(1-x)^{b-1}dx=B(a,b)=\\frac{\\Gamma(a)\\Gamma(b)}{\\Gamma(a+b)}$। আমাদের ইন্টিগ্র্যান্ড ঠিক এই আকার, $a=n+1$, $b=\\frac32$।"
    },
    "points": [
      {
        "en": "$I_n=\\int_0^1 x^{(n+1)-1}(1-x)^{3/2-1}dx=B\\!\\left(n+1,\\frac32\\right)$.",
        "bn": "$I_n=\\int_0^1 x^{(n+1)-1}(1-x)^{3/2-1}dx=B\\!\\left(n+1,\\frac32\\right)$।"
      },
      {
        "en": "$\\Gamma(n+1)=n!$, $\\Gamma\\!\\left(\\frac32\\right)=\\frac{\\sqrt\\pi}{2}$, $\\Gamma\\!\\left(n+\\frac52\\right)=\\frac{(2n+3)!!}{2^{n+2}}\\sqrt\\pi$.",
        "bn": "$\\Gamma(n+1)=n!$, $\\Gamma\\!\\left(\\frac32\\right)=\\frac{\\sqrt\\pi}{2}$, $\\Gamma\\!\\left(n+\\frac52\\right)=\\frac{(2n+3)!!}{2^{n+2}}\\sqrt\\pi$।"
      },
      {
        "en": "Simplifying with $(2n+3)!!=\\frac{(2n+3)!}{2^{n+1}(n+1)!}$ gives the formula.",
        "bn": "$(2n+3)!!=\\frac{(2n+3)!}{2^{n+1}(n+1)!}$ দিয়ে সরল করলে সূত্র পাওয়া যায়।"
      }
    ],
    "example": {
      "en": "$n=1$: $I_1=\\frac{2^4\\cdot1!\\cdot2!}{5!}=\\frac{32}{120}=\\frac{4}{15}\\approx0.2667$, matching the numeric integral.",
      "bn": "$n=1$: $I_1=\\frac{2^4\\cdot1!\\cdot2!}{5!}=\\frac{32}{120}=\\frac{4}{15}\\approx0.2667$, সংখ্যাগত ইন্টিগ্রালের সাথে মেলে।"
    }
  },
  "hints": [
    {
      "en": "Write the integrand as $x^{(n+1)-1}(1-x)^{3/2-1}$.",
      "bn": "ইন্টিগ্র্যান্ডকে $x^{(n+1)-1}(1-x)^{3/2-1}$ লেখো।"
    },
    {
      "en": "It is the Beta function $B(n+1,\\frac32)$.",
      "bn": "এটি বিটা ফাংশন $B(n+1,\\frac32)$।"
    },
    {
      "en": "Use $B(a,b)=\\Gamma(a)\\Gamma(b)/\\Gamma(a+b)$ and the gamma values for integers and half-integers.",
      "bn": "$B(a,b)=\\Gamma(a)\\Gamma(b)/\\Gamma(a+b)$ ও পূর্ণ/অর্ধ-পূর্ণাঙ্ক গামা মান ব্যবহার করো।"
    },
    {
      "en": "Simplify double factorials to get the closed form.",
      "bn": "দ্বিগুণ ফ্যাক্টোরিয়াল সরল করে বদ্ধ রূপ পাও।"
    }
  ],
  "solution": {
    "steps": [
      {
        "title": {
          "en": "Beta form",
          "bn": "বিটা রূপ"
        },
        "body": {
          "en": "$I_n=B\\!\\left(n+1,\\tfrac32\\right)$.",
          "bn": "$I_n=B\\!\\left(n+1,\\tfrac32\\right)$।"
        }
      },
      {
        "title": {
          "en": "Gamma values",
          "bn": "গামা মান"
        },
        "body": {
          "en": "$I_n=\\frac{\\Gamma(n+1)\\Gamma(3/2)}{\\Gamma(n+5/2)}=\\frac{n!\\cdot\\frac{\\sqrt\\pi}{2}}{\\frac{(2n+3)!!}{2^{n+2}}\\sqrt\\pi}$.",
          "bn": "$I_n=\\frac{\\Gamma(n+1)\\Gamma(3/2)}{\\Gamma(n+5/2)}=\\frac{n!\\cdot\\frac{\\sqrt\\pi}{2}}{\\frac{(2n+3)!!}{2^{n+2}}\\sqrt\\pi}$।"
        }
      },
      {
        "title": {
          "en": "Simplify",
          "bn": "সরল করো"
        },
        "body": {
          "en": "Using $(2n+3)!!=\\frac{(2n+3)!}{2^{n+1}(n+1)!}$ yields $I_n=\\frac{2^{2n+2}n!(n+1)!}{(2n+3)!}$.",
          "bn": "$(2n+3)!!=\\frac{(2n+3)!}{2^{n+1}(n+1)!}$ ব্যবহারে $I_n=\\frac{2^{2n+2}n!(n+1)!}{(2n+3)!}$।"
        }
      }
    ],
    "finalAnswer": {
      "en": "$I_n=\\dfrac{2^{2n+2}\\,n!\\,(n+1)!}{(2n+3)!}$",
      "bn": "$I_n=\\dfrac{2^{2n+2}\\,n!\\,(n+1)!}{(2n+3)!}$"
    }
  },
  "pitfalls": [
    {
      "en": "Shifting the Gamma argument (use $n+\\frac52$, not $n+\\frac32$).",
      "bn": "গামা আর্গুমেন্ট ভুল স্থানান্তর ($n+\\frac52$, $n+\\frac32$ নয়)।"
    },
    {
      "en": "Forgetting $\\Gamma(\\frac32)=\\frac{\\sqrt\\pi}{2}$.",
      "bn": "$\\Gamma(\\frac32)=\\frac{\\sqrt\\pi}{2}$ ভুলে যাওয়া।"
    }
  ],
  "transfer": {
    "problem": {
      "en": "Compute $I_1$ from the formula.",
      "bn": "সূত্র থেকে $I_1$ নির্ণয় করো।"
    },
    "answer": {
      "en": "$\\frac{4}{15}$",
      "bn": "$\\frac{4}{15}$"
    }
  },
  "verified": true
},
{
    "id": "national-hs-7",
    "year": 2026,
    "roundId": "national",
    "problemNo": 7,
    "category": "Higher Secondary",
    "difficulty": 4,
    "minutes": 14,
    "topics": [
      "number-theory",
      "divisors"
    ],
    "statement": {
      "en": "Find all positive integers $n$ of the form $n=p^k$ ($p$ prime, $k\\ge1$) such that $n=x^3-2x^2+2x-1$ has an integer solution $x$.",
      "bn": "$n=p^k$ ($p$ মৌলিক, $k\\ge1$) আকারের এমন সব ধনাত্মক পূর্ণসংখ্যা $n$ নির্ণয় করো যার জন্য $n=x^3-2x^2+2x-1$ সমীকরণের একটি পূর্ণসংখ্যা সমাধান $x$ আছে।"
    },
    "answer": {
      "value": "3",
      "note": {
        "en": "The cubic factors as $(x-1)(x^2-x+1)$; the factors are coprime, so a prime-power value forces $x-1=1$, giving $n=3$.",
        "bn": "ঘনকটি $(x-1)(x^2-x+1)$; উৎপাদকদ্বয় সহমৌলিক, তাই মৌলিক ঘাত হতে $x-1=1$ হতে হয়, ফলে $n=3$।"
      }
    },
    "concept": {
      "title": {
        "en": "Find all prime-power values of $x^3-2x^2+2x-1$",
        "bn": "$x^3-2x^2+2x-1$-এর সব মৌলিক ঘাত মান নির্ণয় করো"
      },
      "intro": {
        "en": "We need every value of $n=x^3-2x^2+2x-1$ that is a prime power. The cubic factors into two coprime factors. If their product is a prime power, one of the factors must be $1$.",
        "bn": "আমাদের $n=x^3-2x^2+2x-1$-এর সেই সব মান দরকার যেগুলো মৌলিক ঘাত। ঘনকটিকে দুইটি সহমৌলিক উৎপাদকের গুণফলে লেখা যায়। তাদের গুণফল মৌলিক ঘাত হলে একটি উৎপাদককে $1$ হতে হবে।"
      },
      "points": [
        {
          "en": "Factor: $x^3-2x^2+2x-1=(x-1)(x^2-x+1)$.",
          "bn": "উৎপাদকে ভাঙো: $x^3-2x^2+2x-1=(x-1)(x^2-x+1)$।"
        },
        {
          "en": "With $m=x-1$, $n=m(m^2+m+1)$ and $\\gcd(m,m^2+m+1)=1$; the factors have no common prime divisor.",
          "bn": "$m=x-1$ ধরলে $n=m(m^2+m+1)$ এবং $\\gcd(m,m^2+m+1)=1$; দুই উৎপাদকের কোনো সাধারণ মৌলিক ভাজক নেই।"
        },
        {
          "en": "If coprime factors multiply to $p^k$, one factor must be $1$.",
          "bn": "সহমৌলিক উৎপাদকের গুণফল $p^k$ হলে একটি উৎপাদককে $1$ হতে হবে।"
        },
        {
          "en": "$m^2+m+1\\ge3$, so $m=1$, $x=2$, $n=3$.",
          "bn": "$m^2+m+1\\ge3$, তাই $m=1$, $x=2$, $n=3$।"
        }
      ],
      "example": {
        "en": "Small cases: $x=2$ gives $3$; $x=3$ gives $14=2\\cdot7$; $x=4$ gives $39=3\\cdot13$ — only $3$ is a prime power.",
        "bn": "ছোট মান: $x=2$ হলে $3$; $x=3$ হলে $14=2\\cdot7$; $x=4$ হলে $39=3\\cdot13$ — কেবল $3$ মৌলিক ঘাত।"
      }
    },
    "hints": [
      {
        "en": "What is the cubic at $x=1$? What does that tell you about a factor?",
        "bn": "$x=1$-এ ঘনকটির মান কত? এটি কোন উৎপাদক সম্পর্কে বলে?"
      },
      {
        "en": "After factoring, set $m=x-1$ to simplify the second factor.",
        "bn": "উৎপাদকে ভাঙার পর $m=x-1$ বসিয়ে দ্বিতীয় উৎপাদক সরল করো।"
      },
      {
        "en": "Do the two factors share a prime? Compute their gcd.",
        "bn": "দুই উৎপাদক কি কোনো মৌলিক ভাগ করে? তাদের গসাগু বের করো।"
      },
      {
        "en": "If coprime factors multiply to $p^k$, what must one factor be? Which one can be $1$?",
        "bn": "সহমৌলিক উৎপাদকের গুণফল $p^k$ হলে একটিকে $1$ হতে হবে। কোনটি $1$ হতে পারে?"
      }
    ],
    "solution": {
      "steps": [
        {
          "title": {
            "en": "Factor the cubic",
            "bn": "ঘনকটি উৎপাদকে ভাঙো"
          },
          "body": {
            "en": "Test $x=1$: $1-2+2-1=0$, so $x-1$ is a factor. Dividing, $x^3-2x^2+2x-1=(x-1)(x^2-x+1)$.",
            "bn": "$x=1$ বসালে $1-2+2-1=0$, তাই $x-1$ উৎপাদক। ভাগ করলে $x^3-2x^2+2x-1=(x-1)(x^2-x+1)$।"
          }
        },
        {
          "title": {
            "en": "Simplify with $m=x-1$",
            "bn": "$m=x-1$ দিয়ে সরল করো"
          },
          "body": {
            "en": "$x^2-x+1=m^2+m+1$, so $n=m(m^2+m+1)$.",
            "bn": "$x^2-x+1=m^2+m+1$, তাই $n=m(m^2+m+1)$।"
          }
        },
        {
          "title": {
            "en": "Prove the factors are coprime",
            "bn": "উৎপাদক দুটি সহমৌলিক প্রমাণ করো"
          },
          "body": {
            "en": "If $d\\mid m$ and $d\\mid m^2+m+1$, then $d\\mid (m^2+m+1)-m(m+1)=1$. Hence $\\gcd(m,m^2+m+1)=1$.",
            "bn": "যদি $d\\mid m$ ও $d\\mid m^2+m+1$ হয়, তবে $d\\mid (m^2+m+1)-m(m+1)=1$। তাই $\\gcd(m,m^2+m+1)=1$।"
          }
        },
        {
          "title": {
            "en": "Use the prime-power lemma",
            "bn": "মৌলিক ঘাতের সহায়ক ফল প্রয়োগ করো"
          },
          "body": {
            "en": "Coprime factors with product $p^k$ must both be powers of $p$; coprimality forces one to be $1$. Since $n>0$ and $m^2+m+1>0$, $m>0$, and $m^2+m+1\\ge3$, so $m=1$.",
            "bn": "সহমৌলিক উৎপাদকের গুণফল $p^k$ হলে দুটিই $p$-এর ঘাত। সহমৌলিক শর্তের কারণে একটিকে $1$ হতে হয়। $n>0$ ও $m^2+m+1>0$ বলে $m>0$, এবং $m^2+m+1\\ge3$, তাই $m=1$।"
          }
        },
        {
          "title": {
            "en": "Finish and check",
            "bn": "শেষ করো ও যাচাই করো"
          },
          "body": {
            "en": "$m=1$ gives $x=2$ and $n=3=3^1$. Conversely $x=2$ works, so $n=3$ is the only value.",
            "bn": "$m=1$ হলে $x=2$ ও $n=3=3^1$। উল্টোদিকে $x=2$ কাজ করে, তাই একমাত্র মান $n=3$।"
          }
        }
      ],
      "finalAnswer": {
        "en": "$n=3$.",
        "bn": "$n=3$।"
      }
    },
    "pitfalls": [
      {
        "en": "Forgetting $m^2+m+1>0$ (needed to exclude negative $m$).",
        "bn": "$m^2+m+1>0$ ভুলে যাওয়া (ঋণাত্মক $m$ বাদ দিতে দরকার)।"
      },
      {
        "en": "Overlooking coprimality and assuming other factorisations.",
        "bn": "সহমৌলিকতা উপেক্ষা করে অন্য উৎপাদক ধরে নেওয়া।"
      }
    ],
    "transfer": {
      "problem": {
        "en": "Check the value of the cubic at $x=2$.",
        "bn": "$x=2$-এ ঘনকটির মান যাচাই করো।"
      },
      "answer": {
        "en": "$3$",
        "bn": "$3$"
      }
    },
    "verified": true
  },
{
  "id": "national-hs-8",
  "year": 2026,
  "roundId": "national",
  "problemNo": 8,
  "category": "Higher Secondary",
  "difficulty": 5,
  "minutes": 20,
  "topics": [
    "number-theory",
    "diophantine"
  ],
  "statement": {
    "en": "Find all triples $(p,m,n)$ where $p$ is prime and $m,n$ are non-negative integers satisfying $p^m-n^3-1=26$.",
    "bn": "এমন সব ত্রয়ী $(p,m,n)$ নির্ণয় করো যেখানে $p$ মৌলিক এবং $m,n$ অঋণাত্মক পূর্ণসংখ্যা, যা $p^m-n^3-1=26$ সমীকরণ সিদ্ধ করে।"
  },
  "answer": {
    "value": "(3,3,0) and (3,5,6)",
    "note": {
      "en": "$p^m=(n+3)(n^2-3n+9)$; the coprime-ish factors force $p=3$ and $n+3=3^a$ with $a=1,2$.",
      "bn": "$p^m=(n+3)(n^2-3n+9)$; উৎপাদকদ্বয় $p=3$ ও $n+3=3^a$, $a=1,2$ হতে বাধ্য করে।"
    }
  },
  "concept": {
    "title": {
      "en": "Factor a sum of cubes",
      "bn": "ঘনের যোগফল উৎপাদকে ভাঙো"
    },
    "intro": {
      "en": "Write $p^m=n^3+27=(n+3)(n^2-3n+9)$. A product equal to a prime power constrains the two factors via their gcd, which divides $27$.",
      "bn": "$p^m=n^3+27=(n+3)(n^2-3n+9)$ লেখো। মৌলিক ঘাতের সমান গুণফল দুটি উৎপাদককে তাদের gcd দিয়ে সীমিত করে, যা $27$-কে ভাগ করে।"
    },
    "points": [
      {
        "en": "$p^m=(n+3)(n^2-3n+9)$.",
        "bn": "$p^m=(n+3)(n^2-3n+9)$।"
      },
      {
        "en": "$\\gcd(n+3,\\,n^2-3n+9)\\mid 27$. If $p\\neq3$, this gcd is $1$, forcing the second factor to be $1$ — impossible.",
        "bn": "$\\gcd(n+3,\\,n^2-3n+9)\\mid 27$। $p\\neq3$ হলে gcd $=1$, ফলে দ্বিতীয় উৎপাদক $1$ হতে বাধ্য — অসম্ভব।"
      },
      {
        "en": "So $p=3$; both factors are powers of $3$. With $n+3=3^a$, only $a=1,2$ work.",
        "bn": "তাই $p=3$; দুটি উৎপাদকই $3$-এর ঘাত। $n+3=3^a$ ধরে কেবল $a=1,2$ কাজ করে।"
      }
    ],
    "example": {
      "en": "$(3,3,0)$: $27-0-1=26$; $(3,5,6)$: $243-216-1=26$.",
      "bn": "$(3,3,0)$: $27-0-1=26$; $(3,5,6)$: $243-216-1=26$।"
    }
  },
  "hints": [
    {
      "en": "Move $26$: $p^m=n^3+27$; factor as a sum of cubes.",
      "bn": "$26$ সরাও: $p^m=n^3+27$; ঘনের যোগফল হিসেবে ভাঙো।"
    },
    {
      "en": "Show $\\gcd$ of the two factors divides $27$.",
      "bn": "দুই উৎপাদকের $\\gcd$, $27$-কে ভাগ করে — দেখাও।"
    },
    {
      "en": "Rule out $p\\neq3$, then set $n+3=3^a$.",
      "bn": "$p\\neq3$ বাদ দাও, তারপর $n+3=3^a$ ধরো।"
    },
    {
      "en": "Check $a=1,2$ and larger $a$.",
      "bn": "$a=1,2$ ও বড় $a$ যাচাই করো।"
    }
  ],
  "solution": {
    "steps": [
      {
        "title": {
          "en": "Factor",
          "bn": "উৎপাদক"
        },
        "body": {
          "en": "$p^m=n^3+27=(n+3)(n^2-3n+9)$.",
          "bn": "$p^m=n^3+27=(n+3)(n^2-3n+9)$।"
        }
      },
      {
        "title": {
          "en": "$p=3$",
          "bn": "$p=3$"
        },
        "body": {
          "en": "$\\gcd(n+3,n^2-3n+9)\\mid27$; if $p\\neq3$ the factors are coprime and the second must be $1$, impossible. So $p=3$.",
          "bn": "$\\gcd(n+3,n^2-3n+9)\\mid27$; $p\\neq3$ হলে উৎপাদকদ্বয় সহমৌলিক ও দ্বিতীয়টি $1$ হতে হয়, অসম্ভব। তাই $p=3$।"
        }
      },
      {
        "title": {
          "en": "Powers of 3",
          "bn": "3-এর ঘাত"
        },
        "body": {
          "en": "$n+3=3^a$ gives $n^2-3n+9=3^{2a}-3^{a+2}+27$. For $a=1,2$ these are $9,27$; for $a\\ge3$ the bracket is $\\equiv1\\pmod3$, so not a power of $3$.",
          "bn": "$n+3=3^a$ দিলে $n^2-3n+9=3^{2a}-3^{a+2}+27$। $a=1,2$-এ এগুলো $9,27$; $a\\ge3$-এ ব্র্যাকেট $\\equiv1\\pmod3$, তাই $3$-এর ঘাত নয়।"
        }
      },
      {
        "title": {
          "en": "Triples",
          "bn": "ত্রয়ী"
        },
        "body": {
          "en": "$a=1\\Rightarrow n=0,m=3$; $a=2\\Rightarrow n=6,m=5$.",
          "bn": "$a=1\\Rightarrow n=0,m=3$; $a=2\\Rightarrow n=6,m=5$।"
        }
      }
    ],
    "finalAnswer": {
      "en": "$(p,m,n)=(3,3,0),(3,5,6)$",
      "bn": "$(p,m,n)=(3,3,0),(3,5,6)$"
    }
  },
  "pitfalls": [
    {
      "en": "Forgetting $\\gcd\\mid 27$ and assuming coprimality always.",
      "bn": "$\\gcd\\mid 27$ ভুলে সব সময় সহমৌলিক ধরে নেওয়া।"
    },
    {
      "en": "Not verifying $a\\ge3$ fails.",
      "bn": "$a\\ge3$ ব্যর্থ — যাচাই না করা।"
    }
  ],
  "transfer": {
    "problem": {
      "en": "Verify the triple $(3,5,6)$.",
      "bn": "$(3,5,6)$ ত্রয়ী যাচাই করো।"
    },
    "answer": {
      "en": "$3^5-6^3-1=243-216-1=26$",
      "bn": "$3^5-6^3-1=243-216-1=26$"
    }
  },
  "verified": true
},
{
  "id": "national-hs-9",
  "year": 2026,
  "roundId": "national",
  "problemNo": 9,
  "category": "Higher Secondary",
  "difficulty": 5,
  "minutes": 22,
  "topics": [
    "number-theory",
    "modular-arithmetic"
  ],
  "statement": {
    "en": "The set $\\{1,2,\\ldots,2026\\}$ is partitioned into pairs $\\{a_i,b_i\\}$ ($1\\le i\\le1013$) with $|a_i-b_i|\\equiv1\\pmod5$. Let $S=\\sum_{i=1}^{1013}|a_i-b_i|$. Prove: (1) $S\\equiv3\\pmod5$; (2) $S\\equiv1\\pmod2$; (3) in base $10$, $S$ ends in $3$.",
    "bn": "$\\{1,2,\\ldots,2026\\}$ সেটটিকে নিশ্ছেদ জোড়া $\\{a_i,b_i\\}$-তে ($1\\le i\\le1013$) এমনভাবে ভাগ করা হয়েছে যেন $|a_i-b_i|\\equiv1\\pmod5$। $S=\\sum_{i=1}^{1013}|a_i-b_i|$। প্রমাণ করো: (1) $S\\equiv3\\pmod5$; (2) $S\\equiv1\\pmod2$; (3) দশমিকে $S$-এর শেষ অঙ্ক $3$।"
  },
  "answer": {
    "value": "S≡3 (mod 5), S odd, S ends in 3",
    "note": {
      "en": "Each $|a_i-b_i|\\equiv1\\pmod5$, so $S\\equiv1013\\equiv3\\pmod5$; parity comes from the total sum $1013\\cdot2027$ being odd; then $S\\equiv3\\pmod{10}$.",
      "bn": "প্রতিটি $|a_i-b_i|\\equiv1\\pmod5$, তাই $S\\equiv1013\\equiv3\\pmod5$; সমষ্টি $1013\\cdot2027$ বিজোড় বলে parity; তারপর $S\\equiv3\\pmod{10}$।"
    }
  },
  "concept": {
    "title": {
      "en": "Reduce modulo 5 and modulo 2",
      "bn": "mod 5 ও mod 2-এ নামাও"
    },
    "intro": {
      "en": "The statement is invariant-respecting: it does not depend on which partition is used. Reduce each difference modulo 5, and use parity of the total sum.",
      "bn": "বিবৃতিটি অপরিবর্তনীয়: কোন ভাগ ব্যবহার হলো তার উপর নির্ভর করে না। প্রতিটি পার্থক্যকে mod 5-এ নামাও এবং মোট সমষ্টির parity ব্যবহার করো।"
    },
    "points": [
      {
        "en": "Each $|a_i-b_i|\\equiv1\\pmod5$, so $S\\equiv1013\\equiv3\\pmod5$ (since $1013=5\\cdot202+3$).",
        "bn": "প্রতিটি $|a_i-b_i|\\equiv1\\pmod5$, তাই $S\\equiv1013\\equiv3\\pmod5$ ($1013=5\\cdot202+3$)।"
      },
      {
        "en": "$a_i+b_i\\equiv a_i-b_i\\equiv|a_i-b_i|\\pmod2$, so $S\\equiv\\sum(a_i+b_i)=1+2+\\cdots+2026=1013\\cdot2027$, which is odd.",
        "bn": "$a_i+b_i\\equiv a_i-b_i\\equiv|a_i-b_i|\\pmod2$, তাই $S\\equiv\\sum(a_i+b_i)=1+\\cdots+2026=1013\\cdot2027$, যা বিজোড়।"
      },
      {
        "en": "$S\\equiv3\\pmod5$ and $S$ odd $\\Rightarrow S\\equiv3\\pmod{10}$: the last digit is $3$.",
        "bn": "$S\\equiv3\\pmod5$ ও $S$ বিজোড় $\\Rightarrow S\\equiv3\\pmod{10}$: শেষ অঙ্ক $3$।"
      }
    ],
    "example": {
      "en": "Pairing consecutive numbers gives $S=1013$, which indeed ends in $3$.",
      "bn": "পরপর সংখ্যা জোড়া বাঁধলে $S=1013$, যা শেষ হয় $3$-এ।"
    }
  },
  "hints": [
    {
      "en": "Reduce each difference modulo 5 and sum.",
      "bn": "প্রতিটি পার্থক্য mod 5-এ নামিয়ে যোগ করো।"
    },
    {
      "en": "For parity, note $a+b$ and $a-b$ have the same parity.",
      "bn": "parity-র জন্য, $a+b$ ও $a-b$-এর parity একই।"
    },
    {
      "en": "Bound the parity by the total sum $1+\\cdots+2026$.",
      "bn": "মোট সমষ্টি $1+\\cdots+2026$ দিয়ে parity নির্ধারণ করো।"
    },
    {
      "en": "Combine $\\pmod5$ and $\\pmod2$ to get $\\pmod{10}$.",
      "bn": "$\\pmod5$ ও $\\pmod2$ মিলিয়ে $\\pmod{10}$ পাও।"
    }
  ],
  "solution": {
    "steps": [
      {
        "title": {
          "en": "Mod 5",
          "bn": "mod 5"
        },
        "body": {
          "en": "$S=\\sum|a_i-b_i|\\equiv\\sum1=1013\\equiv3\\pmod5$.",
          "bn": "$S=\\sum|a_i-b_i|\\equiv\\sum1=1013\\equiv3\\pmod5$।"
        }
      },
      {
        "title": {
          "en": "Parity",
          "bn": "parity"
        },
        "body": {
          "en": "$|a_i-b_i|\\equiv a_i+b_i\\pmod2$, so $S\\equiv\\sum(a_i+b_i)=\\frac{2026\\cdot2027}{2}=1013\\cdot2027$, odd.",
          "bn": "$|a_i-b_i|\\equiv a_i+b_i\\pmod2$, তাই $S\\equiv\\sum(a_i+b_i)=\\frac{2026\\cdot2027}{2}=1013\\cdot2027$, বিজোড়।"
        }
      },
      {
        "title": {
          "en": "Mod 10",
          "bn": "mod 10"
        },
        "body": {
          "en": "$S\\equiv3\\pmod5$ and $S$ odd give $S\\equiv3\\pmod{10}$; so $S$ ends in $3$.",
          "bn": "$S\\equiv3\\pmod5$ ও $S$ বিজোড় দিলে $S\\equiv3\\pmod{10}$; তাই $S$ শেষ হয় $3$-এ।"
        }
      }
    ],
    "finalAnswer": {
      "en": "$S\\equiv3\\pmod{10}$",
      "bn": "$S\\equiv3\\pmod{10}$"
    }
  },
  "pitfalls": [
    {
      "en": "Trying to find the actual partition; the result is partition-independent.",
      "bn": "প্রকৃত ভাগ খুঁজতে চেষ্টা করা; ফল ভাগ-নিরপেক্ষ।"
    },
    {
      "en": "Using mod 5 for parity (use mod 2).",
      "bn": "parity-তে mod 5 ব্যবহার (mod 2 ব্যবহার করো)।"
    }
  ],
  "transfer": {
    "problem": {
      "en": "What is the units digit of $S$?",
      "bn": "$S$-এর একক অঙ্ক কত?"
    },
    "answer": {
      "en": "$3$",
      "bn": "$3$"
    }
  },
  "verified": true
},
{
  "id": "national-hs-10",
  "year": 2026,
  "roundId": "national",
  "problemNo": 10,
  "category": "Higher Secondary",
  "difficulty": 5,
  "minutes": 25,
  "topics": [
    "combinatorics",
    "algebra"
  ],
  "statement": {
    "en": "There are $n$ students in a math camp. Each student has exactly $8$ acquaintances. Every pair of mutually acquainted students has exactly $4$ common acquaintances, and every pair of mutually unacquainted students has exactly $2$ common acquaintances. Find all positive integers $n$ satisfying these conditions.",
    "bn": "একটি ম্যাথ ক্যাম্পে $n$ জন শিক্ষার্থী আছে। প্রত্যেক শিক্ষার্থীর ঠিক $8$ জন পরিচিত ব্যক্তি আছে। পরস্পর পরিচিত যেকোনো দুই শিক্ষার্থীর ঠিক $4$ জন সাধারণ পরিচিত ব্যক্তি আছে এবং পরস্পর অপরিচিত যেকোনো দুই শিক্ষার্থীর ঠিক $2$ জন সাধারণ পরিচিত ব্যক্তি আছে। শর্তগুলো পূরণ করে এমন সব ধনাত্মক পূর্ণসংখ্যা $n$ নির্ণয় করো।"
  },
  "answer": {
    "value": "No such n",
    "note": {
      "en": "Double counting forces $n=21$; but then the adjacency eigenvalues are $1\\pm\\sqrt7$ with multiplicities $\\tfrac12(20\\mp4\\sqrt7)$, which are not integers - so no such configuration (hence no $n$) exists.",
      "bn": "দ্বিগুণ গণনায় $n=21$ বাধ্যতামূলক; কিন্তু তখন adjacency eigenvalue $1\\pm\\sqrt7$, multiplicity $\\tfrac12(20\\mp4\\sqrt7)$, যা পূর্ণসংখ্যা নয় - তাই এমন বিন্যাস (তথা কোন $n$) নেই।"
    }
  },
  "concept": {
    "title": {
      "en": "Strongly regular graph: count, then check existence",
      "bn": "স্ট্রংলি রেগুলার গ্রাফ: গোনো, তারপর অস্তিত্ব যাচাই"
    },
    "intro": {
      "en": "Acquaintance is a graph. Degree $8$, adjacent pairs share $4$, non-adjacent share $2$: this is a strongly regular graph $\\mathrm{srg}(n,8,4,2)$. Parameters are forced by counting; but the parameters must also be *realisable*, which an eigenvalue check decides.",
      "bn": "পরিচয় একটি গ্রাফ। ডিগ্রি $8$, সংলগ্ন জোড়ায় সাধারণ $4$, অসংলগ্নে $2$: এটি স্ট্রংলি রেগুলার গ্রাফ $\\mathrm{srg}(n,8,4,2)$। পরামিতি গণনা থেকে আসে; কিন্তু পরামিতি *বাস্তবায়নযোগ্য* হতে হবে, যা eigenvalue যাচাই নির্ধারণ করে।"
    },
    "points": [
      {
        "en": "Model as a graph with degree $k=8$, $\\lambda=4$ (adjacent), $\\mu=2$ (non-adjacent).",
        "bn": "গ্রাফ মডেল: ডিগ্রি $k=8$, $\\lambda=4$ (সংলগ্ন), $\\mu=2$ (অসংলগ্ন)।"
      },
      {
        "en": "Double count edges from $N(v)$ to non-neighbours: $k(k-\\lambda-1)=(n-k-1)\\mu$, i.e. $8\\cdot3=(n-9)\\cdot2$, so $n=21$.",
        "bn": "$N(v)$ থেকে অ-প্রতিবেশীতে প্রান্ত দ্বিগুণ গোনো: $k(k-\\lambda-1)=(n-k-1)\\mu$, অর্থাৎ $8\\cdot3=(n-9)\\cdot2$, তাই $n=21$।"
      },
      {
        "en": "Check eigenvalues: $r,s=1\\pm\\sqrt7$ with multiplicities $\\tfrac12(20\\mp4\\sqrt7)\\approx4.71,15.29$, not integers - impossible.",
        "bn": "eigenvalue যাচাই: $r,s=1\\pm\\sqrt7$, multiplicity $\\tfrac12(20\\mp4\\sqrt7)\\approx4.71,15.29$, পূর্ণসংখ্যা নয় - অসম্ভব।"
      }
    ],
    "example": {
      "en": "Plug $k=8,\\lambda=4,\\mu=2$ into $k(k-\\lambda-1)=(n-k-1)\\mu$: left side $24$, so $(n-9)\\cdot2=24$, $n=21$.",
      "bn": "$k=8,\\lambda=4,\\mu=2$ কে $k(k-\\lambda-1)=(n-k-1)\\mu$-তে বসাও: বাম $24$, তাই $(n-9)\\cdot2=24$, $n=21$।"
    }
  },
  "hints": [
    {
      "en": "Turn students/acquaintances into a graph; name the parameters $k,\\lambda,\\mu$.",
      "bn": "শিক্ষার্থী/পরিচয়কে গ্রাফে পরিণত করো; পরামিতি $k,\\lambda,\\mu$ নাম দাও।"
    },
    {
      "en": "Double count the length-2 paths from a vertex to its non-neighbours.",
      "bn": "কোনো শীর্ষ থেকে অ-প্রতিবেশীতে দৈর্ঘ্য-2 পথ দ্বিগুণ গোনো।"
    },
    {
      "en": "Get $n=21$; now check whether the graph can exist.",
      "bn": "$n=21$ পাও; এখন গ্রাফটি থাকতে পারে কি না যাচাই করো।"
    },
    {
      "en": "Use eigenvalues/multiplicities - they must be non-negative integers.",
      "bn": "eigenvalue/multiplicity ব্যবহার করো - অবশ্যই অঋণাত্মক পূর্ণসংখ্যা হতে হবে।"
    }
  ],
  "solution": {
    "steps": [
      {
        "title": {
          "en": "Graph model",
          "bn": "গ্রাফ মডেল"
        },
        "body": {
          "en": "Acquaintance graph: regular of degree $8$; adjacent pairs have $4$ common neighbours, non-adjacent have $2$. So it would be $\\mathrm{srg}(n,8,4,2)$.",
          "bn": "পরিচয় গ্রাফ: ডিগ্রি $8$ নিয়মিত; সংলগ্নে $4$ সাধারণ প্রতিবেশী, অসংলগ্নে $2$। অর্থাৎ $\\mathrm{srg}(n,8,4,2)$।"
        }
      },
      {
        "title": {
          "en": "Counting gives n=21",
          "bn": "গণনায় n=21"
        },
        "body": {
          "en": "$k(k-\\lambda-1)=(n-k-1)\\mu$ gives $8\\cdot3=(n-9)\\cdot2$, so $n=21$.",
          "bn": "$k(k-\\lambda-1)=(n-k-1)\\mu$ দিলে $8\\cdot3=(n-9)\\cdot2$, তাই $n=21$।"
        }
      },
      {
        "title": {
          "en": "Existence fails",
          "bn": "অস্তিত্ব ব্যর্থ"
        },
        "body": {
          "en": "Eigenvalues solve $x^2+(\\mu-\\lambda)x+(\\mu-k)=x^2-2x-6=0$, so $r,s=1\\pm\\sqrt7$. Their multiplicities are $f,g=\\tfrac12\\bigl(20\\mp\\frac{56}{2\\sqrt7}\\bigr)=\\tfrac12(20\\mp4\\sqrt7)$, not integers.",
          "bn": "eigenvalue $x^2+(\\mu-\\lambda)x+(\\mu-k)=x^2-2x-6=0$ মেটায়, তাই $r,s=1\\pm\\sqrt7$। multiplicity $f,g=\\tfrac12\\bigl(20\\mp\\frac{56}{2\\sqrt7}\\bigr)=\\tfrac12(20\\mp4\\sqrt7)$, পূর্ণসংখ্যা নয়।"
        }
      },
      {
        "title": {
          "en": "Conclusion",
          "bn": "সিদ্ধান্ত"
        },
        "body": {
          "en": "A real graph needs integer multiplicities, so no such configuration exists; there is no valid positive integer $n$.",
          "bn": "বাস্তব গ্রাফে পূর্ণসংখ্যা multiplicity দরকার, তাই এমন বিন্যাস নেই; কোন বৈধ ধনাত্মক পূর্ণসংখ্যা $n$ নেই।"
        }
      }
    ],
    "finalAnswer": {
      "en": "No such $n$ exists",
      "bn": "এমন কোন $n$ নেই"
    }
  },
  "pitfalls": [
    {
      "en": "Stopping at $n=21$ without the existence (integrality) check.",
      "bn": "অস্তিত্ব (integrality) যাচাই না করে $n=21$-এ থেমে যাওয়া।"
    },
    {
      "en": "Swapping $\\lambda$ and $\\mu$.",
      "bn": "$\\lambda$ ও $\\mu$ অদলবদল করা।"
    }
  ],
  "transfer": {
    "problem": {
      "en": "What value of $n$ does the double counting force (before the existence check)?",
      "bn": "অস্তিত্ব যাচাইয়ের আগে দ্বিগুণ গণনা কোন $n$ দেয়?"
    },
    "answer": {
      "en": "$n=21$ (necessary but infeasible)",
      "bn": "$n=21$ (প্রয়োজনীয় কিন্তু অসম্ভব)"
    }
  },
  "verified": true
}
];
