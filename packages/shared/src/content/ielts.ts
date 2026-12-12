/* Original IELTS-style practice material (sample set, written for SAT1600; not taken from any published test). */
import type { IeltsSet, ListeningSet, ReadingSet } from "../ielts";

const TFNG = "Do the following statements agree with the information given in the passage? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.";

export const IELTS_READING: ReadingSet[] = [
  {
    id: "r-bees", kind: "reading", module: "academic", level: "core", minutes: 20,
    title: "The return of the urban beekeeper", source: "Academic Reading · Passage-style",
    paras: [
      { key: "A", text: "Twenty years ago, a beehive on a city rooftop would have surprised most residents. Today, hives sit on hotels, office blocks and even railway stations in cities from London to Tokyo. Urban beekeeping has grown so quickly that some city councils now keep official registers of hives, something unheard of at the start of the century." },
      { key: "B", text: "Much of the early enthusiasm came from alarming news about the countryside. Throughout the 2000s, beekeepers in Europe and North America reported sudden losses of entire colonies, and newspapers spoke of a crisis for pollination. Many city dwellers concluded that if bees were struggling in the fields, the town could offer them a refuge. Keeping a hive came to feel less like a hobby and more like a contribution to the environment." },
      { key: "C", text: "In some respects, cities do suit honeybees well. Parks, private gardens, street trees and balconies provide a wide variety of flowers, and because different species bloom at different times, food is available for much of the year. Urban areas are also usually a few degrees warmer than the surrounding countryside, and many of the pesticides used on farms are rarely applied in towns. Several studies have found that city hives produce more honey per colony than rural ones." },
      { key: "D", text: "However, researchers have begun to question whether more hives always mean healthier bee populations. Honeybees are only one of hundreds of bee species, and most of the others are solitary insects that nest in the ground or in hollow stems. In a study of London, ecologists calculated that the number of hives had risen faster than the supply of flowers, so that in some districts there was no longer enough nectar to go round. Wild bees, which cannot travel as far as honeybees, are thought to lose out first when food becomes scarce." },
      { key: "E", text: "Disease is a second concern. When hives are crowded together, infections such as foulbrood pass more easily from one colony to the next, and wild species can catch some of the same viruses. Inexperienced keepers may not recognise early symptoms, and a single neglected hive can affect others several kilometres away." },
      { key: "F", text: "For these reasons, many experts now argue that the best way for city residents to help bees is not to install a hive but to plant for them. Native flowering plants, untidy corners where wild bees can nest, and a reduction in chemical use in gardens benefit all pollinators, not only the honeybee. Some cities have responded by asking new beekeepers to complete a training course and by linking permission for rooftop hives to the planting of flowers nearby." },
    ],
    groups: [
      {
        type: "heading", instr: "The passage has six paragraphs, A–F. Choose the correct heading for paragraphs B–E from the list of headings below. Write the correct number, i–vii.",
        list: [
          { key: "i", text: "A threat that spreads between colonies" }, { key: "ii", text: "Why cities can be good for honeybees" },
          { key: "iii", text: "The high cost of keeping bees in cities" }, { key: "iv", text: "A response to reports of rural decline" },
          { key: "v", text: "Competition for a limited food supply" }, { key: "vi", text: "Rules that ban hives on public buildings" },
          { key: "vii", text: "Honey that tastes different in each city" },
        ],
        qs: [
          { id: "bees1", n: 1, type: "heading", prompt: "Paragraph B", answer: ["iv"], where: "B", expl: "B explains that people started keeping hives after news of colony losses in the countryside: a response to reports of rural decline." },
          { id: "bees2", n: 2, type: "heading", prompt: "Paragraph C", answer: ["ii"], where: "C", expl: "C lists the advantages of cities: varied flowers, warmth and few pesticides." },
          { id: "bees3", n: 3, type: "heading", prompt: "Paragraph D", answer: ["v"], where: "D", expl: "D says hives grew faster than the supply of flowers, so bees compete for too little nectar." },
          { id: "bees4", n: 4, type: "heading", prompt: "Paragraph E", answer: ["i"], where: "E", expl: "E is about infections passing from one colony to the next." },
        ],
      },
      {
        type: "tfng", instr: TFNG,
        qs: [
          { id: "bees5", n: 5, type: "tfng", prompt: "Some city councils keep records of the hives in their area.", answer: ["true"], where: "A", expl: "A: \"some city councils now keep official registers of hives\"." },
          { id: "bees6", n: 6, type: "tfng", prompt: "The colony losses of the 2000s were limited to Europe.", answer: ["false"], where: "B", expl: "B says losses were reported \"in Europe and North America\", so they were not limited to Europe." },
          { id: "bees7", n: 7, type: "tfng", prompt: "Urban beekeepers earn more money from honey than rural beekeepers.", answer: ["not given"], where: "C", expl: "C says city hives produce more honey per colony, but nothing about money earned." },
          { id: "bees8", n: 8, type: "tfng", prompt: "Most bee species live in large colonies like honeybees.", answer: ["false"], where: "D", expl: "D: most other species \"are solitary insects\"." },
        ],
      },
      {
        type: "complete", words: 2, instr: "Complete the sentences below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
        qs: [
          { id: "bees9", n: 9, type: "complete", prompt: "Cities tend to be warmer than the countryside, and many farm ______ are rarely used there.", answer: ["pesticides"], where: "C", expl: "C: \"many of the pesticides used on farms are rarely applied in towns\"." },
          { id: "bees10", n: 10, type: "complete", prompt: "Wild bees suffer first when food is short because they cannot travel as ______ as honeybees.", answer: ["far"], where: "D", expl: "D: wild bees \"cannot travel as far as honeybees\"." },
          { id: "bees11", n: 11, type: "complete", prompt: "Some cities now ask people who want to keep bees to finish a ______.", answer: ["training course"], where: "F", expl: "F: new beekeepers are asked \"to complete a training course\"." },
        ],
      },
    ],
  },
  {
    id: "r-ice", kind: "reading", module: "academic", level: "stretch", minutes: 20,
    title: "Ice cores: the planet's frozen diary", source: "Academic Reading · Passage-style",
    paras: [
      { key: "A", text: "Some of the most valuable records of the Earth's climate are not written in books but frozen in ice. In Antarctica and Greenland, snow has fallen and been compressed into ice for hundreds of thousands of years. Because the snow rarely melts, each year's layer is buried beneath the next, creating a stack that can be more than three kilometres thick." },
      { key: "B", text: "To read this record, scientists drill out long cylinders of ice known as cores. Drilling is slow: a team may spend several summers at a single site, lifting sections only a few metres long at a time. The cores are then cut, packed in insulated boxes and flown to laboratories, where they are stored at around minus thirty degrees Celsius." },
      { key: "C", text: "The ice contains tiny bubbles of air that were trapped when the snow turned to ice. These bubbles are samples of the ancient atmosphere, and by measuring the gases inside them, researchers can work out how much carbon dioxide the air contained at different times. The oldest continuous core, from a site called Dome C, has allowed scientists to reconstruct conditions over roughly 800,000 years." },
      { key: "D", text: "Temperature is estimated more indirectly. Water molecules contain slightly different forms, or isotopes, of oxygen and hydrogen, and the proportion of heavier isotopes in snow depends on how cold it was when the snow formed. Layers of volcanic ash provide further clues, since major eruptions can be dated and used as markers to check the age of the ice." },
      { key: "E", text: "The results show that temperature and carbon dioxide have risen and fallen together through a long series of ice ages and warmer periods. They also show that today's carbon dioxide levels are well above anything recorded in the ice. Scientists are now searching for a site where the ice may be 1.5 million years old, which could explain why the rhythm of the ice ages changed about a million years ago." },
    ],
    groups: [
      {
        type: "mc", instr: "Choose the correct letter, A, B, C or D.",
        qs: [
          { id: "ice1", n: 1, type: "mc", prompt: "Why does the ice form a separate layer for each year?", options: ["Each layer has a different colour.", "The snow seldom melts before more falls on top of it.", "Scientists add markers to the surface every year.", "Strong winds sort the snow by size."], answer: ["B"], where: "A", expl: "A: \"Because the snow rarely melts, each year's layer is buried beneath the next.\"" },
          { id: "ice2", n: 2, type: "mc", prompt: "What does the writer say about drilling?", options: ["It can take more than one summer at the same location.", "It is mostly done during the polar winter.", "It produces a single cylinder several kilometres long.", "It takes place inside the laboratory."], answer: ["A"], where: "B", expl: "B: \"a team may spend several summers at a single site\"." },
          { id: "ice3", n: 3, type: "mc", prompt: "Why are layers of volcanic ash useful?", options: ["They keep the ice frozen.", "They show how much carbon dioxide was in the air.", "They help scientists confirm the age of the ice.", "They contain the heavier isotopes."], answer: ["C"], where: "D", expl: "D: dated eruptions are \"used as markers to check the age of the ice\"." },
        ],
      },
      {
        type: "tfng", instr: TFNG,
        qs: [
          { id: "ice4", n: 4, type: "tfng", prompt: "Ice cores are kept at room temperature once they reach the laboratory.", answer: ["false"], where: "B", expl: "B: they are stored \"at around minus thirty degrees Celsius\"." },
          { id: "ice5", n: 5, type: "tfng", prompt: "The Dome C core is the longest ice core ever drilled.", answer: ["not given"], where: "C", expl: "C calls it the oldest continuous core; the passage says nothing about its length compared with others." },
          { id: "ice6", n: 6, type: "tfng", prompt: "Carbon dioxide levels today are higher than any found in the ice record.", answer: ["true"], where: "E", expl: "E: \"today's carbon dioxide levels are well above anything recorded in the ice\"." },
        ],
      },
      {
        type: "complete", words: 1, title: "Summary", instr: "Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.",
        qs: [
          { id: "ice7", n: 7, type: "complete", prompt: "Air trapped in small ______ inside the ice shows what the ancient atmosphere was made of.", answer: ["bubbles"], where: "C", expl: "C: \"tiny bubbles of air\" are samples of the ancient atmosphere." },
          { id: "ice8", n: 8, type: "complete", prompt: "Past temperatures are estimated from the share of heavier ______ in the snow.", answer: ["isotopes"], where: "D", expl: "D: the proportion of heavier isotopes depends on how cold it was." },
          { id: "ice9", n: 9, type: "complete", prompt: "The record shows that temperature and carbon dioxide have changed ______.", answer: ["together"], where: "E", expl: "E: they \"have risen and fallen together\"." },
          { id: "ice10", n: 10, type: "complete", prompt: "Older ice could explain a change that happened about a million ______ ago.", answer: ["years"], where: "E", expl: "E: the rhythm of the ice ages changed \"about a million years ago\"." },
        ],
      },
    ],
  },
  {
    id: "r-courses", kind: "reading", module: "general", level: "core", minutes: 15,
    title: "Riverside Community Centre: winter courses", source: "General Training Reading · Section 1-style",
    paras: [
      { key: "1", text: "Beginners' Photography. Tuesdays, 6.30–8.30 pm. Learn to use the manual settings on your camera and how to compose a good picture. You will need your own camera; mobile phones are not suitable for this course. Fee: £85 for ten weeks." },
      { key: "2", text: "Healthy Cooking on a Budget. Thursdays, 10 am–12 noon. Prepare simple, low-cost meals for the whole family. All ingredients are provided and are included in the fee of £60. Please tell us about any food allergies when you book." },
      { key: "3", text: "Conversational Spanish. Mondays and Wednesdays, 7–8 pm. For people who already have some basic knowledge of the language. A short placement chat with the tutor takes place in the first week. Fee: £120, including the course book." },
      { key: "4", text: "Furniture Repair. Saturdays, 9.30 am–1 pm. Bring a small item of wooden furniture that needs attention. Tools are available to borrow, but protective gloves must be brought from home. Fee: £95." },
      { key: "5", text: "Booking. Places can be reserved online or at reception, and payment is due when you book. People over 65 and full-time students receive a 20% discount on all courses. If a course is cancelled because too few people have enrolled, the full fee will be returned." },
    ],
    groups: [
      {
        type: "tfng", instr: TFNG,
        qs: [
          { id: "crs1", n: 1, type: "tfng", prompt: "Students on the photography course may use a mobile phone instead of a camera.", answer: ["false"], where: "1", expl: "Section 1: \"mobile phones are not suitable for this course\"." },
          { id: "crs2", n: 2, type: "tfng", prompt: "The cooking course fee covers the cost of the food.", answer: ["true"], where: "2", expl: "Section 2: ingredients \"are included in the fee\"." },
          { id: "crs3", n: 3, type: "tfng", prompt: "The Spanish course is suitable for complete beginners.", answer: ["false"], where: "3", expl: "Section 3: it is \"for people who already have some basic knowledge\"." },
          { id: "crs4", n: 4, type: "tfng", prompt: "The Spanish tutor has taught at the centre for many years.", answer: ["not given"], where: "3", expl: "The notice mentions a placement chat with the tutor but nothing about how long they have taught there." },
          { id: "crs5", n: 5, type: "tfng", prompt: "People on the furniture course must bring their own gloves.", answer: ["true"], where: "4", expl: "Section 4: \"protective gloves must be brought from home\"." },
        ],
      },
      {
        type: "complete", words: 2, numbersOk: true, instr: "Answer the questions below. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the text for each answer.",
        qs: [
          { id: "crs6", n: 6, type: "complete", prompt: "On which day of the week is the cooking course held?", answer: ["thursday", "thursdays"], where: "2", expl: "Section 2: \"Thursdays, 10 am–12 noon\"." },
          { id: "crs7", n: 7, type: "complete", prompt: "What should people mention when they book the cooking course?", answer: ["food allergies", "allergies", "any allergies"], where: "2", expl: "Section 2: \"tell us about any food allergies when you book\"." },
          { id: "crs8", n: 8, type: "complete", prompt: "What discount do full-time students receive?", answer: ["20%", "20", "20 percent", "20 per cent", "twenty percent"], where: "5", expl: "Section 5: \"a 20% discount on all courses\"." },
          { id: "crs9", n: 9, type: "complete", prompt: "How long does the photography course last?", answer: ["ten weeks", "10 weeks"], where: "1", expl: "Section 1: \"£85 for ten weeks\"." },
        ],
      },
    ],
  },
];

