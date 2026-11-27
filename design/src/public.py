from lib import *
OUT={}
# ---- 02 Courses ----
b=EY(80,150,"COURSES",BLUE)+T(80,206,"Pick your path to a higher score",44,800,ls=-1.2)
b+=T(80,242,"Structured tracks for SAT Math and Reading & Writing, from first lesson to full mock test.",18,400,INK2)
tabs=[("All courses",120,True),("SAT Math",104,False),("Reading & Writing",160,False)]
x=80
for s,w,on in tabs:
    b+=(R(x,276,w,40,20,NAVY) if on else R(x,276,w,40,20,"#fff","#D5DEF0"))+T(x+w/2,301,s,14,700,"#fff" if on else NAVY,"middle"); x+=w+10
x=520
for s in ["Beginner","Intermediate","Advanced"]:
    b+=PILL(x,280,s.__len__()*9+36,32,s,"#fff",INK2,13,600).replace('fill="#fff"','fill="#fff" stroke="#E6ECF5"',1); x+=s.__len__()*9+46
cards=[("Math Foundations","SAT Math","Beginner",24,"6h","Solve linear equations and inequalities",BLUE),
 ("Advanced Math","SAT Math","Intermediate",32,"9h","Quadratics, functions and nonlinear systems",BLUE),
 ("Data, Geometry & Trig","SAT Math","Intermediate",28,"7h","Statistics, circles, triangles and unit circle",BLUE),
 ("Reading Fundamentals","Reading & Writing","Beginner",20,"5h","Main idea, evidence and inference in short texts",VIOLET),
 ("Grammar & Conventions","Reading & Writing","Intermediate",26,"6h","Punctuation, agreement and boundaries",VIOLET),
 ("Rhetoric & Vocabulary","Reading & Writing","Advanced",22,"5h","Transitions, synthesis and words in context",VIOLET)]
