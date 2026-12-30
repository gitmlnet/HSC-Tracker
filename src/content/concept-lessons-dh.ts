import type { ConceptBlock } from "./types";

export const conceptLessonsDh: Record<string, Partial<ConceptBlock>> = {
  "dhaka-hs-1": {
    "depth": 2,
    "prereq": [
      {
        "en": "Primes",
        "bn": "মৌলিক"
      },
      {
        "en": "Remainders mod 3",
        "bn": "3 দিয়ে ভাগশেষ"
      }
    ],
    "terms": [
      {
        "term": {
          "en": "Prime",
          "bn": "মৌলিক"
        },
        "meaning": {
          "en": "A whole number $>1$ with only $1$ and itself as divisors.",
          "bn": "$1$-এর চেয়ে বড়, কেবল $1$ ও নিজেকে উৎপাদক হিসেবে আছে এমন পূর্ণসংখ্যা।"
        },
        "example": {
          "en": "$2,3,5,7,11$.",
          "bn": "$2,3,5,7,11$।"
        }
      },
      {
        "term": {
          "en": "Remainder mod 3",
          "bn": "3 দিয়ে ভাগশেষ"
        },
        "meaning": {
          "en": "The remainder after dividing by $3$: it is $0$, $1$, or $2$.",
          "bn": "$3$ দিয়ে ভাগ করার পর ভাগশেষ: $0$, $1$, বা $2$।"
        },
        "example": {
          "en": "$8$ leaves $2$; $9$ leaves $0$.",
          "bn": "$8$-এর ভাগশেষ $2$; $9$-এর $0$।"
        }
      }
    ],
    "lesson": [
      {
        "title": {
          "en": "Look at the three numbers mod 3",
          "bn": "তিনটি সংখ্যাকে 3 দিয়ে ভাগশেষে দেখো"
        },
        "body": {
          "en": "The numbers are $p$, $p+2$, $p+4$. Mod $3$ these are $p$, $p+2$, $p+1$ — the three possible remainders $0,1,2$ in some order.",
          "bn": "সংখ্যাগুলো $p$, $p+2$, $p+4$। $3$ দিয়ে ভাগশেষে এগুলো $p$, $p+2$, $p+1$ — অর্থাৎ $0,1,2$ তিনটি ভাগশেষই কোনো ক্রমে।"
        },
        "example": {
          "en": "$p=4$: $4,6,8$ leave $1,0,2$.",
          "bn": "$p=4$: $4,6,8$-এর ভাগশেষ $1,0,2$।"
        }
      },
      {
        "title": {
          "en": "Force the multiple of 3 to be prime",
          "bn": "3-এর গুণিতকটিকে মৌলিক হতে বাধ্য করো"
        },
        "body": {
          "en": "One of the three is divisible by $3$. It is also prime, and the only prime divisible by $3$ is $3$ itself.",
          "bn": "তিনটির একটি $3$ দ্বারা বিভাজ্য। সেটি মৌলিকও, আর $3$ দ্বারা বিভাজ্য একমাত্র মৌলিক হলো $3$।"
        },
        "example": {
          "en": "So one of $p,p+2,p+4$ equals $3$.",
          "bn": "তাই $p,p+2,p+4$-এর একটি $3$।"
        }
      },
      {
        "title": {
          "en": "Test the three cases",
          "bn": "তিনটি ক্ষেত্র যাচাই করো"
        },
        "body": {
          "en": "$p=3$: $3,5,7$ are all prime ✓. $p+2=3$ gives $p=1$ (not prime). $p+4=3$ gives $p=-1$ (not positive).",
          "bn": "$p=3$: $3,5,7$ সবই মৌলিক ✓। $p+2=3$ হলে $p=1$ (মৌলিক নয়)। $p+4=3$ হলে $p=-1$ (ধনাত্মক নয়)।"
        },
        "example": {
          "en": "Only $p=3$ works.",
          "bn": "কেবল $p=3$ কাজ করে।"
        }
      },
      {
        "title": {
          "en": "Sum the values",
          "bn": "মানগুলো যোগ করো"
        },
        "body": {
          "en": "The only value is $3$, so the sum is $3$.",
          "bn": "একমাত্র মান $3$, তাই যোগফল $3$।"
        },
        "example": {
          "en": "$3$.",
          "bn": "$3$।"
        }
      }
    ],
    "traps": [
      {
        "en": "Forgetting that $3$ itself is one of the candidates.",
        "bn": "$3$ নিজেও প্রার্থী — ভুলে যাওয়া।"
      },
      {
        "en": "Testing many primes instead of using the mod-3 argument.",
        "bn": "মড-৩ যুক্তির বদলে অনেক মৌলিক পরীক্ষা করা।"
      }
    ],
    "checks": [
      {
        "q": {
          "en": "Among $p,p+2,p+4$, one number is always divisible by…",
          "bn": "$p,p+2,p+4$-এর মধ্যে একটি সংখ্যা সর্বদা কোনটি দ্বারা বিভাজ্য?"
        },
        "options": [
          {
            "en": "$3$",
            "bn": "$3$"
          },
          {
            "en": "$2$",
            "bn": "$2$"
          },
          {
            "en": "$5$",
            "bn": "$5$"
          }
        ],
        "answer": 0,
        "explain": {
          "en": "Their remainders mod $3$ are $0,1,2$ in some order, so one is divisible by $3$.",
          "bn": "$3$ দিয়ে ভাগশেষগুলো $0,1,2$, তাই একটি $3$ দ্বারা বিভাজ্য।"
        }
      }
    ],
    "formal": {
      "en": "For any integer $p$, one of $p,p+2,p+4$ is divisible by $3$.",
      "bn": "যেকোনো পূর্ণসংখ্যা $p$-এর জন্য $p,p+2,p+4$-এর একটি $3$ দ্বারা বিভাজ্য।"
    }
  },
  "dhaka-hs-2": {
    "depth": 2,
    "prereq": [
      {
        "en": "Parity",
        "bn": "জোড়-বিজোড়"
      },
      {
        "en": "Checkerboard",
        "bn": "ছকবোর্ড"
      }
    ],
    "terms": [
      {
        "term": {
          "en": "Balanced",
          "bn": "ভারসাম্যপূর্ণ"
        },
        "meaning": {
          "en": "Every rectangle has black and white counts differing by at most $1$.",
          "bn": "প্রতিটি আয়তক্ষেত্রে কালো ও সাদার সংখ্যার পার্থক্য সর্বোচ্চ $1$।"
        },
        "example": {
          "en": "A $2\\times2$ with two of each is balanced.",
          "bn": "দুইটি করে থাকা $2\\times2$ ভারসাম্যপূর্ণ।"
        }
      },
      {
        "term": {
          "en": "Checkerboard",
          "bn": "ছকবোর্ড"
        },
        "meaning": {
          "en": "Colours alternate like a chessboard, so neighbours always differ.",
          "bn": "রং দাবাবোর্ডের মতো বদলায়, তাই পাশাপাশি ঘর সর্বদা আলাদা।"
        },
        "example": {
          "en": "B W / W B.",
          "bn": "ক স / স ক।"
        }
      }
    ],
    "lesson": [
      {
        "title": {
          "en": "Use the smallest rectangle",
          "bn": "সবচেয়ে ছোট আয়তক্ষেত্র ব্যবহার করো"
        },
        "body": {
          "en": "A $1\\times2$ rectangle has two cells. If both were the same colour, the difference would be $2$, which is not allowed. So it holds one black and one white.",
          "bn": "$1\\times2$ আয়তক্ষেত্রে দুই ঘর। দুটিই একই রং হলে পার্থক্য $2$ হতো, যা নিষিদ্ধ। তাই এক কালো এক সাদা।"
        },
        "example": {
          "en": "Difference $0$, not $2$.",
          "bn": "পার্থক্য $0$, $2$ নয়।"
        }
      },
      {
        "title": {
          "en": "Conclude neighbours differ",
          "bn": "পাশাপাশি ঘর আলাদা — সিদ্ধান্ত"
        },
        "body": {
          "en": "Applying this horizontally and vertically, every pair of adjacent cells differs.",
          "bn": "অনুভূমিক ও উল্লম্বভাবে প্রয়োগ করলে প্রতিটি পাশাপাশি ঘর আলাদা হয়।"
        },
        "example": {
          "en": "This is exactly the checkerboard rule.",
          "bn": "এটিই ছকবোর্ডের নিয়ম।"
        }
      },
      {
        "title": {
          "en": "Count the colourings",
          "bn": "রংকরণ গোনো"
        },
        "body": {
          "en": "A checkerboard is fixed once you choose the colour of one cell: $2$ choices.",
          "bn": "একটি ঘরের রং ঠিক করলেই ছকবোর্ড নির্ধারিত: $2$টি বিকল্প।"
        },
        "example": {
          "en": "Two colourings.",
          "bn": "দুটি রংকরণ।"
        }
      },
      {
        "title": {
          "en": "Check they are balanced",
          "bn": "ভারসাম্যপূর্ণ কিনা যাচাই করো"
        },
        "body": {
          "en": "In a checkerboard any rectangle has counts differing by $0$ or $1$, so both colourings are balanced.",
          "bn": "ছকবোর্ডে যেকোনো আয়তক্ষেত্রে সংখ্যার পার্থক্য $0$ বা $1$, তাই দুটিই ভারসাম্যপূর্ণ।"
        },
        "example": {
          "en": "Answer $2$.",
          "bn": "উত্তর $2$।"
        }
      }
    ],
    "traps": [
      {
        "en": "Thinking the difference must be $0$ for every rectangle (only $1\\times2$ forces that).",
        "bn": "প্রতিটি আয়তক্ষেত্রে পার্থক্য $0$ ভাবা (কেবল $1\\times2$-এ তা বাধ্যতামূলক)।"
      },
      {
        "en": "Forgetting the second colouring (swap black and white).",
        "bn": "দ্বিতীয় রংকরণ ভুলে যাওয়া (কালো-সাদা বদল)।"
      }
    ],
    "checks": [
      {
        "q": {
          "en": "A $1\\times2$ rectangle in a balanced colouring must contain…",
          "bn": "ভারসাম্যপূর্ণ রংকরণে $1\\times2$ আয়তক্ষেত্রে থাকবে…"
        },
        "options": [
          {
            "en": "one black and one white",
            "bn": "এক কালো এক সাদা"
          },
          {
            "en": "two black",
            "bn": "দুই কালো"
          },
          {
            "en": "two white",
            "bn": "দুই সাদা"
          }
        ],
        "answer": 0,
        "explain": {
          "en": "Two of the same colour would give difference $2$, which is forbidden.",
          "bn": "একই রঙের দুটি হলে পার্থক্য $2$ হতো, যা নিষিদ্ধ।"
        }
      }
    ],
    "formal": {
      "en": "A colouring is balanced iff it is a checkerboard; there are $2$ such colourings.",
      "bn": "রংকরণ ভারসাম্যপূর্ণ হয় ঠিক যখন এটি ছকবোর্ড; এমন $2$টি রংকরণ আছে।"
    }
  },
  "dhaka-hs-4": {
    "depth": 2,
    "prereq": [
      {
        "en": "Divisibility by 9",
        "bn": "9 দ্বারা বিভাজ্যতা"
      },
      {
        "en": "Rearrangement",
        "bn": "পুনর্বিন্যাস"
      }
    ],
    "terms": [
      {
        "term": {
          "en": "Digit sum rule",
          "bn": "অঙ্কসমষ্টির নিয়ম"
        },
        "meaning": {
          "en": "A number is divisible by $9$ exactly when its digit sum is.",
          "bn": "সংখ্যাটি $9$ দ্বারা বিভাজ্য হয় ঠিক যখন এর অঙ্কসমষ্টি $9$ দ্বারা বিভাজ্য।"
        },
        "example": {
          "en": "$123$: $1+2+3=6$, not divisible by $9$.",
          "bn": "$123$: $1+2+3=6$, $9$ দ্বারা বিভাজ্য নয়।"
        }
      },
      {
        "term": {
          "en": "Reverse $R$",
          "bn": "উল্টো $R$"
        },
        "meaning": {
          "en": "$R$ is $N$ written backwards.",
          "bn": "$R$ হলো $N$-কে উল্টো করে লেখা।"
        },
        "example": {
          "en": "$N=123$, $R=321$.",
          "bn": "$N=123$, $R=321$।"
        }
      }
    ],
    "lesson": [
      {
        "title": {
          "en": "Why the remainder is $0$",
          "bn": "ভাগশেষ $0$ কেন"
        },
        "body": {
          "en": "Both $N$ and $R$ use digits $1,\\ldots,9$, so each digit sum is $45$, divisible by $9$. Hence $N+R$ is divisible by $9$: $r=0$, $Q=(N+R)/9$.",
          "bn": "$N$ ও $R$ উভয়েই $1,\\ldots,9$ অঙ্ক ব্যবহার করে, তাই অঙ্কসমষ্টি $45$, $9$ দ্বারা বিভাজ্য। তাই $N+R$, $9$ দ্বারা বিভাজ্য: $r=0$, $Q=(N+R)/9$।"
        },
        "example": {
          "en": "$45=9\\cdot5$.",
          "bn": "$45=9\\cdot5$।"
        }
      },
      {
        "title": {
          "en": "Simplify what you must maximise",
          "bn": "যা সর্বোচ্চ করতে হবে তা সরল করো"
        },
        "body": {
          "en": "$Q-R=(N+R)/9-R=(N-8R)/9$. So maximise $N-8R$.",
          "bn": "$Q-R=(N+R)/9-R=(N-8R)/9$। তাই $N-8R$ সর্বোচ্চ করো।"
        },
        "example": {
          "en": "Maximise $N-8R$.",
          "bn": "$N-8R$ সর্বোচ্চ করো।"
        }
      },
      {
        "title": {
          "en": "Write it as a weighted digit sum",
          "bn": "ভারযুক্ত অঙ্কসমষ্টি হিসেবে লেখো"
        },
        "body": {
          "en": "$N-8R=\\sum_i d_i(10^{8-i}-8\\cdot10^i)$. The coefficients shrink as $i$ grows, so put the largest digits at the front: $N=987654321$.",
          "bn": "$N-8R=\\sum_i d_i(10^{8-i}-8\\cdot10^i)$। $i$ বাড়লে সহগ কমে, তাই বড় অঙ্ক সামনে: $N=987654321$।"
        },
        "example": {
          "en": "$N$ decreasing.",
          "bn": "$N$ কমতির ক্রমে।"
        }
      },
      {
        "title": {
          "en": "Evaluate",
          "bn": "হিসাব করো"
        },
        "body": {
          "en": "For $N=987654321$, $Q-R=1$, the maximum.",
          "bn": "$N=987654321$-এর জন্য $Q-R=1$, যা সর্বোচ্চ।"
        },
        "example": {
          "en": "$1$.",
          "bn": "$1$।"
        }
      }
    ],
    "traps": [
      {
        "en": "Maximising $N$ alone instead of $N-8R$.",
        "bn": "$N-8R$-এর বদলে কেবল $N$ সর্বোচ্চ করা।"
      },
      {
        "en": "Forgetting that changing $N$ also changes $R$.",
        "bn": "$N$ বদলালে $R$-ও বদলায় — ভুলে যাওয়া।"
      }
    ],
    "checks": [
      {
        "q": {
          "en": "What is the digit sum of $1+2+\\cdots+9$?",
          "bn": "$1+2+\\cdots+9$-এর অঙ্কসমষ্টি কত?"
        },
        "options": [
          {
            "en": "$45$",
            "bn": "$45$"
          },
          {
            "en": "$36$",
            "bn": "$36$"
          },
          {
            "en": "$54$",
            "bn": "$54$"
          }
        ],
        "answer": 0,
        "explain": {
          "en": "$1+2+\\cdots+9=45$, divisible by $9$.",
          "bn": "$1+2+\\cdots+9=45$, $9$ দ্বারা বিভাজ্য।"
        }
      }
    ],
    "formal": {
      "en": "$r=0$, $Q-R=(N-8R)/9$; rearrangement gives $N=987654321$ and $Q-R=1$.",
      "bn": "$r=0$, $Q-R=(N-8R)/9$; পুনর্বিন্যাসে $N=987654321$ ও $Q-R=1$।"
    }
  },
  "dhaka-hs-6": {
    "depth": 2,
    "prereq": [
      {
        "en": "Angles in a triangle",
        "bn": "ত্রিভুজের কোণ"
      },
      {
        "en": "Circumradius",
        "bn": "পরিবৃত্তের ব্যাসার্ধ"
      }
    ],
    "terms": [
      {
        "term": {
          "en": "Cyclic",
          "bn": "বৃত্তস্থ"
        },
        "meaning": {
          "en": "All vertices lie on one circle.",
          "bn": "সব শীর্ষবিন্দু এক বৃত্তের উপর।"
        },
        "example": {
          "en": "$A,B,C$ on a circle.",
          "bn": "$A,B,C$ একটি বৃত্তে।"
        }
      },
      {
        "term": {
          "en": "Circumradius formula",
          "bn": "পরিবৃত্তের ব্যাসার্ধের সূত্র"
        },
        "meaning": {
          "en": "$R=\\frac{a}{2\\sin A}$ for side $a$ opposite angle $A$.",
          "bn": "$A$ কোণের বিপরীত $a$ বাহুর জন্য $R=\\frac{a}{2\\sin A}$।"
        },
        "example": {
          "en": "$a=3$, $A=30^\\circ$: $R=\\frac3{2\\cdot0.5}=3$.",
          "bn": "$a=3$, $A=30^\\circ$: $R=\\frac3{2\\cdot0.5}=3$।"
        }
      }
    ],
    "lesson": [
      {
        "title": {
          "en": "Find the angle at $C$",
          "bn": "$C$-তে কোণ বের করো"
        },
        "body": {
          "en": "In $\\triangle ACD$: $\\angle ACD=180^\\circ-80^\\circ-40^\\circ=60^\\circ$. Since $B,C,D$ are collinear with $D$ beyond $C$, $\\angle ACB=180^\\circ-60^\\circ=120^\\circ$.",
          "bn": "$\\triangle ACD$-এ $\\angle ACD=180^\\circ-80^\\circ-40^\\circ=60^\\circ$। $B,C,D$ সমরেখ ও $D$, $C$-এর পরে, তাই $\\angle ACB=180^\\circ-60^\\circ=120^\\circ$।"
        },
        "example": {
          "en": "$\\angle ACB=120^\\circ$, not $60^\\circ$.",
          "bn": "$\\angle ACB=120^\\circ$, $60^\\circ$ নয়।"
        }
      },
      {
        "title": {
          "en": "Use the Langley angle chase",
          "bn": "ল্যাংলি কোণ-অনুসরণ ব্যবহার করো"
        },
        "body": {
          "en": "The conditions $E\\in AD$, $AC=DE$, $\\angle CBE=20^\\circ$ give the standard Langley chase result $\\angle BAC=30^\\circ$.",
          "bn": "$E\\in AD$, $AC=DE$, $\\angle CBE=20^\\circ$ শর্তগুলো ল্যাংলির পরিচিত ফল $\\angle BAC=30^\\circ$ দেয়।"
        },
        "example": {
          "en": "$\\angle BAC=30^\\circ$.",
          "bn": "$\\angle BAC=30^\\circ$।"
        }
      },
      {
        "title": {
          "en": "Apply the circumradius formula",
          "bn": "পরিবৃত্তের ব্যাসার্ধের সূত্র প্রয়োগ করো"
        },
        "body": {
          "en": "$R=\\frac{BC}{2\\sin\\angle BAC}=\\frac3{2\\sin30^\\circ}=3$.",
          "bn": "$R=\\frac{BC}{2\\sin\\angle BAC}=\\frac3{2\\sin30^\\circ}=3$।"
        },
        "example": {
          "en": "$\\sin30^\\circ=\\frac12$, so $R=3$.",
          "bn": "$\\sin30^\\circ=\\frac12$, তাই $R=3$।"
        }
      },
      {
        "title": {
          "en": "Cube it",
          "bn": "ঘন করো"
        },
        "body": {
          "en": "$R^3=3^3=27$.",
          "bn": "$R^3=3^3=27$।"
        },
        "example": {
          "en": "$27$.",
          "bn": "$27$।"
        }
      }
    ],
    "traps": [
      {
        "en": "Using $\\angle ACB=60^\\circ$ instead of $120^\\circ$.",
        "bn": "$120^\\circ$-এর বদলে $\\angle ACB=60^\\circ$ ব্যবহার।"
      },
      {
        "en": "Forgetting the factor $2$ in $2\\sin A$.",
        "bn": "$2\\sin A$-তে $2$ ভুলে যাওয়া।"
      }
    ],
    "checks": [
      {
        "q": {
          "en": "With $BC=3$ and $\\angle BAC=30^\\circ$, the circumradius is…",
          "bn": "$BC=3$ ও $\\angle BAC=30^\\circ$ হলে পরিবৃত্তের ব্যাসার্ধ…"
        },
        "options": [
          {
            "en": "$3$",
            "bn": "$3$"
          },
          {
            "en": "$6$",
            "bn": "$6$"
          },
          {
            "en": "$1.5$",
            "bn": "$1.5$"
          }
        ],
        "answer": 0,
        "explain": {
          "en": "$R=\\frac3{2\\sin30^\\circ}=\\frac3{1}=3$.",
          "bn": "$R=\\frac3{2\\sin30^\\circ}=\\frac3{1}=3$।"
        }
      }
    ],
    "formal": {
      "en": "$R=\\frac{a}{2\\sin A}$; here $R=3$, so $R^3=27$.",
      "bn": "$R=\\frac{a}{2\\sin A}$; এখানে $R=3$, তাই $R^3=27$।"
    }
  },
  "dhaka-hs-7": {
    "depth": 2,
    "prereq": [
      {
        "en": "Functions",
        "bn": "ফাংশন"
      },
      {
        "en": "Cosine",
        "bn": "কোসাইন"
      }
    ],
    "terms": [
      {
        "term": {
          "en": "Functional equation",
          "bn": "ফাংশনাল সমীকরণ"
        },
        "meaning": {
          "en": "An equation that must hold for all inputs and determines an unknown function.",
          "bn": "সব ইনপুটের জন্য সত্য যে সমীকরণ অজানা ফাংশন নির্ধারণ করে।"
        },
        "example": {
          "en": "$f(x+y)=f(x)+f(y)$.",
          "bn": "$f(x+y)=f(x)+f(y)$।"
        }
      },
      {
        "term": {
          "en": "d'Alembert equation",
          "bn": "ডালেম্বের সমীকরণ"
        },
        "meaning": {
          "en": "$f(a+y)+f(a-y)=2f(a)\\cos y$; its smooth solutions are $A\\cos t+B\\sin t$.",
          "bn": "$f(a+y)+f(a-y)=2f(a)\\cos y$; এর মসৃণ সমাধান $A\\cos t+B\\sin t$।"
        },
        "example": {
          "en": "$f(t)=\\cos t$ satisfies it.",
          "bn": "$f(t)=\\cos t$ এটি সিদ্ধ করে।"
        }
      }
    ],
    "lesson": [
      {
        "title": {
          "en": "Rename the messy input",
          "bn": "জটিল ইনপুটের নাম বদলাও"
        },
        "body": {
          "en": "Put $a=\\frac1{1-x}$. As $x$ varies, $a$ runs over all reals except $0$, so the equation is $f(a+y)+f(a-y)=2f(a)\\cos y$.",
          "bn": "$a=\\frac1{1-x}$ ধরো। $x$ বদলালে $a$ শূন্য ছাড়া সব বাস্তব মান নেয়, তাই সমীকরণ $f(a+y)+f(a-y)=2f(a)\\cos y$।"
        },
        "example": {
          "en": "The $x$ is gone; only $a,y$ remain.",
          "bn": "$x$ চলে গেল; কেবল $a,y$।"
        }
      },
      {
        "title": {
          "en": "Recognise the standard equation",
          "bn": "প্রমিত সমীকরণ চিনে নাও"
        },
        "body": {
          "en": "This is d'Alembert's equation. Its smooth solutions are $f(t)=A\\cos t+B\\sin t$.",
          "bn": "এটি ডালেম্বের সমীকরণ। এর মসৃণ সমাধান $f(t)=A\\cos t+B\\sin t$।"
        },
        "example": {
          "en": "$A,B$ are constants to fix.",
          "bn": "$A,B$ নির্ধারণ করতে হবে।"
        }
      },
      {
        "title": {
          "en": "Fix $A$ and $B$",
          "bn": "$A$ ও $B$ নির্ধারণ করো"
        },
        "body": {
          "en": "$f(0)=A\\cos0+B\\sin0=A=1$. $f(\\frac\\pi2)=A\\cos\\frac\\pi2+B\\sin\\frac\\pi2=B=0$. Hence $f(t)=\\cos t$.",
          "bn": "$f(0)=A\\cos0+B\\sin0=A=1$। $f(\\frac\\pi2)=A\\cos\\frac\\pi2+B\\sin\\frac\\pi2=B=0$। তাই $f(t)=\\cos t$।"
        },
        "example": {
          "en": "$A=1$, $B=0$.",
          "bn": "$A=1$, $B=0$।"
        }
      },
      {
        "title": {
          "en": "Evaluate at $\\pi$",
          "bn": "$\\pi$-তে মান বের করো"
        },
        "body": {
          "en": "$f(\\pi)=\\cos\\pi=-1$, so $|f(\\pi)|=1$.",
          "bn": "$f(\\pi)=\\cos\\pi=-1$, তাই $|f(\\pi)|=1$।"
        },
        "example": {
          "en": "$1$.",
          "bn": "$1$।"
        }
      }
    ],
    "traps": [
      {
        "en": "Leaving $B$ undetermined — $f(\\frac{\\pi}{2})=0$ forces $B=0$.",
        "bn": "$B$ অনির্ধারিত রাখা — $f(\\frac{\\pi}{2})=0$ থেকে $B=0$।"
      },
      {
        "en": "Assuming $f$ is linear; the cosine solution is the right family.",
        "bn": "$f$ রৈখিক ধরা; সঠিক পরিবার কোসাইন।"
      }
    ],
    "checks": [
      {
        "q": {
          "en": "What is $\\cos\\pi$?",
          "bn": "$\\cos\\pi$ কত?"
        },
        "options": [
          {
            "en": "$-1$",
            "bn": "$-1$"
          },
          {
            "en": "$1$",
            "bn": "$1$"
          },
          {
            "en": "$0$",
            "bn": "$0$"
          }
        ],
        "answer": 0,
        "explain": {
          "en": "$\\cos\\pi=-1$, so $|f(\\pi)|=1$.",
          "bn": "$\\cos\\pi=-1$, তাই $|f(\\pi)|=1$।"
        }
      }
    ],
    "formal": {
      "en": "The equation is d'Alembert's; with $f(0)=1$, $f(\\frac{\\pi}{2})=0$ we get $f(t)=\\cos t$.",
      "bn": "সমীকরণটি ডালেম্বের; $f(0)=1$, $f(\\frac{\\pi}{2})=0$ হলে $f(t)=\\cos t$।"
    }
  },
  "dhaka-hs-8": {
    "depth": 2,
    "prereq": [
      {
        "en": "Circumcircle",
        "bn": "পরিবৃত্ত"
      },
      {
        "en": "Coordinates",
        "bn": "স্থানাঙ্ক"
      }
    ],
    "terms": [
      {
        "term": {
          "en": "Circumcentre",
          "bn": "পরিকেন্দ্র"
        },
        "meaning": {
          "en": "The centre $O$ of the circle through $A,B,C$.",
          "bn": "$A,B,C$ দিয়ে যাওয়া বৃত্তের কেন্দ্র $O$।"
        },
        "example": {
          "en": "$OA=OB=OC$.",
          "bn": "$OA=OB=OC$।"
        }
      },
      {
        "term": {
          "en": "Diameter circle",
          "bn": "ব্যাস-বৃত্ত"
        },
        "meaning": {
          "en": "Points $X$ with $\\angle AXO=90^\\circ$ lie on the circle with diameter $AO$.",
          "bn": "$\\angle AXO=90^\\circ$ এমন $X$ বিন্দু $AO$ ব্যাসের বৃত্তে থাকে।"
        },
        "example": {
          "en": "Thales' theorem.",
          "bn": "থ্যালেসের উপপাদ্য।"
        }
      }
    ],
    "lesson": [
      {
        "title": {
          "en": "Normalise the figure",
          "bn": "চিত্রটি স্বাভাবিক করো"
        },
        "body": {
          "en": "The ratio is unchanged by scaling, so set the circumradius to $1$ and $O=(0,0)$.",
          "bn": "অনুপাত স্কেলিংয়ে বদলায় না, তাই পরিবৃত্তের ব্যাসার্ধ $1$ ও $O=(0,0)$ ধরো।"
        },
        "example": {
          "en": "Scale-invariant.",
          "bn": "স্কেল-অপরিবর্তনীয়।"
        }
      },
      {
        "title": {
          "en": "Locate $D$",
          "bn": "$D$ কোথায় বের করো"
        },
        "body": {
          "en": "$OD\\perp AD$ means $\\angle ADO=90^\\circ$, so $D$ lies on the circle with diameter $AO$. Also $D$ lies on circle $(BOC)$. So $D$ is their second intersection.",
          "bn": "$OD\\perp AD$ মানে $\\angle ADO=90^\\circ$, তাই $D$, $AO$ ব্যাসের বৃত্তে। আবার $D$, বৃত্ত $(BOC)$-তে। তাই $D$ তাদের দ্বিতীয় ছেদ।"
        },
        "example": {
          "en": "$D$ is fixed by two circles.",
          "bn": "$D$ দুই বৃত্ত দ্বারা নির্ধারিত।"
        }
      },
      {
        "title": {
          "en": "Compute the ratio",
          "bn": "অনুপাত হিসাব করো"
        },
        "body": {
          "en": "With coordinates (for example $AB=1$, $BC=1$, $AC=\\frac95$) one gets $\\frac{AD}{BD+CD}=\\frac{45}{106}$.",
          "bn": "স্থানাঙ্কে (যেমন $AB=1$, $BC=1$, $AC=\\frac95$) পাওয়া যায় $\\frac{AD}{BD+CD}=\\frac{45}{106}$।"
        },
        "example": {
          "en": "$\\frac{45}{106}$ in lowest terms.",
          "bn": "$\\frac{45}{106}$ লঘিষ্ঠ রূপে।"
        }
      },
      {
        "title": {
          "en": "Read off the answer",
          "bn": "উত্তর পড়ে নাও"
        },
        "body": {
          "en": "$m=45$, $n=106$, so $n-2m=106-90=16$.",
          "bn": "$m=45$, $n=106$, তাই $n-2m=106-90=16$।"
        },
        "example": {
          "en": "$16$.",
          "bn": "$16$।"
        }
      }
    ],
    "traps": [
      {
        "en": "Assuming $D$ is the midpoint of an arc — it is defined by two circles.",
        "bn": "$D$-কে চাপের মধ্যবিন্দু ধরা — এটি দুই বৃত্তে নির্ধারিত।"
      },
      {
        "en": "Forgetting that the ratio does not depend on the scale.",
        "bn": "অনুপাত স্কেলের উপর নির্ভর করে না — ভুলে যাওয়া।"
      }
    ],
    "checks": [
      {
        "q": {
          "en": "If $\\angle ADO=90^\\circ$, then $D$ lies on…",
          "bn": "$\\angle ADO=90^\\circ$ হলে $D$ থাকে…"
        },
        "options": [
          {
            "en": "the circle with diameter $AO$",
            "bn": "$AO$ ব্যাসের বৃত্তে"
          },
          {
            "en": "the line $AO$",
            "bn": "$AO$ রেখায়"
          },
          {
            "en": "the circle with radius $AD$",
            "bn": "$AD$ ব্যাসার্ধের বৃত্তে"
          }
        ],
        "answer": 0,
        "explain": {
          "en": "By Thales, a right angle at $D$ means $D$ is on the circle with diameter $AO$.",
          "bn": "থ্যালেস অনুযায়ী $D$-তে সমকোণ মানে $D$, $AO$ ব্যাসের বৃত্তে।"
        }
      }
    ],
    "formal": {
      "en": "$OD\\perp AD$ puts $D$ on the diameter circle of $AO$; intersecting with circle$(BOC)$ fixes $D$.",
      "bn": "$OD\\perp AD$ হলে $D$, $AO$-এর ব্যাস-বৃত্তে; বৃত্ত$(BOC)$-এর সাথে ছেদে $D$ নির্ধারিত।"
    }
  }
};
