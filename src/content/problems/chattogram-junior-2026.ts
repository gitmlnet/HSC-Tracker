import type { Problem } from "../types";

export const chattogramJunior2026: Problem[] = [
  {
    "id": "chattogram-jr-1",
    "year": 2026,
    "roundId": "chattogram",
    "problemNo": 1,
    "category": "Junior",
    "difficulty": 1,
    "minutes": 5,
    "topics": [
      "algebra"
    ],
    "statement": {
      "en": "Three passengers travelled 6, 8 and 13 km by CNG. Each paid the regular fare plus tax at a fixed percentage of the fare. The driver collected 135 Taka in total. If the regular fare is 4 Taka per km, how much did the second passenger pay?",
      "bn": "তিন যাত্রী সিএনজিতে যথাক্রমে 6, 8 ও 13 কিমি গেলেন। প্রত্যেকে ভাড়ার সঙ্গে ভাড়ার নির্দিষ্ট শতাংশ হারে ট্যাক্স দিলেন। চালক মোট 135 টাকা পেলেন। নিয়মিত ভাড়া প্রতি কিমি 4 টাকা হলে দ্বিতীয় যাত্রী কত টাকা দিলেন?"
    },
    "answer": {
      "value": "40",
      "note": {
        "en": "Total fare $=4(6+8+13)=108$; tax $=135-108=27$, which is $25%$ of 108. The second passenger pays $32+25%=40$.",
        "bn": "মোট ভাড়া $=4(6+8+13)=108$; ট্যাক্স $=135-108=27$, যা 108-এর $25%$। দ্বিতীয় যাত্রী দেন $32+25%=40$।"
      }
    },
    "concept": {
      "title": {
        "en": "A fixed tax rate applies to every fare",
        "bn": "প্রতিটি ভাড়ায় একই ট্যাক্স হার প্রযোজ্য"
      },
      "intro": {
        "en": "Add the fares first, then find the one tax rate that turns the fare total into the collected total.",
        "bn": "আগে ভাড়াগুলো যোগ করো, তারপর যে একক ট্যাক্স হার ভাড়ার মোটকে আদায়কৃত মোটে পরিণত করে তা বের করো।"
      },
      "points": [
        {
          "en": "Fares: $4\\cdot6=24$, $4\\cdot8=32$, $4\\cdot13=52$; total 108.",
          "bn": "ভাড়া: $4\\cdot6=24$, $4\\cdot8=32$, $4\\cdot13=52$; মোট 108।"
        },
        {
          "en": "Tax $=135-108=27$, so the rate is $27/108=25%$.",
          "bn": "ট্যাক্স $=135-108=27$, তাই হার $27/108=25%$।"
        },
        {
          "en": "Second passenger: $32\\cdot1.25=40$.",
          "bn": "দ্বিতীয় যাত্রী: $32\\cdot1.25=40$।"
        }
      ],
      "example": {
        "en": "First passenger: $24\\cdot1.25=30$.",
        "bn": "প্রথম যাত্রী: $24\\cdot1.25=30$।"
      },
      "depth": 1,
      "prereq": [
        {
          "en": "Percentages",
          "bn": "শতকরা"
        }
      ],
      "terms": [
        {
          "term": {
            "en": "Percentage",
            "bn": "শতকরা"
          },
          "meaning": {
            "en": "A part per hundred; $25%$ of $x$ is $0.25x$.",
            "bn": "প্রতি শতভাগে অংশ; $x$-এর $25%$ হলো $0.25x$।"
          },
          "example": {
            "en": "$25%$ of 200 is 50.",
            "bn": "200-এর $25%$ হলো 50।"
          }
        },
        {
          "term": {
            "en": "Fare",
            "bn": "ভাড়া"
          },
          "meaning": {
            "en": "The base charge before tax.",
            "bn": "ট্যাক্সের আগের মূল চার্জ।"
          },
          "example": {
            "en": "$4$ Taka per km.",
            "bn": "প্রতি কিমি $4$ টাকা।"
          }
        }
      ],
      "lesson": [
        {
          "title": {
            "en": "Add the fares",
            "bn": "ভাড়াগুলো যোগ করো"
          },
          "body": {
            "en": "The three fares are $4\\cdot6,4\\cdot8,4\\cdot13$, totalling 108.",
            "bn": "তিন ভাড়া $4\\cdot6,4\\cdot8,4\\cdot13$, মোট 108।"
          },
          "example": {
            "en": "$24+32+52=108$.",
            "bn": "$24+32+52=108$।"
          }
        },
        {
          "title": {
            "en": "Find the tax rate",
            "bn": "ট্যাক্স হার বের করো"
          },
          "body": {
            "en": "The extra money is $135-108=27$, and $27/108=0.25=25%$.",
            "bn": "অতিরিক্ত টাকা $135-108=27$, এবং $27/108=0.25=25%$।"
          },
          "example": {
            "en": "$27/108=25%$.",
            "bn": "$27/108=25%$।"
          }
        },
        {
          "title": {
            "en": "Apply it to the second fare",
            "bn": "দ্বিতীয় ভাড়ায় প্রয়োগ করো"
          },
          "body": {
            "en": "Second fare $=32$; with tax, $32\\cdot1.25=40$.",
            "bn": "দ্বিতীয় ভাড়া $=32$; ট্যাক্সসহ $32\\cdot1.25=40$।"
          },
          "example": {
            "en": "40 Taka.",
            "bn": "40 টাকা।"
          }
        }
      ],
      "traps": [
        {
          "en": "Applying the tax only to the total instead of each fare.",
          "bn": "ট্যাক্স প্রতিটি ভাড়ার বদলে কেবল মোটে প্রয়োগ।"
        },
        {
          "en": "Using 135 as the fare total.",
          "bn": "135-কে ভাড়ার মোট ধরা।"
        }
      ],
      "checks": [
        {
          "q": {
            "en": "What is the total tax collected?",
            "bn": "মোট কত ট্যাক্স আদায় হয়?"
          },
          "options": [
            {
              "en": "27",
              "bn": "27"
            },
            {
              "en": "35",
              "bn": "35"
            },
            {
              "en": "108",
              "bn": "108"
            }
          ],
          "answer": 0,
          "explain": {
            "en": "$135-108=27$.",
            "bn": "$135-108=27$।"
          }
        }
      ],
      "formal": {
        "en": "Tax rate $=\\frac{135-108}{108}=25%$; second passenger pays $32\\cdot1.25=40$.",
        "bn": "ট্যাক্স হার $=\\frac{135-108}{108}=25%$; দ্বিতীয় যাত্রী দেন $32\\cdot1.25=40$।"
      }
    },
    "hints": [
      {
        "en": "What is the total distance and total fare before tax?",
        "bn": "মোট দূরত্ব ও ট্যাক্সের আগের মোট ভাড়া কত?"
      },
      {
        "en": "How much tax was collected in total?",
        "bn": "মোট কত ট্যাক্স আদায় হলো?"
      },
      {
        "en": "What percentage of the fare is that?",
        "bn": "সেটি ভাড়ার কত শতাংশ?"
      },
      {
        "en": "Apply that percentage to the 8 km fare.",
        "bn": "8 কিমি ভাড়ায় সেই শতাংশ প্রয়োগ করো।"
      }
    ],
    "solution": {
      "steps": [
        {
          "title": {
            "en": "Total fare",
            "bn": "মোট ভাড়া"
          },
          "body": {
            "en": "$4\\cdot27=108$.",
            "bn": "$4\\cdot27=108$।"
          }
        },
        {
          "title": {
            "en": "Tax rate",
            "bn": "ট্যাক্স হার"
          },
          "body": {
            "en": "$27/108=25%$.",
            "bn": "$27/108=25%$।"
          }
        },
        {
          "title": {
            "en": "Second fare",
            "bn": "দ্বিতীয় ভাড়া"
          },
          "body": {
            "en": "$32\\cdot1.25=40$.",
            "bn": "$32\\cdot1.25=40$।"
          }
        }
      ],
      "finalAnswer": {
        "en": "Total fare $=4(6+8+13)=108$; tax $=135-108=27$, which is $25%$ of 108. The second passenger pays $32+25%=40$.",
        "bn": "মোট ভাড়া $=4(6+8+13)=108$; ট্যাক্স $=135-108=27$, যা 108-এর $25%$। দ্বিতীয় যাত্রী দেন $32+25%=40$।"
      }
    },
    "pitfalls": [
      {
        "en": "Charging tax on the total rather than per passenger.",
        "bn": "মোটে ট্যাক্স ধরে প্রত্যেকের ভাড়া হিসাব।"
      }
    ],
    "verified": true
  },
  {
    "id": "chattogram-jr-2",
    "year": 2026,
    "roundId": "chattogram",
    "problemNo": 2,
    "category": "Junior",
    "difficulty": 2,
    "minutes": 6,
    "topics": [
      "number-theory",
      "sequences"
    ],
    "statement": {
      "en": "A sequence starts at $a_1=20$. If the current term is a perfect square, the next term is its square root; otherwise the next term is the current term plus $5$. The sequence eventually loops. What is the sum of the distinct numbers in the loop?",
      "bn": "একটি অনুক্রম $a_1=20$ দিয়ে শুরু। বর্তমান পদটি পূর্ণবর্গ হলে পরের পদ তার বর্গমূল; নাহলে পরের পদ বর্তমান পদ + $5$। অনুক্রমটি একসময় লুপে পড়ে। লুপের ভিন্ন সংখ্যাগুলোর যোগফল কত?"
    },
    "answer": {
      "value": "75",
      "note": {
        "en": "$20\\to25\\to5\\to10\\to15\\to20$: the loop is $\\{5,10,15,20,25\\}$, whose sum is 75.",
        "bn": "$20\\to25\\to5\\to10\\to15\\to20$: লুপ $\\{5,10,15,20,25\\}$, যোগফল 75।"
      }
    },
    "concept": {
      "title": {
        "en": "Iteration falls into a loop",
        "bn": "পুনরাবৃত্তি লুপে পড়ে"
      },
      "intro": {
        "en": "Apply the rule and record every term; the first repeat closes the loop.",
        "bn": "নিয়ম প্রয়োগ করে প্রতিটি পদ লিখে রাখো; প্রথম পুনরাবৃত্তিই লুপ বন্ধ করে।"
      },
      "points": [
        {
          "en": "$20$ is not a square, so next is $25$.",
          "bn": "$20$ পূর্ণবর্গ নয়, তাই পরেরটি $25$।"
        },
        {
          "en": "$25$ is a square, so next is $5$.",
          "bn": "$25$ পূর্ণবর্গ, তাই পরেরটি $5$।"
        },
        {
          "en": "Continue: $5\\to10\\to15\\to20$, returning to the start.",
          "bn": "চালিয়ে যাও: $5\\to10\\to15\\to20$, শুরুতে ফিরে।"
        }
      ],
      "example": {
        "en": "$10$ is not a square, so $10\\to15$.",
        "bn": "$10$ পূর্ণবর্গ নয়, তাই $10\\to15$।"
      },
      "depth": 1,
      "prereq": [
        {
          "en": "Perfect squares",
          "bn": "পূর্ণবর্গ"
        }
      ],
      "terms": [
        {
          "term": {
            "en": "Perfect square",
            "bn": "পূর্ণবর্গ"
          },
          "meaning": {
            "en": "An integer $m^2$.",
            "bn": "পূর্ণসংখ্যা $m^2$।"
          },
          "example": {
            "en": "$25=5^2$.",
            "bn": "$25=5^2$।"
          }
        },
        {
          "term": {
            "en": "Cycle",
            "bn": "চক্র"
          },
          "meaning": {
            "en": "A repeated block of terms.",
            "bn": "পদের পুনরাবৃত্ত খণ্ড।"
          },
          "example": {
            "en": "1,2,1,2,… has cycle {1,2}.",
            "bn": "1,2,1,2,… চক্র {1,2}।"
          }
        }
      ],
      "lesson": [
        {
          "title": {
            "en": "Apply the rule step by step",
            "bn": "নিয়ম ধাপে ধাপে প্রয়োগ করো"
          },
          "body": {
            "en": "Write each term until something repeats.",
            "bn": "কিছু পুনরাবৃত্ত না হওয়া পর্যন্ত প্রতিটি পদ লেখো।"
          },
          "example": {
            "en": "$20,25,5,10,15,20$.",
            "bn": "$20,25,5,10,15,20$।"
          }
        },
        {
          "title": {
            "en": "Identify the loop",
            "bn": "লুপ চিহ্নিত করো"
          },
          "body": {
            "en": "The repeat starts at 20, so the loop is 20,25,5,10,15.",
            "bn": "পুনরাবৃত্তি 20 থেকে শুরু, তাই লুপ 20,25,5,10,15।"
          },
          "example": {
            "en": "Loop length 5.",
            "bn": "লুপের দৈর্ঘ্য 5।"
          }
        },
        {
          "title": {
            "en": "Sum the distinct values",
            "bn": "ভিন্ন মানগুলো যোগ করো"
          },
          "body": {
            "en": "$20+25+5+10+15=75$.",
            "bn": "$20+25+5+10+15=75$।"
          },
          "example": {
            "en": "75.",
            "bn": "75।"
          }
        }
      ],
      "traps": [
        {
          "en": "Summing the repeated entry twice.",
          "bn": "পুনরাবৃত্ত পদটি দুইবার যোগ করা।"
        },
        {
          "en": "Treating 20 as a perfect square.",
          "bn": "20-কে পূর্ণবর্গ ধরা।"
        }
      ],
      "checks": [
        {
          "q": {
            "en": "What follows 25?",
            "bn": "25-এর পরে কী আসে?"
          },
          "options": [
            {
              "en": "5",
              "bn": "5"
            },
            {
              "en": "30",
              "bn": "30"
            },
            {
              "en": "625",
              "bn": "625"
            }
          ],
          "answer": 0,
          "explain": {
            "en": "25 is a square, so take its root 5.",
            "bn": "25 পূর্ণবর্গ, তাই বর্গমূল 5।"
          }
        }
      ],
      "formal": {
        "en": "The loop is $\\{5,10,15,20,25\\}$ with sum 75.",
        "bn": "লুপ $\\{5,10,15,20,25\\}$, যোগফল 75।"
      }
    },
    "hints": [
      {
        "en": "Is 20 a perfect square?",
        "bn": "20 কি পূর্ণবর্গ?"
      },
      {
        "en": "What happens at 25?",
        "bn": "25-এ কী হয়?"
      },
      {
        "en": "Keep going until a number repeats.",
        "bn": "সংখ্যা পুনরাবৃত্ত হওয়া পর্যন্ত চালাও।"
      },
      {
        "en": "Add the distinct numbers in the loop.",
        "bn": "লুপের ভিন্ন সংখ্যাগুলো যোগ করো।"
      }
    ],
    "solution": {
      "steps": [
        {
          "title": {
            "en": "Apply",
            "bn": "প্রয়োগ"
          },
          "body": {
            "en": "$20\\to25\\to5\\to10\\to15\\to20$.",
            "bn": "$20\\to25\\to5\\to10\\to15\\to20$।"
          }
        },
        {
          "title": {
            "en": "Loop",
            "bn": "লুপ"
          },
          "body": {
            "en": "$\\{5,10,15,20,25\\}$.",
            "bn": "$\\{5,10,15,20,25\\}$।"
          }
        },
        {
          "title": {
            "en": "Sum",
            "bn": "যোগ"
          },
          "body": {
            "en": "75.",
            "bn": "75।"
          }
        }
      ],
      "finalAnswer": {
        "en": "$20\\to25\\to5\\to10\\to15\\to20$: the loop is $\\{5,10,15,20,25\\}$, whose sum is 75.",
        "bn": "$20\\to25\\to5\\to10\\to15\\to20$: লুপ $\\{5,10,15,20,25\\}$, যোগফল 75।"
      }
    },
    "pitfalls": [
      {
        "en": "Forgetting that 20 is not a square.",
        "bn": "20 পূর্ণবর্গ নয় ভুলে যাওয়া।"
      }
    ],
    "verified": true
  },
  {
    "id": "chattogram-jr-3",
    "year": 2026,
    "roundId": "chattogram",
    "problemNo": 3,
    "category": "Junior",
    "difficulty": 1,
    "minutes": 4,
    "topics": [
      "geometry"
    ],
    "statement": {
      "en": "In $\\triangle ABC$, $AB=AC$ and $\\angle A=40^\\circ$. Let $I$ be the incenter. Find $\\angle BIC$.",
      "bn": "$\\triangle ABC$-এ $AB=AC$ এবং $\\angle A=40^\\circ$। $I$ অন্তঃকেন্দ্র। $\\angle BIC$ নির্ণয় করো।"
    },
    "answer": {
      "value": "110",
      "note": {
        "en": "Base angles are $70^\\circ$; the bisectors give $35^\\circ$ at $B$ and $C$, so $\\angle BIC=180^\\circ-35^\\circ-35^\\circ=110^\\circ$.",
        "bn": "ভূমি কোণ $70^\\circ$; সমদ্বিখণ্ডক $B$ ও $C$-তে $35^\\circ$ দেয়, তাই $\\angle BIC=180^\\circ-35^\\circ-35^\\circ=110^\\circ$।"
      }
    },
    "concept": {
      "title": {
        "en": "The incenter angle is $90^\\circ+\\frac{A}{2}$",
        "bn": "অন্তঃকেন্দ্র কোণ $90^\\circ+\\frac{A}{2}$"
      },
      "intro": {
        "en": "The incenter sits where the angle bisectors meet. In triangle $BIC$ two angles are half of $B$ and $C$, so the third follows.",
        "bn": "অন্তঃকেন্দ্র কোণ সমদ্বিখণ্ডকদের ছেদে। $\\triangle BIC$-এ দুই কোণ $B$ ও $C$-এর অর্ধেক, তাই তৃতীয়টি পাওয়া যায়।"
      },
      "points": [
        {
          "en": "$AB=AC$ gives base angles $\\frac{180^\\circ-40^\\circ}{2}=70^\\circ$.",
          "bn": "$AB=AC$ দেয় ভূমি কোণ $\\frac{180^\\circ-40^\\circ}{2}=70^\\circ$।"
        },
        {
          "en": "The incenter bisects them: $35^\\circ$ each.",
          "bn": "অন্তঃকেন্দ্র তাদের সমদ্বিখণ্ডিত করে: প্রতিটি $35^\\circ$।"
        },
        {
          "en": "In $\\triangle BIC$: $180^\\circ-35^\\circ-35^\\circ=110^\\circ$.",
          "bn": "$\\triangle BIC$-এ: $180^\\circ-35^\\circ-35^\\circ=110^\\circ$।"
        }
      ],
      "example": {
        "en": "If $A=60^\\circ$, then $\\angle BIC=90^\\circ+30^\\circ=120^\\circ$.",
        "bn": "$A=60^\\circ$ হলে $\\angle BIC=90^\\circ+30^\\circ=120^\\circ$।"
      },
      "depth": 1,
      "prereq": [
        {
          "en": "Isosceles triangles",
          "bn": "সমদ্বিবাহু ত্রিভুজ"
        }
      ],
      "terms": [
        {
          "term": {
            "en": "Incenter",
            "bn": "অন্তঃকেন্দ্র"
          },
          "meaning": {
            "en": "Where the internal angle bisectors meet.",
            "bn": "অভ্যন্তরীণ কোণ সমদ্বিখণ্ডকদের ছেদবিন্দু।"
          },
          "example": {
            "en": "$I$ is equidistant from all sides.",
            "bn": "$I$ সব বাহু থেকে সমদূরত্বে।"
          }
        },
        {
          "term": {
            "en": "Angle bisector",
            "bn": "কোণ সমদ্বিখণ্ডক"
          },
          "meaning": {
            "en": "A ray splitting an angle into two equal parts.",
            "bn": "কোণকে দুই সমান অংশে ভাগ করা রশ্মি।"
          },
          "example": {
            "en": "Bisecting $70^\\circ$ gives $35^\\circ$.",
            "bn": "$70^\\circ$ সমদ্বিখণ্ডিত হলে $35^\\circ$।"
          }
        }
      ],
      "lesson": [
        {
          "title": {
            "en": "Find the base angles",
            "bn": "ভূমি কোণ বের করো"
          },
          "body": {
            "en": "$AB=AC$ means $\\angle B=\\angle C=(180^\\circ-40^\\circ)/2=70^\\circ$.",
            "bn": "$AB=AC$ মানে $\\angle B=\\angle C=(180^\\circ-40^\\circ)/2=70^\\circ$।"
          },
          "example": {
            "en": "$70^\\circ$ each.",
            "bn": "প্রতিটি $70^\\circ$।"
          }
        },
        {
          "title": {
            "en": "Halve them",
            "bn": "তাদের অর্ধেক করো"
          },
          "body": {
            "en": "The bisectors make $\\angle IBC=\\angle ICB=35^\\circ$.",
            "bn": "সমদ্বিখণ্ডক $\\angle IBC=\\angle ICB=35^\\circ$ করে।"
          },
          "example": {
            "en": "$35^\\circ$ each.",
            "bn": "প্রতিটি $35^\\circ$।"
          }
        },
        {
          "title": {
            "en": "Use the angle sum in $BIC$",
            "bn": "$BIC$-তে কোণসমষ্টি ব্যবহার করো"
          },
          "body": {
            "en": "$\\angle BIC=180^\\circ-35^\\circ-35^\\circ=110^\\circ$.",
            "bn": "$\\angle BIC=180^\\circ-35^\\circ-35^\\circ=110^\\circ$।"
          },
          "example": {
            "en": "$110^\\circ$.",
            "bn": "$110^\\circ$।"
          }
        }
      ],
      "traps": [
        {
          "en": "Using $90^\\circ+40^\\circ$ instead of $90^\\circ+20^\\circ$.",
          "bn": "$90^\\circ+20^\\circ$-এর বদলে $90^\\circ+40^\\circ$ ব্যবহার।"
        },
        {
          "en": "Halving the apex instead of the base angles.",
          "bn": "ভূমি কোণের বদলে শীর্ষ কোণ অর্ধেক করা।"
        }
      ],
      "checks": [
        {
          "q": {
            "en": "What is each base angle?",
            "bn": "প্রতিটি ভূমি কোণ কত?"
          },
          "options": [
            {
              "en": "$70^\\circ$",
              "bn": "$70^\\circ$"
            },
            {
              "en": "$40^\\circ$",
              "bn": "$40^\\circ$"
            },
            {
              "en": "$100^\\circ$",
              "bn": "$100^\\circ$"
            }
          ],
          "answer": 0,
          "explain": {
            "en": "$(180-40)/2=70$.",
            "bn": "$(180-40)/2=70$।"
          }
        }
      ],
      "formal": {
        "en": "$\\angle BIC=180^\\circ-\\frac{B}{2}-\\frac{C}{2}=90^\\circ+\\frac{A}{2}=110^\\circ$.",
        "bn": "$\\angle BIC=180^\\circ-\\frac{B}{2}-\\frac{C}{2}=90^\\circ+\\frac{A}{2}=110^\\circ$।"
      }
    },
    "hints": [
      {
        "en": "What are the base angles of the isosceles triangle?",
        "bn": "সমদ্বিবাহু ত্রিভুজের ভূমি কোণ কত?"
      },
      {
        "en": "What does the incenter do to those angles?",
        "bn": "অন্তঃকেন্দ্র সেই কোণগুলোর কী করে?"
      },
      {
        "en": "Look at triangle BIC: which two angles do you know?",
        "bn": "$\\triangle BIC$-এ কোন দুই কোণ জানো?"
      },
      {
        "en": "Subtract them from 180°.",
        "bn": "180° থেকে বিয়োগ করো।"
      }
    ],
    "solution": {
      "steps": [
        {
          "title": {
            "en": "Base angles",
            "bn": "ভূমি কোণ"
          },
          "body": {
            "en": "$70^\\circ$.",
            "bn": "$70^\\circ$।"
          }
        },
        {
          "title": {
            "en": "Bisect",
            "bn": "সমদ্বিখণ্ডন"
          },
          "body": {
            "en": "$35^\\circ$ each.",
            "bn": "প্রতিটি $35^\\circ$।"
          }
        },
        {
          "title": {
            "en": "Angle sum",
            "bn": "কোণসমষ্টি"
          },
          "body": {
            "en": "$110^\\circ$.",
            "bn": "$110^\\circ$।"
          }
        }
      ],
      "finalAnswer": {
        "en": "Base angles are $70^\\circ$; the bisectors give $35^\\circ$ at $B$ and $C$, so $\\angle BIC=180^\\circ-35^\\circ-35^\\circ=110^\\circ$.",
        "bn": "ভূমি কোণ $70^\\circ$; সমদ্বিখণ্ডক $B$ ও $C$-তে $35^\\circ$ দেয়, তাই $\\angle BIC=180^\\circ-35^\\circ-35^\\circ=110^\\circ$।"
      }
    },
    "pitfalls": [
      {
        "en": "Halving the apex angle instead of B and C.",
        "bn": "B ও C-এর বদলে শীর্ষ কোণ অর্ধেক করা।"
      }
    ],
    "verified": true
  },
  {
    "id": "chattogram-jr-4",
    "year": 2026,
    "roundId": "chattogram",
    "problemNo": 4,
    "category": "Junior",
    "difficulty": 3,
    "minutes": 9,
    "topics": [
      "sequences",
      "algebra"
    ],
    "statement": {
      "en": "What is the 105th term of the sequence $-80,-36,-12,-2,0,0,4,\\ldots$?",
      "bn": "$-80,-36,-12,-2,0,0,4,\\ldots$ অনুক্রমের 105তম পদ কত?"
    },
    "answer": {
      "value": "990000",
      "note": {
        "en": "Third differences are constant (6), so the sequence is cubic. It is $a_n=(n-5)^2(n-6)$; $a_{105}=100^2\\cdot99=990000$.",
        "bn": "তৃতীয় অন্তর ধ্রুবক (6), তাই অনুক্রম ঘন। এটি $a_n=(n-5)^2(n-6)$; $a_{105}=100^2\\cdot99=990000$।"
      }
    },
    "concept": {
      "title": {
        "en": "Find the polynomial behind the sequence",
        "bn": "অনুক্রমের পেছনের বহুপদ খুঁজে বের করো"
      },
      "intro": {
        "en": "If the third differences are constant, the terms come from a cubic. Fit it, then evaluate far out.",
        "bn": "তৃতীয় অন্তর ধ্রুবক হলে পদগুলো ঘন বহুপদ থেকে আসে। সেটি মিলিয়ে দূরের পদ বের করো।"
      },
      "points": [
        {
          "en": "Differences: $44,24,10,2,0,4$; second: $-20,-14,-8,-2,4$; third: $6,6,6,6$.",
          "bn": "অন্তর: $44,24,10,2,0,4$; দ্বিতীয়: $-20,-14,-8,-2,4$; তৃতীয়: $6,6,6,6$।"
        },
        {
          "en": "Constant third difference 6 means leading term $n^3$.",
          "bn": "ধ্রুব তৃতীয় অন্তর 6 মানে প্রধান পদ $n^3$।"
        },
        {
          "en": "The terms fit $a_n=(n-5)^2(n-6)$.",
          "bn": "পদগুলো $a_n=(n-5)^2(n-6)$ মেনে চলে।"
        }
      ],
      "example": {
        "en": "$n=7$: $(2)^2(1)=4$.",
        "bn": "$n=7$: $(2)^2(1)=4$।"
      },
      "depth": 3,
      "prereq": [
        {
          "en": "Difference tables",
          "bn": "অন্তর সারণি"
        }
      ],
      "terms": [
        {
          "term": {
            "en": "Finite differences",
            "bn": "সসীম অন্তর"
          },
          "meaning": {
            "en": "Repeated differences of consecutive terms.",
            "bn": "পরপর পদের পুনরাবৃত্ত অন্তর।"
          },
          "example": {
            "en": "First difference of 1,4,9 is 3,5.",
            "bn": "1,4,9-এর প্রথম অন্তর 3,5।"
          }
        },
        {
          "term": {
            "en": "Cubic",
            "bn": "ঘন বহুপদ"
          },
          "meaning": {
            "en": "A polynomial with leading term $n^3$.",
            "bn": "প্রধান পদ $n^3$ যুক্ত বহুপদ।"
          },
          "example": {
            "en": "$n^3-3n+1$.",
            "bn": "$n^3-3n+1$।"
          }
        }
      ],
      "lesson": [
        {
          "title": {
            "en": "Build the difference table",
            "bn": "অন্তর সারণি বানাও"
          },
          "body": {
            "en": "First differences are $44,24,10,2,0,4$; second are $-20,-14,-8,-2,4$; third are all 6.",
            "bn": "প্রথম অন্তর $44,24,10,2,0,4$; দ্বিতীয় $-20,-14,-8,-2,4$; তৃতীয় সব 6।"
          },
          "example": {
            "en": "Third row constant.",
            "bn": "তৃতীয় সারি ধ্রুবক।"
          }
        },
        {
          "title": {
            "en": "Recognise a cubic",
            "bn": "ঘন বহুপদ চেনো"
          },
          "body": {
            "en": "Constant third difference 6 gives leading coefficient 1, so $a_n=n^3+bn^2+cn+d$. Fitting the first terms gives $b=-16,c=85,d=-150$.",
            "bn": "ধ্রুব তৃতীয় অন্তর 6 প্রধান সহগ 1 দেয়, তাই $a_n=n^3+bn^2+cn+d$। প্রথম পদ মিলিয়ে $b=-16,c=85,d=-150$।"
          },
          "example": {
            "en": "$a_n=n^3-16n^2+85n-150$.",
            "bn": "$a_n=n^3-16n^2+85n-150$।"
          }
        },
        {
          "title": {
            "en": "Factor and evaluate",
            "bn": "উৎপাদকে ভেঙে মান বের করো"
          },
          "body": {
            "en": "This factors as $(n-5)^2(n-6)$, so $a_{105}=100^2\\cdot99=990000$.",
            "bn": "এটি $(n-5)^2(n-6)$ হয়, তাই $a_{105}=100^2\\cdot99=990000$।"
          },
          "example": {
            "en": "990000.",
            "bn": "990000।"
          }
        }
      ],
      "traps": [
        {
          "en": "Assuming an arithmetic or quadratic pattern.",
          "bn": "সমান্তর বা দ্বিঘাত ধরে নেওয়া।"
        },
        {
          "en": "Evaluating $(105-5)^2(105-6)$ incorrectly.",
          "bn": "$(105-5)^2(105-6)$ ভুল হিসাব।"
        }
      ],
      "checks": [
        {
          "q": {
            "en": "What is the constant third difference?",
            "bn": "ধ্রুব তৃতীয় অন্তর কত?"
          },
          "options": [
            {
              "en": "6",
              "bn": "6"
            },
            {
              "en": "2",
              "bn": "2"
            },
            {
              "en": "0",
              "bn": "0"
            }
          ],
          "answer": 0,
          "explain": {
            "en": "$-20\\to-14\\to-8\\to-2\\to4$ adds 6 each time.",
            "bn": "$-20\\to-14\\to-8\\to-2\\to4$ প্রতিবার 6 বাড়ে।"
          }
        }
      ],
      "formal": {
        "en": "$a_n=(n-5)^2(n-6)$, so $a_{105}=990000$.",
        "bn": "$a_n=(n-5)^2(n-6)$, তাই $a_{105}=990000$।"
      }
    },
    "hints": [
      {
        "en": "Compute the first differences.",
        "bn": "প্রথম অন্তর বের করো।"
      },
      {
        "en": "Compute the second and third differences. What is constant?",
        "bn": "দ্বিতীয় ও তৃতীয় অন্তর বের করো। কোনটি ধ্রুবক?"
      },
      {
        "en": "A constant third difference means which degree?",
        "bn": "ধ্রুব তৃতীয় অন্তর কোন ঘাত বোঝায়?"
      },
      {
        "en": "Factor the cubic or evaluate it at 105.",
        "bn": "ঘন বহুপদ উৎপাদকে ভাঙো বা 105-এ মান বের করো।"
      }
    ],
    "solution": {
      "steps": [
        {
          "title": {
            "en": "Differences",
            "bn": "অন্তর"
          },
          "body": {
            "en": "Third differences are 6.",
            "bn": "তৃতীয় অন্তর 6।"
          }
        },
        {
          "title": {
            "en": "Cubic",
            "bn": "ঘন"
          },
          "body": {
            "en": "$a_n=n^3-16n^2+85n-150$.",
            "bn": "$a_n=n^3-16n^2+85n-150$।"
          }
        },
        {
          "title": {
            "en": "Evaluate",
            "bn": "মান"
          },
          "body": {
            "en": "$(105-5)^2(105-6)=990000$.",
            "bn": "$(105-5)^2(105-6)=990000$।"
          }
        }
      ],
      "finalAnswer": {
        "en": "Third differences are constant (6), so the sequence is cubic. It is $a_n=(n-5)^2(n-6)$; $a_{105}=100^2\\cdot99=990000$.",
        "bn": "তৃতীয় অন্তর ধ্রুবক (6), তাই অনুক্রম ঘন। এটি $a_n=(n-5)^2(n-6)$; $a_{105}=100^2\\cdot99=990000$।"
      }
    },
    "pitfalls": [
      {
        "en": "Stopping at a quadratic fit.",
        "bn": "দ্বিঘাত মিলিয়ে থেমে যাওয়া।"
      }
    ],
    "verified": true
  },
  {
    "id": "chattogram-jr-5",
    "year": 2026,
    "roundId": "chattogram",
    "problemNo": 5,
    "category": "Junior",
    "difficulty": 2,
    "minutes": 6,
    "topics": [
      "number-theory"
    ],
    "statement": {
      "en": "How many integers $n$ with $1\\le n\\le100$ make $n(n+3)+2$ divisible by $6$?",
      "bn": "$1\\le n\\le100$ এর মধ্যে কতটি পূর্ণসংখ্যা $n$-এর জন্য $n(n+3)+2$, $6$ দ্বারা বিভাজ্য?"
    },
    "answer": {
      "value": "67",
      "note": {
        "en": "$n(n+3)+2=(n+1)(n+2)$ is always even; it is divisible by 3 unless $n$ is a multiple of 3. There are $100-33=67$ such $n$.",
        "bn": "$n(n+3)+2=(n+1)(n+2)$ সর্বদা জোড়; $n$, 3-এর গুণিতক না হলে এটি 3 দ্বারা বিভাজ্য। এমন $n$ আছে $100-33=67$টি।"
      }
    },
    "concept": {
      "title": {
        "en": "A product of consecutive integers",
        "bn": "পরপর পূর্ণসংখ্যার গুণফল"
      },
      "intro": {
        "en": "Factor first: the expression becomes a product of two neighbours, which is even for free. Then only divisibility by 3 remains.",
        "bn": "আগে উৎপাদকে ভাঙো: রাশিটি দুই প্রতিবেশীর গুণফল হয়, যা এমনিতেই জোড়। তারপর কেবল 3 দ্বারা বিভাজ্যতা বাকি।"
      },
      "points": [
        {
          "en": "$n(n+3)+2=n^2+3n+2=(n+1)(n+2)$.",
          "bn": "$n(n+3)+2=n^2+3n+2=(n+1)(n+2)$।"
        },
        {
          "en": "Two consecutive integers include an even one, so the product is even.",
          "bn": "পরপর দুই পূর্ণসংখ্যার একটি জোড়, তাই গুণফল জোড়।"
        },
        {
          "en": "It is divisible by 3 unless $n\\equiv0\\pmod3$.",
          "bn": "$n\\equiv0\\pmod3$ না হলে এটি 3 দ্বারা বিভাজ্য।"
        }
      ],
      "example": {
        "en": "$n=4$: $4\\cdot7+2=30$, divisible by 6.",
        "bn": "$n=4$: $4\\cdot7+2=30$, 6 দ্বারা বিভাজ্য।"
      },
      "depth": 2,
      "prereq": [
        {
          "en": "Divisibility by 6",
          "bn": "6 দ্বারা বিভাজ্যতা"
        }
      ],
      "terms": [
        {
          "term": {
            "en": "Divisible by 6",
            "bn": "6 দ্বারা বিভাজ্য"
          },
          "meaning": {
            "en": "Divisible by both 2 and 3.",
            "bn": "2 ও 3 উভয় দ্বারা বিভাজ্য।"
          },
          "example": {
            "en": "12, 18.",
            "bn": "12, 18।"
          }
        },
        {
          "term": {
            "en": "Congruence mod 3",
            "bn": "3 মডুলো সমতুল্যতা"
          },
          "meaning": {
            "en": "Remainder after division by 3.",
            "bn": "3 দিয়ে ভাগের পর ভাগশেষ।"
          },
          "example": {
            "en": "$7\\equiv1\\pmod3$.",
            "bn": "$7\\equiv1\\pmod3$।"
          }
        }
      ],
      "lesson": [
        {
          "title": {
            "en": "Factor the expression",
            "bn": "রাশিটি উৎপাদকে ভাঙো"
          },
          "body": {
            "en": "$n^2+3n+2=(n+1)(n+2)$.",
            "bn": "$n^2+3n+2=(n+1)(n+2)$।"
          },
          "example": {
            "en": "$n=4$: $5\\cdot6$.",
            "bn": "$n=4$: $5\\cdot6$।"
          }
        },
        {
          "title": {
            "en": "Even is automatic",
            "bn": "জোড় এমনিতেই"
          },
          "body": {
            "en": "Among two consecutive integers one is even, so 2 always divides the product.",
            "bn": "পরপর দুই পূর্ণসংখ্যার একটি জোড়, তাই 2 সর্বদা গুণফলকে ভাগ করে।"
          },
          "example": {
            "en": "$5\\cdot6$ is even.",
            "bn": "$5\\cdot6$ জোড়।"
          }
        },
        {
          "title": {
            "en": "Count the mod-3 condition",
            "bn": "মড-3 শর্ত গোনো"
          },
          "body": {
            "en": "We need 3 to divide $(n+1)(n+2)$, i.e. $n\\equiv1$ or $2\\pmod3$. Among 1..100, exclude the 33 multiples of 3: $100-33=67$.",
            "bn": "$(n+1)(n+2)$-কে 3 ভাগ করবে, অর্থাৎ $n\\equiv1$ বা $2\\pmod3$। 1..100-এ 3-এর 33টি গুণিতক বাদ দিলে $100-33=67$।"
          },
          "example": {
            "en": "67.",
            "bn": "67।"
          }
        }
      ],
      "traps": [
        {
          "en": "Checking divisibility by 2 and 3 separately but forgetting to combine.",
          "bn": "2 ও 3 আলাদা দেখে একত্র করতে ভুলে যাওয়া।"
        },
        {
          "en": "Counting multiples of 3 as good instead of bad.",
          "bn": "3-এর গুণিতককে ভালো হিসেবে নয়, বাদ হিসেবে গোনা।"
        }
      ],
      "checks": [
        {
          "q": {
            "en": "Does $n=3$ work?",
            "bn": "$n=3$ কি কাজ করে?"
          },
          "options": [
            {
              "en": "No, $20$ is not divisible by 6.",
              "bn": "না, $20$, 6 দ্বারা বিভাজ্য নয়।"
            },
            {
              "en": "Yes",
              "bn": "হ্যাঁ"
            },
            {
              "en": "Only divisible by 2",
              "bn": "কেবল 2 দ্বারা বিভাজ্য"
            }
          ],
          "answer": 0,
          "explain": {
            "en": "$3\\cdot6+2=20$, not divisible by 3.",
            "bn": "$3\\cdot6+2=20$, 3 দ্বারা বিভাজ্য নয়।"
          }
        }
      ],
      "formal": {
        "en": "$n(n+3)+2=(n+1)(n+2)$; always even, divisible by 3 iff $n\\notequiv0\\pmod3$, giving 67 values.",
        "bn": "$n(n+3)+2=(n+1)(n+2)$; সর্বদা জোড়, 3 দ্বারা বিভাজ্য যদি $n\\notequiv0\\pmod3$, ফলে 67টি মান।"
      }
    },
    "hints": [
      {
        "en": "Factor $n(n+3)+2$.",
        "bn": "$n(n+3)+2$ উৎপাদকে ভাঙো।"
      },
      {
        "en": "Why is the product always even?",
        "bn": "গুণফল সর্বদা জোড় কেন?"
      },
      {
        "en": "When is it divisible by 3?",
        "bn": "কখন এটি 3 দ্বারা বিভাজ্য?"
      },
      {
        "en": "Count n that are not multiples of 3 up to 100.",
        "bn": "100 পর্যন্ত 3-এর গুণিতক নয় এমন n গোনো।"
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
            "en": "$(n+1)(n+2)$.",
            "bn": "$(n+1)(n+2)$।"
          }
        },
        {
          "title": {
            "en": "Even",
            "bn": "জোড়"
          },
          "body": {
            "en": "Consecutive pair.",
            "bn": "পরপর জোড়া।"
          }
        },
        {
          "title": {
            "en": "Mod 3",
            "bn": "মড 3"
          },
          "body": {
            "en": "Exclude multiples of 3: 67.",
            "bn": "3-এর গুণিতক বাদ: 67।"
          }
        }
      ],
      "finalAnswer": {
        "en": "$n(n+3)+2=(n+1)(n+2)$ is always even; it is divisible by 3 unless $n$ is a multiple of 3. There are $100-33=67$ such $n$.",
        "bn": "$n(n+3)+2=(n+1)(n+2)$ সর্বদা জোড়; $n$, 3-এর গুণিতক না হলে এটি 3 দ্বারা বিভাজ্য। এমন $n$ আছে $100-33=67$টি।"
      }
    },
    "pitfalls": [
      {
        "en": "Answering 100−33 incorrectly as 66.",
        "bn": "100−33-কে 66 বলা।"
      }
    ],
    "verified": true
  },
  {
    "id": "chattogram-jr-6",
    "year": 2026,
    "roundId": "chattogram",
    "problemNo": 6,
    "category": "Junior",
    "difficulty": 2,
    "minutes": 7,
    "topics": [
      "combinatorics"
    ],
    "statement": {
      "en": "In the final over of a cricket match, 20 runs were scored. The first two balls gave 1 run each. Each later ball scores 1, 2, 3, 4 or 6 (no dot balls). If the order of runs on the remaining balls is not considered, in how many ways can the remaining runs be scored?",
      "bn": "ক্রিকেট ম্যাচের শেষ ওভারে মোট 20 রান হয়। প্রথম দুই বলে 1 রান করে হয়। পরের প্রতিটি বলে 1, 2, 3, 4 বা 6 রান (ডট বল নেই)। বাকি বলগুলোর রানের ক্রম না ধরলে বাকি রান কতভাবে হতে পারে?"
    },
    "answer": {
      "value": "3",
      "note": {
        "en": "The last four balls need 18 runs. The multisets are $\\{6,6,4,2\\}$, $\\{6,6,3,3\\}$, $\\{6,4,4,4\\}$ — three ways.",
        "bn": "শেষ চার বলে 18 রান দরকার। মাল্টিসেট: $\\{6,6,4,2\\}$, $\\{6,6,3,3\\}$, $\\{6,4,4,4\\}$ — তিন উপায়।"
      }
    },
    "concept": {
      "title": {
        "en": "Order ignored means counting multisets",
        "bn": "ক্রম না ধরলে মাল্টিসেট গণনা"
      },
      "intro": {
        "en": "When only how many of each score matters, list combinations, not sequences.",
        "bn": "কেবল কোন রান কতবার তা গুরুত্বপূর্ণ হলে ক্রম নয়, সমাবেশ তালিকা করো।"
      },
      "points": [
        {
          "en": "Two balls used 1 each, so 4 balls remain and need $20-2=18$.",
          "bn": "দুই বলে 1 করে, তাই 4 বল বাকি এবং $20-2=18$ রান দরকার।"
        },
        {
          "en": "Each remaining ball is 1,2,3,4 or 6.",
          "bn": "প্রতিটি বাকি বলে 1,2,3,4 বা 6।"
        },
        {
          "en": "List multisets of four such values summing to 18.",
          "bn": "18 যোগ হয় এমন চারটি মানের মাল্টিসেট তালিকা করো।"
        }
      ],
      "example": {
        "en": "$6+6+4+2=18$ and $6+6+3+3=18$.",
        "bn": "$6+6+4+2=18$ এবং $6+6+3+3=18$।"
      },
      "depth": 2,
      "prereq": [
        {
          "en": "Combinations",
          "bn": "সমাবেশ"
        }
      ],
      "terms": [
        {
          "term": {
            "en": "Multiset",
            "bn": "মাল্টিসেট"
          },
          "meaning": {
            "en": "A collection where order does not matter but repeats are allowed.",
            "bn": "যেখানে ক্রম গুরুত্বহীন কিন্তু পুনরাবৃত্তি অনুমোদিত।"
          },
          "example": {
            "en": "{6,6,3,3}.",
            "bn": "{6,6,3,3}।"
          }
        },
        {
          "term": {
            "en": "Combination with repetition",
            "bn": "পুনরাবৃত্তিসহ সমাবেশ"
          },
          "meaning": {
            "en": "Choosing items where repeats are allowed and order is ignored.",
            "bn": "পুনরাবৃত্তি অনুমোদিত ও ক্রম উপেক্ষিত নির্বাচন।"
          },
          "example": {
            "en": "{4,4,4,6}.",
            "bn": "{4,4,4,6}।"
          }
        }
      ],
      "lesson": [
        {
          "title": {
            "en": "Find the remaining target",
            "bn": "বাকি লক্ষ্য বের করো"
          },
          "body": {
            "en": "20 total minus 2 already scored leaves 18 from 4 balls.",
            "bn": "মোট 20 থেকে 2 বাদে 4 বলে 18 দরকার।"
          },
          "example": {
            "en": "18 from 4 balls.",
            "bn": "4 বলে 18।"
          }
        },
        {
          "title": {
            "en": "List by number of 6s",
            "bn": "6-এর সংখ্যা ধরে তালিকা করো"
          },
          "body": {
            "en": "With one 6 the rest sum 12: $4+4+4$. With two 6s the rest sum 6: $4+2$ or $3+3$.",
            "bn": "একটি 6 হলে বাকি 12: $4+4+4$। দুটি 6 হলে বাকি 6: $4+2$ বা $3+3$।"
          },
          "example": {
            "en": "$\\{6,4,4,4\\}$, $\\{6,6,4,2\\}$, $\\{6,6,3,3\\}$.",
            "bn": "$\\{6,4,4,4\\}$, $\\{6,6,4,2\\}$, $\\{6,6,3,3\\}$।"
          }
        },
        {
          "title": {
            "en": "Count the multisets",
            "bn": "মাল্টিসেট গোনো"
          },
          "body": {
            "en": "There are exactly 3.",
            "bn": "ঠিক 3টি।"
          },
          "example": {
            "en": "3.",
            "bn": "3।"
          }
        }
      ],
      "traps": [
        {
          "en": "Counting orders (permutations) instead of multisets.",
          "bn": "মাল্টিসেটের বদলে ক্রম (বিন্যাস) গোনা।"
        },
        {
          "en": "Forgetting the two balls already scored.",
          "bn": "আগের দুই বলের রান ভুলে যাওয়া।"
        }
      ],
      "checks": [
        {
          "q": {
            "en": "How many runs are needed from the last four balls?",
            "bn": "শেষ চার বলে কত রান দরকার?"
          },
          "options": [
            {
              "en": "18",
              "bn": "18"
            },
            {
              "en": "20",
              "bn": "20"
            },
            {
              "en": "16",
              "bn": "16"
            }
          ],
          "answer": 0,
          "explain": {
            "en": "$20-1-1=18$.",
            "bn": "$20-1-1=18$।"
          }
        }
      ],
      "formal": {
        "en": "The three multisets are $\\{6,4,4,4\\}$, $\\{6,6,4,2\\}$, $\\{6,6,3,3\\}$.",
        "bn": "তিনটি মাল্টিসেট $\\{6,4,4,4\\}$, $\\{6,6,4,2\\}$, $\\{6,6,3,3\\}$।"
      }
    },
    "hints": [
      {
        "en": "How many runs are left, and how many balls?",
        "bn": "কত রান বাকি, কত বল?"
      },
      {
        "en": "What values can each remaining ball take?",
        "bn": "প্রতিটি বাকি বল কী মান নিতে পারে?"
      },
      {
        "en": "List combinations summing to 18, grouped by the number of 6s.",
        "bn": "6-এর সংখ্যা ধরে 18 যোগ হয় এমন সমাবেশ তালিকা করো।"
      },
      {
        "en": "Count the multisets.",
        "bn": "মাল্টিসেট গোনো।"
      }
    ],
    "solution": {
      "steps": [
        {
          "title": {
            "en": "Target",
            "bn": "লক্ষ্য"
          },
          "body": {
            "en": "18 from 4 balls.",
            "bn": "4 বলে 18।"
          }
        },
        {
          "title": {
            "en": "List",
            "bn": "তালিকা"
          },
          "body": {
            "en": "Three multisets.",
            "bn": "তিনটি মাল্টিসেট।"
          }
        },
        {
          "title": {
            "en": "Count",
            "bn": "গণনা"
          },
          "body": {
            "en": "3.",
            "bn": "3।"
          }
        }
      ],
      "finalAnswer": {
        "en": "The last four balls need 18 runs. The multisets are $\\{6,6,4,2\\}$, $\\{6,6,3,3\\}$, $\\{6,4,4,4\\}$ — three ways.",
        "bn": "শেষ চার বলে 18 রান দরকার। মাল্টিসেট: $\\{6,6,4,2\\}$, $\\{6,6,3,3\\}$, $\\{6,4,4,4\\}$ — তিন উপায়।"
      }
    },
    "pitfalls": [
      {
        "en": "Counting sequences such as 6,4,6,2 separately.",
        "bn": "6,4,6,2-এর মতো ক্রম আলাদা গোনা।"
      }
    ],
    "verified": true
  },
  {
    "id": "chattogram-jr-7",
    "year": 2026,
    "roundId": "chattogram",
    "problemNo": 7,
    "category": "Junior",
    "difficulty": 1,
    "minutes": 3,
    "topics": [
      "combinatorics"
    ],
    "statement": {
      "en": "Sadat wants to design a chessboard with 5 cells in a row. The first and last cells are black; each middle cell can be white or black. In how many ways can the row be coloured?",
      "bn": "সাদাত 5 ঘরের এক সারিবিশিষ্ট দাবাবোর্ড বানাতে চায়। প্রথম ও শেষ ঘর কালো; মাঝের প্রতিটি ঘর সাদা বা কালো হতে পারে। সারিটি কতভাবে রঙ করা যায়?"
    },
    "answer": {
      "value": "8",
      "note": {
        "en": "Only the 3 middle cells vary, each with 2 choices: $2^3=8$.",
        "bn": "কেবল মাঝের 3টি ঘর বদলায়, প্রতিটির 2টি নির্বাচন: $2^3=8$।"
      }
    },
    "concept": {
      "title": {
        "en": "Independent choices multiply",
        "bn": "স্বাধীন নির্বাচন গুণ হয়"
      },
      "intro": {
        "en": "Fixed cells add no choice; free cells multiply.",
        "bn": "নির্ধারিত ঘর কোনো বিকল্প যোগ করে না; স্বাধীন ঘরগুলো গুণ হয়।"
      },
      "points": [
        {
          "en": "Ends are fixed black.",
          "bn": "প্রান্ত কালো নির্ধারিত।"
        },
        {
          "en": "Three middle cells are free.",
          "bn": "মাঝের তিনটি ঘর স্বাধীন।"
        },
        {
          "en": "Each has 2 options: $2^3=8$.",
          "bn": "প্রতিটির 2টি বিকল্প: $2^3=8$।"
        }
      ],
      "example": {
        "en": "Two free cells give $2^2=4$.",
        "bn": "দুই স্বাধীন ঘরে $2^2=4$।"
      },
      "depth": 1,
      "prereq": [
        {
          "en": "Counting choices",
          "bn": "গণনার বিকল্প"
        }
      ],
      "terms": [
        {
          "term": {
            "en": "Independent choices",
            "bn": "স্বাধীন নির্বাচন"
          },
          "meaning": {
            "en": "One choice does not restrict another.",
            "bn": "একটি নির্বাচন অন্যটিকে সীমাবদ্ধ করে না।"
          },
          "example": {
            "en": "Shirt and shoes.",
            "bn": "শার্ট ও জুতা।"
          }
        },
        {
          "term": {
            "en": "Power rule",
            "bn": "ঘাতের নিয়ম"
          },
          "meaning": {
            "en": "$m$ options for $k$ cells give $m^k$.",
            "bn": "$k$ ঘরে $m$ বিকল্প হলে $m^k$।"
          },
          "example": {
            "en": "3 coins: $2^3$.",
            "bn": "3 কয়েন: $2^3$।"
          }
        }
      ],
      "lesson": [
        {
          "title": {
            "en": "Fix the ends",
            "bn": "প্রান্ত স্থির করো"
          },
          "body": {
            "en": "First and last are black, leaving 3 middle cells.",
            "bn": "প্রথম ও শেষ কালো, বাকি 3 মাঝের ঘর।"
          },
          "example": {
            "en": "B _ _ _ B.",
            "bn": "B _ _ _ B।"
          }
        },
        {
          "title": {
            "en": "Count one cell",
            "bn": "এক ঘর গোনো"
          },
          "body": {
            "en": "Each middle cell has 2 colours.",
            "bn": "প্রতিটি মাঝের ঘরে 2 রং।"
          },
          "example": {
            "en": "W or B.",
            "bn": "W বা B।"
          }
        },
        {
          "title": {
            "en": "Multiply",
            "bn": "গুণ করো"
          },
          "body": {
            "en": "$2\\cdot2\\cdot2=8$.",
            "bn": "$2\\cdot2\\cdot2=8$।"
          },
          "example": {
            "en": "8.",
            "bn": "8।"
          }
        }
      ],
      "traps": [
        {
          "en": "Multiplying by the fixed cells.",
          "bn": "নির্ধারিত ঘরগুলো গুণ করা।"
        },
        {
          "en": "Counting the ends as free.",
          "bn": "প্রান্তকে স্বাধীন গোনা।"
        }
      ],
      "checks": [
        {
          "q": {
            "en": "How many cells are free?",
            "bn": "কতটি ঘর স্বাধীন?"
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
              "en": "2",
              "bn": "2"
            }
          ],
          "answer": 0,
          "explain": {
            "en": "Cells 2,3,4.",
            "bn": "ঘর 2,3,4।"
          }
        }
      ],
      "formal": {
        "en": "$2^3=8$.",
        "bn": "$2^3=8$।"
      }
    },
    "hints": [
      {
        "en": "Which cells are fixed?",
        "bn": "কোন ঘর নির্ধারিত?"
      },
      {
        "en": "How many are free?",
        "bn": "কতটি স্বাধীন?"
      },
      {
        "en": "How many options each?",
        "bn": "প্রতিটির কত বিকল্প?"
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
            "en": "Fixed",
            "bn": "নির্ধারিত"
          },
          "body": {
            "en": "Ends black.",
            "bn": "প্রান্ত কালো।"
          }
        },
        {
          "title": {
            "en": "Free",
            "bn": "স্বাধীন"
          },
          "body": {
            "en": "3 cells.",
            "bn": "3 ঘর।"
          }
        },
        {
          "title": {
            "en": "Multiply",
            "bn": "গুণ"
          },
          "body": {
            "en": "$2^3=8$.",
            "bn": "$2^3=8$।"
          }
        }
      ],
      "finalAnswer": {
        "en": "Only the 3 middle cells vary, each with 2 choices: $2^3=8$.",
        "bn": "কেবল মাঝের 3টি ঘর বদলায়, প্রতিটির 2টি নির্বাচন: $2^3=8$।"
      }
    },
    "pitfalls": [
      {
        "en": "Multiplying the fixed ends.",
        "bn": "নির্ধারিত প্রান্ত গুণ করা।"
      }
    ],
    "verified": true,
    "related": [
      "khulna-jr-4"
    ]
  },
  {
    "id": "chattogram-jr-8",
    "year": 2026,
    "roundId": "chattogram",
    "problemNo": 8,
    "category": "Junior",
    "difficulty": 3,
    "minutes": 10,
    "topics": [
      "geometry"
    ],
    "statement": {
      "en": "In quadrilateral $ABCD$, $\\angle BCA=30^\\circ$, $\\angle ACD=10^\\circ$, and $\\angle ADB=\\angle BDC=60^\\circ$. Find $\\angle ABD$.",
      "bn": "চতুর্ভুজ $ABCD$-এ $\\angle BCA=30^\\circ$, $\\angle ACD=10^\\circ$, এবং $\\angle ADB=\\angle BDC=60^\\circ$। $\\angle ABD$ নির্ণয় করো।"
    },
    "answer": {
      "value": "20",
      "note": {
        "en": "$\\angle ADC=120^\\circ$, $\\angle CAD=50^\\circ$, $\\angle CBD=80^\\circ$. With $x=\\angle ABD$, the sine rule gives $2\\sin10^\\circ\\sin(x+80^\\circ)=\\sin x$, so $\\cos(x+70^\\circ)=0$ and $x=20^\\circ$.",
        "bn": "$\\angle ADC=120^\\circ$, $\\angle CAD=50^\\circ$, $\\angle CBD=80^\\circ$। $x=\\angle ABD$ ধরে সাইন সূত্র দেয় $2\\sin10^\\circ\\sin(x+80^\\circ)=\\sin x$, তাই $\\cos(x+70^\\circ)=0$ এবং $x=20^\\circ$।"
      }
    },
    "concept": {
      "title": {
        "en": "Sine rule turns an angle chase into an equation",
        "bn": "সাইন সূত্র কোণ-শিকারকে সমীকরণে বদলায়"
      },
      "intro": {
        "en": "When angle chasing alone stalls, write the same ratio of sides in two triangles and solve for the unknown angle.",
        "bn": "কেবল কোণ-শিকার আটকে গেলে দুই ত্রিভুজে একই বাহুর অনুপাত লিখে অজানা কোণের জন্য সমাধান করো।"
      },
      "points": [
        {
          "en": "$\\angle ADC=60^\\circ+60^\\circ=120^\\circ$, so $\\angle CAD=50^\\circ$.",
          "bn": "$\\angle ADC=60^\\circ+60^\\circ=120^\\circ$, তাই $\\angle CAD=50^\\circ$।"
        },
        {
          "en": "At $C$, $\\angle BCD=30^\\circ+10^\\circ=40^\\circ$, so in $\\triangle BCD$, $\\angle CBD=80^\\circ$.",
          "bn": "$C$-তে $\\angle BCD=30^\\circ+10^\\circ=40^\\circ$, তাই $\\triangle BCD$-এ $\\angle CBD=80^\\circ$।"
        },
        {
          "en": "Let $x=\\angle ABD$; the sine rule gives $2\\sin10^\\circ\\sin(x+80^\\circ)=\\sin x$, so $x=20^\\circ$.",
          "bn": "ধরি $x=\\angle ABD$; সাইন সূত্র দেয় $2\\sin10^\\circ\\sin(x+80^\\circ)=\\sin x$, তাই $x=20^\\circ$।"
        }
      ],
      "example": {
        "en": "Check: $x=20^\\circ$ gives triangle angles $60^\\circ,20^\\circ,100^\\circ$ in $ABD$.",
        "bn": "যাচাই: $x=20^\\circ$ হলে $ABD$-এ কোণ $60^\\circ,20^\\circ,100^\\circ$।"
      },
      "depth": 3,
      "prereq": [
        {
          "en": "Sine rule",
          "bn": "সাইন সূত্র"
        },
        {
          "en": "Angle chasing",
          "bn": "কোণ-শিকার"
        }
      ],
      "terms": [
        {
          "term": {
            "en": "Sine rule",
            "bn": "সাইন সূত্র"
          },
          "meaning": {
            "en": "$\\frac{a}{\\sin A}=\\frac{b}{\\sin B}$ in a triangle.",
            "bn": "ত্রিভুজে $\\frac{a}{\\sin A}=\\frac{b}{\\sin B}$।"
          },
          "example": {
            "en": "$a/b=\\sin A/\\sin B$.",
            "bn": "$a/b=\\sin A/\\sin B$।"
          }
        },
        {
          "term": {
            "en": "Product-to-sum",
            "bn": "গুণফল-থেকে-যোগ"
          },
          "meaning": {
            "en": "$2\\sin u\\sin v=\\cos(u-v)-\\cos(u+v)$.",
            "bn": "$2\\sin u\\sin v=\\cos(u-v)-\\cos(u+v)$।"
          },
          "example": {
            "en": "$2\\sin10\\sin30=\\cos20-\\cos40$.",
            "bn": "$2\\sin10\\sin30=\\cos20-\\cos40$।"
          }
        }
      ],
      "lesson": [
        {
          "title": {
            "en": "Fill the easy angles",
            "bn": "সহজ কোণগুলো বসাও"
          },
          "body": {
            "en": "$\\angle ADC=120^\\circ$ and $\\angle CAD=50^\\circ$; at $C$, $\\angle BCD=40^\\circ$ and $\\angle CBD=80^\\circ$.",
            "bn": "$\\angle ADC=120^\\circ$ ও $\\angle CAD=50^\\circ$; $C$-তে $\\angle BCD=40^\\circ$ ও $\\angle CBD=80^\\circ$।"
          },
          "example": {
            "en": "$120^\\circ,50^\\circ,40^\\circ,80^\\circ$.",
            "bn": "$120^\\circ,50^\\circ,40^\\circ,80^\\circ$।"
          }
        },
        {
          "title": {
            "en": "Write AD/AB two ways",
            "bn": "AD/AB দুইভাবে লেখো"
          },
          "body": {
            "en": "In $ACD$: $AD=\\frac{\\sin10^\\circ}{\\sin120^\\circ}AC$. In $ABC$: $AB=\\frac{\\sin30^\\circ}{\\sin(x+80^\\circ)}AC$. In $ABD$: $AD/AB=\\frac{\\sin x}{\\sin60^\\circ}$.",
            "bn": "$ACD$-এ: $AD=\\frac{\\sin10^\\circ}{\\sin120^\\circ}AC$। $ABC$-এ: $AB=\\frac{\\sin30^\\circ}{\\sin(x+80^\\circ)}AC$। $ABD$-এ: $AD/AB=\\frac{\\sin x}{\\sin60^\\circ}$।"
          },
          "example": {
            "en": "Set them equal.",
            "bn": "তুলনা করো।"
          }
        },
        {
          "title": {
            "en": "Solve the trig equation",
            "bn": "ত্রিকোণ সমীকরণ সমাধান করো"
          },
          "body": {
            "en": "This reduces to $2\\sin10^\\circ\\sin(x+80^\\circ)=\\sin x$, i.e. $\\cos(x+70^\\circ)=0$, so $x=20^\\circ$.",
            "bn": "এটি দাঁড়ায় $2\\sin10^\\circ\\sin(x+80^\\circ)=\\sin x$, অর্থাৎ $\\cos(x+70^\\circ)=0$, তাই $x=20^\\circ$।"
          },
          "example": {
            "en": "$20^\\circ$.",
            "bn": "$20^\\circ$।"
          }
        }
      ],
      "traps": [
        {
          "en": "Assuming $\\angle ADC=60^\\circ$ instead of $120^\\circ$.",
          "bn": "$\\angle ADC=60^\\circ$ ধরে নেওয়া, $120^\\circ$ নয়।"
        },
        {
          "en": "Forgetting that $AC$ is shared, so it cancels.",
          "bn": "$AC$ সাধারণ, তাই কেটে যায় — ভুলে যাওয়া।"
        }
      ],
      "checks": [
        {
          "q": {
            "en": "What is $\\angle ADC$?",
            "bn": "$\\angle ADC$ কত?"
          },
          "options": [
            {
              "en": "$120^\\circ$",
              "bn": "$120^\\circ$"
            },
            {
              "en": "$60^\\circ$",
              "bn": "$60^\\circ$"
            },
            {
              "en": "$90^\\circ$",
              "bn": "$90^\\circ$"
            }
          ],
          "answer": 0,
          "explain": {
            "en": "$60+60=120$.",
            "bn": "$60+60=120$।"
          }
        }
      ],
      "formal": {
        "en": "The sine-rule ratios give $\\cos(x+70^\\circ)=0$, hence $\\angle ABD=20^\\circ$.",
        "bn": "সাইন-সূত্রের অনুপাত $\\cos(x+70^\\circ)=0$ দেয়, তাই $\\angle ABD=20^\\circ$।"
      }
    },
    "hints": [
      {
        "en": "Which angle does $BD$ split at $D$?",
        "bn": "$D$-তে $BD$ কোন কোণ ভাগ করে?"
      },
      {
        "en": "Find $\\angle CAD$ and $\\angle CBD$.",
        "bn": "$\\angle CAD$ ও $\\angle CBD$ বের করো।"
      },
      {
        "en": "Write $AD/AB$ using triangle $ABD$ and also using $ACD$ and $ABC$.",
        "bn": "$AD/AB$ একবার $\\triangle ABD$ দিয়ে, আবার $ACD$ ও $ABC$ দিয়ে লেখো।"
      },
      {
        "en": "Use the sine rule and simplify with product-to-sum.",
        "bn": "সাইন সূত্র ব্যবহার করে গুণফল-থেকে-যোগে সরল করো।"
      }
    ],
    "solution": {
      "steps": [
        {
          "title": {
            "en": "Angle chase",
            "bn": "কোণ-শিকার"
          },
          "body": {
            "en": "$\\angle ADC=120^\\circ$, $\\angle CAD=50^\\circ$, $\\angle CBD=80^\\circ$.",
            "bn": "$\\angle ADC=120^\\circ$, $\\angle CAD=50^\\circ$, $\\angle CBD=80^\\circ$।"
          }
        },
        {
          "title": {
            "en": "Sine rule",
            "bn": "সাইন সূত্র"
          },
          "body": {
            "en": "$AD/AB=\\frac{\\sin x}{\\sin60^\\circ}$.",
            "bn": "$AD/AB=\\frac{\\sin x}{\\sin60^\\circ}$।"
          }
        },
        {
          "title": {
            "en": "Solve",
            "bn": "সমাধান"
          },
          "body": {
            "en": "$\\cos(x+70^\\circ)=0\\Rightarrow x=20^\\circ$.",
            "bn": "$\\cos(x+70^\\circ)=0\\Rightarrow x=20^\\circ$।"
          }
        }
      ],
      "finalAnswer": {
        "en": "$\\angle ADC=120^\\circ$, $\\angle CAD=50^\\circ$, $\\angle CBD=80^\\circ$. With $x=\\angle ABD$, the sine rule gives $2\\sin10^\\circ\\sin(x+80^\\circ)=\\sin x$, so $\\cos(x+70^\\circ)=0$ and $x=20^\\circ$.",
        "bn": "$\\angle ADC=120^\\circ$, $\\angle CAD=50^\\circ$, $\\angle CBD=80^\\circ$। $x=\\angle ABD$ ধরে সাইন সূত্র দেয় $2\\sin10^\\circ\\sin(x+80^\\circ)=\\sin x$, তাই $\\cos(x+70^\\circ)=0$ এবং $x=20^\\circ$।"
      }
    },
    "pitfalls": [
      {
        "en": "Taking $\\angle ADC=60^\\circ$.",
        "bn": "$\\angle ADC=60^\\circ$ ধরা।"
      }
    ],
    "verified": true,
    "related": [
      "dhaka-hs-6"
    ]
  }
];
