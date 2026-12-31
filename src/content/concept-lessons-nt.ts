import type { ConceptBlock } from "./types";

export const conceptLessonsNt: Record<string, Partial<ConceptBlock>> = {
  "national-hs-1": {
    "depth": 1,
    "prereq": [
      {
        "en": "Ratios",
        "bn": "অনুপাত"
      },
      {
        "en": "Substitution",
        "bn": "প্রতিস্থাপন"
      }
    ],
    "terms": [
      {
        "term": {
          "en": "Ratio",
          "bn": "অনুপাত"
        },
        "meaning": {
          "en": "$\\frac{b}{a}=5$ means $b=5a$: $b$ is five copies of $a$.",
          "bn": "$\\frac{b}{a}=5$ মানে $b=5a$: $b$ হলো $a$-এর পাঁচ গুণ।"
        },
        "example": {
          "en": "If $a=2$, then $b=10$.",
          "bn": "$a=2$ হলে $b=10$।"
        }
      }
    ],
    "lesson": [
      {
        "title": {
          "en": "Write everything using $a$",
          "bn": "সবকিছু $a$ দিয়ে লেখো"
        },
        "body": {
          "en": "$b=5a$ and $c=7b=7\\cdot5a=35a$.",
          "bn": "$b=5a$ এবং $c=7b=7\\cdot5a=35a$।"
        },
        "example": {
          "en": "$b=5a$, $c=35a$.",
          "bn": "$b=5a$, $c=35a$।"
        }
      },
      {
        "title": {
          "en": "Substitute into the target",
          "bn": "লক্ষ্যে বসাও"
        },
        "body": {
          "en": "$\\frac{a+b}{b+c}=\\frac{a+5a}{5a+35a}=\\frac{6a}{40a}$.",
          "bn": "$\\frac{a+b}{b+c}=\\frac{a+5a}{5a+35a}=\\frac{6a}{40a}$।"
        },
        "example": {
          "en": "$\\frac{6a}{40a}$.",
          "bn": "$\\frac{6a}{40a}$।"
        }
      },
      {
        "title": {
          "en": "Cancel $a$",
          "bn": "$a$ কাটো"
        },
        "body": {
          "en": "$\\frac{6a}{40a}=\\frac6{40}=\\frac3{20}$.",
          "bn": "$\\frac{6a}{40a}=\\frac6{40}=\\frac3{20}$।"
        },
        "example": {
          "en": "$\\frac3{20}$.",
          "bn": "$\\frac3{20}$।"
        }
      }
    ],
    "traps": [
      {
        "en": "Trying to find a numerical $a$ — it cancels, so any nonzero $a$ works.",
        "bn": "$a$-এর সংখ্যা মান খোঁজা — এটি কেটে যায়, যেকোনো অশূন্য $a$ কাজ করে।"
      }
    ],
    "checks": [
      {
        "q": {
          "en": "If $b/a=5$, then $b$ equals…",
          "bn": "$b/a=5$ হলে $b$ সমান…"
        },
        "options": [
          {
            "en": "$5a$",
            "bn": "$5a$"
          },
          {
            "en": "$a/5$",
            "bn": "$a/5$"
          },
          {
            "en": "$a+5$",
            "bn": "$a+5$"
          }
        ],
        "answer": 0,
        "explain": {
          "en": "$b/a=5$ means $b=5a$.",
          "bn": "$b/a=5$ মানে $b=5a$।"
        }
      }
    ],
    "formal": {
      "en": "From $b=5a$, $c=7b$: $\\frac{a+b}{b+c}=\\frac{6a}{40a}=\\frac3{20}$.",
      "bn": "$b=5a$, $c=7b$ থেকে: $\\frac{a+b}{b+c}=\\frac{6a}{40a}=\\frac3{20}$।"
    }
  },
  "national-hs-2": {
    "depth": 2,
    "prereq": [
      {
        "en": "Symmetry",
        "bn": "প্রতিসাম্য"
      },
      {
        "en": "Roots",
        "bn": "মূল"
      }
    ],
    "terms": [
      {
        "term": {
          "en": "Symmetry about $x=1$",
          "bn": "$x=1$ সম্পর্কে প্রতিসাম্য"
        },
        "meaning": {
          "en": "$f(1+x)=f(1-x)$ means the graph looks the same left and right of $1$.",
          "bn": "$f(1+x)=f(1-x)$ মানে $1$-এর দুই পাশে গ্রাফ একই দেখায়।"
        },
        "example": {
          "en": "$f(t)=f(2-t)$.",
          "bn": "$f(t)=f(2-t)$।"
        }
      },
      {
        "term": {
          "en": "Root",
          "bn": "মূল"
        },
        "meaning": {
          "en": "A number $r$ with $f(r)=0$.",
          "bn": "$f(r)=0$ যে সংখ্যার জন্য।"
        },
        "example": {
          "en": "$f(x)=x-3$ has root $3$.",
          "bn": "$f(x)=x-3$-এর মূল $3$।"
        }
      }
    ],
    "lesson": [
      {
        "title": {
          "en": "Rewrite the symmetry",
          "bn": "প্রতিসাম্য নতুন করে লেখো"
        },
        "body": {
          "en": "Put $t=1+x$; then $x=t-1$ and $1-x=2-t$, so $f(t)=f(2-t)$.",
          "bn": "$t=1+x$ ধরো; তখন $x=t-1$ ও $1-x=2-t$, তাই $f(t)=f(2-t)$।"
        },
        "example": {
          "en": "$f(3)=f(-1)$.",
          "bn": "$f(3)=f(-1)$।"
        }
      },
      {
        "title": {
          "en": "Pair the roots",
          "bn": "মূলগুলো জোড়া বাঁধো"
        },
        "body": {
          "en": "If $r$ is a root, then $f(2-r)=f(r)=0$, so $2-r$ is also a root. Each pair $\\{r,2-r\\}$ sums to $2$.",
          "bn": "$r$ মূল হলে $f(2-r)=f(r)=0$, তাই $2-r$-ও মূল। প্রতিটি জোড়া $\\{r,2-r\\}$-এর যোগফল $2$।"
        },
        "example": {
          "en": "$3$ and $-1$ pair, sum $2$.",
          "bn": "$3$ ও $-1$ জোড়া, যোগফল $2$।"
        }
      },
      {
        "title": {
          "en": "Check the centre",
          "bn": "কেন্দ্র যাচাই করো"
        },
        "body": {
          "en": "The only self-paired value is $r=1$. If $1$ were a root, the number of roots would be odd. There are $2026$ (even), so $1$ is not a root.",
          "bn": "একমাত্র নিজের সাথে জোড়া পড়া মান $r=1$। $1$ মূল হলে মূলসংখ্যা বিজোড় হতো। আছে $2026$ (জোড়), তাই $1$ মূল নয়।"
        },
        "example": {
          "en": "$2026$ is even.",
          "bn": "$2026$ জোড়।"
        }
      },
      {
        "title": {
          "en": "Sum the pairs",
          "bn": "জোড়াগুলোর যোগফল"
        },
        "body": {
          "en": "$2026/2=1013$ pairs, each sum $2$: total $1013\\cdot2=2026$.",
          "bn": "$2026/2=1013$ জোড়া, প্রতিটির যোগফল $2$: মোট $1013\\cdot2=2026$।"
        },
        "example": {
          "en": "$2026$.",
          "bn": "$2026$।"
        }
      }
    ],
    "traps": [
      {
        "en": "Counting $1$ as a root, which would make the total odd.",
        "bn": "$1$-কে মূল গোনা — তাহলে মোট বিজোড় হয়।"
      },
      {
        "en": "Forgetting that roots pair as $r$ and $2-r$, not $r$ and $-r$.",
        "bn": "মূল $r$ ও $2-r$ জোড়া, $r$ ও $-r$ নয় — ভুলে যাওয়া।"
      }
    ],
    "checks": [
      {
        "q": {
          "en": "If $r$ is a root, which other number must be a root?",
          "bn": "$r$ মূল হলে আর কোন সংখ্যা মূল হবে?"
        },
        "options": [
          {
            "en": "$2-r$",
            "bn": "$2-r$"
          },
          {
            "en": "$-r$",
            "bn": "$-r$"
          },
          {
            "en": "$1+r$",
            "bn": "$1+r$"
          }
        ],
        "answer": 0,
        "explain": {
          "en": "By $f(t)=f(2-t)$, $f(2-r)=f(r)=0$.",
          "bn": "$f(t)=f(2-t)$ অনুযায়ী $f(2-r)=f(r)=0$।"
        }
      }
    ],
    "formal": {
      "en": "$f(1+x)=f(1-x)\\iff f(t)=f(2-t)$; roots pair as $r,2-r$, each pair summing to $2$.",
      "bn": "$f(1+x)=f(1-x)\\iff f(t)=f(2-t)$; মূল $r,2-r$ জোড়া, প্রতিটির যোগফল $2$।"
    }
  },
  "national-hs-4": {
    "depth": 2,
    "prereq": [
      {
        "en": "Pairs",
        "bn": "জোড়া"
      },
      {
        "en": "Sum of squares",
        "bn": "বর্গের যোগফল"
      }
    ],
    "terms": [
      {
        "term": {
          "en": "Larger element",
          "bn": "বড় সংখ্যা"
        },
        "meaning": {
          "en": "In a pair $\\{a,b\\}$ the larger one is written.",
          "bn": "$\\{a,b\\}$ জোড়ায় বড়টি লেখা হয়।"
        },
        "example": {
          "en": "In $\\{2,5\\}$ we write $5$.",
          "bn": "$\\{2,5\\}$-এ লিখি $5$।"
        }
      },
      {
        "term": {
          "en": "Contribution",
          "bn": "অবদান"
        },
        "meaning": {
          "en": "How much a fixed $k$ adds over all pairs.",
          "bn": "নির্দিষ্ট $k$ সব জোড়ায় মোট কত যোগ করে।"
        },
        "example": {
          "en": "$k=4$ contributes $4\\cdot3=12$.",
          "bn": "$k=4$ অবদান $4\\cdot3=12$।"
        }
      }
    ],
    "lesson": [
      {
        "title": {
          "en": "Count how often $k$ is the larger",
          "bn": "$k$ কতবার বড় তা গোনো"
        },
        "body": {
          "en": "$k$ is larger than exactly $1,2,\\ldots,k-1$, so it is chosen in $k-1$ pairs.",
          "bn": "$k$, ঠিক $1,2,\\ldots,k-1$-এর চেয়ে বড়, তাই $k-1$ জোড়ায় নির্বাচিত হয়।"
        },
        "example": {
          "en": "$k=4$ is larger in $3$ pairs.",
          "bn": "$k=4$, $3$ জোড়ায় বড়।"
        }
      },
      {
        "title": {
          "en": "Multiply by $k$",
          "bn": "$k$ দিয়ে গুণ করো"
        },
        "body": {
          "en": "Contribution of $k$ is $k(k-1)$.",
          "bn": "$k$-এর অবদান $k(k-1)$।"
        },
        "example": {
          "en": "$4\\cdot3=12$.",
          "bn": "$4\\cdot3=12$।"
        }
      },
      {
        "title": {
          "en": "Add over all $k$",
          "bn": "সব $k$-এর উপর যোগ করো"
        },
        "body": {
          "en": "$\\sum_{k=1}^{7}k(k-1)=\\sum k^2-\\sum k=140-28=112$.",
          "bn": "$\\sum_{k=1}^{7}k(k-1)=\\sum k^2-\\sum k=140-28=112$।"
        },
        "example": {
          "en": "$1^2+\\cdots+7^2=140$, $1+\\cdots+7=28$.",
          "bn": "$1^2+\\cdots+7^2=140$, $1+\\cdots+7=28$।"
        }
      }
    ],
    "traps": [
      {
        "en": "Counting ordered pairs twice — each unordered pair is written once.",
        "bn": "ক্রমযুক্ত জোড়া দুইবার গোনা — প্রতিটি জোড়া একবার লেখা হয়।"
      },
      {
        "en": "Forgetting that $1$ contributes $0$.",
        "bn": "$1$-এর অবদান $0$ — ভুলে যাওয়া।"
      }
    ],
    "checks": [
      {
        "q": {
          "en": "In how many pairs is $7$ the larger number?",
          "bn": "কত জোড়ায় $7$ বড় সংখ্যা?"
        },
        "options": [
          {
            "en": "$6$",
            "bn": "$6$"
          },
          {
            "en": "$7$",
            "bn": "$7$"
          },
          {
            "en": "$5$",
            "bn": "$5$"
          }
        ],
        "answer": 0,
        "explain": {
          "en": "$7$ is larger than $1,\\ldots,6$: $6$ pairs.",
          "bn": "$7$, $1,\\ldots,6$-এর চেয়ে বড়: $6$ জোড়া।"
        }
      }
    ],
    "formal": {
      "en": "Total $=\\sum_{k=1}^{n}k(k-1)=\\sum k^2-\\sum k$; for $n=7$ this is $112$.",
      "bn": "মোট $=\\sum_{k=1}^{n}k(k-1)=\\sum k^2-\\sum k$; $n=7$-এ $112$।"
    }
  },
  "national-hs-6": {
    "depth": 2,
    "prereq": [
      {
        "en": "Beta function",
        "bn": "বিটা ফাংশন"
      },
      {
        "en": "Gamma function",
        "bn": "গামা ফাংশন"
      },
      {
        "en": "Factorial",
        "bn": "ফ্যাক্টরিয়াল"
      }
    ],
    "terms": [
      {
        "term": {
          "en": "Beta function",
          "bn": "বিটা ফাংশন"
        },
        "meaning": {
          "en": "$B(a,b)=\\int_0^1 t^{a-1}(1-t)^{b-1}\\,dt$.",
          "bn": "$B(a,b)=\\int_0^1 t^{a-1}(1-t)^{b-1}\\,dt$।"
        },
        "example": {
          "en": "$B(1,1)=\\int_0^1dt=1$.",
          "bn": "$B(1,1)=\\int_0^1dt=1$।"
        }
      },
      {
        "term": {
          "en": "Gamma values",
          "bn": "গামার মান"
        },
        "meaning": {
          "en": "$\\Gamma(n+1)=n!$ and $\\Gamma(\\frac12)=\\sqrt\\pi$.",
          "bn": "$\\Gamma(n+1)=n!$ এবং $\\Gamma(\\frac12)=\\sqrt\\pi$।"
        },
        "example": {
          "en": "$\\Gamma(4)=6$.",
          "bn": "$\\Gamma(4)=6$।"
        }
      },
      {
        "term": {
          "en": "Double factorial",
          "bn": "দ্বৈত ফ্যাক্টরিয়াল"
        },
        "meaning": {
          "en": "$(2m+1)!!=1\\cdot3\\cdots(2m+1)$.",
          "bn": "$(2m+1)!!=1\\cdot3\\cdots(2m+1)$।"
        },
        "example": {
          "en": "$5!!=1\\cdot3\\cdot5=15$.",
          "bn": "$5!!=1\\cdot3\\cdot5=15$।"
        }
      }
    ],
    "lesson": [
      {
        "title": {
          "en": "Recognise the Beta integral",
          "bn": "বিটা ইন্টিগ্রাল চিনে নাও"
        },
        "body": {
          "en": "$I_n=\\int_0^1 x^n(1-x)^{1/2}\\,dx=B(n+1,\\frac32)$.",
          "bn": "$I_n=\\int_0^1 x^n(1-x)^{1/2}\\,dx=B(n+1,\\frac32)$।"
        },
        "example": {
          "en": "Here $a-1=n$, $b-1=\\frac12$.",
          "bn": "এখানে $a-1=n$, $b-1=\\frac12$।"
        }
      },
      {
        "title": {
          "en": "Convert to Gamma",
          "bn": "গামায় রূপান্তর করো"
        },
        "body": {
          "en": "$B(a,b)=\\frac{\\Gamma(a)\\Gamma(b)}{\\Gamma(a+b)}$, so $I_n=\\frac{\\Gamma(n+1)\\Gamma(3/2)}{\\Gamma(n+5/2)}$.",
          "bn": "$B(a,b)=\\frac{\\Gamma(a)\\Gamma(b)}{\\Gamma(a+b)}$, তাই $I_n=\\frac{\\Gamma(n+1)\\Gamma(3/2)}{\\Gamma(n+5/2)}$।"
        },
        "example": {
          "en": "$a+b=n+1+3/2=n+5/2$.",
          "bn": "$a+b=n+1+3/2=n+5/2$।"
        }
      },
      {
        "title": {
          "en": "Insert the values",
          "bn": "মানগুলো বসাও"
        },
        "body": {
          "en": "$\\Gamma(n+1)=n!$, $\\Gamma(3/2)=\\frac{\\sqrt\\pi}2$, and $\\Gamma(n+5/2)=\\frac{(2n+3)!!}{2^{n+2}}\\sqrt\\pi$.",
          "bn": "$\\Gamma(n+1)=n!$, $\\Gamma(3/2)=\\frac{\\sqrt\\pi}2$, এবং $\\Gamma(n+5/2)=\\frac{(2n+3)!!}{2^{n+2}}\\sqrt\\pi$।"
        },
        "example": {
          "en": "$n=0$: $\\Gamma(5/2)=\\frac{3\\sqrt\\pi}4$.",
          "bn": "$n=0$: $\\Gamma(5/2)=\\frac{3\\sqrt\\pi}4$।"
        }
      },
      {
        "title": {
          "en": "Simplify",
          "bn": "সরল করো"
        },
        "body": {
          "en": "The $\\sqrt\\pi$ cancels, and $(2n+3)!!=\\frac{(2n+3)!}{2^{n+1}(n+1)!}$ gives $I_n=\\frac{2^{2n+2}n!(n+1)!}{(2n+3)!}$.",
          "bn": "$\\sqrt\\pi$ কেটে যায়, এবং $(2n+3)!!=\\frac{(2n+3)!}{2^{n+1}(n+1)!}$ থেকে $I_n=\\frac{2^{2n+2}n!(n+1)!}{(2n+3)!}$।"
        },
        "example": {
          "en": "$n=0$: $I_0=\\frac{4}{6}=\\frac23$.",
          "bn": "$n=0$: $I_0=\\frac{4}{6}=\\frac23$।"
        }
      }
    ],
    "traps": [
      {
        "en": "Using $\\Gamma(3/2)=\\sqrt\\pi$ instead of $\\frac{\\sqrt\\pi}2$.",
        "bn": "$\\frac{\\sqrt\\pi}2$-এর বদলে $\\Gamma(3/2)=\\sqrt\\pi$ ব্যবহার।"
      },
      {
        "en": "Forgetting the $\\sqrt\\pi$ cancels between numerator and denominator.",
        "bn": "লব-হরে $\\sqrt\\pi$ কেটে যায় — ভুলে যাওয়া।"
      }
    ],
    "checks": [
      {
        "q": {
          "en": "What is $\\Gamma(1/2)$?",
          "bn": "$\\Gamma(1/2)$ কত?"
        },
        "options": [
          {
            "en": "$\\sqrt\\pi$",
            "bn": "$\\sqrt\\pi$"
          },
          {
            "en": "$\\pi$",
            "bn": "$\\pi$"
          },
          {
            "en": "$1$",
            "bn": "$1$"
          }
        ],
        "answer": 0,
        "explain": {
          "en": "$\\Gamma(1/2)=\\sqrt\\pi$.",
          "bn": "$\\Gamma(1/2)=\\sqrt\\pi$।"
        }
      }
    ],
    "formal": {
      "en": "$I_n=B(n+1,\\frac32)=\\frac{2^{2n+2}n!(n+1)!}{(2n+3)!}$.",
      "bn": "$I_n=B(n+1,\\frac32)=\\frac{2^{2n+2}n!(n+1)!}{(2n+3)!}$।"
    }
  },
  "national-hs-7": {
    "depth": 3,
    "prereq": [
      {
        "en": "Prime power",
        "bn": "মৌলিক ঘাত"
      },
      {
        "en": "Coprime",
        "bn": "সহমৌলিক"
      },
      {
        "en": "Factoring",
        "bn": "উৎপাদকে ভাঙা"
      },
      {
        "en": "Euclid's algorithm",
        "bn": "ইউক্লিডের অ্যালগরিদম"
      }
    ],
    "terms": [
      {
        "term": {
          "en": "Prime power",
          "bn": "মৌলিক ঘাত"
        },
        "meaning": {
          "en": "A number $p^k$ with $p$ prime and $k\\ge1$. Examples: $7,8,9,25$. The number $1$ is not a prime power, and $12=2^2\\cdot3$ is not one.",
          "bn": "যে সংখ্যাকে একটি মৌলিক সংখ্যার ঘাত হিসেবে লেখা যায়, যেমন $p^k$; এখানে $p$ মৌলিক এবং $k\\ge1$। উদাহরণ: $7,8,9,25$। $1$ মৌলিক ঘাত নয়, কারণ এর কোনো মৌলিক উৎপাদক নেই; $12=2^2\\cdot3$ও নয়, কারণ এখানে দুইটি মৌলিক আছে।"
        },
        "example": {
          "en": "$81=3^4$ is a prime power; $72=2^3\\cdot3^2$ is not.",
          "bn": "$81=3^4$ মৌলিক ঘাত; $72=2^3\\cdot3^2$ নয়।"
        },
        "slug": "prime-power"
      },
      {
        "term": {
          "en": "Coprime",
          "bn": "সহমৌলিক"
        },
        "meaning": {
          "en": "Two integers with gcd $1$. They need not be prime: $8$ and $9$ are coprime, and so are $4$ and $21$.",
          "bn": "দুইটি সংখ্যার গরিষ্ঠ সাধারণ গুণনীয়ক (গসাগু) $1$ হলে তারা সহমৌলিক। এর অর্থ: তাদের কোনো সাধারণ মৌলিক ভাজক নেই। তারা মৌলিক হতে হবে না: $8$ ও $9$ সহমৌলিক, $4$ ও $21$ও সহমৌলিক।"
        },
        "example": {
          "en": "$\\gcd(8,9)=1$ even though both are composite.",
          "bn": "দুটিই যৌগিক হলেও $\\gcd(8,9)=1$।"
        }
      },
      {
        "term": {
          "en": "Common-divisor trick",
          "bn": "সাধারণ ভাজকের কৌশল"
        },
        "meaning": {
          "en": "If $d$ divides both $a$ and $b$, then $d$ divides $a-qb$ for every integer $q$. This shrinks a gcd to something visible.",
          "bn": "যদি $d$, $a$ ও $b$ উভয়কে ভাগ করে, তবে যেকোনো পূর্ণসংখ্যা $q$-এর জন্য $d$, $a-qb$-কেও ভাগ করে। এতে গসাগু সহজে দেখা যায়।"
        },
        "example": {
          "en": "$\\gcd(m,m^2+m+1)=\\gcd(m,1)=1$.",
          "bn": "$\\gcd(m,m^2+m+1)=\\gcd(m,1)=1$।"
        }
      },
      {
        "term": {
          "en": "Coprime-product lemma",
          "bn": "সহমৌলিক গুণফলের সহায়ক ফল (লেমা)"
        },
        "meaning": {
          "en": "If $a,b$ are positive integers with $\\gcd(a,b)=1$ and $ab=p^k$, then $a=1$ or $b=1$. The proof is step 5.",
          "bn": "যদি $a,b$ ধনাত্মক পূর্ণসংখ্যা, $\\gcd(a,b)=1$ এবং $ab=p^k$ হয়, তবে $a=1$ অথবা $b=1$। প্রমাণ ধাপ ৫-এ দেওয়া আছে।"
        },
        "example": {
          "en": "$ab=3^4$ with coprime $a,b$ forces $\\{a,b\\}=\\{1,81\\}$.",
          "bn": "$ab=3^4$ ও সহমৌলিক $a,b$ হলে $\\{a,b\\}=\\{1,81\\}$।"
        }
      }
    ],
    "lesson": [
      {
        "title": {
          "en": "Read the problem twice",
          "bn": "সমস্যাটি দুবার পড়ো"
        },
        "body": {
          "en": "We are not asked to solve the cubic for $x$. We are asked: which values $n$ of the cubic are prime powers? Two conditions must hold at once: $n=x^3-2x^2+2x-1$ for some integer $x$, and $n=p^k$. A complete solution must find every such $n$ and prove there are no others.",
          "bn": "প্রশ্নটি ঘনকের প্রতিটি $x$-এর সমাধান চায় না। প্রশ্ন হলো: ঘনকটির কোন কোন মান $n$ মৌলিক ঘাত? একসাথে দুইটি শর্ত পূরণ করতে হবে: কোনো পূর্ণসংখ্যা $x$-এর জন্য $n=x^3-2x^2+2x-1$, এবং $n=p^k$। পূর্ণ উত্তরে সব $n$ বের করতে হবে এবং অন্য কোনো নেই তা দেখাতে হবে।"
        },
        "example": {
          "en": "$n$ must be positive, so $x=1$ (which gives $0$) is already excluded.",
          "bn": "$n$ ধনাত্মক, তাই $x=1$ (যেখানে $n=0$) বাদ পড়ে।"
        }
      },
      {
        "title": {
          "en": "Explore before proving",
          "bn": "প্রমাণের আগে ছোট মান দেখো"
        },
        "body": {
          "en": "Compute the cubic for small $x$ and factor each value. Small cases reveal the pattern and show what the proof must rule out.",
          "bn": "ছোট $x$-এর জন্য ঘনকের মান বের করো এবং উৎপাদকে ভাঙো। ছোট মানগুলো দেখলে নিয়মটি সহজে বোঝা যায়, আর প্রমাণে কী বাদ দিতে হবে তাও পরিষ্কার হয়।"
        },
        "example": {
          "en": "$x=1\\to0$; $x=2\\to3$; $x=3\\to14=2\\cdot7$; $x=4\\to39=3\\cdot13$; $x=5\\to84=2^2\\cdot3\\cdot7$; $x=6\\to155=5\\cdot31$. Only $x=2$ gives a prime power, so the answer is probably $n=3$.",
          "bn": "$x=1\\to0$; $x=2\\to3$; $x=3\\to14=2\\cdot7$; $x=4\\to39=3\\cdot13$; $x=5\\to84=2^2\\cdot3\\cdot7$; $x=6\\to155=5\\cdot31$। কেবল $x=2$ মৌলিক ঘাত দেয়, তাই উত্তর সম্ভবত $n=3$।"
        }
      },
      {
        "title": {
          "en": "Factor the cubic",
          "bn": "ঘনকটিকে উৎপাদকে ভাঙো"
        },
        "body": {
          "en": "A cubic with integer coefficients is worth testing at $x=1$. Here $1-2+2-1=0$, so $x-1$ is a factor. Dividing gives $x^3-2x^2+2x-1=(x-1)(x^2-x+1)$. If division is unfamiliar, match coefficients: $(x-1)(x^2+ax+b)=x^3+(a-1)x^2+(b-a)x-b$, so $a=-1$ and $b=1$. The substitution $m=x-1$ simplifies the second factor: $x^2-x+1=(m+1)^2-(m+1)+1=m^2+m+1$. Therefore $n=m(m^2+m+1)$.",
          "bn": "সহগগুলো পূর্ণসংখ্যা হলে $x=1$ বসিয়ে দেখা স্বাভাবিক। এখানে $1-2+2-1=0$, তাই $x-1$ উৎপাদক। ভাগ করলে $x^3-2x^2+2x-1=(x-1)(x^2-x+1)$। ভাগ করার নিয়ম না জানলেও সহগ মিলিয়ে বের করা যায়: $(x-1)(x^2+ax+b)=x^3+(a-1)x^2+(b-a)x-b$, তাই $a=-1$ ও $b=1$। $m=x-1$ বসালে দ্বিতীয় উৎপাদক সরল হয়: $x^2-x+1=(m+1)^2-(m+1)+1=m^2+m+1$। তাই $n=m(m^2+m+1)$।"
        },
        "example": {
          "en": "Check by expanding: $(x-1)(x^2-x+1)=x^3-2x^2+2x-1$.",
          "bn": "প্রসারিত করে যাচাই: $(x-1)(x^2-x+1)=x^3-2x^2+2x-1$।"
        }
      },
      {
        "title": {
          "en": "The factors are coprime",
          "bn": "উৎপাদক দুটি সহমৌলিক"
        },
        "body": {
          "en": "Let $d$ be a common divisor of $m$ and $m^2+m+1$. Since $d\\mid m$, it divides $m(m+1)=m^2+m$. Subtracting from $m^2+m+1$ leaves $1$. So $d\\mid1$, hence $d=1$. The two factors never share a prime, even when $m$ is composite.",
          "bn": "ধরো $d$, $m$ ও $m^2+m+1$-এর সাধারণ ভাজক। $d\\mid m$ বলে $d$, $m(m+1)=m^2+m$-কেও ভাগ করে। $m^2+m+1$ থেকে $m^2+m$ বিয়োগ করলে $1$ থাকে। তাই $d\\mid1$, অর্থাৎ $d=1$। এর অর্থ: $m$ যৌগিক হলেও দুই উৎপাদকের কোনো সাধারণ মৌলিক ভাজক নেই।"
        },
        "example": {
          "en": "$m=4$: factors $4$ and $21$; $\\gcd(4,21)=1$. $m=5$: $5$ and $31$; gcd $1$.",
          "bn": "$m=4$: উৎপাদক $4$ ও $21$; $\\gcd(4,21)=1$। $m=5$: $5$ ও $31$; গসাগু $1$।"
        }
      },
      {
        "title": {
          "en": "A lemma: coprime factors of a prime power",
          "bn": "সহায়ক ফল: মৌলিক ঘাতের সহমৌলিক উৎপাদক"
        },
        "body": {
          "en": "Suppose $a,b$ are positive integers with $\\gcd(a,b)=1$ and $ab=p^k$. Since the only prime dividing $ab$ is $p$, each of $a$ and $b$ is a power of $p$: $a=p^\\alpha$, $b=p^\\beta$. If both $\\alpha$ and $\\beta$ were at least $1$, $p$ would divide both, contradicting $\\gcd(a,b)=1$. So one exponent is $0$, and that factor is $1$. Coprimality is essential: $2\\cdot4=8=2^3$ has both factors $>1$ because $\\gcd(2,4)=2$.",
          "bn": "ধরো $a,b$ ধনাত্মক পূর্ণসংখ্যা, $\\gcd(a,b)=1$ এবং $ab=p^k$। $ab$-এর একমাত্র মৌলিক উৎপাদক $p$, তাই $a=p^\\alpha$ এবং $b=p^\\beta$। $\\alpha,\\beta\\ge1$ হলে $p$ দুটিকেই ভাগ করত, কিন্তু $\\gcd(a,b)=1$। তাই একটি ঘাত $0$, অর্থাৎ সেই উৎপাদক $1$। সহমৌলিক শর্তটি জরুরি: $2\\cdot4=8=2^3$-এ দুই উৎপাদকই $1$-এর বেশি, কারণ $\\gcd(2,4)=2$।"
        },
        "example": {
          "en": "If $ab=3^4$ and $\\gcd(a,b)=1$, the only possibilities are $(1,81)$ and $(81,1)$.",
          "bn": "$ab=3^4$ ও $\\gcd(a,b)=1$ হলে সম্ভাব্য জোড়া কেবল $(1,81)$ ও $(81,1)$।"
        }
      },
      {
        "title": {
          "en": "Apply the lemma",
          "bn": "সহায়ক ফলটি প্রয়োগ করো"
        },
        "body": {
          "en": "We have $n=m(m^2+m+1)=p^k$ with coprime factors. Since $m^2+m+1=(m+\\frac12)^2+\\frac34>0$ and $n>0$, we get $m>0$, so the lemma applies. It gives $m=1$ or $m^2+m+1=1$. The second equation gives $m=0$ or $m=-1$, both impossible because $m>0$. Hence $m=1$.",
          "bn": "$n=m(m^2+m+1)=p^k$ এবং উৎপাদকদ্বয় সহমৌলিক। $m^2+m+1=(m+\\frac12)^2+\\frac34>0$ এবং $n>0$, তাই $m>0$। এখন সহায়ক ফলটি প্রযোজ্য। এটি বলে $m=1$ অথবা $m^2+m+1=1$। দ্বিতীয় সমীকরণে $m=0$ বা $m=-1$, কিন্তু $m>0$ বলে দুটোই অসম্ভব। অতএব $m=1$।"
        },
        "example": {
          "en": "$m=1$ gives $x=2$ and $n=1\\cdot(1+1+1)=3$.",
          "bn": "$m=1$ হলে $x=2$ এবং $n=1\\cdot(1+1+1)=3$।"
        }
      },
      {
        "title": {
          "en": "Check the answer",
          "bn": "উত্তর যাচাই করো"
        },
        "body": {
          "en": "At $x=2$, the cubic is $8-8+4-1=3=3^1$, a valid prime power with $p=3$, $k=1$. At $x=1$, $n=0$, not positive. For $x\\le0$, each of $x^3$, $-2x^2$, $2x$ is $\\le0$ and $-1<0$, so the cubic is negative. Thus no other integer $x$ can work.",
          "bn": "$x=2$-এ ঘনক $8-8+4-1=3=3^1$, বৈধ মৌলিক ঘাত ($p=3$, $k=1$)। $x=1$-এ $n=0$, ধনাত্মক নয়। $x\\le0$-এ $x^3$, $-2x^2$, $2x$ প্রত্যেকটি $\\le0$ এবং $-1<0$, তাই ঘনক ঋণাত্মক। ফলে অন্য কোনও পূর্ণসংখ্যা $x$ কাজ করে না।"
        },
        "example": {
          "en": "The only solution is $n=3$.",
          "bn": "একমাত্র সমাধান $n=3$।"
        }
      },
      {
        "title": {
          "en": "What to carry forward",
          "bn": "যা মনে রাখবে"
        },
        "body": {
          "en": "When a polynomial value must be a prime power, factor it. If the factors are coprime, each is a power of the same prime, so all but one must be $1$. This \"coprime factors + prime power\" pattern is reusable: for example, $m(m+1)$ can never be a prime power for $m>1$, because consecutive integers are coprime and both exceed $1$.",
          "bn": "বহুপদীর মান মৌলিক ঘাত হতে হলে তাকে উৎপাদকে ভাঙো। উৎপাদকগুলো সহমৌলিক হলে প্রতিটি একই মৌলিকের ঘাত; তাই একটি ছাড়া সবগুলোকে $1$ হতে হয়। এই কৌশলটি অন্য সমস্যাতেও কাজে লাগে: $m>1$ হলে $m(m+1)$ কখনও মৌলিক ঘাত হতে পারে না, কারণ পরপর দুইটি পূর্ণসংখ্যা সহমৌলিক এবং দুটিই $1$-এর বেশি।"
        },
        "example": {
          "en": "The technique, not this particular cubic, is the lesson.",
          "bn": "শেখার বিষয় নির্দিষ্ট ঘনক নয়, কৌশলটি।"
        }
      }
    ],
    "traps": [
      {
        "en": "$x=1$ makes the cubic $0$; $0$ is not a positive prime power.",
        "bn": "$x=1$ দিলে ঘনক $0$; $0$ ধনাত্মক মৌলিক ঘাত নয়।"
      },
      {
        "en": "Forgetting to prove $m>0$ before rejecting $m=0,-1$.",
        "bn": "$m=0,-1$ বাদ দেওয়ার আগে $m>0$ প্রমাণ করতে ভুলে যাওয়া।"
      },
      {
        "en": "Assuming both factors can exceed $1$; coprimality forbids that for a prime power.",
        "bn": "দুই উৎপাদকই $>1$ হতে পারে ধরে নেওয়া; মৌলিক ঘাতের জন্য সহমৌলিকতা তা নিষিদ্ধ করে।"
      },
      {
        "en": "Using the lemma without checking coprimality; $2\\cdot4=8$ is a counterexample.",
        "bn": "সহমৌলিকতা যাচাই না করেই সহায়ক ফল ব্যবহার করা; $2\\cdot4=8$ পাল্টা উদাহরণ।"
      }
    ],
    "checks": [
      {
        "q": {
          "en": "What is $\\gcd(m,m^2+m+1)$?",
          "bn": "$\\gcd(m,m^2+m+1)$ কত?"
        },
        "options": [
          {
            "en": "$1$",
            "bn": "$1$"
          },
          {
            "en": "$m$",
            "bn": "$m$"
          },
          {
            "en": "$3$",
            "bn": "$3$"
          }
        ],
        "answer": 0,
        "explain": {
          "en": "$m^2+m+1=m(m+1)+1$, so the gcd is $\\gcd(m,1)=1$.",
          "bn": "$m^2+m+1=m(m+1)+1$, তাই গসাগু $\\gcd(m,1)=1$।"
        }
      },
      {
        "q": {
          "en": "For $m\\ge1$, what is the least value of $m^2+m+1$?",
          "bn": "$m\\ge1$ হলে $m^2+m+1$-এর সর্বনিম্ন মান কত?"
        },
        "options": [
          {
            "en": "$1$",
            "bn": "$1$"
          },
          {
            "en": "$2$",
            "bn": "$2$"
          },
          {
            "en": "$3$",
            "bn": "$3$"
          }
        ],
        "answer": 2,
        "explain": {
          "en": "$m=1$ gives $3$, and the expression increases with $m$.",
          "bn": "$m=1$ দিলে $3$, আর $m$ বাড়লে মান বাড়ে।"
        }
      },
      {
        "q": {
          "en": "Does $2\\cdot4=8=2^3$ contradict the lemma?",
          "bn": "$2\\cdot4=8=2^3$ কি সহায়ক ফলের বিপরীত উদাহরণ?"
        },
        "options": [
          {
            "en": "Yes",
            "bn": "হ্যাঁ"
          },
          {
            "en": "No, because $\\gcd(2,4)=2$",
            "bn": "না, কারণ $\\gcd(2,4)=2$"
          },
          {
            "en": "No, because 8 is prime",
            "bn": "না, কারণ 8 মৌলিক"
          }
        ],
        "answer": 1,
        "explain": {
          "en": "The lemma requires the factors to be coprime; here they are not.",
          "bn": "সহায়ক ফলের শর্ত হলো উৎপাদক দুটি সহমৌলিক; এখানে তা নয়।"
        }
      },
      {
        "q": {
          "en": "If $m=1$, what is $n$?",
          "bn": "$m=1$ হলে $n$ কত?"
        },
        "options": [
          {
            "en": "1",
            "bn": "1"
          },
          {
            "en": "3",
            "bn": "3"
          },
          {
            "en": "7",
            "bn": "7"
          }
        ],
        "answer": 1,
        "explain": {
          "en": "$n=1\\cdot(1+1+1)=3$.",
          "bn": "$n=1\\cdot(1+1+1)=3$।"
        }
      }
    ],
    "formal": {
      "en": "Let $n=x^3-2x^2+2x-1=p^k$. Factor: $n=(x-1)(x^2-x+1)$. With $m=x-1$, $n=m(m^2+m+1)$ and $\\gcd(m,m^2+m+1)=1$. Since $n>0$ and $m^2+m+1>0$, $m>0$. By the coprime-product lemma one factor is $1$; as $m^2+m+1\\ge3$, $m=1$. Hence $x=2$ and $n=3$. Conversely $n=3=3^1$ works. Therefore the only value is $n=3$.",
      "bn": "ধরো $n=x^3-2x^2+2x-1=p^k$। উৎপাদকে ভাঙলে $n=(x-1)(x^2-x+1)$। $m=x-1$ বসালে $n=m(m^2+m+1)$ এবং $\\gcd(m,m^2+m+1)=1$। $n>0$ ও $m^2+m+1>0$ বলে $m>0$। সহমৌলিক গুণফলের সহায়ক ফল অনুযায়ী একটি উৎপাদক $1$; $m^2+m+1\\ge3$, তাই $m=1$। ফলে $x=2$ ও $n=3$। উল্টোদিকে $n=3=3^1$ কাজ করে। অতএব একমাত্র মান $n=3$।"
    }
  },
  "national-hs-8": {
    "depth": 2,
    "prereq": [
      {
        "en": "Difference of cubes",
        "bn": "ঘনের অন্তর"
      },
      {
        "en": "gcd",
        "bn": "গসাগু"
      }
    ],
    "terms": [
      {
        "term": {
          "en": "Difference of cubes",
          "bn": "ঘনের অন্তর"
        },
        "meaning": {
          "en": "$n^3+27=n^3+3^3=(n+3)(n^2-3n+9)$.",
          "bn": "$n^3+27=n^3+3^3=(n+3)(n^2-3n+9)$।"
        },
        "example": {
          "en": "$n=6$: $243=9\\cdot27$.",
          "bn": "$n=6$: $243=9\\cdot27$।"
        }
      },
      {
        "term": {
          "en": "gcd divides 27",
          "bn": "গসাগু 27-কে ভাগ করে"
        },
        "meaning": {
          "en": "$\\gcd(n+3,n^2-3n+9)$ divides $27$.",
          "bn": "$\\gcd(n+3,n^2-3n+9)$, $27$-কে ভাগ করে।"
        },
        "example": {
          "en": "Putting $n\\equiv-3$ gives $9+9+9=27$.",
          "bn": "$n\\equiv-3$ দিলে $9+9+9=27$।"
        }
      }
    ],
    "lesson": [
      {
        "title": {
          "en": "Rewrite as a product",
          "bn": "গুণফল হিসেবে লেখো"
        },
        "body": {
          "en": "$p^m=n^3+27=(n+3)(n^2-3n+9)$.",
          "bn": "$p^m=n^3+27=(n+3)(n^2-3n+9)$।"
        },
        "example": {
          "en": "$n=0$: $27=3\\cdot9$.",
          "bn": "$n=0$: $27=3\\cdot9$।"
        }
      },
      {
        "title": {
          "en": "Find the gcd of the factors",
          "bn": "উৎপাদকের গসাগু বের করো"
        },
        "body": {
          "en": "Modulo $n+3$ we have $n\\equiv-3$, so $n^2-3n+9\\equiv9+9+9=27$. Hence the gcd divides $27$.",
          "bn": "$n+3$ মডুলো $n\\equiv-3$, তাই $n^2-3n+9\\equiv9+9+9=27$। তাই গসাগু $27$-কে ভাগ করে।"
        },
        "example": {
          "en": "$\\gcd\\mid27$.",
          "bn": "$\\gcd\\mid27$।"
        }
      },
      {
        "title": {
          "en": "Show $p=3$",
          "bn": "$p=3$ দেখাও"
        },
        "body": {
          "en": "If $p\\ne3$, the factors are coprime, so one equals $1$. But $n^2-3n+9>1$, impossible. Hence $p=3$.",
          "bn": "$p\\ne3$ হলে উৎপাদক দুটি সহমৌলিক, তাই একটি $1$। কিন্তু $n^2-3n+9>1$, অসম্ভব। তাই $p=3$।"
        },
        "example": {
          "en": "$p=3$.",
          "bn": "$p=3$।"
        }
      },
      {
        "title": {
          "en": "Solve the powers of $3$",
          "bn": "$3$-এর ঘাত সমাধান করো"
        },
        "body": {
          "en": "$n+3=3^a$. For $a=1,2$: $(n,m)=(0,3),(6,5)$. For $a\\ge3$ the second factor is $27$ times a number $\\equiv1\\pmod3$ greater than $1$, so not a power of $3$.",
          "bn": "$n+3=3^a$। $a=1,2$: $(n,m)=(0,3),(6,5)$। $a\\ge3$ হলে দ্বিতীয় উৎপাদক $27$ গুণ এমন সংখ্যা যা $\\equiv1\\pmod3$ ও $1$-এর চেয়ে বড়, তাই $3$-এর ঘাত নয়।"
        },
        "example": {
          "en": "$(3,3,0)$ and $(3,5,6)$.",
          "bn": "$(3,3,0)$ ও $(3,5,6)$।"
        }
      }
    ],
    "traps": [
      {
        "en": "Assuming $p$ can be any prime — the gcd forces $p=3$.",
        "bn": "$p$ যেকোনো মৌলিক ধরা — গসাগু $p=3$ করতে বাধ্য করে।"
      },
      {
        "en": "Forgetting $n=0$ is allowed.",
        "bn": "$n=0$ অনুমোদিত — ভুলে যাওয়া।"
      }
    ],
    "checks": [
      {
        "q": {
          "en": "What does $\\gcd(n+3,n^2-3n+9)$ divide?",
          "bn": "$\\gcd(n+3,n^2-3n+9)$ কতকে ভাগ করে?"
        },
        "options": [
          {
            "en": "$27$",
            "bn": "$27$"
          },
          {
            "en": "$9$",
            "bn": "$9$"
          },
          {
            "en": "$3$",
            "bn": "$3$"
          }
        ],
        "answer": 0,
        "explain": {
          "en": "Reducing mod $n+3$ gives $27$, so the gcd divides $27$.",
          "bn": "$n+3$ মডুলো করলে $27$, তাই গসাগু $27$-কে ভাগ করে।"
        }
      }
    ],
    "formal": {
      "en": "$p^m=(n+3)(n^2-3n+9)$ with gcd dividing $27$ forces $p=3$; then $n+3=3^a$ gives $(3,3,0)$ and $(3,5,6)$.",
      "bn": "$p^m=(n+3)(n^2-3n+9)$, গসাগু $27$-কে ভাগ করে, তাই $p=3$; এরপর $n+3=3^a$ থেকে $(3,3,0)$ ও $(3,5,6)$।"
    }
  },
  "national-hs-9": {
    "depth": 2,
    "prereq": [
      {
        "en": "Congruence mod 5",
        "bn": "5 মডুলো সমতুল্যতা"
      },
      {
        "en": "Parity",
        "bn": "জোড়-বিজোড়"
      }
    ],
    "terms": [
      {
        "term": {
          "en": "Partition into pairs",
          "bn": "জোড়ায় বিভাজন"
        },
        "meaning": {
          "en": "Every number from $1$ to $2026$ is used in exactly one pair.",
          "bn": "$1$ থেকে $2026$ প্রতিটি সংখ্যা ঠিক এক জোড়ায় ব্যবহৃত।"
        },
        "example": {
          "en": "$1013$ pairs.",
          "bn": "$1013$ জোড়া।"
        }
      },
      {
        "term": {
          "en": "Congruence mod 5",
          "bn": "5 মডুলো সমতুল্যতা"
        },
        "meaning": {
          "en": "$x\\equiv y\\pmod5$ means $5$ divides $x-y$.",
          "bn": "$x\\equiv y\\pmod5$ মানে $5$, $x-y$-কে ভাগ করে।"
        },
        "example": {
          "en": "$7\\equiv2\\pmod5$.",
          "bn": "$7\\equiv2\\pmod5$।"
        }
      }
    ],
    "lesson": [
      {
        "title": {
          "en": "Add the mod-5 conditions",
          "bn": "মড-৫ শর্তগুলো যোগ করো"
        },
        "body": {
          "en": "Each $|a_i-b_i|\\equiv1\\pmod5$, so $S=\\sum|a_i-b_i|\\equiv1013\\equiv3\\pmod5$.",
          "bn": "প্রতিটি $|a_i-b_i|\\equiv1\\pmod5$, তাই $S=\\sum|a_i-b_i|\\equiv1013\\equiv3\\pmod5$।"
        },
        "example": {
          "en": "$1013=5\\cdot202+3$.",
          "bn": "$1013=5\\cdot202+3$।"
        }
      },
      {
        "title": {
          "en": "Find the parity",
          "bn": "জোড়-বিজোড় বের করো"
        },
        "body": {
          "en": "$|a-b|\\equiv a+b\\pmod2$, so $S\\equiv\\sum(a_i+b_i)=1+2+\\cdots+2026=1013\\cdot2027$, which is odd.",
          "bn": "$|a-b|\\equiv a+b\\pmod2$, তাই $S\\equiv\\sum(a_i+b_i)=1+2+\\cdots+2026=1013\\cdot2027$, যা বিজোড়।"
        },
        "example": {
          "en": "$1013$ and $2027$ are both odd.",
          "bn": "$1013$ ও $2027$ উভয়ই বিজোড়।"
        }
      },
      {
        "title": {
          "en": "Combine mod 5 and parity",
          "bn": "মড-৫ ও জোড়-বিজোড় মিলাও"
        },
        "body": {
          "en": "$S\\equiv3\\pmod5$ and $S$ odd. The numbers $\\equiv3\\pmod5$ are $3,8,13,\\ldots$; only $3$ is odd, so $S\\equiv3\\pmod{10}$.",
          "bn": "$S\\equiv3\\pmod5$ ও $S$ বিজোড়। $\\equiv3\\pmod5$ সংখ্যাগুলো $3,8,13,\\ldots$; কেবল $3$ বিজোড়, তাই $S\\equiv3\\pmod{10}$।"
        },
        "example": {
          "en": "$S$ ends in $3$.",
          "bn": "$S$-এর শেষ অঙ্ক $3$।"
        }
      }
    ],
    "traps": [
      {
        "en": "Thinking $S\\equiv3\\pmod5$ alone fixes the last digit — parity is also needed.",
        "bn": "$S\\equiv3\\pmod5$ একাই শেষ অঙ্ক ঠিক করে ভাবা — জোড়-বিজোড়ও দরকার।"
      },
      {
        "en": "Using $2026$ instead of $1013$ pairs in the mod-5 sum.",
        "bn": "মড-৫ যোগে $1013$-এর বদলে $2026$ জোড়া ব্যবহার।"
      }
    ],
    "checks": [
      {
        "q": {
          "en": "What is $1013\\pmod5$?",
          "bn": "$1013\\pmod5$ কত?"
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
            "en": "$1$",
            "bn": "$1$"
          }
        ],
        "answer": 0,
        "explain": {
          "en": "$1013=5\\cdot202+3$.",
          "bn": "$1013=5\\cdot202+3$।"
        }
      }
    ],
    "formal": {
      "en": "$S\\equiv1013\\equiv3\\pmod5$ and $S$ is odd, hence $S\\equiv3\\pmod{10}$.",
      "bn": "$S\\equiv1013\\equiv3\\pmod5$ ও $S$ বিজোড়, তাই $S\\equiv3\\pmod{10}$।"
    }
  },
  "national-hs-10": {
    "depth": 2,
    "prereq": [
      {
        "en": "Graphs",
        "bn": "গ্রাফ"
      },
      {
        "en": "Eigenvalues",
        "bn": "আইগেনমান"
      }
    ],
    "terms": [
      {
        "term": {
          "en": "Regular graph",
          "bn": "নিয়মিত গ্রাফ"
        },
        "meaning": {
          "en": "Every vertex has the same number of neighbours (degree $k$).",
          "bn": "প্রতিটি শীর্ষবিন্দুর সমান সংখ্যক প্রতিবেশী (ডিগ্রি $k$)।"
        },
        "example": {
          "en": "Degree $8$: each student knows $8$ others.",
          "bn": "ডিগ্রি $8$: প্রত্যেকে $8$ জনকে চেনে।"
        }
      },
      {
        "term": {
          "en": "Strongly regular graph",
          "bn": "স্ট্রংলি রেগুলার গ্রাফ"
        },
        "meaning": {
          "en": "A regular graph where adjacent pairs have $\\lambda$ common neighbours and non-adjacent pairs have $\\mu$.",
          "bn": "নিয়মিত গ্রাফ যেখানে সংলগ্ন জোড়ার $\\lambda$ সাধারণ প্রতিবেশী ও অ-সংলগ্ন জোড়ার $\\mu$।"
        },
        "example": {
          "en": "Here $\\mathrm{srg}(n,8,4,2)$.",
          "bn": "এখানে $\\mathrm{srg}(n,8,4,2)$।"
        }
      }
    ],
    "lesson": [
      {
        "title": {
          "en": "Model the students as a graph",
          "bn": "শিক্ষার্থীদের গ্রাফ হিসেবে মডেল করো"
        },
        "body": {
          "en": "Vertices are students; an edge means acquainted. Each vertex has degree $8$; adjacent pairs share $4$ neighbours, non-adjacent share $2$.",
          "bn": "শীর্ষবিন্দু শিক্ষার্থী; প্রান্ত মানে পরিচিতি। প্রতিটি ডিগ্রি $8$; সংলগ্ন জোড়ায় $4$ সাধারণ প্রতিবেশী, অ-সংলগ্নে $2$।"
        },
        "example": {
          "en": "This is $\\mathrm{srg}(n,8,4,2)$.",
          "bn": "এটি $\\mathrm{srg}(n,8,4,2)$।"
        }
      },
      {
        "title": {
          "en": "Count to find $n$",
          "bn": "গুনে $n$ বের করো"
        },
        "body": {
          "en": "The standard relation $k(k-\\lambda-1)=(n-k-1)\\mu$ gives $8\\cdot3=(n-9)\\cdot2$, so $n=21$.",
          "bn": "প্রমিত সম্পর্ক $k(k-\\lambda-1)=(n-k-1)\\mu$ থেকে $8\\cdot3=(n-9)\\cdot2$, তাই $n=21$।"
        },
        "example": {
          "en": "$24=2(n-9)$, so $n=21$.",
          "bn": "$24=2(n-9)$, তাই $n=21$।"
        }
      },
      {
        "title": {
          "en": "Compute the eigenvalues",
          "bn": "আইগেনমান হিসাব করো"
        },
        "body": {
          "en": "They solve $x^2+(\\mu-\\lambda)x+(\\mu-k)=x^2-2x-6=0$, so $r,s=1\\pm\\sqrt7$.",
          "bn": "তারা $x^2+(\\mu-\\lambda)x+(\\mu-k)=x^2-2x-6=0$ সমাধান করে, তাই $r,s=1\\pm\\sqrt7$।"
        },
        "example": {
          "en": "$\\sqrt7$ is irrational.",
          "bn": "$\\sqrt7$ অমূলদ।"
        }
      },
      {
        "title": {
          "en": "Multiplicities must be integers",
          "bn": "গুণিতক পূর্ণসংখ্যা হতে হবে"
        },
        "body": {
          "en": "The multiplicities are $10\\mp2\\sqrt7$, not integers. A real graph cannot have them, so no such $n$ exists.",
          "bn": "গুণিতকগুলো $10\\mp2\\sqrt7$, পূর্ণসংখ্যা নয়। বাস্তব গ্রাফে এগুলো সম্ভব নয়, তাই এমন $n$ নেই।"
        },
        "example": {
          "en": "No valid $n$.",
          "bn": "কোনো বৈধ $n$ নেই।"
        }
      }
    ],
    "traps": [
      {
        "en": "Stopping at $n=21$ — the parameters must also be realised by a real graph.",
        "bn": "$n=21$-এ থেমে যাওয়া — প্যারামিটারগুলো বাস্তব গ্রাফে বাস্তবায়িত হতে হবে।"
      },
      {
        "en": "Arithmetic slip in the multiplicity formula.",
        "bn": "গুণিতকের সূত্রে গাণিতিক ভুল।"
      }
    ],
    "checks": [
      {
        "q": {
          "en": "Which parameters describe this camp graph?",
          "bn": "এই ক্যাম্প গ্রাফের প্যারামিটার কোনটি?"
        },
        "options": [
          {
            "en": "$\\mathrm{srg}(n,8,4,2)$",
            "bn": "$\\mathrm{srg}(n,8,4,2)$"
          },
          {
            "en": "$\\mathrm{srg}(n,4,8,2)$",
            "bn": "$\\mathrm{srg}(n,4,8,2)$"
          },
          {
            "en": "$\\mathrm{srg}(n,8,2,4)$",
            "bn": "$\\mathrm{srg}(n,8,2,4)$"
          }
        ],
        "answer": 0,
        "explain": {
          "en": "Degree $8$, adjacent common $4$, non-adjacent common $2$.",
          "bn": "ডিগ্রি $8$, সংলগ্ন সাধারণ $4$, অ-সংলগ্ন সাধারণ $2$।"
        }
      }
    ],
    "formal": {
      "en": "$\\mathrm{srg}(n,8,4,2)$ forces $n=21$, but the eigenvalue multiplicities $10\\mp2\\sqrt7$ are not integers, so no such graph exists.",
      "bn": "$\\mathrm{srg}(n,8,4,2)$ থেকে $n=21$, কিন্তু আইগেনমানের গুণিতক $10\\mp2\\sqrt7$ পূর্ণসংখ্যা নয়, তাই এমন গ্রাফ নেই।"
    }
  }
};
