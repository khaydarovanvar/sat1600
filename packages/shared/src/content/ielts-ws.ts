/* IELTS Writing prompts and Speaking cards. Original SAT1600 samples written in the style of the test, not official IELTS material. */
import type { WritingAttempt } from "../ielts";

export interface ChartData {
  kind: "bar" | "line";
  unit: string;
  labels: string[];
  series: { name: string; values: number[] }[];
}
export interface WritingPrompt {
  id: string;
  task: WritingAttempt["task"];
  title: string;
  /** What the student reads, as on the test paper. */
  prompt: string;
  chart?: ChartData;
  /** Letter bullets (General Task 1). */
  bullets?: string[];
  /** A short plan the student may open for help. */
  plan: string[];
}

export const IELTS_WRITING: WritingPrompt[] = [
  {
    id: "w1a-commute", task: "w1a", title: "How people travel to work",
    prompt: "The chart below shows how workers in one city travelled to work in 2005 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    chart: { kind: "bar", unit: "%", labels: ["Car", "Bus", "Metro", "Bicycle", "Walking"], series: [{ name: "2005", values: [48, 22, 12, 6, 12] }, { name: "2025", values: [31, 18, 27, 14, 10] }] },
    plan: ["Overview: car use fell but stayed the most common; metro and cycling grew the most.", "Paragraph 1: car and bus, both down (48% → 31%, 22% → 18%).", "Paragraph 2: metro more than doubled (12% → 27%), cycling 6% → 14%, walking almost unchanged."],
  },
  {
    id: "w1a-water", task: "w1a", title: "Water use by sector",
    prompt: "The graph below shows water use in three sectors of one country between 1990 and 2020, in billions of cubic metres. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    chart: { kind: "line", unit: "bn m³", labels: ["1990", "2000", "2010", "2020"], series: [{ name: "Agriculture", values: [42, 47, 45, 39] }, { name: "Industry", values: [12, 18, 24, 26] }, { name: "Homes", values: [6, 8, 11, 13] }] },
    plan: ["Overview: agriculture used the most water throughout but peaked in 2000; industry and homes rose steadily.", "Paragraph 1: agriculture 42 → 47 (2000), then fell to 39 by 2020.", "Paragraph 2: industry more than doubled (12 → 26); homes also doubled (6 → 13) but stayed the smallest."],
  },
  {
    id: "w1g-neighbour", task: "w1g", title: "A letter to a neighbour",
    prompt: "Your neighbour has been doing building work at their home, and the noise has been causing you problems. Write a letter to your neighbour. In your letter:",
    bullets: ["describe the problems the noise is causing you", "explain why the timing is difficult for you at the moment", "suggest what your neighbour could do"],
    plan: ["Begin with 'Dear …,' and a friendly opening line; the tone is polite but clear.", "One paragraph for each bullet point.", "End with a friendly closing sentence and 'Best wishes' or 'Kind regards'."],
  },
  {
    id: "w2-online", task: "w2", title: "Online learning",
    prompt: "Some people think that university courses should be offered online so that anyone can study, while others believe students learn better on campus. Discuss both views and give your own opinion.",
    plan: ["Introduction: paraphrase the question and state your view.", "Body 1: benefits of online courses (access, cost, flexibility) with one example.", "Body 2: benefits of campus study (discussion, labs, motivation) with one example.", "Conclusion: restate your opinion clearly."],
  },
  {
    id: "w2-cities", task: "w2", title: "Cars in city centres",
    prompt: "In many cities, traffic and pollution are growing problems. Some people think private cars should be banned from city centres. To what extent do you agree or disagree?",
    plan: ["Introduction: give your position (agree, disagree or partly agree).", "Body 1: the strongest reason for your position, explained and supported.", "Body 2: a second reason, or the other side and why it is weaker.", "Conclusion: sum up your position."],
  },
  {
    id: "w2-work", task: "w2", title: "Working from home",
    prompt: "More and more people now work from home for some or all of the week. Do the advantages of this development outweigh the disadvantages?",
    plan: ["Introduction: say whether advantages outweigh disadvantages.", "Body 1: advantages (time, cost, focus).", "Body 2: disadvantages (isolation, blurred hours) and why they matter less or more.", "Conclusion: your answer to the question."],
  },
];

export interface SpeakingCard {
  id: string;
  part: 1 | 2 | 3;
  title: string;
  /** Part 1 and 3: questions asked one by one. Part 2: the cue card topic line. */
  qs: string[];
  /** Part 2: "You should say" points. */
  points?: string[];
}

export const IELTS_SPEAKING: SpeakingCard[] = [
  { id: "s1-home", part: 1, title: "Your home", qs: ["Do you live in a house or an apartment?", "What is your favourite room in your home? Why?", "Is there anything you would like to change about your home?", "Would you like to live somewhere different in the future?"] },
  { id: "s1-study", part: 1, title: "Study and work", qs: ["Do you work or are you a student?", "What do you enjoy most about your studies or job?", "Is there anything you find difficult about it?", "What would you like to do in the next few years?"] },
  { id: "s1-free", part: 1, title: "Free time", qs: ["What do you usually do in your free time?", "Do you prefer spending free time alone or with others?", "Has the way you spend free time changed since you were a child?", "Is there a new hobby you would like to try?"] },
  { id: "s2-teacher", part: 2, title: "A teacher who helped you", qs: ["Describe a teacher who helped you a lot."], points: ["who this teacher was", "what subject they taught you", "how they helped you", "and explain why you remember this teacher"] },
  { id: "s2-place", part: 2, title: "A place you like to visit", qs: ["Describe a place in your town or city that you like to visit."], points: ["where it is", "how often you go there", "what you do there", "and explain why you like this place"] },
  { id: "s2-skill", part: 2, title: "A skill you learned", qs: ["Describe a useful skill you learned outside school."], points: ["what the skill is", "when and how you learned it", "how difficult it was", "and explain why it is useful to you"] },
  { id: "s3-education", part: 3, title: "Education and teachers", qs: ["What makes a good teacher, in your opinion?", "Do you think technology will replace teachers one day?", "How has education in your country changed in recent years?"] },
  { id: "s3-cities", part: 3, title: "Cities and public places", qs: ["Why do people like spending time in parks and public squares?", "Should governments spend more money on public spaces?", "How might cities look different in thirty years?"] },
];

export const WRITING_BY_ID: Record<string, WritingPrompt> = Object.fromEntries(IELTS_WRITING.map((w) => [w.id, w]));
export const SPEAKING_BY_ID: Record<string, SpeakingCard> = Object.fromEntries(IELTS_SPEAKING.map((c) => [c.id, c]));
