import type { ConceptBlock } from "./types";

export const conceptLessons: Record<string, Partial<ConceptBlock>> = {
  "chattogram-hs-3": {
    "depth": 3,
    "prereq": [
      {
        "en": "Divisor",
        "bn": "উৎপাদক"
      },
      {
        "en": "Factor pairs",
        "bn": "উৎপাদক জোড়া"
      },
      {
        "en": "Perfect square",
        "bn": "পূর্ণবর্গ"
      }
    ],
    "terms": [
      {
        "term": {
          "en": "Divisor",
          "bn": "উৎপাদক"
        },
        "meaning": {
          "en": "A whole number that divides $n$ with no remainder. $1$ and $n$ always divide $n$.",
          "bn": "যে পূর্ণসংখ্যা $n$-কে ভাগশেষ ছাড়া ভাগ করে। $1$ ও $n$ সবসময় $n$-কে ভাগ করে।"
        },
        "example": {
          "en": "Divisors of $6$: $1,2,3,6$.",
          "bn": "$6$-এর উৎপাদক: $1,2,3,6$।"
        }
      },
      {
        "term": {
          "en": "Factor pair",
          "bn": "উৎপাদক জোড়া"
        },
        "meaning": {
          "en": "Two divisors that multiply to $n$: $d$ and $n/d$.",
          "bn": "দুটি উৎপাদক যাদের গুণফল $n$: $d$ ও $n/d$।"
        },
        "example": {
          "en": "$12=1\\times12=2\\times6=3\\times4$.",
          "bn": "$12=1\\times12=2\\times6=3\\times4$।"
        }
      },
      {
        "term": {
          "en": "Perfect square",
          "bn": "পূর্ণবর্গ"
        },
        "meaning": {
          "en": "A number you get by multiplying a whole number by itself.",
          "bn": "একটি পূর্ণসংখ্যাকে নিজের সাথে গুণ করে পাওয়া সংখ্যা।"
        },
        "example": {
          "en": "$9=3\\times3$, $25=5\\times5$, $36=6\\times6$.",
          "bn": "$9=3\\times3$, $25=5\\times5$, $36=6\\times6$।"
        }
      },
      {
        "term": {
          "en": "Odd / even",
          "bn": "বিজোড় / জোড়"
        },
        "meaning": {
          "en": "Even means divisible by $2$; odd means not. Two flips cancel, one flip changes the lid.",
          "bn": "জোড় মানে $2$ দ্বারা বিভাজ্য; বিজোড় মানে নয়। দুইবার উল্টালে আগের অবস্থায় ফেরে, একবারে বদলে যায়।"
        },
        "example": {
          "en": "$4$ flips → closed; $3$ flips → open.",
          "bn": "$4$ বার → বন্ধ; $3$ বার → খোলা।"
        }
      }
    ],
    "lesson": [
      {
        "title": {
          "en": "Turn the game into a counting question",
          "bn": "খেলাটিকে গণনার প্রশ্নে নামাও"
        },
        "body": {
          "en": "Lid $i$ is flipped once by every cat whose number divides $i$ — that is, once for each divisor of $i$. So the total flips of lid $i$ equals the number of divisors of $i$.",
          "bn": "$i$ নম্বর ঢাকনা তার প্রতিটি উৎপাদকের জন্য একবার উল্টায় — অর্থাৎ $i$-এর প্রতিটি উৎপাদকের জন্য একবার। তাই $i$ নম্বর ঢাকনার মোট উল্টানোর সংখ্যা = $i$-এর উৎপাদকসংখ্যা।"
        },
        "example": {
          "en": "Lid $6$: cats $1,2,3,6$ flip it — four flips.",
          "bn": "ঢাকনা $6$: বিড়াল $1,2,3,6$ উল্টায় — চারবার।"
        }
      },
      {
        "title": {
          "en": "Even flips cancel, odd flips remain",
          "bn": "জোড় উল্টানোর প্রভাব মিলিয়ে যায়, বিজোড় থাকে"
        },
        "body": {
          "en": "Flipping a lid twice returns it to where it started. So a lid ends open exactly when it was flipped an odd number of times. The problem is now: which numbers have an odd number of divisors?",
          "bn": "দুইবার উল্টালে ঢাকনা আগের অবস্থায় ফেরে। তাই ঢাকনা খোলা থাকে ঠিক যখন বিজোড়বার উল্টায়। এখন প্রশ্ন: কোন সংখ্যার উৎপাদকসংখ্যা বিজোড়?"
        },
        "example": {
          "en": "$4$ flips (even) → closed; $3$ flips (odd) → open.",
          "bn": "$4$ বার (জোড়) → বন্ধ; $3$ বার (বিজোড়) → খোলা।"
        }
      },
      {
        "title": {
          "en": "Pair a number's divisors",
          "bn": "সংখ্যার উৎপাদকগুলো জোড়া বাঁধো"
        },
        "body": {
          "en": "List the divisors of $24$ as pairs that multiply to $24$: $1\\times24$, $2\\times12$, $3\\times8$, $4\\times6$. Every divisor $d$ has partner $n/d$. These are different numbers, so the divisors come in twos — the count is even.",
          "bn": "$24$-এর উৎপাদকগুলো $24$ গুণফলের জোড়ায় লেখো: $1\\times24$, $2\\times12$, $3\\times8$, $4\\times6$। প্রতিটি $d$-এর সঙ্গী $n/d$। এরা আলাদা সংখ্যা, তাই উৎপাদক জোড়ায় জোড়ায় আসে — সংখ্যা জোড়।"
        },
        "example": {
          "en": "$24$ has $8$ divisors — even.",
          "bn": "$24$-এর $8$টি উৎপাদক — জোড়।"
        }
      },
      {
        "title": {
          "en": "The square root is the only unpaired divisor",
          "bn": "কেবল বর্গমূলই জোড়াহীন থাকে"
        },
        "body": {
          "en": "The partner of $d$ equals $d$ only when $d=n/d$, i.e. $n=d^2$. That happens exactly for perfect squares; then the square root is its own partner and is counted once, so the total becomes odd.",
          "bn": "$d$-এর সঙ্গী $d$-এর সমান হয় কেবল যখন $d=n/d$, অর্থাৎ $n=d^2$। এটি হয় ঠিক পূর্ণবর্গের ক্ষেত্রে; তখন বর্গমূল নিজের সঙ্গী হয় ও একবারই গোনা হয়, ফলে মোট বিজোড় হয়।"
        },
        "example": {
          "en": "$25$: $1\\times25$ and $5\\times5$ — the $5$ pairs with itself, so $3$ divisors, odd.",
          "bn": "$25$: $1\\times25$ ও $5\\times5$ — $5$ নিজের সঙ্গী, তাই $3$টি উৎপাদক, বিজোড়।"
        }
      },
      {
        "title": {
          "en": "Count the open lids",
          "bn": "খোলা ঢাকনা গোনো"
        },
        "body": {
          "en": "Open lids are exactly the perfect squares. Up to $100$ they are $1^2,2^2,\\ldots,10^2$, so $10$ lids stay open.",
          "bn": "খোলা ঢাকনা ঠিক পূর্ণবর্গগুলো। $100$ পর্যন্ত সেগুলো $1^2,2^2,\\ldots,10^2$, তাই $10$টি ঢাকনা খোলা থাকে।"
        },
        "example": {
          "en": "$1,4,9,\\ldots,100$ — ten numbers.",
          "bn": "$1,4,9,\\ldots,100$ — দশটি সংখ্যা।"
        }
      }
    ],
    "traps": [
      {
        "en": "Simulating all $100$ lids by hand and losing track — the pairing argument is the shortcut.",
        "bn": "হাতে $100$টি ঢাকনা অনুকরণ করা ও হিসাব হারানো — জোড়া বাঁধার যুক্তিই সহজ পথ।"
      },
      {
        "en": "Forgetting that $1=1^2$ and $100=10^2$ are squares.",
        "bn": "$1=1^2$ ও $100=10^2$ পূর্ণবর্গ — ভুলে যাওয়া।"
      }
    ],
    "checks": [
      {
        "q": {
          "en": "$36$ is a perfect square. How many flips does lid $36$ get, and does it end open?",
          "bn": "$36$ পূর্ণবর্গ। ঢাকনা $36$ কতবার উল্টায়, আর শেষে খোলা থাকে?"
        },
        "options": [
          {
            "en": "$9$ — odd, open",
            "bn": "$9$ — বিজোড়, খোলা"
          },
          {
            "en": "$10$ — even, closed",
            "bn": "$10$ — জোড়, বন্ধ"
          },
          {
            "en": "$8$ — even, closed",
            "bn": "$8$ — জোড়, বন্ধ"
          }
        ],
        "answer": 0,
        "explain": {
          "en": "$36=6^2$: pairs $1\\times36$, $2\\times18$, $3\\times12$, $4\\times9$, $6\\times6$; the $6$ is alone, so $9$ divisors — odd.",
          "bn": "$36=6^2$: জোড়া $1\\times36$, $2\\times18$, $3\\times12$, $4\\times9$, $6\\times6$; $6$ একা, তাই $9$টি উৎপাদক — বিজোড়।"
        }
      },
      {
        "q": {
          "en": "Which of these has an odd number of divisors?",
          "bn": "এদের মধ্যে কোনটির উৎপাদকসংখ্যা বিজোড়?"
        },
        "options": [
          {
            "en": "$30$",
            "bn": "$30$"
          },
          {
            "en": "$49$",
            "bn": "$49$"
          },
          {
            "en": "$50$",
            "bn": "$50$"
          }
        ],
        "answer": 1,
        "explain": {
          "en": "$49=7^2$ is a perfect square, so its $7$ pairs with itself and the count is odd.",
          "bn": "$49=7^2$ পূর্ণবর্গ, তাই এর $7$ নিজের সঙ্গী হয় ও সংখ্যা বিজোড়।"
        }
      }
    ],
    "formal": {
      "en": "A positive integer has an odd number of divisors iff it is a perfect square.",
      "bn": "একটি ধনাত্মক পূর্ণসংখ্যার উৎপাদকসংখ্যা বিজোড় হয় ঠিক যখন এটি পূর্ণবর্গ।"
    }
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
    "terms": [
      {
        "term": {
          "en": "Prime",
          "bn": "মৌলিক"
        },
        "meaning": {
          "en": "A whole number $>1$ whose only divisors are $1$ and itself.",
          "bn": "$1$-এর চেয়ে বড় এমন পূর্ণসংখ্যা যার কেবল $1$ ও নিজেই উৎপাদক।"
        },
        "example": {
          "en": "$2,3,5,7,11$.",
          "bn": "$2,3,5,7,11$।"
        }
      },
      {
        "term": {
          "en": "Prime factorization",
          "bn": "মৌলিক উৎপাদকে ভাঙা"
        },
        "meaning": {
          "en": "Writing a number as a product of primes; it is unique.",
          "bn": "সংখ্যাকে মৌলিকের গুণফল হিসেবে লেখা; এটি অনন্য।"
        },
        "example": {
          "en": "$72=2^3\\cdot3^2$.",
          "bn": "$72=2^3\\cdot3^2$।"
        }
      },
      {
        "term": {
          "en": "Exponent",
          "bn": "ঘাত"
        },
        "meaning": {
          "en": "In $p^a$, $a$ says how many times $p$ is multiplied.",
          "bn": "$p^a$-এ $a$ বলে $p$ কতবার গুণ হয়েছে।"
        },
        "example": {
          "en": "$2^3=2\\cdot2\\cdot2=8$.",
          "bn": "$2^3=2\\cdot2\\cdot2=8$।"
        }
      },
      {
        "term": {
          "en": "Square / cube in primes",
          "bn": "মৌলিকে বর্গ / ঘন"
        },
        "meaning": {
          "en": "A square has every exponent even; a cube has every exponent a multiple of $3$.",
          "bn": "বর্গের প্রতিটি ঘাত জোড়; ঘনের প্রতিটি ঘাত $3$-এর গুণিতক।"
        },
        "example": {
          "en": "$36=2^2\\cdot3^2$ is a square; $216=2^3\\cdot3^3$ is a cube.",
          "bn": "$36=2^2\\cdot3^2$ বর্গ; $216=2^3\\cdot3^3$ ঘন।"
        }
      }
    ],
    "lesson": [
      {
        "title": {
          "en": "Write $n$ by its primes",
          "bn": "$n$-কে মৌলিক দিয়ে লেখো"
        },
        "body": {
          "en": "Only primes $2$ and $3$ matter, because we divide by $2$ and $3$. Write $n=2^a\\cdot3^b$. Adding any other prime would only make $n$ larger, and we want the smallest.",
          "bn": "কেবল $2$ ও $3$ মৌলিক দরকার, কারণ আমরা $2$ ও $3$ দিয়ে ভাগ করি। লেখো $n=2^a\\cdot3^b$। অন্য মৌলিক যোগ করলে $n$ কেবল বড় হবে, আর আমরা ক্ষুদ্রতম চাই।"
        },
        "example": {
          "en": "$n=2^3\\cdot3^4=8\\cdot81=648$.",
          "bn": "$n=2^3\\cdot3^4=8\\cdot81=648$।"
        }
      },
      {
        "title": {
          "en": "Dividing lowers one exponent",
          "bn": "ভাগ করলে একটি ঘাত কমে"
        },
        "body": {
          "en": "$n/2=2^{a-1}\\cdot3^b$ and $n/3=2^a\\cdot3^{b-1}$. Dividing by a prime subtracts one from that prime's exponent and leaves the others alone.",
          "bn": "$n/2=2^{a-1}\\cdot3^b$ এবং $n/3=2^a\\cdot3^{b-1}$। মৌলিক দিয়ে ভাগ করলে সেই মৌলিকের ঘাত এক কমে, বাকিগুলো অপরিবর্তিত।"
        },
        "example": {
          "en": "$n/2=2^{2}\\cdot3^{4}$ when $a=3$.",
          "bn": "$a=3$ হলে $n/2=2^{2}\\cdot3^{4}$।"
        }
      },
      {
        "title": {
          "en": "Translate “$n/2$ is a square”",
          "bn": "“$n/2$ বর্গ” অনুবাদ করো"
        },
        "body": {
          "en": "A number is a square exactly when every exponent is even. So $a-1$ even and $b$ even; hence $a$ odd and $b$ even.",
          "bn": "সংখ্যা বর্গ হয় ঠিক যখন প্রতিটি ঘাত জোড়। তাই $a-1$ জোড় ও $b$ জোড়; অর্থাৎ $a$ বিজোড় ও $b$ জোড়।"
        },
        "example": {
          "en": "$a=3,b=4$: $n/2=2^2\\cdot3^4=324=18^2$.",
          "bn": "$a=3,b=4$: $n/2=2^2\\cdot3^4=324=18^2$।"
        }
      },
      {
        "title": {
          "en": "Translate “$n/3$ is a cube”",
          "bn": "“$n/3$ ঘন” অনুবাদ করো"
        },
        "body": {
          "en": "A number is a cube exactly when every exponent is a multiple of $3$. So $a$ is a multiple of $3$, and $b-1$ is a multiple of $3$, i.e. $b\\equiv1\\pmod3$.",
          "bn": "সংখ্যা ঘন হয় ঠিক যখন প্রতিটি ঘাত $3$-এর গুণিতক। তাই $a$ তিনের গুণিতক, এবং $b-1$ তিনের গুণিতক, অর্থাৎ $b\\equiv1\\pmod3$।"
        },
        "example": {
          "en": "$n/3=2^3\\cdot3^3=216=6^3$.",
          "bn": "$n/3=2^3\\cdot3^3=216=6^3$।"
        }
      },
      {
        "title": {
          "en": "Combine and take the least exponents",
          "bn": "মিলিয়ে ক্ষুদ্রতম ঘাত নাও"
        },
        "body": {
          "en": "$a$ must be odd and a multiple of $3$: least $a=3$. $b$ must be even and $\\equiv1\\pmod3$: least $b=4$. So $n=2^3\\cdot3^4=648$.",
          "bn": "$a$ বিজোড় ও তিনের গুণিতক হতে হবে: ক্ষুদ্রতম $a=3$। $b$ জোড় ও $\\equiv1\\pmod3$: ক্ষুদ্রতম $b=4$। তাই $n=2^3\\cdot3^4=648$।"
        },
        "example": {
          "en": "Check: $648/2=324=18^2$, $648/3=216=6^3$.",
          "bn": "যাচাই: $648/2=324=18^2$, $648/3=216=6^3$।"
        }
      }
    ],
    "traps": [
      {
        "en": "Assuming dividing by $2$ changes both exponents — it changes only the exponent of $2$.",
        "bn": "$2$ দিয়ে ভাগ করলে দুই ঘাতই বদলায় ভাবা — আসলে কেবল $2$-এর ঘাত বদলায়।"
      },
      {
        "en": "Forgetting that an exponent may be $0$; here the conditions still force $a=3,b=4$.",
        "bn": "ঘাত $0$ হতে পারে ভুলে যাওয়া; এখানে শর্ত অনুযায়ী $a=3,b=4$।"
      }
    ],
    "checks": [
      {
        "q": {
          "en": "$n/2$ is a square and $n/3$ is a cube. What is the smallest $n$?",
          "bn": "$n/2$ বর্গ ও $n/3$ ঘন। ক্ষুদ্রতম $n$ কত?"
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
          "en": "$a$ must be odd and a multiple of $3$ ($a=3$); $b$ even and $\\equiv1\\pmod3$ ($b=4$); $n=2^3\\cdot3^4=648$.",
          "bn": "$a$ বিজোড় ও তিনের গুণিতক ($a=3$); $b$ জোড় ও $\\equiv1\\pmod3$ ($b=4$); $n=2^3\\cdot3^4=648$।"
        }
      }
    ],
    "formal": {
      "en": "For $n=\\prod p^{a_p}$: $n/2$ square means $a_2$ odd and all other $a_p$ even; $n/3$ cube means $a_3\\equiv1$ and all other $a_p\\equiv0\\pmod3$.",
      "bn": "$n=\\prod p^{a_p}$-এর জন্য: $n/2$ বর্গ ⇒ $a_2$ বিজোড় ও অন্য সব $a_p$ জোড়; $n/3$ ঘন ⇒ $a_3\\equiv1$ ও অন্য সব $a_p\\equiv0\\pmod3$।"
    }
  },
  "chattogram-hs-6": {
    "depth": 3,
    "prereq": [
      {
        "en": "Divisor count",
        "bn": "উৎপাদকসংখ্যা"
      },
      {
        "en": "Prime factorization",
        "bn": "মৌলিক উৎপাদকে ভাঙা"
      }
    ],
    "terms": [
      {
        "term": {
          "en": "$\\tau(n)$",
          "bn": "$\\tau(n)$"
        },
        "meaning": {
          "en": "The number of positive divisors of $n$.",
          "bn": "$n$-এর ধনাত্মক উৎপাদকের সংখ্যা।"
        },
        "example": {
          "en": "$\\tau(12)=6$ ($1,2,3,4,6,12$).",
          "bn": "$\\tau(12)=6$ ($1,2,3,4,6,12$)।"
        }
      },
      {
        "term": {
          "en": "Divisor formula",
          "bn": "উৎপাদক সূত্র"
        },
        "meaning": {
          "en": "If $n=p_1^{a_1}p_2^{a_2}\\cdots$, then $\\tau(n)=(a_1+1)(a_2+1)\\cdots$: for each prime you may use it $0,1,\\ldots,a_i$ times, giving $a_i+1$ choices.",
          "bn": "যদি $n=p_1^{a_1}p_2^{a_2}\\cdots$ হয়, তবে $\\tau(n)=(a_1+1)(a_2+1)\\cdots$: প্রতিটি মৌলিক $0,1,\\ldots,a_i$ বার ব্যবহার করা যায়, তাই $a_i+1$টি নির্বাচন।"
        },
        "example": {
          "en": "$72=2^3\\cdot3^2$, so $\\tau(72)=4\\cdot3=12$.",
          "bn": "$72=2^3\\cdot3^2$, তাই $\\tau(72)=4\\cdot3=12$।"
        }
      },
      {
        "term": {
          "en": "Perfect square",
          "bn": "পূর্ণবর্গ"
        },
        "meaning": {
          "en": "$m^2$ for a whole number $m$.",
          "bn": "পূর্ণসংখ্যা $m$-এর জন্য $m^2$।"
        },
        "example": {
          "en": "$400=20^2$, so $m\\le19$ for $m^2<400$.",
          "bn": "$400=20^2$, তাই $m^2<400$ হলে $m\\le19$।"
        }
      }
    ],
    "lesson": [
      {
        "title": {
          "en": "$\\tau(n)$ is a whole number",
          "bn": "$\\tau(n)$ একটি পূর্ণসংখ্যা"
        },
        "body": {
          "en": "$\\tau(n)$ counts divisors, so it is a whole number. Since $\\sqrt n=\\tau(n)$, $\\sqrt n$ is a whole number; hence $n=m^2$ is a perfect square.",
          "bn": "$\\tau(n)$ উৎপাদক গোনে, তাই এটি পূর্ণসংখ্যা। $\\sqrt n=\\tau(n)$ হওয়ায় $\\sqrt n$ পূর্ণসংখ্যা; তাই $n=m^2$ পূর্ণবর্গ।"
        },
        "example": {
          "en": "If $n=9$, $\\sqrt9=3=\\tau(9)$.",
          "bn": "$n=9$ হলে $\\sqrt9=3=\\tau(9)$।"
        }
      },
      {
        "title": {
          "en": "Write $m$ using its primes",
          "bn": "m-কে তার মৌলিকগুলো দিয়ে লেখো"
        },
        "body": {
          "en": "Every whole number is a product of primes: $m=p_1^{b_1}\\times p_2^{b_2}\\times\\cdots$, where each $p$ is a prime and $b$ says how many times it appears. The symbol $\\prod$ just means “multiply these factors”.",
          "bn": "প্রতিটি পূর্ণসংখ্যা মৌলিকের গুণফল: $m=p_1^{b_1}\\times p_2^{b_2}\\times\\cdots$, যেখানে প্রতিটি $p$ মৌলিক এবং $b$ বলে এটি কতবার আছে। $\\prod$ চিহ্নের মানে “এই উৎপাদকগুলো গুণ করো”।"
        },
        "example": {
          "en": "$m=6=2^1\\times3^1$: here $p_1=2,b_1=1$ and $p_2=3,b_2=1$.",
          "bn": "$m=6=2^1\\times3^1$: এখানে $p_1=2,b_1=1$ এবং $p_2=3,b_2=1$।"
        }
      },
      {
        "title": {
          "en": "Square $m$, then count divisors",
          "bn": "m-এর বর্গ করো, তারপর উৎপাদক গোনো"
        },
        "body": {
          "en": "Squaring doubles every exponent: $m^2=p_1^{2b_1}\\times p_2^{2b_2}\\times\\cdots$. The divisor formula gives one factor $(e+1)$ for each exponent $e$, so $\\tau(m^2)=(2b_1+1)(2b_2+1)\\cdots$. Every factor is odd, so $\\tau(m^2)$ is odd. We must test $m=\\tau(m^2)$.",
          "bn": "বর্গ করলে প্রতিটি ঘাত দ্বিগুণ হয়: $m^2=p_1^{2b_1}\\times p_2^{2b_2}\\times\\cdots$। উৎপাদক সূত্র প্রতিটি ঘাত $e$-এর জন্য একটি $(e+1)$ উৎপাদক দেয়, তাই $\\tau(m^2)=(2b_1+1)(2b_2+1)\\cdots$। প্রতিটি উৎপাদক বিজোড়, তাই $\\tau(m^2)$ বিজোড়। এখন $m=\\tau(m^2)$ পরীক্ষা করতে হবে।"
        },
        "example": {
          "en": "$m=6=2^1\\times3^1\\Rightarrow m^2=36=2^2\\times3^2$, so $\\tau(36)=(2+1)(2+1)=9$.",
          "bn": "$m=6=2^1\\times3^1\\Rightarrow m^2=36=2^2\\times3^2$, তাই $\\tau(36)=(2+1)(2+1)=9$।"
        }
      },
      {
        "title": {
          "en": "Bound the search",
          "bn": "অনুসন্ধান সীমিত করো"
        },
        "body": {
          "en": "$n<400$ means $m^2<400$, so $m\\le19$. Only $19$ values to test.",
          "bn": "$n<400$ মানে $m^2<400$, তাই $m\\le19$। কেবল $19$টি মান পরীক্ষা।"
        },
        "example": {
          "en": "$m=1,2,\\ldots,19$.",
          "bn": "$m=1,2,\\ldots,19$।"
        }
      },
      {
        "title": {
          "en": "Test small $m$",
          "bn": "ছোট $m$ যাচাই করো"
        },
        "body": {
          "en": "$m=1$: $\\tau(1)=1$ ✓. $m=2$: $\\tau(4)=3\\ne2$. $m=3$: $\\tau(9)=3$ ✓. $m=4$: $\\tau(16)=5\\ne4$. For $m\\ge4$, $\\tau(m^2)$ stays smaller than $m$.",
          "bn": "$m=1$: $\\tau(1)=1$ ✓। $m=2$: $\\tau(4)=3\\ne2$। $m=3$: $\\tau(9)=3$ ✓। $m=4$: $\\tau(16)=5\\ne4$। $m\\ge4$-এ $\\tau(m^2)$ $m$-এর চেয়ে ছোট থাকে।"
        },
        "example": {
          "en": "$m=6$: $\\tau(36)=9\\ne6$.",
          "bn": "$m=6$: $\\tau(36)=9\\ne6$।"
        }
      },
      {
        "title": {
          "en": "Sum the answers",
          "bn": "উত্তরগুলো যোগ করো"
        },
        "body": {
          "en": "The only solutions are $n=1^2=1$ and $n=3^2=9$; their sum is $10$.",
          "bn": "একমাত্র সমাধান $n=1^2=1$ ও $n=3^2=9$; যোগফল $10$।"
        },
        "example": {
          "en": "$1+9=10$.",
          "bn": "$1+9=10$।"
        }
      }
    ],
    "traps": [
      {
        "en": "Forgetting $n=1$: $\\tau(1)=1=\\sqrt1$ works.",
        "bn": "$n=1$ ভুলে যাওয়া: $\\tau(1)=1=\\sqrt1$ কাজ করে।"
      },
      {
        "en": "Assuming every square works — $m=2$ gives $\\tau(4)=3\\ne2$.",
        "bn": "প্রতিটি বর্গ কাজ করে ভাবা — $m=2$-এ $\\tau(4)=3\\ne2$।"
      }
    ],
    "checks": [
      {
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
      }
    ],
    "formal": {
      "en": "$\\tau(\\prod p_i^{a_i})=\\prod(a_i+1)$; the equation $\\tau(n)=\\sqrt n$ forces $n=m^2$ with $m=\\tau(m^2)$.",
      "bn": "$\\tau(\\prod p_i^{a_i})=\\prod(a_i+1)$; $\\tau(n)=\\sqrt n$ সমীকরণে $n=m^2$ এবং $m=\\tau(m^2)$ হয়।"
    }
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
      },
      {
        "en": "Divisors",
        "bn": "উৎপাদক"
      }
    ],
    "terms": [
      {
        "term": {
          "en": "gcd",
          "bn": "গসাগু"
        },
        "meaning": {
          "en": "$\\gcd(k,n)$ is the largest number dividing both $k$ and $n$.",
          "bn": "$\\gcd(k,n)$ হলো $k$ ও $n$ উভয়কে ভাগ করা বৃহত্তম সংখ্যা।"
        },
        "example": {
          "en": "$\\gcd(6,9)=3$.",
          "bn": "$\\gcd(6,9)=3$।"
        }
      },
      {
        "term": {
          "en": "Divisor",
          "bn": "উৎপাদক"
        },
        "meaning": {
          "en": "A number dividing $n$ with no remainder.",
          "bn": "$n$-কে ভাগশেষ ছাড়া ভাগ করা সংখ্যা।"
        },
        "example": {
          "en": "Divisors of $6$: $1,2,3,6$.",
          "bn": "$6$-এর উৎপাদক: $1,2,3,6$।"
        }
      },
      {
        "term": {
          "en": "$\\varphi(m)$",
          "bn": "$\\varphi(m)$"
        },
        "meaning": {
          "en": "How many of $1,\\ldots,m$ are coprime to $m$.",
          "bn": "$1,\\ldots,m$-এর মধ্যে কতগুলো $m$-এর সহমৌলিক।"
        },
        "example": {
          "en": "$\\varphi(6)=2$ ($1,5$).",
          "bn": "$\\varphi(6)=2$ ($1,5$)।"
        }
      },
      {
        "term": {
          "en": "Sum notation",
          "bn": "যোগফল প্রতীক"
        },
        "meaning": {
          "en": "$\\sum_{k=1}^{n}$ means add the expression for $k=1,2,\\ldots,n$.",
          "bn": "$\\sum_{k=1}^{n}$ মানে $k=1,2,\\ldots,n$-এর জন্য রাশিটি যোগ করা।"
        },
        "example": {
          "en": "$\\sum_{k=1}^{3}k=1+2+3=6$.",
          "bn": "$\\sum_{k=1}^{3}k=1+2+3=6$।"
        }
      }
    ],
    "lesson": [
      {
        "title": {
          "en": "Group by the value of the gcd",
          "bn": "গসাগুর মান অনুযায়ী দল করো"
        },
        "body": {
          "en": "$\\gcd(k,2026)$ is always a divisor of $2026$. So split the $k$'s into groups, one for each divisor $d$: the group where $\\gcd(k,2026)=d$.",
          "bn": "$\\gcd(k,2026)$ সর্বদা $2026$-এর একটি উৎপাদক। তাই $k$-গুলোকে প্রতিটি উৎপাদক $d$-এর জন্য দলে ভাগ করো: যেখানে $\\gcd(k,2026)=d$।"
        },
        "example": {
          "en": "For $n=6$: $\\gcd=1$ for $1,5$; $\\gcd=2$ for $2,4$; $\\gcd=3$ for $3$; $\\gcd=6$ for $6$.",
          "bn": "$n=6$: $1,5$-এ $\\gcd=1$; $2,4$-এ $\\gcd=2$; $3$-এ $\\gcd=3$; $6$-এ $\\gcd=6$।"
        }
      },
      {
        "title": {
          "en": "Count each group with $\\varphi$",
          "bn": "প্রতিটি দল $\\varphi$ দিয়ে গোনো"
        },
        "body": {
          "en": "$\\gcd(k,n)=d$ means $k=d\\cdot m$ and $\\gcd(m,n/d)=1$. The number of such $m$ is $\\varphi(n/d)$.",
          "bn": "$\\gcd(k,n)=d$ মানে $k=d\\cdot m$ এবং $\\gcd(m,n/d)=1$। এমন $m$-এর সংখ্যা $\\varphi(n/d)$।"
        },
        "example": {
          "en": "$n=6,d=2$: $k=2m$, $\\gcd(m,3)=1$ → $m=1,2$ → two values.",
          "bn": "$n=6,d=2$: $k=2m$, $\\gcd(m,3)=1$ → $m=1,2$ → দুটি।"
        }
      },
      {
        "title": {
          "en": "Write the whole sum",
          "bn": "পুরো যোগফল লেখো"
        },
        "body": {
          "en": "Each group contributes $d$ once per member, so the sum is $S=\\sum_{d\\mid n} d\\cdot\\varphi(n/d)$.",
          "bn": "প্রতিটি দল তার প্রতিটি সদস্যের জন্য একবার $d$ দেয়, তাই যোগফল $S=\\sum_{d\\mid n} d\\cdot\\varphi(n/d)$।"
        },
        "example": {
          "en": "$n=6$: $S=1\\cdot2+2\\cdot2+3\\cdot1+6\\cdot1=15$.",
          "bn": "$n=6$: $S=1\\cdot2+2\\cdot2+3\\cdot1+6\\cdot1=15$।"
        }
      },
      {
        "title": {
          "en": "Factor $2026$ and evaluate",
          "bn": "$2026$ উৎপাদকে ভাঙো ও হিসাব করো"
        },
        "body": {
          "en": "$2026=2\\cdot1013$ with $1013$ prime, so $d\\in\\{1,2,1013,2026\\}$. Use $\\varphi(1)=1$ and $\\varphi(p)=p-1$.",
          "bn": "$2026=2\\cdot1013$, $1013$ মৌলিক, তাই $d\\in\\{1,2,1013,2026\\}$। $\\varphi(1)=1$ ও $\\varphi(p)=p-1$ ব্যবহার করো।"
        },
        "example": {
          "en": "$1\\cdot1012+2\\cdot1012+1013\\cdot1+2026\\cdot1$.",
          "bn": "$1\\cdot1012+2\\cdot1012+1013\\cdot1+2026\\cdot1$।"
        }
      },
      {
        "title": {
          "en": "Add",
          "bn": "যোগ করো"
        },
        "body": {
          "en": "$S=1012+2024+1013+2026=6075$.",
          "bn": "$S=1012+2024+1013+2026=6075$।"
        },
        "example": {
          "en": "$6075$.",
          "bn": "$6075$।"
        }
      }
    ],
    "traps": [
      {
        "en": "Using $\\varphi(d)$ instead of $\\varphi(n/d)$ — the partner is $n/d$.",
        "bn": "$\\varphi(n/d)$-এর বদলে $\\varphi(d)$ ব্যবহার করা — সঙ্গী $n/d$।"
      },
      {
        "en": "Forgetting $\\varphi(1)=1$.",
        "bn": "$\\varphi(1)=1$ ভুলে যাওয়া।"
      }
    ],
    "checks": [
      {
        "q": {
          "en": "For $n=6$, how many $k$ have $\\gcd(k,6)=2$?",
          "bn": "$n=6$-এ কতগুলো $k$-এর $\\gcd(k,6)=2$?"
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
          "en": "$k=2m$ with $\\gcd(m,3)=1$: $m=1,2$, so $k=2,4$ — two values, $\\varphi(3)=2$.",
          "bn": "$k=2m$, $\\gcd(m,3)=1$: $m=1,2$, তাই $k=2,4$ — দুটি, $\\varphi(3)=2$।"
        }
      }
    ],
    "formal": {
      "en": "$\\sum_{k=1}^{n}\\gcd(k,n)=\\sum_{d\\mid n} d\\,\\varphi(n/d)$.",
      "bn": "$\\sum_{k=1}^{n}\\gcd(k,n)=\\sum_{d\\mid n} d\\,\\varphi(n/d)$।"
    }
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
      },
      {
        "en": "Coordinates",
        "bn": "স্থানাঙ্ক"
      }
    ],
    "terms": [
      {
        "term": {
          "en": "Cyclic quadrilateral",
          "bn": "বৃত্তস্থ চতুর্ভুজ"
        },
        "meaning": {
          "en": "A four-sided figure with all vertices on one circle.",
          "bn": "চারটি শীর্ষবিন্দু একই বৃত্তের উপর থাকা চতুর্ভুজ।"
        },
        "example": {
          "en": "$ABCD$ on a circle.",
          "bn": "বৃত্তের উপর $ABCD$।"
        }
      },
      {
        "term": {
          "en": "Arc midpoint",
          "bn": "চাপের মধ্যবিন্দু"
        },
        "meaning": {
          "en": "The point $F$ splitting arc $AB$ into two equal arcs $AF$ and $FB$.",
          "bn": "$F$ বিন্দু চাপ $AB$-কে দুই সমান চাপ $AF$ ও $FB$-তে ভাগ করে।"
        },
        "example": {
          "en": "Arcs $AF=FB$.",
          "bn": "চাপ $AF=FB$।"
        }
      },
      {
        "term": {
          "en": "Inscribed angle",
          "bn": "অন্তর্লিখিত কোণ"
        },
        "meaning": {
          "en": "An angle with vertex on the circle; it equals half the arc it cuts off.",
          "bn": "বৃত্তের উপর শীর্ষবিশিষ্ট কোণ; এটি তার কাটা চাপের অর্ধেক।"
        },
        "example": {
          "en": "$\\angle ACB=\\frac12$ arc $AB$.",
          "bn": "$\\angle ACB=\\frac12$ চাপ $AB$।"
        }
      },
      {
        "term": {
          "en": "Angle bisector",
          "bn": "কোণ সমদ্বিখণ্ডক"
        },
        "meaning": {
          "en": "A line splitting an angle into two equal angles.",
          "bn": "কোণকে দুই সমান কোণে ভাগ করা রেখা।"
        },
        "example": {
          "en": "$CF$ bisects $\\angle ACB$.",
          "bn": "$CF$, $\\angle ACB$-কে সমদ্বিখণ্ডিত করে।"
        }
      }
    ],
    "lesson": [
      {
        "title": {
          "en": "Read what $F$ gives you",
          "bn": "$F$ কী দেয় বুঝে নাও"
        },
        "body": {
          "en": "Because $F$ is the midpoint of arc $AB$, arcs $AF$ and $FB$ are equal. Equal arcs subtend equal inscribed angles, so $\\angle ACF=\\angle FCB$ and $\\angle ADF=\\angle FDB$.",
          "bn": "$F$ চাপ $AB$-এর মধ্যবিন্দু, তাই চাপ $AF=FB$। সমান চাপ সমান অন্তর্লিখিত কোণ দেয়, তাই $\\angle ACF=\\angle FCB$ ও $\\angle ADF=\\angle FDB$।"
        },
        "example": {
          "en": "So $CF$ bisects $\\angle ACB$; $DF$ bisects $\\angle ADB$.",
          "bn": "তাই $CF$, $\\angle ACB$ ও $DF$, $\\angle ADB$-কে সমদ্বিখণ্ডিত করে।"
        }
      },
      {
        "title": {
          "en": "Restate the construction",
          "bn": "নির্মাণটি নতুন করে বলো"
        },
        "body": {
          "en": "$P$ is where the bisector $DF$ meets $AC$; $Q$ is where the bisector $CF$ meets $BD$. We must show $PQ$ is parallel to $AB$.",
          "bn": "$P$ হলো সমদ্বিখণ্ডক $DF$ ও $AC$-এর ছেদ; $Q$ হলো সমদ্বিখণ্ডক $CF$ ও $BD$-এর ছেদ। দেখাতে হবে $PQ$, $AB$-এর সমান্তরাল।"
        },
        "example": {
          "en": "$P=DF\\cap AC$, $Q=CF\\cap BD$.",
          "bn": "$P=DF\\cap AC$, $Q=CF\\cap BD$।"
        }
      },
      {
        "title": {
          "en": "Choose coordinates that expose the symmetry",
          "bn": "প্রতিসাম্য ফুটে ওঠে এমন স্থানাঙ্ক নাও"
        },
        "body": {
          "en": "Put the circle as the unit circle with $F=(1,0)$ and $A=(\\cos\\alpha,\\sin\\alpha)$, $B=(\\cos\\alpha,-\\sin\\alpha)$. Then $AB$ is the vertical line $x=\\cos\\alpha$.",
          "bn": "বৃত্তকে একক বৃত্ত ধরো, $F=(1,0)$ এবং $A=(\\cos\\alpha,\\sin\\alpha)$, $B=(\\cos\\alpha,-\\sin\\alpha)$। তখন $AB$ উল্লম্ব রেখা $x=\\cos\\alpha$।"
        },
        "example": {
          "en": "Symmetry about the $x$-axis makes $AB$ vertical.",
          "bn": "$x$-অক্ষের সাপেক্ষে প্রতিসাম্য $AB$-কে উল্লম্ব করে।"
        }
      },
      {
        "title": {
          "en": "Compute the two intersections",
          "bn": "দুই ছেদবিন্দু হিসাব করো"
        },
        "body": {
          "en": "Write $C=(\\cos\\gamma,\\sin\\gamma)$ and $D=(\\cos\\delta,\\sin\\delta)$. Solving the line intersections gives $P=DF\\cap AC$ and $Q=CF\\cap BD$ with the same $x$-coordinate: $x_P=x_Q$.",
          "bn": "$C=(\\cos\\gamma,\\sin\\gamma)$ ও $D=(\\cos\\delta,\\sin\\delta)$ লেখো। রেখাছেদ সমাধান করলে $P=DF\\cap AC$ ও $Q=CF\\cap BD$-এর একই $x$-স্থানাঙ্ক পাওয়া যায়: $x_P=x_Q$।"
        },
        "example": {
          "en": "Same $x$ means $PQ$ is vertical.",
          "bn": "একই $x$ মানে $PQ$ উল্লম্ব।"
        }
      },
      {
        "title": {
          "en": "Conclude",
          "bn": "সিদ্ধান্ত"
        },
        "body": {
          "en": "$PQ$ is vertical and $AB$ is vertical, so $PQ\\parallel AB$.",
          "bn": "$PQ$ উল্লম্ব এবং $AB$ উল্লম্ব, তাই $PQ\\parallel AB$।"
        },
        "example": {
          "en": "Done.",
          "bn": "সম্পন্ন।"
        }
      }
    ],
    "traps": [
      {
        "en": "Taking $F$ on the arc that contains $C$ or $D$ — then $CF,DF$ are external bisectors, not internal.",
        "bn": "$C$ বা $D$ ধারণ করা চাপে $F$ নেওয়া — তখন $CF,DF$ বহিঃস্থ সমদ্বিখণ্ডক, অন্তঃস্থ নয়।"
      },
      {
        "en": "Confusing the midpoint of the arc with the midpoint of the chord $AB$.",
        "bn": "চাপের মধ্যবিন্দুকে জ্যা $AB$-এর মধ্যবিন্দু ভাবা।"
      }
    ],
    "checks": [
      {
        "q": {
          "en": "$F$ is the midpoint of arc $AB$ not containing $C$. The line $CF$ is…",
          "bn": "$F$, $C$ ধারণ করে না এমন চাপ $AB$-এর মধ্যবিন্দু। $CF$ রেখাটি…"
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
          "en": "Equal arcs $AF=FB$ give $\\angle ACF=\\angle FCB$, so $CF$ bisects $\\angle C$.",
          "bn": "সমান চাপ $AF=FB$ থেকে $\\angle ACF=\\angle FCB$, তাই $CF$, $\\angle C$-কে সমদ্বিখণ্ডিত করে।"
        }
      }
    ],
    "formal": {
      "en": "If $F$ is the midpoint of arc $AB$ not containing $C$, then $CF$ is the internal bisector of $\\angle ACB$.",
      "bn": "যদি $F$ হয় $C$ ধারণ করে না এমন চাপ $AB$-এর মধ্যবিন্দু, তবে $CF$ হলো $\\angle ACB$-এর অন্তঃস্থ সমদ্বিখণ্ডক।"
    }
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
      },
      {
        "en": "Coordinates",
        "bn": "স্থানাঙ্ক"
      }
    ],
    "terms": [
      {
        "term": {
          "en": "Inscribed angle",
          "bn": "অন্তর্লিখিত কোণ"
        },
        "meaning": {
          "en": "An angle at a point on the circle; it is half the arc it cuts off.",
          "bn": "বৃত্তের উপর একটি বিন্দুতে কোণ; এটি তার কাটা চাপের অর্ধেক।"
        },
        "example": {
          "en": "$\\angle ACB=\\frac12$ arc $AB$.",
          "bn": "$\\angle ACB=\\frac12$ চাপ $AB$।"
        }
      },
      {
        "term": {
          "en": "Diameter",
          "bn": "ব্যাস"
        },
        "meaning": {
          "en": "A chord through the centre; it cuts off a semicircle ($180^\\circ$).",
          "bn": "কেন্দ্র দিয়ে যাওয়া জ্যা; এটি অর্ধবৃত্ত ($180^\\circ$) কাটে।"
        },
        "example": {
          "en": "$AB$ through the centre.",
          "bn": "$AB$ কেন্দ্র দিয়ে যায়।"
        }
      },
      {
        "term": {
          "en": "Thales' theorem",
          "bn": "থ্যালেসের উপপাদ্য"
        },
        "meaning": {
          "en": "An angle standing on a diameter is $90^\\circ$, and conversely $90^\\circ$ forces a diameter.",
          "bn": "ব্যাসের উপর দাঁড়ানো কোণ $90^\\circ$, এবং বিপরীতক্রমে $90^\\circ$ হলে ব্যাস।"
        },
        "example": {
          "en": "$\\angle ACB=90^\\circ\\iff AB$ is a diameter.",
          "bn": "$\\angle ACB=90^\\circ\\iff AB$ ব্যাস।"
        }
      },
      {
        "term": {
          "en": "Chord",
          "bn": "জ্যা"
        },
        "meaning": {
          "en": "A segment joining two points of the circle.",
          "bn": "বৃত্তের দুই বিন্দুকে যোগ করা রেখাংশ।"
        },
        "example": {
          "en": "$EF$ is a chord.",
          "bn": "$EF$ একটি জ্যা।"
        }
      }
    ],
    "lesson": [
      {
        "title": {
          "en": "Get the diameter for free",
          "bn": "ব্যাস বিনা খরচে পাওয়া"
        },
        "body": {
          "en": "$\\angle ACB=90^\\circ$ is an inscribed angle, so arc $AB=180^\\circ$: $AB$ is a diameter. With $AC=BC$, $C$ sits on the perpendicular bisector of $AB$.",
          "bn": "$\\angle ACB=90^\\circ$ অন্তর্লিখিত কোণ, তাই চাপ $AB=180^\\circ$: $AB$ ব্যাস। $AC=BC$ হওয়ায় $C$, $AB$-এর লম্ব সমদ্বিখণ্ডকের উপর।"
        },
        "example": {
          "en": "Unit circle: $A=(-1,0)$, $B=(1,0)$, $C=(0,1)$.",
          "bn": "একক বৃত্ত: $A=(-1,0)$, $B=(1,0)$, $C=(0,1)$।"
        }
      },
      {
        "title": {
          "en": "Place $E$ and $F$",
          "bn": "$E$ ও $F$ বসাও"
        },
        "body": {
          "en": "Any points on the circle: $E=(\\cos p,\\sin p)$, $F=(\\cos q,\\sin q)$.",
          "bn": "বৃত্তের যেকোনো বিন্দু: $E=(\\cos p,\\sin p)$, $F=(\\cos q,\\sin q)$।"
        },
        "example": {
          "en": "Free parameters $p,q$.",
          "bn": "মুক্ত পরামিতি $p,q$।"
        }
      },
      {
        "title": {
          "en": "Find $D$ and $G$ on $AB$",
          "bn": "$AB$-এর উপর $D$ ও $G$ বের করো"
        },
        "body": {
          "en": "$D=CE\\cap\\{y=0\\}$ and $G=CF\\cap\\{y=0\\}$; each is a line–axis intersection, so each coordinate is a short computation.",
          "bn": "$D=CE\\cap\\{y=0\\}$ ও $G=CF\\cap\\{y=0\\}$; প্রতিটি রেখা–অক্ষ ছেদ, তাই স্থানাঙ্ক সহজ হিসাব।"
        },
        "example": {
          "en": "$D$ lies on the $x$-axis (line $AB$).",
          "bn": "$D$, $x$-অক্ষে ($AB$ রেখা) অবস্থিত।"
        }
      },
      {
        "title": {
          "en": "Compute the two products",
          "bn": "দুই গুণফল হিসাব করো"
        },
        "body": {
          "en": "Substituting the coordinates gives $|CE|\\cdot|DG|=|EF|\\cdot|CG|$ for every chord $EF$.",
          "bn": "স্থানাঙ্ক বসালে প্রতিটি জ্যা $EF$-এর জন্য $|CE|\\cdot|DG|=|EF|\\cdot|CG|$ পাওয়া যায়।"
        },
        "example": {
          "en": "The equality holds identically in $p,q$.",
          "bn": "সমতা $p,q$-এ অভিন্নভাবে সত্য।"
        }
      },
      {
        "title": {
          "en": "Read off $k$",
          "bn": "$k$ পড়ে নাও"
        },
        "body": {
          "en": "The statement is $|CE|\\cdot|DG|=k\\,|EF|\\cdot|CG|$, so $k=1$.",
          "bn": "বিবৃতিটি $|CE|\\cdot|DG|=k\\,|EF|\\cdot|CG|$, তাই $k=1$।"
        },
        "example": {
          "en": "$k=1$.",
          "bn": "$k=1$।"
        }
      }
    ],
    "traps": [
      {
        "en": "Using $AB$ as a diameter without proving it — the right angle is what proves it.",
        "bn": "প্রমাণ ছাড়া $AB$-কে ব্যাস ধরা — সমকোণই তা প্রমাণ করে।"
      },
      {
        "en": "Swapping $D$ and $G$ (they come from $CE$ and $CF$ respectively).",
        "bn": "$D$ ও $G$ অদলবদল করা (যথাক্রমে $CE$ ও $CF$ থেকে)।"
      }
    ],
    "checks": [
      {
        "q": {
          "en": "A chord $AB$ subtends $90^\\circ$ at $C$ on the circle. What is $AB$?",
          "bn": "জ্যা $AB$, বৃত্তের $C$-তে $90^\\circ$ কোণ উৎপন্ন করে। $AB$ কী?"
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
          "bn": "$90^\\circ$ হলো $180^\\circ$-এর অর্ধেক, তাই চাপ $AB$ অর্ধবৃত্ত ও $AB$ ব্যাস।"
        }
      }
    ],
    "formal": {
      "en": "For $A,B,C$ on a circle, $\\angle ACB=90^\\circ\\iff AB$ is a diameter.",
      "bn": "বৃত্তের উপর $A,B,C$-এর জন্য $\\angle ACB=90^\\circ\\iff AB$ ব্যাস।"
    }
  }
};
