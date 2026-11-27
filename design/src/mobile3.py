from mobile import *
O={}
# 20 Curriculum
b=chips(150,["SAT Math","Reading & Writing"])+T(20,214,"Algebra · Unit 1",16,800)+PILL(300,198,70,24,"Published","#E7F8F2",MINT,10)
for k,(n,st) in enumerate([("01  Intro to linear equations","Published"),("02  One-step equations","Published"),("03  Multi-step equations","Published"),("04  Equations with parentheses","In review"),("05  Variables on both sides","Draft"),("06  Word problems","Draft")]):
    y=234+k*72; b+=C(20,y,350,60,16)+T(36,y+36,"⋮⋮",13,700,SLATE)+T(66,y+30,n[:25]+("…" if len(n)>25 else ""),13,700)+chip(66,y+36,st)+T(354,y+36,"›",20,700,SLATE,"end")
b+=BTN(20,690,350,50,"+ Add lesson","primary",14)+BTN(20,750,350,50,"Publish unit","outline",14)
O["20-admin-curriculum"]=madm(844,"Curriculum","Subjects, units, lessons, prerequisites, publication status.",b)
# 21 Question bank
b=R(20,150,350,44,22,"#fff","#D5DEF0")+T(42,178,"Search or filter by skill…",13,500,SLATE)
for k,(i,q,sk,df) in enumerate([("Q-1042","If 5(x − 2) = 3x + 10…","Linear equations","Easy"),("Q-1043","The parabola y = x² − 6x + 5…","Quadratics","Medium"),("Q-2210","Which choice completes the text…","Conventions","Hard")]):
    y=210+k*92; on=k==0; b+=R(20,y,350,80,18,"#EEF3FF" if on else "#fff",BLUE if on else LINE)+T(38,y+28,i,11,800,BLUE)+T(38,y+52,q,13,700)+T(38,y+70,sk,11,500,SLATE)+PILL(304,y+14,50,20,df,"#fff",INK2,10).replace('fill="#fff"','fill="#fff" stroke="#DDE4F0"',1)
