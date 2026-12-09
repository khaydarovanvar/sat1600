/* Official Digital SAT content domains and skills, plus SAT1600 lessons. */
import type { Domain, Lesson, L3 } from "../types";

export const DOMAINS: Record<"math" | "rw", Domain[]> = {
 "math": [
  {
   "id": "alg",
   "icon": "grid",
   "skills": [
    {
     "id": "a1",
     "name": "Linear equations in one variable"
    },
    {
     "id": "a2",
     "name": "Linear functions"
    },
    {
     "id": "a3",
     "name": "Linear equations in two variables"
    },
    {
     "id": "a4",
     "name": "Systems of two linear equations in two variables"
    },
    {
     "id": "a5",
     "name": "Linear inequalities in one or two variables"
    }
   ]
  },
  {
   "id": "adv",
   "icon": "fx",
   "skills": [
    {
     "id": "v1",
     "name": "Nonlinear functions"
    },
    {
     "id": "v2",
     "name": "Nonlinear equations in one variable and systems of equations in two variables"
    },
    {
     "id": "v3",
     "name": "Equivalent expressions"
    }
   ]
  },
  {
   "id": "psda",
   "icon": "bars",
   "skills": [
    {
     "id": "p1",
     "name": "Ratios, rates, proportional relationships, and units"
    },
    {
     "id": "p2",
     "name": "Percentages"
    },
    {
     "id": "p3",
     "name": "One-variable data: distributions and measures of center and spread"
    },
    {
     "id": "p4",
     "name": "Two-variable data: models and scatterplots"
    },
    {
     "id": "p5",
     "name": "Probability and conditional probability"
    },
    {
     "id": "p6",
     "name": "Inference from sample statistics and margin of error"
    },
    {
     "id": "p7",
     "name": "Evaluating statistical claims: observational studies and experiments"
    }
   ]
  },
  {
   "id": "geo",
   "icon": "tri",
   "skills": [
    {
     "id": "g1",
     "name": "Area and volume"
    },
    {
     "id": "g2",
     "name": "Lines, angles, and triangles"
    },
    {
     "id": "g3",
     "name": "Right triangles and trigonometry"
    },
    {
     "id": "g4",
     "name": "Circles"
    }
   ]
  }
 ],
 "rw": [
  {
   "id": "ii",
   "icon": "doc",
   "skills": [
    {
     "id": "i1",
     "name": "Central Ideas and Details"
    },
    {
     "id": "i2",
     "name": "Command of Evidence"
    },
    {
     "id": "i3",
     "name": "Inferences"
    }
   ]
  },
  {
   "id": "cs",
   "icon": "layers",
   "skills": [
    {
     "id": "c1",
     "name": "Words in Context"
    },
    {
     "id": "c2",
     "name": "Text Structure and Purpose"
    },
    {
     "id": "c3",
     "name": "Cross-Text Connections"
    }
   ]
  },
  {
   "id": "eoi",
   "icon": "pen",
   "skills": [
    {
     "id": "e1",
     "name": "Rhetorical Synthesis"
    },
    {
     "id": "e2",
     "name": "Transitions"
    }
   ]
  },
  {
   "id": "sec",
   "icon": "aa",
   "skills": [
    {
     "id": "s1",
     "name": "Boundaries"
    },
    {
     "id": "s2",
     "name": "Form, Structure, and Sense"
    }
   ]
  }
 ]
};

