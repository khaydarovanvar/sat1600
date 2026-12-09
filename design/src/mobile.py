from lib import *
OUT={}
W=390
def status(dark=False):
    c="#fff" if dark else NAVY
    return T(28,30,"9:41",14,800,c)+R(318,20,22,11,3,c,extra='opacity=".9"')+R(346,20,18,11,3,c,extra='opacity=".6"')
def MS(h,title,body,bg=WHITE): return SVG(W,h,title,body,bg)
def mhead(title,back=False,right="",y0=44):
    s=R(0,y0,W,56,0,"#fff")+L(0,y0+56,W,y0+56)
    s+=(T(20,y0+36,"←",22,700,NAVY)+T(52,y0+34,title,18,800,NAVY,ls=-.3)) if back else T(20,y0+36,title,22,800,NAVY,ls=-.6)
    return s+right
def mtab(h,act):
    s=R(0,h-84,W,84,0,"#fff",LINE)
    for i,n in enumerate(["Home","Learn","Practice","Tests","Me"]):
        x=39+i*78; on=i==act
        s+=R(x-18,h-74,36,28,14,"#E8EFFF") if on else ""
        s+=f'<circle cx="{x}" cy="{h-60}" r="8" fill="{BLUE if on else "#C5D0E4"}"/>'+T(x,h-30,n,11,700,BLUE if on else SLATE,"middle")
    return s
def mapp(h,act,title,body,back=False,right=""):
    return MS(h,title,status()+mhead(title,back,right)+body+mtab(h,act))
def mpub(h,body,title):
    s=status()+LOGO(20,52)+R(246,56,56,32,16,"#fff","#DDE4F0")+T(274,77,"EN ▾",13,700,NAVY,"middle")
    s+=R(314,56,56,32,16,NAVY)+L(330,67,354,67,"#fff",2)+L(330,72,354,72,"#fff",2)+L(330,77,354,77,"#fff",2)
    return MS(h,title,s+body)
def madm(h,title,sub,body):
    s=status()+R(0,44,W,64,0,NAVY)+R(18,60,32,32,10,"#1E3058")+L(26,70,42,70,"#fff",2)+L(26,76,42,76,"#fff",2)+L(26,82,42,82,"#fff",2)+T(62,82,title,17,800,"#fff")+PILL(300,62,70,28,"ADMIN","#1E3058","#8FA3C9",11)
    return MS(h,"Admin — "+title,s+T(20,136,sub,12,500,SLATE)+body)
def wrap(s,n):
    out=[];line=""
    for w in s.split():
        if len(line)+len(w)+1>n and line: out.append(line); line=""
        line=(line+" "+w).strip()
    return out+[line] if line else out
def chip(x,y,s):
    m={"Published":("#E7F8F2",MINT),"Draft":("#F2F5FA",SLATE),"In review":("#FFF4DE","#B7791F"),"Approved":("#E7F8F2",MINT),"Needs translation":("#FDECEC",RED),"Processing":("#EEF3FF",BLUE),"Ready":("#E7F8F2",MINT),"Active":("#E7F8F2",MINT),"Trial":("#EEF3FF",BLUE),"Past due":("#FDECEC",RED),"Cancelled":("#F2F5FA",SLATE),"Failed":("#FDECEC",RED)}
    f,c=m[s]; return PILL(x,y,len(s)*7+24,22,s,f,c,10)
def seg(x,y,items,active,w=350):
    n=len(items); cw=(w-8)/n; s=R(x,y,w,40,20,"#EEF2F8")
    for i,t in enumerate(items):
        if i==active: s+=R(x+4+i*cw,y+4,cw,32,16,"#fff",extra='filter="url(#sh2)"')
        s+=T(x+4+i*cw+cw/2,y+25,t,12,700,NAVY if i==active else SLATE,"middle")
    return s
def chips(y,items,act=0,x=20):
    s=""
    for i,t in enumerate(items):
        w=len(t)*8+28; s+=(R(x,y,w,34,17,NAVY) if i==act else R(x,y,w,34,17,"#fff","#D5DEF0"))+T(x+w/2,y+22,t,12,700,"#fff" if i==act else INK2,"middle"); x+=w+8
    return s
