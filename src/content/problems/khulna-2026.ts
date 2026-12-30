import type { Problem } from "../types";

export const khulna2026: Problem[] = [
  {
    "id": "khulna-jr-1",
    "year": 2026,
    "roundId": "khulna",
    "problemNo": 1,
    "category": "Junior",
    "difficulty": 1,
    "minutes": 4,
    "topics": [
      "number-theory",
      "divisors"
    ],
    "statement": {
      "en": "A \"Valid\" number is a positive integer consisting only of the digits $0$ and $1$. What is the smallest \"Valid\" number that is divisible by $15$?",
      "bn": "একটি \"বৈধ\" সংখ্যা হলো এমন ধনাত্মক পূর্ণসংখ্যা যা কেবল $0$ ও $1$ অঙ্ক দিয়ে গঠিত। $15$ দ্বারা বিভাজ্য সবচেয়ে ছোট \"বৈধ\" সংখ্যাটি কত?"
    },
    "answer": {
      "value": "1110",
      "note": {
        "en": "1110 ends in 0 and its digit sum is $1+1+1+0=3$, so it is divisible by both 5 and 3, hence by 15.",
        "bn": "1110-এর শেষ অঙ্ক 0 এবং অঙ্কসমষ্টি $1+1+1+0=3$, তাই এটি 5 ও 3 উভয় দ্বারা বিভাজ্য, অর্থাৎ 15 দ্বারা বিভাজ্য।"
      }
    },
    "concept": {
      "title": {
        "en": "Divisible by 15 means divisible by 3 and by 5",
        "bn": "15 দ্বারা বিভাজ্য মানে 3 ও 5 উভয় দ্বারা বিভাজ্য"
      },
      "intro": {
        "en": "The number 15 is $3\\times5$, and 3 and 5 share no factor. So a number is divisible by 15 exactly when it passes both tests.",
        "bn": "15 সংখ্যাটি $3\\times5$, আর 3 ও 5-এর সাধারণ উৎপাদক নেই। তাই কোনো সংখ্যা 15 দ্বারা বিভাজ্য হয় ঠিক যখন এটি দুটি পরীক্ষাই পাস করে।"
      },
      "points": [
        {
          "en": "Divisible by 5: the last digit is $0$ or $5$.",
          "bn": "5 দ্বারা বিভাজ্য: শেষ অঙ্ক $0$ বা $5$।"
        },
        {
          "en": "Divisible by 3: the digit sum is a multiple of $3$.",
          "bn": "3 দ্বারা বিভাজ্য: অঙ্কসমষ্টি $3$-এর গুণিতক।"
        },
        {
          "en": "With only digits 0 and 1 we cannot end in 5, so the last digit must be 0.",
          "bn": "কেবল 0 ও 1 অঙ্ক থাকলে 5-এ শেষ করা যায় না, তাই শেষ অঙ্ক 0 হতে হবে।"
        }
      ],
      "example": {
        "en": "$30$ ends in 0 and $3+0=3$, so 30 is divisible by 15.",
        "bn": "$30$-এর শেষ অঙ্ক 0 এবং $3+0=3$, তাই 30, 15 দ্বারা বিভাজ্য।"
      },
      "depth": 1,
      "prereq": [
        {
          "en": "Divisibility rules",
          "bn": "বিভাজ্যতার নিয়ম"
        }
      ],
      "terms": [
        {
          "term": {
            "en": "Divisible by 3",
            "bn": "3 দ্বারা বিভাজ্য"
          },
          "meaning": {
            "en": "A number is divisible by 3 when its digit sum is.",
            "bn": "সংখ্যার অঙ্কসমষ্টি 3 দ্বারা বিভাজ্য হলে সংখ্যাটিও 3 দ্বারা বিভাজ্য।"
          },
          "example": {
            "en": "$123$: $1+2+3=6$, divisible by 3.",
            "bn": "$123$: $1+2+3=6$, 3 দ্বারা বিভাজ্য।"
          }
        },
        {
          "term": {
            "en": "Divisible by 5",
            "bn": "5 দ্বারা বিভাজ্য"
          },
          "meaning": {
            "en": "A number is divisible by 5 when it ends in 0 or 5.",
            "bn": "সংখ্যাটি 0 বা 5-এ শেষ হলে 5 দ্বারা বিভাজ্য।"
          },
          "example": {
            "en": "$40$ and $45$ are; $42$ is not.",
            "bn": "$40$ ও $45$ হয়; $42$ নয়।"
          }
        }
      ],
      "lesson": [
        {
          "title": {
            "en": "Split 15 into 3 and 5",
            "bn": "15-কে 3 ও 5-এ ভাঙো"
          },
          "body": {
            "en": "A number is divisible by 15 exactly when it is divisible by both 3 and 5.",
            "bn": "কোনো সংখ্যা 15 দ্বারা বিভাজ্য হয় ঠিক যখন এটি 3 ও 5 উভয় দ্বারা বিভাজ্য।"
          },
          "example": {
            "en": "$30$: yes ($30/15=2$).",
            "bn": "$30$: হ্যাঁ ($30/15=2$)।"
          }
        },
        {
          "title": {
            "en": "Force the last digit to be 0",
            "bn": "শেষ অঙ্ক 0 হতে বাধ্য করো"
          },
          "body": {
            "en": "The number uses only 0 and 1, and must be divisible by 5. It cannot end in 5, so it must end in 0.",
            "bn": "সংখ্যাটি কেবল 0 ও 1 ব্যবহার করে এবং 5 দ্বারা বিভাজ্য হতে হবে। এটি 5-এ শেষ হতে পারে না, তাই 0-এ শেষ হবে।"
          },
          "example": {
            "en": "$110$ ends in 0; $111$ does not.",
            "bn": "$110$ ends in 0; $111$ নয়।"
          }
        },
        {
          "title": {
            "en": "Make the digit sum a multiple of 3",
            "bn": "অঙ্কসমষ্টিকে 3-এর গুণিতক করো"
          },
          "body": {
            "en": "Try the smallest 0/1 numbers ending in 0: $10$ (sum 1), $110$ (sum 2), $1110$ (sum 3). The first with sum divisible by 3 is 1110.",
            "bn": "0-এ শেষ হওয়া ছোট 0/1 সংখ্যাগুলো দেখো: $10$ (সমষ্টি 1), $110$ (সমষ্টি 2), $1110$ (সমষ্টি 3)। 3 দ্বারা বিভাজ্য সমষ্টি প্রথম পাওয়া যায় 1110-এ।"
          },
          "example": {
            "en": "$1110/15=74$.",
            "bn": "$1110/15=74$।"
          }
        }
      ],
      "traps": [
        {
          "en": "Trying to end in 5 — the digit 5 is not allowed.",
          "bn": "5-এ শেষ করার চেষ্টা — 5 অঙ্কটিই অনুমোদিত নয়।"
        },
        {
          "en": "Checking divisibility by 3 but forgetting 5.",
          "bn": "3 দ্বারা বিভাজ্যতা দেখে 5 ভুলে যাওয়া।"
        }
      ],
      "checks": [
        {
          "q": {
            "en": "Which last digit must a 0/1 number divisible by 15 have?",
            "bn": "15 দ্বারা বিভাজ্য 0/1 সংখ্যার শেষ অঙ্ক কী হতে হবে?"
          },
          "options": [
            {
              "en": "0",
              "bn": "0"
            },
            {
              "en": "5",
              "bn": "5"
            },
            {
              "en": "1",
              "bn": "1"
            }
          ],
          "answer": 0,
          "explain": {
            "en": "It must be divisible by 5, and 5 is not available, so the last digit is 0.",
            "bn": "5 দ্বারা বিভাজ্য হতে হবে, আর 5 অনুমোদিত নয়, তাই শেষ অঙ্ক 0।"
          }
        }
      ],
      "formal": {
        "en": "$15=3\\cdot5$; the smallest 0/1 number ending in 0 with digit sum divisible by 3 is $1110$.",
        "bn": "$15=3\\cdot5$; 0-এ শেষ হওয়া, অঙ্কসমষ্টি 3 দ্বারা বিভাজ্য সবচেয়ে ছোট 0/1 সংখ্যা $1110$।"
      }
    },
    "hints": [
      {
        "en": "Divisible by 15 means divisible by which two numbers?",
        "bn": "15 দ্বারা বিভাজ্য মানে কোন দুই সংখ্যা দ্বারা বিভাজ্য?"
      },
      {
        "en": "A 0/1 number cannot end in 5, so what must its last digit be?",
        "bn": "0/1 সংখ্যা 5-এ শেষ হতে পারে না, তাই শেষ অঙ্ক কী হবে?"
      },
      {
        "en": "Compute digit sums of 10, 110, 1110. Which is a multiple of 3?",
        "bn": "10, 110, 1110-এর অঙ্কসমষ্টি বের করো। কোনটি 3-এর গুণিতক?"
      },
      {
        "en": "Check $1110/15$.",
        "bn": "$1110/15$ যাচাই করো।"
      }
    ],
    "solution": {
      "steps": [
        {
          "title": {
            "en": "Require both tests",
            "bn": "দুটি পরীক্ষাই দরকার"
          },
          "body": {
            "en": "15=3×5, so test 3 and 5.",
            "bn": "15=3×5, তাই 3 ও 5 পরীক্ষা করো।"
          }
        },
        {
          "title": {
            "en": "End in 0",
            "bn": "0-এ শেষ"
          },
          "body": {
            "en": "Digits are only 0,1, so ending in 5 is impossible.",
            "bn": "অঙ্ক কেবল 0,1, তাই 5-এ শেষ অসম্ভব।"
          }
        },
        {
          "title": {
            "en": "Smallest sum 3",
            "bn": "সবচেয়ে ছোট সমষ্টি 3"
          },
          "body": {
            "en": "10,110 fail; 1110 has digit sum 3.",
            "bn": "10,110 ব্যর্থ; 1110-এর অঙ্কসমষ্টি 3।"
          }
        }
      ],
      "finalAnswer": {
        "en": "1110 ends in 0 and its digit sum is $1+1+1+0=3$, so it is divisible by both 5 and 3, hence by 15.",
        "bn": "1110-এর শেষ অঙ্ক 0 এবং অঙ্কসমষ্টি $1+1+1+0=3$, তাই এটি 5 ও 3 উভয় দ্বারা বিভাজ্য, অর্থাৎ 15 দ্বারা বিভাজ্য।"
      }
    },
    "pitfalls": [
      {
        "en": "Assuming the number can end in 5.",
        "bn": "সংখ্যাটি 5-এ শেষ হতে পারে ধরে নেওয়া।"
      }
    ],
    "verified": true
  },
  {
    "id": "khulna-jr-2",
    "year": 2026,
    "roundId": "khulna",
    "problemNo": 2,
    "category": "Junior",
    "difficulty": 2,
    "minutes": 6,
    "topics": [
      "combinatorics"
    ],
    "statement": {
      "en": "A family has three children; each child is independently a boy or a girl with equal probability. Given that the family has at least two boys, the probability that the first child is a boy is $\\frac{a}{b}$ where $a$ and $b$ are coprime. Find $a+b$.",
      "bn": "একটি পরিবারে তিনটি সন্তান; প্রতিটি সন্তান স্বাধীনভাবে ও সমান সম্ভাবনায় ছেলে বা মেয়ে। পরিবারে কমপক্ষে দুটি ছেলে থাকলে প্রথম সন্তানটি ছেলে হওয়ার সম্ভাবনা $\\frac{a}{b}$, যেখানে $a$ ও $b$ সহমৌলিক। $a+b$ নির্ণয় করো।"
    },
    "answer": {
      "value": "7",
      "note": {
        "en": "Conditioned on at least two boys there are 4 equally likely orders, and the first is a boy in 3 of them: $3/4$, so $a+b=7$.",
        "bn": "কমপক্ষে দুটি ছেলে শর্তে 4টি সমান সম্ভাব্য ক্রম আছে, তার মধ্যে 3টিতে প্রথমটি ছেলে: $3/4$, তাই $a+b=7$।"
      }
    },
    "concept": {
      "title": {
        "en": "Conditional probability: shrink the sample space",
        "bn": "শর্তাধীন সম্ভাবনা: নমুনাস্থান ছোট করো"
      },
      "intro": {
        "en": "“Given at least two boys” removes some outcomes. Probability becomes a count inside the remaining list.",
        "bn": "“কমপক্ষে দুটি ছেলে” কিছু ফলাফল বাদ দেয়। সম্ভাবনা হয়ে যায় বাকি তালিকার ভেতরে গণনা।"
      },
      "points": [
        {
          "en": "List all 8 orders of B and G: BBB, BBG, BGB, BGG, GBB, GBG, GGB, GGG.",
          "bn": "B ও G-এর সব 8টি ক্রম লেখো: BBB, BBG, BGB, BGG, GBB, GBG, GGB, GGG।"
        },
        {
          "en": "Keep the 4 with at least two boys: BBB, BBG, BGB, GBB.",
          "bn": "কমপক্ষে দুটি ছেলে এমন 4টি রাখো: BBB, BBG, BGB, GBB।"
        },
        {
          "en": "Count those whose first letter is B: 3 of 4.",
          "bn": "যাদের প্রথম অক্ষর B: 4-এর মধ্যে 3টি।"
        }
      ],
      "example": {
        "en": "GBB has two boys and first child a girl; BBB has first child a boy.",
        "bn": "GBB-তে দুটি ছেলে, প্রথমটি মেয়ে; BBB-তে প্রথমটি ছেলে।"
      },
      "depth": 2,
      "prereq": [
        {
          "en": "Sample space",
          "bn": "নমুনাস্থান"
        },
        {
          "en": "Probability",
          "bn": "সম্ভাবনা"
        }
      ],
      "terms": [
        {
          "term": {
            "en": "Sample space",
            "bn": "নমুনাস্থান"
          },
          "meaning": {
            "en": "The list of all equally likely outcomes.",
            "bn": "সব সমান সম্ভাব্য ফলাফলের তালিকা।"
          },
          "example": {
            "en": "For 3 children: 8 orders.",
            "bn": "3 সন্তানের জন্য: 8টি ক্রম।"
          }
        },
        {
          "term": {
            "en": "Conditional probability",
            "bn": "শর্তাধীন সম্ভাবনা"
          },
          "meaning": {
            "en": "Probability after restricting to outcomes satisfying a condition.",
            "bn": "কোনো শর্ত পূরণকারী ফলাফলে সীমাবদ্ধ করার পরের সম্ভাবনা।"
          },
          "example": {
            "en": "$P(A\\mid B)=\\frac{\\#A∩B}{\\#B}$.",
            "bn": "$P(A\\mid B)=\\frac{\\#A∩B}{\\#B}$।"
          }
        }
      ],
      "lesson": [
        {
          "title": {
            "en": "List the 8 equally likely orders",
            "bn": "8টি সমান সম্ভাব্য ক্রম লেখো"
          },
          "body": {
            "en": "Each child is B or G, so there are $2^3=8$ orders.",
            "bn": "প্রতিটি সন্তান B বা G, তাই $2^3=8$টি ক্রম।"
          },
          "example": {
            "en": "BBB, BBG, BGB, BGG, GBB, GBG, GGB, GGG.",
            "bn": "BBB, BBG, BGB, BGG, GBB, GBG, GGB, GGG।"
          }
        },
        {
          "title": {
            "en": "Keep only the condition",
            "bn": "কেবল শর্তটি রাখো"
          },
          "body": {
            "en": "At least two boys keeps BBB, BBG, BGB, GBB: 4 outcomes.",
            "bn": "কমপক্ষে দুটি ছেলে রাখে BBB, BBG, BGB, GBB: 4টি ফলাফল।"
          },
          "example": {
            "en": "BGG has only one boy, so it is removed.",
            "bn": "BGG-তে একটি ছেলে, তাই বাদ।"
          }
        },
        {
          "title": {
            "en": "Count and form the fraction",
            "bn": "গুনে ভগ্নাংশ করো"
          },
          "body": {
            "en": "The first child is a boy in BBB, BBG, BGB: 3 of 4, so the probability is $3/4$ and $a+b=7$.",
            "bn": "BBB, BBG, BGB-তে প্রথমটি ছেলে: 4-এর 3টি, তাই সম্ভাবনা $3/4$ এবং $a+b=7$।"
          },
          "example": {
            "en": "$3+4=7$.",
            "bn": "$3+4=7$।"
          }
        }
      ],
      "traps": [
        {
          "en": "Answering $1/2$ by ignoring the condition.",
          "bn": "শর্ত উপেক্ষা করে $1/2$ বলা।"
        },
        {
          "en": "Counting only “two boys” as one outcome instead of the 3 orders.",
          "bn": "“দুই ছেলে”-কে 3টি ক্রমের বদলে একটি ফলাফল গোনা।"
        }
      ],
      "checks": [
        {
          "q": {
            "en": "How many of the 8 orders have at least two boys?",
            "bn": "8টি ক্রমের কতটিতে কমপক্ষে দুটি ছেলে?"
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
            "en": "BBB, BBG, BGB, GBB — four.",
            "bn": "BBB, BBG, BGB, GBB — চারটি।"
          }
        }
      ],
      "formal": {
        "en": "$P=\\frac{|\\{BBB,BBG,BGB\\}|}{|\\{BBB,BBG,BGB,GBB\\}|}=\\frac34$.",
        "bn": "$P=\\frac{|\\{BBB,BBG,BGB\\}|}{|\\{BBB,BBG,BGB,GBB\\}|}=\\frac34$।"
      }
    },
    "hints": [
      {
        "en": "How many total orders of B/G are there for 3 children?",
        "bn": "3 সন্তানের জন্য মোট কতটি B/G ক্রম?"
      },
      {
        "en": "Which orders have at least two boys?",
        "bn": "কোন কোন ক্রমে কমপক্ষে দুটি ছেলে?"
      },
      {
        "en": "In how many of those is the first child a boy?",
        "bn": "সেগুলোর কতটিতে প্রথম সন্তান ছেলে?"
      },
      {
        "en": "Write the resulting fraction and add numerator and denominator.",
        "bn": "ভগ্নাংশটি লেখো এবং লব-হর যোগ করো।"
      }
    ],
    "solution": {
      "steps": [
        {
          "title": {
            "en": "List all 8",
            "bn": "সব 8টি লেখো"
          },
          "body": {
            "en": "$2^3=8$ orders.",
            "bn": "$2^3=8$টি ক্রম।"
          }
        },
        {
          "title": {
            "en": "Apply the condition",
            "bn": "শর্ত প্রয়োগ"
          },
          "body": {
            "en": "Keep 4 orders with at least two boys.",
            "bn": "কমপক্ষে দুটি ছেলে এমন 4টি ক্রম রাখো।"
          }
        },
        {
          "title": {
            "en": "Count first boy",
            "bn": "প্রথম ছেলে গোনো"
          },
          "body": {
            "en": "3 of the 4 start with B.",
            "bn": "4টির মধ্যে 3টি B দিয়ে শুরু।"
          }
        }
      ],
      "finalAnswer": {
        "en": "Conditioned on at least two boys there are 4 equally likely orders, and the first is a boy in 3 of them: $3/4$, so $a+b=7$.",
        "bn": "কমপক্ষে দুটি ছেলে শর্তে 4টি সমান সম্ভাব্য ক্রম আছে, তার মধ্যে 3টিতে প্রথমটি ছেলে: $3/4$, তাই $a+b=7$।"
      }
    },
    "pitfalls": [
      {
        "en": "Using $1/2$ because “a child is equally likely”.",
        "bn": "“সন্তান সমান সম্ভাব্য” বলে $1/2$ ব্যবহার।"
      }
    ],
    "verified": true
  },
  {
    "id": "khulna-jr-3",
    "year": 2026,
    "roundId": "khulna",
    "problemNo": 3,
    "category": "Junior",
    "difficulty": 2,
    "minutes": 7,
    "topics": [
      "divisors",
      "number-theory"
    ],
    "statement": {
      "en": "$S$ is the smallest positive integer that has exactly $20$ divisors. What is $S$?",
      "bn": "$S$ হলো সবচেয়ে ছোট ধনাত্মক পূর্ণসংখ্যা যার ঠিক $20$টি উৎপাদক আছে। $S$ কত?"
    },
    "answer": {
      "value": "240",
      "note": {
        "en": "$240=2^4\\cdot3\\cdot5$, so $\\tau(240)=(4+1)(1+1)(1+1)=20$, and no smaller number reaches 20 divisors.",
        "bn": "$240=2^4\\cdot3\\cdot5$, তাই $\\tau(240)=(4+1)(1+1)(1+1)=20$, এবং এর চেয়ে ছোট কোনো সংখ্যায় 20 উৎপাদক নেই।"
      }
    },
    "concept": {
      "title": {
        "en": "Build the smallest number with 20 divisors",
        "bn": "20 উৎপাদকযুক্ত সবচেয়ে ছোট সংখ্যা গড়ো"
      },
      "intro": {
        "en": "The divisor count comes from the exponents in the prime factorisation. We choose how to split 20 into factors of the form (exponent+1), then put the biggest exponents on the smallest primes.",
        "bn": "উৎপাদকসংখ্যা আসে মৌলিক উৎপাদকে ঘাত থেকে। 20-কে $$(e+1)$$ আকারের গুণনীয়কে ভাগ করি, তারপর বড় ঘাত ছোট মৌলিকে বসাই।"
      },
      "points": [
        {
          "en": "If $n=p_1^{e_1}p_2^{e_2}\\cdots$, then $\\tau(n)=(e_1+1)(e_2+1)\\cdots$.",
          "bn": "যদি $n=p_1^{e_1}p_2^{e_2}\\cdots$ হয়, তবে $\\tau(n)=(e_1+1)(e_2+1)\\cdots$।"
        },
        {
          "en": "Write 20 as a product of integers $>1$: $20$, $10\\cdot2$, $5\\cdot4$, $5\\cdot2\\cdot2$.",
          "bn": "20-কে $>1$ পূর্ণসংখ্যার গুণফল হিসেবে লেখো: $20$, $10\\cdot2$, $5\\cdot4$, $5\\cdot2\\cdot2$।"
        },
        {
          "en": "Each factor becomes an exponent+1; give the largest exponents to 2, then 3, then 5.",
          "bn": "প্রতিটি গুণনীয়ক হয় ঘাত+1; বড় ঘাত 2-এ, তারপর 3-এ, তারপর 5-এ দাও।"
        }
      ],
      "example": {
        "en": "$20=5\\cdot2\\cdot2$ gives exponents 4,1,1, so $2^4\\cdot3\\cdot5=240$.",
        "bn": "$20=5\\cdot2\\cdot2$ দেয় ঘাত 4,1,1, তাই $2^4\\cdot3\\cdot5=240$।"
      },
      "depth": 2,
      "prereq": [
        {
          "en": "Prime factorisation",
          "bn": "মৌলিক উৎপাদকে ভাঙা"
        },
        {
          "en": "Divisor count",
          "bn": "উৎপাদকসংখ্যা"
        }
      ],
      "terms": [
        {
          "term": {
            "en": "Divisor",
            "bn": "উৎপাদক"
          },
          "meaning": {
            "en": "A positive integer that divides $n$ with no remainder.",
            "bn": "$n$-কে ভাগশেষ ছাড়া ভাগ করে এমন ধনাত্মক পূর্ণসংখ্যা।"
          },
          "example": {
            "en": "The divisors of 6 are 1,2,3,6.",
            "bn": "6-এর উৎপাদক 1,2,3,6।"
          }
        },
        {
          "term": {
            "en": "Divisor formula",
            "bn": "উৎপাদক সূত্র"
          },
          "meaning": {
            "en": "If $n=p_1^{e_1}p_2^{e_2}\\cdots$, then $\\tau(n)=(e_1+1)(e_2+1)\\cdots$.",
            "bn": "যদি $n=p_1^{e_1}p_2^{e_2}\\cdots$ হয়, তবে $\\tau(n)=(e_1+1)(e_2+1)\\cdots$।"
          },
          "example": {
            "en": "$72=2^3\\cdot3^2$ gives $(3+1)(2+1)=12$.",
            "bn": "$72=2^3\\cdot3^2$ দেয় $(3+1)(2+1)=12$।"
          }
        }
      ],
      "lesson": [
        {
          "title": {
            "en": "Split 20 into exponent+1 factors",
            "bn": "20-কে ঘাত+1 গুণনীয়কে ভাঙো"
          },
          "body": {
            "en": "The only ways to write 20 as a product of integers greater than 1 are $20$, $10\\cdot2$, $5\\cdot4$, $5\\cdot2\\cdot2$.",
            "bn": "20-কে 1-এর চেয়ে বড় পূর্ণসংখ্যার গুণফল হিসেবে লেখার উপায়: $20$, $10\\cdot2$, $5\\cdot4$, $5\\cdot2\\cdot2$।"
          },
          "example": {
            "en": "$5\\cdot2\\cdot2=20$.",
            "bn": "$5\\cdot2\\cdot2=20$।"
          }
        },
        {
          "title": {
            "en": "Turn them into exponents",
            "bn": "সেগুলোকে ঘাতে পরিণত করো"
          },
          "body": {
            "en": "Subtract 1 from each factor: $19$; $9,1$; $4,3$; $4,1,1$.",
            "bn": "প্রতিটি গুণনীয়ক থেকে 1 বিয়োগ করো: $19$; $9,1$; $4,3$; $4,1,1$।"
          },
          "example": {
            "en": "$5\\cdot2\\cdot2\\to4,1,1$.",
            "bn": "$5\\cdot2\\cdot2\\to4,1,1$।"
          }
        },
        {
          "title": {
            "en": "Choose the smallest number",
            "bn": "সবচেয়ে ছোট সংখ্যা বেছে নাও"
          },
          "body": {
            "en": "Give the largest exponents to the smallest primes and compare: $2^{19}$ (huge), $2^9\\cdot3=1536$, $2^4\\cdot3^3=432$, $2^4\\cdot3\\cdot5=240$. The smallest is 240.",
            "bn": "বড় ঘাত ছোট মৌলিকে দিয়ে তুলনা করো: $2^{19}$ (বিশাল), $2^9\\cdot3=1536$, $2^4\\cdot3^3=432$, $2^4\\cdot3\\cdot5=240$। সবচেয়ে ছোট 240।"
          },
          "example": {
            "en": "$\\tau(240)=5\\cdot2\\cdot2=20$.",
            "bn": "$\\tau(240)=5\\cdot2\\cdot2=20$।"
          }
        }
      ],
      "traps": [
        {
          "en": "Picking $2^4\\cdot3^3=432$ and forgetting the extra prime 5.",
          "bn": "$2^4\\cdot3^3=432$ বেছে নিয়ে অতিরিক্ত মৌলিক 5 ভুলে যাওয়া।"
        },
        {
          "en": "Using $\\tau(240)=4\\cdot3\\cdot2$ instead of $(4+1)(1+1)(1+1)$.",
          "bn": "$\\tau(240)$-এ $(4+1)(1+1)(1+1)$-এর বদলে $4\\cdot3\\cdot2$ ব্যবহার।"
        }
      ],
      "checks": [
        {
          "q": {
            "en": "How many divisors does $240=2^4\\cdot3\\cdot5$ have?",
            "bn": "$240=2^4\\cdot3\\cdot5$-এর কতটি উৎপাদক?"
          },
          "options": [
            {
              "en": "20",
              "bn": "20"
            },
            {
              "en": "18",
              "bn": "18"
            },
            {
              "en": "24",
              "bn": "24"
            }
          ],
          "answer": 0,
          "explain": {
            "en": "$(4+1)(1+1)(1+1)=5\\cdot2\\cdot2=20$.",
            "bn": "$(4+1)(1+1)(1+1)=5\\cdot2\\cdot2=20$।"
          }
        }
      ],
      "formal": {
        "en": "$20=5\\cdot2\\cdot2$ gives exponents $4,1,1$; the smallest number is $2^4\\cdot3\\cdot5=240$.",
        "bn": "$20=5\\cdot2\\cdot2$ দেয় ঘাত $4,1,1$; সবচেয়ে ছোট সংখ্যা $2^4\\cdot3\\cdot5=240$।"
      }
    },
    "hints": [
      {
        "en": "If $n=p^e$, how many divisors does it have?",
        "bn": "$n=p^e$ হলে কতটি উৎপাদক?"
      },
      {
        "en": "List the ways to write 20 as a product of integers greater than 1.",
        "bn": "20-কে 1-এর চেয়ে বড় পূর্ণসংখ্যার গুণফল হিসেবে লেখার উপায়গুলো লেখো।"
      },
      {
        "en": "Subtract 1 from each factor to get exponents; which prime gets the biggest exponent?",
        "bn": "প্রতিটি গুণনীয়ক থেকে 1 বিয়োগ করে ঘাত পাও; বড় ঘাত কোন মৌলিকে?"
      },
      {
        "en": "Compare $2^4\\cdot3\\cdot5$ with $2^4\\cdot3^3$.",
        "bn": "$2^4\\cdot3\\cdot5$-কে $2^4\\cdot3^3$-এর সাথে তুলনা করো।"
      }
    ],
    "solution": {
      "steps": [
        {
          "title": {
            "en": "Use the divisor formula",
            "bn": "উৎপাদক সূত্র ব্যবহার করো"
          },
          "body": {
            "en": "$\\tau=\\prod(e_i+1)$.",
            "bn": "$\\tau=\\prod(e_i+1)$।"
          }
        },
        {
          "title": {
            "en": "Factor 20",
            "bn": "20-কে ভাঙো"
          },
          "body": {
            "en": "$20,10\\cdot2,5\\cdot4,5\\cdot2\\cdot2$.",
            "bn": "$20,10\\cdot2,5\\cdot4,5\\cdot2\\cdot2$।"
          }
        },
        {
          "title": {
            "en": "Smallest prime assignment",
            "bn": "ছোট মৌলিকে বড় ঘাত"
          },
          "body": {
            "en": "$2^4\\cdot3\\cdot5=240$.",
            "bn": "$2^4\\cdot3\\cdot5=240$।"
          }
        }
      ],
      "finalAnswer": {
        "en": "$240=2^4\\cdot3\\cdot5$, so $\\tau(240)=(4+1)(1+1)(1+1)=20$, and no smaller number reaches 20 divisors.",
        "bn": "$240=2^4\\cdot3\\cdot5$, তাই $\\tau(240)=(4+1)(1+1)(1+1)=20$, এবং এর চেয়ে ছোট কোনো সংখ্যায় 20 উৎপাদক নেই।"
      }
    },
    "pitfalls": [
      {
        "en": "Giving the biggest exponent to the biggest prime.",
        "bn": "বড় ঘাত বড় মৌলিকে দেওয়া।"
      }
    ],
    "verified": true,
    "related": [
      "dhaka-hs-3"
    ]
  },
  {
    "id": "khulna-jr-4",
    "year": 2026,
    "roundId": "khulna",
    "problemNo": 4,
    "category": "Junior",
    "difficulty": 1,
    "minutes": 4,
    "topics": [
      "combinatorics"
    ],
    "statement": {
      "en": "Sadat wants to design a new type of chessboard with $5$ cells in a row. The first and last cells are black. Each middle cell can be white or black. In how many ways can the row be coloured?",
      "bn": "সাদাত নতুন ধরনের দাবাবোর্ড বানাতে চায় যার এক সারিতে $5$টি ঘর। প্রথম ও শেষ ঘর কালো। মাঝের প্রতিটি ঘর সাদা বা কালো হতে পারে। সারিটি কতভাবে রঙ করা যায়?"
    },
    "answer": {
      "value": "8",
      "note": {
        "en": "Only the 3 middle cells are free, each with 2 choices: $2^3=8$.",
        "bn": "কেবল মাঝের 3টি ঘর স্বাধীন, প্রতিটির 2টি নির্বাচন: $2^3=8$।"
      }
    },
    "concept": {
      "title": {
        "en": "Independent choices multiply",
        "bn": "স্বাধীন নির্বাচন গুণ হয়"
      },
      "intro": {
        "en": "When choices do not affect each other, count one cell's options and multiply.",
        "bn": "নির্বাচনগুলো একে অপরকে প্রভাবিত না করলে এক ঘরের বিকল্প গুনে গুণ করো।"
      },
      "points": [
        {
          "en": "The two end cells are fixed black, so they add no choice.",
          "bn": "দুই প্রান্তের ঘর কালো নির্ধারিত, তাই কোনো বিকল্প যোগ করে না।"
        },
        {
          "en": "The 3 middle cells are free and independent.",
          "bn": "মাঝের 3টি ঘর স্বাধীন।"
        },
        {
          "en": "Each has 2 options, so multiply $2\\cdot2\\cdot2$.",
          "bn": "প্রতিটির 2টি বিকল্প, তাই $2\\cdot2\\cdot2$ গুণ করো।"
        }
      ],
      "example": {
        "en": "For 2 free cells the count is $2^2=4$: WW, WB, BW, BB.",
        "bn": "2টি স্বাধীন ঘরে গণনা $2^2=4$: WW, WB, BW, BB।"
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
            "en": "One choice does not restrict the next.",
            "bn": "একটি নির্বাচন পরেরটিকে সীমাবদ্ধ করে না।"
          },
          "example": {
            "en": "Choosing a shirt and shoes.",
            "bn": "শার্ট ও জুতা বাছাই।"
          }
        },
        {
          "term": {
            "en": "Power rule",
            "bn": "ঘাতের নিয়ম"
          },
          "meaning": {
            "en": "$k$ independent choices with $m$ options each give $m^k$ ways.",
            "bn": "$k$টি স্বাধীন নির্বাচনে প্রতিটির $m$ বিকল্প হলে $m^k$ উপায়।"
          },
          "example": {
            "en": "3 coins: $2^3=8$.",
            "bn": "3টি কয়েন: $2^3=8$।"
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
            "en": "The first and last cells are black, so only the 3 middle cells vary.",
            "bn": "প্রথম ও শেষ ঘর কালো, তাই কেবল মাঝের 3টি ঘর বদলায়।"
          },
          "example": {
            "en": "B _ _ _ B.",
            "bn": "B _ _ _ B।"
          }
        },
        {
          "title": {
            "en": "Count each middle cell",
            "bn": "প্রতিটি মাঝের ঘর গোনো"
          },
          "body": {
            "en": "Each middle cell has 2 possibilities: white or black.",
            "bn": "প্রতিটি মাঝের ঘরে 2টি সম্ভাবনা: সাদা বা কালো।"
          },
          "example": {
            "en": "Cell 2: W/B.",
            "bn": "ঘর 2: W/B।"
          }
        },
        {
          "title": {
            "en": "Multiply",
            "bn": "গুণ করো"
          },
          "body": {
            "en": "Three independent cells give $2\\cdot2\\cdot2=2^3=8$ colourings.",
            "bn": "তিনটি স্বাধীন ঘর দেয় $2\\cdot2\\cdot2=2^3=8$টি রঙকরণ।"
          },
          "example": {
            "en": "8.",
            "bn": "8।"
          }
        }
      ],
      "traps": [
        {
          "en": "Multiplying by 2 for the fixed end cells.",
          "bn": "নির্ধারিত প্রান্তের ঘরের জন্য 2 দিয়ে গুণ করা।"
        },
        {
          "en": "Counting the ends as free.",
          "bn": "প্রান্তকে স্বাধীন গোনা।"
        }
      ],
      "checks": [
        {
          "q": {
            "en": "How many middle cells are free?",
            "bn": "কতটি মাঝের ঘর স্বাধীন?"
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
            "en": "Cells 2,3,4 — three.",
            "bn": "ঘর 2,3,4 — তিনটি।"
          }
        }
      ],
      "formal": {
        "en": "$2^3=8$ colourings.",
        "bn": "$2^3=8$টি রঙকরণ।"
      }
    },
    "hints": [
      {
        "en": "Which cells are fixed?",
        "bn": "কোন ঘরগুলো নির্ধারিত?"
      },
      {
        "en": "How many cells remain free?",
        "bn": "কতটি ঘর স্বাধীন থাকে?"
      },
      {
        "en": "How many options does each free cell have?",
        "bn": "প্রতিটি স্বাধীন ঘরে কতটি বিকল্প?"
      },
      {
        "en": "Multiply the options.",
        "bn": "বিকল্পগুলো গুণ করো।"
      }
    ],
    "solution": {
      "steps": [
        {
          "title": {
            "en": "Fixed ends",
            "bn": "প্রান্ত নির্ধারিত"
          },
          "body": {
            "en": "First and last are black.",
            "bn": "প্রথম ও শেষ কালো।"
          }
        },
        {
          "title": {
            "en": "Free middle",
            "bn": "স্বাধীন মাঝ"
          },
          "body": {
            "en": "3 middle cells.",
            "bn": "3টি মাঝের ঘর।"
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
        "en": "Only the 3 middle cells are free, each with 2 choices: $2^3=8$.",
        "bn": "কেবল মাঝের 3টি ঘর স্বাধীন, প্রতিটির 2টি নির্বাচন: $2^3=8$।"
      }
    },
    "pitfalls": [
      {
        "en": "Multiplying choices for the fixed cells.",
        "bn": "নির্ধারিত ঘরের বিকল্প গুণ করা।"
      }
    ],
    "verified": true
  },
  {
    "id": "khulna-jr-5",
    "year": 2026,
    "roundId": "khulna",
    "problemNo": 5,
    "category": "Junior",
    "difficulty": 3,
    "minutes": 8,
    "topics": [
      "combinatorics",
      "geometry"
    ],
    "statement": {
      "en": "On a standard $3\\times3$ Android pattern lock grid the centre point is disabled. A pattern connects at least $4$ points, uses no point twice, and may connect only points that are directly adjacent horizontally or vertically. How many valid patterns are there?",
      "bn": "সাধারণ $3\\times3$ অ্যান্ড্রয়েড প্যাটার্ন লক গ্রিডে ঠিক মাঝের বিন্দুটি নিষ্ক্রিয়। একটি প্যাটার্নে কমপক্ষে $4$টি বিন্দু যুক্ত হয়, কোনো বিন্দু একবারের বেশি ব্যবহৃত হয় না, এবং কেবল অনুভূমিক বা উল্লম্বভাবে পাশাপাশি থাকা বিন্দু যুক্ত করা যায়। কতটি বৈধ প্যাটার্ন আছে?"
    },
    "answer": {
      "value": "80",
      "note": {
        "en": "The 8 usable points form a cycle. For each length 4 to 8 there are $8\\cdot2=16$ simple paths, so $5\\cdot16=80$.",
        "bn": "ব্যবহারযোগ্য 8টি বিন্দু একটি চক্র গঠন করে। 4 থেকে 8 দৈর্ঘ্যের প্রতিটির জন্য $8\\cdot2=16$টি সরল পথ, তাই $5\\cdot16=80$।"
      }
    },
    "concept": {
      "title": {
        "en": "Patterns are simple paths on an 8-cycle",
        "bn": "প্যাটার্ন হলো 8-চক্রের সরল পথ"
      },
      "intro": {
        "en": "Draw which points are adjacent. The usable points form one loop, and a pattern is a walk along that loop without repeating a point.",
        "bn": "কোন বিন্দুগুলো পাশাপাশি তা আঁকো। ব্যবহারযোগ্য বিন্দুগুলো একটি লুপ গঠন করে, আর প্যাটার্ন হলো সেই লুপ ধরে বিন্দু নাপুনরাবৃত্তি করে হাঁটা।"
      },
      "points": [
        {
          "en": "With the centre disabled, the remaining 8 points form a single cycle (the perimeter).",
          "bn": "মাঝের বিন্দু নিষ্ক্রিয় থাকলে বাকি 8টি বিন্দু একটি চক্র (পরিধি) গঠন করে।"
        },
        {
          "en": "A valid pattern is a simple path with 4 to 8 vertices.",
          "bn": "বৈধ প্যাটার্ন হলো 4 থেকে 8টি শীর্ষবিন্দুর সরল পথ।"
        },
        {
          "en": "For each length, 8 starting points and 2 directions give 16 paths.",
          "bn": "প্রতিটি দৈর্ঘ্যে 8টি শুরু ও 2টি দিক মিলে 16টি পথ।"
        }
      ],
      "example": {
        "en": "Length 4: start anywhere, go clockwise or anticlockwise for 3 steps — $8\\cdot2=16$ patterns.",
        "bn": "দৈর্ঘ্য 4: যেকোনো বিন্দু থেকে ঘড়ির কাঁটার দিকে বা বিপরীতে 3 ধাপ — $8\\cdot2=16$টি প্যাটার্ন।"
      },
      "depth": 2,
      "prereq": [
        {
          "en": "Counting paths",
          "bn": "পথ গণনা"
        }
      ],
      "terms": [
        {
          "term": {
            "en": "Cycle",
            "bn": "চক্র"
          },
          "meaning": {
            "en": "A closed loop of vertices where each is joined to two neighbours.",
            "bn": "শীর্ষবিন্দুর বদ্ধ লুপ, প্রতিটি দুই প্রতিবেশীর সাথে যুক্ত।"
          },
          "example": {
            "en": "A square is a 4-cycle.",
            "bn": "বর্গ একটি 4-চক্র।"
          }
        },
        {
          "term": {
            "en": "Simple path",
            "bn": "সরল পথ"
          },
          "meaning": {
            "en": "A walk that never repeats a vertex.",
            "bn": "যে পথ কোনো শীর্ষবিন্দু পুনরাবৃত্তি করে না।"
          },
          "example": {
            "en": "Around a square: A-B-C.",
            "bn": "বর্গের চারপাশে: A-B-C।"
          }
        }
      ],
      "lesson": [
        {
          "title": {
            "en": "Draw the adjacency",
            "bn": "পাশাপাশি সম্পর্ক আঁকো"
          },
          "body": {
            "en": "Removing the centre leaves 8 points; orthogonal adjacency joins them into one cycle of length 8.",
            "bn": "মাঝ বাদ দিলে 8টি বিন্দু থাকে; অনুভূমিক/উল্লম্ব সম্পর্কে তারা দৈর্ঘ্য 8-এর এক চক্র হয়।"
          },
          "example": {
            "en": "Top-left → top-middle → top-right → middle-right → …",
            "bn": "উপর-বাম → উপর-মধ্য → উপর-ডান → ডান-মধ্য → …"
          }
        },
        {
          "title": {
            "en": "Translate to paths",
            "bn": "পথে অনুবাদ করো"
          },
          "body": {
            "en": "A pattern is a simple path with 4,5,6,7 or 8 vertices.",
            "bn": "প্যাটার্ন হলো 4,5,6,7 বা 8 শীর্ষবিন্দুর সরল পথ।"
          },
          "example": {
            "en": "A 4-point pattern uses 4 vertices.",
            "bn": "4-বিন্দু প্যাটার্নে 4টি শীর্ষবিন্দু।"
          }
        },
        {
          "title": {
            "en": "Count each length",
            "bn": "প্রতিটি দৈর্ঘ্য গোনো"
          },
          "body": {
            "en": "Each length has $8\\cdot2=16$ paths (no wrap-around issue until length 8, where the two directions still differ). Total $5\\cdot16=80$.",
            "bn": "প্রতিটি দৈর্ঘ্যে $8\\cdot2=16$টি পথ (দৈর্ঘ্য 8-এও দুই দিক আলাদা)। মোট $5\\cdot16=80$।"
          },
          "example": {
            "en": "$16+16+16+16+16=80$.",
            "bn": "$16+16+16+16+16=80$।"
          }
        }
      ],
      "traps": [
        {
          "en": "Allowing diagonal moves — only orthogonal adjacency is permitted.",
          "bn": "কর্ণ বরাবর চলা — কেবল অনুভূমিক/উল্লম্ব অনুমোদিত।"
        },
        {
          "en": "Forgetting patterns of length 8.",
          "bn": "দৈর্ঘ্য 8-এর প্যাটার্ন ভুলে যাওয়া।"
        }
      ],
      "checks": [
        {
          "q": {
            "en": "How many simple paths of a fixed length 4–8 exist on the cycle?",
            "bn": "চক্রে নির্দিষ্ট দৈর্ঘ্য 4–8-এর কতটি সরল পথ আছে?"
          },
          "options": [
            {
              "en": "16",
              "bn": "16"
            },
            {
              "en": "8",
              "bn": "8"
            },
            {
              "en": "32",
              "bn": "32"
            }
          ],
          "answer": 0,
          "explain": {
            "en": "8 starts × 2 directions = 16.",
            "bn": "8 শুরু × 2 দিক = 16।"
          }
        }
      ],
      "formal": {
        "en": "$5\\cdot8\\cdot2=80$.",
        "bn": "$5\\cdot8\\cdot2=80$।"
      }
    },
    "hints": [
      {
        "en": "Which points remain usable, and how are they adjacent?",
        "bn": "কোন বিন্দু ব্যবহারযোগ্য, আর কীভাবে পাশাপাশি?"
      },
      {
        "en": "What shape does the adjacency graph have?",
        "bn": "পাশাপাশি গ্রাফের আকৃতি কী?"
      },
      {
        "en": "A pattern is what kind of object in that graph?",
        "bn": "প্যাটার্ন সেই গ্রাফে কোন ধরনের বস্তু?"
      },
      {
        "en": "Count paths of lengths 4 through 8.",
        "bn": "4 থেকে 8 দৈর্ঘ্যের পথ গোনো।"
      }
    ],
    "solution": {
      "steps": [
        {
          "title": {
            "en": "Remove the centre",
            "bn": "মাঝ বাদ দাও"
          },
          "body": {
            "en": "8 points remain.",
            "bn": "8টি বিন্দু থাকে।"
          }
        },
        {
          "title": {
            "en": "Find the loop",
            "bn": "লুপ খুঁজে বের করো"
          },
          "body": {
            "en": "They form an 8-cycle.",
            "bn": "তারা 8-চক্র গঠন করে।"
          }
        },
        {
          "title": {
            "en": "Count paths",
            "bn": "পথ গোনো"
          },
          "body": {
            "en": "$5\\cdot8\\cdot2=80$.",
            "bn": "$5\\cdot8\\cdot2=80$।"
          }
        }
      ],
      "finalAnswer": {
        "en": "The 8 usable points form a cycle. For each length 4 to 8 there are $8\\cdot2=16$ simple paths, so $5\\cdot16=80$.",
        "bn": "ব্যবহারযোগ্য 8টি বিন্দু একটি চক্র গঠন করে। 4 থেকে 8 দৈর্ঘ্যের প্রতিটির জন্য $8\\cdot2=16$টি সরল পথ, তাই $5\\cdot16=80$।"
      }
    },
    "pitfalls": [
      {
        "en": "Including diagonal connections.",
        "bn": "কর্ণ সংযোগ অন্তর্ভুক্ত করা।"
      }
    ],
    "verified": true
  },
  {
    "id": "khulna-jr-6",
    "year": 2026,
    "roundId": "khulna",
    "problemNo": 6,
    "category": "Junior",
    "difficulty": 2,
    "minutes": 6,
    "topics": [
      "geometry"
    ],
    "statement": {
      "en": "Let $\\triangle ABC$ be a triangle. A second triangle $\\triangle PQR$ is built with side lengths exactly equal to the lengths of the medians of $\\triangle ABC$. If the area of $\\triangle PQR$ is $54$, what is the area of $\\triangle ABC$?",
      "bn": "ধরি $\\triangle ABC$ একটি ত্রিভুজ। একটি নতুন ত্রিভুজ $\\triangle PQR$ তৈরি করা হলো যার বাহুর দৈর্ঘ্য মূল $\\triangle ABC$-এর মধ্যমাগুলোর দৈর্ঘ্যের সমান। যদি এই মধ্যমা-ত্রিভুজ $\\triangle PQR$-এর ক্ষেত্রফল $54$ হয়, তবে মূল $\\triangle ABC$-এর ক্ষেত্রফল কত?"
    },
    "answer": {
      "value": "72",
      "note": {
        "en": "The median triangle has area $\\frac34$ of the original, so $54=\\frac34\\cdot[ABC]$ and $[ABC]=72$.",
        "bn": "মধ্যমা-ত্রিভুজের ক্ষেত্রফল মূল ত্রিভুজের $\\frac34$, তাই $54=\\frac34\\cdot[ABC]$ এবং $[ABC]=72$।"
      }
    },
    "concept": {
      "title": {
        "en": "The median triangle has three-quarters of the area",
        "bn": "মধ্যমা-ত্রিভুজের ক্ষেত্রফল মূলের তিন-চতুর্থাংশ"
      },
      "intro": {
        "en": "Joining the medians in a new triangle always shrinks the area by the same factor, no matter the shape of the original triangle.",
        "bn": "মধ্যমাগুলো দিয়ে নতুন ত্রিভুজ বানালে মূল ত্রিভুজের আকৃতি যাই হোক, ক্ষেত্রফল একই অনুপাতে কমে।"
      },
      "points": [
        {
          "en": "A median joins a vertex to the midpoint of the opposite side.",
          "bn": "মধ্যমা শীর্ষবিন্দুকে বিপরীত বাহুর মধ্যবিন্দুর সাথে যুক্ত করে।"
        },
        {
          "en": "The triangle whose sides are the three medians has area $\\frac34$ of the original.",
          "bn": "তিন মধ্যমাকে বাহু ধরে গঠিত ত্রিভুজের ক্ষেত্রফল মূলের $\\frac34$।"
        },
        {
          "en": "So original area $=\\frac43\\times$ median-triangle area.",
          "bn": "তাই মূল ক্ষেত্রফল $=\\frac43\\times$ মধ্যমা-ত্রিভুজের ক্ষেত্রফল।"
        }
      ],
      "example": {
        "en": "A $3$-$4$-$5$ triangle has area 6; its median triangle has area $\\frac34\\cdot6=4.5$.",
        "bn": "$3$-$4$-$5$ ত্রিভুজের ক্ষেত্রফল 6; এর মধ্যমা-ত্রিভুজের ক্ষেত্রফল $\\frac34\\cdot6=4.5$।"
      },
      "depth": 2,
      "prereq": [
        {
          "en": "Medians",
          "bn": "মধ্যমা"
        },
        {
          "en": "Area",
          "bn": "ক্ষেত্রফল"
        }
      ],
      "terms": [
        {
          "term": {
            "en": "Median",
            "bn": "মধ্যমা"
          },
          "meaning": {
            "en": "Segment from a vertex to the midpoint of the opposite side.",
            "bn": "শীর্ষবিন্দু থেকে বিপরীত বাহুর মধ্যবিন্দু পর্যন্ত রেখাংশ।"
          },
          "example": {
            "en": "$m_a=\\frac12\\sqrt{2b^2+2c^2-a^2}$.",
            "bn": "$m_a=\\frac12\\sqrt{2b^2+2c^2-a^2}$।"
          }
        },
        {
          "term": {
            "en": "Median triangle",
            "bn": "মধ্যমা-ত্রিভুজ"
          },
          "meaning": {
            "en": "Triangle whose three sides equal the three medians.",
            "bn": "যার তিন বাহু তিন মধ্যমার সমান।"
          },
          "example": {
            "en": "Area $=\\frac34[ABC]$.",
            "bn": "ক্ষেত্রফল $=\\frac34[ABC]$।"
          }
        }
      ],
      "lesson": [
        {
          "title": {
            "en": "Know the median length",
            "bn": "মধ্যমার দৈর্ঘ্য জানো"
          },
          "body": {
            "en": "By Apollonius, $m_a=\\frac12\\sqrt{2b^2+2c^2-a^2}$, and similarly for $m_b,m_c$.",
            "bn": "অ্যাপোলোনিয়াস অনুযায়ী $m_a=\\frac12\\sqrt{2b^2+2c^2-a^2}$, এবং $m_b,m_c$-এর জন্য অনুরূপ।"
          },
          "example": {
            "en": "For $a=3,b=4,c=5$: $m_a=\\frac12\\sqrt{73}$.",
            "bn": "$a=3,b=4,c=5$-এর জন্য $m_a=\\frac12\\sqrt{73}$।"
          }
        },
        {
          "title": {
            "en": "Use the fixed area ratio",
            "bn": "নির্দিষ্ট ক্ষেত্রফল অনুপাত ব্যবহার করো"
          },
          "body": {
            "en": "The median triangle always has $\\frac34$ of the original area (this follows by bisecting and comparing triangles).",
            "bn": "মধ্যমা-ত্রিভুজের ক্ষেত্রফল সর্বদা মূলের $\\frac34$ (দ্বিখণ্ডন করে ত্রিভুজ তুলনা করলে পাওয়া যায়)।"
          },
          "example": {
            "en": "$[PQR]=\\frac34[ABC]$.",
            "bn": "$[PQR]=\\frac34[ABC]$।"
          }
        },
        {
          "title": {
            "en": "Solve for the original",
            "bn": "মূলের জন্য সমাধান করো"
          },
          "body": {
            "en": "$54=\\frac34[ABC]$, so $[ABC]=54\\cdot\\frac43=72$.",
            "bn": "$54=\\frac34[ABC]$, তাই $[ABC]=54\\cdot\\frac43=72$।"
          },
          "example": {
            "en": "72.",
            "bn": "72।"
          }
        }
      ],
      "traps": [
        {
          "en": "Multiplying by $\\frac34$ instead of dividing.",
          "bn": "$\\frac34$ দিয়ে ভাগের বদলে গুণ করা।"
        },
        {
          "en": "Trying to find the side lengths — the ratio alone is enough.",
          "bn": "বাহুর দৈর্ঘ্য খোঁজার চেষ্টা — অনুপাতই যথেষ্ট।"
        }
      ],
      "checks": [
        {
          "q": {
            "en": "The median triangle's area is what fraction of the original?",
            "bn": "মধ্যমা-ত্রিভুজের ক্ষেত্রফল মূলের কত ভগ্নাংশ?"
          },
          "options": [
            {
              "en": "$\\frac34$",
              "bn": "$\\frac34$"
            },
            {
              "en": "$\\frac23$",
              "bn": "$\\frac23$"
            },
            {
              "en": "$\\frac12$",
              "bn": "$\\frac12$"
            }
          ],
          "answer": 0,
          "explain": {
            "en": "It is always three-quarters.",
            "bn": "এটি সর্বদা তিন-চতুর্থাংশ।"
          }
        }
      ],
      "formal": {
        "en": "$[PQR]=\\frac34[ABC]$, so $[ABC]=54\\cdot\\frac43=72$.",
        "bn": "$[PQR]=\\frac34[ABC]$, তাই $[ABC]=54\\cdot\\frac43=72$।"
      }
    },
    "hints": [
      {
        "en": "What is a median?",
        "bn": "মধ্যমা কী?"
      },
      {
        "en": "Is there a fixed ratio between the area of the median triangle and the original?",
        "bn": "মধ্যমা-ত্রিভুজ ও মূল ত্রিভুজের ক্ষেত্রফলের মধ্যে নির্দিষ্ট অনুপাত আছে কি?"
      },
      {
        "en": "If the median triangle is $\\frac34$ of the original, what equation links 54 and the original area?",
        "bn": "মধ্যমা-ত্রিভুজ মূলের $\\frac34$ হলে 54 ও মূল ক্ষেত্রফলের মধ্যে কী সমীকরণ?"
      },
      {
        "en": "Solve $54=\\frac34 A$.",
        "bn": "$54=\\frac34 A$ সমাধান করো।"
      }
    ],
    "solution": {
      "steps": [
        {
          "title": {
            "en": "Median ratio",
            "bn": "মধ্যমার অনুপাত"
          },
          "body": {
            "en": "$[PQR]=\\frac34[ABC]$.",
            "bn": "$[PQR]=\\frac34[ABC]$।"
          }
        },
        {
          "title": {
            "en": "Set up",
            "bn": "সমীকরণ সাজাও"
          },
          "body": {
            "en": "$54=\\frac34[ABC]$.",
            "bn": "$54=\\frac34[ABC]$।"
          }
        },
        {
          "title": {
            "en": "Solve",
            "bn": "সমাধান"
          },
          "body": {
            "en": "$[ABC]=72$.",
            "bn": "$[ABC]=72$।"
          }
        }
      ],
      "finalAnswer": {
        "en": "The median triangle has area $\\frac34$ of the original, so $54=\\frac34\\cdot[ABC]$ and $[ABC]=72$.",
        "bn": "মধ্যমা-ত্রিভুজের ক্ষেত্রফল মূল ত্রিভুজের $\\frac34$, তাই $54=\\frac34\\cdot[ABC]$ এবং $[ABC]=72$।"
      }
    },
    "pitfalls": [
      {
        "en": "Using $\\frac43$ in the wrong direction.",
        "bn": "$\\frac43$ উল্টো দিকে ব্যবহার।"
      }
    ],
    "verified": true,
    "related": [
      "national-hs-6"
    ]
  },
  {
    "id": "khulna-jr-7",
    "year": 2026,
    "roundId": "khulna",
    "problemNo": 7,
    "category": "Junior",
    "difficulty": 3,
    "minutes": 9,
    "topics": [
      "geometry",
      "functions"
    ],
    "statement": {
      "en": "A clock has a square face of side $2R$. Its elastic hands extend and shrink so their tips always lie on the square's perimeter. The minute hand shades the region it sweeps inside the square, while the hour hand follows and erases it. Starting at 12:00, the shaded area at 12:30 is $R^2(1+\\frac{\\sqrt{a}}{b})$ with $a,b$ coprime. Find $a+b$.",
      "bn": "একটি ঘড়ির ডায়াল বর্গাকার, প্রতিটি বাহুর দৈর্ঘ্য $2R$। এর স্থিতিস্থাপক কাঁটাগুলো ছোট-বড় হয় যেন তাদের মাথা সর্বদা বর্গক্ষেত্রের সীমানা স্পর্শ করে। মিনিটের কাঁটা ভেতরের যে অংশ অতিক্রম করে তা ছায়াযুক্ত করে, পিছনের ঘণ্টার কাঁটা তা মুছে ফেলে। 12:00-তে শুরু করলে 12:30-এ ছায়াযুক্ত অংশের ক্ষেত্রফল $R^2(1+\\frac{\\sqrt{a}}{b})$, যেখানে $a,b$ সহমৌল। $a+b$ কত?"
    },
    "answer": {
      "value": "5",
      "note": {
        "en": "Minute sweep over 180° is half the square, $2R^2$. Hour sweep over 15° is $R^2(1-\\frac{\\sqrt3}{2})$. Difference $=R^2(1+\\frac{\\sqrt3}{2})$, so $a+b=3+2=5$.",
        "bn": "180°-এ মিনিটের ঝাড়ু বর্গের অর্ধেক, $2R^2$। 15°-এ ঘণ্টার ঝাড়ু $R^2(1-\\frac{\\sqrt3}{2})$। পার্থক্য $=R^2(1+\\frac{\\sqrt3}{2})$, তাই $a+b=3+2=5$।"
      }
    },
    "concept": {
      "title": {
        "en": "Sweeping area inside a square",
        "bn": "বর্গের ভেতরে ঝাড়ু দেওয়ার ক্ষেত্রফল"
      },
      "intro": {
        "en": "A hand of length $r(θ)$ sweeping through a small angle $dθ$ covers $\\frac12 r(θ)^2dθ$. Inside a square the length to the boundary changes with the angle.",
        "bn": "$r(θ)$ দৈর্ঘ্যের কাঁটা ছোট কোণ $dθ$ ঘুরলে $\\frac12 r(θ)^2dθ$ ঢাকে। বর্গের ভেতরে সীমানা পর্যন্ত দৈর্ঘ্য কোণের সাথে বদলায়।"
      },
      "points": [
        {
          "en": "Distance from the centre to the square side in direction $θ$ is $r(θ)=\\frac{R}{\\max(|\\cosθ|,|\\sinθ|)}$.",
          "bn": "কেন্দ্র থেকে $θ$ দিকে বর্গের বাহু পর্যন্ত দূরত্ব $r(θ)=\\frac{R}{\\max(|\\cosθ|,|\\sinθ|)}$।"
        },
        {
          "en": "Swept area between angles $α$ and $β$ is $\\frac12\\int_α^β r(θ)^2dθ$.",
          "bn": "$α$ ও $β$ কোণের মধ্যে ঝাড়ুর ক্ষেত্রফল $\\frac12\\int_α^β r(θ)^2dθ$।"
        },
        {
          "en": "Minute hand: 180° covers the right half, area $2R^2$. Hour hand: 15° near the top, area $R^2(1-\\frac{\\sqrt3}{2})$.",
          "bn": "মিনিটের কাঁটা: 180° ডান অর্ধেক ঢাকে, ক্ষেত্রফল $2R^2$। ঘণ্টার কাঁটা: উপরের দিকে 15°, ক্ষেত্রফল $R^2(1-\\frac{\\sqrt3}{2})$।"
        }
      ],
      "example": {
        "en": "At $45^\\circ$, $r=R\\sqrt2$, and the 45° wedge has area $\\frac12R^2\\tan45^\\circ=\\frac{R^2}{2}$.",
        "bn": "$45^\\circ$-এ $r=R\\sqrt2$, এবং 45° ওয়েজের ক্ষেত্রফল $\\frac12R^2\\tan45^\\circ=\\frac{R^2}{2}$।"
      },
      "depth": 2,
      "prereq": [
        {
          "en": "Area of a sector",
          "bn": "সেক্টরের ক্ষেত্রফল"
        },
        {
          "en": "Trigonometry",
          "bn": "ত্রিকোণমিতি"
        }
      ],
      "terms": [
        {
          "term": {
            "en": "Swept area",
            "bn": "ঝাড়ুর ক্ষেত্রফল"
          },
          "meaning": {
            "en": "Area covered by a rotating segment.",
            "bn": "ঘূর্ণায়মান রেখাংশ যে ক্ষেত্রফল ঢাকে।"
          },
          "example": {
            "en": "$\\frac12r^2θ$ for constant $r$.",
            "bn": "ধ্রুব $r$-এ $\\frac12r^2θ$।"
          }
        },
        {
          "term": {
            "en": "Radius to a square side",
            "bn": "বর্গের বাহু পর্যন্ত ব্যাসার্ধ"
          },
          "meaning": {
            "en": "Distance from centre to the boundary along a direction.",
            "bn": "কেন্দ্র থেকে নির্দিষ্ট দিকে সীমানা পর্যন্ত দূরত্ব।"
          },
          "example": {
            "en": "$r(0)=R$, $r(45°)=R\\sqrt2$.",
            "bn": "$r(0)=R$, $r(45°)=R\\sqrt2$।"
          }
        }
      ],
      "lesson": [
        {
          "title": {
            "en": "Write the area element",
            "bn": "ক্ষেত্রফল উপাদান লেখো"
          },
          "body": {
            "en": "A tiny rotation $dθ$ sweeps $\\frac12r(θ)^2dθ$, with $r(θ)=R/\\max(|\\cosθ|,|\\sinθ|)$.",
            "bn": "ছোট ঘূর্ণন $dθ$ ঝাড়ু দেয় $\\frac12r(θ)^2dθ$, যেখানে $r(θ)=R/\\max(|\\cosθ|,|\\sinθ|)$।"
          },
          "example": {
            "en": "At $θ=0$: $r=R$.",
            "bn": "$θ=0$-এ: $r=R$।"
          }
        },
        {
          "title": {
            "en": "Minute hand covers half the square",
            "bn": "মিনিটের কাঁটা বর্গের অর্ধেক ঢাকে"
          },
          "body": {
            "en": "From 12 to 6 the minute hand sweeps exactly the right half of the square: area $\\frac{(2R)^2}{2}=2R^2$.",
            "bn": "12 থেকে 6 পর্যন্ত মিনিটের কাঁটা বর্গের ঠিক ডান অর্ধেক ঝাড়ু দেয়: ক্ষেত্রফল $\\frac{(2R)^2}{2}=2R^2$।"
          },
          "example": {
            "en": "$2R^2$.",
            "bn": "$2R^2$।"
          }
        },
        {
          "title": {
            "en": "Subtract the hour hand's sweep",
            "bn": "ঘণ্টার কাঁটার ঝাড়ু বিয়োগ করো"
          },
          "body": {
            "en": "The hour hand moves $15^\\circ$, sweeping $\\frac12\\int_{75^\\circ}^{90^\\circ}R^2\\csc^2θ\\dθ=R^2(1-\\frac{\\sqrt3}{2})$. Shaded $=2R^2-R^2(1-\\frac{\\sqrt3}{2})=R^2(1+\\frac{\\sqrt3}{2})$, so $a+b=5$.",
            "bn": "ঘণ্টার কাঁটা $15°$ ঘোরে, ঝাড়ু $\\frac12\\int_{75^\\circ}^{90^\\circ}R^2\\csc^2θ\\dθ=R^2(1-\\frac{\\sqrt3}{2})$। ছায়া $=2R^2-R^2(1-\\frac{\\sqrt3}{2})=R^2(1+\\frac{\\sqrt3}{2})$, তাই $a+b=5$।"
          },
          "example": {
            "en": "$3+2=5$.",
            "bn": "$3+2=5$।"
          }
        }
      ],
      "traps": [
        {
          "en": "Using $πR^2$ as if the face were circular.",
          "bn": "মুখ বৃত্তাকার ধরে $πR^2$ ব্যবহার।"
        },
        {
          "en": "Forgetting to subtract the hour hand's 15° sweep.",
          "bn": "ঘণ্টার কাঁটার 15° ঝাড়ু বিয়োগ ভুলে যাওয়া।"
        }
      ],
      "checks": [
        {
          "q": {
            "en": "What is $\\cot75^\\circ$?",
            "bn": "$\\cot75^\\circ$ কত?"
          },
          "options": [
            {
              "en": "$2-\\sqrt3$",
              "bn": "$2-\\sqrt3$"
            },
            {
              "en": "$2+\\sqrt3$",
              "bn": "$2+\\sqrt3$"
            },
            {
              "en": "$\\sqrt3$",
              "bn": "$\\sqrt3$"
            }
          ],
          "answer": 0,
          "explain": {
            "en": "$\\cot75^\\circ=2-\\sqrt3$.",
            "bn": "$\\cot75^\\circ=2-\\sqrt3$।"
          }
        }
      ],
      "formal": {
        "en": "Shaded $=2R^2-R^2(1-\\frac{\\sqrt3}{2})=R^2(1+\\frac{\\sqrt3}{2})$.",
        "bn": "ছায়া $=2R^2-R^2(1-\\frac{\\sqrt3}{2})=R^2(1+\\frac{\\sqrt3}{2})$।"
      }
    },
    "hints": [
      {
        "en": "What area does a hand sweep in a small angle?",
        "bn": "ছোট কোণে কাঁটা কত ক্ষেত্রফল ঝাড়ু দেয়?"
      },
      {
        "en": "How far is the square boundary from the centre in direction θ?",
        "bn": "θ দিকে বর্গের সীমানা কেন্দ্র থেকে কত দূরে?"
      },
      {
        "en": "What fraction of the square does the minute hand cover from 12:00 to 12:30?",
        "bn": "12:00 থেকে 12:30-এ মিনিটের কাঁটা বর্গের কত অংশ ঢাকে?"
      },
      {
        "en": "How far does the hour hand turn in 30 minutes, and what area does it erase?",
        "bn": "30 মিনিটে ঘণ্টার কাঁটা কত ঘোরে, আর কত ক্ষেত্রফল মোছে?"
      }
    ],
    "solution": {
      "steps": [
        {
          "title": {
            "en": "Area element",
            "bn": "ক্ষেত্রফল উপাদান"
          },
          "body": {
            "en": "$\\frac12r^2dθ$.",
            "bn": "$\\frac12r^2dθ$।"
          }
        },
        {
          "title": {
            "en": "Minute sweep",
            "bn": "মিনিটের ঝাড়ু"
          },
          "body": {
            "en": "Half the square $=2R^2$.",
            "bn": "বর্গের অর্ধেক $=2R^2$।"
          }
        },
        {
          "title": {
            "en": "Hour sweep",
            "bn": "ঘণ্টার ঝাড়ু"
          },
          "body": {
            "en": "$15°$, area $R^2(1-\\frac{\\sqrt3}{2})$.",
            "bn": "$15°$, ক্ষেত্রফল $R^2(1-\\frac{\\sqrt3}{2})$।"
          }
        }
      ],
      "finalAnswer": {
        "en": "Minute sweep over 180° is half the square, $2R^2$. Hour sweep over 15° is $R^2(1-\\frac{\\sqrt3}{2})$. Difference $=R^2(1+\\frac{\\sqrt3}{2})$, so $a+b=3+2=5$.",
        "bn": "180°-এ মিনিটের ঝাড়ু বর্গের অর্ধেক, $2R^2$। 15°-এ ঘণ্টার ঝাড়ু $R^2(1-\\frac{\\sqrt3}{2})$। পার্থক্য $=R^2(1+\\frac{\\sqrt3}{2})$, তাই $a+b=3+2=5$।"
      }
    },
    "pitfalls": [
      {
        "en": "Treating the dial as a circle.",
        "bn": "ডায়ালকে বৃত্ত ধরা।"
      }
    ],
    "verified": true
  }
];