for i,(t,sec,lv,n,hrs,out,col) in enumerate(cards):
    x=80+(i%3)*432; y=350+(i//3)*380
    g="url(#blue)" if col==BLUE else "url(#violet)"
    b+=C(x,y,416,356,28,shadow=True)+R(x+16,y+16,384,128,20,g)
    b+=T(x+36,y+60,sec.upper(),11,700,"#DCE6FF",ls=1.5)+T(x+36,y+102,t,24,800,"#fff",ls=-.5)+PILL(x+36,y+114,96,22,lv,"#ffffff33","#fff",11)
    b+=T(x+28,y+186,out,16,600,NAVY)+T(x+28,y+212,"Includes video lessons, notes and practice sets.",13,400,SLATE)
    b+=L(x+28,y+240,x+388,y+240)+T(x+28,y+282,str(n),24,800)+T(x+28,y+302,"lessons",12,500,SLATE)+T(x+130,y+282,hrs,24,800)+T(x+130,y+302,"of video",12,500,SLATE)
    b+=PILL(x+222,y+266,72,26,"EN","#F2F5FA",INK2,11)+PILL(x+300,y+266,36,26,"RU","#F2F5FA",INK2,11)+PILL(x+342,y+266,36,26,"UZ","#F2F5FA",INK2,11)
    b+=BTN(x+28,y+308,360,36,"View course  →","dark",13) if False else ""
    b+=T(x+388,y+330,"View course →",14,700,BLUE,"end")+(PILL(x+28,y+316,64,24,"FREE","#E7F8F2",MINT,11) if i in(0,3) else PILL(x+28,y+316,76,24,"PREMIUM","#EEF3FF",BLUE,11))
OUT["02-courses"]=public(1440,1250,"Courses",b,"Courses")
# ---- 03 How it works ----
b=EY(80,150,"HOW IT WORKS",BLUE)+T(80,206,"From first diagnostic to test day",44,800,ls=-1.2)
b+=T(80,242,"Six simple steps. Every step tells you what to do next.",18,400,INK2)
steps=[("Diagnostic","Find your starting point in 20 min."),("Personalized plan","A weekly plan built around your gaps and test date."),("Lessons","Short videos with notes and worked examples."),
       ("Practice","Question sets that link to explanations."),("Mock tests","Full-length, timed, scored."),("Progress","See trends and the next best step.")]
for i,(t,d) in enumerate(steps):
    x=80+(i%3)*432; y=290+(i//3)*340
    b+=C(x,y,416,310,28,shadow=True)+f'<circle cx="{x+44}" cy="{y+44}" r="20" fill="{BLUE if i%2==0 else VIOLET}"/>'+T(x+44,y+51,str(i+1),18,800,"#fff","middle")
    b+=T(x+78,y+51,t,22,800,ls=-.4)+T(x+28,y+92,d,14,500,INK2)
    v=y+120
    if i==0:
        for k,(s,c) in enumerate([("Algebra",62),("Geometry",48),("Reading",70)]): b+=T(x+28,v+22+k*44,s,13,600,INK2)+BAR(x+120,v+14+k*44,250,c)
    if i==1:
        for k,s in enumerate(["Mon · Linear equations","Wed · Main idea set","Sat · Mini mock"]): b+=R(x+28,v+k*52,360,42,12,"#F2F5FA")+T(x+44,v+26+k*52,s,13,600)
    if i==2:
        b+=R(x+28,v,360,140,18,NAVY)+T(x+48,v+50,"4(2x − 3) = 3x + 13",20,800,"#fff")+T(x+48,v+84,"x = 5  ✓",22,800,MINT)+f'<circle cx="{x+350}" cy="{v+70}" r="24" fill="{BLUE}"/><path d="M{x+343} {v+58} L{x+362} {v+70} L{x+343} {v+82}Z" fill="#fff"/>'
    if i==3:
        b+=T(x+28,v+20,"If 5(x − 2) = 3x + 10, x = ?",15,700)
        for k,(s,ok) in enumerate([("A   5",0),("B   8",0),("C   10",1)]): b+=R(x+28,v+34+k*38,360,32,10,"#E7F8F2" if ok else "#F2F5FA",MINT if ok else None)+T(x+44,v+55+k*38,s,13,ok and 800 or 600)
    if i==4:
        b+=T(x+28,v+34,"Module 1 · Reading & Writing",14,700)+T(x+388,v+34,"31:42",20,800,BLUE,"end")+BAR(x+28,v+52,360,60)
        for k in range(14): b+=R(x+28+k*26,v+80,22,22,6,BLUE if k<8 else "#E6ECF5")
    if i==5:
        pts=[(0,100),(60,82),(120,90),(180,60),(240,48),(300,30),(360,20)]
        b+=f'<polyline points="{" ".join(f"{x+28+a},{v+b_}" for a,b_ in pts)}" fill="none" stroke="{BLUE}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'+f'<circle cx="{x+388}" cy="{v+20}" r="7" fill="{MINT}"/>'+T(x+28,v+140,"1180 → 1380",16,800,NAVY)
b+=R(80,980,1280,150,32,"url(#navy)")+T(128,1046,"Ready to see where you stand?",32,800,"#fff",ls=-.8)+T(128,1082,"The diagnostic is free and takes about 20 minutes.",16,400,"#9FB2D6")+BTN(1100,1030,212,56,"Take free diagnostic",size=15)
OUT["03-how-it-works"]=public(1440,1320,"How it works",b,"How it works")
# ---- 04 Pricing ----
b=EY(80,150,"PRICING",BLUE)+T(80,206,"Simple plans. Start free.",44,800,ls=-1.2)
b+=T(80,242,"Pricing shown is placeholder — final tiers & payment methods are validated after launch-market research.",16,400,INK2)
b+=R(1100,180,180,44,22,"#fff","#D5DEF0")+R(1104,184,84,36,18,NAVY)+T(1146,207,"Monthly",13,700,"#fff","middle")+T(1234,207,"Yearly",13,700,INK2,"middle")
tiers=[("Free","$0","Acquisition and product discovery",["Diagnostic sample","Limited lessons","Limited questions","1 language"],False),
 ("Premium","$XX","Full curriculum for steady progress",["Full curriculum + video","Practice bank + explanations","Progress analytics","Study planner","Offline lessons (selected)"],True),
 ("Premium Plus","$XX","Everything plus expanded testing",["Everything in Premium","Expanded mock-test library","Detailed score reports","Priority support"],False)]
for i,(n,p,d,fs,hl) in enumerate(tiers):
    x=80+i*432; y=270
    if hl:
        b+=R(x,y,416,620,32,"url(#navy)",extra='filter="url(#sh)"')+PILL(x+280,y+24,110,26,"MOST POPULAR",BLUE,"#fff",11)
        tc,sc,lc="#fff","#9FB2D6","#2C3E66"
    else:
        b+=C(x,y,416,620,32,shadow=True); tc,sc,lc=NAVY,SLATE,LINE
    b+=T(x+36,y+64,n,22,800,tc)+T(x+36,y+92,d,14,500,sc)+T(x+36,y+170,p,56,800,tc,ls=-2)+T(x+36+len(p)*34+8,y+170,"/ month",14,500,sc)
    b+=BTN(x+36,y+204,344,52,"Start free" if i==0 else "Choose "+n,"primary" if hl else "outline",15)+L(x+36,y+288,x+380,y+288,lc)
    for k,f in enumerate(fs): b+=CHK(x+48,y+326+k*44,MINT,10)+T(x+72,y+331+k*44,f,15,600,tc)
b+=T(80,950,"Billing, cancellation and refund terms are shown at checkout. Entitlements are enforced server-side.",14,500,SLATE)
OUT["04-pricing"]=public(1440,1160,"Pricing",b,"Pricing")
# ---- 05 FAQ ----
b=EY(80,150,"FAQ",BLUE)+T(80,206,"Answers before you ask",44,800,ls=-1.2)
b+=R(80,250,560,52,26,"#fff","#D5DEF0")+T(112,282,"Search questions…",15,500,SLATE)
cats=["Exam format","Language support","Study plans","Subscriptions & billing","Offline use","Account help"]
for i,c in enumerate(cats):
    y=340+i*54; on=i==0
    b+=(R(80,y,260,44,14,"#E8EFFF") if on else "")+T(100,y+28,c,14,700 if on else 600,BLUE if on else INK2)
qs=[("What is the Digital SAT format?","The Digital SAT has two sections — Reading & Writing and Math — each split into two adaptive modules. TopTierPrep mock tests mirror the real module timing (32 min RW / 35 min Math)."),
("Can I switch language mid-lesson?",""),("Is there a free plan?",""),("Which lessons work offline?",""),("How do I cancel my subscription?",""),("Can I install the app on my phone?","")]
y=330
for i,(q,a) in enumerate(qs):
    h=190 if i==0 else 72
    b+=C(400,y,960,h,20,shadow=(i==0))+T(432,y+44,q,17,700)+T(1328,y+46,"–" if i==0 else "+",24,600,BLUE if i==0 else SLATE,"end")
    if a:
        words=a.split(); line="";yy=y+84
        for w_ in words:
            if len(line+w_)>92: b+=T(432,yy,line,14,400,INK2); yy+=24; line=""
            line+=w_+" "
        b+=T(432,yy,line,14,400,INK2)
    y+=h+14
b+=R(80,880,260,140,20,"url(#navy)")+T(104,920,"Still stuck?",16,800,"#fff")+T(104,946,"Chat with support",13,500,"#9FB2D6")+BTN(104,966,112,36,"Contact us",size=13)
OUT["05-faq"]=public(1440,1160,"FAQ",b,"FAQ")
# ---- 06 Auth ----
b=R(0,0,720,900,0,"url(#navy)")+LOGO(80,64,True)+T(80,300,"Build confidence",52,800,"#fff",ls=-1.6)+T(80,362,"one skill at a time.",52,800,"#7FA3FF",ls=-1.6)
b+=T(80,410,"Lessons, practice and mock tests in your language.",18,400,"#9FB2D6")
b+=R(80,480,400,150,24,"#1A2A4D")+EY(108,516,"PRACTICE PERFORMANCE","#8FA3C9")+T(108,556,"Math",14,700,"#fff")+T(452,556,"82%",14,800,MINT,"end")+BAR(108,566,344,82,BLUE,8,"#2C3E66")+T(108,604,"Reading & Writing",14,700,"#fff")+T(452,604,"74%",14,800,MINT,"end")+BAR(108,614-4,344,74,VIOLET,8,"#2C3E66")
b+=T(80,840,"English  ·  Русский  ·  Oʻzbekcha",13,600,"#8FA3C9")
b+=T(900,150,"Welcome back",36,800,ls=-1)+T(900,184,"Sign in to continue your plan.",15,500,SLATE)
b+=R(900,214,360,44,22,"#EEF2F8")+R(904,218,176,36,18,"#fff",extra='filter="url(#sh2)"')+T(992,242,"Sign in",14,700,NAVY,"middle")+T(1170,242,"Create account",14,600,SLATE,"middle")
for i,(lab,ph) in enumerate([("Email","you@example.com"),("Password","••••••••••")]):
    y=296+i*92; b+=T(900,y,lab,13,700,INK2)+R(900,y+10,480,52,14,"#fff","#D5DEF0")+T(920,y+42,ph,15,500,SLATE)
b+=T(1380,448,"Forgot password?",13,700,BLUE,"end")+BTN(900,476,480,56,"Sign in",size=16)
b+=L(900,576,1130,576)+T(1140,581,"or",13,600,SLATE,"middle")+L(1150,576,1380,576)
b+=R(900,606,236,52,26,"#fff","#D5DEF0")+T(1018,638,"G   Google",15,700,NAVY,"middle")+R(1144,606,236,52,26,"#fff","#D5DEF0")+T(1262,638,"  Apple",15,700,NAVY,"middle")
b+=T(900,720,"By continuing you agree to the Terms and Privacy Policy.",12,500,SLATE)
OUT["06-auth"]=SVG(1440,900,"Authentication",b)
# ---- 07 Install ----
b=EY(80,150,"INSTALL APP",BLUE)+T(80,206,"Install TopTierPrep on any device",44,800,ls=-1.2)
b+=T(80,242,"One web app, installable on supported browsers. No app store needed.",18,400,INK2)
plat=[("Android","Chrome / Edge",["Open TopTierPrep in Chrome","Tap  Install app  below, or ⋮ → Install","Confirm — find it on your home screen"],"Install app"),
("iPhone & iPad","Safari",["Open TopTierPrep in Safari","Tap the Share button  ⬆","Choose  Add to Home Screen"],"Show me how"),
("Desktop","Chrome / Edge",["Open TopTierPrep in your browser","Click the install icon in the address bar","Confirm — launches in its own window"],"Install app")]
for i,(n,br,st,cta) in enumerate(plat):
    x=80+i*432; y=290
    b+=C(x,y,416,440,28,shadow=True)+R(x+28,y+28,56,56,18,"url(#blue)" if i!=1 else "url(#violet)")+T(x+56,y+66,n[0],24,800,"#fff","middle")+T(x+100,y+54,n,22,800)+T(x+100,y+78,br,13,500,SLATE)
    for k,s in enumerate(st): b+=f'<circle cx="{x+44}" cy="{y+142+k*66}" r="14" fill="#E8EFFF"/>'+T(x+44,y+147+k*66,str(k+1),13,800,BLUE,"middle")+T(x+72,y+147+k*66,s,14,600,INK2)
    b+=BTN(x+28,y+354,360,52,cta,"primary" if i!=1 else "dark",15)
b+=C(80,760,1280,230,28)+T(116,812,"What works offline",20,800)+T(116,838,"Be clear about the limits — not every feature works without a connection.",14,500,SLATE)
col=[("Works offline",MINT,["Downloaded text lessons","Saved questions & notes","Vocabulary flashcards"]),("Needs a connection",AMBER,["Video streaming","Sign-in & payments","Full-length mock tests"])]
for j,(h_,c_,items) in enumerate(col):
    x=116+j*600; b+=T(x,884,h_,13,800,c_,ls=.5)
    for k,s in enumerate(items): b+=CHK(x+8,914+k*26,c_,8)+T(x+28,919+k*26,s,14,600,INK2)
OUT["07-install-app"]=public(1440,1180,"Install app",b,"Install app")
if __name__=="__main__":
    import os
    for k,v in OUT.items(): open(f"/home/user/sat1600/design/{k}.svg","w").write(v)
    print(list(OUT))
