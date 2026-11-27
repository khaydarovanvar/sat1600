from mobile import *
O={}
def ans(y,l_,v,st=""):
    f,s={"ok":("#E7F8F2",MINT),"sel":("#EEF3FF",BLUE),"bad":("#FDECEC",RED)}.get(st,("#F2F5FA",None))
    return R(20,y,350,56,16,f,s,'stroke-width="2"' if s else "")+f'<circle cx="52" cy="{y+28}" r="13" fill="{s if s else "#fff"}"/>'+T(52,y+33,l_,12,800,"#fff" if s else INK2,"middle")+T(80,y+34,v,16,700)+(CHK(342,y+28,MINT,11) if st=="ok" else "")
# 08 Dashboard
b=T(20,142,"Good morning, Alex",24,800,ls=-.6)+T(20,166,"12-day streak · 108 days to your test",13,500,SLATE)
b+=R(20,184,350,156,28,"url(#navy)")+EY(44,218,"PREDICTED SCORE","#8FA3C9")+T(44,274,"1380",52,800,"#fff",ls=-2)+T(44,304,"Target 1450 · On track",13,700,MINT)+PILL(262,206,88,26,"▲ +90","#28B88926",MINT,12)
for k,hh in enumerate([20,32,26,40,48,36]): b+=R(240+k*18,326-hh,10,hh,5,BLUE if k==4 else "#2C3E66")
b+=C(20,356,350,150,24)+T(40,392,"Continue learning",15,800)+R(36,408,318,80,18,"#EEF3FF")+R(50,422,52,52,14,"url(#blue)")+T(76,454,"SAT",13,800,"#fff","middle")+T(116,444,"Linear equations",15,800)+T(116,464,"Lesson 4 of 12",12,500,SLATE)+BAR(116,474,120,33,MINT,6)+PILL(280,434,62,32,"Resume",BLUE,"#fff",12)
b+=R(20,522,170,100,22,"#fff",LINE)+EY(36,548,"WEEKLY TIME")+T(36,590,"6h 40m",26,800,ls=-.6)+R(200,522,170,100,22,"#fff",LINE)+EY(216,548,"STREAK")+T(216,590,"12 days",26,800,ls=-.6)
b+=C(20,638,350,150,24)+T(40,674,"Your progress",15,800)+T(40,708,"Math",12,600,INK2)+T(350,708,"82%",12,800,MINT,"end")+BAR(40,716,310,82,BLUE,9)+T(40,752,"Reading & Writing",12,600,INK2)+T(350,752,"74%",12,800,MINT,"end")+BAR(40,760,310,74,VIOLET,9)
b+=T(20,826,"Recommended next",16,800)
for i,(s,m) in enumerate([("Systems of equations","12 min"),("Reading: main idea","15 min"),("Timed mini quiz","8 min")]): b+=C(20,846+i*64,350,54,16)+T(40,878+i*64,s,14,700)+T(350,878+i*64,m+"  →",12,700,BLUE,"end")
b+=R(20,1050,350,110,24,"url(#navy)")+EY(40,1080,"NEXT MOCK TEST","#8FA3C9")+T(40,1120,"5 days",28,800,"#fff",ls=-.8)+T(160,1118,"Sat · Practice Test 6",12,500,"#9FB2D6")
O["08-dashboard"]=mapp(1260,0,"Overview",b,False,"")
# 09 My courses
b=""
for i,(t,p,g,u) in enumerate([("SAT Math",46,"url(#blue)",[("Algebra",100),("Advanced Math",62),("Data & Problem-Solving",20),("Geometry & Trig",0)]),("Reading & Writing",31,"url(#violet)",[("Craft & Structure",70),("Information & Ideas",40),("Conventions",12),("Expression",0)])]):
    y=120+i*430; b+=R(20,y,350,100,24,g)+T(40,y+44,t,22,800,"#fff",ls=-.5)+T(350,y+46,f"{p}%",26,800,"#fff","end")+BAR(40,y+64,310,p,"#fff",8,"#ffffff40")
    for k,(n,up) in enumerate(u):
        yy=y+112+k*78; b+=C(20,yy,350,68,18)+T(40,yy+30,n,14,800)+BAR(40,yy+44,200,up,MINT if up==100 else BLUE,7)+T(350,yy+30,("Done" if up==100 else "Locked" if up==0 else f"{up}%"),12,800,MINT if up==100 else (SLATE if up==0 else BLUE),"end")
