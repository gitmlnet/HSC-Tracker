import type { ConceptBlock } from "./types";

export const conceptLessonsCg: Record<string, Partial<ConceptBlock>> = {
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
    "terms": [
      {
        "term": {
          "en": "Square of a sum",
          "bn": "যোগফলের বর্গ"
        },
        "meaning": {
          "en": "$(x+y+z)^2=x^2+y^2+z^2+2(xy+yz+zx)$: square each term, then add twice each pairwise product.",
          "bn": "$(x+y+z)^2=x^2+y^2+z^2+2(xy+yz+zx)$: প্রতিটি পদকে বর্গ করো, তারপর প্রতিটি জোড়া গুণফল দুইবার যোগ করো।"
        },
        "example": {
          "en": "$(1+2+3)^2=36$ and $1^2+2^2+3^2+2(1\\cdot2+2\\cdot3+3\\cdot1)=14+22=36$.",
          "bn": "$(1+2+3)^2=36$ এবং $1^2+2^2+3^2+2(1\\cdot2+2\\cdot3+3\\cdot1)=14+22=36$।"
        }
      },
      {
        "term": {
          "en": "Pairwise products",
          "bn": "জোড়া গুণফল"
        },
        "meaning": {
          "en": "$xy+yz+zx$: multiply each pair of the three numbers and add.",
          "bn": "$xy+yz+zx$: তিনটি সংখ্যার প্রতিটি জোড়া গুণ করে যোগ করো।"
        },
        "example": {
          "en": "For $5,6,7$: $30+42+35=107$.",
          "bn": "$5,6,7$-এর জন্য: $30+42+35=107$।"
        }
      }
    ],
    "lesson": [
      {
        "title": {
          "en": "Name what is given and what is wanted",
          "bn": "দেওয়া ও চাওয়া চিহ্নিত করো"
        },
        "body": {
          "en": "You are given the sum $S=x+y+z=18$ and the pairwise sum $P=xy+yz+zx=107$. You want $Q=x^2+y^2+z^2$.",
          "bn": "দেওয়া আছে যোগফল $S=x+y+z=18$ ও জোড়া যোগফল $P=xy+yz+zx=107$। চাই $Q=x^2+y^2+z^2$।"
        },
        "example": {
          "en": "$S=18$, $P=107$, find $Q$.",
          "bn": "$S=18$, $P=107$, $Q$ বের করো।"
        }
      },
      {
        "title": {
          "en": "Use the one identity that links them",
          "bn": "যে অভেদটি এদের যুক্ত করে তা ব্যবহার করো"
        },
        "body": {
          "en": "Expand the square: $(x+y+z)^2=x^2+y^2+z^2+2(xy+yz+zx)$, i.e. $S^2=Q+2P$.",
          "bn": "বর্গটি বিস্তার করো: $(x+y+z)^2=x^2+y^2+z^2+2(xy+yz+zx)$, অর্থাৎ $S^2=Q+2P$।"
        },
        "example": {
          "en": "For $1,2,3$: $36=14+2\\cdot11$.",
          "bn": "$1,2,3$-এর জন্য: $36=14+2\\cdot11$।"
        }
      },
      {
        "title": {
          "en": "Substitute the numbers",
          "bn": "সংখ্যাগুলো বসাও"
        },
        "body": {
          "en": "$18^2=Q+2\\cdot107$, so $324=Q+214$.",
          "bn": "$18^2=Q+2\\cdot107$, তাই $324=Q+214$।"
        },
        "example": {
          "en": "$324=Q+214$.",
          "bn": "$324=Q+214$।"
        }
      },
      {
        "title": {
          "en": "Solve and sanity-check",
          "bn": "সমাধান ও যাচাই"
        },
        "body": {
          "en": "$Q=324-214=110$. The triple $(5,6,7)$ has sum $18$ and pairwise sum $107$, and $25+36+49=110$.",
          "bn": "$Q=324-214=110$। $(5,6,7)$-এর যোগফল $18$, জোড়া যোগফল $107$, এবং $25+36+49=110$।"
        },
        "example": {
          "en": "$k=110$.",
          "bn": "$k=110$।"
        }
      }
    ],
    "traps": [
      {
        "en": "Forgetting the factor $2$ in $2(xy+yz+zx)$.",
        "bn": "$2(xy+yz+zx)$-এ $2$ ভুলে যাওয়া।"
      },
      {
        "en": "Trying to find $x,y,z$ one by one instead of using the identity.",
        "bn": "একটির পর একটি $x,y,z$ খোঁজা, অভেদ ব্যবহার না করা।"
      }
    ],
    "checks": [
      {
        "q": {
          "en": "If $x+y+z=10$ and $xy+yz+zx=20$, what is $x^2+y^2+z^2$?",
          "bn": "যদি $x+y+z=10$ ও $xy+yz+zx=20$ হয়, $x^2+y^2+z^2$ কত?"
        },
        "options": [
          {
            "en": "$60$",
            "bn": "$60$"
          },
          {
            "en": "$80$",
            "bn": "$80$"
          },
          {
            "en": "$40$",
            "bn": "$40$"
          }
        ],
        "answer": 0,
        "explain": {
          "en": "$10^2=Q+2\\cdot20$, so $Q=100-40=60$.",
          "bn": "$10^2=Q+2\\cdot20$, তাই $Q=100-40=60$।"
        }
      }
    ],
    "formal": {
      "en": "$(x+y+z)^2=x^2+y^2+z^2+2(xy+yz+zx)$, so $x^2+y^2+z^2=S^2-2P$.",
      "bn": "$(x+y+z)^2=x^2+y^2+z^2+2(xy+yz+zx)$, তাই $x^2+y^2+z^2=S^2-2P$।"
    }
  },
  "chattogram-hs-4": {
    "depth": 2,
    "prereq": [
      {
        "en": "Reciprocals",
        "bn": "অন্যোন্যক"
      },
      {
        "en": "Factor pairs",
        "bn": "উৎপাদক জোড়া"
      }
    ],
    "terms": [
      {
        "term": {
          "en": "Volume and surface area",
          "bn": "আয়তন ও পৃষ্ঠতল"
        },
        "meaning": {
          "en": "For a box $x\\times y\\times z$: volume $=xyz$; surface area $=2(xy+yz+zx)$.",
          "bn": "$x\\times y\\times z$ বাক্সের আয়তন $=xyz$; পৃষ্ঠতল $=2(xy+yz+zx)$।"
        },
        "example": {
          "en": "$3,4,5$: volume $60$, area $2(12+20+15)=94$.",
          "bn": "$3,4,5$: আয়তন $60$, পৃষ্ঠতল $2(12+20+15)=94$।"
        }
      },
      {
        "term": {
          "en": "Reciprocal equation",
          "bn": "অন্যোন্যক সমীকরণ"
        },
        "meaning": {
          "en": "Dividing $xyz=2(xy+yz+zx)$ by $xyz$ gives $\\frac1x+\\frac1y+\\frac1z=\\frac12$.",
          "bn": "$xyz=2(xy+yz+zx)$-কে $xyz$ দিয়ে ভাগ করলে $\\frac1x+\\frac1y+\\frac1z=\\frac12$।"
        },
        "example": {
          "en": "$3,7,42$: $\\frac13+\\frac17+\\frac1{42}=\\frac12$.",
          "bn": "$3,7,42$: $\\frac13+\\frac17+\\frac1{42}=\\frac12$।"
        }
      }
    ],
    "lesson": [
      {
        "title": {
          "en": "Translate the condition into an equation",
          "bn": "শর্তটিকে সমীকরণে লেখো"
        },
        "body": {
          "en": "“Volume equals surface area” means $xyz=2(xy+yz+zx)$.",
          "bn": "“আয়তন = পৃষ্ঠতল” মানে $xyz=2(xy+yz+zx)$।"
        },
        "example": {
          "en": "$xyz=2xy+2yz+2zx$.",
          "bn": "$xyz=2xy+2yz+2zx$।"
        }
      },
      {
        "title": {
          "en": "Divide by $xyz$",
          "bn": "$xyz$ দিয়ে ভাগ করো"
        },
        "body": {
          "en": "This turns the problem into reciprocals: $\\frac1x+\\frac1y+\\frac1z=\\frac12$.",
          "bn": "এতে সমস্যা অন্যোন্যকে বদলে যায়: $\\frac1x+\\frac1y+\\frac1z=\\frac12$।"
        },
        "example": {
          "en": "$\\frac1x+\\frac1y+\\frac1z=\\frac12$.",
          "bn": "$\\frac1x+\\frac1y+\\frac1z=\\frac12$।"
        }
      },
      {
        "title": {
          "en": "Bound the smallest side",
          "bn": "ক্ষুদ্রতম বাহু সীমিত করো"
        },
        "body": {
          "en": "With $x\\le y\\le z$: $\\frac3x\\ge\\frac12$, so $x\\le6$; and $\\frac1x<\\frac12$, so $x\\ge3$. Hence $x\\in\\{3,4,5,6\\}$.",
          "bn": "$x\\le y\\le z$ হলে: $\\frac3x\\ge\\frac12$, তাই $x\\le6$; আর $\\frac1x<\\frac12$, তাই $x\\ge3$। সুতরাং $x\\in\\{3,4,5,6\\}$।"
        },
        "example": {
          "en": "$x=2$ would give $\\frac32>\\frac12$ — impossible.",
          "bn": "$x=2$ হলে $\\frac32>\\frac12$ — অসম্ভব।"
        }
      },
      {
        "title": {
          "en": "Enumerate each $x$ and count",
          "bn": "প্রতিটি $x$-এর জন্য গণনা করো"
        },
        "body": {
          "en": "For each $x$, solve $\\frac1y+\\frac1z=\\frac12-\\frac1x$; the counts are $5+3+1+1=10$ boxes.",
          "bn": "প্রতিটি $x$-এর জন্য $\\frac1y+\\frac1z=\\frac12-\\frac1x$ সমাধান করো; সংখ্যা $5+3+1+1=10$টি বাক্স।"
        },
        "example": {
          "en": "$x=6$: only $(6,6,6)$ — one box.",
          "bn": "$x=6$: কেবল $(6,6,6)$ — একটি বাক্স।"
        }
      }
    ],
    "traps": [
      {
        "en": "Allowing $x=1$ or $x=2$ — the bounds rule them out.",
        "bn": "$x=1$ বা $x=2$ নেওয়া — সীমাতা বাদ দেয়।"
      },
      {
        "en": "Forgetting $x\\le y\\le z$, which would count the same box several times.",
        "bn": "$x\\le y\\le z$ ভুলে যাওয়া — একই বাক্স একাধিকবার গোনা হবে।"
      }
    ],
    "checks": [
      {
        "q": {
          "en": "For $x=6$, how many Perfect Boxes are there?",
          "bn": "$x=6$-এ কতগুলো পারফেক্ট বক্স?"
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
        "answer": 0,
        "explain": {
          "en": "Then $\\frac1y+\\frac1z=\\frac13$, forcing $y=z=6$: only $(6,6,6)$.",
          "bn": "তখন $\\frac1y+\\frac1z=\\frac13$, তাই $y=z=6$: কেবল $(6,6,6)$।"
        }
      }
    ],
    "formal": {
      "en": "$xyz=2(xy+yz+zx)\\iff\\frac1x+\\frac1y+\\frac1z=\\frac12$.",
      "bn": "$xyz=2(xy+yz+zx)\\iff\\frac1x+\\frac1y+\\frac1z=\\frac12$।"
    }
  },
  "chattogram-hs-5": {
    "depth": 2,
    "prereq": [
      {
        "en": "Remainders",
        "bn": "ভাগশেষ"
      },
      {
        "en": "Cycles",
        "bn": "চক্র"
      }
    ],
    "terms": [
      {
        "term": {
          "en": "Remainder mod 60",
          "bn": "60 দিয়ে ভাগশেষ"
        },
        "meaning": {
          "en": "After dividing by $60$, keep the rest; a remainder of $0$ means position $60$.",
          "bn": "$60$ দিয়ে ভাগ করার পর যা থাকে তা রাখো; ভাগশেষ $0$ মানে অবস্থান $60$।"
        },
        "example": {
          "en": "$81=60+21$, so $81$ becomes $21$.",
          "bn": "$81=60+21$, তাই $81$ হয় $21$।"
        }
      },
      {
        "term": {
          "en": "Orbit",
          "bn": "কক্ষপথ"
        },
        "meaning": {
          "en": "The list of positions the hand visits.",
          "bn": "কাঁটাটি যে অবস্থানগুলোতে যায় তার তালিকা।"
        },
        "example": {
          "en": "$1\\to3\\to9\\to27$.",
          "bn": "$1\\to3\\to9\\to27$।"
        }
      }
    ],
    "lesson": [
      {
        "title": {
          "en": "Describe one jump",
          "bn": "এক লাফ বর্ণনা করো"
        },
        "body": {
          "en": "From $n$ the hand goes to the remainder of $3n$ on division by $60$ (with $0$ read as $60$).",
          "bn": "$n$ থেকে কাঁটা $3n$-কে $60$ দিয়ে ভাগ করার ভাগশেষে যায় ($0$ মানে $60$)।"
        },
        "example": {
          "en": "$n=27$: $3\\cdot27=81\\to21$.",
          "bn": "$n=27$: $3\\cdot27=81\\to21$।"
        }
      },
      {
        "title": {
          "en": "Trace from $1$",
          "bn": "$1$ থেকে অনুসরণ করো"
        },
        "body": {
          "en": "$1\\to3\\to9\\to27\\to81\\equiv21\\to63\\equiv3$. The value $3$ has appeared before, so the orbit now repeats.",
          "bn": "$1\\to3\\to9\\to27\\to81\\equiv21\\to63\\equiv3$। $3$ আগে এসেছে, তাই কক্ষপথ এখন পুনরাবৃত্ত।"
        },
        "example": {
          "en": "$3$ repeats, so stop.",
          "bn": "$3$ পুনরাবৃত্ত, তাই থামো।"
        }
      },
      {
        "title": {
          "en": "Collect the distinct positions",
          "bn": "আলাদা অবস্থানগুলো সংগ্রহ করো"
        },
        "body": {
          "en": "The visited set is $\\{1,3,9,27,21\\}$: five positions.",
          "bn": "পরিদর্শিত সেট $\\{1,3,9,27,21\\}$: পাঁচটি অবস্থান।"
        },
        "example": {
          "en": "$5$ positions.",
          "bn": "$5$টি অবস্থান।"
        }
      },
      {
        "title": {
          "en": "Count the misses",
          "bn": "বাদ পড়া অবস্থান গোনো"
        },
        "body": {
          "en": "Of $60$ positions, $60-5=55$ are never reached.",
          "bn": "$60$টি অবস্থানের মধ্যে $60-5=55$টিতে কখনো পৌঁছায় না।"
        },
        "example": {
          "en": "$55$.",
          "bn": "$55$।"
        }
      }
    ],
    "traps": [
      {
        "en": "Counting the repeated $3$ twice.",
        "bn": "পুনরাবৃত্ত $3$-কে দুইবার গোনা।"
      },
      {
        "en": "Writing $81$ as a position instead of reducing it to $21$.",
        "bn": "$81$-কে অবস্থান লেখা, $21$-এ না নামানো।"
      }
    ],
    "checks": [
      {
        "q": {
          "en": "How many distinct positions does the hand visit?",
          "bn": "কাঁটা কতগুলো আলাদা অবস্থানে যায়?"
        },
        "options": [
          {
            "en": "$5$",
            "bn": "$5$"
          },
          {
            "en": "$6$",
            "bn": "$6$"
          },
          {
            "en": "$4$",
            "bn": "$4$"
          }
        ],
        "answer": 0,
        "explain": {
          "en": "The orbit is $1,3,9,27,21$ and then repeats: five positions.",
          "bn": "কক্ষপথ $1,3,9,27,21$, তারপর পুনরাবৃত্ত: পাঁচটি।"
        }
      }
    ],
    "formal": {
      "en": "The orbit is the sequence $n_{k+1}\\equiv3n_k\\pmod{60}$, starting from $1$.",
      "bn": "কক্ষপথটি $1$ থেকে শুরু করা $n_{k+1}\\equiv3n_k\\pmod{60}$ অনুক্রম।"
    }
  },
  "chattogram-hs-7": {
    "depth": 2,
    "prereq": [
      {
        "en": "Angle sum",
        "bn": "কোণের সমষ্টি"
      },
      {
        "en": "Law of Sines",
        "bn": "সাইন সূত্র"
      }
    ],
    "terms": [
      {
        "term": {
          "en": "Angle chase",
          "bn": "কোণ অনুসরণ"
        },
        "meaning": {
          "en": "Fill unknown angles using: angles in a triangle add to $180^\\circ$.",
          "bn": "অজানা কোণ মেটাও: ত্রিভুজের কোণগুলোর যোগফল $180^\\circ$।"
        },
        "example": {
          "en": "If two angles are $30^\\circ$ and $80^\\circ$, the third is $70^\\circ$.",
          "bn": "দুই কোণ $30^\\circ$ ও $80^\\circ$ হলে তৃতীয়টি $70^\\circ$।"
        }
      },
      {
        "term": {
          "en": "Law of Sines",
          "bn": "সাইন সূত্র"
        },
        "meaning": {
          "en": "In a triangle, side $\\div$ sine of the opposite angle is the same for all three sides.",
          "bn": "ত্রিভুজে প্রতিটি বাহু ও তার বিপরীত কোণের সাইনের অনুপাত সমান।"
        },
        "example": {
          "en": "$\\frac{a}{\\sin A}=\\frac{b}{\\sin B}$.",
          "bn": "$\\frac{a}{\\sin A}=\\frac{b}{\\sin B}$।"
        }
      }
    ],
    "lesson": [
      {
        "title": {
          "en": "Fill the easy angles first",
          "bn": "সহজ কোণগুলো আগে মেটাও"
        },
        "body": {
          "en": "$\\angle BCD=30^\\circ+10^\\circ=40^\\circ$, so in $\\triangle BCD$, $\\angle CBD=80^\\circ$. Also $\\angle CDA=60^\\circ+60^\\circ=120^\\circ$, so $\\angle CAD=50^\\circ$.",
          "bn": "$\\angle BCD=30^\\circ+10^\\circ=40^\\circ$, তাই $\\triangle BCD$-এ $\\angle CBD=80^\\circ$। আবার $\\angle CDA=60^\\circ+60^\\circ=120^\\circ$, তাই $\\angle CAD=50^\\circ$।"
        },
        "example": {
          "en": "$\\angle CBD=80^\\circ$, $\\angle CAD=50^\\circ$.",
          "bn": "$\\angle CBD=80^\\circ$, $\\angle CAD=50^\\circ$।"
        }
      },
      {
        "title": {
          "en": "Set a scale and use the sine rule",
          "bn": "স্কেল ধরে সাইন সূত্র ব্যবহার করো"
        },
        "body": {
          "en": "Take $BD=1$. In $\\triangle BCD$, $CD=\\frac{\\sin80^\\circ}{\\sin40^\\circ}$. In $\\triangle ACD$, $AD=CD\\cdot\\frac{\\sin10^\\circ}{\\sin50^\\circ}$.",
          "bn": "$BD=1$ ধরো। $\\triangle BCD$-এ $CD=\\frac{\\sin80^\\circ}{\\sin40^\\circ}$। $\\triangle ACD$-এ $AD=CD\\cdot\\frac{\\sin10^\\circ}{\\sin50^\\circ}$।"
        },
        "example": {
          "en": "This gives $AD/BD$ in known sines.",
          "bn": "এতে $AD/BD$ জানা সাইনে পাওয়া যায়।"
        }
      },
      {
        "title": {
          "en": "Move to triangle $ABD$",
          "bn": "$\\triangle ABD$-এ যাও"
        },
        "body": {
          "en": "Here $\\angle ADB=60^\\circ$. If $x=\\angle ABD$, then $\\angle DAB=120^\\circ-x$ and $\\frac{AD}{BD}=\\frac{\\sin x}{\\sin(120^\\circ-x)}$.",
          "bn": "এখানে $\\angle ADB=60^\\circ$। $x=\\angle ABD$ হলে $\\angle DAB=120^\\circ-x$ এবং $\\frac{AD}{BD}=\\frac{\\sin x}{\\sin(120^\\circ-x)}$।"
        },
        "example": {
          "en": "$x$ is the only unknown.",
          "bn": "$x$-ই একমাত্র অজানা।"
        }
      },
      {
        "title": {
          "en": "Test $x=20^\\circ$",
          "bn": "$x=20^\\circ$ যাচাই করো"
        },
        "body": {
          "en": "With $x=20^\\circ$ the right side is $\\frac{\\sin20^\\circ}{\\sin80^\\circ}$, which matches the value from step 2 using the identity $\\sin50^\\circ\\sin40^\\circ=\\sin10^\\circ\\sin80^\\circ$.",
          "bn": "$x=20^\\circ$ হলে ডান পক্ষ $\\frac{\\sin20^\\circ}{\\sin80^\\circ}$, যা ধাপ ২-এর মানের সমান, $\\sin50^\\circ\\sin40^\\circ=\\sin10^\\circ\\sin80^\\circ$ অভেদে।"
        },
        "example": {
          "en": "$\\angle ABD=20^\\circ$.",
          "bn": "$\\angle ABD=20^\\circ$।"
        }
      }
    ],
    "traps": [
      {
        "en": "Assuming the quadrilateral is isosceles — the sides are not equal.",
        "bn": "চতুর্ভুজকে সমদ্বিবাহু ধরা — বাহুগুলো সমান নয়।"
      },
      {
        "en": "Mixing degrees and radians in the sine rule.",
        "bn": "সাইন সূত্রে ডিগ্রি ও রেডিয়ান মেশানো।"
      }
    ],
    "checks": [
      {
        "q": {
          "en": "In $\\triangle BCD$, what is $\\angle CBD$?",
          "bn": "$\\triangle BCD$-এ $\\angle CBD$ কত?"
        },
        "options": [
          {
            "en": "$80^\\circ$",
            "bn": "$80^\\circ$"
          },
          {
            "en": "$70^\\circ$",
            "bn": "$70^\\circ$"
          },
          {
            "en": "$60^\\circ$",
            "bn": "$60^\\circ$"
          }
        ],
        "answer": 0,
        "explain": {
          "en": "$\\angle BCD=40^\\circ$ and $\\angle BDC=60^\\circ$, so $\\angle CBD=180^\\circ-100^\\circ=80^\\circ$.",
          "bn": "$\\angle BCD=40^\\circ$ ও $\\angle BDC=60^\\circ$, তাই $\\angle CBD=180^\\circ-100^\\circ=80^\\circ$।"
        }
      }
    ],
    "formal": {
      "en": "Law of Sines: $\\frac{a}{\\sin A}=\\frac{b}{\\sin B}=\\frac{c}{\\sin C}$ in any triangle.",
      "bn": "সাইন সূত্র: যেকোনো ত্রিভুজে $\\frac{a}{\\sin A}=\\frac{b}{\\sin B}=\\frac{c}{\\sin C}$।"
    }
  },
  "chattogram-hs-8": {
    "depth": 2,
    "prereq": [
      {
        "en": "Coordinates",
        "bn": "স্থানাঙ্ক"
      },
      {
        "en": "Vectors",
        "bn": "ভেক্টর"
      }
    ],
    "terms": [
      {
        "term": {
          "en": "Coordinates",
          "bn": "স্থানাঙ্ক"
        },
        "meaning": {
          "en": "Place the figure on a grid and write each point as $(x,y)$.",
          "bn": "চিত্রটি গ্রিডে বসিয়ে প্রতিটি বিন্দু $(x,y)$ হিসেবে লেখো।"
        },
        "example": {
          "en": "$O=(0,0)$.",
          "bn": "$O=(0,0)$।"
        }
      },
      {
        "term": {
          "en": "Angle from vectors",
          "bn": "ভেক্টর থেকে কোণ"
        },
        "meaning": {
          "en": "For vectors $u,v$: $\\tan\\theta=\\frac{|u\\times v|}{u\\cdot v}$.",
          "bn": "ভেক্টর $u,v$-এর জন্য: $\\tan\\theta=\\frac{|u\\times v|}{u\\cdot v}$।"
        },
        "example": {
          "en": "$u=(1,0),v=(1,1)$: $\\tan\\theta=1$, so $\\theta=45^\\circ$.",
          "bn": "$u=(1,0),v=(1,1)$: $\\tan\\theta=1$, তাই $\\theta=45^\\circ$।"
        }
      },
      {
        "term": {
          "en": "Inscribed circle",
          "bn": "অন্তঃস্থ বৃত্ত"
        },
        "meaning": {
          "en": "The circle inside the square touching all four sides; its centre is $O$.",
          "bn": "বর্গের ভিতরে চার বাহু স্পর্শ করা বৃত্ত; কেন্দ্র $O$।"
        },
        "example": {
          "en": "Touch points are the side midpoints.",
          "bn": "স্পর্শবিন্দুগুলো বাহুর মধ্যবিন্দু।"
        }
      }
    ],
    "lesson": [
      {
        "title": {
          "en": "Place the square on coordinates",
          "bn": "বর্গটিকে স্থানাঙ্কে বসাও"
        },
        "body": {
          "en": "Take $O=(0,0)$, $A=(-1,1)$, $B=(1,1)$, $C=(1,-1)$, $D=(-1,-1)$. Then $F=(1,0)$ and $P=(-1,t)$ with $-1\\le t\\le1$.",
          "bn": "$O=(0,0)$, $A=(-1,1)$, $B=(1,1)$, $C=(1,-1)$, $D=(-1,-1)$ নাও। তখন $F=(1,0)$ ও $P=(-1,t)$, $-1\\le t\\le1$।"
        },
        "example": {
          "en": "$F$ is the midpoint of $BC$.",
          "bn": "$F$, $BC$-এর মধ্যবিন্দু।"
        }
      },
      {
        "title": {
          "en": "Find $K$",
          "bn": "$K$ বের করো"
        },
        "body": {
          "en": "The direction of $CP$ is $P-C=(-2,t+1)$. The line through $F$ is $(1-2s,\\s(t+1))$; setting $y=1$ gives $s=\\frac1{t+1}$, so $K=(\\frac{t-1}{t+1},1)$.",
          "bn": "$CP$-এর দিক $P-C=(-2,t+1)$। $F$ দিয়ে রেখা $(1-2s,\\s(t+1))$; $y=1$ দিলে $s=\\frac1{t+1}$, তাই $K=(\\frac{t-1}{t+1},1)$।"
        },
        "example": {
          "en": "$K$ lies on line $BA$ ($y=1$).",
          "bn": "$K$, $BA$ রেখায় ($y=1$)।"
        }
      },
      {
        "title": {
          "en": "Compare $OP$ and $OK$",
          "bn": "$OP$ ও $OK$ তুলনা করো"
        },
        "body": {
          "en": "With $u=OP=(-1,t)$ and $v=OK=(\\frac{t-1}{t+1},1)$: $u\\cdot v=\\frac{t^2+1}{t+1}$ and $|u\\times v|=\\frac{t^2+1}{t+1}$.",
          "bn": "$u=OP=(-1,t)$ ও $v=OK=(\\frac{t-1}{t+1},1)$ নিয়ে: $u\\cdot v=\\frac{t^2+1}{t+1}$ এবং $|u\\times v|=\\frac{t^2+1}{t+1}$।"
        },
        "example": {
          "en": "Dot and cross are equal.",
          "bn": "ডট ও ক্রস সমান।"
        }
      },
      {
        "title": {
          "en": "Read the angle",
          "bn": "কোণ পড়ো"
        },
        "body": {
          "en": "$\\tan\\angle KOP=\\frac{|u\\times v|}{u\\cdot v}=1$, so $\\angle KOP=45^\\circ$ for every $P$.",
          "bn": "$\\tan\\angle KOP=\\frac{|u\\times v|}{u\\cdot v}=1$, তাই প্রতিটি $P$-এর জন্য $\\angle KOP=45^\\circ$।"
        },
        "example": {
          "en": "$45^\\circ$.",
          "bn": "$45^\\circ$।"
        }
      }
    ],
    "traps": [
      {
        "en": "Using the wrong direction for $CP$ (it is $P-C$, not $C-P$).",
        "bn": "$CP$-এর ভুল দিক ব্যবহার ($P-C$, $C-P$ নয়)।"
      },
      {
        "en": "Forgetting that $K$ lies on $y=1$, the line $BA$.",
        "bn": "$K$, $y=1$ রেখা $BA$-তে — ভুলে যাওয়া।"
      }
    ],
    "checks": [
      {
        "q": {
          "en": "If $\\tan\\theta=1$, what is $\\theta$?",
          "bn": "$\\tan\\theta=1$ হলে $\\theta$ কত?"
        },
        "options": [
          {
            "en": "$45^\\circ$",
            "bn": "$45^\\circ$"
          },
          {
            "en": "$30^\\circ$",
            "bn": "$30^\\circ$"
          },
          {
            "en": "$60^\\circ$",
            "bn": "$60^\\circ$"
          }
        ],
        "answer": 0,
        "explain": {
          "en": "$\\tan45^\\circ=1$, so $\\theta=45^\\circ$.",
          "bn": "$\\tan45^\\circ=1$, তাই $\\theta=45^\\circ$।"
        }
      }
    ],
    "formal": {
      "en": "$\\tan\\angle(u,v)=\\frac{|u\\times v|}{u\\cdot v}$; here it equals $1$, hence the angle is $45^\\circ$.",
      "bn": "$\\tan\\angle(u,v)=\\frac{|u\\times v|}{u\\cdot v}$; এখানে এটি $1$, তাই কোণ $45^\\circ$।"
    }
  }
};
