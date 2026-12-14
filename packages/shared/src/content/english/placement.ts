/* English Academy placement estimate: 30 original items, six per level from A1 to C1
   (listening, reading, 2 grammar, 2 vocabulary in that order). Test content is English;
   only the instructions are given in the explanation language. */
import type { PItem } from "../../english";

const LISTEN: PItem["instr"] = {
  en: "Listen and choose the correct answer.",
  ru: "Прослушайте и выберите правильный ответ.",
  uz: "Tinglang va to‘g‘ri javobni tanlang.",
};
const READ: PItem["instr"] = {
  en: "Read the text and choose the correct answer.",
  ru: "Прочитайте текст и выберите правильный ответ.",
  uz: "Matnni o‘qing va to‘g‘ri javobni tanlang.",
};
const GAP: PItem["instr"] = {
  en: "Choose the correct option to fill the gap.",
  ru: "Выберите правильный вариант, чтобы заполнить пропуск.",
  uz: "Bo‘sh joyni to‘ldirish uchun to‘g‘ri variantni tanlang.",
};
const WORD: PItem["instr"] = {
  en: "Choose the word or phrase that best fits the gap.",
  ru: "Выберите слово или выражение, которое лучше всего подходит по смыслу.",
  uz: "Bo‘sh joyga eng mos keladigan so‘z yoki iborani tanlang.",
};
const MEANING: PItem["instr"] = {
  en: "Choose the closest meaning.",
  ru: "Выберите наиболее близкое значение.",
  uz: "Eng yaqin ma’noni tanlang.",
};