/** Lesson slides: eq lines are TeX (rendered with KaTeX) unless plain words. */
export const LESSONS: Lesson[] = [
 {
  "id": "a1-1",
  "skill": "a1",
  "n": 1,
  "level": "f",
  "title": {
   "en": "Introduction",
   "ru": "Введение",
   "uz": "Kirish"
  },
  "slides": [
   {
    "d": 9,
    "eq": ["\\(ax + b = c\\)"],
    "h": {
     "en": "Linear Equations",
     "ru": "Линейные уравнения",
     "uz": "Chiziqli tenglamalar"
    },
    "cap": {
     "en": "A linear equation has a variable to the first power, like ax + b = c.",
     "ru": "Линейное уравнение содержит переменную в первой степени, например ax + b = c.",
     "uz": "Chiziqli tenglamada o‘zgaruvchi birinchi darajada bo‘ladi, masalan ax + b = c."
    }
   },
   {
    "d": 9,
    "eq": ["\\(3x + 7 = 22\\)"],
    "cap": {
     "en": "Solving means finding the value of x that makes both sides equal.",
     "ru": "Решить уравнение — значит найти x, при котором обе части равны.",
     "uz": "Tenglamani yechish — ikkala tomonni teng qiladigan x qiymatini topish."
    }
   },
   {
    "d": 9,
    "eq": ["\\(3x + 7 = 22\\)","\\(x = 5\\) ✓"],
    "hi": 1,
    "cap": {
     "en": "You can always check an answer by substituting it back into the equation.",
     "ru": "Ответ всегда можно проверить, подставив его обратно в уравнение.",
     "uz": "Javobni har doim tenglamaga qayta qo‘yib tekshirish mumkin."
    }
   }
  ]
 },
 {
  "id": "a1-2",
  "skill": "a1",
  "n": 2,
  "level": "f",
  "title": {
   "en": "Solving Basic Linear Equations",
   "ru": "Решение простых линейных уравнений",
   "uz": "Oddiy chiziqli tenglamalarni yechish"
  },
  "desc": {
   "en": "Learn the key steps to solve linear equations and check your solution.",
   "ru": "Узнайте основные шаги решения линейных уравнений и проверки ответа.",
   "uz": "Chiziqli tenglamalarni yechish va javobni tekshirishning asosiy qadamlarini o‘rganing."
  },
  "slides": [
   {
    "d": 10,
    "eq": ["\\(2(x - 3) = 14\\)"],
    "h": {
     "en": "Solving for x",
     "ru": "Находим x",
     "uz": "x ni topamiz"
    },
    "cap": {
     "en": "Let’s solve 2(x − 3) = 14 step by step.",
     "ru": "Решим 2(x − 3) = 14 шаг за шагом.",
     "uz": "2(x − 3) = 14 ni bosqichma-bosqich yechamiz."
    }
   },
   {
    "d": 12,
    "eq": ["\\(2(x - 3) = 14\\)","\\(2x - 6 = 14\\)"],
    "hi": 1,
    "cap": {
     "en": "First, distribute the 2: 2 times x is 2x, and 2 times −3 is −6.",
     "ru": "Сначала раскроем скобки: 2·x = 2x, 2·(−3) = −6.",
     "uz": "Avval qavsni ochamiz: 2·x = 2x, 2·(−3) = −6."
    }
   },
   {
    "d": 11,
    "eq": ["\\(2(x - 3) = 14\\)","\\(2x - 6 = 14\\)","\\(2x = 20\\)"],
    "hi": 2,
    "cap": {
     "en": "Add 6 to both sides to isolate the x-term.",
     "ru": "Прибавим 6 к обеим частям, чтобы оставить слагаемое с x.",
     "uz": "x qatnashgan hadni ajratish uchun ikkala tomonga 6 qo‘shamiz."
    }
   },
   {
    "d": 11,
    "eq": ["\\(2(x - 3) = 14\\)","\\(2x - 6 = 14\\)","\\(2x = 20\\)","\\(x = 10\\)"],
    "hi": 3,
    "cap": {
     "en": "Divide both sides by 2. So x equals 10.",
     "ru": "Разделим обе части на 2. Получаем x = 10.",
     "uz": "Ikkala tomonni 2 ga bo‘lamiz. Demak, x = 10."
    }
   },
   {
    "d": 11,
    "eq": ["\\(x = 10\\)","\\(2(10 - 3) = 14\\) ✓"],
    "hi": 1,
    "cap": {
     "en": "Check: 2 times (10 minus 3) is 14. Correct!",
     "ru": "Проверка: 2·(10 − 3) = 14. Верно!",
     "uz": "Tekshiruv: 2·(10 − 3) = 14. To‘g‘ri!"
    }
   },
   {
    "d": 12,
    "eq": ["Do the same to both sides"],
    "h": {
     "en": "Key idea",
     "ru": "Главное",
     "uz": "Asosiy g‘oya"
    },
    "cap": {
     "en": "Tip: do the same operation to both sides so the equation stays balanced.",
     "ru": "Совет: выполняйте одно и то же действие с обеими частями, чтобы равенство сохранялось.",
     "uz": "Maslahat: tenglik saqlanishi uchun ikkala tomonda bir xil amal bajaring."
    }
   }
  ]
 },
 {
  "id": "a1-3",
  "skill": "a1",
  "n": 3,
  "level": "i",
  "title": {
   "en": "Multi-step Equations",
   "ru": "Многошаговые уравнения",
   "uz": "Ko‘p bosqichli tenglamalar"
  },
  "soon": true
 },
 {
  "id": "a1-4",
  "skill": "a1",
  "n": 4,
  "level": "i",
  "title": {
   "en": "Equations in Context",
   "ru": "Уравнения в контексте",
   "uz": "Kontekstdagi tenglamalar"
  },
  "soon": true
 },
 {
  "id": "a1-5",
  "skill": "a1",
  "n": 5,
  "level": "a",
  "title": {
   "en": "Practice Examples",
   "ru": "Разбор примеров",
   "uz": "Amaliy misollar"
  },
  "soon": true
 }
];

export const OBJECTIVES: Record<string, L3[]> = {
 "a1": [
  {
   "en": "Solve linear equations",
   "ru": "Решать линейные уравнения",
   "uz": "Chiziqli tenglamalarni yechish"
  },
  {
   "en": "Work with equations in context",
   "ru": "Работать с уравнениями в контексте",
   "uz": "Kontekstdagi tenglamalar bilan ishlash"
  },
  {
   "en": "Translate word problems into equations",
   "ru": "Переводить текстовые задачи в уравнения",
   "uz": "Matnli masalalarni tenglamaga aylantirish"
  },
  {
   "en": "Solve multi-step linear equations",
   "ru": "Решать многошаговые линейные уравнения",
   "uz": "Ko‘p bosqichli chiziqli tenglamalarni yechish"
  }
 ]
};
