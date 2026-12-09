/* SAT1600 question bank: original SAT-style practice items.
   Adds skill, difficulty and solution steps to the diagnostic questions, plus extra items for practice and mock tests.
   Questions and solutions are content and stay in English, like the real SAT. */
(function(){
const M=window.DIAG_Q.math, R=window.DIAG_Q.rw;
const F=(a,b)=>'<span class="frac"><span>'+a+'</span><span>'+b+'</span></span>';
/* id: [skill, difficulty, steps[], why-wrong (optional, by choice index)] */
const META={
 m0:["a1","e",["Subtract 7 from both sides: 3<i>x</i> = 15.","Divide both sides by 3: <i>x</i> = 5."],{0:"3 is 15 ÷ 5, not 15 ÷ 3.",2:"7 is the constant, not the solution.",3:"15 is the value of 3<i>x</i>, not <i>x</i>."}],
 m1:["a2","e",["Slope = (8 − 2) ÷ (3 − 1).","= 6 ÷ 2 = 3."]],
 m2:["a2","e",["The $25 fee is paid once, so it is the constant term.","Each month adds $15, so the monthly part is 15<i>m</i>.","Total cost: 15<i>m</i> + 25."]],
 m3:["v2","m",["Multiply both sides by (<i>x</i> − 2): <i>x</i> = 3(<i>x</i> − 2).","Expand: <i>x</i> = 3<i>x</i> − 6, so −2<i>x</i> = −6.","<i>x</i> = 3. Check: 3 ÷ (3 − 2) = 3 ✓"],{0:"Check it: −4 ÷ (−6) is not 3.",1:"Check it: −1 ÷ (−3) is not 3.",3:"Check it: 6 ÷ 4 is not 3."}],
 m4:["a4","e",["Add the two equations: 2<i>x</i> = 14.","Divide by 2: <i>x</i> = 7."]],
 m5:["v1","e",["Substitute 3: <i>f</i>(3) = 3² − 4(3) + 1.","= 9 − 12 + 1 = −2."]],
 m6:["v2","m",["Factor: (<i>x</i> − 2)(<i>x</i> − 3) = 0.","So <i>x</i> = 2 or <i>x</i> = 3."]],
 m7:["v3","e",["Raise each factor to the 3rd power: (2<i>x</i>)³ = 2³ · <i>x</i>³.","= 8<i>x</i>³."]],
 m8:["v2","m",["Write 32 as a power of 2: 32 = 2⁵.","So <i>x</i> + 1 = 5, and <i>x</i> = 4."]],
 m9:["v3","e",["Use (<i>a</i> + <i>b</i>)² = <i>a</i>² + 2<i>ab</i> + <i>b</i>².","(<i>x</i> + 3)² = <i>x</i>² + 6<i>x</i> + 9."]],
 m10:["p2","e",["30% = 0.30.","0.30 × 250 = 75."]],
 m11:["p3","e",["Add the values: 4 + 8 + 10 + 14 = 36.","Divide by 4: 36 ÷ 4 = 9."]],
 m12:["p1","e",["Speed = 180 ÷ 3 = 60 miles per hour.","Distance in 5 hours = 60 × 5 = 300 miles."]],
 m13:["p2","m",["15% of 80 = 0.15 × 80 = 12.","New price = 80 + 12 = $92."]],
 m14:["p5","e",["Total marbles: 4 + 6 = 10.","P(red) = 4 ÷ 10 = "+F(2,5)+"."]],
 m15:["g3","e",["Pythagorean theorem: <i>c</i>² = 6² + 8² = 36 + 64 = 100.","<i>c</i> = 10."]],
 m16:["g4","e",["Area of a circle: <i>A</i> = π<i>r</i>².","<i>A</i> = π(3)² = 9π."]],
 m17:["g2","e",["The angles of a triangle add up to 180°.","180° − 50° − 60° = 70°."]],
 m18:["g3","m",["sin θ = opposite ÷ hypotenuse = 3 ÷ 5, so use a triangle with opposite side 3 and hypotenuse 5.","Adjacent side = √(5² − 3²) = 4.","cos θ = adjacent ÷ hypotenuse = "+F(4,5)+"."]],
 m19:["g1","e",["Perimeter = 2(length + width), so 30 = 2(9 + <i>w</i>).","15 = 9 + <i>w</i>, so <i>w</i> = 6."]],
 r0:["c1","e",["The clue “even students with no background could follow it” tells you the explanation was clear.","“Lucid” means clear and easy to understand."]],
 r1:["c1","e",["“Although … initially rejected … later” signals a change after new evidence.","“Reconsidered” means thought about again and changed."]],
 r2:["c1","m",["“Precise” and “no unnecessary words” describe a style that uses words sparingly.","“Economical” here means using no more than is needed."]],
 r3:["c2","m",["The first sentence states a common assumption.","The second begins “In fact” and gives evidence against it, so it challenges the assumption."]],
 r4:["i1","e",["The text says “the length of the waggle shows how far away the food is.”","So the length indicates the distance to the food."]],
 r5:["i1","e",["The text lists several benefits: cooler temperatures, a place to meet, and habitat for pollinators.","The main idea is that urban gardens offer benefits beyond food."]],
 r6:["i3","m",["The only difference between the two groups was their location: near a window or in a dark corner.","Water was the same, so light is the most reasonable explanation."]],
 r7:["i2","m",["The claim compares memory after reading print versus a screen.","Only the first choice reports a finding that directly compares recall on paper and on a tablet."]],
 r8:["i2","e",["120 + 50 = 170 students study at a fixed time.","200 − 170 = 30 students have no fixed study time."]],
 r9:["c2","e",["The text lists salting, drying and smoking as ways food was kept.","Its purpose is to describe earlier preservation methods."]],
 r10:["s2","e",["The subject is “team”; “of researchers” is only a describing phrase.","A singular subject takes the singular verb “has”."]],
 r11:["s1","m",["The words after the blank list the three artists.","A colon introduces a list after a complete clause."]],
 r12:["s2","e",["“Each” is singular.","So the verb must be “is”."]],
 r13:["s2","h",["The opening phrase “After finishing the experiment” must describe whoever finished it.","The words right after the comma must therefore be “the students”."]],
 r14:["s1","m",["“which was first published in 1952” is extra (nonessential) information.","It must be closed with a comma before the main verb “is”."]],
 r15:["s2","m",["The list uses -ing forms: hiking, swimming.","“riding bikes” keeps the list parallel."]],
 r16:["e2","e",["The first sentence gives a benefit; the second gives a drawback.","“However” signals this contrast."]],
 r17:["e2","e",["More bike lanes came first; more cycling followed.","“As a result” signals cause and effect."]],
 r18:["e1","e",["The goal is to emphasize the wall’s purpose.","Only the first choice states its purpose."]],
 r19:["e2","m",["The second sentence adds another, similar ability.","“Moreover” signals added information."]]
};
const EXTRA_M=[
 {d:"d_alg",k:"a1",f:"m",s:'If 4(<i>x</i> − 1) = 2<i>x</i> + 10, what is the value of <i>x</i>?',c:["3","5","7","9"],a:2,e:["Distribute: 4<i>x</i> − 4 = 2<i>x</i> + 10.","Subtract 2<i>x</i> and add 4: 2<i>x</i> = 14.","<i>x</i> = 7."]},
 {d:"d_alg",k:"a5",f:"e",s:'Which value of <i>x</i> satisfies the inequality 2<i>x</i> − 5 > 9?',c:["5","6","7","8"],a:3,e:["Add 5 to both sides: 2<i>x</i> > 14.","Divide by 2: <i>x</i> > 7. Only 8 is greater than 7."]},
 {d:"d_alg",k:"a3",f:"e",s:'The line <i>y</i> = 2<i>x</i> + <i>b</i> passes through the point (3, 11). What is the value of <i>b</i>?',c:["3","5","7","11"],a:1,e:["Substitute the point: 11 = 2(3) + <i>b</i>.","11 = 6 + <i>b</i>, so <i>b</i> = 5."]},
 {d:"d_alg",k:"a4",f:"m",s:'If 2<i>x</i> + <i>y</i> = 11 and <i>x</i> − <i>y</i> = 1, what is the value of <i>y</i>?',c:["2","3","4","5"],a:1,e:["Add the equations: 3<i>x</i> = 12, so <i>x</i> = 4.","Substitute: 4 − <i>y</i> = 1, so <i>y</i> = 3."]},
 {d:"d_alg",k:"a2",f:"m",s:'A plumber charges a $60 visit fee plus $45 per hour. The total bill is $240. How many hours did the plumber work?',c:["3","4","5","6"],a:1,e:["Write the equation: 60 + 45<i>h</i> = 240.","45<i>h</i> = 180, so <i>h</i> = 4."]},
 {d:"d_adv",k:"v1",f:"m",s:'If <i>g</i>(<i>x</i>) = 2<i>x</i>² − 3, what is the value of <i>g</i>(−2)?',c:["−11","−5","5","11"],a:2,e:["Substitute −2: <i>g</i>(−2) = 2(−2)² − 3.","(−2)² = 4, so 2(4) − 3 = 5."]},
 {d:"d_adv",k:"v3",f:"e",s:'Which expression is equivalent to (<i>x</i> − 4)(<i>x</i> + 4)?',c:["<i>x</i>² − 16","<i>x</i>² + 16","<i>x</i>² − 8<i>x</i> − 16","<i>x</i>² − 8"],a:0,e:["This is a difference of squares: (<i>a</i> − <i>b</i>)(<i>a</i> + <i>b</i>) = <i>a</i>² − <i>b</i>².","(<i>x</i> − 4)(<i>x</i> + 4) = <i>x</i>² − 16."]},
 {d:"d_adv",k:"v2",f:"h",s:'What is the positive solution to the equation <i>x</i>² = 2<i>x</i> + 15?',c:["3","5","15","17"],a:1,e:["Move all terms to one side: <i>x</i>² − 2<i>x</i> − 15 = 0.","Factor: (<i>x</i> − 5)(<i>x</i> + 3) = 0.","The solutions are 5 and −3, so the positive solution is 5."]},
 {d:"d_psda",k:"p3",f:"e",s:'What is the median of the data set 3, 7, 7, 9, 14?',c:["7","8","9","14"],a:0,e:["The values are already in order.","The middle (3rd) value is 7."]},
 {d:"d_psda",k:"p4",f:"m",s:'A line of best fit for test scores is <i>y</i> = 1.5<i>x</i> + 20, where <i>x</i> is the number of hours studied. What score does the model predict for 10 hours of study?',c:["30","35","40","45"],a:1,e:["Substitute <i>x</i> = 10: <i>y</i> = 1.5(10) + 20.","<i>y</i> = 15 + 20 = 35."]},
 {d:"d_geo",k:"g1",f:"e",s:'A rectangular box has a length of 5, a width of 4 and a height of 3. What is its volume?',c:["12","47","60","94"],a:2,e:["Volume of a rectangular box = length × width × height.","5 × 4 × 3 = 60."]},
 {d:"d_geo",k:"g4",f:"m",s:'A circle has a circumference of 10π. What is its radius?',c:["5","10","20","25"],a:0,e:["Circumference = 2π<i>r</i>, so 2π<i>r</i> = 10π.","<i>r</i> = 5."]},
 {d:"d_psda",k:"p6",f:"m",s:'In a random sample of 200 students at a school, 120 said they walk to school. Based on the sample, about how many of the school’s 1,500 students walk to school?',c:["600","750","900","1,200"],a:2,e:["Sample proportion: 120 ÷ 200 = 0.6.","Estimate: 0.6 × 1,500 = 900."]},
 {d:"d_alg",k:"a4",f:"h",s:'The system 3<i>x</i> + 2<i>y</i> = 12 and 6<i>x</i> + <i>ky</i> = 24 has infinitely many solutions. What is the value of <i>k</i>?',c:["2","4","6","8"],a:1,e:["Infinitely many solutions means the second equation is a multiple of the first.","Multiplying the first equation by 2 gives 6<i>x</i> + 4<i>y</i> = 24.","So <i>k</i> = 4."]}
];
const EXTRA_R=[
 {d:"d_cs",k:"c1",f:"m",p:'The new bridge’s design was deliberately <span class="blank"></span>: engineers avoided decoration so that every part served a structural purpose.',s:'Which choice completes the text with the most logical and precise word?',c:["functional","whimsical","fragile","temporary"],a:0,e:["The clue “every part served a structural purpose” points to a practical design.","“Functional” means designed to be practical and useful."]},
 {d:"d_cs",k:"c3",f:"h",p:'<b>Text 1</b><br>Some historians argue that the printing press spread new ideas mainly among wealthy readers.<br><br><b>Text 2</b><br>Recent studies of cheap pamphlets show that printed material also reached ordinary workers, who often read aloud to one another.',s:'Based on the texts, how would the author of Text 2 most likely respond to the historians in Text 1?',c:["By arguing that printed ideas reached a broader audience than the historians suggest","By agreeing that only wealthy people could read","By claiming the printing press was invented later than believed","By stating that pamphlets were too expensive for workers"],a:0,e:["Text 1 says ideas spread mainly among the wealthy.","Text 2 gives evidence that ordinary workers were reached too, so it would say the audience was broader."]},
 {d:"d_ii",k:"i3",f:"m",p:'Researchers found that lizards of one species living on a windy island have shorter legs than lizards of the same species on a calm island nearby. Shorter legs help lizards grip branches tightly.',s:'Which choice most logically follows from the text?',c:["Shorter legs may help the lizards hold on during strong winds.","Shorter legs make the lizards run faster on sand.","Leg length is unrelated to the lizards’ environment.","Only young lizards have shorter legs."],a:0,e:["The windy island lizards have shorter legs, and shorter legs help with gripping.","The logical conclusion links short legs to holding on in the wind."]},
 {d:"d_sec",k:"s1",f:"m",p:'The storm knocked out power across the <span class="blank"></span> worked through the night to restore it.',s:'Which choice completes the text so that it conforms to the conventions of Standard English?',c:["city, crews","city; crews","city crews","city, and, crews"],a:1,e:["Both parts are complete sentences: “The storm knocked out power across the city” and “crews worked through the night”.","Two complete sentences can be joined with a semicolon."]},
 {d:"d_sec",k:"s2",f:"h",p:'Neither the coach nor the players <span class="blank"></span> ready for the sudden change in the weather.',s:'Which choice completes the text so that it conforms to the conventions of Standard English?',c:["was","were","is","has been"],a:1,e:["With “neither … nor”, the verb agrees with the nearer subject.","The nearer subject is “players” (plural), and the sentence is in the past, so use “were”."]},
 {d:"d_eoi",k:"e2",f:"m",p:'Most desert plants store water in thick stems or leaves. <span class="blank"></span> some desert plants grow roots that reach water deep below the surface.',s:'Which choice completes the text with the most logical transition?',c:["In addition,","In contrast,","As a result,","For example,"],a:0,e:["The second sentence adds another way desert plants get water.","“In addition” signals added information."]},
 {d:"d_eoi",k:"e1",f:"m",p:'While researching a topic, a student took these notes:<br>• Bamboo can grow up to 90 cm in a single day.<br>• It is used for building, paper and food.<br>• It releases more oxygen than many trees.',s:'The student wants to emphasize how quickly bamboo grows. Which choice most effectively uses relevant information from the notes to accomplish this goal?',c:["Bamboo can grow up to 90 cm in a single day.","Bamboo is used for building, paper and food.","Bamboo releases more oxygen than many trees.","Bamboo is a plant found in many countries."],a:0,e:["The goal is the speed of growth.","Only the first choice gives a growth rate."]},
 {d:"d_ii",k:"i2",f:"m",p:'A table shows recycling rates for two towns. Town A recycled 40% of its waste in 2020 and 55% in 2023. Town B recycled 50% of its waste in both years.',s:'Which choice best describes the data?',c:["Town A’s recycling rate increased, while Town B’s stayed the same.","Both towns’ recycling rates increased.","Town B recycled a greater share than Town A in 2023.","Town A’s recycling rate decreased."],a:0,e:["Town A went from 40% to 55%: an increase.","Town B stayed at 50%: no change."]}
];
const Q={};
M.forEach((q,i)=>{const m=META["m"+i];Q["m"+i]=Object.assign({},q,{id:"m"+i,sub:"math",k:m[0],f:m[1],e:m[2],w:m[3]||null})});
EXTRA_M.forEach((q,i)=>{Q["m"+(20+i)]=Object.assign({},q,{id:"m"+(20+i),sub:"math"})});
R.forEach((q,i)=>{const m=META["r"+i];Q["r"+i]=Object.assign({},q,{id:"r"+i,sub:"rw",k:m[0],f:m[1],e:m[2],w:m[3]||null})});
EXTRA_R.forEach((q,i)=>{Q["r"+(20+i)]=Object.assign({},q,{id:"r"+(20+i),sub:"rw"})});
window.BANK=Q;
})();