export const PLACEMENT: PItem[] = [
  /* ---------- A1 ---------- */
  {
    id: "p-a1-1", level: "a1", skill: "listening", instr: LISTEN,
    say: "I have two brothers and one sister.",
    prompt: "How many brothers does the speaker have?",
    options: ["One", "Two", "Three", "Four"], answer: 1,
  },
  {
    id: "p-a1-2", level: "a1", skill: "reading", instr: READ,
    passage: "Hi, I'm Dilnoza. I live in Tashkent with my parents and my little brother. I am a student. Every morning I walk to school with my friend Aziz. After school, I play tennis.",
    prompt: "How does Dilnoza get to school?",
    options: ["By bus", "By car", "By bike", "On foot"], answer: 3,
  },
  {
    id: "p-a1-3", level: "a1", skill: "grammar", instr: GAP,
    prompt: "My parents ___ teachers. They work at a big school.",
    options: ["is", "am", "are", "be"], answer: 2,
  },
  {
    id: "p-a1-4", level: "a1", skill: "grammar", instr: GAP,
    prompt: "Tom ___ like fish, but he likes chicken.",
    options: ["doesn't", "don't", "isn't", "not"], answer: 0,
  },
  {
    id: "p-a1-5", level: "a1", skill: "vocabulary", instr: WORD,
    prompt: "I'm very thirsty. Can I have a glass of ___, please?",
    options: ["bread", "rice", "cheese", "water"], answer: 3,
  },
  {
    id: "p-a1-6", level: "a1", skill: "vocabulary", instr: WORD,
    prompt: "My mother's brother is my ___.",
    options: ["cousin", "uncle", "nephew", "grandfather"], answer: 1,
  },

  /* ---------- A2 ---------- */
  {
    id: "p-a2-1", level: "a2", skill: "listening", instr: LISTEN,
    say: "I usually take the bus to work, but yesterday it was very late. So I took a taxi and got there just in time.",
    prompt: "How did the speaker get to work yesterday?",
    options: ["By bus", "On foot", "By taxi", "By train"], answer: 2,
  },
  {
    id: "p-a2-2", level: "a2", skill: "reading", instr: READ,
    passage: "Hi Kamola, thanks for inviting me to your birthday party on Saturday. I'd love to come, but I have an English exam on Monday and I need to study all weekend. Can we meet next Wednesday instead? I'd like to give you your present and take you out for ice cream. Love, Nigora",
    prompt: "Why is Nigora writing to Kamola?",
    options: [
      "To say that she can't come to the party",
      "To invite Kamola to her birthday party",
      "To ask Kamola for help with an exam",
      "To thank Kamola for a birthday present",
    ],
    answer: 0,
  },
  {
    id: "p-a2-3", level: "a2", skill: "grammar", instr: GAP,
    prompt: "I ___ my homework yesterday because I felt ill.",
    options: ["don't do", "didn't do", "didn't did", "not did"], answer: 1,
  },
  {
    id: "p-a2-4", level: "a2", skill: "grammar", instr: GAP,
    prompt: "It's ___ today than yesterday, so take a warm coat.",
    options: ["cold", "coldest", "more cold", "colder"], answer: 3,
  },
  {
    id: "p-a2-5", level: "a2", skill: "vocabulary", instr: WORD,
    prompt: "Excuse me, could you ___ a photo of us, please?",
    options: ["make", "do", "take", "give"], answer: 2,
  },
  {
    id: "p-a2-6", level: "a2", skill: "vocabulary", instr: WORD,
    prompt: "I can't find my keys. Can you help me ___ them?",
    options: ["look for", "look at", "look after", "look like"], answer: 0,
  },

  /* ---------- B1 ---------- */
  {
    id: "p-b1-1", level: "b1", skill: "listening", instr: LISTEN,
    say: "Sorry, I can't make it to the meeting at three. My train has been delayed by about forty minutes. Could we start at four instead, or should I just join by phone?",
    prompt: "Which of these does the speaker suggest?",
    options: [
      "Starting the meeting an hour later",
      "Cancelling the meeting",
      "Meeting at the station",
      "Taking a different train",
    ],
    answer: 0,
  },
  {
    id: "p-b1-2", level: "b1", skill: "reading", instr: READ,
    passage: "When Rustam started working from home last year, he thought he would have more free time. In fact, the opposite happened. Without the journey to the office, he began his day earlier and often answered emails late in the evening. After a few months he felt tired all the time. Now he has a simple rule: at six o'clock he closes his laptop and goes for a walk, even if some work is unfinished.",
    prompt: "What was Rustam's main problem when he started working from home?",
    options: [
      "He had too much free time.",
      "He spent too much time on the road.",
      "He ended up working longer hours.",
      "His laptop was too slow for his work.",
    ],
    answer: 2,
  },
  {
    id: "p-b1-3", level: "b1", skill: "grammar", instr: GAP,
    prompt: "“Have you seen Malika today?” “Yes, I ___ her at lunch about an hour ago.”",
    options: ["have seen", "see", "had seen", "saw"], answer: 3,
  },
  {
    id: "p-b1-4", level: "b1", skill: "grammar", instr: GAP,
    prompt: "If you ___ to bed earlier, you won't feel so tired in the morning.",
    options: ["will go", "go", "went", "would go"], answer: 1,
  },
  {
    id: "p-b1-5", level: "b1", skill: "vocabulary", instr: WORD,
    prompt: "I ___ eating fast food last year, and now I feel much healthier.",
    options: ["gave up", "gave in", "gave away", "gave out"], answer: 0,
  },
  {
    id: "p-b1-6", level: "b1", skill: "vocabulary", instr: MEANING,
    prompt: "“I'd love to travel abroad this summer, but I can't afford it.” What does “can't afford it” mean here?",
    options: [
      "I don't have enough time for it.",
      "I'm not allowed to do it.",
      "I'm not interested in it.",
      "I don't have enough money for it.",
    ],
    answer: 3,
  },

  /* ---------- B2 ---------- */
  {
    id: "p-b2-1", level: "b2", skill: "listening", instr: LISTEN,
    say: "I'd been meaning to sign up for the evening photography course for ages. By the time I finally got around to it, every place had already been taken. The school has put me on a waiting list, but apparently people hardly ever drop out once the course has started.",
    prompt: "How likely does the speaker think it is that they will get a place?",
    options: [
      "Very likely",
      "Certain, if they pay in advance",
      "More likely once the course has started",
      "Not very likely",
    ],
    answer: 3,
  },
  {
    id: "p-b2-2", level: "b2", skill: "reading", instr: READ,
    passage: "For decades, city planners assumed that building more roads would reduce traffic. The logic seemed obvious: more space for cars should mean fewer jams. Yet research has repeatedly shown the opposite. When a new lane opens, driving becomes easier for a while, so people who used to take the bus or stay at home start using their cars. Within a few years, the road is as crowded as before. Some cities have even removed roads and found, surprisingly, that traffic in the area did not get worse.",
    prompt: "What is the main point of the text?",
    options: [
      "Cities should build more bus lanes instead of new roads.",
      "Building more roads does not reduce traffic in the long run.",
      "Most drivers would rather take the bus if they had the choice.",
      "Removing roads has made traffic worse in many cities.",
    ],
    answer: 1,
  },
  {
    id: "p-b2-3", level: "b2", skill: "grammar", instr: GAP,
    prompt: "My car ___ at the moment, so I'm taking the bus this week.",
    options: ["is being repaired", "is repairing", "has repaired", "was repairing"], answer: 0,
  },
  {
    id: "p-b2-4", level: "b2", skill: "grammar", instr: GAP,
    prompt: "If you ___ me you were coming, I would have cooked something special.",
    options: ["told", "have told", "had told", "would tell"], answer: 2,
  },
  {
    id: "p-b2-5", level: "b2", skill: "vocabulary", instr: WORD,
    prompt: "The meeting has been ___ until next Thursday because the manager is ill.",
    options: ["called off", "put off", "taken off", "put out"], answer: 1,
  },
  {
    id: "p-b2-6", level: "b2", skill: "vocabulary", instr: WORD,
    prompt: "His ___ to listen to advice eventually cost him his job.",
    options: ["unwilling", "willingly", "unwillingness", "unwillingly"], answer: 2,
  },

  /* ---------- C1 ---------- */
  {
    id: "p-c1-1", level: "c1", skill: "listening", instr: LISTEN,
    say: "Had the council consulted local residents before approving the plan, much of the current opposition could have been avoided. As it is, it finds itself defending a project that, on paper at least, offers genuine benefits to the area. Whether those benefits are ever felt now depends less on the merits of the proposal than on the council's ability to rebuild trust.",
    prompt: "What is the speaker's main point?",
    options: [
      "The plan has real advantages, but the way it was handled now puts it at risk.",
      "The plan offers few real benefits and should be abandoned.",
      "Residents were consulted early on but rejected the plan anyway.",
      "The council has already won back the trust of local residents.",
    ],
    answer: 0,
  },
  {
    id: "p-c1-2", level: "c1", skill: "reading", instr: READ,
    passage: "It is often assumed that bilingual children are at a disadvantage because they must divide their attention between two languages. Early studies appeared to confirm this, reporting smaller vocabularies among bilingual learners. However, these studies typically measured vocabulary in only one language; when researchers began counting words known in either language, the apparent gap largely disappeared. More recent work has gone further, suggesting that constantly switching between languages may strengthen the ability to ignore irrelevant information. Even so, some researchers caution that such advantages are smaller and less consistent than popular accounts imply. The picture, in short, is more nuanced than either early pessimism or recent enthusiasm would suggest.",
    prompt: "Which statement best reflects the writer's view?",
    options: [
      "Bilingual children generally learn fewer words than children who speak one language.",
      "Switching between languages has been proven to improve every kind of thinking skill.",
      "Bilingualism is neither the clear handicap nor the clear advantage it has been claimed to be.",
      "Research on bilingualism has been too unreliable to tell us anything useful.",
    ],
    answer: 2,
  },
  {
    id: "p-c1-3", level: "c1", skill: "grammar", instr: GAP,
    prompt: "Not only ___ the deadline, but they also went over budget.",
    options: ["they missed", "did they miss", "they did miss", "missed they"], answer: 1,
  },
  {
    id: "p-c1-4", level: "c1", skill: "grammar", instr: GAP,
    prompt: "If I ___ that job offer last year, I would be living in London now.",
    options: ["accepted", "would accept", "have accepted", "had accepted"], answer: 3,
  },
  {
    id: "p-c1-5", level: "c1", skill: "vocabulary", instr: WORD,
    prompt: "The link between the diet and improved health is ___ at best: it rests on a single small study with no control group.",
    options: ["robust", "compelling", "tenuous", "inevitable"], answer: 2,
  },
  {
    id: "p-c1-6", level: "c1", skill: "vocabulary", instr: MEANING,
    prompt: "“The final version of the law is a far cry from the bold reform the government originally promised.” What does “a far cry from” mean here?",
    options: ["very different from", "a clear improvement on", "an exact copy of", "a direct response to"], answer: 0,
  },
];
