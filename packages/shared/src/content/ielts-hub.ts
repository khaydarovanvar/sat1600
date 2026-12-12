/* IELTS Study Hub lessons: short strategy lessons per skill, written by SAT1600. In English, like the test. */
import type { IeltsSkill } from "../ielts";

export interface HubLesson {
  id: string;
  skill: IeltsSkill;
  title: string;
  minutes: number;
  intro: string;
  points: string[];
  example?: string;
  /** Where to practise it next. */
  practice: string;
}

export const IELTS_LESSONS: HubLesson[] = [
  // Listening
  { id: "hl-l1", skill: "listening", title: "How the Listening test works", minutes: 4, practice: "/ielts/practice?skill=listening",
    intro: "Four recordings, 40 questions, about 30 minutes. Each recording is played once, and the parts get harder.",
    points: ["Part 1: an everyday conversation (booking, enquiry). Mostly form and note completion.", "Part 2: one speaker about a local place or event. Often maps and multiple choice.", "Part 3: a discussion between students and a tutor. Opinions and agreement matter.", "Part 4: a short lecture. Usually note or sentence completion.", "Use the time before each part to read the questions and predict what kind of word fits each gap."] },
  { id: "hl-l2", skill: "listening", title: "Form and note completion", minutes: 5, practice: "/ielts/practice?skill=listening",
    intro: "You write words or numbers you hear. Most lost marks come from spelling and the word limit.",
    points: ["Check the word limit first: 'NO MORE THAN TWO WORDS AND/OR A NUMBER'.", "Predict the type of answer: a name, a number, a day, a place.", "Speakers often correct themselves: 'nine thirty… no, sorry, nine fifteen'. Write the final answer.", "Spelling must be exact. Names are usually spelled out letter by letter.", "Write numbers as digits: 15, not fifteen."],
    example: "Arrive at: ______ am → the speaker says the tour leaves at 9.30 but you must arrive 15 minutes early, so the answer is 9.15." },
  { id: "hl-l3", skill: "listening", title: "Multiple choice without traps", minutes: 5, practice: "/ielts/practice?skill=listening",
    intro: "All the options are usually mentioned. Only one matches exactly what is meant.",
    points: ["Underline the key idea in the question, not just the topic.", "Expect paraphrase: the recording will not use the same words as the option.", "Wait until the speaker finishes the point before choosing; early details are often distractors.", "If two options seem right, listen for 'but', 'actually' or 'in the end'."] },
  { id: "hl-l4", skill: "listening", title: "Maps and plans", minutes: 4, practice: "/ielts/practice?skill=listening",
    intro: "You label places on a map or plan from directions.",
    points: ["Find the starting point on the map before the recording begins.", "Learn the direction words: opposite, next to, at the end of, on the corner, clockwise.", "Follow the speaker's route with your pen.", "Answers come in order, so if you miss one, move on."] },
  // Reading
  { id: "hl-r1", skill: "reading", title: "How the Reading test works", minutes: 4, practice: "/ielts/practice?skill=reading",
    intro: "Three passages, 40 questions, 60 minutes, and no extra time to transfer answers.",
    points: ["Academic: three long passages from books, journals and magazines.", "General Training: shorter everyday texts first, then work-related texts, then one long passage.", "Plan about 20 minutes per passage, and leave the hardest questions for the end.", "Answers to most question types come in text order; headings and matching do not."] },
  { id: "hl-r2", skill: "reading", title: "True / False / Not Given", minutes: 6, practice: "/ielts/practice?skill=reading",
    intro: "The hardest part is telling FALSE (the text says the opposite) from NOT GIVEN (the text does not say).",
    points: ["TRUE: the text says the same thing in other words.", "FALSE: the text clearly says something that contradicts the statement.", "NOT GIVEN: you cannot know from the text, even if it seems likely.", "Watch for qualifiers: all, some, always, usually, only. One word can change the answer.", "Do not use your own knowledge; use only the passage."],
    example: "Text: 'Urban hives produce more honey than many rural hives.' Statement: 'All urban hives produce more honey than rural hives.' → FALSE? No: the text says 'many', so 'all' is not supported → NOT GIVEN." },
  { id: "hl-r3", skill: "reading", title: "Matching headings", minutes: 5, practice: "/ielts/practice?skill=reading",
    intro: "Each heading sums up the main idea of one paragraph, not a detail in it.",
    points: ["Read the first and last sentences of the paragraph first.", "Ask: what is this paragraph mostly about?", "Beware of headings that repeat a word from the paragraph but describe only a detail.", "Do the easiest paragraphs first and cross out used headings."] },
  { id: "hl-r4", skill: "reading", title: "Skimming, scanning and timing", minutes: 4, practice: "/ielts/practice?skill=reading",
    intro: "You don't have time to read every word carefully. Read in two speeds.",
    points: ["Skim the passage in 2–3 minutes to see what each paragraph is about.", "Scan for names, numbers and dates to find where an answer is.", "Then read that part slowly and carefully.", "If a question takes over 2 minutes, guess, mark it and move on. There is no penalty for wrong answers."] },
  // Writing
  { id: "hl-w1", skill: "writing", title: "Task 1: the overview", minutes: 5, practice: "/ielts/writing",
    intro: "An Academic Task 1 report without an overview rarely scores above 5 for Task Achievement.",
    points: ["The overview states the two or three biggest patterns, with no exact numbers.", "Put it right after your one-sentence introduction.", "Then group details in two body paragraphs and compare them with figures.", "Do not give reasons or opinions; describe only what the chart shows."],
    example: "Overall, car use fell over the period but remained the most common way to travel, while the metro saw the largest increase." },
  { id: "hl-w2", skill: "writing", title: "Task 2: answer the whole question", minutes: 6, practice: "/ielts/writing",
    intro: "Task 2 is worth twice as much as Task 1. Most low Task Response scores come from answering only part of the question.",
    points: ["Identify the question type: opinion, discuss both views, advantages/disadvantages, problem/solution.", "For 'discuss both views and give your opinion', you need both views AND your view.", "State your position in the introduction and keep it the same to the end.", "Each body paragraph: one main idea, explained, with an example.", "Aim for 260–290 words; under 250 loses marks."] },
  { id: "hl-w3", skill: "writing", title: "Coherence and linking", minutes: 4, practice: "/ielts/writing",
    intro: "Good linking is about clear ideas, not long lists of 'Furthermore' and 'Moreover'.",
    points: ["One paragraph = one main idea.", "Use referencing: this, these, such, it, they, instead of repeating nouns.", "Vary linkers: however, as a result, for instance, in contrast.", "Avoid starting every sentence with a linker."] },
  { id: "hl-w4", skill: "writing", title: "Letters (General Training Task 1)", minutes: 4, practice: "/ielts/writing",
    intro: "You must cover all three bullet points in a tone that fits the reader.",
    points: ["Formal (unknown person): 'Dear Sir or Madam', end 'Yours faithfully'.", "Semi-formal (a neighbour, a landlord): 'Dear Mr Smith', end 'Yours sincerely' or 'Kind regards'.", "Informal (a friend): 'Dear Anna', end 'Best wishes'.", "One paragraph per bullet point, plus a short opening and closing line."] },
  // Speaking
  { id: "hl-s1", skill: "speaking", title: "How the Speaking test works", minutes: 4, practice: "/ielts/speaking",
    intro: "A face-to-face conversation with an examiner, 11–14 minutes, recorded.",
    points: ["Part 1 (4–5 min): questions about you, your home, work or studies, hobbies.", "Part 2 (3–4 min): a cue card, 1 minute to prepare, then talk for 1–2 minutes.", "Part 3 (4–5 min): a discussion of wider ideas linked to Part 2.", "Four criteria: fluency and coherence, lexical resource, grammatical range and accuracy, pronunciation."] },
  { id: "hl-s2", skill: "speaking", title: "Extending Part 1 answers", minutes: 4, practice: "/ielts/speaking",
    intro: "One-word answers give the examiner nothing to assess. Two or three sentences is enough.",
    points: ["Answer, then add a reason, then an example or detail.", "Don't memorise answers; examiners notice and mark it down.", "It's fine to say 'That's an interesting question, let me think'."],
    example: "Q: Do you like cooking? → 'Yes, quite a lot, mainly because it relaxes me after classes. At weekends I usually make plov with my mum.'" },
  { id: "hl-s3", skill: "speaking", title: "The Part 2 long turn", minutes: 5, practice: "/ielts/speaking",
    intro: "Use your minute of preparation to plan, not to write full sentences.",
    points: ["Write 4–6 key words, one for each bullet point.", "Talk through the bullets in order; the last one ('explain why') is the most important.", "Use past tenses correctly when you describe an experience.", "Keep going until the examiner stops you, around 2 minutes."] },
  { id: "hl-s4", skill: "speaking", title: "Part 3: giving opinions", minutes: 4, practice: "/ielts/speaking",
    intro: "Part 3 asks for opinions about society, not just your own life.",
    points: ["Give your view, a reason, and a possible counterpoint.", "Useful frames: 'It depends on…', 'On the one hand… on the other…', 'In the long run…'.", "Speculate about the future with 'might', 'is likely to', 'could'.", "Compare past and present: 'Twenty years ago… whereas now…'."] },
];
export const LESSON_BY_ID: Record<string, HubLesson> = Object.fromEntries(IELTS_LESSONS.map((l) => [l.id, l]));
