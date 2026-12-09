/* Small UI helpers shared by the app screens */
(function(){
const SAT=window.SAT;
const cl=x=>Math.max(0,Math.min(1,x||0));
window.UI={
 bar:(p,c)=>'<div class="bar'+(c?' '+c:'')+'" role="presentation"><i style="width:'+Math.round(cl(p)*100)+'%"></i></div>',
 toast(m){let t=document.querySelector(".toast");if(!t){t=document.createElement("div");t.className="toast";t.setAttribute("role","status");document.body.appendChild(t)}t.textContent=m;t.hidden=false;clearTimeout(t._h);t._h=setTimeout(()=>t.hidden=true,2600)},
 empty:(ic,title,text,href,btn)=>'<div class="empty">'+SAT.icon(ic)+'<b>'+title+'</b><p>'+text+'</p>'+(href?'<a class="btn btn-p" href="'+href+'">'+btn+'</a>':'')+'</div>',
 ring:(v,txt,cls)=>'<div class="ring'+(cls?' '+cls:'')+'" style="--v:'+Math.round(cl(v)*100)+'"><b>'+txt+'</b></div>',
 diff:f=>'<span class="badge '+({e:"g",m:"w",h:"r"}[f]||"")+'">'+SAT.t("diff_"+f)+'</span>',
 subj:s=>'<span class="badge '+(s==="math"?"g":"p")+'">'+SAT.t(s==="math"?"math":"rw_short")+'</span>',
 conf:n=>'<span class="badge">'+SAT.t("conf_"+window.SATD.conf(n))+'</span>',
 qn:n=>n===1?SAT.t("q_1"):SAT.t("q_n",{n}),
 bars(vals,labels,o){o=o||{};const W=o.w||420,H=o.h||170,pl=30,pb=22,max=Math.max(o.min||10,...vals),step=Math.ceil(max/4/5)*5||5,top=step*4,bw=Math.min(26,(W-pl)/vals.length*.55);
  let s='<svg class="chart" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+(o.label||"")+'">';
  for(let i=0;i<=4;i++){const y=8+(H-pb-8)*(1-i/4);s+='<line class="gl" x1="'+pl+'" x2="'+W+'" y1="'+y+'" y2="'+y+'"/><text x="'+(pl-6)+'" y="'+(y+4)+'" text-anchor="end">'+step*i+'</text>'}
  vals.forEach((v,i)=>{const cx=pl+(W-pl)/vals.length*(i+.5),h=(H-pb-8)*v/top;s+='<rect x="'+(cx-bw/2)+'" y="'+(H-pb-h)+'" width="'+bw+'" height="'+Math.max(h,v?2:0)+'" rx="4" fill="'+(o.color||"#078443")+'"><title>'+labels[i]+': '+v+'</title></rect><text x="'+cx+'" y="'+(H-6)+'" text-anchor="middle">'+labels[i]+'</text>'});
  return s+'</svg>'},
 line(pts,o){o=o||{};const W=o.w||560,H=o.h||200,pl=40,pb=24,lo=o.lo,hi=o.hi;if(!pts.length)return"";
  const x=i=>pts.length===1?(pl+W)/2:pl+24+(W-pl-52)*i/(pts.length-1),y=v=>10+(H-pb-10)*(1-(v-lo)/(hi-lo));
  let s='<svg class="chart" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+(o.label||"")+'">';
  for(let i=0;i<=4;i++){const v=lo+(hi-lo)*i/4;s+='<line class="gl" x1="'+pl+'" x2="'+W+'" y1="'+y(v)+'" y2="'+y(v)+'"/><text x="'+(pl-6)+'" y="'+(y(v)+4)+'" text-anchor="end">'+Math.round(v)+'</text>'}
  s+='<polyline fill="none" stroke="#078443" stroke-width="2.5" points="'+pts.map((p,i)=>x(i)+","+y(p.v)).join(" ")+'"/>';
  pts.forEach((p,i)=>{s+='<circle cx="'+x(i)+'" cy="'+y(p.v)+'" r="5" fill="#fff" stroke="#078443" stroke-width="2.5"><title>'+p.l+': '+p.v+'</title></circle><text x="'+x(i)+'" y="'+(y(p.v)-10)+'" text-anchor="middle" style="fill:#14231C;font-weight:800">'+p.v+'</text><text x="'+x(i)+'" y="'+(H-6)+'" text-anchor="middle">'+p.l+'</text>'});
  return s+'</svg>'},
 donut(parts,center,sub){const tot=parts.reduce((a,p)=>a+p.v,0)||1;let acc=0;const R=52,C=2*Math.PI*R;
  let s='<svg class="chart" viewBox="0 0 140 140" style="max-width:170px" role="img" aria-label="'+center+' '+(sub||"")+'"><circle cx="70" cy="70" r="'+R+'" fill="none" stroke="#DDE8E2" stroke-width="18"/>';
  parts.forEach(p=>{const l=C*p.v/tot;s+='<circle cx="70" cy="70" r="'+R+'" fill="none" stroke="'+p.c+'" stroke-width="18" stroke-dasharray="'+l+' '+(C-l)+'" stroke-dashoffset="'+(-acc)+'" transform="rotate(-90 70 70)"><title>'+p.l+': '+p.v+'</title></circle>';acc+=l});
  return s+'<text x="70" y="72" text-anchor="middle" style="font:800 24px Manrope,Inter,sans-serif;fill:#14231C">'+center+'</text>'+(sub?'<text x="70" y="90" text-anchor="middle">'+sub+'</text>':'')+'</svg>'},
 letter:i=>"ABCD"[i]||"–",
 params:()=>new URLSearchParams(location.search)
};
})();
