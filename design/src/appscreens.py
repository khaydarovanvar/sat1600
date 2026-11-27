from lib import *
OUT={}
# ---- 08 Dashboard ----
b=C(280,110,330,140)+EY(304,142,"TARGET SCORE")+T(304,206,"1450",54,800,ls=-2)+T(440,190,"Latest mock",12,500,SLATE)+T(440,212,"1380 · On track",14,800,MINT)
b+=C(626,110,330,140)+EY(650,142,"WEEKLY STUDY TIME")+T(650,206,"6h 40m",36,800,ls=-1)
for k,hh in enumerate([36,56,44,68,76,60,32]): b+=R(800+k*22,230-hh,14,hh,7,BLUE if k==4 else "#D9E4FF")
b+=C(972,110,300,140)+EY(996,142,"STREAK")+T(996,198,"12 days",34,800,ls=-1)+T(996,226,"Freeze available · 1",13,600,MINT)
for k in range(7): b+=f'<circle cx="{1130+k*18}" cy="190" r="6" fill="{BLUE if k<5 else "#E6ECF5"}"/>'
b+=C(280,270,676,270)+T(308,310,"Continue learning",18,800)+R(308,330,620,92,18,"#EEF3FF")+R(328,346,60,60,16,"url(#blue)")+T(358,383,"SAT",14,800,"#fff","middle")
b+=T(404,372,"Linear equations",18,800)+T(404,396,"Math · Lesson 4 of 12 · 9 min left",13,500,SLATE)+BAR(640,388,170,33,MINT)+BTN(830,358,86,40,"Resume",size=13)
b+=EY(308,462,"RECOMMENDED NEXT — BASED ON YOUR SKILL GAPS")
for k,(s,m) in enumerate([("Systems of equations","12 min"),("Reading: main idea","15 min"),("Timed mini quiz","8 min")]): b+=R(308+k*208,478,196,40,12,"#F2F5FA")+T(322+k*208,503,s,12,700)+T(438+k*208+50,503,m,11,500,SLATE,"end")
b+=C(972,270,300,270)+T(996,310,"Your progress",18,800)
for k,(s,p,c) in enumerate([("Math",82,BLUE),("Reading & Writing",74,VIOLET)]): b+=T(996,350+k*58,s,13,600,INK2)+T(1248,350+k*58,f"{p}%",13,800,MINT,"end")+BAR(996,360+k*58,252,p,c,10)
b+=L(996,462,1248,462)+EY(996,488,"WEAKEST SKILL")+T(996,512,"Advanced word problems",14,800)
b+=C(280,560,676,310)+T(308,600,"This week",18,800)
for k,(s,done) in enumerate([("Linear equations · lesson 4",1),("Vocabulary · 20 flashcards",1),("Main idea practice set",0),("Mini mock — Saturday",0)]):
    y=624+k*58; b+=R(308,y,620,46,14,"#F8FAFD")+(CHK(334,y+23) if done else f'<circle cx="334" cy="{y+23}" r="9" fill="none" stroke="#C5D0E4" stroke-width="2"/>')+T(358,y+28,s,14,600,SLATE if done else NAVY)
