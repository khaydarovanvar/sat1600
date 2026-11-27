from lib import *
OUT={}
def chip(x,y,s):
    m={"Published":("#E7F8F2",MINT),"Draft":("#F2F5FA",SLATE),"In review":("#FFF4DE","#B7791F"),"Approved":("#E7F8F2",MINT),"Needs translation":("#FDECEC",RED),"Processing":("#EEF3FF",BLUE),"Ready":("#E7F8F2",MINT),"Active":("#E7F8F2",MINT),"Trial":("#EEF3FF",BLUE),"Past due":("#FDECEC",RED),"Cancelled":("#F2F5FA",SLATE),"Failed":("#FDECEC",RED)}
    f,c=m[s]; return PILL(x,y,len(s)*7+28,24,s,f,c,11)
# ---- 20 Curriculum ----
b=C(280,110,360,750)+T(308,150,"Curriculum",16,800)+BTN(520,126,96,36,"+ Add","primary",12)
tree=[("SAT Math",0,1),("Algebra",1,1),("Linear equations",2,0),("Systems",2,0),("Advanced Math",1,0),("Geometry & Trig",1,0),("Reading & Writing",0,1),("Craft & Structure",1,0),("Conventions",1,0)]
for k,(n,lv,bold) in enumerate(tree):
    y=190+k*48; on=n=="Linear equations"
    if on: b+=R(296,y-8,328,40,12,"#EEF3FF")
    b+=T(312+lv*22,y+18,("▾ " if bold else "")+n,14,800 if bold else 600,BLUE if on else NAVY)
b+=C(660,110,612,750)+T(688,150,"Linear equations",22,800)+chip(900,130,"Published")+T(688,176,"Unit 1 · Algebra · 12 lessons · 3 languages",13,500,SLATE)
b+=L(688,200,1244,200)+T(688,236,"Lessons",14,800)+T(1244,236,"Drag to reorder",12,500,SLATE,"end")
for k,(n,st) in enumerate([("01  Intro to linear equations","Published"),("02  One-step equations","Published"),("03  Multi-step equations","Published"),("04  Equations with parentheses","In review"),("05  Variables on both sides","Draft"),("06  Word problems","Draft")]):
    y=256+k*64; b+=R(688,y,556,52,14,"#F8FAFD",LINE)+T(704,y+32,"⋮⋮",14,700,SLATE)+T(736,y+32,n,14,700)+chip(1100,y+14,st).replace(f'x="{1100}"','x="1100"')
b+=T(688,680,"Prerequisites",14,800)+PILL(688,696,150,28,"Intro to algebra","#EEF3FF",BLUE,12)+PILL(848,696,130,28,"Order of operations","#EEF3FF",BLUE,12)
b+=BTN(688,780,160,48,"Save draft","outline",14)+BTN(860,780,160,48,"Publish","primary",14)
OUT["20-admin-curriculum"]=admin("Curriculum","Course & curriculum manager","Subjects, units, lessons, prerequisites and publication status.",b)
# ---- 21 Question bank ----
b=C(280,110,520,750)+T(308,150,"Question bank",16,800)+R(308,170,464,40,20,"#F2F5FA")+T(330,195,"Search or filter by skill, difficulty, language…",13,500,SLATE)
for k,(i,q,sk,df) in enumerate([("Q-1042","If 5(x − 2) = 3x + 10…","Linear equations","Easy"),("Q-1043","The parabola y = x² − 6x + 5…","Quadratics","Medium"),("Q-1044","A rectangle has a length…","Perimeter","Medium"),("Q-2210","Which choice completes the text…","Conventions","Hard"),("Q-2211","The author’s primary purpose…","Craft","Medium"),("Q-1051","A survey of 240 students…","Data","Hard")]):
    y=230+k*100; on=k==0; b+=R(308,y,464,88,16,"#EEF3FF" if on else "#F8FAFD",BLUE if on else LINE)+T(328,y+30,i,12,800,BLUE)+T(328,y+56,q,14,700)+T(328,y+76,sk,12,500,SLATE)+PILL(690,y+16,66,22,df,"#fff",INK2,11).replace('fill="#fff"','fill="#fff" stroke="#DDE4F0"',1)
