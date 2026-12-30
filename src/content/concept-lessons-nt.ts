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
    "depth": 2,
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
      }
    ],
    "terms": [
      {
        "term": {
          "en": "Prime power",
          "bn": "মৌলিক ঘাত"
        },
        "meaning": {
          "en": "A number $p^k$ with $p$ prime.",
          "bn": "$p$ মৌলিক হলে $p^k$ সংখ্যা।"
        },
        "example": {
          "en": "$3^4=81$.",
          "bn": "$3^4=81$।"
        }
      },
      {
        "term": {
          "en": "Coprime",
          "bn": "সহমৌলিক"
        },
        "meaning": {
          "en": "Two numbers with gcd $1$.",
          "bn": "যাদের গসাগু $1$।"
        },
        "example": {
          "en": "$4$ and $9$ are coprime.",
          "bn": "$4$ ও $9$ সহমৌলিক।"
        }
      }
    ],
    "lesson": [
      {
        "title": {
          "en": "Factor the cubic",
          "bn": "ঘন রাশিটি উৎপাদকে ভাঙো"
        },
        "body": {
          "en": "$x^3-2x^2+2x-1=(x-1)(x^2-x+1)$. Put $m=x-1$; then $n=m(m^2+m+1)$.",
          "bn": "$x^3-2x^2+2x-1=(x-1)(x^2-x+1)$। $m=x-1$ ধরো; তখন $n=m(m^2+m+1)$।"
        },
        "example": {
          "en": "$x=2$: $m=1$, $n=3$.",
          "bn": "$x=2$: $m=1$, $n=3$।"
        }
      },
      {
        "title": {
          "en": "Check the factors are coprime",
          "bn": "উৎপাদক দুটি সহমৌলিক কিনা"
        },
        "body": {
          "en": "$\\gcd(m,m^2+m+1)=\\gcd(m,1)=1$.",
          "bn": "$\\gcd(m,m^2+m+1)=\\gcd(m,1)=1$।"
        },
        "example": {
          "en": "No prime divides both.",
          "bn": "কোনো মৌলিক দুটিকেই ভাগ করে না।"
        }
      },
      {
        "title": {
          "en": "Use the prime-power condition",
          "bn": "মৌলিক ঘাতের শর্ত ব্যবহার করো"
        },
        "body": {
          "en": "A product of coprime numbers equals $p^k$ only if one of them is $1$. Since $m^2+m+1>1$, we need $m=1$.",
          "bn": "সহমৌলিক সংখ্যার গুণফল $p^k$ হয় কেবল যদি একটির মান $1$ হয়। $m^2+m+1>1$, তাই $m=1$।"
        },
        "example": {
          "en": "$m=1\\Rightarrow x=2$.",
          "bn": "$m=1\\Rightarrow x=2$।"
        }
      },
      {
        "title": {
          "en": "Read $n$",
          "bn": "$n$ পড়ো"
        },
        "body": {
          "en": "$x=2$ gives $n=8-8+4-1=3$, a prime power.",
          "bn": "$x=2$ দিলে $n=8-8+4-1=3$, একটি মৌলিক ঘাত।"
        },
        "example": {
          "en": "$n=3$.",
          "bn": "$n=3$।"
        }
      }
    ],
    "traps": [
      {
        "en": "Ignoring the sign of $m$ — $n>0$ forces $m>0$.",
        "bn": "$m$-এর চিহ্ন উপেক্ষা — $n>0$ হলে $m>0$।"
      },
      {
        "en": "Forgetting that a coprime product being $p^k$ forces one factor to be $1$.",
        "bn": "সহমৌলিক গুণফল $p^k$ হলে একটি উৎপাদক $1$ — ভুলে যাওয়া।"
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
          "en": "$m^2+m+1=(m)(m+1)+1$, so the gcd is $\\gcd(m,1)=1$.",
          "bn": "$m^2+m+1=(m)(m+1)+1$, তাই গসাগু $\\gcd(m,1)=1$।"
        }
      }
    ],
    "formal": {
      "en": "$x^3-2x^2+2x-1=(x-1)(x^2-x+1)$; the coprime factors force $x-1=1$, so $n=3$.",
      "bn": "$x^3-2x^2+2x-1=(x-1)(x^2-x+1)$; সহমৌলিক উৎপাদক $x-1=1$ দেয়, তাই $n=3$।"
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