b+=C(972,560,300,310)+R(972,560,300,310,24,"url(#navy)")+EY(996,596,"NEXT MOCK TEST","#8FA3C9")+T(996,648,"5 days",38,800,"#fff",ls=-1)+T(996,676,"Sat · Practice Test 6 · Full length",13,500,"#9FB2D6")+BTN(996,704,252,48,"Start diagnostic",size=14)+T(996,790,"Test date",12,500,"#8FA3C9")+T(996,812,"15 March · 108 days left",14,700,"#fff")
OUT["08-dashboard"]=app("Overview","Good morning, Alex","Here’s your learning progress this week.",b)
# ---- 09 My courses ----
b=""
for i,(t,sec,p,col,units) in enumerate([("SAT Math","Algebra · Advanced Math · Data · Geometry",46,"url(#blue)",[("Algebra",100),("Advanced Math",62),("Problem-Solving & Data",20),("Geometry & Trig",0)]),
  ("Reading & Writing","Craft · Information · Conventions · Expression",31,"url(#violet)",[("Craft & Structure",70),("Information & Ideas",40),("Standard English Conventions",12),("Expression of Ideas",0)])]):
    x=280+i*500; b+=C(x,110,480,740,28,shadow=True)+R(x+20,130,440,130,20,col)+T(x+44,186,t,28,800,"#fff",ls=-.6)+T(x+44,212,sec,13,500,"#DCE6FF")+T(x+436,250,f"{p}%",34,800,"#fff","end",ls=-1)
    b+=BAR(x+44,232,300,p,"#fff",8,"#ffffff40")
    for k,(u,up) in enumerate(units):
        y=290+k*128; b+=R(x+20,y,440,112,18,"#F8FAFD",LINE)+T(x+44,y+38,f"Unit {k+1}",11,700,SLATE,ls=1)+T(x+44,y+64,u,17,800)+BAR(x+44,y+84,300,up,MINT if up==100 else BLUE,8)+T(x+436,y+92,f"{up}%",13,800,MINT if up==100 else INK2,"end")+(PILL(x+356,y+22,80,24,"Complete","#E7F8F2",MINT,11) if up==100 else (PILL(x+356,y+22,76,24,"Locked","#F2F5FA",SLATE,11) if up==0 else PILL(x+356,y+22,84,24,"Continue","#E8EFFF",BLUE,11)))
OUT["09-my-courses"]=app("My courses","My courses","Pick up where you left off.",b)
# ---- 10 Video lesson ----
b=T(280,110,"←  SAT Math / Algebra",14,700,INK2)+PILL(1090,92,40,26,"EN",NAVY,"#fff",12)+PILL(1136,92,40,26,"RU","#fff",INK2,12).replace('fill="#fff"','fill="#fff" stroke="#DDE4F0"',1)+PILL(1182,92,40,26,"UZ","#fff",INK2,12).replace('fill="#fff"','fill="#fff" stroke="#DDE4F0"',1)
b+=T(280,160,"Linear equations",30,800,ls=-.7)+T(280,186,"Lesson 04 · Solving equations with parentheses",14,500,SLATE)
b+=R(280,210,640,400,24,"url(#navy)")+EY(310,250,"SOLVE STEP BY STEP","#8FA3C9")
for k,(s,c,sz) in enumerate([("4(2x − 3) = 3x + 13","#fff",30),("8x − 12 = 3x + 13","#C9D6F0",24),("5x = 25",MINT,28),("x = 5","#fff",40)]): b+=T(310,310+k*62,s,sz,800,c)
b+=R(310,520,170,38,12,"#1E3058")+T(325,545,"Check: 28 = 28 ✓",13,700,MINT)
b+=R(940,210,300,400,24,"#DDE6F7")+f'<circle cx="1090" cy="360" r="62" fill="#E8B796"/><path d="M1028 352 a62 58 0 0 1 124 0 q-30 -30 -62 -26 q-32 -4 -62 26z" fill="#3A2A22"/><circle cx="1068" cy="364" r="6" fill="#2A1D18"/><circle cx="1112" cy="364" r="6" fill="#2A1D18"/><path d="M1074 390 q16 12 32 0" fill="none" stroke="#9B4A3A" stroke-width="4" stroke-linecap="round"/>'+R(1000,432,180,180,60,BLUE)+PILL(960,570,200,28,"AI tutor · English voice","#ffffffd9",NAVY,12)
b+=R(280,624,960,12,6,"#E6ECF5")+R(280,624,380,12,6,BLUE)+f'<circle cx="660" cy="630" r="9" fill="#fff" stroke="{BLUE}" stroke-width="4"/>'
b+=f'<circle cx="304" cy="672" r="22" fill="{BLUE}"/><path d="M297 662 L316 672 L297 682Z" fill="#fff"/>'+T(348,678,"03:42 / 09:15",14,700)
for i,s in enumerate(["0.75×","1×","1.25×","1.5×"]): b+=PILL(900+i*60,656,52,32,s,NAVY if i==1 else "#fff","#fff" if i==1 else INK2,12).replace('fill="#fff"','fill="#fff" stroke="#DDE4F0"',1) if i!=1 else PILL(900+i*60,656,52,32,s,NAVY,"#fff",12)
b+=PILL(1148,656,92,32,"CC  Captions",MINT,"#fff",12)
b+=C(280,710,960,150,20)+EY(304,738,"TRANSCRIPT · SUBTITLES IN ENGLISH — SWITCH LANGUAGE WITHOUT LOSING YOUR PLACE")+T(304,774,"First, distribute the 4 across the parentheses: 4 times 2x is 8x, and 4 times −3 is −12.",15,700,BLUE)+T(304,806,"Next, move the 3x to the left side by subtracting 3x from both sides…",15,500,INK2)+T(304,838,"Finally, add 12 to both sides, then divide by 5.",15,500,SLATE)
b+=C(1260,100,0,0)  # spacer no-op
for i,s in enumerate(["Notes","Formulas","Worked examples","Practice (6)"]): pass
b+=R(1010,150,230,0,0)
OUT["10-video-lesson"]=app("Video lessons","Video lesson","Explanation slides on the left, AI teacher on the right.",b.replace(T(280,110,"←  SAT Math / Algebra",14,700,INK2),"").replace(PILL(1090,92,40,26,"EN",NAVY,"#fff",12),"").replace(PILL(1136,92,40,26,"RU","#fff",INK2,12).replace('fill="#fff"','fill="#fff" stroke="#DDE4F0"',1),"").replace(PILL(1182,92,40,26,"UZ","#fff",INK2,12).replace('fill="#fff"','fill="#fff" stroke="#DDE4F0"',1),""))
# ---- 11 Practice ----
b=""
for i,(s,on) in enumerate([("All",1),("Math",0),("Reading & Writing",0),("Wrong",0),("Flagged",0),("Timed",0)]):
    w=len(s)*9+34; x=280+sum(len(t)*9+44 for t in ["All","Math","Reading & Writing","Wrong","Flagged","Timed"][:i]); b+=(R(x,106,w,36,18,NAVY) if on else R(x,106,w,36,18,"#fff","#D5DEF0"))+T(x+w/2,129,s,13,700,"#fff" if on else INK2,"middle")
