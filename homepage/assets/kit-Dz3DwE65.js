import{ay as i,j as e,L as o,g as t,aH as h,ai as x,af as m,o as p}from"./index-BbqpF6wW.js";/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g=i("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u=i("Grid3x3",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M3 15h18",key:"5xshup"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"M15 3v18",key:"14nvp0"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b=i("PenLine",[["path",{d:"M12 20h9",key:"t2du7b"}],["path",{d:"M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z",key:"1ykcvy"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f=i("Sigma",[["path",{d:"M18 7V5a1 1 0 0 0-1-1H6.5a.5.5 0 0 0-.4.8l4.5 6a2 2 0 0 1 0 2.4l-4.5 6a.5.5 0 0 0 .4.8H17a1 1 0 0 0 1-1v-2",key:"wuwx1p"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j=i("Triangle",[["path",{d:"M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z",key:"14u9p9"}]]);function N({cols:s=2,className:a,children:r}){const n={2:"md:grid-cols-2",3:"md:grid-cols-2 xl:grid-cols-3",4:"sm:grid-cols-2 xl:grid-cols-4"}[s];return e.jsx("div",{className:t("grid min-w-0 gap-4",n,a),children:r})}function w({value:s,tone:a="green",className:r}){const n={green:"bg-green",purple:"bg-purple",warn:"bg-gold",err:"bg-err"},l=Math.round(Math.max(0,Math.min(1,s||0))*100);return e.jsx("div",{className:t("h-2 overflow-hidden rounded-full bg-[#E4ECE7]",r),role:"presentation",children:e.jsx("div",{className:t("h-full rounded-full",n[a]),style:{width:`${l}%`}})})}function M({items:s,className:a}){return e.jsx("ul",{className:t("grid gap-2.5",a),children:s.map((r,n)=>e.jsxs("li",{className:"flex items-start gap-2.5 text-sm [&>svg]:mt-0.5 [&>svg]:size-[18px] [&>svg]:shrink-0",children:[r.icon,e.jsx("span",{className:"min-w-0",children:r.body})]},r.key??n))})}const L=({to:s,children:a,className:r})=>e.jsx(o,{to:s,className:t("font-semibold text-green underline-offset-2 hover:underline",r),children:a}),k=({children:s})=>e.jsx("div",{className:"overflow-x-auto",children:s});function C({head:s,rows:a,className:r}){return e.jsx(k,{children:e.jsxs("table",{className:t("w-full min-w-[560px] border-collapse text-sm",r),children:[e.jsx("thead",{children:e.jsx("tr",{children:s.map((n,l)=>e.jsx("th",{className:"border-b border-line px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-ink-2",children:n},l))})}),e.jsx("tbody",{children:a.map((n,l)=>e.jsx("tr",{className:"border-b border-line last:border-0",children:n.map((d,c)=>e.jsx("td",{className:"px-4 py-3 align-middle",children:d},c))},l))})]})})}const y={grid:u,fx:f,bars:m,tri:j,doc:g,layers:x,pen:b,aa:h},T=({name:s})=>{const a=y[s]||x;return e.jsx(a,{})};function z({items:s}){return e.jsx("nav",{"aria-label":"Breadcrumb",children:e.jsx("ol",{className:"flex flex-wrap items-center gap-1.5 text-sm text-ink-2",children:s.map((a,r)=>e.jsxs("li",{className:"flex items-center gap-1.5",children:[r>0&&e.jsx("span",{"aria-hidden":!0,children:"/"}),a.to?e.jsx(o,{to:a.to,className:"hover:text-green hover:underline",children:a.label}):e.jsx("span",{"aria-current":"page",className:"font-semibold text-ink",children:a.label})]},r))})})}function H({to:s,icon:a,title:r,meta:n,onClick:l}){const d="flex min-w-0 items-center gap-3 rounded-xl border border-line bg-white px-3.5 py-3 text-left text-sm transition hover:border-green hover:bg-mint/40 [&>svg]:size-[18px] [&>svg]:shrink-0 [&>svg]:text-green",c=e.jsxs(e.Fragment,{children:[a,e.jsxs("span",{className:"min-w-0 flex-1",children:[e.jsx("span",{className:"block truncate font-semibold",children:r}),n&&e.jsx("small",{className:"block truncate text-xs text-ink-2",children:n})]})]});return s?e.jsx(o,{to:s,className:d,children:c}):e.jsx("button",{type:"button",onClick:l,className:t(d,"w-full"),children:c})}const S=({mastered:s,started:a})=>e.jsx("span",{"aria-hidden":!0,className:t("grid size-[18px] shrink-0 place-items-center rounded-full border-2",s?"border-green bg-green text-white":a?"border-gold":"border-line-2"),children:s&&e.jsx(p,{className:"size-3",strokeWidth:3})});export{w as B,M as C,T as D,g as F,N as G,H as L,S,L as T,C as a,z as b,k as c};
