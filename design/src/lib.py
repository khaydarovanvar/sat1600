# Shared helpers for the TopTierPrep SVG screens
NAVY="#101C35";BLUE="#356BFA";WHITE="#F7F9FC";MINT="#28B889";SLATE="#71809A"
INK2="#4A5870";LINE="#E6ECF5";VIOLET="#6B4DF0";AMBER="#F5A524";RED="#E5484D"
def esc(s): return str(s).replace("&","&amp;").replace("<","&lt;").replace(">","&gt;")
def T(x,y,s,size=14,w=500,fill=NAVY,anchor="start",ls=0,extra=""):
    l=f' letter-spacing="{ls}"' if ls else ""
    return f'<text x="{x}" y="{y}" font-size="{size}" font-weight="{w}" fill="{fill}" text-anchor="{anchor}"{l} {extra}>{esc(s)}</text>'
def EY(x,y,s,fill=SLATE): return T(x,y,s,11,700,fill,ls=1.5)
def R(x,y,w,h,rx=0,fill="#fff",stroke=None,extra=""):
    st=f' stroke="{stroke}"' if stroke else ""
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}"{st} {extra}/>'
def C(x,y,w,h,rx=20,fill="#fff",shadow=False):
    return R(x,y,w,h,rx,fill,LINE,'filter="url(#sh2)"' if shadow else "")
def L(x1,y1,x2,y2,c=LINE,w=1,extra=""): return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{c}" stroke-width="{w}" {extra}/>'
def PILL(x,y,w,h,s,fill="#E8EFFF",col=BLUE,size=12,wt=700):
    return R(x,y,w,h,h/2,fill)+T(x+w/2,y+h/2+size*0.36,s,size,wt,col,"middle")
def BTN(x,y,w,h,s,kind="primary",size=14):
    if kind=="primary": return R(x,y,w,h,h/2,BLUE)+T(x+w/2,y+h/2+size*0.36,s,size,700,"#fff","middle")
    if kind=="dark": return R(x,y,w,h,h/2,NAVY)+T(x+w/2,y+h/2+size*0.36,s,size,700,"#fff","middle")
    if kind=="mint": return R(x,y,w,h,h/2,MINT)+T(x+w/2,y+h/2+size*0.36,s,size,700,"#fff","middle")
    return R(x,y,w,h,h/2,"#fff",'#D5DEF0')+T(x+w/2,y+h/2+size*0.36,s,size,700,NAVY,"middle")
def BAR(x,y,w,pct,col=BLUE,h=8,bg="#E6ECF5"):
    return R(x,y,w,h,h/2,bg)+R(x,y,max(h,w*pct/100),h,h/2,col)
def CHK(x,y,col=MINT,r=9):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{col}"/><path d="M{x-r*.45} {y} l{r*.38} {r*.4} {r*.65} -{r*.72}" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
def LOGO(x,y,dark=False):
    col="#fff" if dark else NAVY
    return (R(x,y,36,36,11,"url(#blue)")+f'<path d="M{x+9} {y+24} L{x+18} {y+11} L{x+27} {y+24} M{x+18} {y+11} V{y+28}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'
            +T(x+46,y+25,"TopTierPrep",20,800,col,ls=-.4))
DEFS='''<defs><style>text{font-family:Inter,Manrope,"Segoe UI",system-ui,-apple-system,Arial,sans-serif}</style>
<linearGradient id="navy" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#16264A"/><stop offset="1" stop-color="#0B1428"/></linearGradient>
<linearGradient id="blue" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5B8BFF"/><stop offset="1" stop-color="#356BFA"/></linearGradient>
<linearGradient id="violet" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9B7CFF"/><stop offset="1" stop-color="#6B4DF0"/></linearGradient>
<linearGradient id="arc" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#356BFA"/><stop offset="1" stop-color="#28B889"/></linearGradient>
<filter id="sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="18" stdDeviation="20" flood-color="#101C35" flood-opacity=".14"/></filter>
<filter id="sh2" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="#101C35" flood-opacity=".08"/></filter>
<pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1.5" fill="#101C35" opacity=".06"/></pattern></defs>'''
def SVG(w,h,title,body,bg=WHITE):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img" aria-label="{esc(title)}"><title>{esc(title)}</title>'
            f'{DEFS}<rect width="{w}" height="{h}" fill="{bg}"/>{body}</svg>')
