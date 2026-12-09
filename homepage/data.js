/* SAT1600 shared data layer: curriculum, lessons, vocabulary, saved progress and statistics.
   Everything shown on the app screens is computed from the learner's own activity stored in this browser. */
(function(){
const SAT=window.SAT, B=window.BANK;
const L3=o=>typeof o==="string"?o:(o[SAT.lang]||o.en);

/* ---------- Curriculum (official Digital SAT content domains and skills) ---------- */
const DOMAINS={
 math:[
  {id:"alg",ic:"grid",skills:[["a1","Linear equations in one variable"],["a2","Linear functions"],["a3","Linear equations in two variables"],["a4","Systems of two linear equations in two variables"],["a5","Linear inequalities in one or two variables"]]},
  {id:"adv",ic:"fx",skills:[["v1","Nonlinear functions"],["v2","Nonlinear equations in one variable and systems of equations in two variables"],["v3","Equivalent expressions"]]},
  {id:"psda",ic:"bars",skills:[["p1","Ratios, rates, proportional relationships, and units"],["p2","Percentages"],["p3","One-variable data: distributions and measures of center and spread"],["p4","Two-variable data: models and scatterplots"],["p5","Probability and conditional probability"],["p6","Inference from sample statistics and margin of error"],["p7","Evaluating statistical claims: observational studies and experiments"]]},
  {id:"geo",ic:"tri",skills:[["g1","Area and volume"],["g2","Lines, angles, and triangles"],["g3","Right triangles and trigonometry"],["g4","Circles"]]}
 ],
 rw:[
  {id:"ii",ic:"doc",skills:[["i1","Central Ideas and Details"],["i2","Command of Evidence"],["i3","Inferences"]]},
  {id:"cs",ic:"layers",skills:[["c1","Words in Context"],["c2","Text Structure and Purpose"],["c3","Cross-Text Connections"]]},
  {id:"eoi",ic:"pen",skills:[["e1","Rhetorical Synthesis"],["e2","Transitions"]]},
  {id:"sec",ic:"aa",skills:[["s1","Boundaries"],["s2","Form, Structure, and Sense"]]}
 ]};
const SKILL={},DOM={};
for(const sub in DOMAINS)DOMAINS[sub].forEach(d=>{DOM[d.id]=Object.assign({sub},d);d.skills.forEach(([id,name])=>SKILL[id]={id,name,dom:d.id,sub})});
const qDom=q=>q.d.replace("d_","");
const qsFor=f=>Object.values(B).filter(f);

/* ---------- Lessons ---------- */
const T=(en,ru,uz)=>({en,ru,uz});
const LESSONS=[
 {id:"a1-1",skill:"a1",n:1,level:"f",title:T("Introduction","Введение","Kirish"),
  slides:[
   {d:9,h:T("Linear Equations","Линейные уравнения","Chiziqli tenglamalar"),eq:["<i>ax</i> + <i>b</i> = <i>c</i>"],cap:T("A linear equation has a variable to the first power, like ax + b = c.","Линейное уравнение содержит переменную в первой степени, например ax + b = c.","Chiziqli tenglamada o‘zgaruvchi birinchi darajada bo‘ladi, masalan ax + b = c.")},
   {d:9,eq:["3<i>x</i> + 7 = 22"],cap:T("Solving means finding the value of x that makes both sides equal.","Решить уравнение — значит найти x, при котором обе части равны.","Tenglamani yechish — ikkala tomonni teng qiladigan x qiymatini topish.")},
   {d:9,eq:["3<i>x</i> + 7 = 22","<i>x</i> = 5 ✓"],hi:1,cap:T("You can always check an answer by substituting it back into the equation.","Ответ всегда можно проверить, подставив его обратно в уравнение.","Javobni har doim tenglamaga qayta qo‘yib tekshirish mumkin.")}
  ]},
 {id:"a1-2",skill:"a1",n:2,level:"f",title:T("Solving Basic Linear Equations","Решение простых линейных уравнений","Oddiy chiziqli tenglamalarni yechish"),
  desc:T("Learn the key steps to solve linear equations and check your solution.","Узнайте основные шаги решения линейных уравнений и проверки ответа.","Chiziqli tenglamalarni yechish va javobni tekshirishning asosiy qadamlarini o‘rganing."),
  slides:[
   {d:10,h:T("Solving for x","Находим x","x ni topamiz"),eq:["2(<i>x</i> − 3) = 14"],cap:T("Let’s solve 2(x − 3) = 14 step by step.","Решим 2(x − 3) = 14 шаг за шагом.","2(x − 3) = 14 ni bosqichma-bosqich yechamiz.")},
   {d:12,eq:["2(<i>x</i> − 3) = 14","2<i>x</i> − 6 = 14"],hi:1,cap:T("First, distribute the 2: 2 times x is 2x, and 2 times −3 is −6.","Сначала раскроем скобки: 2·x = 2x, 2·(−3) = −6.","Avval qavsni ochamiz: 2·x = 2x, 2·(−3) = −6.")},
   {d:11,eq:["2(<i>x</i> − 3) = 14","2<i>x</i> − 6 = 14","2<i>x</i> = 20"],hi:2,cap:T("Add 6 to both sides to isolate the x-term.","Прибавим 6 к обеим частям, чтобы оставить слагаемое с x.","x qatnashgan hadni ajratish uchun ikkala tomonga 6 qo‘shamiz.")},
   {d:11,eq:["2(<i>x</i> − 3) = 14","2<i>x</i> − 6 = 14","2<i>x</i> = 20","<i>x</i> = 10"],hi:3,cap:T("Divide both sides by 2. So x equals 10.","Разделим обе части на 2. Получаем x = 10.","Ikkala tomonni 2 ga bo‘lamiz. Demak, x = 10.")},
   {d:11,eq:["<i>x</i> = 10","2(10 − 3) = 14 ✓"],hi:1,cap:T("Check: 2 times (10 minus 3) is 14. Correct!","Проверка: 2·(10 − 3) = 14. Верно!","Tekshiruv: 2·(10 − 3) = 14. To‘g‘ri!")},
   {d:12,h:T("Key idea","Главное","Asosiy g‘oya"),eq:["Do the same to both sides"],cap:T("Tip: do the same operation to both sides so the equation stays balanced.","Совет: выполняйте одно и то же действие с обеими частями, чтобы равенство сохранялось.","Maslahat: tenglik saqlanishi uchun ikkala tomonda bir xil amal bajaring.")}
  ]},
 {id:"a1-3",skill:"a1",n:3,level:"i",title:T("Multi-step Equations","Многошаговые уравнения","Ko‘p bosqichli tenglamalar"),soon:true},
 {id:"a1-4",skill:"a1",n:4,level:"i",title:T("Equations in Context","Уравнения в контексте","Kontekstdagi tenglamalar"),soon:true},
 {id:"a1-5",skill:"a1",n:5,level:"a",title:T("Practice Examples","Разбор примеров","Amaliy misollar"),soon:true}
];
const LES={};LESSONS.forEach(l=>{l.dur=(l.slides||[]).reduce((a,s)=>a+s.d,0);LES[l.id]=l});
const OBJ={a1:[T("Solve linear equations","Решать линейные уравнения","Chiziqli tenglamalarni yechish"),T("Work with equations in context","Работать с уравнениями в контексте","Kontekstdagi tenglamalar bilan ishlash"),T("Translate word problems into equations","Переводить текстовые задачи в уравнения","Matnli masalalarni tenglamaga aylantirish"),T("Solve multi-step linear equations","Решать многошаговые линейные уравнения","Ko‘p bosqichli chiziqli tenglamalarni yechish")]};

/* ---------- Vocabulary ---------- */
const VOC=[
 ["mitigate","verb","/ˈmɪtɪɡeɪt/","to make less severe, serious, or harmful","The new policy will mitigate the impact of rising prices.","reduce, lessen, alleviate","смягчать, уменьшать","yumshatmoq, kamaytirmoq","arg"],
 ["ambiguous","adjective","/æmˈbɪɡjuəs/","open to more than one interpretation","The statement was ambiguous and could be understood in two ways.","unclear, vague, equivocal","двусмысленный, неоднозначный","noaniq, ikki ma‘noli","aca"],
 ["concede","verb","/kənˈsiːd/","to admit that something is true, often reluctantly","She finally conceded that her argument was flawed.","admit, acknowledge, allow","признавать, уступать","tan olmoq, yon bermoq","arg"],
 ["corroborate","verb","/kəˈrɒbəreɪt/","to support or confirm with additional evidence","The witness’s account was corroborated by video footage.","confirm, validate, verify","подтверждать","tasdiqlamoq, qo‘llab-quvvatlamoq","arg"],
 ["scarcity","noun","/ˈskeəsəti/","a lack or shortage of something","The scarcity of water in the region led to new conservation efforts.","shortage, lack, rarity","нехватка, дефицит","tanqislik, kamchillik","sci"],
 ["lucid","adjective","/ˈluːsɪd/","clear and easy to understand","The teacher gave a lucid explanation of the theory.","clear, coherent, transparent","ясный, понятный","aniq, tushunarli","aca"],
 ["economical","adjective","/ˌiːkəˈnɒmɪkl/","using no more of something than is necessary","Her economical writing style made every word count.","efficient, concise, thrifty","экономный, лаконичный","tejamkor, ixcham","aca"],
 ["undermine","verb","/ˌʌndəˈmaɪn/","to weaken gradually or secretly","The new data undermine the earlier conclusion.","weaken, erode, sabotage","подрывать, ослаблять","zaiflashtirmoq, putur yetkazmoq","arg"],
 ["plausible","adjective","/ˈplɔːzəbl/","seeming reasonable or likely to be true","The scientist offered a plausible explanation for the results.","believable, credible, reasonable","правдоподобный","ishonarli, haqiqatga yaqin","arg"],
 ["advocate","verb","/ˈædvəkeɪt/","to publicly support or recommend","Many experts advocate regular exercise for students.","support, champion, promote","выступать за, поддерживать","yoqlamoq, qo‘llab-quvvatlamoq","arg"],
 ["anomaly","noun","/əˈnɒməli/","something that differs from what is normal or expected","The warm winter was an anomaly in the climate record.","irregularity, exception, oddity","аномалия, отклонение","anomaliya, g‘ayrioddiy holat","sci"],
 ["hypothesis","noun","/haɪˈpɒθəsɪs/","a proposed explanation that can be tested","The students designed an experiment to test their hypothesis.","theory, proposition, assumption","гипотеза","gipoteza, faraz","sci"],
 ["empirical","adjective","/ɪmˈpɪrɪkl/","based on observation or experiment rather than theory","The claim needs empirical evidence.","observed, experimental, factual","эмпирический, опытный","empirik, tajribaga asoslangan","sci"],
 ["diminish","verb","/dɪˈmɪnɪʃ/","to make or become smaller or less","The noise diminished as the storm passed.","decrease, lessen, decline","уменьшать(ся)","kamaymoq, susaymoq","aca"],
 ["meticulous","adjective","/məˈtɪkjələs/","showing great attention to detail","She kept meticulous notes during the experiment.","careful, thorough, precise","тщательный, скрупулёзный","sinchkov, puxta","aca"],
 ["ubiquitous","adjective","/juːˈbɪkwɪtəs/","present or found everywhere","Smartphones have become ubiquitous in modern life.","everywhere, pervasive, widespread","вездесущий, повсеместный","hamma joyda uchraydigan","aca"],
 ["skeptical","adjective","/ˈskeptɪkl/","having doubts about whether something is true","Researchers were skeptical of the early results.","doubtful, unconvinced, questioning","скептический","shubha bilan qaraydigan","arg"],
 ["substantiate","verb","/səbˈstænʃieɪt/","to provide evidence to support a claim","He could not substantiate his claim with data.","prove, support, verify","обосновывать, подтверждать","asoslamoq, dalillamoq","arg"],
 ["novel","adjective","/ˈnɒvl/","new and different from what has come before","The team proposed a novel approach to the problem.","new, original, innovative","новый, оригинальный","yangi, original","aca"],
 ["resilient","adjective","/rɪˈzɪliənt/","able to recover quickly from difficulty","Coral reefs can be surprisingly resilient.","tough, adaptable, durable","устойчивый, стойкий","chidamli, bardoshli","sci"],
 ["deplete","verb","/dɪˈpliːt/","to use up the supply of something","Overfishing has depleted many ocean species.","exhaust, drain, use up","истощать","tugatmoq, kamaytirib yubormoq","sci"],
 ["catalyst","noun","/ˈkætəlɪst/","something that causes or speeds up change","The invention was a catalyst for social change.","trigger, spark, stimulus","катализатор, толчок","katalizator, turtki","sci"],
 ["prevalent","adjective","/ˈprevələnt/","widespread in a particular area or time","The disease was prevalent in warm climates.","common, widespread, frequent","распространённый","keng tarqalgan","his"],
 ["reform","noun","/rɪˈfɔːm/","a change made to improve something","The reform gave more citizens the right to vote.","improvement, change, revision","реформа","islohot","his"],
 ["sovereign","adjective","/ˈsɒvrɪn/","having independent power or authority","The treaty recognized the nation as a sovereign state.","independent, autonomous, self-governing","суверенный, независимый","suveren, mustaqil","his"],
 ["enduring","adjective","/ɪnˈdjʊərɪŋ/","lasting over a long period of time","The novel had an enduring influence on later writers.","lasting, long-lived, permanent","долговечный, прочный","uzoq davom etadigan, barqaror","his"],
 ["contemporary","adjective","/kənˈtemprəri/","living or happening at the same time; modern","Contemporary accounts describe the city as crowded.","modern, current, concurrent","современный; того же времени","zamonaviy; o‘sha davrga oid","his"],
 ["nuanced","adjective","/ˈnjuːɑːnst/","showing subtle differences","The author offers a nuanced view of the debate.","subtle, detailed, refined","тонкий, с нюансами","nozik farqlarni hisobga olgan","arg"],
 ["inference","noun","/ˈɪnfərəns/","a conclusion reached from evidence and reasoning","From the data, we can draw a reasonable inference.","conclusion, deduction","вывод, умозаключение","xulosa","aca"],
 ["synthesize","verb","/ˈsɪnθəsaɪz/","to combine ideas into a connected whole","The essay synthesizes research from several fields.","combine, integrate, merge","обобщать, синтезировать","umumlashtirmoq, birlashtirmoq","aca"],
 ["coefficient","noun","/ˌkəʊɪˈfɪʃnt/","a number that multiplies a variable","In 3x, the coefficient is 3.","multiplier, factor","коэффициент","koeffitsient","math"],
 ["integer","noun","/ˈɪntɪdʒə/","a whole number that can be positive, negative, or zero","−4, 0 and 7 are all integers.","whole number","целое число","butun son","math"],
 ["quotient","noun","/ˈkwəʊʃnt/","the result of dividing one number by another","The quotient of 12 and 4 is 3.","result of division, ratio","частное","bo‘linma","math"],
 ["perpendicular","adjective","/ˌpɜːpənˈdɪkjələ/","meeting at a right angle","The two streets are perpendicular to each other.","at right angles, orthogonal","перпендикулярный","perpendikulyar","math"],
 ["median","noun","/ˈmiːdiən/","the middle value of an ordered data set","The median of 2, 5 and 9 is 5.","middle value","медиана","mediana","math"],
 ["proportional","adjective","/prəˈpɔːʃənl/","having a constant ratio","At a constant speed, distance is proportional to time.","in ratio, corresponding","пропорциональный","proporsional, mutanosib","math"]
].map(a=>({w:a[0],pos:a[1],ipa:a[2],def:a[3],ex:a[4],syn:a[5],ru:a[6],uz:a[7],topic:a[8]}));
const VW={};VOC.forEach(v=>VW[v.w]=v);

/* ---------- Saved data ---------- */
const K=k=>"sat1600_"+k;
const get=(k,def)=>{const v=SAT.store(K(k));return v==null?def:v};
const set=(k,v)=>SAT.store(K(k),v);
const del=k=>{try{localStorage.removeItem(K(k))}catch(e){}};
const dkey=d=>{d=new Date(d);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const today0=()=>{const d=new Date();d.setHours(0,0,0,0);return d};
function logMinutes(min,when){if(!(min>0))return;const a=get("act",{}),k=dkey(when||Date.now());a[k]=Math.round(((a[k]||0)+min)*10)/10;set("act",a)}
function addAttempt(o){const a=get("att",[]);const q=B[o.qid];const r={qid:o.qid,ch:o.ch,ok:q?o.ch===q.a:false,ms:o.ms||0,at:o.at||Date.now(),src:o.src||"practice"};a.push(r);set("att",a);logMinutes(r.ms/60000,r.at);return r}

/* All answered questions from the diagnostic, practice and mock tests */
function allAttempts(){
 const out=[];
 const dg=get("diag",null);
 if(dg&&dg.submitted&&dg.ans)for(const id in dg.ans){const q=B[id];if(q)out.push({qid:id,ch:dg.ans[id],ok:dg.ans[id]===q.a,ms:0,at:dg.submittedAt||Date.now(),src:"diag"})}
 get("att",[]).forEach(a=>out.push(a));
 get("mocks",[]).forEach(m=>m.items.forEach(id=>{if(m.ans[id]!=null){const q=B[id];out.push({qid:id,ch:m.ans[id],ok:m.ans[id]===q.a,ms:(m.times||{})[id]||0,at:m.at,src:"mock",mid:m.id})}}));
 return out.sort((x,y)=>x.at-y.at);
}
function tally(atts,keyFn){const r={};atts.forEach(a=>{const q=B[a.qid];if(!q)return;const k=keyFn(q);if(!r[k])r[k]={n:0,c:0};r[k].n++;if(a.ok)r[k].c++});for(const k in r)r[k].acc=r[k].c/r[k].n;return r}
const bySkill=atts=>tally(atts,q=>q.k);
const byDomain=atts=>tally(atts,q=>qDom(q));
const bySub=atts=>tally(atts,q=>q.sub);
/* Mastery needs repeated evidence: at least 3 attempts and 80% accuracy on the latest 10 */
function skillMastery(atts){const m={};Object.keys(SKILL).forEach(id=>{const l=atts.filter(a=>B[a.qid]&&B[a.qid].k===id).slice(-10);const c=l.filter(a=>a.ok).length;m[id]={n:l.length,c,acc:l.length?c/l.length:null,mastered:l.length>=3&&c/l.length>=0.8}});return m}
function domainMastery(atts){const m={};Object.keys(DOM).forEach(id=>{const l=atts.filter(a=>B[a.qid]&&qDom(B[a.qid])===id).slice(-20);const c=l.filter(a=>a.ok).length;m[id]={n:l.length,c,acc:l.length?c/l.length:null}});return m}
const conf=n=>n<5?"low":n<15?"med":"high";
/* Preview estimate (method v0): linear map of accuracy to 200-800 per section. Not an official SAT score. */
const secEst=acc=>Math.round((200+600*acc)/10)*10;
const METHOD="v0";
function estimates(atts){const s=bySub(atts);const o={};["math","rw"].forEach(k=>{if(s[k])o[k]={est:secEst(s[k].acc),n:s[k].n,c:s[k].c,acc:s[k].acc}});if(o.math&&o.rw)o.total=o.math.est+o.rw.est;return o}
function diagResult(){const dg=get("diag",null);if(!dg||!dg.submitted)return null;const atts=allAttempts().filter(a=>a.src==="diag");return{scope:dg.scope,at:dg.submittedAt,atts,est:estimates(atts)}}
function mockResults(){return get("mocks",[]).map(m=>{const atts=allAttempts().filter(a=>a.mid===m.id);return Object.assign({},m,{atts,est:estimates(atts)})}).sort((a,b)=>b.at-a.at)}
function latestEstimate(){const ms=mockResults().filter(m=>m.est.total);if(ms.length)return{v:ms[0].est.total,src:"mock",at:ms[0].at};const d=diagResult();if(d&&d.est.total)return{v:d.est.total,src:"diag",at:d.at};return null}
function bestEstimate(){let b=null;mockResults().forEach(m=>{if(m.est.total&&(!b||m.est.total>b.v))b={v:m.est.total,src:"mock"}});const d=diagResult();if(d&&d.est.total&&(!b||d.est.total>b.v))b={v:d.est.total,src:"diag"};return b}
function streak(){const a=get("act",{});let d=today0(),n=0;if(!a[dkey(d)])d.setDate(d.getDate()-1);while(a[dkey(d)]){n++;d.setDate(d.getDate()-1)}return n}
function activeDays(){return Object.keys(get("act",{})).length}
function weekStart(d){d=new Date(d);d.setHours(0,0,0,0);const w=(d.getDay()+6)%7;d.setDate(d.getDate()-w);return d}
function weekMinutes(start){const a=get("act",{});const s=weekStart(start||Date.now());return Array.from({length:7},(_,i)=>{const d=new Date(s);d.setDate(s.getDate()+i);return{d,min:Math.round(a[dkey(d)]||0)}})}
/* Mistakes: questions whose latest attempt was wrong */
function mistakes(){const last={},cnt={};allAttempts().forEach(a=>{last[a.qid]=a;if(!a.ok)cnt[a.qid]=(cnt[a.qid]||0)+1});return Object.values(last).filter(a=>!a.ok).map(a=>Object.assign({},a,{times:cnt[a.qid]||1})).sort((x,y)=>y.at-x.at)}

/* ---------- Bookmarks ---------- */
const bms=()=>get("bm",[]);
const isBm=(type,id)=>bms().some(b=>b.type===type&&b.id===id);
function toggleBm(type,id){let b=bms();if(b.some(x=>x.type===type&&x.id===id))b=b.filter(x=>!(x.type===type&&x.id===id));else b.push({type,id,at:Date.now()});set("bm",b);return isBm(type,id)}

/* ---------- Lessons progress ---------- */
const lesState=id=>(get("les",{})[id]||{pos:0,done:false});
function setLes(id,patch){const l=get("les",{});l[id]=Object.assign(lesState(id),patch,{at:Date.now()});set("les",l)}
function lastLesson(){const l=get("les",{});let best=null;for(const id in l)if(LES[id]&&(!best||l[id].at>l[best].at))best=id;return best}
function viewed(push){const v=get("viewed",[]);if(push){const n=[push].concat(v.filter(x=>!(x.type===push.type&&x.id===push.id))).slice(0,8);set("viewed",n);return n}return v}

/* ---------- Study planner ---------- */
function weakSkills(sub){const m=skillMastery(allAttempts());return Object.values(SKILL).filter(s=>s.sub===sub&&qsFor(q=>q.k===s.id).length).sort((a,b)=>{const x=m[a.id].acc==null?.5:m[a.id].acc,y=m[b.id].acc==null?.5:m[b.id].acc;return x-y})}
function planWeek(start){
 const st=SAT.setup(),days=st.studyDays||[1,2,3,4,5],min=st.minutes||45,p=get("plan",{done:{},moves:{},extra:[]});
 const s=weekStart(start||Date.now()),wm=weakSkills("math"),wr=weakSkills("rw");const wk=Math.floor(s.getTime()/6048e5);
 const tasks=[];let i=0;
 for(let k=0;k<7;k++){const d=new Date(s);d.setDate(s.getDate()+k);if(!days.includes(d.getDay()))continue;const id=dkey(d);
  if(d.getDay()===0){tasks.push({id,date:id,sub:"both",title:"mixed",min:Math.max(min,60)});continue}
  const sub=i%2===0?"math":"rw",list=sub==="math"?wm:wr,sk=list[(wk+i)%Math.min(3,list.length)];i++;
  tasks.push({id,date:id,sub,skill:sk&&sk.id,min})}
 (p.extra||[]).forEach(x=>tasks.push(Object.assign({},x)));
 tasks.forEach(t=>{if(p.moves&&p.moves[t.id])t.date=p.moves[t.id];t.done=!!(p.done&&p.done[t.id])});
 const e=new Date(s);e.setDate(s.getDate()+6);const a=dkey(s),b=dkey(e);
 return tasks.filter(t=>t.date>=a&&t.date<=b).sort((x,y)=>x.date<y.date?-1:1);
}
function planUpdate(fn){const p=get("plan",{done:{},moves:{},extra:[]});p.done=p.done||{};p.moves=p.moves||{};p.extra=p.extra||[];fn(p);set("plan",p)}
function addToPlan(o){planUpdate(p=>{const d=new Date();d.setDate(d.getDate()+1);p.extra.push(Object.assign({id:"x"+Date.now(),date:dkey(d),min:20},o))})}

/* ---------- Vocabulary progress (simple spaced repetition) ---------- */
const IVL=[0,1,3,7,14,30];
const vstate=w=>(get("voc",{})[w]||{st:"new",box:0,due:0});
function vgrade(w,good){const v=get("voc",{}),s=vstate(w);if(good){s.box=Math.min(s.box+1,IVL.length-1);s.due=Date.now()+IVL[s.box]*864e5;s.st=s.box>=3?"known":"learning"}else{s.box=0;s.due=Date.now()+10*6e4;s.st="learning"}s.last=Date.now();v[w]=s;set("voc",v);const r=get("vrev",{}),k=dkey(Date.now());r[k]=(r[k]||0)+1;set("vrev",r);return s}
function vsetStatus(w,st){const v=get("voc",{}),s=vstate(w);s.st=st;if(st==="known"){s.box=Math.max(s.box,3);s.due=Date.now()+IVL[s.box]*864e5}if(st==="new"){s.box=0;s.due=0}v[w]=s;set("voc",v)}
const vdue=()=>VOC.filter(v=>{const s=vstate(v.w);return s.st==="learning"&&s.due<=Date.now()||s.st==="known"&&s.due&&s.due<=Date.now()});
const vrevToday=()=>(get("vrev",{})[dkey(Date.now())]||0);

/* ---------- Sample data (clearly labelled preview) ---------- */
const PROG=["att","act","bm","voc","vrev","mocks","les","plan","viewed","prac","mocksess","notes","diag","etag","ts","psub","lcsub"];
function rng(seed){return()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646}}
function loadSample(){
 const r=rng(20261),now=Date.now(),day=864e5,ids=Object.keys(B);
 const P={alg:.86,adv:.62,psda:.76,geo:.7,ii:.82,cs:.8,eoi:.66,sec:.58};
 PROG.forEach(del);
 const st=SAT.setup();if(!st.target)SAT.setup({target:1500});if(!st.examDate){const d=new Date(now+108*day);SAT.setup({examDate:dkey(d)})}
 if(!st.studyDays)SAT.setup({studyDays:[1,2,3,4,5],minutes:45});
 const u=get("user",{});if(!u.name){u.name="Sample Student";u.nick="sample_learner";set("user",u)}
 const both=window.DIAG_BOTH,dans={};both.math.forEach(i=>{const q=B["m"+i];dans["m"+i]=r()<P[qDom(q)]?q.a:(q.a+1)%4});both.rw.forEach(i=>{const q=B["r"+i];dans["r"+i]=r()<P[qDom(q)]?q.a:(q.a+1)%4});
 set("diag",{scope:"both",ans:dans,mk:{},cur:0,left:0,submitted:true,startedAt:now-30*day-3e6,submittedAt:now-30*day});
 const att=[];for(let i=0;i<150;i++){const id=ids[Math.floor(r()*ids.length)],q=B[id],at=now-Math.floor(r()*27)*day-Math.floor(r()*8)*36e5;const ok=r()<P[qDom(q)]+(i/150)*.06;att.push({qid:id,ch:ok?q.a:(q.a+1+Math.floor(r()*3))%4,ok,ms:40000+Math.floor(r()*80000),at,src:"practice"})}
 att.sort((a,b)=>a.at-b.at);set("att",att);
 const act={};att.forEach(a=>{const k=dkey(a.at);act[k]=Math.round(((act[k]||0)+a.ms/60000)*10)/10});for(let i=0;i<9;i++){const k=dkey(now-i*day);act[k]=Math.max(act[k]||0,20+Math.floor(r()*40))}set("act",act);
 const mk=(t,ago,items)=>{const ans={},times={};items.forEach(id=>{const q=B[id];ans[id]=r()<P[qDom(q)]+.04?q.a:(q.a+1)%4;times[id]=50000+Math.floor(r()*70000)});return{id:"s"+t+ago,t,at:now-ago*day,items,ans,times,dur:items.length*72000}};
 set("mocks",[mk("full",17,mockItems("full")),mk("math",9,mockItems("math")),mk("full",3,mockItems("full"))]);
 set("bm",[{type:"q",id:"m3",at:now-2*day},{type:"q",id:"r13",at:now-5*day},{type:"q",id:"m27",at:now-6*day},{type:"lesson",id:"a1-2",at:now-3*day},{type:"word",id:"mitigate",at:now-day},{type:"word",id:"corroborate",at:now-4*day}]);
 const voc={};VOC.forEach((v,i)=>{const x=r();if(x<.35)voc[v.w]={st:"known",box:3,due:now+(r()<.3?-day:5*day)};else if(x<.75)voc[v.w]={st:"learning",box:1,due:now-Math.floor(r()*2)*day}});set("voc",voc);
 set("les",{"a1-1":{pos:27,done:true,at:now-4*day},"a1-2":{pos:33,done:false,at:now-day}});
 set("viewed",[{type:"lesson",id:"a1-2"},{type:"skill",id:"a1"},{type:"skill",id:"i1"},{type:"skill",id:"s2"}]);
 const pd={};for(let i=1;i<=6;i++)pd[dkey(now-i*day)]=true;set("plan",{done:pd,moves:{},extra:[]});
 set("sample",true);
}
function clearProgress(){PROG.forEach(del);del("sample")}

/* ---------- Mock test blueprint (Digital SAT structure) ---------- */
const MOCK={
 full:{sections:["rw","math"],min:134,mods:4,q:98},
 math:{sections:["math"],min:70,mods:2,q:44},
 rw:{sections:["rw"],min:64,mods:2,q:54}
};
const MODULE={rw:{q:27,min:32},math:{q:22,min:35}};
function mockItems(t){const out=[];MOCK[t].sections.forEach(s=>{const ids=Object.keys(B).filter(id=>B[id].sub===s);out.push(...ids.slice(0,MODULE[s].q))});return out}

/* ---------- Formatting ---------- */
const pct=x=>x==null?"–":Math.round(x*100)+"%";
const fmtDate=(d,o)=>new Intl.DateTimeFormat(SAT.locale(),o||{month:"short",day:"numeric",year:"numeric"}).format(new Date(d));
const fmtMin=s=>{s=Math.round(s);return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};
const daysTo=iso=>{if(!iso)return null;const d=new Date(iso+"T00:00:00");return Math.round((d-today0())/864e5)};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const user=()=>get("user",{});
const qLabel=q=>SAT.t(q.d)+" · "+SKILL[q.k].name;

window.SATD={DOMAINS,SKILL,DOM,qDom,qsFor,LESSONS,LES,OBJ,VOC,VW,L3,get,set,del,dkey,today0,logMinutes,addAttempt,allAttempts,bySkill,byDomain,bySub,skillMastery,domainMastery,conf,secEst,METHOD,estimates,diagResult,mockResults,latestEstimate,bestEstimate,streak,activeDays,weekStart,weekMinutes,mistakes,bms,isBm,toggleBm,lesState,setLes,lastLesson,viewed,weakSkills,planWeek,planUpdate,addToPlan,IVL,vstate,vgrade,vsetStatus,vdue,vrevToday,loadSample,clearProgress,MOCK,MODULE,mockItems,pct,fmtDate,fmtMin,daysTo,esc,user,qLabel};
})();
