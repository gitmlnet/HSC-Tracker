import type { Problem } from "../types";

export const dhakaJunior2026: Problem[] = [
  {
    "id": "dhaka-jr-1",
    "year": 2026,
    "roundId": "dhaka",
    "problemNo": 1,
    "category": "Junior",
    "difficulty": 1,
    "minutes": 4,
    "topics": [
      "algebra"
    ],
    "statement": {
      "en": "If $\\frac{1}{m}+\\frac{1}{n}=\\frac{3}{4}$ and $9^m=3^n$, find $2m+n$.",
      "bn": "যদি $\\frac{1}{m}+\\frac{1}{n}=\\frac{3}{4}$ এবং $9^m=3^n$ হয়, তবে $2m+n$ নির্ণয় করো।"
    },
    "answer": {
      "value": "8",
      "note": {
        "en": "$9^m=3^{2m}=3^n$ gives $n=2m$. Then $\\frac1m+\\frac1{2m}=\\frac{3}{2m}=\\frac34$, so $m=2$, $n=4$, and $2m+n=8$.",
        "bn": "$9^m=3^{2m}=3^n$ দেয় $n=2m$। তারপর $\\frac1m+\\frac1{2m}=\\frac{3}{2m}=\\frac34$, তাই $m=2$, $n=4$, এবং $2m+n=8$।"
      }
    },
    "concept": {
      "title": {
        "en": "Turn the power equation into a relation",
        "bn": "ঘাত সমীকরণকে সম্পর্কে বদলাও"
      },
      "intro": {
        "en": "Write both powers with the same base; then the exponents are forced to be equal.",
        "bn": "দুটি ঘাতকে একই ভিত্তিতে লেখো; তখন ঘাতগুলো সমান হতে বাধ্য।"
      },
      "points": [
        {
          "en": "$9=3^2$, so $9^m=3^{2m}$.",
          "bn": "$9=3^2$, তাই $9^m=3^{2m}$।"
        },
        {
          "en": "$3^{2m}=3^n$ implies $n=2m$.",
          "bn": "$3^{2m}=3^n$ মানে $n=2m$।"
        },
        {
          "en": "Substitute into the reciprocal equation and solve for $m$.",
          "bn": "অন্যোন্যক সমীকরণে বসিয়ে $m$ বের করো।"
        }
      ],
      "example": {
        "en": "If $n=2m$ and $m=2$, then $n=4$.",
        "bn": "$n=2m$ ও $m=2$ হলে $n=4$।"
      },
      "depth": 1,
      "prereq": [
        {
          "en": "Laws of exponents",
          "bn": "ঘাতের নিয়ম"
        }
      ],
      "terms": [
        {
          "term": {
            "en": "Power law",
            "bn": "ঘাতের নিয়ম"
          },
          "meaning": {
            "en": "$(a^p)^q=a^{pq}$.",
            "bn": "$(a^p)^q=a^{pq}$।"
          },
          "example": {
            "en": "$9^m=(3^2)^m=3^{2m}$.",
            "bn": "$9^m=(3^2)^m=3^{2m}$।"
          }
        },
        {
          "term": {
            "en": "Reciprocal",
            "bn": "অন্যোন্যক"
          },
          "meaning": {
            "en": "$1/x$ is the reciprocal of $x$.",
            "bn": "$1/x$ হলো $x$-এর অন্যোন্যক।"
          },
          "example": {
            "en": "$1/2+1/4=3/4$.",
            "bn": "$1/2+1/4=3/4$।"
          }
        }
      ],
      "lesson": [
        {
          "title": {
            "en": "Same base",
            "bn": "একই ভিত্তি"
          },
          "body": {
            "en": "$9^m=3^{2m}$, so $3^{2m}=3^n$ and $n=2m$.",
            "bn": "$9^m=3^{2m}$, তাই $3^{2m}=3^n$ এবং $n=2m$।"
          },
          "example": {
            "en": "$n=2m$.",
            "bn": "$n=2m$।"
          }
        },
        {
          "title": {
            "en": "Substitute",
            "bn": "বসাও"
          },
          "body": {
            "en": "$\\frac1m+\\frac1{2m}=\\frac{3}{2m}$.",
            "bn": "$\\frac1m+\\frac1{2m}=\\frac{3}{2m}$।"
          },
          "example": {
            "en": "$\\frac{3}{2m}=\\frac34$.",
            "bn": "$\\frac{3}{2m}=\\frac34$।"
          }
        },
        {
          "title": {
            "en": "Solve",
            "bn": "সমাধান"
          },
          "body": {
            "en": "Cross-multiply: $12=6m$, so $m=2$, $n=4$, $2m+n=8$.",
            "bn": "আড়গুণন: $12=6m$, তাই $m=2$, $n=4$, $2m+n=8$।"
          },
          "example": {
            "en": "8.",
            "bn": "8।"
          }
        }
      ],
      "traps": [
        {
          "en": "Using $n=m$ instead of $n=2m$.",
          "bn": "$n=2m$-এর বদলে $n=m$ ব্যবহার।"
        }
      ],
      "checks": [
        {
          "q": {
            "en": "What is $n$ in terms of $m$?",
            "bn": "$m$-এর সাপেক্ষে $n$ কত?"
          },
          "options": [
            {
              "en": "$n=2m$",
              "bn": "$n=2m$"
            },
            {
              "en": "$n=m$",
              "bn": "$n=m$"
            },
            {
              "en": "$n=m^2$",
              "bn": "$n=m^2$"
            }
          ],
          "answer": 0,
          "explain": {
            "en": "$3^{2m}=3^n$.",
            "bn": "$3^{2m}=3^n$।"
          }
        }
      ],
      "formal": {
        "en": "$n=2m$ and $\\frac{3}{2m}=\\frac34$ give $m=2,n=4$, so $2m+n=8$.",
        "bn": "$n=2m$ ও $\\frac{3}{2m}=\\frac34$ দেয় $m=2,n=4$, তাই $2m+n=8$।"
      }
    },
    "hints": [
      {
        "en": "Rewrite 9 as a power of 3.",
        "bn": "9-কে 3-এর ঘাত হিসেবে লেখো।"
      },
      {
        "en": "What does $9^m=3^n$ tell you about $n$ and $m$?",
        "bn": "$9^m=3^n$ থেকে $n$ ও $m$-এর সম্পর্ক কী?"
      },
      {
        "en": "Substitute $n=2m$ into the reciprocal equation.",
        "bn": "$n=2m$ অন্যোন্যক সমীকরণে বসাও।"
      },
      {
        "en": "Solve for $m$, then compute $2m+n$.",
        "bn": "$m$ বের করে $2m+n$ হিসাব করো।"
      }
    ],
    "solution": {
      "steps": [
        {
          "title": {
            "en": "Rewrite",
            "bn": "পুনর্লিখন"
          },
          "body": {
            "en": "$9^m=3^{2m}$.",
            "bn": "$9^m=3^{2m}$।"
          }
        },
        {
          "title": {
            "en": "Relate",
            "bn": "সম্পর্ক"
          },
          "body": {
            "en": "$n=2m$.",
            "bn": "$n=2m$।"
          }
        },
        {
          "title": {
            "en": "Solve",
            "bn": "সমাধান"
          },
          "body": {
            "en": "$m=2,n=4$.",
            "bn": "$m=2,n=4$।"
          }
        }
      ],
      "finalAnswer": {
        "en": "$9^m=3^{2m}=3^n$ gives $n=2m$. Then $\\frac1m+\\frac1{2m}=\\frac{3}{2m}=\\frac34$, so $m=2$, $n=4$, and $2m+n=8$.",
        "bn": "$9^m=3^{2m}=3^n$ দেয় $n=2m$। তারপর $\\frac1m+\\frac1{2m}=\\frac{3}{2m}=\\frac34$, তাই $m=2$, $n=4$, এবং $2m+n=8$।"
      }
    },
    "pitfalls": [
      {
        "en": "Forgetting the factor 2 in $9^m=3^{2m}$.",
        "bn": "$9^m=3^{2m}$-এ 2 ভুলে যাওয়া।"
      }
    ],
    "verified": true
  },
  {
    "id": "dhaka-jr-2",
    "year": 2026,
    "roundId": "dhaka",
    "problemNo": 2,
    "category": "Junior",
    "difficulty": 2,
    "minutes": 6,
    "topics": [
      "number-theory"
    ],
    "statement": {
      "en": "Find the sum of all positive integers $n<100$ such that $n^2+n+1$ is divisible by $7$.",
      "bn": "$n<100$ এবং $n^2+n+1$, $7$ দ্বারা বিভাজ্য এমন সব ধনাত্মক পূর্ণসংখ্যার যোগফল নির্ণয় করো।"
    },
    "answer": {
      "value": "1358",
      "note": {
        "en": "Testing residues mod 7 gives $n\\equiv2$ or $4\\pmod7$. There are 14 of each below 100; the sums are 665 and 693, total 1358.",
        "bn": "$7$ মডুলো ভাগশেষ পরীক্ষা করলে $n\\equiv2$ বা $4\\pmod7$। 100-এর নিচে প্রতিটি 14টি; যোগফল 665 ও 693, মোট 1358।"
      }
    },
    "concept": {
      "title": {
        "en": "Divisibility by 7 is periodic",
        "bn": "7 দ্বারা বিভাজ্যতা পর্যায়ক্রমিক"
      },
      "intro": {
        "en": "Only the remainder of $n$ modulo 7 matters, so test the seven residues once and then repeat.",
        "bn": "কেবল $n$-এর 7 মডুলো ভাগশেষ গুরুত্বপূর্ণ, তাই সাতটি ভাগশেষ একবার পরীক্ষা করো, তারপর পুনরাবৃত্তি।"
      },
      "points": [
        {
          "en": "$n^2+n+1\\pmod7$ depends only on $n\\pmod7$.",
          "bn": "$n^2+n+1\\pmod7$ কেবল $n\\pmod7$-এর উপর নির্ভর করে।"
        },
        {
          "en": "Residues 2 and 4 give 0; the others do not.",
          "bn": "ভাগশেষ 2 ও 4 শূন্য দেয়; বাকিরা নয়।"
        },
        {
          "en": "Below 100, each class has 14 members.",
          "bn": "100-এর নিচে প্রতিটি শ্রেণিতে 14টি সদস্য।"
        }
      ],
      "example": {
        "en": "$n=2$: $4+2+1=7$; $n=4$: $16+4+1=21$.",
        "bn": "$n=2$: $4+2+1=7$; $n=4$: $16+4+1=21$।"
      },
      "depth": 2,
      "prereq": [
        {
          "en": "Remainders",
          "bn": "ভাগশেষ"
        }
      ],
      "terms": [
        {
          "term": {
            "en": "Congruence",
            "bn": "সমতুল্যতা"
          },
          "meaning": {
            "en": "$a\\equiv b\\pmod m$ means $m$ divides $a-b$.",
            "bn": "$a\\equiv b\\pmod m$ মানে $m$, $a-b$-কে ভাগ করে।"
          },
          "example": {
            "en": "$9\\equiv2\\pmod7$.",
            "bn": "$9\\equiv2\\pmod7$।"
          }
        },
        {
          "term": {
            "en": "Arithmetic series",
            "bn": "সমান্তর ধারা"
          },
          "meaning": {
            "en": "Terms with constant difference; sum $=\\frac{n(a+l)}{2}$.",
            "bn": "ধ্রুব অন্তরযুক্ত পদ; যোগফল $=\\frac{n(a+l)}{2}$।"
          },
          "example": {
            "en": "$2+9+16=27$.",
            "bn": "$2+9+16=27$।"
          }
        }
      ],
      "lesson": [
        {
          "title": {
            "en": "Test the 7 residues",
            "bn": "সাতটি ভাগশেষ পরীক্ষা করো"
          },
          "body": {
            "en": "$n=0,1,2,3,4,5,6$ give $1,3,7,13,21,31,43$; divisible by 7 at $n=2,4$.",
            "bn": "$n=0,1,2,3,4,5,6$ দেয় $1,3,7,13,21,31,43$; 7 দ্বারা বিভাজ্য $n=2,4$-এ।"
          },
          "example": {
            "en": "Only 2 and 4.",
            "bn": "কেবল 2 ও 4।"
          }
        },
        {
          "title": {
            "en": "Count below 100",
            "bn": "100-এর নিচে গোনো"
          },
          "body": {
            "en": "$n=2+7k$ and $n=4+7k$ each have 14 values below 100.",
            "bn": "$n=2+7k$ ও $n=4+7k$-এর প্রতিটির 100-এর নিচে 14টি মান।"
          },
          "example": {
            "en": "28 numbers.",
            "bn": "28টি সংখ্যা।"
          }
        },
        {
          "title": {
            "en": "Add the two series",
            "bn": "দুই ধারা যোগ করো"
          },
          "body": {
            "en": "$2+9+\\cdots+93=665$ and $4+11+\\cdots+95=693$, total 1358.",
            "bn": "$2+9+\\cdots+93=665$ ও $4+11+\\cdots+95=693$, মোট 1358।"
          },
          "example": {
            "en": "1358.",
            "bn": "1358।"
          }
        }
      ],
      "traps": [
        {
          "en": "Including $n=0$ although $n$ is positive.",
          "bn": "$n$ ধনাত্মক হলেও $n=0$ ধরা।"
        },
        {
          "en": "Using 100 terms instead of values below 100.",
          "bn": "100-এর নিচের মানের বদলে 100টি পদ ধরা।"
        }
      ],
      "checks": [
        {
          "q": {
            "en": "Which residues mod 7 work?",
            "bn": "কোন ভাগশেষগুলো কাজ করে?"
          },
          "options": [
            {
              "en": "2 and 4",
              "bn": "2 ও 4"
            },
            {
              "en": "0 and 1",
              "bn": "0 ও 1"
            },
            {
              "en": "3 and 5",
              "bn": "3 ও 5"
            }
          ],
          "answer": 0,
          "explain": {
            "en": "$2^2+2+1=7$, $4^2+4+1=21$.",
            "bn": "$2^2+2+1=7$, $4^2+4+1=21$।"
          }
        }
      ],
      "formal": {
        "en": "$n\\equiv2,4\\pmod7$; 28 values with sum 1358.",
        "bn": "$n\\equiv2,4\\pmod7$; 28টি মান, যোগফল 1358।"
      }
    },
    "hints": [
      {
        "en": "Compute $n^2+n+1$ for $n=0,1,\\ldots,6$ modulo 7.",
        "bn": "$n=0,1,\\ldots,6$-এর জন্য $n^2+n+1$ মড 7 বের করো।"
      },
      {
        "en": "Which residues give 0?",
        "bn": "কোন ভাগশেষগুলো 0 দেয়?"
      },
      {
        "en": "How many numbers below 100 are in each class?",
        "bn": "প্রতিটি শ্রেণিতে 100-এর নিচে কতটি সংখ্যা?"
      },
      {
        "en": "Sum both arithmetic progressions.",
        "bn": "দুই সমান্তর ধারার যোগফল বের করো।"
      }
    ],
    "solution": {
      "steps": [
        {
          "title": {
            "en": "Residues",
            "bn": "ভাগশেষ"
          },
          "body": {
            "en": "2 and 4.",
            "bn": "2 ও 4।"
          }
        },
        {
          "title": {
            "en": "Count",
            "bn": "গণনা"
          },
          "body": {
            "en": "14 + 14.",
            "bn": "14 + 14।"
          }
        },
        {
          "title": {
            "en": "Sum",
            "bn": "যোগ"
          },
          "body": {
            "en": "665 + 693 = 1358.",
            "bn": "665 + 693 = 1358।"
          }
        }
      ],
      "finalAnswer": {
        "en": "Testing residues mod 7 gives $n\\equiv2$ or $4\\pmod7$. There are 14 of each below 100; the sums are 665 and 693, total 1358.",
        "bn": "$7$ মডুলো ভাগশেষ পরীক্ষা করলে $n\\equiv2$ বা $4\\pmod7$। 100-এর নিচে প্রতিটি 14টি; যোগফল 665 ও 693, মোট 1358।"
      }
    },
    "pitfalls": [
      {
        "en": "Forgetting that residues repeat every 7.",
        "bn": "ভাগশেষ প্রতি 7-এ পুনরাবৃত্ত হয় ভুলে যাওয়া।"
      }
    ],
    "verified": true
  },
  {
    "id": "dhaka-jr-3",
    "year": 2026,
    "roundId": "dhaka",
    "problemNo": 3,
    "category": "Junior",
    "difficulty": 3,
    "minutes": 10,
    "topics": [
      "geometry"
    ],
    "statement": {
      "en": "The area of circle $FGH$ is $\\pi$. Two larger circles with centres $A$ and $B$ ($A$ is also the centre of $FGH$) have equal radii, each passing through the other's centre, and meet at $D$ and $E$. The segment $DE$ is tangent to the smaller circle. If the area of the union of the two large circles is $\\frac{a\\pi}{3}+\\sqrt{b}$, find $a+b$.",
      "bn": "বৃত্ত $FGH$-এর ক্ষেত্রফল $\\pi$। $A$ ও $B$ কেন্দ্রবিশিষ্ট দুই বড় বৃত্তের ব্যাসার্ধ সমান; প্রতিটি অপরটির কেন্দ্র দিয়ে যায় এবং $D$ ও $E$ বিন্দুতে ছেদ করে। $DE$ রেখাংশ ছোট বৃত্তটিকে স্পর্শ করে। দুই বড় বৃত্তের সম্মিলিত ক্ষেত্রফল $\\frac{a\\pi}{3}+\\sqrt{b}$ হলে $a+b$ কত?"
    },
    "answer": {
      "value": "28",
      "note": {
        "en": "The small radius is 1, so the tangent chord is 1 from $A$; hence each large radius is $R=2$. Union $=2\\pi R^2-\\left(\\frac{2\\pi}{3}-\\frac{\\sqrt3}{2}\\right)R^2=\\frac{16\\pi}{3}+2\\sqrt3$, so $a=16,b=12$ and $a+b=28$.",
        "bn": "ছোট বৃত্তের ব্যাসার্ধ 1, তাই স্পর্শক জ্যা $A$ থেকে 1 দূরে; ফলে প্রতিটি বড় বৃত্তের ব্যাসার্ধ $R=2$। সম্মিলিত $=2\\pi R^2-\\left(\\frac{2\\pi}{3}-\\frac{\\sqrt3}{2}\\right)R^2=\\frac{16\\pi}{3}+2\\sqrt3$, তাই $a=16,b=12$ এবং $a+b=28$।"
      }
    },
    "concept": {
      "title": {
        "en": "Two equal circles: chord, tangent, union",
        "bn": "দুই সমান বৃত্ত: জ্যা, স্পর্শক, সম্মিলিত ক্ষেত্রফল"
      },
      "intro": {
        "en": "Equal circles through each other's centre have centre distance equal to the radius. The common chord sits halfway between the centres.",
        "bn": "পরস্পরের কেন্দ্র দিয়ে যাওয়া সমান বৃত্তের কেন্দ্রদূরত্ব ব্যাসার্ধের সমান। সাধারণ জ্যা কেন্দ্রদ্বয়ের ঠিক মাঝখানে।"
      },
      "points": [
        {
          "en": "Small circle area $\\pi$ gives radius 1.",
          "bn": "ছোট বৃত্তের ক্ষেত্রফল $\\pi$ দেয় ব্যাসার্ধ 1।"
        },
        {
          "en": "With centre distance $R$, the chord $DE$ is at distance $R/2$ from $A$.",
          "bn": "কেন্দ্রদূরত্ব $R$ হলে জ্যা $DE$, $A$ থেকে $R/2$ দূরে।"
        },
        {
          "en": "Tangency to the small circle means $R/2=1$, so $R=2$.",
          "bn": "ছোট বৃত্তকে স্পর্শ মানে $R/2=1$, তাই $R=2$।"
        }
      ],
      "example": {
        "en": "For $R=2$, the chord has length $2\\sqrt3$.",
        "bn": "$R=2$ হলে জ্যার দৈর্ঘ্য $2\\sqrt3$।"
      },
      "depth": 3,
      "prereq": [
        {
          "en": "Circle geometry",
          "bn": "বৃত্তের জ্যামিতি"
        }
      ],
      "terms": [
        {
          "term": {
            "en": "Tangent",
            "bn": "স্পর্শক"
          },
          "meaning": {
            "en": "A line meeting a circle at exactly one point, perpendicular to the radius.",
            "bn": "বৃত্তকে ঠিক এক বিন্দুতে ছোঁয়া রেখা, ব্যাসার্ধের লম্ব।"
          },
          "example": {
            "en": "Distance from centre = radius.",
            "bn": "কেন্দ্র থেকে দূরত্ব = ব্যাসার্ধ।"
          }
        },
        {
          "term": {
            "en": "Union area",
            "bn": "সম্মিলিত ক্ষেত্রফল"
          },
          "meaning": {
            "en": "Area covered by at least one of the circles.",
            "bn": "অন্তত একটি বৃত্তে ঢাকা ক্ষেত্রফল।"
          },
          "example": {
            "en": "Sum minus overlap.",
            "bn": "যোগফল বিয়োগ সাধারণ অংশ।"
          }
        }
      ],
      "lesson": [
        {
          "title": {
            "en": "Find the large radius",
            "bn": "বড় ব্যাসার্ধ বের করো"
          },
          "body": {
            "en": "$DE$ is perpendicular to $AB$ at its midpoint; its distance from $A$ is $R/2$. Tangency gives $R/2=1$, so $R=2$.",
            "bn": "$DE$, $AB$-এর মধ্যবিন্দুতে লম্ব; $A$ থেকে দূরত্ব $R/2$। স্পর্শকতা দেয় $R/2=1$, তাই $R=2$।"
          },
          "example": {
            "en": "$R=2$.",
            "bn": "$R=2$।"
          }
        },
        {
          "title": {
            "en": "Overlap of equal circles",
            "bn": "সমান বৃত্তের সাধারণ অংশ"
          },
          "body": {
            "en": "For $d=R$, overlap $=\\left(\\frac{2\\pi}{3}-\\frac{\\sqrt3}{2}\\right)R^2$.",
            "bn": "$d=R$ হলে সাধারণ অংশ $=\\left(\\frac{2\\pi}{3}-\\frac{\\sqrt3}{2}\\right)R^2$।"
          },
          "example": {
            "en": "$\\frac{8\\pi}{3}-2\\sqrt3$.",
            "bn": "$\\frac{8\\pi}{3}-2\\sqrt3$।"
          }
        },
        {
          "title": {
            "en": "Union and match the form",
            "bn": "সম্মিলিত ও রূপ মেলাও"
          },
          "body": {
            "en": "Union $=2\\pi R^2-(\\text{overlap})=\\frac{16\\pi}{3}+2\\sqrt3=\\frac{16\\pi}{3}+\\sqrt{12}$, so $a+b=16+12=28$.",
            "bn": "সম্মিলিত $=2\\pi R^2-(\\text{overlap})=\\frac{16\\pi}{3}+2\\sqrt3=\\frac{16\\pi}{3}+\\sqrt{12}$, তাই $a+b=16+12=28$।"
          },
          "example": {
            "en": "28.",
            "bn": "28।"
          }
        }
      ],
      "traps": [
        {
          "en": "Taking $R=1$ and using the small radius for the large circles.",
          "bn": "$R=1$ ধরে ছোট ব্যাসার্ধ বড় বৃত্তে ব্যবহার।"
        },
        {
          "en": "Adding the circles without subtracting the overlap.",
          "bn": "সাধারণ অংশ বিয়োগ না করে যোগ করা।"
        }
      ],
      "checks": [
        {
          "q": {
            "en": "What is the distance from $A$ to $DE$?",
            "bn": "$A$ থেকে $DE$-এর দূরত্ব কত?"
          },
          "options": [
            {
              "en": "$R/2$",
              "bn": "$R/2$"
            },
            {
              "en": "$R$",
              "bn": "$R$"
            },
            {
              "en": "$2R$",
              "bn": "$2R$"
            }
          ],
          "answer": 0,
          "explain": {
            "en": "The chord of two equal circles is halfway between centres.",
            "bn": "দুই সমান বৃত্তের জ্যা কেন্দ্রদ্বয়ের মাঝখানে।"
          }
        }
      ],
      "formal": {
        "en": "$R=2$; union $=\\frac{16\\pi}{3}+\\sqrt{12}$, hence $a+b=28$.",
        "bn": "$R=2$; সম্মিলিত $=\\frac{16\\pi}{3}+\\sqrt{12}$, তাই $a+b=28$।"
      }
    },
    "hints": [
      {
        "en": "What is the small circle's radius?",
        "bn": "ছোট বৃত্তের ব্যাসার্ধ কত?"
      },
      {
        "en": "Where is the chord $DE$ relative to the centres?",
        "bn": "কেন্দ্রদ্বয়ের সাপেক্ষে জ্যা $DE$ কোথায়?"
      },
      {
        "en": "Use tangency to find the large radius.",
        "bn": "স্পর্শকতা দিয়ে বড় ব্যাসার্ধ বের করো।"
      },
      {
        "en": "Compute union = sum − overlap.",
        "bn": "সম্মিলিত = যোগফল − সাধারণ অংশ।"
      }
    ],
    "solution": {
      "steps": [
        {
          "title": {
            "en": "Radius",
            "bn": "ব্যাসার্ধ"
          },
          "body": {
            "en": "$R=2$.",
            "bn": "$R=2$।"
          }
        },
        {
          "title": {
            "en": "Overlap",
            "bn": "সাধারণ অংশ"
          },
          "body": {
            "en": "$\\frac{8\\pi}{3}-2\\sqrt3$.",
            "bn": "$\\frac{8\\pi}{3}-2\\sqrt3$।"
          }
        },
        {
          "title": {
            "en": "Union",
            "bn": "সম্মিলিত"
          },
          "body": {
            "en": "$\\frac{16\\pi}{3}+\\sqrt{12}$.",
            "bn": "$\\frac{16\\pi}{3}+\\sqrt{12}$।"
          }
        }
      ],
      "finalAnswer": {
        "en": "The small radius is 1, so the tangent chord is 1 from $A$; hence each large radius is $R=2$. Union $=2\\pi R^2-\\left(\\frac{2\\pi}{3}-\\frac{\\sqrt3}{2}\\right)R^2=\\frac{16\\pi}{3}+2\\sqrt3$, so $a=16,b=12$ and $a+b=28$.",
        "bn": "ছোট বৃত্তের ব্যাসার্ধ 1, তাই স্পর্শক জ্যা $A$ থেকে 1 দূরে; ফলে প্রতিটি বড় বৃত্তের ব্যাসার্ধ $R=2$। সম্মিলিত $=2\\pi R^2-\\left(\\frac{2\\pi}{3}-\\frac{\\sqrt3}{2}\\right)R^2=\\frac{16\\pi}{3}+2\\sqrt3$, তাই $a=16,b=12$ এবং $a+b=28$।"
      }
    },
    "pitfalls": [
      {
        "en": "Forgetting to subtract the lens.",
        "bn": "লেন্স বিয়োগ ভুলে যাওয়া।"
      }
    ],
    "verified": true
  },
  {
    "id": "dhaka-jr-4",
    "year": 2026,
    "roundId": "dhaka",
    "problemNo": 4,
    "category": "Junior",
    "difficulty": 2,
    "minutes": 7,
    "topics": [
      "combinatorics"
    ],
    "statement": {
      "en": "Eight students numbered $1$ to $8$ stand in a row. In how many arrangements is the sum of the first four numbers equal to the sum of the last four?",
      "bn": "$1$ থেকে $8$ নম্বরের আট শিক্ষার্থী এক সারিতে দাঁড়ায়। কতটি বিন্যাসে প্রথম চারজনের নম্বরের যোগফল শেষ চারজনের যোগফলের সমান?"
    },
    "answer": {
      "value": "4608",
      "note": {
        "en": "The total is 36, so each half must sum 18. Exactly 8 four-element subsets sum to 18; each gives $4!\\cdot4!=576$ orders, so $8\\cdot576=4608$.",
        "bn": "মোট 36, তাই প্রতিটি অর্ধের যোগফল 18 হতে হবে। ঠিক 8টি চার-উপাদানের উপসেটের যোগফল 18; প্রতিটিতে $4!\\cdot4!=576$ ক্রম, তাই $8\\cdot576=4608$।"
      }
    },
    "concept": {
      "title": {
        "en": "A sum condition splits the row in half",
        "bn": "যোগফলের শর্ত সারিকে অর্ধেক ভাগ করে"
      },
      "intro": {
        "en": "Equal halves of a fixed total means each half is half the total. Then choose which four numbers go first.",
        "bn": "নির্দিষ্ট মোটের সমান অর্ধ মানে প্রতিটি অর্ধ মোটের অর্ধেক। তারপর প্রথমে কোন চারটি সংখ্যা যাবে তা বাছো।"
      },
      "points": [
        {
          "en": "Total $1+\\cdots+8=36$, so each half must sum 18.",
          "bn": "মোট $1+\\cdots+8=36$, তাই প্রতিটি অর্ধের যোগফল 18।"
        },
        {
          "en": "There are exactly 8 four-element subsets with sum 18.",
          "bn": "যোগফল 18 এমন ঠিক 8টি চার-উপাদানের উপসেট আছে।"
        },
        {
          "en": "Each split can be ordered in $4!$ ways on each side.",
          "bn": "প্রতিটি ভাগের দুই পাশে $4!$ ভাবে সাজানো যায়।"
        }
      ],
      "example": {
        "en": "$1+4+6+7=18$ and $2+3+5+8=18$.",
        "bn": "$1+4+6+7=18$ এবং $2+3+5+8=18$।"
      },
      "depth": 2,
      "prereq": [
        {
          "en": "Subsets",
          "bn": "উপসেট"
        },
        {
          "en": "Factorials",
          "bn": "ফ্যাক্টোরিয়াল"
        }
      ],
      "terms": [
        {
          "term": {
            "en": "Subset",
            "bn": "উপসেট"
          },
          "meaning": {
            "en": "A selection of elements from a set.",
            "bn": "সেট থেকে নির্বাচিত উপাদানের সমাহার।"
          },
          "example": {
            "en": "{1,2,7,8}.",
            "bn": "{1,2,7,8}।"
          }
        },
        {
          "term": {
            "en": "Factorial",
            "bn": "ফ্যাক্টোরিয়াল"
          },
          "meaning": {
            "en": "$n!=n(n-1)\\cdots1$.",
            "bn": "$n!=n(n-1)\\cdots1$।"
          },
          "example": {
            "en": "$4!=24$.",
            "bn": "$4!=24$।"
          }
        }
      ],
      "lesson": [
        {
          "title": {
            "en": "Find the half-sum",
            "bn": "অর্ধ-যোগফল বের করো"
          },
          "body": {
            "en": "Total 36, so each group of four sums 18.",
            "bn": "মোট 36, তাই চারজনের প্রতিটি দলের যোগফল 18।"
          },
          "example": {
            "en": "18.",
            "bn": "18।"
          }
        },
        {
          "title": {
            "en": "List the subsets",
            "bn": "উপসেট তালিকা করো"
          },
          "body": {
            "en": "The 8 subsets are $\\{1,2,7,8\\},\\{1,3,6,8\\},\\{1,4,5,8\\},\\{1,4,6,7\\},\\{2,3,5,8\\},\\{2,3,6,7\\},\\{2,4,5,7\\},\\{3,4,5,6\\}$.",
            "bn": "8টি উপসেট: $\\{1,2,7,8\\},\\{1,3,6,8\\},\\{1,4,5,8\\},\\{1,4,6,7\\},\\{2,3,5,8\\},\\{2,3,6,7\\},\\{2,4,5,7\\},\\{3,4,5,6\\}$।"
          },
          "example": {
            "en": "8 subsets.",
            "bn": "8টি উপসেট।"
          }
        },
        {
          "title": {
            "en": "Order each side",
            "bn": "প্রতিটি পাশ সাজাও"
          },
          "body": {
            "en": "Each subset can occupy the first four places in $4!$ orders and the rest in $4!$, giving $8\\cdot24\\cdot24=4608$.",
            "bn": "প্রতিটি উপসেট প্রথম চার স্থানে $4!$ ক্রমে ও বাকিরা $4!$ ক্রমে, ফলে $8\\cdot24\\cdot24=4608$।"
          },
          "example": {
            "en": "4608.",
            "bn": "4608।"
          }
        }
      ],
      "traps": [
        {
          "en": "Counting subsets but forgetting the internal orders.",
          "bn": "উপসেট গুনে ভেতরের ক্রম ভুলে যাওয়া।"
        },
        {
          "en": "Multiplying by 2 for swapping the halves.",
          "bn": "অর্ধ অদলবদলের জন্য 2 দিয়ে গুণ করা।"
        }
      ],
      "checks": [
        {
          "q": {
            "en": "What must each half sum to?",
            "bn": "প্রতিটি অর্ধের যোগফল কত হতে হবে?"
          },
          "options": [
            {
              "en": "18",
              "bn": "18"
            },
            {
              "en": "16",
              "bn": "16"
            },
            {
              "en": "20",
              "bn": "20"
            }
          ],
          "answer": 0,
          "explain": {
            "en": "$36/2=18$.",
            "bn": "$36/2=18$।"
          }
        }
      ],
      "formal": {
        "en": "$8\\cdot(4!)^2=4608$.",
        "bn": "$8\\cdot(4!)^2=4608$।"
      }
    },
    "hints": [
      {
        "en": "What is the total of 1 through 8?",
        "bn": "1 থেকে 8-এর মোট কত?"
      },
      {
        "en": "If the halves are equal, what must each sum be?",
        "bn": "অর্ধ দুটি সমান হলে প্রতিটির যোগফল কত?"
      },
      {
        "en": "How many four-number subsets sum to that value?",
        "bn": "কতটি চার-সংখ্যার উপসেট সেই যোগফল দেয়?"
      },
      {
        "en": "For each subset, how many orders are possible on each side?",
        "bn": "প্রতিটি উপসেটে প্রতি পাশে কতটি ক্রম সম্ভব?"
      }
    ],
    "solution": {
      "steps": [
        {
          "title": {
            "en": "Total",
            "bn": "মোট"
          },
          "body": {
            "en": "36.",
            "bn": "36।"
          }
        },
        {
          "title": {
            "en": "Half",
            "bn": "অর্ধ"
          },
          "body": {
            "en": "18.",
            "bn": "18।"
          }
        },
        {
          "title": {
            "en": "Count",
            "bn": "গণনা"
          },
          "body": {
            "en": "$8\\cdot24\\cdot24$.",
            "bn": "$8\\cdot24\\cdot24$।"
          }
        }
      ],
      "finalAnswer": {
        "en": "The total is 36, so each half must sum 18. Exactly 8 four-element subsets sum to 18; each gives $4!\\cdot4!=576$ orders, so $8\\cdot576=4608$.",
        "bn": "মোট 36, তাই প্রতিটি অর্ধের যোগফল 18 হতে হবে। ঠিক 8টি চার-উপাদানের উপসেটের যোগফল 18; প্রতিটিতে $4!\\cdot4!=576$ ক্রম, তাই $8\\cdot576=4608$।"
      }
    },
    "pitfalls": [
      {
        "en": "Forgetting the $4!$ orderings within each half.",
        "bn": "প্রতিটি অর্ধের $4!$ বিন্যাস ভুলে যাওয়া।"
      }
    ],
    "verified": true
  },
  {
    "id": "dhaka-jr-5",
    "year": 2026,
    "roundId": "dhaka",
    "problemNo": 5,
    "category": "Junior",
    "difficulty": 2,
    "minutes": 6,
    "topics": [
      "number-theory"
    ],
    "statement": {
      "en": "For how many positive integers $n\\le100$ is $\\gcd(n^2+3n+5,\\n+2)>1$?",
      "bn": "$n\\le100$ এর মধ্যে কতটি ধনাত্মক পূর্ণসংখ্যার জন্য $\\gcd(n^2+3n+5,\\n+2)>1$?"
    },
    "answer": {
      "value": "34",
      "note": {
        "en": "$\\gcd(n^2+3n+5,n+2)=\\gcd(3,n+2)$, which exceeds 1 exactly when $3\\mid n+2$, i.e. $n\\equiv1\\pmod3$. There are 34 such $n$.",
        "bn": "$\\gcd(n^2+3n+5,n+2)=\\gcd(3,n+2)$, যা 1-এর বেশি ঠিক যখন $3\\mid n+2$, অর্থাৎ $n\\equiv1\\pmod3$। এমন $n$ আছে 34টি।"
      }
    },
    "concept": {
      "title": {
        "en": "Euclid's algorithm reduces the gcd",
        "bn": "ইউক্লিডের অ্যালগরিদম gcd কমায়"
      },
      "intro": {
        "en": "Replace the big expression by its remainder modulo $n+2$; the gcd cannot change.",
        "bn": "বড় রাশিকে $n+2$ মডুলো ভাগশেষ দিয়ে বদলাও; gcd বদলায় না।"
      },
      "points": [
        {
          "en": "$\\gcd(a,b)=\\gcd(b,a\\bmod b)$.",
          "bn": "$\\gcd(a,b)=\\gcd(b,a\\bmod b)$।"
        },
        {
          "en": "$n^2+3n+5\\equiv3\\pmod{n+2}$ because $n\\equiv-2$.",
          "bn": "$n^2+3n+5\\equiv3\\pmod{n+2}$, কারণ $n\\equiv-2$।"
        },
        {
          "en": "So the gcd is 3 when $3\\mid n+2$, otherwise 1.",
          "bn": "তাই $3\\mid n+2$ হলে gcd 3, নাহলে 1।"
        }
      ],
      "example": {
        "en": "$n=1$: gcd$(9,3)=3>1$.",
        "bn": "$n=1$: gcd$(9,3)=3>1$।"
      },
      "depth": 2,
      "prereq": [
        {
          "en": "GCD",
          "bn": "গসাগু"
        }
      ],
      "terms": [
        {
          "term": {
            "en": "GCD",
            "bn": "গসাগু"
          },
          "meaning": {
            "en": "Largest integer dividing both numbers.",
            "bn": "দুই সংখ্যাকে ভাগ করা বৃহত্তম পূর্ণসংখ্যা।"
          },
          "example": {
            "en": "$\\gcd(12,18)=6$.",
            "bn": "$\\gcd(12,18)=6$।"
          }
        },
        {
          "term": {
            "en": "Euclid's algorithm",
            "bn": "ইউক্লিডের অ্যালগরিদম"
          },
          "meaning": {
            "en": "$\\gcd(a,b)=\\gcd(b,a\\bmod b)$.",
            "bn": "$\\gcd(a,b)=\\gcd(b,a\\bmod b)$।"
          },
          "example": {
            "en": "$\\gcd(21,6)=\\gcd(6,3)=3$.",
            "bn": "$\\gcd(21,6)=\\gcd(6,3)=3$।"
          }
        }
      ],
      "lesson": [
        {
          "title": {
            "en": "Reduce modulo $n+2$",
            "bn": "$n+2$ মডুলো কমাও"
          },
          "body": {
            "en": "Put $n\\equiv-2$: $n^2+3n+5\\to4-6+5=3$.",
            "bn": "$n\\equiv-2$ বসাও: $n^2+3n+5\\to4-6+5=3$।"
          },
          "example": {
            "en": "Remainder 3.",
            "bn": "ভাগশেষ 3।"
          }
        },
        {
          "title": {
            "en": "Read off the gcd",
            "bn": "gcd পড়ো"
          },
          "body": {
            "en": "$\\gcd(n^2+3n+5,n+2)=\\gcd(3,n+2)$, so it is 3 or 1.",
            "bn": "$\\gcd(n^2+3n+5,n+2)=\\gcd(3,n+2)$, তাই এটি 3 বা 1।"
          },
          "example": {
            "en": "3 or 1.",
            "bn": "3 বা 1।"
          }
        },
        {
          "title": {
            "en": "Count the condition",
            "bn": "শর্ত গোনো"
          },
          "body": {
            "en": "$3\\mid n+2$ means $n\\equiv1\\pmod3$: $1,4,\\ldots,100$, which is 34 numbers.",
            "bn": "$3\\mid n+2$ মানে $n\\equiv1\\pmod3$: $1,4,\\ldots,100$, যা 34টি সংখ্যা।"
          },
          "example": {
            "en": "34.",
            "bn": "34।"
          }
        }
      ],
      "traps": [
        {
          "en": "Trying to factor the quadratic over the integers.",
          "bn": "দ্বিঘাতকে পূর্ণসংখ্যায় উৎপাদকে ভাঙার চেষ্টা।"
        },
        {
          "en": "Counting $n\\equiv2\\pmod3$ by mistake.",
          "bn": "ভুলে $n\\equiv2\\pmod3$ গোনা।"
        }
      ],
      "checks": [
        {
          "q": {
            "en": "What is the remainder of $n^2+3n+5$ modulo $n+2$?",
            "bn": "$n+2$ মডুলো $n^2+3n+5$-এর ভাগশেষ কত?"
          },
          "options": [
            {
              "en": "3",
              "bn": "3"
            },
            {
              "en": "5",
              "bn": "5"
            },
            {
              "en": "$n$",
              "bn": "$n$"
            }
          ],
          "answer": 0,
          "explain": {
            "en": "Substitute $n=-2$.",
            "bn": "$n=-2$ বসাও।"
          }
        }
      ],
      "formal": {
        "en": "$\\gcd(\\cdot,\\cdot)=\\gcd(3,n+2)>1\\iff n\\equiv1\\pmod3$, giving 34 values.",
        "bn": "$\\gcd(\\cdot,\\cdot)=\\gcd(3,n+2)>1\\iff n\\equiv1\\pmod3$, ফলে 34টি মান।"
      }
    },
    "hints": [
      {
        "en": "Use $\\gcd(a,b)=\\gcd(b,a\\bmod b)$.",
        "bn": "$\\gcd(a,b)=\\gcd(b,a\\bmod b)$ ব্যবহার করো।"
      },
      {
        "en": "Substitute $n=-2$ to get the remainder.",
        "bn": "ভাগশেষ পেতে $n=-2$ বসাও।"
      },
      {
        "en": "When is that gcd bigger than 1?",
        "bn": "কখন সেই gcd 1-এর বেশি?"
      },
      {
        "en": "Count $n\\le100$ with $n\\equiv1\\pmod3$.",
        "bn": "$n\\le100$ ও $n\\equiv1\\pmod3$ গোনো।"
      }
    ],
    "solution": {
      "steps": [
        {
          "title": {
            "en": "Reduce",
            "bn": "কমানো"
          },
          "body": {
            "en": "Remainder 3.",
            "bn": "ভাগশেষ 3।"
          }
        },
        {
          "title": {
            "en": "Condition",
            "bn": "শর্ত"
          },
          "body": {
            "en": "$3\\mid n+2$.",
            "bn": "$3\\mid n+2$।"
          }
        },
        {
          "title": {
            "en": "Count",
            "bn": "গণনা"
          },
          "body": {
            "en": "34.",
            "bn": "34।"
          }
        }
      ],
      "finalAnswer": {
        "en": "$\\gcd(n^2+3n+5,n+2)=\\gcd(3,n+2)$, which exceeds 1 exactly when $3\\mid n+2$, i.e. $n\\equiv1\\pmod3$. There are 34 such $n$.",
        "bn": "$\\gcd(n^2+3n+5,n+2)=\\gcd(3,n+2)$, যা 1-এর বেশি ঠিক যখন $3\\mid n+2$, অর্থাৎ $n\\equiv1\\pmod3$। এমন $n$ আছে 34টি।"
      }
    },
    "pitfalls": [
      {
        "en": "Assuming the gcd must divide the leading coefficient.",
        "bn": "gcd প্রধান সহগকে ভাগ করবে ধরে নেওয়া।"
      }
    ],
    "verified": true
  },
  {
    "id": "dhaka-jr-6",
    "year": 2026,
    "roundId": "dhaka",
    "problemNo": 6,
    "category": "Junior",
    "difficulty": 3,
    "minutes": 9,
    "topics": [
      "geometry"
    ],
    "statement": {
      "en": "Triangle $ABC$ has a right angle at $B$ with $AB=20$, $BC=21$, $CA=29$. A line meets $AB$ at $P$, $CA$ at $Q$, and the extension of $BC$ beyond $C$ at $R$. If $AP=8$ and $AQ=20$, find $CR$.",
      "bn": "$\\triangle ABC$-এ $B$-তে সমকোণ, $AB=20$, $BC=21$, $CA=29$। একটি রেখা $AB$-কে $P$-তে, $CA$-কে $Q$-তে এবং $BC$-এর $C$-এর বাইরের বর্ধিত অংশকে $R$-তে ছেদ করে। $AP=8$ ও $AQ=20$ হলে $CR$ নির্ণয় করো।"
    },
    "answer": {
      "value": "9",
      "note": {
        "en": "$PB=12$ and $CQ=9$. Menelaus: $\\frac{8}{12}\\cdot\\frac{21+x}{x}\\cdot\\frac{9}{20}=1$, so $\\frac{21+x}{x}=\\frac{10}{3}$ and $x=9$.",
        "bn": "$PB=12$ ও $CQ=9$। মেনেলাউস: $\\frac{8}{12}\\cdot\\frac{21+x}{x}\\cdot\\frac{9}{20}=1$, তাই $\\frac{21+x}{x}=\\frac{10}{3}$ এবং $x=9$।"
      }
    },
    "concept": {
      "title": {
        "en": "Menelaus for a line cutting a triangle",
        "bn": "ত্রিভুজ কাটা রেখার জন্য মেনেলাউস"
      },
      "intro": {
        "en": "A line crossing two sides and one extension gives a product of three ratios equal to 1.",
        "bn": "দুই বাহু ও একটি বর্ধিত অংশ কাটা রেখা তিনটি অনুপাতের গুণফল 1 দেয়।"
      },
      "points": [
        {
          "en": "Menelaus: $\\frac{AP}{PB}\\cdot\\frac{BR}{RC}\\cdot\\frac{CQ}{QA}=1$.",
          "bn": "মেনেলাউস: $\\frac{AP}{PB}\\cdot\\frac{BR}{RC}\\cdot\\frac{CQ}{QA}=1$।"
        },
        {
          "en": "$PB=20-8=12$ and $CQ=29-20=9$.",
          "bn": "$PB=20-8=12$ এবং $CQ=29-20=9$।"
        },
        {
          "en": "With $CR=x$, $BR=21+x$.",
          "bn": "$CR=x$ হলে $BR=21+x$।"
        }
      ],
      "example": {
        "en": "The product $\\frac{8}{12}\\cdot\\frac{9}{20}=\\frac{3}{10}$.",
        "bn": "গুণফল $\\frac{8}{12}\\cdot\\frac{9}{20}=\\frac{3}{10}$।"
      },
      "depth": 3,
      "prereq": [
        {
          "en": "Similar triangles",
          "bn": "সদৃশ ত্রিভুজ"
        }
      ],
      "terms": [
        {
          "term": {
            "en": "Menelaus",
            "bn": "মেনেলাউস"
          },
          "meaning": {
            "en": "For collinear $P,Q,R$ on the sides/extensions, the three ratios multiply to 1.",
            "bn": "বাহু/বর্ধিত অংশে সমরেখ $P,Q,R$-এর জন্য তিন অনুপাতের গুণফল 1।"
          },
          "example": {
            "en": "$\\frac{AP}{PB}\\cdot\\frac{BR}{RC}\\cdot\\frac{CQ}{QA}=1$.",
            "bn": "$\\frac{AP}{PB}\\cdot\\frac{BR}{RC}\\cdot\\frac{CQ}{QA}=1$।"
          }
        },
        {
          "term": {
            "en": "Extension",
            "bn": "বর্ধিত অংশ"
          },
          "meaning": {
            "en": "The part of a side beyond a vertex.",
            "bn": "শীর্ষবিন্দুর পরে বাহুর অংশ।"
          },
          "example": {
            "en": "$BR=BC+CR$.",
            "bn": "$BR=BC+CR$।"
          }
        }
      ],
      "lesson": [
        {
          "title": {
            "en": "Compute the known ratios",
            "bn": "জানা অনুপাত বের করো"
          },
          "body": {
            "en": "$AP/PB=8/12=2/3$ and $CQ/QA=9/20$.",
            "bn": "$AP/PB=8/12=2/3$ ও $CQ/QA=9/20$।"
          },
          "example": {
            "en": "$2/3$ and $9/20$.",
            "bn": "$2/3$ ও $9/20$।"
          }
        },
        {
          "title": {
            "en": "Apply Menelaus",
            "bn": "মেনেলাউস প্রয়োগ করো"
          },
          "body": {
            "en": "$\\frac23\\cdot\\frac{21+x}{x}\\cdot\\frac9{20}=1$, so $\\frac{21+x}{x}=\\frac{10}{3}$.",
            "bn": "$\\frac23\\cdot\\frac{21+x}{x}\\cdot\\frac9{20}=1$, তাই $\\frac{21+x}{x}=\\frac{10}{3}$।"
          },
          "example": {
            "en": "$\\frac{21+x}{x}=\\frac{10}{3}$.",
            "bn": "$\\frac{21+x}{x}=\\frac{10}{3}$।"
          }
        },
        {
          "title": {
            "en": "Solve for $x$",
            "bn": "$x$ সমাধান করো"
          },
          "body": {
            "en": "$3(21+x)=10x$, so $63=7x$ and $x=9$.",
            "bn": "$3(21+x)=10x$, তাই $63=7x$ এবং $x=9$।"
          },
          "example": {
            "en": "9.",
            "bn": "9।"
          }
        }
      ],
      "traps": [
        {
          "en": "Using $BR=21-x$ instead of $21+x$.",
          "bn": "$BR=21+x$-এর বদলে $21-x$ ব্যবহার।"
        },
        {
          "en": "Forgetting that $CQ=29-20$.",
          "bn": "$CQ=29-20$ ভুলে যাওয়া।"
        }
      ],
      "checks": [
        {
          "q": {
            "en": "What is $CQ$?",
            "bn": "$CQ$ কত?"
          },
          "options": [
            {
              "en": "9",
              "bn": "9"
            },
            {
              "en": "20",
              "bn": "20"
            },
            {
              "en": "29",
              "bn": "29"
            }
          ],
          "answer": 0,
          "explain": {
            "en": "$29-20=9$.",
            "bn": "$29-20=9$।"
          }
        }
      ],
      "formal": {
        "en": "Menelaus gives $x=CR=9$.",
        "bn": "মেনেলাউস দেয় $x=CR=9$।"
      }
    },
    "hints": [
      {
        "en": "Find $PB$ and $CQ$.",
        "bn": "$PB$ ও $CQ$ বের করো।"
      },
      {
        "en": "Which theorem links three ratios on a transversal?",
        "bn": "তির্যক রেখার তিন অনুপাতকে কোন উপপাদ্য যুক্ত করে?"
      },
      {
        "en": "Write $BR$ in terms of $CR=x$.",
        "bn": "$BR$-কে $CR=x$ দিয়ে লেখো।"
      },
      {
        "en": "Solve the resulting equation.",
        "bn": "ফলাফল সমীকরণ সমাধান করো।"
      }
    ],
    "solution": {
      "steps": [
        {
          "title": {
            "en": "Ratios",
            "bn": "অনুপাত"
          },
          "body": {
            "en": "$2/3$ and $9/20$.",
            "bn": "$2/3$ ও $9/20$।"
          }
        },
        {
          "title": {
            "en": "Menelaus",
            "bn": "মেনেলাউস"
          },
          "body": {
            "en": "$\\frac{21+x}{x}=\\frac{10}{3}$.",
            "bn": "$\\frac{21+x}{x}=\\frac{10}{3}$।"
          }
        },
        {
          "title": {
            "en": "Solve",
            "bn": "সমাধান"
          },
          "body": {
            "en": "$x=9$.",
            "bn": "$x=9$।"
          }
        }
      ],
      "finalAnswer": {
        "en": "$PB=12$ and $CQ=9$. Menelaus: $\\frac{8}{12}\\cdot\\frac{21+x}{x}\\cdot\\frac{9}{20}=1$, so $\\frac{21+x}{x}=\\frac{10}{3}$ and $x=9$.",
        "bn": "$PB=12$ ও $CQ=9$। মেনেলাউস: $\\frac{8}{12}\\cdot\\frac{21+x}{x}\\cdot\\frac{9}{20}=1$, তাই $\\frac{21+x}{x}=\\frac{10}{3}$ এবং $x=9$।"
      }
    },
    "pitfalls": [
      {
        "en": "Using the wrong segment for $BR$.",
        "bn": "$BR$-এর ভুল অংশ ব্যবহার।"
      }
    ],
    "verified": true
  },
  {
    "id": "dhaka-jr-7",
    "year": 2026,
    "roundId": "dhaka",
    "problemNo": 7,
    "category": "Junior",
    "difficulty": 3,
    "minutes": 8,
    "topics": [
      "number-theory",
      "algebra"
    ],
    "statement": {
      "en": "Two brothers had $k$ coconuts, each sold for $k$ Taka. Dividing the money equally, the elder took a 10-Taka note, then the younger took one, and so on. When the elder took the last 10-Taka note, the younger did not have enough, so the elder gave his knife, worth an integer number of Taka, to equalise. What was the knife's price?",
      "bn": "দুই ভাইয়ের $k$টি নারিকেল ছিল, প্রতিটি $k$ টাকায় বিক্রি হলো। টাকা সমানভাবে ভাগ করার সময় বড় ভাই একটি 10 টাকার নোট নিল, তারপর ছোট ভাই একটি নিল, এভাবে চলল। বড় ভাই যখন শেষ 10 টাকার নোটটি নিল, ছোট ভাইয়ের জন্য যথেষ্ট টাকা রইল না; তখন বড় ভাই তার ছুরি, যার দাম পূর্ণসংখ্যা টাকা, ছোট ভাইকে দিয়ে ভাগ সমান করল। ছুরির দাম কত?"
    },
    "answer": {
      "value": "2",
      "note": {
        "en": "Total money is $k^2$. An odd number of 10-notes leaves remainder $r$, and $k^2\\bmod20=10+r$; the only square residue there is 16, so $r=6$. The gap is $10-6=4$, and a knife worth 2 balances it.",
        "bn": "মোট টাকা $k^2$। বিজোড় সংখ্যক 10-টাকার নোট শেষে ভাগশেষ $r$ রাখে, এবং $k^2\\bmod20=10+r$; সেখানে একমাত্র বর্গ-ভাগশেষ 16, তাই $r=6$। ব্যবধান $10-6=4$, আর 2 টাকার ছুরি তা সমান করে।"
      }
    },
    "concept": {
      "title": {
        "en": "Notes, remainder, and square residues",
        "bn": "নোট, ভাগশেষ ও বর্গ-ভাগশেষ"
      },
      "intro": {
        "en": "The alternating 10-Taka notes tell us the number of notes is odd. That fixes the total modulo 20.",
        "bn": "পালাক্রমে 10-টাকার নোট নেওয়া বলে নোটসংখ্যা বিজোড়। এটি 20 মডুলো মোট নির্দিষ্ট করে।"
      },
      "points": [
        {
          "en": "Total money $=k^2$; write $k^2=10q+r$ with $0\\le r<10$.",
          "bn": "মোট টাকা $=k^2$; লেখো $k^2=10q+r$, যেখানে $0\\le r<10$।"
        },
        {
          "en": "The elder takes the last note, so $q$ is odd and $10q\\equiv10\\pmod{20}$.",
          "bn": "শেষ নোট বড় ভাই নেয়, তাই $q$ বিজোড় এবং $10q\\equiv10\\pmod{20}$।"
        },
        {
          "en": "Square residues mod 20 are $0,1,4,5,9,16$; only 16 lies in $10+r$.",
          "bn": "20 মডুলো বর্গ-ভাগশেষ $0,1,4,5,9,16$; কেবল 16, $10+r$-এ পড়ে।"
        }
      ],
      "example": {
        "en": "$k=6$: $k^2=36=3\\cdot10+6$, three notes, remainder 6.",
        "bn": "$k=6$: $k^2=36=3\\cdot10+6$, তিন নোট, ভাগশেষ 6।"
      },
      "depth": 3,
      "prereq": [
        {
          "en": "Remainders",
          "bn": "ভাগশেষ"
        }
      ],
      "terms": [
        {
          "term": {
            "en": "Remainder",
            "bn": "ভাগশেষ"
          },
          "meaning": {
            "en": "What is left after taking out whole 10s.",
            "bn": "পূর্ণ 10 বাদ দেওয়ার পর যা থাকে।"
          },
          "example": {
            "en": "$36=3\\cdot10+6$.",
            "bn": "$36=3\\cdot10+6$।"
          }
        },
        {
          "term": {
            "en": "Square residue",
            "bn": "বর্গ-ভাগশেষ"
          },
          "meaning": {
            "en": "A value $m^2\\bmod n$.",
            "bn": "$m^2\\bmod n$ মান।"
          },
          "example": {
            "en": "Squares mod 20: $0,1,4,5,9,16$.",
            "bn": "20 মডুলো বর্গ: $0,1,4,5,9,16$।"
          }
        }
      ],
      "lesson": [
        {
          "title": {
            "en": "Model the notes",
            "bn": "নোট মডেল করো"
          },
          "body": {
            "en": "Write $k^2=10q+r$. The elder taking the last note means $q$ is odd.",
            "bn": "লেখো $k^2=10q+r$। বড় ভাই শেষ নোট নেওয়া মানে $q$ বিজোড়।"
          },
          "example": {
            "en": "$q$ odd.",
            "bn": "$q$ বিজোড়।"
          }
        },
        {
          "title": {
            "en": "Reduce mod 20",
            "bn": "20 মডুলো কমাও"
          },
          "body": {
            "en": "$10q\\equiv10\\pmod{20}$, so $k^2\\equiv10+r$. Squares mod 20 are only $0,1,4,5,9,16$, so $10+r=16$ and $r=6$.",
            "bn": "$10q\\equiv10\\pmod{20}$, তাই $k^2\\equiv10+r$। 20 মডুলো বর্গ কেবল $0,1,4,5,9,16$, তাই $10+r=16$ এবং $r=6$।"
          },
          "example": {
            "en": "$r=6$.",
            "bn": "$r=6$।"
          }
        },
        {
          "title": {
            "en": "Balance with the knife",
            "bn": "ছুরি দিয়ে সমান করো"
          },
          "body": {
            "en": "Elder has 10 more, younger has 6; gap 4. A knife worth $x$ gives $10-x=6+x$, so $x=2$.",
            "bn": "বড় ভাইয়ের 10 বেশি, ছোটর 6; ব্যবধান 4। $x$ টাকার ছুরি দিলে $10-x=6+x$, তাই $x=2$।"
          },
          "example": {
            "en": "2 Taka.",
            "bn": "2 টাকা।"
          }
        }
      ],
      "traps": [
        {
          "en": "Assuming an even number of notes.",
          "bn": "নোটসংখ্যা জোড় ধরে নেওয়া।"
        },
        {
          "en": "Splitting the remainder instead of compensating the gap.",
          "bn": "ব্যবধান পূরণের বদলে ভাগশেষ ভাগ করা।"
        }
      ],
      "checks": [
        {
          "q": {
            "en": "Which square residue mod 20 is between 10 and 19?",
            "bn": "20 মডুলো কোন বর্গ-ভাগশেষ 10 ও 19-এর মধ্যে?"
          },
          "options": [
            {
              "en": "16",
              "bn": "16"
            },
            {
              "en": "9",
              "bn": "9"
            },
            {
              "en": "5",
              "bn": "5"
            }
          ],
          "answer": 0,
          "explain": {
            "en": "Only 16.",
            "bn": "কেবল 16।"
          }
        }
      ],
      "formal": {
        "en": "$k^2\\equiv16\\pmod{20}$, so $r=6$ and the knife is 2 Taka.",
        "bn": "$k^2\\equiv16\\pmod{20}$, তাই $r=6$ এবং ছুরির দাম 2 টাকা।"
      }
    },
    "hints": [
      {
        "en": "How much money is there in total?",
        "bn": "মোট কত টাকা?"
      },
      {
        "en": "If the elder takes the last 10-note, is the number of notes odd or even?",
        "bn": "বড় ভাই শেষ 10-নোট নিলে নোটসংখ্যা জোড় না বিজোড়?"
      },
      {
        "en": "What does that say about $k^2$ modulo 20?",
        "bn": "এটি $k^2$-এর 20 মডুলো সম্পর্কে কী বলে?"
      },
      {
        "en": "Which square residues mod 20 are possible?",
        "bn": "20 মডুলো কোন বর্গ-ভাগশেষ সম্ভব?"
      }
    ],
    "solution": {
      "steps": [
        {
          "title": {
            "en": "Total",
            "bn": "মোট"
          },
          "body": {
            "en": "$k^2$.",
            "bn": "$k^2$।"
          }
        },
        {
          "title": {
            "en": "Parity",
            "bn": "জোড়-বিজোড়"
          },
          "body": {
            "en": "$q$ odd.",
            "bn": "$q$ বিজোড়।"
          }
        },
        {
          "title": {
            "en": "Residue",
            "bn": "ভাগশেষ"
          },
          "body": {
            "en": "$k^2\\equiv16$, $r=6$, knife 2.",
            "bn": "$k^2\\equiv16$, $r=6$, ছুরি 2।"
          }
        }
      ],
      "finalAnswer": {
        "en": "Total money is $k^2$. An odd number of 10-notes leaves remainder $r$, and $k^2\\bmod20=10+r$; the only square residue there is 16, so $r=6$. The gap is $10-6=4$, and a knife worth 2 balances it.",
        "bn": "মোট টাকা $k^2$। বিজোড় সংখ্যক 10-টাকার নোট শেষে ভাগশেষ $r$ রাখে, এবং $k^2\\bmod20=10+r$; সেখানে একমাত্র বর্গ-ভাগশেষ 16, তাই $r=6$। ব্যবধান $10-6=4$, আর 2 টাকার ছুরি তা সমান করে।"
      }
    },
    "pitfalls": [
      {
        "en": "Forgetting that $10q\\equiv10$ only for odd $q$.",
        "bn": "$10q\\equiv10$ কেবল বিজোড় $q$-এ ভুলে যাওয়া।"
      }
    ],
    "verified": true
  },
  {
    "id": "dhaka-jr-8",
    "year": 2026,
    "roundId": "dhaka",
    "problemNo": 8,
    "category": "Junior",
    "difficulty": 3,
    "minutes": 10,
    "topics": [
      "number-theory",
      "algebra"
    ],
    "statement": {
      "en": "Express $\\frac{1}{14}=\\frac{1}{a}+\\frac{1}{b}+\\frac{1}{c}+\\frac{1}{d}+\\frac{2}{e}$ where $a,b,c,d,e$ are positive integers, $e=100$, and $a<b<c<d<e$. Find $e+a+b+c+d$.",
      "bn": "$\\frac{1}{14}=\\frac{1}{a}+\\frac{1}{b}+\\frac{1}{c}+\\frac{1}{d}+\\frac{2}{e}$, যেখানে $a,b,c,d,e$ ধনাত্মক পূর্ণসংখ্যা, $e=100$ এবং $a<b<c<d<e$। $e+a+b+c+d$ নির্ণয় করো।"
    },
    "answer": {
      "value": "414",
      "note": {
        "en": "$\\frac{2}{100}=\\frac{1}{50}$, so the four unit fractions sum to $\\frac{9}{175}$. The unique solution is $70,75,78,91$, giving $100+314=414$.",
        "bn": "$\\frac{2}{100}=\\frac{1}{50}$, তাই চারটি একক ভগ্নাংশের যোগফল $\\frac{9}{175}$। একমাত্র সমাধান $70,75,78,91$, ফলে $100+314=414$।"
      }
    },
    "concept": {
      "title": {
        "en": "Egyptian fractions with one denominator fixed",
        "bn": "একটি হর নির্দিষ্ট থাকা মিশরীয় ভগ্নাংশ"
      },
      "intro": {
        "en": "Subtract the known term first; then split the remainder into unit fractions using the factorisation $(c-r)(d-r)=r^2$.",
        "bn": "আগে জানা পদটি বিয়োগ করো; তারপর $(c-r)(d-r)=r^2$ উৎপাদক ব্যবহার করে বাকিটা একক ভগ্নাংশে ভাঙো।"
      },
      "points": [
        {
          "en": "$\\frac{2}{100}=\\frac{1}{50}$, so $\\frac1a+\\frac1b+\\frac1c+\\frac1d=\\frac{9}{175}$.",
          "bn": "$\\frac{2}{100}=\\frac{1}{50}$, তাই $\\frac1a+\\frac1b+\\frac1c+\\frac1d=\\frac{9}{175}$।"
        },
        {
          "en": "Bounds from $a<b<c<d<100$ narrow $a$ to a short list; $a=70$ gives remainder $\\frac{13}{350}$.",
          "bn": "$a<b<c<d<100$ থেকে পাওয়া সীমা $a$-কে ছোট তালিকায় আনে; $a=70$ হলে ভাগশেষ $\\frac{13}{350}$।"
        },
        {
          "en": "With $b=75$ the rest is $\\frac1{42}$, and $(c-42)(d-42)=42^2$ gives $c=78,d=91$.",
          "bn": "$b=75$ হলে বাকি $\\frac1{42}$, এবং $(c-42)(d-42)=42^2$ দেয় $c=78,d=91$।"
        }
      ],
      "example": {
        "en": "Check: $\\frac1{70}+\\frac1{75}+\\frac1{78}+\\frac1{91}=\\frac{9}{175}$.",
        "bn": "যাচাই: $\\frac1{70}+\\frac1{75}+\\frac1{78}+\\frac1{91}=\\frac{9}{175}$।"
      },
      "depth": 3,
      "prereq": [
        {
          "en": "Unit fractions",
          "bn": "একক ভগ্নাংশ"
        }
      ],
      "terms": [
        {
          "term": {
            "en": "Unit fraction",
            "bn": "একক ভগ্নাংশ"
          },
          "meaning": {
            "en": "A fraction with numerator 1.",
            "bn": "লব 1 যুক্ত ভগ্নাংশ।"
          },
          "example": {
            "en": "$1/7$.",
            "bn": "$1/7$।"
          }
        },
        {
          "term": {
            "en": "Factorisation identity",
            "bn": "উৎপাদক অভেদ"
          },
          "meaning": {
            "en": "$\\frac1c+\\frac1d=\\frac1r\\iff(c-r)(d-r)=r^2$.",
            "bn": "$\\frac1c+\\frac1d=\\frac1r\\iff(c-r)(d-r)=r^2$।"
          },
          "example": {
            "en": "$1/42$: $42^2=36\\cdot49$.",
            "bn": "$1/42$: $42^2=36\\cdot49$।"
          }
        }
      ],
      "lesson": [
        {
          "title": {
            "en": "Remove the fixed term",
            "bn": "নির্দিষ্ট পদ বাদ দাও"
          },
          "body": {
            "en": "$\\frac1{14}-\\frac2{100}=\\frac1{14}-\\frac1{50}=\\frac{36}{700}=\\frac9{175}$.",
            "bn": "$\\frac1{14}-\\frac2{100}=\\frac1{14}-\\frac1{50}=\\frac{36}{700}=\\frac9{175}$।"
          },
          "example": {
            "en": "$\\frac9{175}$.",
            "bn": "$\\frac9{175}$।"
          }
        },
        {
          "title": {
            "en": "Peel off $a$ and $b$",
            "bn": "$a$ ও $b$ বাদ দাও"
          },
          "body": {
            "en": "The bounds leave $a=70$, giving $\\frac{13}{350}$; then $b=75$ leaves $\\frac1{42}$.",
            "bn": "সীমা $a=70$ দেয়, ফলে $\\frac{13}{350}$; তারপর $b=75$ রাখে $\\frac1{42}$।"
          },
          "example": {
            "en": "$\\frac1{42}$.",
            "bn": "$\\frac1{42}$।"
          }
        },
        {
          "title": {
            "en": "Split the last two",
            "bn": "শেষ দুটি ভাঙো"
          },
          "body": {
            "en": "$(c-42)(d-42)=1764=36\\cdot49$, so $c=78,d=91$; the sum is $100+70+75+78+91=414$.",
            "bn": "$(c-42)(d-42)=1764=36\\cdot49$, তাই $c=78,d=91$; যোগফল $100+70+75+78+91=414$।"
          },
          "example": {
            "en": "414.",
            "bn": "414।"
          }
        }
      ],
      "traps": [
        {
          "en": "Forgetting to subtract $2/100$ before splitting.",
          "bn": "ভাঙার আগে $2/100$ বিয়োগ ভুলে যাওয়া।"
        },
        {
          "en": "Using the factor pair $42\\cdot42$ which makes $c=d$.",
          "bn": "$42\\cdot42$ জোড়া ব্যবহার, যা $c=d$ করে।"
        }
      ],
      "checks": [
        {
          "q": {
            "en": "What is $\\frac1{14}-\\frac2{100}$?",
            "bn": "$\\frac1{14}-\\frac2{100}$ কত?"
          },
          "options": [
            {
              "en": "$\\frac9{175}$",
              "bn": "$\\frac9{175}$"
            },
            {
              "en": "$\\frac1{50}$",
              "bn": "$\\frac1{50}$"
            },
            {
              "en": "$\\frac{11}{175}$",
              "bn": "$\\frac{11}{175}$"
            }
          ],
          "answer": 0,
          "explain": {
            "en": "$\\frac{36}{700}=\\frac9{175}$.",
            "bn": "$\\frac{36}{700}=\\frac9{175}$।"
          }
        }
      ],
      "formal": {
        "en": "$a,b,c,d=70,75,78,91$, so $e+a+b+c+d=414$.",
        "bn": "$a,b,c,d=70,75,78,91$, তাই $e+a+b+c+d=414$।"
      }
    },
    "hints": [
      {
        "en": "Subtract $2/100$ from $1/14$.",
        "bn": "$1/14$ থেকে $2/100$ বিয়োগ করো।"
      },
      {
        "en": "What are the bounds on $a$ from $a<b<c<d<100$?",
        "bn": "$a<b<c<d<100$ থেকে $a$-এর সীমা কী?"
      },
      {
        "en": "After choosing $a=70$ and $b=75$, what remains?",
        "bn": "$a=70$ ও $b=75$ নিলে কী বাকি থাকে?"
      },
      {
        "en": "Split $1/42$ using $(c-42)(d-42)=42^2$.",
        "bn": "$(c-42)(d-42)=42^2$ দিয়ে $1/42$ ভাঙো।"
      }
    ],
    "solution": {
      "steps": [
        {
          "title": {
            "en": "Subtract",
            "bn": "বিয়োগ"
          },
          "body": {
            "en": "$9/175$.",
            "bn": "$9/175$।"
          }
        },
        {
          "title": {
            "en": "Peel",
            "bn": "বাদ দাও"
          },
          "body": {
            "en": "$a=70,b=75$.",
            "bn": "$a=70,b=75$।"
          }
        },
        {
          "title": {
            "en": "Split",
            "bn": "ভাঙো"
          },
          "body": {
            "en": "$c=78,d=91$.",
            "bn": "$c=78,d=91$।"
          }
        }
      ],
      "finalAnswer": {
        "en": "$\\frac{2}{100}=\\frac{1}{50}$, so the four unit fractions sum to $\\frac{9}{175}$. The unique solution is $70,75,78,91$, giving $100+314=414$.",
        "bn": "$\\frac{2}{100}=\\frac{1}{50}$, তাই চারটি একক ভগ্নাংশের যোগফল $\\frac{9}{175}$। একমাত্র সমাধান $70,75,78,91$, ফলে $100+314=414$।"
      }
    },
    "pitfalls": [
      {
        "en": "Forgetting that all denominators must be below 100.",
        "bn": "সব হর 100-এর নিচে হতে হবে ভুলে যাওয়া।"
      }
    ],
    "verified": true
  }
];