# ---------- shells ----------
def public(w,h,active,body,title):
    nav=[("Courses",560),("How it works",650),("Pricing",770),("FAQ",846)]
    n=LOGO(80,26)
    for s,x in nav:
        n+=T(x,52,s,15,700 if s==active else 600,BLUE if s==active else INK2)
    n+=R(936,30,72,34,17,"#fff","#DDE4F0")+T(972,52,"EN ▾",14,700,NAVY,"middle")
    n+=T(1056,52,"Sign in",15,700)+BTN(1142,24,138,44,"Start learning",size=15)
    foot=(L(80,h-110,1360,h-110)+LOGO(80,h-82)+T(80,h-24,"© TopTierPrep",13,500,SLATE)
          +T(1360,h-52,"Privacy   ·   Terms   ·   Support   ·   Install app",13,600,SLATE,"end")
          +T(1360,h-24,"English  ·  Русский  ·  Oʻzbekcha",13,500,SLATE,"end"))
    return SVG(w,h,title,n+body+foot)
APPNAV=["Overview","My courses","Practice","Mock tests","Video lessons","Study planner","Analytics","Bookmarks","Settings","Billing"]
def app(active,title,sub,body,h=900,w=1360,heading_right=""):
    s=R(0,0,240,h,0,"url(#navy)")+LOGO(28,28,True)
    y=100
    for it in APPNAV:
        on=it==active
        if on: s+=R(16,y-26,208,40,12,"#22345C")+R(16,y-18,4,24,2,BLUE)
        s+=T(44,y,it,14,700 if on else 600,"#fff" if on else "#8FA3C9"); y+=44
    s+=R(16,h-92,208,64,16,"#1A2A4D")+f'<circle cx="46" cy="{h-60}" r="16" fill="url(#violet)"/>'+T(46,h-55,"A",14,800,"#fff","middle")
    s+=T(72,h-64,"Alex Karimov",13,700,"#fff")+T(72,h-46,"Premium",12,500,"#8FA3C9")
    s+=T(280,56,title,28,800,NAVY,ls=-.7)+T(280,82,sub,14,500,SLATE)
    s+=R(1140,32,76,36,18,"#fff","#DDE4F0")+T(1178,55,"EN ▾",14,700,NAVY,"middle")
    s+=f'<circle cx="1244" cy="50" r="18" fill="#fff" stroke="#DDE4F0"/><path d="M1238 46 a6 6 0 0 1 12 0 v6 l3 4 h-18 l3 -4 z" fill="none" stroke="{INK2}" stroke-width="1.6"/><circle cx="1252" cy="40" r="4" fill="{RED}"/>'
    s+=f'<circle cx="1296" cy="50" r="18" fill="url(#violet)"/>'+T(1296,55,"A",14,800,"#fff","middle")+heading_right
    return SVG(w,h,title,s+body)
def admin(active,title,sub,body,h=900,w=1440):
    items=["Curriculum","Question bank","Video library","Localization","Users","Subscriptions","Analytics","Audit log"]
    s=R(0,0,240,h,0,"#0B1428")+LOGO(28,28,True)+PILL(28,76,64,22,"ADMIN","#22345C","#8FA3C9",11)
    y=140
    for it in items:
        on=it==active
        if on: s+=R(16,y-26,208,40,12,"#1E3058")+R(16,y-18,4,24,2,MINT)
        s+=T(44,y,it,14,700 if on else 600,"#fff" if on else "#7D8FB3"); y+=44
    s+=T(280,56,title,28,800,NAVY,ls=-.7)+T(280,82,sub,14,500,SLATE)
    s+=R(1060,32,160,36,18,"#fff","#DDE4F0")+T(1140,55,"Search…   ⌘K",13,600,SLATE,"middle")
    s+=f'<circle cx="1296" cy="50" r="18" fill="{NAVY}"/>'+T(1296,55,"SA",12,800,"#fff","middle")
    return SVG(w,h,"Admin — "+title,s+body)