b+=C(280,166,640,600,26,shadow=True)+T(312,210,"SAT Math  ·  Question 12",14,800,INK2)+T(888,210,"⏱ 01:24",14,800,BLUE,"end")
b+=T(312,270,"If 5(x − 2) = 3x + 10, what is x?",26,800,ls=-.5)
for k,(l_,v,st) in enumerate([("A","5",""),("B","8",""),("C","10","ok"),("D","12","")]):
    y=306+k*74; b+=R(312,y,576,60,16,"#E7F8F2" if st else "#F2F5FA",MINT if st else None,'stroke-width="2"' if st else "")+f'<circle cx="348" cy="{y+30}" r="14" fill="{MINT if st else "#fff"}" stroke="{MINT if st else "#D5DEF0"}"/>'+T(348,y+35,l_,13,800,"#fff" if st else INK2,"middle")+T(380,y+36,v,17,700)+(CHK(860,y+30,MINT,12) if st else "")
b+=R(312,616,576,100,18,"#F8FAFD",LINE)+EY(332,644,"EXPLANATION",MINT)+T(332,672,"Distribute: 5x − 10 = 3x + 10.  Subtract 3x: 2x − 10 = 10.",14,600,INK2)+T(332,696,"Add 10: 2x = 20, so x = 10.",14,600,INK2)
b+=R(312,730,110,24,12,"#fff")+T(312,744,"",1)
b+=PILL(312,724,86,28,"⚑ Flag","#fff",INK2,12).replace('fill="#fff"','fill="#fff" stroke="#DDE4F0"',1)+PILL(406,724,110,28,"★ Bookmark","#fff",INK2,12).replace('fill="#fff"','fill="#fff" stroke="#DDE4F0"',1)+BTN(756,720,132,36,"Next  →",size=13)
b+=R(940,166,332,600,26,"url(#navy)")+EY(968,206,"PERFORMANCE INSIGHTS","#8FA3C9")+T(968,246,"Your accuracy",22,800,"#fff")+T(968,310,"78%",54,800,MINT,ls=-2)
for k,(s,p,c) in enumerate([("Linear equations",84,MINT),("Ratios & rates",62,BLUE),("Grammar",70,"#9B7CFF"),("Quadratics",41,AMBER)]): b+=T(968,370+k*64,s,13,700,"#fff")+T(1244,370+k*64,f"{p}%",13,800,"#C9D6F0","end")+BAR(968,380+k*64,276,p,c,8,"#2C3E66")
b+=L(968,640,1244,640,"#2C3E66")+T(968,672,"Next focus",12,600,"#8FA3C9")+T(968,696,"Advanced word problems",15,800,"#fff")+BTN(968,712,276,38,"Practice this skill",size=13)
OUT["11-practice"]=app("Practice","Practice & performance","Understand what you know — and what to work on next.",b)
# ---- 12 Mock test ----
b=R(0,0,1440,72,0,NAVY)+T(40,44,"Practice Test 6  ·  Math  ·  Module 2",16,800,"#fff")+R(560,16,320,40,20,"#1E3058")+T(720,43,"⏱  21:08  remaining",16,800,"#fff","middle")+PILL(1000,20,100,32,"Hide timer","#22345C","#C9D6F0",12)+PILL(1110,20,120,32,"Calculator","#22345C","#C9D6F0",12)+BTN(1244,18,160,36,"Review & submit","primary",13)
b+=C(40,100,600,640,24,shadow=True)+T(72,144,"Question 7 of 22",13,800,SLATE)+PILL(520,126,88,28,"⚑ Flag","#fff",INK2,12).replace('fill="#fff"','fill="#fff" stroke="#DDE4F0"',1)
b+=T(72,200,"A rectangle has a length that is 3 more than twice its width.",18,600,INK2)+T(72,230,"If the perimeter is 66 units, what is the width?",18,600,INK2)
b+=R(72,262,200,100,16,"#F2F5FA")+R(112,292,120,40,0,"#fff","#8FA3C9",'stroke-width="2"')+T(172,319,"w",16,700,SLATE,"middle")
for k,(l_,v) in enumerate([("A","7"),("B","10"),("C","11"),("D","14")]):
    y=388+k*74; b+=R(72,y,536,60,16,"#F2F5FA" if k!=1 else "#EEF3FF",BLUE if k==1 else None,'stroke-width="2"' if k==1 else "")+f'<circle cx="108" cy="{y+30}" r="14" fill="{BLUE if k==1 else "#fff"}" stroke="{BLUE if k==1 else "#D5DEF0"}"/>'+T(108,y+35,l_,13,800,"#fff" if k==1 else INK2,"middle")+T(140,y+36,v,17,700)
