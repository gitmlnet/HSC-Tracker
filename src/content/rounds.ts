import type { Round, Topic } from "./types";

export const YEAR = 2026;

export const rounds: Round[] = [
  { id: "khulna", year: 2026, index: 1, kind: "regional", date: "2026-01-16",
    name: { en: "Khulna & Sirajganj", bn: "খুলনা ও সিরাজগঞ্জ" } },
  { id: "chattogram", year: 2026, index: 2, kind: "regional", date: "2026-01-17",
    name: { en: "Chattogram & Cumilla", bn: "চট্টগ্রাম ও কুমিল্লা" } },
  { id: "dhaka", year: 2026, index: 3, kind: "regional", date: "2026-01-24",
    name: { en: "Dhaka", bn: "ঢাকা" } },
  { id: "sylhet", year: 2026, index: 4, kind: "regional", date: "2026-01-30",
    name: { en: "Sylhet", bn: "সিলেট" } },
  { id: "kushtia", year: 2026, index: 5, kind: "regional", date: "2026-01-31",
    name: { en: "Kushtia, Rajshahi & Rangpur", bn: "কুষ্টিয়া, রাজশাহী ও রংপুর" } },
  { id: "mymensingh", year: 2026, index: 6, kind: "regional", date: "2026-02-06",
    name: { en: "Mymensingh & Barishal", bn: "ময়মনসিংহ ও বরিশাল" } },
  { id: "dinajpur", year: 2026, index: 7, kind: "regional", date: "2026-02-07",
    name: { en: "Dinajpur", bn: "দিনাজপুর" } },
  { id: "national", year: 2026, index: 8, kind: "national", date: "2026-02-21",
    name: { en: "National Round", bn: "জাতীয় রাউন্ড" } },
];

export const topics: Topic[] = [
  { id: "algebra", name: { en: "Algebra & Identities", bn: "বীজগণিত ও অভেদ" } },
  { id: "number-theory", name: { en: "Number Theory", bn: "সংখ্যাতত্ত্ব" } },
  { id: "perfect-powers", name: { en: "Perfect Powers", bn: "পূর্ণঘাত" } },
  { id: "divisors", name: { en: "Divisors & τ(n)", bn: "উৎপাদক ও τ(n)" } },
  { id: "modular-arithmetic", name: { en: "Modular Arithmetic", bn: "মডুলার পাটিগণিত" } },
  { id: "diophantine", name: { en: "Diophantine Equations", bn: "ডায়োফ্যান্টাইন সমীকরণ" } },
  { id: "combinatorics", name: { en: "Combinatorics & Counting", bn: "কম্বিনেটরিক্স ও গণনা" } },
  { id: "geometry", name: { en: "Geometry", bn: "জ্যামিতি" } },
  { id: "angle-chasing", name: { en: "Angle Chasing", bn: "কোণ-শিকার" } },
  { id: "coordinates", name: { en: "Coordinates & Vectors", bn: "স্থানাঙ্ক ও ভেক্টর" } },
  { id: "sequences", name: { en: "Sequences & Series", bn: "অনুক্রম ও ধারা" } },
  { id: "functions", name: { en: "Functions & Calculus", bn: "ফাংশন ও ক্যালকুলাস" } },
];

export const topicName = (id: string): { en: string; bn: string } =>
  topics.find((t) => t.id === id)?.name ?? { en: id, bn: id };