O["09-my-courses"]=mapp(1100,1,"My courses",b)
# 10 Video lesson
b=R(0,100,W,250,0,NAVY)+EY(20,128,"SOLVE STEP BY STEP","#8FA3C9")+T(20,170,"4(2x − 3) = 3x + 13",24,800,"#fff")+T(20,206,"8x − 12 = 3x + 13",18,800,"#C9D6F0")+T(20,242,"5x = 25",22,800,MINT)+T(20,288,"x = 5",32,800,"#fff")
b+=R(246,214,124,124,16,"#DDE6F7")+f'<circle cx="308" cy="262" r="24" fill="#E8B796"/><rect x="278" y="288" width="60" height="50" rx="22" fill="{BLUE}"/>'+PILL(250,318,116,22,"AI tutor · English","#ffffffd9",NAVY,10)
b+=R(0,350,W,6,0,"#E6ECF5")+R(0,350,160,6,0,BLUE)+f'<circle cx="160" cy="353" r="8" fill="#fff" stroke="{BLUE}" stroke-width="3"/>'
b+=f'<circle cx="44" cy="394" r="22" fill="{BLUE}"/><path d="M37 384 L56 394 L37 404Z" fill="#fff"/>'+T(80,399,"03:42 / 09:15",13,700)+PILL(210,380,48,28,"1×",NAVY,"#fff",12)+PILL(264,380,50,28,"CC",MINT,"#fff",12)+PILL(320,380,50,28,"EN ▾","#fff",NAVY,12).replace('fill="#fff"','fill="#fff" stroke="#DDE4F0"',1)
b+=T(20,450,"Linear equations",20,800,ls=-.4)+T(20,472,"Lesson 04 · Equations with parentheses",12,500,SLATE)+chips(490,["Transcript","Notes","Formulas","Practice"])
b+=C(20,540,350,170,20)+EY(38,568,"TRANSCRIPT · EN")+T(38,598,"First, distribute the 4 across the",13,700,BLUE)+T(38,618,"parentheses: 4 times 2x is 8x…",13,700,BLUE)+T(38,648,"Next, move 3x to the left side by",13,500,INK2)+T(38,668,"subtracting 3x from both sides.",13,500,INK2)
b+=BTN(20,722,350,0,"","primary") if False else ""
O["10-video-lesson"]=mapp(844,1,"Linear equations",b,True)
# 11 Practice
b=chips(116,["All","Math","R&W","Wrong","Flagged"])+C(20,166,350,300,24,shadow=True)+T(40,202,"Math · Question 12",12,800,SLATE)+T(350,202,"⏱ 01:24",12,800,BLUE,"end")+T(40,246,"If 5(x − 2) = 3x + 10,",22,800,ls=-.4)+T(40,274,"what is x?",22,800,ls=-.4)
for k,(l_,v,s) in enumerate([("A","5",""),("B","8",""),("C","10","ok"),("D","12","")]): b+=ans(296+k*0,l_,v,s) if False else ""
for k,(l_,v,s) in enumerate([("A","5",""),("B","8",""),("C","10","ok"),("D","12","")]): b+=ans(490+k*66,l_,v,s)
b=b.replace(C(20,166,350,300,24,shadow=True),C(20,166,350,300,24,shadow=True))
b=b.replace(T(40,274,"what is x?",22,800,ls=-.4),T(40,274,"what is x?",22,800,ls=-.4)+R(40,296,310,150,18,"#F8FAFD",LINE)+EY(56,324,"EXPLANATION",MINT)+T(56,352,"Distribute: 5x − 10 = 3x + 10.",13,600,INK2)+T(56,376,"Subtract 3x: 2x − 10 = 10.",13,600,INK2)+T(56,400,"Add 10: 2x = 20, so x = 10.",13,600,INK2)+PILL(56,414,70,24,"⚑ Flag","#fff",INK2,11)+PILL(132,414,92,24,"★ Bookmark","#fff",INK2,11))
b=b.replace(f'y="490"','y="490"')
b+=R(20,764,350,0,0)
O["11-practice"]=mapp(844,2,"Practice",b)
# 12 Mock test
b=R(0,0,W,110,0,NAVY)+status(True)+T(20,76,"Practice Test 6 · Math · M2",14,800,"#fff")+R(236,54,134,36,18,"#1E3058")+T(303,78,"⏱ 21:08",15,800,"#fff","middle")
b+=T(20,146,"Question 7 of 22",12,800,SLATE)+PILL(300,130,70,28,"⚑ Flag","#fff",INK2,11).replace('fill="#fff"','fill="#fff" stroke="#DDE4F0"',1)+BAR(20,160,350,32,MINT,6)
b+=T(20,206,"A rectangle has a length that is 3 more",16,600,INK2)+T(20,230,"than twice its width. If the perimeter is",16,600,INK2)+T(20,254,"66 units, what is the width?",16,600,INK2)
for k,(l_,v) in enumerate([("A","7"),("B","10"),("C","11"),("D","14")]): b+=ans(280+k*66,l_,v,"sel" if k==1 else "")
b+=R(0,752,W,92,0,"#fff",LINE)+BTN(20,772,100,48,"←","outline",18)+PILL(132,776,126,40,"7 / 22 · Grid","#EEF3FF",BLUE,13)+BTN(270,772,100,48,"Next  →","primary",14)
b+=PILL(160,672,0,0,"","#fff",NAVY)
O["12-mock-test"]=MS(844,"Mock test",b)
# 13 Planner
b=C(20,120,350,110,24)+T(40,156,"Weekly goal · 6 of 8 hours",14,800)+BAR(40,170,310,70,BLUE,10)+T(40,206,"On track for 1450 by 15 March",12,800,MINT)
days=["M","T","W","T","F","S","S"]
for i,d in enumerate(days):
    x=20+i*50; on=i==3; b+=R(x,246,44,66,16,BLUE if on else "#fff",None if on else LINE)+T(x+22,270,d,11,700,"#DCE6FF" if on else SLATE,"middle")+T(x+22,298,str(10+i),16,800,"#fff" if on else NAVY,"middle")