b+=C(660,100,740,640,24)+T(692,144,"Question navigator",16,800)+T(1368,144,"● Answered   ○ Unanswered   ⚑ Flagged",12,600,SLATE,"end")
for n in range(22):
    cx=692+(n%11)*64; cy=176+(n//11)*70; st="ans" if n<6 else ("cur" if n==6 else ("flag" if n==9 else "un"))
    b+=R(cx,cy,52,52,14,BLUE if st=="ans" else ("#fff" if st!="flag" else "#FFF4DE"),BLUE if st=="cur" else (AMBER if st=="flag" else "#D5DEF0"),'stroke-width="2"')+T(cx+26,cy+32,str(n+1),15,800,"#fff" if st=="ans" else NAVY,"middle")
b+=L(692,340,1368,340)+T(692,380,"Test progress",14,800)+BAR(692,396,676,30,MINT,10)+T(692,436,"6 answered · 16 remaining",13,600,SLATE)
b+=R(692,470,676,120,18,"#FFF8E8")+T(716,508,"Exit protection",14,800,"#B7791F")+T(716,534,"Leaving the test pauses nothing — the module clock keeps running.",13,500,"#8A6D3B")+T(716,558,"You will be asked to confirm before exiting.",13,500,"#8A6D3B")
b+=R(0,780,1440,120,0,"#fff",LINE)+BTN(40,812,120,48,"←  Back","outline",14)+BTN(1280,812,120,48,"Next  →","primary",14)+T(720,842,"Question 7 of 22",14,700,SLATE,"middle")
OUT["12-mock-test"]=SVG(1440,900,"Mock test",b)
# ---- 13 Study planner ----
b=C(280,110,992,150)+T(308,150,"Weekly goal",18,800)+T(308,176,"6 of 8 hours · 4 of 6 tasks",14,500,SLATE)+BAR(308,200,600,70,BLUE,12)+T(308,236,"On track for 1450 by 15 March",14,800,MINT)+BTN(1060,170,180,48,"Edit plan","outline",14)
days=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]
tasks={0:[("Linear eq · L4",BLUE,1)],1:[("Vocab · 20 cards",VIOLET,1),("Quiz · 8 min",BLUE,1)],2:[("Main idea set",VIOLET,1)],3:[("Systems · L5",BLUE,0)],4:[("Review mistakes",AMBER,0)],5:[("Mini mock",NAVY,0)],6:[]}
for i,d in enumerate(days):
    x=280+i*142; today=i==3
    b+=R(x,282,134,570,20,"#fff",BLUE if today else LINE,'stroke-width="2"' if today else "")+T(x+20,316,d,13,800,BLUE if today else SLATE)+T(x+20,344,str(10+i),22,800)
    for k,(s,c,dn) in enumerate(tasks[i]):
        y=372+k*96; b+=R(x+10,y,114,84,14,c+("1A" if c!=NAVY else "22"),None)+R(x+10,y,4,84,2,c)+T(x+24,y+30,s,12,700,NAVY)+T(x+24,y+54,"✓ Done" if dn else "Planned",11,700,MINT if dn else SLATE)