# ===== 01 Home =====
b=EY(20,150,"YOUR NEXT SCORE",BLUE)+T(20,206,"Prepare smarter.",40,800,ls=-1.5)+T(20,252,"Reach higher.",40,800,BLUE,ls=-1.5)
b+=T(20,292,"A focused SAT study system with expert-style",15,400,INK2)+T(20,314,"lessons, realistic practice and clear progress",15,400,INK2)+T(20,336,"tracking — in English, Русский and Oʻzbekcha.",15,400,INK2)
b+=BTN(20,364,350,54,"Start learning  →","primary",16)+BTN(20,428,350,54,"Watch preview","outline",16)
b+=R(20,516,350,330,28,"url(#navy)")+EY(44,552,"YOUR SAT JOURNEY","#8FA3C9")
b+='<path d="M 95 664 A 100 100 0 0 1 295 664" fill="none" stroke="#243557" stroke-width="16" stroke-linecap="round"/><path d="M 95 664 A 100 100 0 0 1 295 664" pathLength="100" fill="none" stroke="url(#arc)" stroke-width="16" stroke-linecap="round" stroke-dasharray="71 100"/>'
b+=T(195,660,"1380",46,800,"#fff","middle",-2)+T(195,686,"Predicted · Target 1450",11,500,"#8FA3C9","middle")
b+=R(44,716,302,100,18,"#1A2A4D")+T(60,744,"Math",13,700,"#fff")+T(330,744,"82%",13,800,MINT,"end")+BAR(60,752,270,82,BLUE,8,"#2C3E66")+T(60,788,"Reading & Writing",13,700,"#fff")+T(330,788,"74%",13,800,MINT,"end")+BAR(60,796,270,74,VIOLET,8,"#2C3E66")
b+=T(20,908,"Two sections. One plan.",26,800,ls=-.7)
for i,(t,sub,g,n) in enumerate([("SAT Math","Algebra · Advanced Math · Data · Geometry","url(#blue)","1,100 questions · 64 lessons"),("Reading & Writing","Craft · Information · Conventions","url(#violet)","1,200 questions · 52 lessons")]):
    y=932+i*150; b+=C(20,y,350,136,24,shadow=True)+R(36,y+16,52,52,16,g)+T(62,y+50,"∑" if i==0 else "Aa",24,800,"#fff","middle")+T(104,y+38,t,18,800)+T(104,y+60,sub[:34],11,500,SLATE)+T(36,y+104,n,13,700,INK2)+T(354,y+104,"Explore →",13,800,BLUE,"end")
b+=R(20,1250,350,200,28,"url(#navy)")+T(44,1300,"Start with a free",24,800,"#fff",ls=-.6)+T(44,1330,"diagnostic.",24,800,"#fff",ls=-.6)+T(44,1360,"A personalised plan in 20 minutes.",13,400,"#9FB2D6")+BTN(44,1384,302,46,"Start learning","primary",14)
b+=T(20,1490,"© TopTierPrep · Privacy · Terms · Support",11,500,SLATE)
OUT["01-home"]=mpub(1520,b,"Home")
# ===== 02 Courses =====
b=EY(20,150,"COURSES",BLUE)+T(20,190,"Pick your path",30,800,ls=-.8)+T(20,214,"Tracks for SAT Math and Reading & Writing.",13,500,INK2)+chips(236,["All","SAT Math","Reading & Writing"])+chips(282,["Beginner","Intermediate","Advanced"],-1)
cs=[("Math Foundations","SAT MATH","Beginner",24,"6h","FREE","url(#blue)"),("Advanced Math","SAT MATH","Intermediate",32,"9h","PREMIUM","url(#blue)"),("Reading Fundamentals","READING & WRITING","Beginner",20,"5h","FREE","url(#violet)"),("Grammar & Conventions","READING & WRITING","Intermediate",26,"6h","PREMIUM","url(#violet)")]
for i,(t,sec,lv,n,h_,pr,g) in enumerate(cs):
    y=340+i*270; b+=C(20,y,350,254,24,shadow=True)+R(32,y+12,326,104,18,g)+T(52,y+46,sec,10,700,"#DCE6FF",ls=1.4)+T(52,y+78,t,21,800,"#fff",ls=-.4)+PILL(52,y+88,88,20,lv,"#ffffff33","#fff",10)
    b+=T(36,y+148,f"{n} lessons · {h_} of video",13,700,INK2)+PILL(36,y+162,40,22,"EN","#F2F5FA",INK2,10)+PILL(82,y+162,40,22,"RU","#F2F5FA",INK2,10)+PILL(128,y+162,40,22,"UZ","#F2F5FA",INK2,10)
    b+=L(36,y+196,354,y+196)+(PILL(36,y+210,60,24,pr,"#E7F8F2",MINT,10) if pr=="FREE" else PILL(36,y+210,76,24,pr,"#EEF3FF",BLUE,10))+T(354,y+227,"View course →",13,800,BLUE,"end")