b+=T(20,350,"Today · Thursday",16,800)
for k,(s,c,m,dn) in enumerate([("Linear equations · lesson 4",BLUE,"9 min",1),("Vocabulary · 20 cards",VIOLET,"10 min",1),("Systems · lesson 5",BLUE,"12 min",0),("Review mistakes",AMBER,"15 min",0)]):
    y=370+k*84; b+=C(20,y,350,72,18)+R(20,y,6,72,3,c)+(CHK(52,y+36) if dn else f'<circle cx="52" cy="{y+36}" r="9" fill="none" stroke="#C5D0E4" stroke-width="2"/>')+T(76,y+32,s,14,700,SLATE if dn else NAVY)+T(76,y+54,m,12,500,SLATE)
O["13-study-planner"]=mapp(844,1,"Study planner",b)
# 14 Analytics
b=C(20,120,350,230,24)+T(40,156,"Score trend",15,800)+f'<circle cx="236" cy="150" r="5" fill="{BLUE}"/>'+T(246,154,"Math",11,700,INK2)+f'<circle cx="296" cy="150" r="5" fill="{VIOLET}"/>'+T(306,154,"R&W",11,700,INK2)
for k in range(4): b+=L(40,184+k*40,350,184+k*40,"#EEF2F8")
for v,c in [([310,330,340,360,380,390,410],BLUE),([290,300,320,310,340,360,370],VIOLET)]: b+=f'<polyline points="{" ".join(f"{54+i*46},{310-(v[i]-280)*1.0}" for i in range(7))}" fill="none" stroke="{c}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'
b+=C(20,366,350,150,24)+T(40,402,"Pacing",15,800)+T(40,448,"1m 12s",32,800,ls=-1)+T(40,472,"avg per question · target 1m 35s",11,700,MINT)
for k,hh in enumerate([20,34,26,44,30,22]): b+=R(250+k*18,500-hh,12,hh,6,BLUE if hh>40 else "#D9E4FF")
b+=C(20,532,350,290,24)+T(40,568,"Accuracy by domain",15,800)
for k,(s,p,c) in enumerate([("Algebra",86,MINT),("Advanced Math",64,BLUE),("Data",72,BLUE),("Geometry & Trig",48,AMBER),("Craft & Structure",70,VIOLET)]): b+=T(40,602+k*44,s,12,600,INK2)+T(350,602+k*44,f"{p}%",12,800,INK2,"end")+BAR(40,610+k*44,310,p,c,8)
b+=R(20,838,350,170,24,"url(#navy)")+EY(40,868,"WEAK-SKILL RECOMMENDATIONS","#8FA3C9")
for k,(s,m) in enumerate([("Geometry & Trig","Lesson · 12 min"),("Conventions","Practice · 10 Q")]): b+=R(36,884+k*58,318,50,14,"#1A2A4D")+T(52,906+k*58,s,13,800,"#fff")+T(52,922+k*58,m,11,500,"#9FB2D6")+T(338,914+k*58,"→",16,800,BLUE,"end")
O["14-analytics"]=mapp(1100,0,"Analytics",b)
# 15 Bookmarks
b=chips(116,["Questions 14","Lessons 6","Concepts 9"])
for k,(a,q,t,c) in enumerate([("Math · Linear equations","If 5(x − 2) = 3x + 10, what is x?","Question",BLUE),("Math · Quadratics","Vertex of y = x² − 6x + 5","Question",BLUE),("Linear equations · 03:42","Distributing across parentheses","Lesson",VIOLET),("R&W · Conventions","Correct punctuation for the text","Question",VIOLET),("Math · Geometry","Area of a sector, central angle 72°","Question",BLUE)]):
    y=170+k*100; b+=C(20,y,350,88,20)+R(20,y,6,88,3,c)+T(42,y+30,a,11,700,SLATE)+T(42,y+56,q,14,700)+T(350,y+34,"★",18,800,AMBER,"end")+PILL(42,y+64,60,18,t,"#EEF3FF" if c==BLUE else "#EFE9FF",c,9)