b+=PILL(1010,872,0,0,"","#fff",NAVY)
OUT["13-study-planner"]=app("Study planner","Study planner","Your week, built around your skill gaps and test date.",b)
# ---- 14 Analytics ----
b=C(280,110,640,360)+T(308,150,"Score trend",18,800)+f'<circle cx="700" cy="142" r="5" fill="{BLUE}"/>'+T(712,146,"Math",12,700,INK2)+f'<circle cx="766" cy="142" r="5" fill="{VIOLET}"/>'+T(778,146,"Reading & Writing",12,700,INK2)
for k in range(5): b+=L(308,190+k*56,892,190+k*56,"#EEF2F8")+T(322,194+k*56,str(700-k*100),11,500,SLATE,"end")
m=[310,330,340,360,380,390,410];rw=[290,300,320,310,340,360,370]
def pl(v,c):
    pts=" ".join(f"{330+i*90},{190+(450-v[i]*(224/ (500-250)) if False else (450-(v[i]-250)*0.88))-0}" for i in range(len(v)))
    return f'<polyline points="{" ".join(f"{330+i*90},{420-(v[i]-250)*1.2}" for i in range(len(v)))}" fill="none" stroke="{c}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'
b+=pl(m,BLUE)+pl(rw,VIOLET)+"".join(T(330+i*90,456,f"T{i+1}",11,600,SLATE,"middle") for i in range(7))
b+=C(940,110,332,360)+T(964,150,"Pacing",18,800)+T(964,176,"Avg. time per question",13,500,SLATE)+T(964,236,"1m 12s",40,800,ls=-1)+T(964,262,"Target: 1m 35s",13,700,MINT)
for k,hh in enumerate([40,70,52,90,60,46,80]): b+=R(968+k*40,420-hh,26,hh,8,BLUE if hh>80 else "#D9E4FF")
b+=C(280,490,640,370)+T(308,530,"Accuracy by domain",18,800)
for k,(s,p,c) in enumerate([("Algebra",86,MINT),("Advanced Math",64,BLUE),("Problem-Solving & Data",72,BLUE),("Geometry & Trig",48,AMBER),("Craft & Structure",70,VIOLET),("Conventions",58,AMBER)]): b+=T(308,570+k*46,s,13,600,INK2)+BAR(500,560+k*46,340,p,c,10)+T(892,570+k*46,f"{p}%",13,800,"#4A5870","end")
b+=C(940,490,332,370)+R(940,490,332,370,24,"url(#navy)")+EY(964,526,"WEAK-SKILL RECOMMENDATIONS","#8FA3C9")
for k,(s,m_) in enumerate([("Geometry & Trig","Lesson · 12 min"),("Conventions","Practice set · 10 Q"),("Quadratics","Mini quiz · 8 min")]): b+=R(964,546+k*92,284,78,16,"#1A2A4D")+T(984,580+k*92,s,15,800,"#fff")+T(984,604+k*92,m_,12,500,"#9FB2D6")+T(1228,590+k*92,"→",20,800,BLUE,"end")
OUT["14-analytics"]=app("Analytics","Analytics","Score trends, accuracy by skill and pacing.",b)
# ---- 15 Bookmarks ----
b=""
for i,s in enumerate(["Questions (14)","Lesson moments (6)","Concepts (9)"]): b+=(R(280+i*190,106,178,38,19,NAVY) if i==0 else R(280+i*190,106,178,38,19,"#fff","#D5DEF0"))+T(369+i*190,130,s,13,700,"#fff" if i==0 else INK2,"middle")
items=[("Math · Linear equations","If 5(x − 2) = 3x + 10, what is x?","Question",BLUE),("Math · Quadratics","The parabola y = x² − 6x + 5 has vertex at…","Question",BLUE),("Linear equations · 03:42","Distributing across parentheses","Lesson moment",VIOLET),("R&W · Conventions","Which choice completes the text with the correct punctuation?","Question",VIOLET),("Math · Geometry","Area of a sector when the central angle is 72°","Question",BLUE)]
for k,(a,q,t,c) in enumerate(items):
    y=170+k*118; b+=C(280,y,992,100,20)+R(300,y+20,6,60,3,c)+T(326,y+36,a,12,700,SLATE)+T(326,y+66,q,17,700)+PILL(1060,y+34,104,28,t,"#EEF3FF" if c==BLUE else "#EFE9FF",c,11)+T(1244,y+58,"★",22,800,AMBER,"end")