OUT["02-courses"]=mpub(1440,b,"Courses")
# ===== 03 How it works =====
b=EY(20,150,"HOW IT WORKS",BLUE)+T(20,190,"From diagnostic to test day",28,800,ls=-.8)+T(20,214,"Six steps. Always a clear next action.",13,500,INK2)
st=[("Diagnostic","Find your starting point in 20 minutes."),("Personalized plan","A weekly plan built around your gaps and test date."),("Lessons","Short videos with notes and worked examples."),("Practice","Question sets that link to explanations."),("Mock tests","Full-length, timed and scored."),("Progress","See trends and your next best step.")]
for i,(t,d) in enumerate(st):
    y=250+i*134; c=BLUE if i%2==0 else VIOLET
    if i<5: b+=L(44,y+44,44,y+134,"#D5DEF0",3)
    b+=f'<circle cx="44" cy="{y+22}" r="22" fill="{c}"/>'+T(44,y+29,str(i+1),18,800,"#fff","middle")+C(84,y,286,118,20)+T(104,y+36,t,17,800)+"".join(T(104,y+60+j*18,ln,12,500,INK2) for j,ln in enumerate(wrap(d,34)))+R(104,y+90,246,14,7,"#EEF2F8")+R(104,y+90,60+i*30,14,7,c)
b+=R(20,1080,350,140,28,"url(#navy)")+T(44,1126,"Ready to see where you stand?",17,800,"#fff")+BTN(44,1150,302,46,"Take free diagnostic","primary",14)
OUT["03-how-it-works"]=mpub(1260,b,"How it works")
# ===== 04 Pricing =====
b=EY(20,150,"PRICING",BLUE)+T(20,190,"Simple plans.",30,800,ls=-.8)+T(20,224,"Start free.",30,800,BLUE,ls=-.8)+seg(20,246,["Monthly","Yearly"],0)
tiers=[("Free","$0","Discovery",["Diagnostic sample","Limited lessons","1 language"],0),("Premium","$XX","Full curriculum",["Full curriculum + video","Practice bank + explanations","Analytics & study planner","Offline lessons"],1),("Premium Plus","$XX","Expanded testing",["Everything in Premium","Expanded mock tests","Detailed score reports"],0)]
y=316
for n,p,d,fs,hl in tiers:
    h=150+len(fs)*34+80; tc,sc=("#fff","#9FB2D6") if hl else (NAVY,SLATE)
    b+=(R(20,y,350,h,28,"url(#navy)",extra='filter="url(#sh)"') if hl else C(20,y,350,h,28,shadow=True))
    if hl: b+=PILL(262,y+18,92,22,"POPULAR",BLUE,"#fff",10)
    b+=T(40,y+44,n,18,800,tc)+T(40,y+66,d,12,500,sc)+T(40,y+118,p,40,800,tc,ls=-1.5)+T(40+len(p)*30+10,y+118,"/ month",12,500,sc)
    for k,f in enumerate(fs): b+=CHK(52,y+152+k*34,MINT,8)+T(70,y+157+k*34,f,13,600,tc)
    b+=BTN(40,y+h-68,310,48,"Choose "+n if n!="Free" else "Start free","primary" if hl else "outline",14); y+=h+16
