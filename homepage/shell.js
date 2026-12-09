/* SAT1600 app shell: extra icons, preferences, sidebar drawer, global search, account menu and sample-data notice. */
(function(){
const SAT=window.SAT,P=SAT.P;
Object.assign(P,{
 home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
 grid:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>',
 fx:'<text x="2" y="18" font-family="Georgia,serif" font-style="italic" font-size="16" fill="currentColor" stroke="none">fx</text>',
 aa:'<text x="1" y="18" font-family="Arial,sans-serif" font-weight="700" font-size="15" fill="currentColor" stroke="none">Aa</text>',
 tri:'<path d="M12 3L2 20h20z"/>',
 doc:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',
 pen:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
 video:'<rect x="2" y="5" width="15" height="14" rx="2"/><path d="M17 10l5-3v10l-5-3z"/>',
 trash:'<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>',
 flame:'<path d="M12 22c4 0 7-3 7-7 0-5-5-7-5-12-3 2-5 5-5 8-1-1-2-2-2-4-2 2-2 5-2 8 0 4 3 7 7 7z"/>',
 award:'<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/>',
 star:'<path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
 gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
 logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
 edit:'<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4z"/>',
 download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 refresh:'<path d="M23 4v6h-6M1 20v-6h6"/><path d="M3.5 9a9 9 0 0 1 14.9-3.4L23 10M1 14l4.6 4.4A9 9 0 0 0 20.5 15"/>',
 bulb:'<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V16h8v-1.3A7 7 0 0 0 12 2z"/>',
 list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
 volume:'<path d="M11 5L6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>',
 mute:'<path d="M11 5L6 9H2v6h4l5 4z"/><path d="M23 9l-6 6M17 9l6 6"/>',
 shuffle:'<path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',
 expand:'<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',
 cc:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M10 10.5a2 2 0 1 0 0 3M17 10.5a2 2 0 1 0 0 3"/>',
 line:'<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
 cards:'<rect x="6" y="3" width="14" height="16" rx="2"/><path d="M4 7v12a2 2 0 0 0 2 2h10"/>',
 bot:'<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 4v4M9 13h.01M15 13h.01M9 17h6"/>',
 more:'<circle cx="12" cy="5" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="19" r="1.4" fill="currentColor"/>',
 flag:'<path d="M4 22V4M4 4h13l-2 4 2 4H4"/>',
 key:'<circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.7 12.3L21 2M17 6l3 3M14 9l2 2"/>',
 alert:'<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
 xC:'<circle cx="12" cy="12" r="10"/><path d="M15 9l-6 6M9 9l6 6"/>',
 side:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18"/>',
 access:'<circle cx="12" cy="4" r="2"/><path d="M4 8l8 1 8-1M12 9v6M8 22l4-7 4 7"/>',
 link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
 monitor:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
 repeat:'<path d="M17 1l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',
 sliders:'<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>'
});

/* Preferences applied on every app page */
const prefs=SAT.store("sat1600_prefs")||{};
const R=document.documentElement;
R.classList.toggle("pref-lg",!!prefs.largeText);
R.classList.toggle("pref-calm",!!prefs.reduceMotion);
R.classList.toggle("side-min",!!prefs.sideMin);

document.addEventListener("DOMContentLoaded",()=>{
 const D=window.SATD;
 /* Mobile drawer and collapse */
 const side=document.querySelector(".side"),mb=document.querySelector("[data-side-btn]"),scrim=document.querySelector(".scrim");
 const close=()=>{document.body.classList.remove("side-open");mb&&mb.setAttribute("aria-expanded","false")};
 mb&&mb.addEventListener("click",()=>{const o=document.body.classList.toggle("side-open");mb.setAttribute("aria-expanded",o);if(o)side.querySelector("a")?.focus()});
 scrim&&scrim.addEventListener("click",close);
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&document.body.classList.contains("side-open")){close();mb.focus()}});
 const cb=document.querySelector("[data-side-min]");
 cb&&cb.addEventListener("click",()=>{const p=SAT.store("sat1600_prefs")||{};p.sideMin=!p.sideMin;SAT.store("sat1600_prefs",p);R.classList.toggle("side-min",p.sideMin);cb.setAttribute("aria-pressed",p.sideMin)});
 /* Account menu */
 const u=D.user(),nm=document.querySelector("[data-uname]");
 const paintUser=()=>{const u=D.user();document.querySelectorAll("[data-uname]").forEach(e=>e.textContent=u.name||SAT.t("student"));document.querySelectorAll("[data-uinit]").forEach(e=>e.textContent=((u.name||"S").trim()[0]||"S").toUpperCase())};
 paintUser();document.addEventListener("userchange",paintUser);
 /* Sample data notice */
 const sp=document.querySelector("[data-sample]");
 const paintSample=()=>{if(sp)sp.hidden=!D.get("sample",false)};paintSample();
 document.querySelectorAll("[data-sample-clear]").forEach(b=>b.addEventListener("click",()=>{D.clearProgress();location.reload()}));
 /* Global search */
 const gi=document.getElementById("gsearch"),gr=document.getElementById("gsres");
 if(gi&&gr){
  let idx=[];
  const build=()=>{idx=[];Object.values(D.SKILL).forEach(s=>idx.push({t:s.name,s:SAT.t(s.sub==="math"?"math":"rw_short")+" · "+SAT.t("d_"+s.dom),h:"topic.html?skill="+s.id,ic:"layers"}));
   D.LESSONS.forEach(l=>idx.push({t:D.L3(l.title),s:SAT.t("lesson")+" · "+D.SKILL[l.skill].name,h:l.soon?"topic.html?skill="+l.skill:"lesson.html?id="+l.id,ic:"video"}));
   D.VOC.forEach(v=>idx.push({t:v.w,s:SAT.t("vocab")+" · "+v.def,h:"vocabulary.html?q="+encodeURIComponent(v.w),ic:"aa"}))};
  build();document.addEventListener("langchange",build);
  const show=()=>{const q=gi.value.trim().toLowerCase();if(q.length<2){gr.hidden=true;return}
   const m=idx.filter(x=>x.t.toLowerCase().includes(q)||x.s.toLowerCase().includes(q)).slice(0,8);
   gr.innerHTML=m.length?m.map(x=>'<a role="option" href="'+x.h+'">'+SAT.icon(x.ic)+'<span><b>'+D.esc(x.t)+'</b><small>'+D.esc(x.s)+'</small></span></a>').join(""):'<p class="empty-s">'+SAT.t("no_results")+'</p>';gr.hidden=false};
  gi.addEventListener("input",show);gi.addEventListener("focus",show);
  gi.addEventListener("keydown",e=>{const a=[...gr.querySelectorAll("a")];if(e.key==="ArrowDown"&&a.length){e.preventDefault();a[0].focus()}if(e.key==="Escape"){gr.hidden=true}});
  gr.addEventListener("keydown",e=>{const a=[...gr.querySelectorAll("a")],i=a.indexOf(document.activeElement);if(e.key==="ArrowDown"){e.preventDefault();a[Math.min(i+1,a.length-1)].focus()}if(e.key==="ArrowUp"){e.preventDefault();i<=0?gi.focus():a[i-1].focus()}if(e.key==="Escape"){gr.hidden=true;gi.focus()}});
  document.addEventListener("click",e=>{if(!e.target.closest(".gsearch"))gr.hidden=true});
 }
 const so=document.querySelector("[data-signout]");so&&so.addEventListener("click",()=>{location.href="index.html"});
});
})();
/* ?sample=1 loads the clearly labelled sample data once, then removes the parameter. */
(function(){try{const u=new URL(location.href);if(u.searchParams.get("sample")==="1"){if(!SATD.get("sample",false))SATD.loadSample();u.searchParams.delete("sample");history.replaceState(null,"",u.pathname.split("/").pop()+(u.search||"")+u.hash)}}catch(e){}})();