OUT["15-bookmarks"]=app("Bookmarks","Bookmarks","Questions, lesson moments and concepts you saved.",b)
# ---- 16 Profile & settings ----
b=C(280,110,480,360)+f'<circle cx="360" cy="200" r="40" fill="url(#violet)"/>'+T(360,210,"A",30,800,"#fff","middle")+T(420,192,"Alex Karimov",22,800)+T(420,218,"alex@example.com",14,500,SLATE)+PILL(420,232,70,24,"Premium","#E8EFFF",BLUE,11)
for k,(l_,v) in enumerate([("Target score","1450"),("Test date","15 March"),("Time zone","Asia/Tashkent")]): b+=L(308,290+k*56,732,290+k*56)+T(308,320+k*56,l_,14,500,SLATE)+T(732,320+k*56,v,14,800,NAVY,"end")
b+=C(780,110,492,360)+T(808,150,"Language",18,800)+T(808,176,"Switch anytime — you keep your place and progress.",13,500,SLATE)
for k,(n,s,on) in enumerate([("English","EN",1),("Русский","RU",0),("Oʻzbekcha","UZ",0)]): y=200+k*80; b+=R(808,y,436,64,18,"#EEF3FF" if on else "#F8FAFD",BLUE if on else LINE,'stroke-width="2"' if on else "")+PILL(828,y+18,44,28,s,BLUE if on else "#E6ECF5","#fff" if on else INK2,12)+T(892,y+38,n,16,800)+(CHK(1216,y+32,BLUE,11) if on else "")
b+=C(280,490,480,370)+T(308,530,"Offline downloads",18,800)+T(308,556,"Storage used: 148 MB of 500 MB",13,500,SLATE)+BAR(308,572,424,30,BLUE,10)
for k,(s,m_,on) in enumerate([("Linear equations · text lessons","12 MB",1),("Vocabulary flashcards","4 MB",1),("Saved questions","2 MB",1),("Grammar notes","9 MB",0)]): y=608+k*54; b+=T(308,y+24,s,14,600)+T(600,y+24,m_,12,500,SLATE,"end")+R(660,y+6,52,28,14,MINT if on else "#D5DEF0")+f'<circle cx="{698 if on else 674}" cy="{y+20}" r="10" fill="#fff"/>'
b+=C(780,490,492,370)+T(808,530,"Account & privacy",18,800)
for k,(s,c) in enumerate([("Notifications & reminders",NAVY),("Export my data",NAVY),("Subscription & billing",NAVY),("Delete account",RED)]): y=556+k*62; b+=L(808,y,1244,y)+T(808,y+40,s,15,700,c)+T(1244,y+40,"›",22,700,SLATE,"end")
OUT["16-profile-settings"]=app("Settings","Profile & settings","Language, goals, offline storage and privacy.",b)
# ---- 17 Billing ----
b=C(280,110,992,150,24)+R(280,110,992,150,24,"url(#navy)")+EY(312,150,"CURRENT PLAN","#8FA3C9")+T(312,196,"Premium",36,800,"#fff",ls=-1)+T(312,228,"Renews on 12 December · Cancel anytime",14,500,"#9FB2D6")+BTN(1010,170,230,48,"Manage subscription",size=14)
for i,(n,d,fs,hl) in enumerate([("Free","Discovery",["Diagnostic sample","Limited lessons"],False),("Premium","Current plan",["Full curriculum","Practice bank","Analytics","Study planner"],True),("Premium Plus","Expanded mock tests",["Everything in Premium","Expanded mocks","Score reports","Priority support"],False)]):
    x=280+i*336; b+=C(x,284,320,300,24)+(R(x,284,320,300,24,"none",BLUE,'stroke-width="2"') if hl else "")+T(x+24,326,n,18,800)+T(x+24,350,d,13,500,SLATE)
    for k,f in enumerate(fs): b+=CHK(x+34,386+k*34,MINT,8)+T(x+54,391+k*34,f,13,600,INK2)
    b+=BTN(x+24,520,272,44,"Current plan" if hl else ("Upgrade" if i==2 else "Downgrade"),"outline" if hl or i==0 else "primary",13)