export const IELTS_LISTENING: ListeningSet[] = [
  {
    id: "l-bikes", kind: "listening", part: 1, minutes: 10, title: "Booking a cycling tour",
    context: "You will hear a woman phoning a company that runs bicycle tours.",
    script: [
      { who: "Daniel", voice: "m", text: "Good morning, City Wheels Bike Tours, Daniel speaking. How can I help?" },
      { who: "Laura", voice: "f", text: "Hi. I'd like to book a cycling tour for this Saturday, please." },
      { who: "Daniel", voice: "m", text: "Of course. We have two tours on Saturdays: the River Tour, which takes about two hours, and the Old Town Tour, which is three hours." },
      { who: "Laura", voice: "f", text: "The River Tour sounds better. My friend hasn't cycled for a while." },
      { who: "Daniel", voice: "m", text: "Fine. And how many people will there be?" },
      { who: "Laura", voice: "f", text: "Three of us. Two adults and my son. He's fourteen." },
      { who: "Daniel", voice: "m", text: "Under-sixteens get a reduced price, so that's twenty pounds for each adult and fifteen for your son. Fifty-five pounds altogether." },
      { who: "Laura", voice: "f", text: "That's fine. Is a helmet included?" },
      { who: "Daniel", voice: "m", text: "Yes, helmets are free. If you'd like a basket or a child seat, there's a small charge, but you won't need those." },
      { who: "Laura", voice: "f", text: "No, we won't. What time does it start?" },
      { who: "Daniel", voice: "m", text: "The River Tour leaves at half past nine, but please arrive fifteen minutes early so we can check the bikes. So that's nine fifteen." },
      { who: "Laura", voice: "f", text: "And where do we meet?" },
      { who: "Daniel", voice: "m", text: "Outside our shop on Harbour Street, next to the museum." },
      { who: "Laura", voice: "f", text: "Harbour Street, next to the museum. Got it." },
      { who: "Daniel", voice: "m", text: "Can I take a name for the booking?" },
      { who: "Laura", voice: "f", text: "Yes, it's Laura Brennan. That's B, R, E, double N, A, N." },
      { who: "Daniel", voice: "m", text: "Thank you. One last thing: if it rains heavily, we'll send you a text message by eight o'clock, and you can choose another day or get your money back." },
    ],
    groups: [
      {
        type: "complete", words: 1, numbersOk: true, title: "City Wheels: booking form", instr: "Complete the form below. Write ONE WORD AND/OR A NUMBER for each answer.",
        qs: [
          { id: "bk1", n: 1, type: "complete", prompt: "Tour chosen: the ______ Tour", answer: ["river"], where: "3", expl: "\"The River Tour sounds better.\"" },
          { id: "bk2", n: 2, type: "complete", prompt: "Number of people: ______", answer: ["3", "three"], where: "5", expl: "\"Three of us.\"" },
          { id: "bk3", n: 3, type: "complete", prompt: "Total cost: £______", answer: ["55", "fifty-five", "£55"], where: "6", expl: "\"Fifty-five pounds altogether.\" (Two adults at £20 and one child at £15.)" },
          { id: "bk4", n: 4, type: "complete", prompt: "Please arrive at: ______ am", answer: ["9.15", "9:15", "915", "9.15am", "9:15am"], where: "10", expl: "The tour leaves at 9.30, but they should arrive fifteen minutes early: \"So that's nine fifteen.\" 9.30 is a trap." },
          { id: "bk5", n: 5, type: "complete", prompt: "Meeting point: outside the shop on ______ Street", answer: ["harbour", "harbor"], where: "12", expl: "\"Outside our shop on Harbour Street.\"" },
          { id: "bk6", n: 6, type: "complete", prompt: "Surname: ______", answer: ["brennan"], where: "15", expl: "She spells it: B, R, E, double N, A, N. Spelling must be correct." },
        ],
      },
      {
        type: "mc", instr: "Choose the correct letter, A, B or C.",
        qs: [
          { id: "bk7", n: 7, type: "mc", prompt: "What is included in the price of the tour?", options: ["a helmet", "a basket", "a child seat"], answer: ["A"], where: "8", expl: "\"Helmets are free.\" Baskets and child seats cost extra." },
          { id: "bk8", n: 8, type: "mc", prompt: "What will happen if it rains heavily?", options: ["The tour will start later.", "The company will send a text message.", "The tour will take place indoors."], answer: ["B"], where: "16", expl: "\"We'll send you a text message by eight o'clock.\"" },
        ],
      },
    ],
  },
  {
    id: "l-library", kind: "listening", part: 2, minutes: 10, title: "The new Northgate Library",
    context: "You will hear a council officer talking on local radio about a new library.",
    script: [
      { who: "Helen", voice: "f2", text: "Good afternoon. I'm Helen Ward from the city council, and I'm here to tell you about the new Northgate Library, which opens to the public on the first of March." },
      { who: "Helen", voice: "f2", text: "The building stands on the site of the old bus station, and it's three times larger than the library it replaces. The ground floor is mainly for children and families. There's a storytelling corner, and on weekday mornings there are free music sessions for babies and toddlers." },
      { who: "Helen", voice: "f2", text: "On the first floor you'll find the adult collections, as well as twelve quiet study rooms. These can be booked for up to three hours at a time, and we expect them to be popular with students during exam periods." },
      { who: "Helen", voice: "f2", text: "The top floor has a café with views over the park, and a digital workshop with 3D printers and recording equipment. To use the workshop, you'll need to attend a short safety session first. These run every Saturday at eleven." },
      { who: "Helen", voice: "f2", text: "Opening hours are longer than before. The library will be open from eight in the morning until eight in the evening from Monday to Saturday, and from ten until four on Sundays." },
      { who: "Helen", voice: "f2", text: "Finally, membership is still free for everyone who lives or works in the city. You can join online, but you'll need to bring proof of your address the first time you borrow anything." },
    ],
    groups: [
      {
        type: "mc", instr: "Choose the correct letter, A, B or C.",
        qs: [
          { id: "lib1", n: 1, type: "mc", prompt: "The new library has been built on the site of", options: ["an old school.", "a bus station.", "a shopping centre."], answer: ["B"], where: "1", expl: "\"The building stands on the site of the old bus station.\"" },
          { id: "lib2", n: 2, type: "mc", prompt: "What does the ground floor offer?", options: ["free music sessions for young children", "a café with a view", "quiet study rooms"], answer: ["A"], where: "1", expl: "\"On weekday mornings there are free music sessions for babies and toddlers.\" The café and study rooms are upstairs." },
          { id: "lib3", n: 3, type: "mc", prompt: "Study rooms can be booked for a maximum of", options: ["two hours.", "three hours.", "a whole day."], answer: ["B"], where: "2", expl: "\"These can be booked for up to three hours at a time.\"" },
        ],
      },
      {
        type: "complete", words: 1, numbersOk: true, title: "Notes", instr: "Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.",
        qs: [
          { id: "lib4", n: 4, type: "complete", prompt: "Top floor: a café and a digital ______", answer: ["workshop"], where: "3", expl: "\"A digital workshop with 3D printers and recording equipment.\"" },
          { id: "lib5", n: 5, type: "complete", prompt: "Safety sessions: every ______ at 11 am", answer: ["saturday"], where: "3", expl: "\"These run every Saturday at eleven.\"" },
          { id: "lib6", n: 6, type: "complete", prompt: "Sunday opening hours: 10 am to ______ pm", answer: ["4", "four"], where: "4", expl: "\"From ten until four on Sundays.\"" },
          { id: "lib7", n: 7, type: "complete", prompt: "First time borrowing: bring proof of your ______", answer: ["address"], where: "5", expl: "\"You'll need to bring proof of your address.\"" },
        ],
      },
    ],
  },
];

export const IELTS_SETS: Record<string, IeltsSet> = Object.fromEntries([...IELTS_READING, ...IELTS_LISTENING].map((s) => [s.id, s]));