b+=C(820,110,452,750)+T(848,150,"Q-1042",20,800)+chip(1010,130,"Published")
for i,(s,on) in enumerate([("EN",1),("RU",0),("UZ",0)]): b+=PILL(848+i*60,172,52,30,s,NAVY if on else "#fff","#fff" if on else INK2,12).replace('fill="#fff"','fill="#fff" stroke="#DDE4F0"',1) if not on else PILL(848+i*60,172,52,30,s,NAVY,"#fff",12)
b+=T(848,240,"Question text",12,700,SLATE)+R(848,252,396,70,14,"#fff","#D5DEF0")+T(864,282,"If 5(x − 2) = 3x + 10, what is x?",14,600)
b+=T(848,350,"Answer options · logic shared across languages",12,700,SLATE)
for k,(l_,v) in enumerate([("A","5"),("B","8"),("C","10"),("D","12")]): y=364+k*46; b+=R(848,y,396,38,12,"#E7F8F2" if k==2 else "#F8FAFD",MINT if k==2 else LINE)+T(864,y+25,f"{l_}   {v}",13,700)+(T(1228,y+25,"Correct",11,800,MINT,"end") if k==2 else "")
b+=T(848,574,"Explanation (EN)",12,700,SLATE)+R(848,586,396,70,14,"#fff","#D5DEF0")+T(864,616,"Distribute: 5x − 10 = 3x + 10 …",13,500,INK2)
b+=T(848,690,"Tags",12,700,SLATE)+PILL(848,702,120,26,"Linear equations","#EEF3FF",BLUE,11)+PILL(976,702,80,26,"Algebra","#EEF3FF",BLUE,11)+PILL(1064,702,60,26,"Easy","#F2F5FA",INK2,11)+PILL(848,738,0,0,"","#fff",NAVY)+BTN(848,790,160,48,"Save","primary",14)
OUT["21-admin-question-bank"]=admin("Question bank","Question bank","Question text, options, correct answer, explanation, difficulty, skill tags and language variants.",b)
# ---- 22 Video library ----
b=""
vids=[("Intro to linear equations","04:12","Ready"),("Equations with parentheses","09:15","Ready"),("Systems of equations","11:40","Processing"),("Quadratics: factoring","10:02","Ready"),("Main idea in short texts","07:48","Processing"),("Comma rules","06:21","Failed")]
for i,(n,d,st) in enumerate(vids):
    x=280+(i%3)*332; y=110+(i//3)*270; b+=C(x,y,316,252,22,shadow=True)+R(x+12,y+12,292,130,16,"url(#navy)")+f'<circle cx="{x+158}" cy="{y+77}" r="24" fill="#ffffff26"/><path d="M{x+150} {y+66} L{x+170} {y+77} L{x+150} {y+88}Z" fill="#fff"/>'+PILL(x+250,y+22,46,22,d,"#00000066","#fff",11)
    b+=T(x+16,y+174,n,15,800)+chip(x+16,y+190,st)+T(x+300,y+206,"EN · RU · UZ" if st=="Ready" else "EN",11,700,SLATE,"end")
    if st=="Processing": b+=BAR(x+16,y+232,284,62,BLUE,6)
b+=C(280,660,992,200,22)+T(308,700,"Upload video",16,800)+R(308,716,936,110,18,"#F8FAFD","#C5D0E4",'stroke-dasharray="6 6"')+T(776,768,"Drop video file here, or browse",15,700,INK2,"middle")+T(776,792,"Add captions (.vtt), transcript and thumbnail per language after upload",12,500,SLATE,"middle")
OUT["22-admin-video-library"]=admin("Video library","Video library","Localized videos, captions, transcripts, thumbnails and processing status.",b)
# ---- 23 Localization ----
b=C(280,110,992,750)+T(308,150,"Localization workflow",18,800)+PILL(1080,128,164,32,"Publish approved (12)","#E7F8F2",MINT,12)
b+=T(308,200,"Content item",12,700,SLATE)
for i,(l_) in enumerate(["EN (source)","Русский","Oʻzbekcha"]): b+=T(640+i*200,200,l_,12,700,SLATE)
b+=L(308,214,1244,214)
rows=[("Lesson 04 · Equations with parentheses",["Published","Approved","In review"]),("Lesson 05 · Variables on both sides",["Published","In review","Needs translation"]),("Q-1042 · Linear equation",["Published","Approved","Approved"]),("Q-1043 · Quadratic vertex",["Published","Needs translation","Needs translation"]),("Video · Systems of equations",["Processing","Needs translation","Needs translation"]),("Lesson 06 · Word problems",["Draft","Draft","Draft"])]
for k,(n,sts) in enumerate(rows):
    y=230+k*76; b+=T(308,y+34,n,14,700)
    for i,s in enumerate(sts): b+=chip(640+i*200,y+16,s if not(s=="Needs translation") else s)
    b+=L(308,y+66,1244,y+66,"#EEF2F8")
b+=T(308,722,"Reviewer",13,800)+T(308,748,"Uzbek and Russian scripts are reviewed by fluent educators before publishing.",13,500,SLATE)
for i,(n,c) in enumerate([("Dilnoza R. · UZ",VIOLET),("Maxim S. · RU",BLUE),("Alex K. · EN",MINT)]): b+=f'<circle cx="{328+i*190}" cy="796" r="18" fill="{c}"/>'+T(328+i*190,802,n[0],13,800,"#fff","middle")+T(354+i*190,801,n.split(" · ")[1]+" reviewer",12,600,INK2)
OUT["23-admin-localization"]=admin("Localization","Localization workflow","Translation status, reviewer, version and publish approval for each locale.",b)
# ---- 24 Users & subscriptions ----
b=C(280,110,692,750)+T(308,150,"Users",16,800)+R(308,170,636,40,20,"#F2F5FA")+T(330,195,"Search by name or email",13,500,SLATE)
b+=T(308,246,"Name",11,700,SLATE)+T(560,246,"Role",11,700,SLATE)+T(660,246,"Plan",11,700,SLATE)+T(790,246,"Status",11,700,SLATE)+L(308,260,944,260)
for k,(n,r,p,s) in enumerate([("Alex Karimov","Student","Premium","Active"),("Madina Yusupova","Student","Free","Active"),("Ivan Petrov","Student","Premium Plus","Trial"),("Sardor Aliyev","Student","Premium","Past due"),("Olga Smirnova","Student","Premium","Cancelled"),("Nilufar Tashkentova","Educator","—","Active"),("Jamshid Bek","Student","Free","Active")]):
    y=272+k*74; on=k==0; b+=(R(296,y-4,660,66,14,"#EEF3FF") if on else "")+f'<circle cx="332" cy="{y+28}" r="16" fill="{BLUE if k%2==0 else VIOLET}"/>'+T(332,y+33,n[0],12,800,"#fff","middle")+T(360,y+33,n,14,700)+T(560,y+33,r,13,500,INK2)+T(660,y+33,p,13,600)+chip(790,y+16,s)
b+=C(992,110,280,750)+f'<circle cx="1132" cy="190" r="36" fill="url(#violet)"/>'+T(1132,202,"A",28,800,"#fff","middle")+T(1132,252,"Alex Karimov",18,800,NAVY,"middle")+T(1132,274,"alex@example.com",12,500,SLATE,"middle")+chip(1096,290,"Active")
for k,(l_,v) in enumerate([("Plan","Premium"),("Renews","12 Dec"),("Language","EN"),("Joined","3 Sep 2026"),("Last active","Today")]): b+=L(1016,336+k*48,1248,336+k*48)+T(1016,366+k*48,l_,12,500,SLATE)+T(1248,366+k*48,v,13,800,NAVY,"end")
b+=T(1016,600,"Support notes",13,800)+R(1016,614,232,80,14,"#F8FAFD",LINE)+T(1030,642,"Asked about offline lessons.",12,500,INK2)+BTN(1016,730,232,44,"Refund / cancel…","outline",13)+BTN(1016,784,232,44,"Change plan","dark",13)
OUT["24-admin-users-subscriptions"]=admin("Users","Users & subscriptions","Account status, roles, support notes, plans, entitlements, billing events and refunds.",b)
# ---- 25 Analytics & audit ----
b=""
for i,(l_,v,d) in enumerate([("Active learners","4,820","+12%"),("Lesson completion","68%","+4%"),("Question accuracy","71%","+2%"),("30-day retention","43%","+3%"),("Monthly revenue","$XX.XK","+9%")]):
    x=280+i*200; b+=C(x,110,188,120,20)+EY(x+18,142,l_.upper())+T(x+18,192,v,28,800,ls=-.8)+T(x+18,214,d+" vs last month",11,700,MINT)
b+=C(280,250,640,300)+T(308,290,"Learners & completions",16,800)
b+=f'<polyline points="308,500 380,470 450,480 520,430 590,420 660,380 730,360 800,330 880,300" fill="none" stroke="{BLUE}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><polyline points="308,520 380,510 450,500 520,486 590,470 660,450 730,430 800,420 880,400" fill="none" stroke="{MINT}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'
b+=C(940,250,320,300)+T(964,290,"Funnel",16,800)
for k,(s,p) in enumerate([("Visited",100),("Signed up",38),("Diagnostic",24),("Paid",9)]): b+=T(964,330+k*52,s,12,600,INK2)+T(1236,330+k*52,f"{p}%",12,800,NAVY,"end")+BAR(964,340+k*52,272,p,BLUE,10)
b+=C(280,570,992,290)+T(308,610,"Audit log",16,800)+PILL(1120,590,124,32,"Export CSV","#fff",INK2,12).replace('fill="#fff"','fill="#fff" stroke="#DDE4F0"',1)
for k,(t,a,w_) in enumerate([("10:42","Published lesson 04 (EN, RU)","Alex K."),("10:18","Edited question Q-1042 explanation","Dilnoza R."),("09:55","Approved UZ translation · Lesson 03","Dilnoza R."),("09:12","Refunded invoice INV-2041","Support"),("Yesterday","Role changed: educator → editor","Admin")]):
    y=650+k*40; b+=L(308,y,1244,y,"#EEF2F8")+T(308,y+26,t,12,600,SLATE)+T(420,y+26,a,13,600)+T(1244,y+26,w_,12,700,INK2,"end")
OUT["25-admin-analytics-audit"]=admin("Analytics","Analytics & audit log","Active learners, completion, accuracy, retention, revenue and every admin action.",b)
# ---- 19 Mobile PWA ----
def phone(x,y,body,title):
    return R(x,y,360,780,48,"#101C35")+R(x+10,y+10,340,760,40,WHITE)+R(x+130,y+20,100,26,13,"#101C35")+body+T(x+180,y+800,title,13,700,SLATE,"middle")
def tab(x,y,act):
    s=R(x+10,y+680,340,90,0,"#fff",LINE)
    for i,n in enumerate(["Home","Learn","Practice","Tests","Me"]): s+=T(x+50+i*65,y+740,n,11,700,BLUE if i==act else SLATE,"middle")+f'<circle cx="{x+50+i*65}" cy="{y+712}" r="9" fill="{BLUE if i==act else "#D5DEF0"}"/>'
    return s
b=""; x=60; y=60
body=T(x+36,y+100,"Good morning, Alex",22,800,ls=-.5)+T(x+36,y+124,"12-day streak · 108 days to test",13,500,SLATE)+R(x+30,y+146,300,150,24,"url(#navy)")+EY(x+52,y+180,"PREDICTED SCORE","#8FA3C9")+T(x+52,y+236,"1380",48,800,"#fff",ls=-2)+T(x+52,y+266,"Target 1450 · On track",13,700,MINT)
body+=C(x+30,y+316,300,130,20)+T(x+50,y+350,"Continue learning",14,800)+T(x+50,y+376,"Linear equations · Lesson 4",13,500,SLATE)+BAR(x+50,y+392,260,33,MINT)+BTN(x+50,y+408,260,44,"Resume","primary",14).replace(f'y="{y+408}"',f'y="{y+408}"')
body+=C(x+30,y+466,300,90,20)+T(x+50,y+500,"Daily Smart Mix",14,800)+T(x+50,y+524,"10 questions · 2× XP",12,500,SLATE)+PILL(x+250,y+488,64,28,"Start",BLUE,"#fff",12)
b+=phone(x,y,body+tab(x,y,0),"Home")
x=460; body=R(x+10,y+10,340,300,0,"url(#navy)")+R(x+10,y+10,340,300,0,"url(#navy)")
body=R(x+10,y+60,340,220,0,NAVY)+T(x+36,y+130,"4(2x − 3) = 3x + 13",22,800,"#fff")+T(x+36,y+176,"5x = 25",20,800,MINT)+T(x+36,y+224,"x = 5",30,800,"#fff")+R(x+210,y+190,110,70,18,"#DDE6F7")+f'<circle cx="{x+265}" cy="{y+218}" r="18" fill="#E8B796"/><rect x="{x+245}" y="{y+238}" width="40" height="22" rx="10" fill="{BLUE}"/>'
body+=R(x+10,y+280,340,6,0,"#E6ECF5")+R(x+10,y+280,160,6,0,BLUE)+T(x+36,y+330,"Linear equations",20,800)+T(x+36,y+354,"Lesson 04 · EN · 1×",13,500,SLATE)
for i,n in enumerate(["Notes","Formulas","Examples","Practice"]): body+=(R(x+30+i*80,y+380,74,34,17,NAVY) if i==0 else R(x+30+i*80,y+380,74,34,17,"#fff",LINE))+T(x+67+i*80,y+402,n,12,700,"#fff" if i==0 else INK2,"middle")
body+=C(x+30,y+430,300,120,18)+T(x+48,y+462,"Key formula",12,700,SLATE)+T(x+48,y+498,"a(b + c) = ab + ac",18,800,BLUE)
b+=phone(x,y,body+tab(x,y,1),"Video lesson")
x=860; body=T(x+36,y+100,"Question 12",13,800,SLATE)+T(x+324,y+100,"⏱ 01:24",13,800,BLUE,"end")+T(x+36,y+150,"If 5(x − 2) = 3x + 10,",20,800)+T(x+36,y+178,"what is x?",20,800)
for k,(l_,v,ok) in enumerate([("A","5",0),("B","8",0),("C","10",1),("D","12",0)]):
    yy=y+208+k*72; body+=R(x+30,yy,300,58,16,"#E7F8F2" if ok else "#F2F5FA",MINT if ok else None)+f'<circle cx="{x+60}" cy="{yy+29}" r="13" fill="{MINT if ok else "#fff"}"/>'+T(x+60,yy+34,l_,12,800,"#fff" if ok else INK2,"middle")+T(x+88,yy+35,v,16,700)
body+=BTN(x+30,y+510,300,48,"Next  →","primary",14)+T(x+36,y+590,"Correct · tap for explanation",12,700,MINT)
b+=phone(x,y,body+tab(x,y,2),"Practice")
x=1260; body=R(x+10,y+10,340,760,40,"#101C35",None,'opacity=".55"')+R(x+10,y+440,340,330,32,"#fff")+R(x+160,y+452,40,5,3,"#D5DEF0")+R(x+36,y+486,56,56,16,"url(#blue)")+T(x+64,y+522,"T",24,800,"#fff","middle")+T(x+108,y+510,"Install TopTierPrep",18,800)+T(x+108,y+534,"Open it like an app, full screen",12,500,SLATE)
body+=BTN(x+36,y+572,288,50,"Install app","primary",15)+T(x+180,y+654,"Not now",13,700,SLATE,"middle")
body+=R(x+10,y+60,340,60,0,"#FFF4DE")+T(x+30,y+96,"⚡ Offline — saved lessons available",12,700,"#B7791F")
body+=T(x+36,y+170,"Overview",22,800)+C(x+30,y+190,300,120,20)+T(x+50,y+226,"Downloaded",13,700,SLATE)+T(x+50,y+256,"Linear equations · text",14,700)+T(x+50,y+282,"Saved questions · 14",14,700)
b+=phone(x,y,body,"Install prompt & offline")
OUT["19-mobile-pwa"]=SVG(1680,940,"Mobile PWA screens",b+"",bg="#EEF2F9")
# ---- 26 Design system ----
b=T(80,90,"TopTierPrep design system",44,800,ls=-1.2)+T(80,126,"Tokens and components shared by the public website, student app and admin.",16,400,INK2)
b+=EY(80,180,"COLOR")
for i,(n,h,u) in enumerate([("Midnight navy",NAVY,"Navigation, headings"),("Electric blue",BLUE,"Primary actions, active"),("Soft white",WHITE,"Page backgrounds"),("Mint",MINT,"Progress, success"),("Muted slate",SLATE,"Secondary text"),("Violet","#6B4DF0","Reading & Writing"),("Amber",AMBER,"Warnings, flags"),("Red",RED,"Errors")]):
    x=80+i*160; b+=R(x,196,148,90,18,h,LINE)+T(x,312,n,13,800)+T(x,332,h,11,500,SLATE)+T(x,350,u,11,500,SLATE)
b+=EY(80,410,"TYPOGRAPHY · INTER / MANROPE")+T(80,470,"Display 56 / Bold",56,800,ls=-2)+T(80,520,"Heading 32 / Bold",32,800,ls=-.8)+T(80,556,"Title 20 / Semibold",20,700)+T(80,586,"Body 16 — Clear, readable text for explanations in English, Русский and Oʻzbekcha.",16,400,INK2)+T(80,612,"Caption 12 / Medium",12,500,SLATE)
b+=EY(80,670,"BUTTONS & CHIPS")+BTN(80,690,150,48,"Primary","primary")+BTN(246,690,150,48,"Secondary","outline")+BTN(412,690,150,48,"Dark","dark")+BTN(578,690,150,48,"Success","mint")
b+=PILL(80,760,90,30,"Math","#E8EFFF",BLUE,12)+PILL(180,760,150,30,"Reading & Writing","#EFE9FF",VIOLET,12)+PILL(340,760,80,30,"Passed","#E7F8F2",MINT,12)+PILL(430,760,80,30,"Review","#FFF4DE","#B7791F",12)+PILL(520,760,70,30,"Error","#FDECEC",RED,12)
b+=EY(80,830,"INPUTS & PROGRESS")+R(80,850,300,52,14,"#fff","#D5DEF0")+T(100,882,"Email address",14,500,SLATE)+R(400,850,300,52,14,"#fff",BLUE,'stroke-width="2"')+T(420,882,"Focused field",14,600)+BAR(80,934,620,64,BLUE,10)
b+=EY(780,410,"CARDS")+C(780,430,280,170,22,shadow=True)+T(804,466,"Card",16,800)+T(804,490,"White · 1px border #E6ECF5",12,500,SLATE)+T(804,512,"Radius 22 · soft shadow",12,500,SLATE)+R(1080,430,280,170,22,"url(#navy)")+T(1104,466,"Focus card",16,800,"#fff")+T(1104,490,"Navy gradient for hero stats",12,500,"#9FB2D6")
b+=EY(780,640,"ANSWER STATES")
for i,(s,f,st,tc) in enumerate([("Default","#F2F5FA",None,NAVY),("Selected","#EEF3FF",BLUE,NAVY),("Correct","#E7F8F2",MINT,NAVY),("Incorrect","#FDECEC",RED,NAVY)]): x=780+(i%2)*290; yy=660+(i//2)*76; b+=R(x,yy,276,60,16,f,st,'stroke-width="2"' if st else "")+T(x+22,yy+36,s,15,700,tc)+(CHK(x+250,yy+30,MINT,11) if s=="Correct" else "")
b+=EY(780,834,"SPACING & RADIUS")+T(780,868,"8-pt grid · radii 12 / 16 / 22 / 28 · focus ring 2px #356BFA",13,500,INK2)+T(780,892,"Tap targets ≥ 44px · reduced motion respected",13,500,INK2)
OUT["26-design-system"]=SVG(1440,1040,"Design system",b)
if __name__=="__main__":
    for k,v in OUT.items(): open(f"/home/user/sat1600/design/{k}.svg","w").write(v)
    print(list(OUT))