b+=C(280,606,992,254)+T(308,646,"Invoices",18,800)+T(1244,646,"Payment method · Visa ••4242",13,600,SLATE,"end")
for k,(dt,a,s) in enumerate([("12 Nov 2026","$XX.00","Paid"),("12 Oct 2026","$XX.00","Paid"),("12 Sep 2026","$XX.00","Paid")]): y=672+k*58; b+=L(308,y,1244,y)+T(308,y+36,dt,14,600)+T(700,y+36,"Premium · monthly",14,500,SLATE)+T(1000,y+36,a,14,800)+PILL(1130,y+12,64,28,s,"#E7F8F2",MINT,12)+T(1244,y+36,"PDF ↓",13,700,BLUE,"end")
OUT["17-billing"]=app("Billing","Subscription & billing","Plans, invoices and payment method.",b)
# ---- 18 States ----
b=""
tiles=[("Empty","No bookmarks yet","Save questions while you practice and find them here.","Start practicing"),("Loading","",""," "),("Error","Couldn’t load lessons","Check your connection and try again.","Try again"),("Success","Module complete!","You finished Linear equations. +120 XP","Next lesson"),("Offline","You’re offline","Downloaded lessons and saved questions are still available.","View downloads"),("Update ready","New version available","Update after your current test — we won’t interrupt it.","Update later")]
for i,(h_,t,d,cta) in enumerate(tiles):
    x=280+(i%3)*332; y=110+(i//3)*380; b+=C(x,y,320,360,24,shadow=True)+PILL(x+20,y+20,len(h_)*8+30,26,h_,"#F2F5FA",INK2,11)
    if h_=="Loading":
        b+=R(x+24,y+86,200,22,8,"#E6ECF5")+R(x+24,y+120,272,14,7,"#EEF2F8")+R(x+24,y+146,240,14,7,"#EEF2F8")+R(x+24,y+190,272,70,16,"#EEF2F8")+R(x+24,y+276,272,44,22,"#E6ECF5")
        continue
    ic={"Empty":("#EEF3FF",BLUE,"★"),"Error":("#FDECEC",RED,"!"),"Success":("#E7F8F2",MINT,"✓"),"Offline":("#FFF4DE",AMBER,"⚡"),"Update ready":("#EFE9FF",VIOLET,"↻")}[h_]
    b+=f'<circle cx="{x+160}" cy="{y+120}" r="40" fill="{ic[0]}"/>'+T(x+160,y+134,ic[2],36,800,ic[1],"middle")+T(x+160,y+210,t,18,800,NAVY,"middle")
    words=d.split();line="";yy=y+238
    for w_ in words:
        if len(line+w_)>36: b+=T(x+160,yy,line.strip(),13,500,SLATE,"middle"); yy+=20; line=""
        line+=w_+" "
    b+=T(x+160,yy,line.strip(),13,500,SLATE,"middle")+BTN(x+60,y+296,200,44,cta,"primary" if h_ in("Empty","Error","Success") else "outline",13)
OUT["18-states"]=app("Overview","UI states","Empty, loading, error, success, offline and update — defined for every key workflow.",b,h=900)
if __name__=="__main__":
    for k,v in OUT.items(): open(f"/home/user/sat1600/design/{k}.svg","w").write(v)
    print(list(OUT))