b+=R(0,500,W,344,28,"#fff",LINE,'filter="url(#sh)"')+R(175,510,40,5,3,"#D5DEF0")+T(20,548,"Q-1042",17,800)+chip(100,530,"Published")
for i,(s,on) in enumerate([("EN",1),("RU",0),("UZ",0)]): b+=(PILL(20+i*54,562,46,28,s,NAVY,"#fff",11) if on else PILL(20+i*54,562,46,28,s,"#fff",INK2,11).replace('fill="#fff"','fill="#fff" stroke="#DDE4F0"',1))
b+=R(20,602,350,50,14,"#fff","#D5DEF0")+T(36,632,"If 5(x − 2) = 3x + 10, what is x?",13,600)
for k,(l_,v) in enumerate([("A","5"),("B","8"),("C","10"),("D","12")]): b+=R(20+(k%2)*178,664+(k//2)*40,172,34,12,"#E7F8F2" if k==2 else "#F8FAFD",MINT if k==2 else LINE)+T(34+(k%2)*178,686+(k//2)*40,f"{l_}  {v}"+("  ✓" if k==2 else ""),12,700)
b+=BTN(20,756,350,48,"Save","primary",14)
O["21-admin-question-bank"]=madm(844,"Question bank","Text, options, answer, explanation, tags and languages.",b)
# 22 Video library
b=""
for i,(n,d,st) in enumerate([("Intro to linear equations","04:12","Ready"),("Equations with parentheses","09:15","Ready"),("Systems of equations","11:40","Processing"),("Comma rules","06:21","Failed")]):
    y=150+i*134; b+=C(20,y,350,122,20)+R(32,y+12,150,98,14,"url(#navy)")+f'<circle cx="107" cy="{y+61}" r="18" fill="#ffffff26"/><path d="M101 {y+52} L116 {y+61} L101 {y+70}Z" fill="#fff"/>'+PILL(134,y+20,40,18,d,"#00000066","#fff",9)+"".join(T(196,y+38+j*18,ln,13,800) for j,ln in enumerate(wrap(n,16)))+chip(196,y+70,st)+T(196,y+108,"EN · RU · UZ" if st=="Ready" else "EN",10,700,SLATE)
b+=R(20,690,350,100,20,"#F8FAFD","#C5D0E4",'stroke-dasharray="6 6"')+T(195,734,"Upload video",14,800,INK2,"middle")+T(195,756,"Captions, transcript, thumbnail per language",11,500,SLATE,"middle")
O["22-admin-video-library"]=madm(844,"Video library","Localized videos, captions, transcripts and processing.",b)
# 23 Localization
b=PILL(20,146,200,32,"Publish approved (12)","#E7F8F2",MINT,12)
for k,(n,sts) in enumerate([("Lesson 04 · Parentheses",["Published","Approved","In review"]),("Lesson 05 · Both sides",["Published","In review","Needs translation"]),("Q-1043 · Quadratic vertex",["Published","Needs translation","Needs translation"]),("Video · Systems",["Processing","Needs translation","Needs translation"])]):
    y=196+k*136; b+=C(20,y,350,124,20)+T(36,y+30,n,14,800)
    for i,(l_,s) in enumerate(zip(["EN","RU","UZ"],sts)): b+=T(36,y+62+i*24,l_,11,800,SLATE)+chip(70,y+46+i*24,s)
b+=T(20,764,"UZ & RU scripts reviewed by fluent educators.",11,500,SLATE)
O["23-admin-localization"]=madm(844,"Localization","Status, reviewer, version and publish approval per locale.",b)
# 24 Users
b=R(20,150,350,44,22,"#fff","#D5DEF0")+T(42,178,"Search by name or email",13,500,SLATE)
for k,(n,p,s) in enumerate([("Alex Karimov","Premium","Active"),("Madina Yusupova","Free","Active"),("Ivan Petrov","Premium Plus","Trial"),("Sardor Aliyev","Premium","Past due"),("Olga Smirnova","Premium","Cancelled")]):
    y=210+k*72; b+=C(20,y,350,62,18)+f'<circle cx="54" cy="{y+31}" r="18" fill="{BLUE if k%2==0 else VIOLET}"/>'+T(54,y+36,n[0],13,800,"#fff","middle")+T(84,y+28,n,14,800)+T(84,y+48,p,11,500,SLATE)+chip(268,y+20,s)
b+=R(20,584,350,200,22,"#fff",LINE)+T(38,614,"Alex Karimov · Premium",14,800)+T(38,636,"Renews 12 Dec · Language EN · Joined 3 Sep",11,500,SLATE)+R(38,650,314,50,12,"#F8FAFD",LINE)+T(50,680,"Note: asked about offline lessons.",11,500,INK2)+BTN(38,714,150,46,"Refund…","outline",13)+BTN(202,714,150,46,"Change plan","dark",13)
O["24-admin-users-subscriptions"]=madm(844,"Users","Status, roles, notes, plans, billing events and refunds.",b)
# 25 Analytics & audit
b=""
for i,(l_,v,d) in enumerate([("ACTIVE LEARNERS","4,820","+12%"),("COMPLETION","68%","+4%"),("ACCURACY","71%","+2%"),("RETENTION 30D","43%","+3%")]):
    x=20+(i%2)*179; y=150+(i//2)*102; b+=C(x,y,171,92,18)+EY(x+14,y+26,l_)+T(x+14,y+62,v,24,800,ls=-.6)+T(x+14,y+80,d,10,700,MINT)
b+=C(20,360,350,170,22)+T(38,392,"Funnel",14,800)
for k,(s,p) in enumerate([("Visited",100),("Signed up",38),("Diagnostic",24),("Paid",9)]): b+=T(38,420+k*24,s,11,600,INK2)+T(352,420+k*24,f"{p}%",11,800,NAVY,"end")+BAR(120,412+k*24,170,p,BLUE,8)
b+=T(20,566,"Audit log",16,800)
for k,(t,a,w_) in enumerate([("10:42","Published lesson 04 (EN, RU)","Alex K."),("10:18","Edited Q-1042 explanation","Dilnoza R."),("09:55","Approved UZ · Lesson 03","Dilnoza R."),("09:12","Refunded INV-2041","Support")]):
    y=584+k*52; b+=L(20,y,370,y,"#EEF2F8")+T(20,y+22,t,10,700,SLATE)+T(20,y+40,a,12,600)+T(370,y+22,w_,10,700,INK2,"end")
O["25-admin-analytics-audit"]=madm(844,"Analytics","Learners, completion, accuracy, retention, revenue, audit.",b)
# 26 Design system
b=T(20,150,"Design tokens",26,800,ls=-.7)+EY(20,184,"COLOR")
for i,(n,h) in enumerate([("Navy",NAVY),("Blue",BLUE),("White",WHITE),("Mint",MINT),("Slate",SLATE),("Violet",VIOLET),("Amber",AMBER),("Red",RED)]):
    x=20+(i%4)*88; y=196+(i//4)*84; b+=R(x,y,78,50,14,h,LINE)+T(x,y+66,n,11,800)
b+=EY(20,384,"TYPE")+T(20,424,"Display 40",40,800,ls=-1.4)+T(20,456,"Heading 24",24,800)+T(20,482,"Body 15 — EN, Русский, Oʻzbekcha",15,400,INK2)
b+=EY(20,524,"BUTTONS & CHIPS")+BTN(20,538,168,52,"Primary","primary",14)+BTN(202,538,168,52,"Secondary","outline",14)+PILL(20,604,70,28,"Math","#E8EFFF",BLUE,12)+PILL(98,604,70,28,"R&W","#EFE9FF",VIOLET,12)+PILL(176,604,70,28,"Passed","#E7F8F2",MINT,12)+PILL(254,604,70,28,"Error","#FDECEC",RED,12)
b+=EY(20,664,"ANSWER STATES")
for k,(s,f,st) in enumerate([("Default","#F2F5FA",None),("Selected","#EEF3FF",BLUE),("Correct","#E7F8F2",MINT),("Incorrect","#FDECEC",RED)]): b+=R(20+(k%2)*178,680+(k//2)*58,172,48,14,f,st,'stroke-width="2"' if st else "")+T(36+(k%2)*178,710+(k//2)*58,s,13,700)
b+=T(20,820,"8-pt grid · tap targets ≥ 44px · focus ring 2px blue",11,500,SLATE)
O["26-design-system"]=MS(860,"Design system",status()+b)
for k,v in O.items(): open(f"/home/user/sat1600/design/mobile/{k}.svg","w").write(v)
print(len(O))