O["15-bookmarks"]=mapp(844,4,"Bookmarks",b)
# 16 Settings
b=C(20,120,350,170,24)+'<circle cx="64" cy="168" r="28" fill="url(#violet)"/>'+T(64,177,"A",22,800,"#fff","middle")+T(106,162,"Alex Karimov",17,800)+T(106,182,"alex@example.com",12,500,SLATE)+PILL(106,194,66,22,"Premium","#E8EFFF",BLUE,10)+L(36,232,354,232)+T(40,262,"Target 1450  ·  Test date 15 March",13,700,INK2)
b+=T(20,326,"Language",16,800)
for k,(n,s,on) in enumerate([("English","EN",1),("Русский","RU",0),("Oʻzbekcha","UZ",0)]): y=340+k*64; b+=R(20,y,350,54,16,"#EEF3FF" if on else "#fff",BLUE if on else LINE,'stroke-width="2"' if on else "")+PILL(36,y+14,40,26,s,BLUE if on else "#E6ECF5","#fff" if on else INK2,11)+T(92,y+33,n,15,800)+(CHK(344,y+27,BLUE,10) if on else "")
b+=T(20,558,"Offline downloads",16,800)+T(20,580,"148 MB of 500 MB used",12,500,SLATE)+BAR(20,592,350,30,BLUE,8)
for k,(s,on) in enumerate([("Linear equations · text",1),("Vocabulary flashcards",1),("Grammar notes",0)]): y=618+k*50; b+=T(20,y+30,s,13,600)+R(318,y+12,52,28,14,MINT if on else "#D5DEF0")+f'<circle cx="{356 if on else 332}" cy="{y+26}" r="10" fill="#fff"/>'
for k,(s,c) in enumerate([("Notifications",NAVY),("Export my data",NAVY),("Delete account",RED)]): y=790+k*54; b+=L(20,y,370,y)+T(20,y+34,s,14,700,c)+T(370,y+34,"›",20,700,SLATE,"end")
O["16-profile-settings"]=mapp(1090,4,"Settings",b)
# 17 Billing
b=R(20,120,350,130,28,"url(#navy)")+EY(40,152,"CURRENT PLAN","#8FA3C9")+T(40,196,"Premium",30,800,"#fff",ls=-.8)+T(40,222,"Renews 12 Dec · Cancel anytime",12,500,"#9FB2D6")
for i,(n,d,pr) in enumerate([("Premium","Current plan",1),("Premium Plus","Expanded mock tests",0)]): y=268+i*118; b+=C(20,y,350,106,22)+(R(20,y,350,106,22,"none",BLUE,'stroke-width="2"') if pr else "")+T(40,y+36,n,16,800)+T(40,y+58,d,12,500,SLATE)+BTN(40,y+68,200,28,"Current plan" if pr else "Upgrade","outline" if pr else "primary",12)
b+=T(20,526,"Invoices",16,800)+T(370,526,"Visa ••4242",12,600,SLATE,"end")
for k,(dt,s) in enumerate([("12 Nov 2026","Paid"),("12 Oct 2026","Paid"),("12 Sep 2026","Paid")]): y=544+k*60; b+=L(20,y,370,y)+T(20,y+34,dt,13,600)+T(180,y+34,"$XX.00",13,800)+PILL(252,y+16,52,24,s,"#E7F8F2",MINT,11)+T(370,y+34,"PDF ↓",12,700,BLUE,"end")
O["17-billing"]=mapp(844,4,"Billing",b,True)
# 18 States
b=""
tiles=[("Empty","No bookmarks yet","Save questions to find them here.",BLUE,"★","#EEF3FF"),("Loading","","",BLUE,"","#fff"),("Error","Couldn’t load","Check your connection.",RED,"!","#FDECEC"),("Success","Module complete!","+120 XP earned.",MINT,"✓","#E7F8F2"),("Offline","You’re offline","Saved lessons still work.",AMBER,"⚡","#FFF4DE"),("Update","New version ready","Updates after your test.",VIOLET,"↻","#EFE9FF")]
for i,(h_,t,d,c,ic,bg) in enumerate(tiles):
    x=20+(i%2)*179; y=120+(i//2)*214; b+=C(x,y,171,202,22)+PILL(x+12,y+12,len(h_)*7+22,22,h_,"#F2F5FA",INK2,10)
    if h_=="Loading": b+=R(x+16,y+56,100,16,6,"#E6ECF5")+R(x+16,y+82,139,10,5,"#EEF2F8")+R(x+16,y+100,120,10,5,"#EEF2F8")+R(x+16,y+126,139,48,14,"#EEF2F8"); continue
    b+=f'<circle cx="{x+85}" cy="{y+70}" r="26" fill="{bg}"/>'+T(x+85,y+80,ic,24,800,c,"middle")+T(x+85,y+128,t,13,800,NAVY,"middle")+T(x+85,y+150,d,10,500,SLATE,"middle")+BTN(x+28,y+162,115,28,"Action","outline",11)
O["18-states"]=mapp(844,0,"UI states",b)
for k,v in O.items(): open(f"/home/user/sat1600/design/mobile/{k}.svg","w").write(v)
print(len(O))