b+=T(20,y+16,"Placeholder pricing — final tiers validated after market research.",11,500,SLATE)
OUT["04-pricing"]=mpub(y+60,b,"Pricing")
# ===== 05 FAQ =====
b=EY(20,150,"FAQ",BLUE)+T(20,190,"Answers before you ask",28,800,ls=-.8)+R(20,212,350,48,24,"#fff","#D5DEF0")+T(44,242,"Search questions…",14,500,SLATE)+chips(276,["Exam format","Language","Billing"])
qs=[("What is the Digital SAT format?","Two sections, each with two adaptive modules. Mock tests mirror real module timing."),("Can I switch language mid-lesson?",""),("Is there a free plan?",""),("Which lessons work offline?",""),("How do I cancel?",""),("Can I install it on my phone?","")]
y=332
for i,(q,a) in enumerate(qs):
    h=150 if i==0 else 64; b+=C(20,y,350,h,20,shadow=i==0)+T(38,y+38,q[:32],14,700)+T(352,y+40,"–" if i==0 else "+",22,600,BLUE if i==0 else SLATE,"end")
    if a: b+="".join(T(38,y+74+j*20,ln,12,400,INK2) for j,ln in enumerate(wrap(a,46)))
    y+=h+10
b+=R(20,y+10,350,100,24,"url(#navy)")+T(40,y+46,"Still stuck?",16,800,"#fff")+BTN(40,y+60,120,36,"Contact us","primary",12)
OUT["05-faq"]=mpub(y+150,b,"FAQ")
# ===== 06 Auth =====
b=R(0,0,W,300,0,"url(#navy)")+status(True)+LOGO(24,60,True)+T(24,178,"Build confidence",34,800,"#fff",ls=-1)+T(24,218,"one skill at a time.",34,800,"#7FA3FF",ls=-1)+T(24,250,"Lessons and practice in your language.",14,400,"#9FB2D6")
b+=R(20,276,350,500,28,"#fff",LINE,'filter="url(#sh)"')+seg(36,296,["Sign in","Create account"],0,318)
for i,(l_,ph) in enumerate([("Email","you@example.com"),("Password","••••••••••")]):
    y=372+i*84; b+=T(40,y,l_,12,700,INK2)+R(36,y+10,318,48,14,"#fff","#D5DEF0")+T(54,y+40,ph,14,500,SLATE)
b+=T(354,534,"Forgot password?",12,700,BLUE,"end")+BTN(36,550,318,52,"Sign in","primary",15)+L(36,628,160,628)+T(195,632,"or",12,600,SLATE,"middle")+L(230,628,354,628)
b+=R(36,648,318,48,24,"#fff","#D5DEF0")+T(195,678,"G   Continue with Google",14,700,NAVY,"middle")+R(36,706,318,48,24,"#fff","#D5DEF0")+T(195,736,"  Continue with Apple",14,700,NAVY,"middle")
b+=T(195,810,"English  ·  Русский  ·  Oʻzbekcha",12,600,SLATE,"middle")
OUT["06-auth"]=MS(844,"Authentication",b)
# ===== 07 Install =====
b=EY(20,150,"INSTALL APP",BLUE)+T(20,190,"Install TopTierPrep",28,800,ls=-.8)+T(20,214,"One web app. No app store needed.",13,500,INK2)+seg(20,236,["Android","iPhone","Desktop"],1)
b+=C(20,296,350,330,28,shadow=True)+R(40,316,52,52,16,"url(#violet)")+T(66,352,"S",22,800,"#fff","middle")+T(108,340,"iPhone & iPad",18,800)+T(108,362,"Safari",12,500,SLATE)
for k,s in enumerate(["Open TopTierPrep in Safari","Tap the Share button  ⬆","Choose  Add to Home Screen"]): b+=f'<circle cx="58" cy="{412+k*56}" r="14" fill="#E8EFFF"/>'+T(58,417+k*56,str(k+1),12,800,BLUE,"middle")+T(84,417+k*56,s,14,600,INK2)
b+=BTN(40,568,310,44,"Show me how","dark",14)
b+=C(20,646,350,300,28)+T(40,686,"What works offline",17,800)
for j,(h_,c_,its) in enumerate([("WORKS OFFLINE",MINT,["Downloaded text lessons","Saved questions & notes","Vocabulary flashcards"]),("NEEDS A CONNECTION",AMBER,["Video streaming","Sign-in & payments","Full-length mock tests"])]):
    y0=716+j*116; b+=T(40,y0,h_,11,800,c_,ls=1)
    for k,s in enumerate(its): b+=CHK(48,y0+26+k*26,c_,8)+T(66,y0+31+k*26,s,13,600,INK2)
OUT["07-install-app"]=mpub(980,b,"Install app")
for k,v in OUT.items(): open(f"/home/user/sat1600/design/mobile/{k}.svg","w").write(v)
print(len(OUT))
