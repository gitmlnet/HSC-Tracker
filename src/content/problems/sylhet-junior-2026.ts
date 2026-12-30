import type { Problem } from "../types";

export const sylhetJunior2026: Problem[] = [
  {
    "id": "sylhet-jr-1",
    "year": 2026,
    "roundId": "sylhet",
    "problemNo": 1,
    "category": "Junior",
    "difficulty": 1,
    "minutes": 5,
    "topics": [
      "algebra"
    ],
    "statement": {
      "en": "A pen, two erasers and three notebooks cost Tk 130. Three pens, an eraser and two notebooks cost Tk 130. Two pens, three erasers and a notebook cost Tk 100. What is the cost of one pen?",
      "bn": "একটি কলম, দুইটি রাবার ও তিনটি খাতার দাম Tk 130। তিনটি কলম, একটি রাবার ও দুইটি খাতার দাম Tk 130। দুইটি কলম, তিনটি রাবার ও একটি খাতার দাম Tk 100। একটি কলমের দাম কত?"
    },
    "answer": {
      "value": "20",
      "note": {
        "en": "Subtracting the first two equations gives $e+n=2p$. Substitution then gives $2p+e=50$ and $7p-e=130$, so $p=20$.",
        "bn": "প্রথম দুই সমীকরণ বিয়োগে $e+n=2p$। বসালে $2p+e=50$ ও $7p-e=130$, তাই $p=20$।"
      }
    },
    "concept": {
      "title": {
        "en": "Eliminate one unknown at a time",
        "bn": "একবারে একটি অজানা বাদ দাও"
      },
      "intro": {
        "en": "Subtract matching equations to get a simple relation, then substitute.",
        "bn": "মিলে যাওয়া সমীকরণ বিয়োগ করে সরল সম্পর্ক পাও, তারপর বসাও।"
      },
      "points": [
        {
          "en": "Let the prices be $p,e,n$.",
          "bn": "দাম $p,e,n$ ধরি।"
        },
        {
          "en": "Equation 1 minus equation 2 gives $e+n=2p$.",
          "bn": "সমীকরণ 1 − 2 দেয় $e+n=2p$।"
        },
        {
          "en": "Put $n=2p-e$ into the other two.",
          "bn": "$n=2p-e$ অন্য দুইটিতে বসাও।"
        }
      ],
      "example": {
        "en": "$p=20,e=10,n=30$: $20+20+90=130$.",
        "bn": "$p=20,e=10,n=30$: $20+20+90=130$।"
      },
      "depth": 1,
      "prereq": [
        {
          "en": "Linear equations",
          "bn": "রৈখিক সমীকরণ"
        }
      ],
      "terms": [
        {
          "term": {
            "en": "Linear equation",
            "bn": "রৈখিক সমীকরণ"
          },
          "meaning": {
            "en": "Each variable has power 1.",
            "bn": "প্রতিটি চলকের ঘাত 1।"
          },
          "example": {
            "en": "$2x+3y=10$.",
            "bn": "$2x+3y=10$।"
          }
        },
        {
          "term": {
            "en": "Elimination",
            "bn": "অপনয়ন"
          },
          "meaning": {
            "en": "Removing a variable by adding or subtracting.",
            "bn": "যোগ/বিয়োগে চলক বাদ দেওয়া।"
          },
          "example": {
            "en": "$(1)-(2)$.",
            "bn": "$(1)-(2)$।"
          }
        }
      ],
      "lesson": [
        {
          "title": {
            "en": "Write the system",
            "bn": "সমীকরণ লেখো"
          },
          "body": {
            "en": "$p+2e+3n=130$, $3p+e+2n=130$, $2p+3e+n=100$.",
            "bn": "$p+2e+3n=130$, $3p+e+2n=130$, $2p+3e+n=100$।"
          },
          "example": {
            "en": "Three equations.",
            "bn": "তিনটি সমীকরণ।"
          }
        },
        {
          "title": {
            "en": "Subtract first two",
            "bn": "প্রথম দুইটি বিয়োগ"
          },
          "body": {
            "en": "$e+n=2p$.",
            "bn": "$e+n=2p$।"
          },
          "example": {
            "en": "$e+n=2p$.",
            "bn": "$e+n=2p$।"
          }
        },
        {
          "title": {
            "en": "Substitute and solve",
            "bn": "বসিয়ে সমাধান"
          },
          "body": {
            "en": "$7p-e=130$ and $2p+e=50$, so $9p=180$ and $p=20$.",
            "bn": "$7p-e=130$ ও $2p+e=50$, তাই $9p=180$ এবং $p=20$।"
          },
          "example": {
            "en": "20.",
            "bn": "20।"
          }
        }
      ],
      "traps": [
        {
          "en": "Guessing instead of eliminating.",
          "bn": "বাদ না দিয়ে আন্দাজ করা।"
        }
      ],
      "checks": [
        {
          "q": {
            "en": "What relation comes from subtracting the first two?",
            "bn": "প্রথম দুই বিয়োগে কী সম্পর্ক?"
          },
          "options": [
            {
              "en": "$e+n=2p$",
              "bn": "$e+n=2p$"
            },
            {
              "en": "$e=n$",
              "bn": "$e=n$"
            },
            {
              "en": "$p=n$",
              "bn": "$p=n$"
            }
          ],
          "answer": 0,
          "explain": {
            "en": "The 130s cancel.",
            "bn": "130 কাটে।"
          }
        }
      ],
      "formal": {
        "en": "$p=20$.",
        "bn": "$p=20$।"
      }
    },
    "hints": [
      {
        "en": "Write the three equations.",
        "bn": "তিন সমীকরণ লেখো।"
      },
      {
        "en": "Subtract the first two.",
        "bn": "প্রথম দুই বিয়োগ করো।"
      },
      {
        "en": "Use $e+n=2p$ to remove $n$.",
        "bn": "$e+n=2p$ দিয়ে $n$ বাদ দাও।"
      },
      {
        "en": "Solve for $p$.",
        "bn": "$p$ বের করো।"
      }
    ],
    "solution": {
      "steps": [
        {
          "title": {
            "en": "System",
            "bn": "সমীকরণ"
          },
          "body": {
            "en": "Three equations.",
            "bn": "তিনটি সমীকরণ।"
          }
        },
        {
          "title": {
            "en": "Subtract",
            "bn": "বিয়োগ"
          },
          "body": {
            "en": "$e+n=2p$.",
            "bn": "$e+n=2p$।"
          }
        },
        {
          "title": {
            "en": "Solve",
            "bn": "সমাধান"
          },
          "body": {
            "en": "$p=20$.",
            "bn": "$p=20$।"
          }
        }
      ],
      "finalAnswer": {
        "en": "Subtracting the first two equations gives $e+n=2p$. Substitution then gives $2p+e=50$ and $7p-e=130$, so $p=20$.",
        "bn": "প্রথম দুই সমীকরণ বিয়োগে $e+n=2p$। বসালে $2p+e=50$ ও $7p-e=130$, তাই $p=20$।"
      }
    },
    "pitfalls": [
      {
        "en": "Assuming equal prices.",
        "bn": "দাম সমান ধরা।"
      }
    ],
    "verified": true
  },
  {
    "id": "sylhet-jr-2",
    "year": 2026,
    "roundId": "sylhet",
    "problemNo": 2,
    "category": "Junior",
    "difficulty": 1,
    "minutes": 4,
    "topics": [
      "number-theory"
    ],
    "statement": {
      "en": "A digital clock beeps whenever the hour equals the sum of the digits of the minutes (for example at 12:39). How many times does it beep between 10:00 AM and 11:00 AM?",
      "bn": "একটি ডিজিটাল ঘড়ি তখনই বিপ করে যখন ঘণ্টা মিনিটের অঙ্কসমষ্টির সমান (যেমন 12:39-এ)। সকাল 10:00 থেকে 11:00-এর মধ্যে কতবার বিপ করবে?"
    },
    "answer": {
      "value": "5",
      "note": {
        "en": "The hour is 10, so the minute digits sum to 10: $19,28,37,46,55$.",
        "bn": "ঘণ্টা 10, তাই মিনিটের অঙ্কসমষ্টি 10: $19,28,37,46,55$।"
      }
    },
    "concept": {
      "title": {
        "en": "Fix the hour, vary the minutes",
        "bn": "ঘণ্টা স্থির, মিনিট বদলাও"
      },
      "intro": {
        "en": "The hour does not change inside the interval.",
        "bn": "ব্যবধানে ঘণ্টা বদলায় না।"
      },
      "points": [
        {
          "en": "Hour is 10.",
          "bn": "ঘণ্টা 10।"
        },
        {
          "en": "Minute digits sum to 10.",
          "bn": "মিনিটের অঙ্কসমষ্টি 10।"
        },
        {
          "en": "$19,28,37,46,55$.",
          "bn": "$19,28,37,46,55$।"
        }
      ],
      "example": {
        "en": "10:19 beeps.",
        "bn": "10:19 বিপ করে।"
      },
      "depth": 1,
      "prereq": [
        {
          "en": "Digit sums",
          "bn": "অঙ্কসমষ্টি"
        }
      ],
      "terms": [
        {
          "term": {
            "en": "Digit sum",
            "bn": "অঙ্কসমষ্টি"
          },
          "meaning": {
            "en": "Sum of digits.",
            "bn": "অঙ্কের যোগফল।"
          },
          "example": {
            "en": "$4+6=10$.",
            "bn": "$4+6=10$।"
          }
        },
        {
          "term": {
            "en": "Interval",
            "bn": "ব্যবধান"
          },
          "meaning": {
            "en": "Range between times.",
            "bn": "সময়ের পরিসর।"
          },
          "example": {
            "en": "10:00–11:00.",
            "bn": "10:00–11:00।"
          }
        }
      ],
      "lesson": [
        {
          "title": {
            "en": "Hour fixed",
            "bn": "ঘণ্টা স্থির"
          },
          "body": {
            "en": "10 for the whole interval.",
            "bn": "পুরো ব্যবধানে 10।"
          },
          "example": {
            "en": "10.",
            "bn": "10।"
          }
        },
        {
          "title": {
            "en": "Digit sum 10",
            "bn": "অঙ্কসমষ্টি 10"
          },
          "body": {
            "en": "Two-digit minutes 00–59 with sum 10.",
            "bn": "00–59-এ সমষ্টি 10 এমন মিনিট।"
          },
          "example": {
            "en": "19,28,37,46,55.",
            "bn": "19,28,37,46,55।"
          }
        },
        {
          "title": {
            "en": "Count",
            "bn": "গোনো"
          },
          "body": {
            "en": "Five minutes.",
            "bn": "পাঁচ মিনিট।"
          },
          "example": {
            "en": "5.",
            "bn": "5।"
          }
        }
      ],
      "traps": [
        {
          "en": "Including 11:00.",
          "bn": "11:00 ধরা।"
        }
      ],
      "checks": [
        {
          "q": {
            "en": "Which has digit sum 10?",
            "bn": "কোনটির অঙ্কসমষ্টি 10?"
          },
          "options": [
            {
              "en": "37",
              "bn": "37"
            },
            {
              "en": "36",
              "bn": "36"
            },
            {
              "en": "40",
              "bn": "40"
            }
          ],
          "answer": 0,
          "explain": {
            "en": "$3+7=10$.",
            "bn": "$3+7=10$।"
          }
        }
      ],
      "formal": {
        "en": "Five beeps.",
        "bn": "পাঁচবার।"
      }
    },
    "hints": [
      {
        "en": "What is the hour?",
        "bn": "ঘণ্টা কত?"
      },
      {
        "en": "What digit sum is needed?",
        "bn": "কত অঙ্কসমষ্টি দরকার?"
      },
      {
        "en": "List minutes 00–59.",
        "bn": "00–59 মিনিট তালিকা করো।"
      },
      {
        "en": "Count.",
        "bn": "গোনো।"
      }
    ],
    "solution": {
      "steps": [
        {
          "title": {
            "en": "Hour",
            "bn": "ঘণ্টা"
          },
          "body": {
            "en": "10.",
            "bn": "10।"
          }
        },
        {
          "title": {
            "en": "List",
            "bn": "তালিকা"
          },
          "body": {
            "en": "19,28,37,46,55.",
            "bn": "19,28,37,46,55।"
          }
        },
        {
          "title": {
            "en": "Count",
            "bn": "গণনা"
          },
          "body": {
            "en": "5.",
            "bn": "5।"
          }
        }
      ],
      "finalAnswer": {
        "en": "The hour is 10, so the minute digits sum to 10: $19,28,37,46,55$.",
        "bn": "ঘণ্টা 10, তাই মিনিটের অঙ্কসমষ্টি 10: $19,28,37,46,55$।"
      }
    },
    "pitfalls": [
      {
        "en": "Counting 10:00.",
        "bn": "10:00 গোনা।"
      }
    ],
    "verified": true
  },
  {
    "id": "sylhet-jr-3",
    "year": 2026,
    "roundId": "sylhet",
    "problemNo": 3,
    "category": "Junior",
    "difficulty": 2,
    "minutes": 6,
    "topics": [
      "combinatorics"
    ],
    "statement": {
      "en": "Niloy ate Kacchi on four days, Morog Polao on two days, and Tehari on one day, never Kacchi on consecutive days. In how many ways can the seven lunches be arranged? (Identical days are identical.)",
      "bn": "নিলয় চার দিন কাচ্চি, দুই দিন মোরগ পোলাও ও এক দিন তেহারি খেয়েছে; কোনো দুই দিন পরপর কাচ্চি নয়। সাত দিনের খাবার কতভাবে সাজানো যায়?"
    },
    "answer": {
      "value": "3",
      "note": {
        "en": "Arrange $M,M,T$ in 3 ways; the 4 gaps must each hold one Kacchi, so 3.",
        "bn": "$M,M,T$ 3ভাবে; 4টি ফাঁকে একটি করে কাচ্চি, তাই 3।"
      }
    },
    "concept": {
      "title": {
        "en": "Use gaps to avoid adjacency",
        "bn": "পাশাপাশি এড়াতে ফাঁক ব্যবহার"
      },
      "intro": {
        "en": "Place the other items first; their gaps are the safe slots.",
        "bn": "আগে অন্যগুলো বসাও; ফাঁকই নিরাপদ জায়গা।"
      },
      "points": [
        {
          "en": "$M,M,T$ have $3!/2!=3$ orders.",
          "bn": "$M,M,T$-এর $3!/2!=3$ ক্রম।"
        },
        {
          "en": "Three items create 4 gaps.",
          "bn": "তিন পদ 4 ফাঁক।"
        },
        {
          "en": "Four K's fill four gaps one each.",
          "bn": "চার K চার ফাঁকে একটি করে।"
        }
      ],
      "example": {
        "en": "$KMKMKTK$.",
        "bn": "$KMKMKTK$।"
      },
      "depth": 2,
      "prereq": [
        {
          "en": "Arrangements",
          "bn": "বিন্যাস"
        }
      ],
      "terms": [
        {
          "term": {
            "en": "Identical objects",
            "bn": "অভিন্ন বস্তু"
          },
          "meaning": {
            "en": "Swapping gives same arrangement.",
            "bn": "অদলবদলে একই বিন্যাস।"
          },
          "example": {
            "en": "$M,M$.",
            "bn": "$M,M$।"
          }
        },
        {
          "term": {
            "en": "Gap method",
            "bn": "ফাঁক পদ্ধতি"
          },
          "meaning": {
            "en": "Place separators in gaps.",
            "bn": "ফাঁকে বিভাজক বসানো।"
          },
          "example": {
            "en": "4 gaps.",
            "bn": "4 ফাঁক।"
          }
        }
      ],
      "lesson": [
        {
          "title": {
            "en": "Arrange others",
            "bn": "অন্যরা সাজাও"
          },
          "body": {
            "en": "$3$ orders.",
            "bn": "$3$ ক্রম।"
          },
          "example": {
            "en": "MMT,MTM,TMM.",
            "bn": "MMT,MTM,TMM।"
          }
        },
        {
          "title": {
            "en": "Count gaps",
            "bn": "ফাঁক গোনো"
          },
          "body": {
            "en": "4 gaps.",
            "bn": "4 ফাঁক।"
          },
          "example": {
            "en": "_M_M_T_.",
            "bn": "_M_M_T_।"
          }
        },
        {
          "title": {
            "en": "Place K's",
            "bn": "K বসাও"
          },
          "body": {
            "en": "One per gap: 3 total.",
            "bn": "প্রতি ফাঁকে একটি: মোট 3।"
          },
          "example": {
            "en": "3.",
            "bn": "3।"
          }
        }
      ],
      "traps": [
        {
          "en": "Two K's in one gap.",
          "bn": "এক ফাঁকে দুই K।"
        }
      ],
      "checks": [
        {
          "q": {
            "en": "How many gaps do 3 items make?",
            "bn": "3 পদ কত ফাঁক?"
          },
          "options": [
            {
              "en": "4",
              "bn": "4"
            },
            {
              "en": "3",
              "bn": "3"
            },
            {
              "en": "5",
              "bn": "5"
            }
          ],
          "answer": 0,
          "explain": {
            "en": "Two ends and two middles.",
            "bn": "দুই প্রান্ত ও দুই মাঝ।"
          }
        }
      ],
      "formal": {
        "en": "$3!/2!=3$.",
        "bn": "$3!/2!=3$।"
      }
    },
    "hints": [
      {
        "en": "Arrange non-Kacchi items.",
        "bn": "কাচ্চি নয় এমন পদ সাজাও।"
      },
      {
        "en": "Count gaps.",
        "bn": "ফাঁক গোনো।"
      },
      {
        "en": "Can a gap hold two K's?",
        "bn": "এক ফাঁকে দুই K?"
      },
      {
        "en": "Multiply.",
        "bn": "গুণ করো।"
      }
    ],
    "solution": {
      "steps": [
        {
          "title": {
            "en": "Others",
            "bn": "অন্যরা"
          },
          "body": {
            "en": "3.",
            "bn": "3।"
          }
        },
        {
          "title": {
            "en": "Gaps",
            "bn": "ফাঁক"
          },
          "body": {
            "en": "4.",
            "bn": "4।"
          }
        },
        {
          "title": {
            "en": "Place",
            "bn": "বসাও"
          },
          "body": {
            "en": "3.",
            "bn": "3।"
          }
        }
      ],
      "finalAnswer": {
        "en": "Arrange $M,M,T$ in 3 ways; the 4 gaps must each hold one Kacchi, so 3.",
        "bn": "$M,M,T$ 3ভাবে; 4টি ফাঁকে একটি করে কাচ্চি, তাই 3।"
      }
    },
    "pitfalls": [
      {
        "en": "Treating the two M's as different.",
        "bn": "দুই M আলাদা ধরা।"
      }
    ],
    "verified": true
  },
  {
    "id": "sylhet-jr-4",
    "year": 2026,
    "roundId": "sylhet",
    "problemNo": 4,
    "category": "Junior",
    "difficulty": 2,
    "minutes": 6,
    "topics": [
      "geometry"
    ],
    "statement": {
      "en": "Circles with centres $A,B,C$ have radii $2,3,3$ cm and are pairwise externally tangent. A square has perimeter three times that of $\\triangle ABC$. If its diagonal is $a\\sqrt b$, find the least $a+b$.",
      "bn": "$A,B,C$ কেন্দ্রবিশিষ্ট বৃত্তের ব্যাসার্ধ $2,3,3$ সেমি, পরস্পর বহিঃস্পর্শী। $\\triangle ABC$-এর পরিসীমার তিনগুণ পরিসীমার বর্গের কর্ণ $a\\sqrt b$ হলে $a+b$-এর সর্বনিম্ন মান কত?"
    },
    "answer": {
      "value": "14",
      "note": {
        "en": "Sides $5,5,6$, perimeter 16; square perimeter 48, side 12, diagonal $12\\sqrt2$, so $a+b=14$.",
        "bn": "বাহু $5,5,6$, পরিসীমা 16; বর্গের 48, বাহু 12, কর্ণ $12\\sqrt2$, তাই $a+b=14$।"
      }
    },
    "concept": {
      "title": {
        "en": "Tangency gives side lengths",
        "bn": "স্পর্শকতা বাহু দেয়"
      },
      "intro": {
        "en": "Externally tangent circles have centre distance $r_1+r_2$.",
        "bn": "বহিঃস্পর্শী বৃত্তের কেন্দ্রদূরত্ব $r_1+r_2$।"
      },
      "points": [
        {
          "en": "$AB=5,AC=5,BC=6$.",
          "bn": "$AB=5,AC=5,BC=6$।"
        },
        {
          "en": "Perimeter 16.",
          "bn": "পরিসীমা 16।"
        },
        {
          "en": "Square side 12; diagonal $12\\sqrt2$.",
          "bn": "বর্গের বাহু 12; কর্ণ $12\\sqrt2$।"
        }
      ],
      "example": {
        "en": "$2+3=5$.",
        "bn": "$2+3=5$।"
      },
      "depth": 2,
      "prereq": [
        {
          "en": "Tangency",
          "bn": "স্পর্শকতা"
        }
      ],
      "terms": [
        {
          "term": {
            "en": "External tangency",
            "bn": "বহিঃস্পর্শকতা"
          },
          "meaning": {
            "en": "Centre distance $r_1+r_2$.",
            "bn": "কেন্দ্রদূরত্ব $r_1+r_2$।"
          },
          "example": {
            "en": "$2+3$.",
            "bn": "$2+3$।"
          }
        },
        {
          "term": {
            "en": "Diagonal",
            "bn": "কর্ণ"
          },
          "meaning": {
            "en": "$s\\sqrt2$.",
            "bn": "$s\\sqrt2$।"
          },
          "example": {
            "en": "$12\\sqrt2$.",
            "bn": "$12\\sqrt2$।"
          }
        }
      ],
      "lesson": [
        {
          "title": {
            "en": "Sides",
            "bn": "বাহু"
          },
          "body": {
            "en": "$5,5,6$.",
            "bn": "$5,5,6$।"
          },
          "example": {
            "en": "$5,5,6$.",
            "bn": "$5,5,6$।"
          }
        },
        {
          "title": {
            "en": "Perimeters",
            "bn": "পরিসীমা"
          },
          "body": {
            "en": "Triangle 16, square 48, side 12.",
            "bn": "ত্রিভুজ 16, বর্গ 48, বাহু 12।"
          },
          "example": {
            "en": "12.",
            "bn": "12।"
          }
        },
        {
          "title": {
            "en": "Diagonal",
            "bn": "কর্ণ"
          },
          "body": {
            "en": "$12\\sqrt2$, so $a+b=14$.",
            "bn": "$12\\sqrt2$, তাই $a+b=14$।"
          },
          "example": {
            "en": "14.",
            "bn": "14।"
          }
        }
      ],
      "traps": [
        {
          "en": "Using radii as sides.",
          "bn": "ব্যাসার্ধকে বাহু ধরা।"
        }
      ],
      "checks": [
        {
          "q": {
            "en": "What is $BC$?",
            "bn": "$BC$ কত?"
          },
          "options": [
            {
              "en": "6",
              "bn": "6"
            },
            {
              "en": "3",
              "bn": "3"
            },
            {
              "en": "5",
              "bn": "5"
            }
          ],
          "answer": 0,
          "explain": {
            "en": "$3+3$.",
            "bn": "$3+3$।"
          }
        }
      ],
      "formal": {
        "en": "$a+b=14$.",
        "bn": "$a+b=14$।"
      }
    },
    "hints": [
      {
        "en": "Distance between tangent centres?",
        "bn": "স্পর্শক কেন্দ্রের দূরত্ব?"
      },
      {
        "en": "Find the sides.",
        "bn": "বাহু বের করো।"
      },
      {
        "en": "Square side?",
        "bn": "বর্গের বাহু?"
      },
      {
        "en": "Use diagonal $s\\sqrt2$.",
        "bn": "কর্ণ $s\\sqrt2$ ব্যবহার করো।"
      }
    ],
    "solution": {
      "steps": [
        {
          "title": {
            "en": "Sides",
            "bn": "বাহু"
          },
          "body": {
            "en": "$5,5,6$.",
            "bn": "$5,5,6$।"
          }
        },
        {
          "title": {
            "en": "Square",
            "bn": "বর্গ"
          },
          "body": {
            "en": "12.",
            "bn": "12।"
          }
        },
        {
          "title": {
            "en": "Diagonal",
            "bn": "কর্ণ"
          },
          "body": {
            "en": "$12\\sqrt2$.",
            "bn": "$12\\sqrt2$।"
          }
        }
      ],
      "finalAnswer": {
        "en": "Sides $5,5,6$, perimeter 16; square perimeter 48, side 12, diagonal $12\\sqrt2$, so $a+b=14$.",
        "bn": "বাহু $5,5,6$, পরিসীমা 16; বর্গের 48, বাহু 12, কর্ণ $12\\sqrt2$, তাই $a+b=14$।"
      }
    },
    "pitfalls": [
      {
        "en": "Forgetting the factor three.",
        "bn": "তিন গুণ ভুলে যাওয়া।"
      }
    ],
    "verified": true
  },
  {
    "id": "sylhet-jr-5",
    "year": 2026,
    "roundId": "sylhet",
    "problemNo": 5,
    "category": "Junior",
    "difficulty": 3,
    "minutes": 8,
    "topics": [
      "algebra",
      "number-theory"
    ],
    "statement": {
      "en": "Solve for integers $x,y$: $\\sqrt{x}+y=7$ and $x+\\sqrt{y}=11$. Find the sum of all possible values of $x+y$.",
      "bn": "পূর্ণসংখ্যা $x,y$: $\\sqrt{x}+y=7$ ও $x+\\sqrt{y}=11$। $x+y$-এর সম্ভাব্য সব মানের যোগফল কত?"
    },
    "answer": {
      "value": "13",
      "note": {
        "en": "Both roots are integers: $a=\\sqrt x$, $b=\\sqrt y$ give $a+b^2=7$, $a^2+b=11$, so $a=3,b=2$, $x=9,y=4$ and $x+y=13$.",
        "bn": "দুই মূলই পূর্ণসংখ্যা: $a=\\sqrt x$, $b=\\sqrt y$ দেয় $a+b^2=7$, $a^2+b=11$, তাই $a=3,b=2$, $x=9,y=4$ এবং $x+y=13$।"
      }
    },
    "concept": {
      "title": {
        "en": "Square roots here are integers",
        "bn": "এখানে বর্গমূল পূর্ণসংখ্যা"
      },
      "intro": {
        "en": "Since $y$ is an integer, $\\sqrt x=7-y$ is an integer too.",
        "bn": "$y$ পূর্ণসংখ্যা বলে $\\sqrt x=7-y$ও পূর্ণসংখ্যা।"
      },
      "points": [
        {
          "en": "$x=a^2$, $y=b^2$.",
          "bn": "$x=a^2$, $y=b^2$।"
        },
        {
          "en": "$a+b^2=7$, $a^2+b=11$.",
          "bn": "$a+b^2=7$, $a^2+b=11$।"
        },
        {
          "en": "$a=3,b=2$.",
          "bn": "$a=3,b=2$।"
        }
      ],
      "example": {
        "en": "$\\sqrt9+4=7$, $9+\\sqrt4=11$.",
        "bn": "$\\sqrt9+4=7$, $9+\\sqrt4=11$।"
      },
      "depth": 2,
      "prereq": [
        {
          "en": "Square roots",
          "bn": "বর্গমূল"
        }
      ],
      "terms": [
        {
          "term": {
            "en": "Integer root",
            "bn": "পূর্ণসংখ্যা মূল"
          },
          "meaning": {
            "en": "$a^2=x$.",
            "bn": "$a^2=x$।"
          },
          "example": {
            "en": "$\\sqrt9=3$.",
            "bn": "$\\sqrt9=3$।"
          }
        },
        {
          "term": {
            "en": "Substitution",
            "bn": "প্রতিস্থাপন"
          },
          "meaning": {
            "en": "Replace a variable.",
            "bn": "চলক বদলানো।"
          },
          "example": {
            "en": "$x=a^2$.",
            "bn": "$x=a^2$।"
          }
        }
      ],
      "lesson": [
        {
          "title": {
            "en": "Force integer roots",
            "bn": "পূর্ণসংখ্যা মূল"
          },
          "body": {
            "en": "$x=a^2,y=b^2$.",
            "bn": "$x=a^2,y=b^2$।"
          },
          "example": {
            "en": "$a,b$ integers.",
            "bn": "$a,b$ পূর্ণসংখ্যা।"
          }
        },
        {
          "title": {
            "en": "Solve",
            "bn": "সমাধান"
          },
          "body": {
            "en": "$a=3$ gives $b=2$.",
            "bn": "$a=3$ দিলে $b=2$।"
          },
          "example": {
            "en": "$(3,2)$.",
            "bn": "$(3,2)$।"
          }
        },
        {
          "title": {
            "en": "Sum",
            "bn": "যোগ"
          },
          "body": {
            "en": "$x+y=9+4=13$.",
            "bn": "$x+y=9+4=13$।"
          },
          "example": {
            "en": "13.",
            "bn": "13।"
          }
        }
      ],
      "traps": [
        {
          "en": "Allowing non-integer roots.",
          "bn": "অপূর্ণসংখ্যা মূল অনুমোদন।"
        }
      ],
      "checks": [
        {
          "q": {
            "en": "$\\sqrt9+4=?$",
            "bn": "$\\sqrt9+4=?$"
          },
          "options": [
            {
              "en": "7",
              "bn": "7"
            },
            {
              "en": "13",
              "bn": "13"
            },
            {
              "en": "5",
              "bn": "5"
            }
          ],
          "answer": 0,
          "explain": {
            "en": "$3+4$.",
            "bn": "$3+4$।"
          }
        }
      ],
      "formal": {
        "en": "$x+y=13$.",
        "bn": "$x+y=13$।"
      }
    },
    "hints": [
      {
        "en": "Why is $\\sqrt x$ an integer?",
        "bn": "$\\sqrt x$ পূর্ণসংখ্যা কেন?"
      },
      {
        "en": "Set $x=a^2,y=b^2$.",
        "bn": "$x=a^2,y=b^2$ ধরো।"
      },
      {
        "en": "Test small $a$.",
        "bn": "ছোট $a$ পরীক্ষা করো।"
      },
      {
        "en": "Compute $x+y$.",
        "bn": "$x+y$ বের করো।"
      }
    ],
    "solution": {
      "steps": [
        {
          "title": {
            "en": "Roots",
            "bn": "মূল"
          },
          "body": {
            "en": "$x=a^2$.",
            "bn": "$x=a^2$।"
          }
        },
        {
          "title": {
            "en": "Solve",
            "bn": "সমাধান"
          },
          "body": {
            "en": "$a=3,b=2$.",
            "bn": "$a=3,b=2$।"
          }
        },
        {
          "title": {
            "en": "Sum",
            "bn": "যোগ"
          },
          "body": {
            "en": "13.",
            "bn": "13।"
          }
        }
      ],
      "finalAnswer": {
        "en": "Both roots are integers: $a=\\sqrt x$, $b=\\sqrt y$ give $a+b^2=7$, $a^2+b=11$, so $a=3,b=2$, $x=9,y=4$ and $x+y=13$.",
        "bn": "দুই মূলই পূর্ণসংখ্যা: $a=\\sqrt x$, $b=\\sqrt y$ দেয় $a+b^2=7$, $a^2+b=11$, তাই $a=3,b=2$, $x=9,y=4$ এবং $x+y=13$।"
      }
    },
    "pitfalls": [
      {
        "en": "Squaring and losing signs.",
        "bn": "বর্গ করে চিহ্ন হারানো।"
      }
    ],
    "verified": true
  },
  {
    "id": "sylhet-jr-6",
    "year": 2026,
    "roundId": "sylhet",
    "problemNo": 6,
    "category": "Junior",
    "difficulty": 2,
    "minutes": 6,
    "topics": [
      "number-theory",
      "sequences"
    ],
    "statement": {
      "en": "Fibonacci starts $1,1,2,3,5,\\ldots$. The number 3 is the 1st Fibonacci number divisible by 3. Find the position of the 9th Fibonacci number divisible by 3.",
      "bn": "ফিবোনাচি $1,1,2,3,5,\\ldots$। 3 হলো 3 দ্বারা বিভাজ্য 1ম ফিবোনাচি সংখ্যা। 3 দ্বারা বিভাজ্য 9তমটির অবস্থান কত?"
    },
    "answer": {
      "value": "36",
      "note": {
        "en": "Modulo 3 the sequence repeats $1,1,2,0,2,2,1,0$ (period 8), with zeros at multiples of 4; the 9th is $9\\cdot4=36$.",
        "bn": "3 মডুলো অনুক্রম $1,1,2,0,2,2,1,0$ (পর্যায় 8), শূন্য 4-এর গুণিতকে; 9তম $9\\cdot4=36$।"
      }
    },
    "concept": {
      "title": {
        "en": "Fibonacci mod 3 has period 8",
        "bn": "3 মডুলো ফিবোনাচির পর্যায় 8"
      },
      "intro": {
        "en": "Track only remainders; they repeat in a short block.",
        "bn": "কেবল ভাগশেষ দেখো; ছোট খণ্ডে পুনরাবৃত্তি।"
      },
      "points": [
        {
          "en": "Remainders $1,1,2,0,2,2,1,0$.",
          "bn": "ভাগশেষ $1,1,2,0,2,2,1,0$।"
        },
        {
          "en": "Zeros at multiples of 4.",
          "bn": "শূন্য 4-এর গুণিতকে।"
        },
        {
          "en": "9th zero: 36.",
          "bn": "9তম শূন্য: 36।"
        }
      ],
      "example": {
        "en": "$F_4=3$, $F_8=21$.",
        "bn": "$F_4=3$, $F_8=21$।"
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
            "en": "Fibonacci",
            "bn": "ফিবোনাচি"
          },
          "meaning": {
            "en": "$F_n=F_{n-1}+F_{n-2}$.",
            "bn": "$F_n=F_{n-1}+F_{n-2}$।"
          },
          "example": {
            "en": "$1,1,2,3$.",
            "bn": "$1,1,2,3$।"
          }
        },
        {
          "term": {
            "en": "Period",
            "bn": "পর্যায়"
          },
          "meaning": {
            "en": "Repeating block.",
            "bn": "পুনরাবৃত্ত খণ্ড।"
          },
          "example": {
            "en": "8 mod 3.",
            "bn": "3 মডুলো 8।"
          }
        }
      ],
      "lesson": [
        {
          "title": {
            "en": "List remainders",
            "bn": "ভাগশেষ লেখো"
          },
          "body": {
            "en": "$1,1,2,0,2,2,1,0$.",
            "bn": "$1,1,2,0,2,2,1,0$।"
          },
          "example": {
            "en": "Period 8.",
            "bn": "পর্যায় 8।"
          }
        },
        {
          "title": {
            "en": "Find zeros",
            "bn": "শূন্য খোঁজো"
          },
          "body": {
            "en": "Positions $4,8,12,\\ldots$.",
            "bn": "অবস্থান $4,8,12,\\ldots$।"
          },
          "example": {
            "en": "$4k$.",
            "bn": "$4k$।"
          }
        },
        {
          "title": {
            "en": "9th",
            "bn": "9তম"
          },
          "body": {
            "en": "$36$.",
            "bn": "$36$।"
          },
          "example": {
            "en": "36.",
            "bn": "36।"
          }
        }
      ],
      "traps": [
        {
          "en": "Assuming every 3rd term works.",
          "bn": "প্রতি 3য় পদ ধরে নেওয়া।"
        }
      ],
      "checks": [
        {
          "q": {
            "en": "Period mod 3?",
            "bn": "3 মডুলো পর্যায়?"
          },
          "options": [
            {
              "en": "8",
              "bn": "8"
            },
            {
              "en": "4",
              "bn": "4"
            },
            {
              "en": "6",
              "bn": "6"
            }
          ],
          "answer": 0,
          "explain": {
            "en": "$1,1,2,0,2,2,1,0$.",
            "bn": "$1,1,2,0,2,2,1,0$।"
          }
        }
      ],
      "formal": {
        "en": "$3\\mid F_n\\iff4\\mid n$; 9th is $F_{36}$.",
        "bn": "$3\\mid F_n\\iff4\\mid n$; 9তম $F_{36}$।"
      }
    },
    "hints": [
      {
        "en": "List Fibonacci remainders mod 3.",
        "bn": "3 মডুলো ফিবোনাচি ভাগশেষ লেখো।"
      },
      {
        "en": "When is the remainder 0?",
        "bn": "কখন ভাগশেষ 0?"
      },
      {
        "en": "9th such position?",
        "bn": "9তম অবস্থান?"
      },
      {
        "en": "Multiply.",
        "bn": "গুণ করো।"
      }
    ],
    "solution": {
      "steps": [
        {
          "title": {
            "en": "Remainders",
            "bn": "ভাগশেষ"
          },
          "body": {
            "en": "$1,1,2,0,2,2,1,0$.",
            "bn": "$1,1,2,0,2,2,1,0$।"
          }
        },
        {
          "title": {
            "en": "Zeros",
            "bn": "শূন্য"
          },
          "body": {
            "en": "$4k$.",
            "bn": "$4k$।"
          }
        },
        {
          "title": {
            "en": "9th",
            "bn": "9তম"
          },
          "body": {
            "en": "36.",
            "bn": "36।"
          }
        }
      ],
      "finalAnswer": {
        "en": "Modulo 3 the sequence repeats $1,1,2,0,2,2,1,0$ (period 8), with zeros at multiples of 4; the 9th is $9\\cdot4=36$.",
        "bn": "3 মডুলো অনুক্রম $1,1,2,0,2,2,1,0$ (পর্যায় 8), শূন্য 4-এর গুণিতকে; 9তম $9\\cdot4=36$।"
      }
    },
    "pitfalls": [
      {
        "en": "Confusing value and position.",
        "bn": "মান ও অবস্থান গুলানো।"
      }
    ],
    "verified": true
  },
  {
    "id": "sylhet-jr-7",
    "year": 2026,
    "roundId": "sylhet",
    "problemNo": 7,
    "category": "Junior",
    "difficulty": 2,
    "minutes": 6,
    "topics": [
      "number-theory"
    ],
    "statement": {
      "en": "The digits form $1234567891011\\ldots20242025202620252024\\ldots1110987654321$. Find the 2026th digit.",
      "bn": "অঙ্কগুলো মিলে $1234567891011\\ldots20242025202620252024\\ldots1110987654321$। 2026তম অঙ্ক কত?"
    },
    "answer": {
      "value": "7",
      "note": {
        "en": "$1$–$99$ use $9+180=189$ digits. Then $2026-189=1837$, and $1837-1=3\\cdot612$, so the digit is the first of $100+612=712$: 7.",
        "bn": "$1$–$99$ নেয় $9+180=189$ অঙ্ক। তারপর $2026-189=1837$, এবং $1837-1=3\\cdot612$, তাই অঙ্কটি $100+612=712$-এর প্রথম: 7।"
      }
    },
    "concept": {
      "title": {
        "en": "Count digits in blocks",
        "bn": "অঙ্ক খণ্ডে খণ্ডে গোনো"
      },
      "intro": {
        "en": "Subtract whole blocks of 1-, 2-, then 3-digit numbers.",
        "bn": "1-, 2-, 3-অঙ্কের পূর্ণ খণ্ড বিয়োগ করো।"
      },
      "points": [
        {
          "en": "1-digit: 9.",
          "bn": "1-অঙ্ক: 9।"
        },
        {
          "en": "2-digit: 180, total 189.",
          "bn": "2-অঙ্ক: 180, মোট 189।"
        },
        {
          "en": "Rest in 3-digit block.",
          "bn": "বাকি 3-অঙ্ক খণ্ডে।"
        }
      ],
      "example": {
        "en": "190th digit starts 100.",
        "bn": "190তম অঙ্ক 100 শুরু।"
      },
      "depth": 2,
      "prereq": [
        {
          "en": "Place value",
          "bn": "স্থানীয় মান"
        }
      ],
      "terms": [
        {
          "term": {
            "en": "Block",
            "bn": "খণ্ড"
          },
          "meaning": {
            "en": "Same digit length.",
            "bn": "একই অঙ্কসংখ্যা।"
          },
          "example": {
            "en": "1–9,10–99.",
            "bn": "1–9,10–99।"
          }
        },
        {
          "term": {
            "en": "Position",
            "bn": "অবস্থান"
          },
          "meaning": {
            "en": "Index from left.",
            "bn": "বাম থেকে ক্রম।"
          },
          "example": {
            "en": "1st.",
            "bn": "1ম।"
          }
        }
      ],
      "lesson": [
        {
          "title": {
            "en": "Short blocks",
            "bn": "ছোট খণ্ড"
          },
          "body": {
            "en": "$9+180=189$.",
            "bn": "$9+180=189$।"
          },
          "example": {
            "en": "189.",
            "bn": "189।"
          }
        },
        {
          "title": {
            "en": "Offset",
            "bn": "অফসেট"
          },
          "body": {
            "en": "$2026-189=1837$.",
            "bn": "$2026-189=1837$।"
          },
          "example": {
            "en": "1837.",
            "bn": "1837।"
          }
        },
        {
          "title": {
            "en": "Locate",
            "bn": "চিহ্নিত"
          },
          "body": {
            "en": "$1837-1=3\\cdot612$; first digit of 712 is 7.",
            "bn": "$1837-1=3\\cdot612$; 712-এর প্রথম অঙ্ক 7।"
          },
          "example": {
            "en": "7.",
            "bn": "7।"
          }
        }
      ],
      "traps": [
        {
          "en": "Using 2026 without subtracting.",
          "bn": "বিয়োগ না করে 2026 ব্যবহার।"
        }
      ],
      "checks": [
        {
          "q": {
            "en": "Digits used by 1–99?",
            "bn": "1–99 কত অঙ্ক?"
          },
          "options": [
            {
              "en": "189",
              "bn": "189"
            },
            {
              "en": "180",
              "bn": "180"
            },
            {
              "en": "99",
              "bn": "99"
            }
          ],
          "answer": 0,
          "explain": {
            "en": "$9+180$.",
            "bn": "$9+180$।"
          }
        }
      ],
      "formal": {
        "en": "Digit is 7.",
        "bn": "অঙ্ক 7।"
      }
    },
    "hints": [
      {
        "en": "Digits in 1-digit and 2-digit numbers?",
        "bn": "1- ও 2-অঙ্কে কত অঙ্ক?"
      },
      {
        "en": "Subtract from 2026.",
        "bn": "2026 থেকে বিয়োগ।"
      },
      {
        "en": "How many 3-digit numbers fit?",
        "bn": "কত 3-অঙ্ক সংখ্যা ধরে?"
      },
      {
        "en": "Find the digit.",
        "bn": "অঙ্ক বের করো।"
      }
    ],
    "solution": {
      "steps": [
        {
          "title": {
            "en": "Blocks",
            "bn": "খণ্ড"
          },
          "body": {
            "en": "189.",
            "bn": "189।"
          }
        },
        {
          "title": {
            "en": "Offset",
            "bn": "অফসেট"
          },
          "body": {
            "en": "1837.",
            "bn": "1837।"
          }
        },
        {
          "title": {
            "en": "Digit",
            "bn": "অঙ্ক"
          },
          "body": {
            "en": "7.",
            "bn": "7।"
          }
        }
      ],
      "finalAnswer": {
        "en": "$1$–$99$ use $9+180=189$ digits. Then $2026-189=1837$, and $1837-1=3\\cdot612$, so the digit is the first of $100+612=712$: 7.",
        "bn": "$1$–$99$ নেয় $9+180=189$ অঙ্ক। তারপর $2026-189=1837$, এবং $1837-1=3\\cdot612$, তাই অঙ্কটি $100+612=712$-এর প্রথম: 7।"
      }
    },
    "pitfalls": [
      {
        "en": "Forgetting the 9 one-digit numbers.",
        "bn": "9 এক-অঙ্ক সংখ্যা ভুলে যাওয়া।"
      }
    ],
    "verified": true
  },
  {
    "id": "sylhet-jr-8",
    "year": 2026,
    "roundId": "sylhet",
    "problemNo": 8,
    "category": "Junior",
    "difficulty": 3,
    "minutes": 8,
    "topics": [
      "combinatorics",
      "number-theory"
    ],
    "statement": {
      "en": "What is the smallest number of distinct positive integers that must be chosen to guarantee that two of them have a sum or difference divisible by 12?",
      "bn": "কমপক্ষে কতটি ভিন্ন ধনাত্মক পূর্ণসংখ্যা নিলে নিশ্চিতভাবে দুইটির যোগ বা বিয়োগ 12 দ্বারা বিভাজ্য হবে?"
    },
    "answer": {
      "value": "8",
      "note": {
        "en": "Modulo 12, a safe set takes at most one from each pair summing to 0: $\\{0\\},\\{6\\},\\{1,11\\},\\{2,10\\},\\{3,9\\},\\{4,8\\},\\{5,7\\}$ — at most 7. So 8 force a pair.",
        "bn": "12 মডুলো নিরাপদ সেটে 0 যোগ হয় এমন প্রতিটি জোড়া থেকে একটি: $\\{0\\},\\{6\\},\\{1,11\\},\\{2,10\\},\\{3,9\\},\\{4,8\\},\\{5,7\\}$ — সর্বোচ্চ 7। তাই 8 বাধ্য করে।"
      }
    },
    "concept": {
      "title": {
        "en": "Pigeonhole on 12 residues",
        "bn": "12 ভাগশেষে পায়রা-নীতি"
      },
      "intro": {
        "en": "Sum divisible by 12 means residues add to 0; difference means equal residues.",
        "bn": "12 দ্বারা বিভাজ্য যোগ মানে ভাগশেষের যোগ 0; বিয়োগ মানে সমান ভাগশেষ।"
      },
      "points": [
        {
          "en": "12 residues.",
          "bn": "12 ভাগশেষ।"
        },
        {
          "en": "Pairs summing to 0: $\\{1,11\\},\\{2,10\\},\\{3,9\\},\\{4,8\\},\\{5,7\\}$, plus 0,6.",
          "bn": "0 যোগ হয়: $\\{1,11\\},\\{2,10\\},\\{3,9\\},\\{4,8\\},\\{5,7\\}$, সাথে 0,6।"
        },
        {
          "en": "One from each of 7 groups is safe.",
          "bn": "7 দলের প্রতিটি থেকে একটি নিরাপদ।"
        }
      ],
      "example": {
        "en": "$\\{0,6,1,2,3,4,5\\}$ is safe.",
        "bn": "$\\{0,6,1,2,3,4,5\\}$ নিরাপদ।"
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
            "en": "Residue",
            "bn": "ভাগশেষ"
          },
          "meaning": {
            "en": "Remainder mod 12.",
            "bn": "12 মডুলো ভাগশেষ।"
          },
          "example": {
            "en": "$14\\equiv2$.",
            "bn": "$14\\equiv2$।"
          }
        },
        {
          "term": {
            "en": "Pigeonhole",
            "bn": "পায়রা-নীতি"
          },
          "meaning": {
            "en": "More objects than boxes.",
            "bn": "বাক্সের চেয়ে বেশি বস্তু।"
          },
          "example": {
            "en": "8 in 7.",
            "bn": "7-এ 8।"
          }
        }
      ],
      "lesson": [
        {
          "title": {
            "en": "Translate",
            "bn": "অনুবাদ"
          },
          "body": {
            "en": "Equal or opposite residues.",
            "bn": "সমান বা বিপরীত ভাগশেষ।"
          },
          "example": {
            "en": "—",
            "bn": "—"
          }
        },
        {
          "title": {
            "en": "Largest safe",
            "bn": "বৃহত্তম নিরাপদ"
          },
          "body": {
            "en": "One from each of 7 groups.",
            "bn": "7 দলের প্রতিটি থেকে একটি।"
          },
          "example": {
            "en": "7.",
            "bn": "7।"
          }
        },
        {
          "title": {
            "en": "Add one",
            "bn": "এক যোগ"
          },
          "body": {
            "en": "8 forces a pair.",
            "bn": "8 জোড়া বাধ্য।"
          },
          "example": {
            "en": "8.",
            "bn": "8।"
          }
        }
      ],
      "traps": [
        {
          "en": "Checking only differences.",
          "bn": "কেবল বিয়োগ দেখা।"
        }
      ],
      "checks": [
        {
          "q": {
            "en": "How many residues mod 12?",
            "bn": "12 মডুলো কত ভাগশেষ?"
          },
          "options": [
            {
              "en": "12",
              "bn": "12"
            },
            {
              "en": "6",
              "bn": "6"
            },
            {
              "en": "24",
              "bn": "24"
            }
          ],
          "answer": 0,
          "explain": {
            "en": "0–11.",
            "bn": "0–11।"
          }
        }
      ],
      "formal": {
        "en": "Largest safe is 7, so 8 suffice.",
        "bn": "বৃহত্তম নিরাপদ 7, তাই 8 যথেষ্ট।"
      }
    },
    "hints": [
      {
        "en": "Restate with residues.",
        "bn": "ভাগশেষে লেখো।"
      },
      {
        "en": "Which pairs sum to 0?",
        "bn": "কোন জোড়ার যোগ 0?"
      },
      {
        "en": "Largest safe set?",
        "bn": "বৃহত্তম নিরাপদ সেট?"
      },
      {
        "en": "Add one.",
        "bn": "এক যোগ।"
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
            "en": "12.",
            "bn": "12।"
          }
        },
        {
          "title": {
            "en": "Safe",
            "bn": "নিরাপদ"
          },
          "body": {
            "en": "7.",
            "bn": "7।"
          }
        },
        {
          "title": {
            "en": "Answer",
            "bn": "উত্তর"
          },
          "body": {
            "en": "8.",
            "bn": "8।"
          }
        }
      ],
      "finalAnswer": {
        "en": "Modulo 12, a safe set takes at most one from each pair summing to 0: $\\{0\\},\\{6\\},\\{1,11\\},\\{2,10\\},\\{3,9\\},\\{4,8\\},\\{5,7\\}$ — at most 7. So 8 force a pair.",
        "bn": "12 মডুলো নিরাপদ সেটে 0 যোগ হয় এমন প্রতিটি জোড়া থেকে একটি: $\\{0\\},\\{6\\},\\{1,11\\},\\{2,10\\},\\{3,9\\},\\{4,8\\},\\{5,7\\}$ — সর্বোচ্চ 7। তাই 8 বাধ্য করে।"
      }
    },
    "pitfalls": [
      {
        "en": "Ignoring sums.",
        "bn": "যোগ উপেক্ষা।"
      }
    ],
    "verified": true
  }
];
