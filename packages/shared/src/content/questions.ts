/* SAT-style practice questions written for SAT1600 (not official College Board items).
   Math uses \( ... \) for KaTeX. Generated from the original prototype content. */
import type { Question } from "../types";

export const BANK: Record<string, Question> = {
 "m0": {
  "id": "m0",
  "sub": "math",
  "domain": "alg",
  "skill": "a1",
  "difficulty": "e",
  "stem": "If \\(3x + 7 = 22\\), what is the value of \\(x\\)?",
  "choices": [
   "3",
   "5",
   "7",
   "15"
  ],
  "answer": 1,
  "steps": [
   "Subtract 7 from both sides: \\(3x = 15\\).",
   "Divide both sides by 3: \\(x = 5\\)."
  ],
  "whyWrong": {
   "0": "3 is 15 ÷ 5, not 15 ÷ 3.",
   "2": "7 is the constant, not the solution.",
   "3": "15 is the value of \\(3x\\), not \\(x\\)."
  }
 },
 "m1": {
  "id": "m1",
  "sub": "math",
  "domain": "alg",
  "skill": "a2",
  "difficulty": "e",
  "stem": "A line passes through the points (1, 2) and (3, 8). What is the slope of the line?",
  "choices": [
   "2",
   "3",
   "4",
   "6"
  ],
  "answer": 1,
  "steps": [
   "Slope = (8 − 2) ÷ (3 − 1).",
   "= 6 ÷ 2 = 3."
  ]
 },
 "m2": {
  "id": "m2",
  "sub": "math",
  "domain": "alg",
  "skill": "a2",
  "difficulty": "e",
  "stem": "A gym charges a one-time fee of $25 plus $15 per month. Which expression gives the total cost, in dollars, for \\(m\\) months?",
  "choices": [
   "\\(15m + 25\\)",
   "\\(25m + 15\\)",
   "\\(40m\\)",
   "\\(15(m + 25)\\)"
  ],
  "answer": 0,
  "steps": [
   "The $25 fee is paid once, so it is the constant term.",
   "Each month adds $15, so the monthly part is \\(15m\\).",
   "Total cost: \\(15m + 25\\)."
  ]
 },
 "m3": {
  "id": "m3",
  "sub": "math",
  "domain": "adv",
  "skill": "v2",
  "difficulty": "m",
  "stem": "If \\(\\frac{x}{x - 2} = 3\\), what is the value of \\(x\\)?",
  "choices": [
   "−4",
   "−1",
   "3",
   "6"
  ],
  "answer": 2,
  "steps": [
   "Multiply both sides by \\((x - 2)\\): \\(x = 3(x - 2)\\).",
   "Expand: \\(x = 3x - 6\\), so \\(-2x = -6\\).",
   "\\(x = 3\\). Check: 3 ÷ (3 − 2) = 3 ✓"
  ],
  "whyWrong": {
   "0": "Check it: −4 ÷ (−6) is not 3.",
   "1": "Check it: −1 ÷ (−3) is not 3.",
   "3": "Check it: 6 ÷ 4 is not 3."
  }
 },
 "m4": {
  "id": "m4",
  "sub": "math",
  "domain": "alg",
  "skill": "a4",
  "difficulty": "e",
  "stem": "If \\(x + y = 10\\) and \\(x - y = 4\\), what is the value of \\(x\\)?",
  "choices": [
   "3",
   "6",
   "7",
   "14"
  ],
  "answer": 2,
  "steps": [
   "Add the two equations: \\(2x = 14\\).",
   "Divide by 2: \\(x = 7\\)."
  ]
 },
 "m5": {
  "id": "m5",
  "sub": "math",
  "domain": "adv",
  "skill": "v1",
  "difficulty": "e",
  "stem": "The function \\(f\\) is defined by \\(f(x) = x^2 - 4x + 1\\). What is the value of \\(f(3)\\)?",
  "choices": [
   "−2",
   "1",
   "4",
   "22"
  ],
  "answer": 0,
  "steps": [
   "Substitute 3: \\(f(3) = 3^2 - 4(3) + 1\\).",
   "= 9 − 12 + 1 = −2."
  ]
 },
 "m6": {
  "id": "m6",
  "sub": "math",
  "domain": "adv",
  "skill": "v2",
  "difficulty": "m",
  "stem": "What are the solutions to \\(x^2 - 5x + 6 = 0\\)?",
  "choices": [
   "1 and 6",
   "2 and 3",
   "−2 and −3",
   "−1 and 6"
  ],
  "answer": 1,
  "steps": [
   "Factor: \\((x - 2)(x - 3) = 0\\).",
   "So \\(x = 2\\) or \\(x = 3\\)."
  ]
 },
 "m7": {
  "id": "m7",
  "sub": "math",
  "domain": "adv",
  "skill": "v3",
  "difficulty": "e",
  "stem": "Which expression is equivalent to \\((2x)^3\\)?",
  "choices": [
   "\\(6x\\)",
   "\\(6x^3\\)",
   "\\(8x^3\\)",
   "\\(2x^3\\)"
  ],
  "answer": 2,
  "steps": [
   "Raise each factor to the 3rd power: \\((2x)^3 = 2^3 \\cdot  x^3\\).",
   "\\(= 8x^3\\)."
  ]
 },
 "m8": {
  "id": "m8",
  "sub": "math",
  "domain": "adv",
  "skill": "v2",
  "difficulty": "m",
  "stem": "If \\(2^{x + 1} = 32\\), what is the value of \\(x\\)?",
  "choices": [
   "3",
   "4",
   "5",
   "16"
  ],
  "answer": 1,
  "steps": [
   "Write 32 as a power of 2: 32 = 2⁵.",
   "So \\(x + 1 = 5\\), and \\(x = 4\\)."
  ]
 },
 "m9": {
  "id": "m9",
  "sub": "math",
  "domain": "adv",
  "skill": "v3",
  "difficulty": "e",
  "stem": "Which expression is equivalent to \\((x + 3)^2\\)?",
  "choices": [
   "\\(x^2 + 9\\)",
   "\\(x^2 + 6x + 9\\)",
   "\\(x^2 + 3x + 9\\)",
   "\\(x^2 + 6x + 6\\)"
  ],
  "answer": 1,
  "steps": [
   "Use \\((a + b)^2 = a^2 + 2ab + b^2\\).",
   "\\((x + 3)^2 = x^2 + 6x + 9\\)."
  ]
 },
 "m10": {
  "id": "m10",
  "sub": "math",
  "domain": "psda",
  "skill": "p2",
  "difficulty": "e",
  "stem": "What is 30% of 250?",
  "choices": [
   "25",
   "55",
   "75",
   "83"
  ],
  "answer": 2,
  "steps": [
   "30% = 0.30.",
   "0.30 × 250 = 75."
  ]
 },
 "m11": {
  "id": "m11",
  "sub": "math",
  "domain": "psda",
  "skill": "p3",
  "difficulty": "e",
  "stem": "What is the mean of the data set 4, 8, 10, 14?",
  "choices": [
   "8",
   "9",
   "10",
   "12"
  ],
  "answer": 1,
  "steps": [
   "Add the values: 4 + 8 + 10 + 14 = 36.",
   "Divide by 4: 36 ÷ 4 = 9."
  ]
 },
 "m12": {
  "id": "m12",
  "sub": "math",
  "domain": "psda",
  "skill": "p1",
  "difficulty": "e",
  "stem": "A car travels 180 miles in 3 hours at a constant speed. At this speed, how many miles will it travel in 5 hours?",
  "choices": [
   "240",
   "280",
   "300",
   "360"
  ],
  "answer": 2,
  "steps": [
   "Speed = 180 ÷ 3 = 60 miles per hour.",
   "Distance in 5 hours = 60 × 5 = 300 miles."
  ]
 },
 "m13": {
  "id": "m13",
  "sub": "math",
  "domain": "psda",
  "skill": "p2",
  "difficulty": "m",
  "stem": "A jacket costs $80. Its price increases by 15%. What is the new price?",
  "choices": [
   "$88",
   "$92",
   "$95",
   "$96"
  ],
  "answer": 1,
  "steps": [
   "15% of 80 = 0.15 × 80 = 12.",
   "New price = 80 + 12 = $92."
  ]
 },
 "m14": {
  "id": "m14",
  "sub": "math",
  "domain": "psda",
  "skill": "p5",
  "difficulty": "e",
  "stem": "A bag contains 4 red marbles and 6 blue marbles. If one marble is chosen at random, what is the probability that it is red?",
  "choices": [
   "\\(\\frac{1}{4}\\)",
   "\\(\\frac{2}{5}\\)",
   "\\(\\frac{2}{3}\\)",
   "\\(\\frac{3}{5}\\)"
  ],
  "answer": 1,
  "steps": [
   "Total marbles: 4 + 6 = 10.",
   "P(red)\\(= 4 \\div  10 = \\frac{2}{5}\\)."
  ]
 },
 "m15": {
  "id": "m15",
  "sub": "math",
  "domain": "geo",
  "skill": "g3",
  "difficulty": "e",
  "stem": "A right triangle has legs of length 6 and 8. What is the length of its hypotenuse?",
  "choices": [
   "10",
   "12",
   "14",
   "48"
  ],
  "answer": 0,
  "steps": [
   "Pythagorean theorem: \\(c^2 = 6^2 + 8^2 = 36 + 64 = 100\\).",
   "\\(c = 10\\)."
  ]
 },
 "m16": {
  "id": "m16",
  "sub": "math",
  "domain": "geo",
  "skill": "g4",
  "difficulty": "e",
  "stem": "What is the area of a circle with radius 3?",
  "choices": [
   "3π",
   "6π",
   "9π",
   "18π"
  ],
  "answer": 2,
  "steps": [
   "Area of a circle: \\(A = \\pi r^2\\).",
   "\\(A = \\pi (3)^2 = 9\\pi\\)."
  ]
 },
 "m17": {
  "id": "m17",
  "sub": "math",
  "domain": "geo",
  "skill": "g2",
  "difficulty": "e",
  "stem": "Two angles of a triangle measure 50° and 60°. What is the measure of the third angle?",
  "choices": [
   "60°",
   "70°",
   "80°",
   "90°"
  ],
  "answer": 1,
  "steps": [
   "The angles of a triangle add up to 180°.",
   "180° − 50° − 60° = 70°."
  ]
 },
 "m18": {
  "id": "m18",
  "sub": "math",
  "domain": "geo",
  "skill": "g3",
  "difficulty": "m",
  "stem": "In a right triangle, angle θ is acute and sin θ \\(= \\frac{3}{5}\\). What is cos θ?",
  "choices": [
   "\\(\\frac{3}{4}\\)",
   "\\(\\frac{4}{3}\\)",
   "\\(\\frac{4}{5}\\)",
   "\\(\\frac{5}{4}\\)"
  ],
  "answer": 2,
  "steps": [
   "sin θ = opposite ÷ hypotenuse = 3 ÷ 5, so use a triangle with opposite side 3 and hypotenuse 5.",
   "Adjacent side \\(= \\sqrt{5^2 - 3^2} = 4\\).",
   "cos θ = adjacent ÷ hypotenuse \\(= \\frac{4}{5}\\)."
  ]
 },
 "m19": {
  "id": "m19",
  "sub": "math",
  "domain": "geo",
  "skill": "g1",
  "difficulty": "e",
  "stem": "A rectangle has a perimeter of 30 and a length of 9. What is its width?",
  "choices": [
   "6",
   "12",
   "15",
   "21"
  ],
  "answer": 0,
  "steps": [
   "Perimeter = 2(length + width), so \\(30 = 2(9 + w)\\).",
   "\\(15 = 9 + w\\), so \\(w = 6\\)."
  ]
 },
 "m20": {
  "id": "m20",
  "sub": "math",
  "domain": "alg",
  "skill": "a1",
  "difficulty": "m",
  "stem": "If \\(4(x - 1) = 2x + 10\\), what is the value of \\(x\\)?",
  "choices": [
   "3",
   "5",
   "7",
   "9"
  ],
  "answer": 2,
  "steps": [
   "Distribute: \\(4x - 4 = 2x + 10\\).",
   "Subtract \\(2x\\) and add 4: \\(2x = 14\\).",
   "\\(x = 7\\)."
  ]
 },
 "m21": {
  "id": "m21",
  "sub": "math",
  "domain": "alg",
  "skill": "a5",
  "difficulty": "e",
  "stem": "Which value of \\(x\\) satisfies the inequality \\(2x - 5 > 9\\)?",
  "choices": [
   "5",
   "6",
   "7",
   "8"
  ],
  "answer": 3,
  "steps": [
   "Add 5 to both sides: \\(2x > 14\\).",
   "Divide by 2: \\(x > 7\\). Only 8 is greater than 7."
  ]
 },
 "m22": {
  "id": "m22",
  "sub": "math",
  "domain": "alg",
  "skill": "a3",
  "difficulty": "e",
  "stem": "The line \\(y = 2x + b\\) passes through the point (3, 11). What is the value of \\(b\\)?",
  "choices": [
   "3",
   "5",
   "7",
   "11"
  ],
  "answer": 1,
  "steps": [
   "Substitute the point: \\(11 = 2(3) + b\\).",
   "\\(11 = 6 + b\\), so \\(b = 5\\)."
  ]
 },
 "m23": {
  "id": "m23",
  "sub": "math",
  "domain": "alg",
  "skill": "a4",
  "difficulty": "m",
  "stem": "If \\(2x + y = 11\\) and \\(x - y = 1\\), what is the value of \\(y\\)?",
  "choices": [
   "2",
   "3",
   "4",
   "5"
  ],
  "answer": 1,
  "steps": [
   "Add the equations: \\(3x = 12\\), so \\(x = 4\\).",
   "Substitute: \\(4 - y = 1\\), so \\(y = 3\\)."
  ]
 },
 "m24": {
  "id": "m24",
  "sub": "math",
  "domain": "alg",
  "skill": "a2",
  "difficulty": "m",
  "stem": "A plumber charges a $60 visit fee plus $45 per hour. The total bill is $240. How many hours did the plumber work?",
  "choices": [
   "3",
   "4",
   "5",
   "6"
  ],
  "answer": 1,
  "steps": [
   "Write the equation: \\(60 + 45h = 240\\).",
   "\\(45h = 180\\), so \\(h = 4\\)."
  ]
 },
 "m25": {
  "id": "m25",
  "sub": "math",
  "domain": "adv",
  "skill": "v1",
  "difficulty": "m",
  "stem": "If \\(g(x) = 2x^2 - 3\\), what is the value of \\(g(-2)\\)?",
  "choices": [
   "−11",
   "−5",
   "5",
   "11"
  ],
  "answer": 2,
  "steps": [
   "Substitute −2: \\(g(-2) = 2(-2)^2 - 3\\).",
   "\\((-2)^2 = 4\\), so 2(4) − 3 = 5."
  ]
 },
 "m26": {
  "id": "m26",
  "sub": "math",
  "domain": "adv",
  "skill": "v3",
  "difficulty": "e",
  "stem": "Which expression is equivalent to \\((x - 4)(x + 4)\\)?",
  "choices": [
   "\\(x^2 - 16\\)",
   "\\(x^2 + 16\\)",
   "\\(x^2 - 8x - 16\\)",
   "\\(x^2 - 8\\)"
  ],
  "answer": 0,
  "steps": [
   "This is a difference of squares: \\((a - b)(a + b) = a^2 - b^2\\).",
   "\\((x - 4)(x + 4) = x^2 - 16\\)."
  ]
 },
 "m27": {
  "id": "m27",
  "sub": "math",
  "domain": "adv",
  "skill": "v2",
  "difficulty": "h",
  "stem": "What is the positive solution to the equation \\(x^2 = 2x + 15\\)?",
  "choices": [
   "3",
   "5",
   "15",
   "17"
  ],
  "answer": 1,
  "steps": [
   "Move all terms to one side: \\(x^2 - 2x - 15 = 0\\).",
   "Factor: \\((x - 5)(x + 3) = 0\\).",
   "The solutions are 5 and −3, so the positive solution is 5."
  ]
 },
 "m28": {
  "id": "m28",
  "sub": "math",
  "domain": "psda",
  "skill": "p3",
  "difficulty": "e",
  "stem": "What is the median of the data set 3, 7, 7, 9, 14?",
  "choices": [
   "7",
   "8",
   "9",
   "14"
  ],
  "answer": 0,
  "steps": [
   "The values are already in order.",
   "The middle (3rd) value is 7."
  ]
 },
 "m29": {
  "id": "m29",
  "sub": "math",
  "domain": "psda",
  "skill": "p4",
  "difficulty": "m",
  "stem": "A line of best fit for test scores is \\(y = 1.5x + 20\\), where \\(x\\) is the number of hours studied. What score does the model predict for 10 hours of study?",
  "choices": [
   "30",
   "35",
   "40",
   "45"
  ],
  "answer": 1,
  "steps": [
   "Substitute \\(x = 10\\): \\(y = 1.5(10) + 20\\).",
   "\\(y = 15 + 20 = 35\\)."
  ]
 },
 "m30": {
  "id": "m30",
  "sub": "math",
  "domain": "geo",
  "skill": "g1",
  "difficulty": "e",
  "stem": "A rectangular box has a length of 5, a width of 4 and a height of 3. What is its volume?",
  "choices": [
   "12",
   "47",
   "60",
   "94"
  ],
  "answer": 2,
  "steps": [
   "Volume of a rectangular box = length × width × height.",
   "5 × 4 × 3 = 60."
  ]
 },
 "m31": {
  "id": "m31",
  "sub": "math",
  "domain": "geo",
  "skill": "g4",
  "difficulty": "m",
  "stem": "A circle has a circumference of 10π. What is its radius?",
  "choices": [
   "5",
   "10",
   "20",
   "25"
  ],
  "answer": 0,
  "steps": [
   "Circumference \\(= 2\\pi r\\), so \\(2\\pi r = 10\\pi\\).",
   "\\(r = 5\\)."
  ]
 },
 "m32": {
  "id": "m32",
  "sub": "math",
  "domain": "psda",
  "skill": "p6",
  "difficulty": "m",
  "stem": "In a random sample of 200 students at a school, 120 said they walk to school. Based on the sample, about how many of the school’s 1,500 students walk to school?",
  "choices": [
   "600",
   "750",
   "900",
   "1,200"
  ],
  "answer": 2,
  "steps": [
   "Sample proportion: 120 ÷ 200 = 0.6.",
   "Estimate: 0.6 × 1,500 = 900."
  ]
 },
 "m33": {
  "id": "m33",
  "sub": "math",
  "domain": "alg",
  "skill": "a4",
  "difficulty": "h",
  "stem": "The system \\(3x + 2y = 12\\) and \\(6x + ky = 24\\) has infinitely many solutions. What is the value of \\(k\\)?",
  "choices": [
   "2",
   "4",
   "6",
   "8"
  ],
  "answer": 1,
  "steps": [
   "Infinitely many solutions means the second equation is a multiple of the first.",
   "Multiplying the first equation by 2 gives \\(6x + 4y = 24\\).",
   "So \\(k = 4\\)."
  ]
 },
 "r0": {
  "id": "r0",
  "sub": "rw",
  "domain": "cs",
  "skill": "c1",
  "difficulty": "e",
  "stem": "Which choice completes the text with the most logical and precise word?",
  "choices": [
   "lucid",
   "obscure",
   "hesitant",
   "redundant"
  ],
  "answer": 0,
  "steps": [
   "The clue “even students with no background could follow it” tells you the explanation was clear.",
   "“Lucid” means clear and easy to understand."
  ],
  "passage": "The scientist’s explanation was so <span class=\"blank\"></span> that even students with no background in chemistry could follow it."
 },
 "r1": {
  "id": "r1",
  "sub": "rw",
  "domain": "cs",
  "skill": "c1",
  "difficulty": "e",
  "stem": "Which choice completes the text with the most logical and precise word?",
  "choices": [
   "reinforced",
   "reconsidered",
   "concealed",
   "celebrated"
  ],
  "answer": 1,
  "steps": [
   "“Although … initially rejected … later” signals a change after new evidence.",
   "“Reconsidered” means thought about again and changed."
  ],
  "passage": "Although the committee initially rejected the proposal, it later <span class=\"blank\"></span> its position after reviewing new evidence."
 },
 "r2": {
  "id": "r2",
  "sub": "rw",
  "domain": "cs",
  "skill": "c1",
  "difficulty": "m",
  "stem": "Which choice completes the text with the most logical and precise word?",
  "choices": [
   "economical",
   "extravagant",
   "careless",
   "ornamental"
  ],
  "answer": 0,
  "steps": [
   "“Precise” and “no unnecessary words” describe a style that uses words sparingly.",
   "“Economical” here means using no more than is needed."
  ],
  "passage": "The essay is admired for its <span class=\"blank\"></span> style: every sentence is precise, and there are no unnecessary words."
 },
 "r3": {
  "id": "r3",
  "sub": "rw",
  "domain": "cs",
  "skill": "c2",
  "difficulty": "m",
  "stem": "Which choice best describes the function of the second sentence in the overall structure of the text?",
  "choices": [
   "It challenges the assumption described in the first sentence.",
   "It gives an example that supports the first sentence.",
   "It introduces a topic unrelated to the first sentence.",
   "It restates the first sentence in different words."
  ],
  "answer": 0,
  "steps": [
   "The first sentence states a common assumption.",
   "The second begins “In fact” and gives evidence against it, so it challenges the assumption."
  ],
  "passage": "Many people assume that deserts are nearly lifeless. In fact, the Sonoran Desert supports a remarkable variety of plants and animals, many of which have adapted to survive with very little water."
 },
 "r4": {
  "id": "r4",
  "sub": "rw",
  "domain": "ii",
  "skill": "i1",
  "difficulty": "e",
  "stem": "According to the text, what does the length of the waggle indicate?",
  "choices": [
   "The type of food that was found",
   "The distance to the food",
   "The direction of the sun",
   "The number of bees needed"
  ],
  "answer": 1,
  "steps": [
   "The text says “the length of the waggle shows how far away the food is.”",
   "So the length indicates the distance to the food."
  ],
  "passage": "Honeybees share the location of food through a movement called the waggle dance. The angle of the dance shows the direction of the food relative to the sun, and the length of the waggle shows how far away the food is."
 },
 "r5": {
  "id": "r5",
  "sub": "rw",
  "domain": "ii",
  "skill": "i1",
  "difficulty": "e",
  "stem": "Which choice best states the main idea of the text?",
  "choices": [
   "Urban gardens offer several benefits beyond food.",
   "Urban gardens are expensive to maintain.",
   "Bees prefer cities to rural areas.",
   "Vegetables grow faster in cities."
  ],
  "answer": 0,
  "steps": [
   "The text lists several benefits: cooler temperatures, a place to meet, and habitat for pollinators.",
   "The main idea is that urban gardens offer benefits beyond food."
  ],
  "passage": "Urban gardens do more than provide fresh vegetables. They can lower nearby temperatures, give neighbors a place to meet, and create habitat for pollinators such as bees and butterflies."
 },
 "r6": {
  "id": "r6",
  "sub": "rw",
  "domain": "ii",
  "skill": "i3",
  "difficulty": "m",
  "stem": "Which conclusion is most reasonable based on the text?",
  "choices": [
   "Water has no effect on plant growth.",
   "Light likely affected how tall the plants grew.",
   "Plants in dark corners need more water.",
   "Windows add nutrients to the air."
  ],
  "answer": 1,
  "steps": [
   "The only difference between the two groups was their location: near a window or in a dark corner.",
   "Water was the same, so light is the most reasonable explanation."
  ],
  "passage": "A student noticed that plants placed near a window grew taller than identical plants kept in a dark corner, even though both groups received the same amount of water."
 },
 "r7": {
  "id": "r7",
  "sub": "rw",
  "domain": "ii",
  "skill": "i2",
  "difficulty": "m",
  "stem": "Which finding, if true, would most directly support the student’s claim?",
  "choices": [
   "Participants who read a printed story recalled more details than those who read it on a tablet.",
   "Most participants said they preferred reading on tablets.",
   "Tablets are lighter and easier to carry than printed books.",
   "Some participants read faster on screens than on paper."
  ],
  "answer": 0,
  "steps": [
   "The claim compares memory after reading print versus a screen.",
   "Only the first choice reports a finding that directly compares recall on paper and on a tablet."
  ],
  "passage": "A student claims that people remember details better when they read printed text than when they read the same text on a screen."
 },
 "r8": {
  "id": "r8",
  "sub": "rw",
  "domain": "ii",
  "skill": "i2",
  "difficulty": "e",
  "stem": "Based on the text, how many students said they have no fixed study time?",
  "choices": [
   "30",
   "50",
   "70",
   "80"
  ],
  "answer": 0,
  "steps": [
   "120 + 50 = 170 students study at a fixed time.",
   "200 − 170 = 30 students have no fixed study time."
  ],
  "passage": "In a survey of 200 students, 120 said they usually study in the evening and 50 said they usually study in the morning. The rest said they have no fixed study time."
 },
 "r9": {
  "id": "r9",
  "sub": "rw",
  "domain": "cs",
  "skill": "c2",
  "difficulty": "e",
  "stem": "Which choice best describes the main purpose of the text?",
  "choices": [
   "To describe earlier methods of preserving food",
   "To argue that refrigeration is unnecessary",
   "To explain how refrigerators work",
   "To compare the taste of preserved foods"
  ],
  "answer": 0,
  "steps": [
   "The text lists salting, drying and smoking as ways food was kept.",
   "Its purpose is to describe earlier preservation methods."
  ],
  "passage": "Before the invention of refrigeration, people preserved food by salting, drying, or smoking it."
 },
 "r10": {
  "id": "r10",
  "sub": "rw",
  "domain": "sec",
  "skill": "s2",
  "difficulty": "e",
  "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
  "choices": [
   "have",
   "has",
   "were",
   "are"
  ],
  "answer": 1,
  "steps": [
   "The subject is “team”; “of researchers” is only a describing phrase.",
   "A singular subject takes the singular verb “has”."
  ],
  "passage": "The team of researchers <span class=\"blank\"></span> published its findings last spring."
 },
 "r11": {
  "id": "r11",
  "sub": "rw",
  "domain": "sec",
  "skill": "s1",
  "difficulty": "m",
  "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
  "choices": [
   "artists;",
   "artists:",
   "artists, and",
   "artists"
  ],
  "answer": 1,
  "steps": [
   "The words after the blank list the three artists.",
   "A colon introduces a list after a complete clause."
  ],
  "passage": "The museum’s new exhibit features three <span class=\"blank\"></span> a painter, a sculptor, and a photographer."
 },
 "r12": {
  "id": "r12",
  "sub": "rw",
  "domain": "sec",
  "skill": "s2",
  "difficulty": "e",
  "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
  "choices": [
   "are",
   "were",
   "is",
   "be"
  ],
  "answer": 2,
  "steps": [
   "“Each” is singular.",
   "So the verb must be “is”."
  ],
  "passage": "Each of the students <span class=\"blank\"></span> responsible for bringing a calculator to the exam."
 },
 "r13": {
  "id": "r13",
  "sub": "rw",
  "domain": "sec",
  "skill": "s2",
  "difficulty": "h",
  "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
  "choices": [
   "the data were recorded by the students.",
   "the students recorded the data.",
   "recording the data was the next step.",
   "the data was recorded."
  ],
  "answer": 1,
  "steps": [
   "The opening phrase “After finishing the experiment” must describe whoever finished it.",
   "The words right after the comma must therefore be “the students”."
  ],
  "passage": "After finishing the experiment, <span class=\"blank\"></span>"
 },
 "r14": {
  "id": "r14",
  "sub": "rw",
  "domain": "sec",
  "skill": "s1",
  "difficulty": "m",
  "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
  "choices": [
   ", is",
   "is",
   "; is",
   ": is"
  ],
  "answer": 0,
  "steps": [
   "“which was first published in 1952” is extra (nonessential) information.",
   "It must be closed with a comma before the main verb “is”."
  ],
  "passage": "The novel, which was first published in 1952<span class=\"blank\"></span> still popular with readers today."
 },
 "r15": {
  "id": "r15",
  "sub": "rw",
  "domain": "sec",
  "skill": "s2",
  "difficulty": "m",
  "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
  "choices": [
   "to ride bikes.",
   "riding bikes.",
   "she rides bikes.",
   "rode bikes."
  ],
  "answer": 1,
  "steps": [
   "The list uses -ing forms: hiking, swimming.",
   "“riding bikes” keeps the list parallel."
  ],
  "passage": "On weekends, she enjoys hiking, swimming, and <span class=\"blank\"></span>"
 },
 "r16": {
  "id": "r16",
  "sub": "rw",
  "domain": "eoi",
  "skill": "e2",
  "difficulty": "e",
  "stem": "Which choice completes the text with the most logical transition?",
  "choices": [
   "Therefore,",
   "For example,",
   "However,",
   "Similarly,"
  ],
  "answer": 2,
  "steps": [
   "The first sentence gives a benefit; the second gives a drawback.",
   "“However” signals this contrast."
  ],
  "passage": "Solar panels can reduce a household’s electricity bills. <span class=\"blank\"></span> they can be expensive to install."
 },
 "r17": {
  "id": "r17",
  "sub": "rw",
  "domain": "eoi",
  "skill": "e2",
  "difficulty": "e",
  "stem": "Which choice completes the text with the most logical transition?",
  "choices": [
   "Nevertheless,",
   "As a result,",
   "In contrast,",
   "For instance,"
  ],
  "answer": 1,
  "steps": [
   "More bike lanes came first; more cycling followed.",
   "“As a result” signals cause and effect."
  ],
  "passage": "The city added twenty miles of protected bike lanes. <span class=\"blank\"></span> more residents began cycling to work the following year."
 },
 "r18": {
  "id": "r18",
  "sub": "rw",
  "domain": "eoi",
  "skill": "e1",
  "difficulty": "e",
  "stem": "The student wants to emphasize the purpose of the Great Wall. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
  "choices": [
   "The Great Wall of China was built mainly to protect against invasions.",
   "The Great Wall of China is a series of fortifications.",
   "The Great Wall of China was built over many centuries.",
   "The Great Wall of China is located in China."
  ],
  "answer": 0,
  "steps": [
   "The goal is to emphasize the wall’s purpose.",
   "Only the first choice states its purpose."
  ],
  "passage": "While researching a topic, a student took these notes:<br>• The Great Wall of China is a series of fortifications.<br>• It was built and rebuilt over many centuries.<br>• Its main purpose was to protect against invasions."
 },
 "r19": {
  "id": "r19",
  "sub": "rw",
  "domain": "eoi",
  "skill": "e2",
  "difficulty": "m",
  "stem": "Which choice completes the text with the most logical transition?",
  "choices": [
   "Moreover,",
   "Instead,",
   "Consequently,",
   "Nevertheless,"
  ],
  "answer": 0,
  "steps": [
   "The second sentence adds another, similar ability.",
   "“Moreover” signals added information."
  ],
  "passage": "Octopuses can change the color of their skin in a fraction of a second. <span class=\"blank\"></span> some species can also change the texture of their skin to match rocks or coral."
 },
 "r20": {
  "id": "r20",
  "sub": "rw",
  "domain": "cs",
  "skill": "c1",
  "difficulty": "m",
  "stem": "Which choice completes the text with the most logical and precise word?",
  "choices": [
   "functional",
   "whimsical",
   "fragile",
   "temporary"
  ],
  "answer": 0,
  "steps": [
   "The clue “every part served a structural purpose” points to a practical design.",
   "“Functional” means designed to be practical and useful."
  ],
  "passage": "The new bridge’s design was deliberately <span class=\"blank\"></span>: engineers avoided decoration so that every part served a structural purpose."
 },
 "r21": {
  "id": "r21",
  "sub": "rw",
  "domain": "cs",
  "skill": "c3",
  "difficulty": "h",
  "stem": "Based on the texts, how would the author of Text 2 most likely respond to the historians in Text 1?",
  "choices": [
   "By arguing that printed ideas reached a broader audience than the historians suggest",
   "By agreeing that only wealthy people could read",
   "By claiming the printing press was invented later than believed",
   "By stating that pamphlets were too expensive for workers"
  ],
  "answer": 0,
  "steps": [
   "Text 1 says ideas spread mainly among the wealthy.",
   "Text 2 gives evidence that ordinary workers were reached too, so it would say the audience was broader."
  ],
  "passage": "<b>Text 1</b><br>Some historians argue that the printing press spread new ideas mainly among wealthy readers.<br><br><b>Text 2</b><br>Recent studies of cheap pamphlets show that printed material also reached ordinary workers, who often read aloud to one another."
 },
 "r22": {
  "id": "r22",
  "sub": "rw",
  "domain": "ii",
  "skill": "i3",
  "difficulty": "m",
  "stem": "Which choice most logically follows from the text?",
  "choices": [
   "Shorter legs may help the lizards hold on during strong winds.",
   "Shorter legs make the lizards run faster on sand.",
   "Leg length is unrelated to the lizards’ environment.",
   "Only young lizards have shorter legs."
  ],
  "answer": 0,
  "steps": [
   "The windy island lizards have shorter legs, and shorter legs help with gripping.",
   "The logical conclusion links short legs to holding on in the wind."
  ],
  "passage": "Researchers found that lizards of one species living on a windy island have shorter legs than lizards of the same species on a calm island nearby. Shorter legs help lizards grip branches tightly."
 },
 "r23": {
  "id": "r23",
  "sub": "rw",
  "domain": "sec",
  "skill": "s1",
  "difficulty": "m",
  "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
  "choices": [
   "city, crews",
   "city; crews",
   "city crews",
   "city, and, crews"
  ],
  "answer": 1,
  "steps": [
   "Both parts are complete sentences: “The storm knocked out power across the city” and “crews worked through the night”.",
   "Two complete sentences can be joined with a semicolon."
  ],
  "passage": "The storm knocked out power across the <span class=\"blank\"></span> worked through the night to restore it."
 },
 "r24": {
  "id": "r24",
  "sub": "rw",
  "domain": "sec",
  "skill": "s2",
  "difficulty": "h",
  "stem": "Which choice completes the text so that it conforms to the conventions of Standard English?",
  "choices": [
   "was",
   "were",
   "is",
   "has been"
  ],
  "answer": 1,
  "steps": [
   "With “neither … nor”, the verb agrees with the nearer subject.",
   "The nearer subject is “players” (plural), and the sentence is in the past, so use “were”."
  ],
  "passage": "Neither the coach nor the players <span class=\"blank\"></span> ready for the sudden change in the weather."
 },
 "r25": {
  "id": "r25",
  "sub": "rw",
  "domain": "eoi",
  "skill": "e2",
  "difficulty": "m",
  "stem": "Which choice completes the text with the most logical transition?",
  "choices": [
   "In addition,",
   "In contrast,",
   "As a result,",
   "For example,"
  ],
  "answer": 0,
  "steps": [
   "The second sentence adds another way desert plants get water.",
   "“In addition” signals added information."
  ],
  "passage": "Most desert plants store water in thick stems or leaves. <span class=\"blank\"></span> some desert plants grow roots that reach water deep below the surface."
 },
 "r26": {
  "id": "r26",
  "sub": "rw",
  "domain": "eoi",
  "skill": "e1",
  "difficulty": "m",
  "stem": "The student wants to emphasize how quickly bamboo grows. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
  "choices": [
   "Bamboo can grow up to 90 cm in a single day.",
   "Bamboo is used for building, paper and food.",
   "Bamboo releases more oxygen than many trees.",
   "Bamboo is a plant found in many countries."
  ],
  "answer": 0,
  "steps": [
   "The goal is the speed of growth.",
   "Only the first choice gives a growth rate."
  ],
  "passage": "While researching a topic, a student took these notes:<br>• Bamboo can grow up to 90 cm in a single day.<br>• It is used for building, paper and food.<br>• It releases more oxygen than many trees."
 },
 "r27": {
  "id": "r27",
  "sub": "rw",
  "domain": "ii",
  "skill": "i2",
  "difficulty": "m",
  "stem": "Which choice best describes the data?",
  "choices": [
   "Town A’s recycling rate increased, while Town B’s stayed the same.",
   "Both towns’ recycling rates increased.",
   "Town B recycled a greater share than Town A in 2023.",
   "Town A’s recycling rate decreased."
  ],
  "answer": 0,
  "steps": [
   "Town A went from 40% to 55%: an increase.",
   "Town B stayed at 50%: no change."
  ],
  "passage": "A table shows recycling rates for two towns. Town A recycled 40% of its waste in 2020 and 55% in 2023. Town B recycled 50% of its waste in both years."
 }
};

/** Diagnostic sets: 20 questions per section, and a shorter 10 + 10 mix for "Both". */
export const DIAGNOSTIC = {
 "math": [
  "m0",
  "m1",
  "m2",
  "m3",
  "m4",
  "m5",
  "m6",
  "m7",
  "m8",
  "m9",
  "m10",
  "m11",
  "m12",
  "m13",
  "m14",
  "m15",
  "m16",
  "m17",
  "m18",
  "m19"
 ],
 "rw": [
  "r0",
  "r1",
  "r2",
  "r3",
  "r4",
  "r5",
  "r6",
  "r7",
  "r8",
  "r9",
  "r10",
  "r11",
  "r12",
  "r13",
  "r14",
  "r15",
  "r16",
  "r17",
  "r18",
  "r19"
 ],
 "both": {
  "math": [
   "m0",
   "m1",
   "m2",
   "m3",
   "m5",
   "m6",
   "m10",
   "m12",
   "m15",
   "m18"
  ],
  "rw": [
   "r0",
   "r3",
   "r4",
   "r5",
   "r7",
   "r10",
   "r12",
   "r14",
   "r16",
   "r18"
  ]
 }
} as const;
