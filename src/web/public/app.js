var V=()=>typeof window<"u"&&window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;function K(l,{status:n="nominal",interactive:h=!0,onPulse:t=null}={}){if(!l)return()=>{};let c=l.getContext("2d");if(!c)return()=>{};let m=0,y=0,E=0,A=0,p=0,M=0,v=!1,$=()=>document.documentElement.dataset.theme==="light";function x(){let C=l.getBoundingClientRect(),o=Math.max(Math.min(C.width||300,C.height||300),140),e=Math.min(window.devicePixelRatio||1,2);return l.width=Math.round(o*e),l.height=Math.round(o*e),c.setTransform(e,0,0,e,0,0),o}let S=x();function L(){v||(S=x(),V()&&b(performance.now()))}function B(C){if(!h)return;let o=l.getBoundingClientRect();if(!o.width||!o.height)return;let e=((C.clientX-o.left)/o.width-.5)*2,i=((C.clientY-o.top)/o.height-.5)*2;E=Math.max(-1,Math.min(1,e))*8,A=Math.max(-1,Math.min(1,i))*8}function F(){E=0,A=0}function R(){y=1,t&&t(),V()&&b(performance.now())}h&&(l.addEventListener("pointermove",B),l.addEventListener("pointerleave",F),l.addEventListener("click",R)),window.addEventListener("resize",L);function b(C){if(v)return;let o=$(),e=S/2,i=S/2,s=S*.44;p+=(E-p)*.08,M+=(A-M)*.08,y*=.92,c.clearRect(0,0,S,S);let d=n==="attention"?"#f59e0b":"#ff2a55",u=n==="attention"?"245, 158, 11":"225, 29, 72",T=o?"15, 23, 42":"241, 245, 249",N=n==="syncing"?4.8:n==="error"?2.2:1,P=c.createRadialGradient(e+p*.6,i+M*.6,s*.06,e,i,s*1.12);if(P.addColorStop(0,`rgba(${u}, ${(o?.22:.36)+y*.3})`),P.addColorStop(.38,`rgba(${u}, ${o?.07:.12})`),P.addColorStop(1,`rgba(${u}, 0)`),c.fillStyle=P,c.beginPath(),c.arc(e,i,s*1.12,0,Math.PI*2),c.fill(),y>.03){let I=s*(.28+(1-y)*.78);c.strokeStyle=`rgba(${u}, ${y*.75})`,c.lineWidth=1.6,c.beginPath(),c.arc(e,i,I,0,Math.PI*2),c.stroke()}c.save(),c.translate(e+p*.25,i+M*.25),c.rotate(C*14e-5*N);let r=72;for(let I=0;I<r;I+=1){let O=I/r*Math.PI*2,j=I%6===0;c.strokeStyle=`rgba(${T}, ${j?.28:.09})`,c.lineWidth=j?1.25:.75,c.beginPath(),c.moveTo(Math.cos(O)*(s*.91),Math.sin(O)*(s*.91)),c.lineTo(Math.cos(O)*(s*(j?.99:.95)),Math.sin(O)*(s*(j?.99:.95))),c.stroke()}c.strokeStyle=d,c.lineWidth=2,c.lineCap="round",c.beginPath(),c.arc(0,0,s*.85,-.5,1.05),c.stroke(),c.strokeStyle=`rgba(${T}, 0.22)`,c.lineWidth=1,c.beginPath(),c.arc(0,0,s*.85,Math.PI-.3,Math.PI+.75),c.stroke(),c.restore(),c.save(),c.translate(e+p*.5,i+M*.5),c.rotate(-C*28e-5*N),c.setLineDash([3,7]),c.strokeStyle=`rgba(${T}, 0.2)`,c.lineWidth=1,c.beginPath(),c.arc(0,0,s*.65,0,Math.PI*2),c.stroke(),c.setLineDash([]),c.strokeStyle=`rgba(${u}, 0.82)`,c.lineWidth=1.6,c.beginPath(),c.arc(0,0,s*.65,.4,2.15),c.stroke();let k=Math.cos(2.15)*(s*.65),z=Math.sin(2.15)*(s*.65);c.fillStyle=d,c.beginPath(),c.arc(k,z,3.2,0,Math.PI*2),c.fill(),c.restore();let D=1+Math.sin(C*.002)*.035+y*.12;c.save(),c.translate(e+p*.85,i+M*.85),c.scale(D,D),c.rotate(C*42e-5*N),c.strokeStyle=`rgba(${u}, 0.45)`,c.lineWidth=1,c.beginPath(),c.arc(0,0,s*.44,0,Math.PI*2),c.stroke(),c.fillStyle=`rgba(${u}, ${o?.14:.19})`,c.strokeStyle=`rgba(${u}, 0.85)`,c.lineWidth=1.25,c.beginPath();for(let I=0;I<8;I+=1){let O=I/8*Math.PI*2,j=I%2===0?s*.42:s*.14;I===0?c.moveTo(Math.cos(O)*j,Math.sin(O)*j):c.lineTo(Math.cos(O)*j,Math.sin(O)*j)}c.closePath(),c.fill(),c.stroke(),c.restore(),c.save(),c.translate(e+p,i+M),c.fillStyle=o?"#ffffff":"#050609",c.strokeStyle=d,c.lineWidth=2,c.beginPath(),c.arc(0,0,s*.11,0,Math.PI*2),c.fill(),c.stroke(),c.fillStyle=d,c.beginPath(),c.arc(0,0,s*.044+y*3,0,Math.PI*2),c.fill(),c.restore(),V()||(m=requestAnimationFrame(b))}return b(performance.now()),()=>{v=!0,cancelAnimationFrame(m),window.removeEventListener("resize",L),h&&(l.removeEventListener("pointermove",B),l.removeEventListener("pointerleave",F),l.removeEventListener("click",R))}}function J(l,{status:n="nominal"}={}){if(!l)return()=>{};let h=l.getContext("2d");if(!h)return()=>{};let t=0,c=!1,m=()=>document.documentElement.dataset.theme==="light";function y(){let M=l.getBoundingClientRect(),v=Math.max(M.width||360,200),$=Math.max(M.height||86,68),x=Math.min(window.devicePixelRatio||1,2);return l.width=Math.round(v*x),l.height=Math.round($*x),h.setTransform(x,0,0,x,0,0),{w:v,h:$}}let E=y();function A(){c||(E=y(),V()&&p(performance.now()))}window.addEventListener("resize",A);function p(M){if(c)return;let{w:v,h:$}=E,x=$/2,S=m();h.clearRect(0,0,v,$);let L=n==="attention"?"245, 158, 11":"225, 29, 72",B=n==="attention"?"rgba(245, 158, 11, 0.92)":"rgba(255, 42, 85, 0.92)";h.strokeStyle=S?"rgba(15, 23, 42, 0.12)":"rgba(255, 255, 255, 0.08)",h.lineWidth=1,h.beginPath(),h.moveTo(0,x),h.lineTo(v,x),h.stroke();let F=[{amp:$*.34,freq:.017,speed:.0014,color:B,lw:1.8},{amp:$*.22,freq:.027,speed:-.002,color:`rgba(${L}, 0.45)`,lw:1.2},{amp:$*.12,freq:.041,speed:.0026,color:S?"rgba(15, 23, 42, 0.22)":"rgba(241, 245, 249, 0.22)",lw:.9}];for(let R of F){h.strokeStyle=R.color,h.lineWidth=R.lw,h.beginPath();for(let b=0;b<=v;b+=3){let C=Math.sin(b/v*Math.PI),o=x+Math.sin(b*R.freq+M*R.speed)*R.amp*C*(.72+.28*Math.cos(b*.009-M*.001));b===0?h.moveTo(b,o):h.lineTo(b,o)}h.stroke()}V()||(t=requestAnimationFrame(p))}return p(performance.now()),()=>{c=!0,cancelAnimationFrame(t),window.removeEventListener("resize",A)}}var ot={home:'<path d="M3 10.5L12 3l9 7.5"/><path d="M5.5 9.5V20h13V9.5"/><path d="M9.5 20v-5.5h5V20"/>',school:'<path d="M2.5 9.5L12 4.5l9.5 5L12 14.5 2.5 9.5z"/><path d="M6 11.5v5c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-5"/><path d="M21.5 9.5v6"/>',projects:'<rect x="3.5" y="4" width="7" height="7" rx="1.5"/><rect x="13.5" y="4" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="6.5" rx="1.5"/><path d="M13.5 16.75h7M17 13.5v6.5"/>',vault:'<path d="M5 4.5h11a2 2 0 0 1 2 2v13l-6-3-6 3v-13a2 2 0 0 1 2-2z"/><path d="M9 9h6"/>',sync:'<path d="M20 12a8 8 0 0 0-13.7-5.6L4 8.5"/><path d="M4 4.5v4h4"/><path d="M4 12a8 8 0 0 0 13.7 5.6L20 15.5"/><path d="M20 19.5v-4h-4"/>',calendar:'<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 9.5h17M8 3.5v3M16 3.5v3"/>',clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',pin:'<path d="M12 20.5s6.5-5.2 6.5-10a6.5 6.5 0 1 0-13 0c0 4.8 6.5 10 6.5 10z"/><circle cx="12" cy="10.5" r="2.2"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',trash:'<path d="M4.5 7h15M9.5 7V4.5h5V7M7 7l1 12.5h8L17 7"/><path d="M10.5 11v5M13.5 11v5"/>',edit:'<path d="M15.5 4.5l4 4L9 19H5v-4L15.5 4.5z"/>',spark:'<path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3z"/>',attach:'<path d="M20.5 11.5l-8.4 8.4a5 5 0 0 1-7.1-7.1l9.2-9.2a3.3 3.3 0 0 1 4.7 4.7l-9.2 9.2a1.6 1.6 0 0 1-2.3-2.3l8.1-8.1"/>',file:'<path d="M6.5 3.5h7.5l4.5 4.5v12.5h-12V3.5z"/><path d="M14 3.5V8h4.5"/>',search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20"/>',shield:'<path d="M12 3l7.5 3v6c0 4.6-3.2 7.8-7.5 9-4.3-1.2-7.5-4.4-7.5-9V6L12 3z"/><path d="M9 12.2l2 2 4-4.2"/>',backup:'<ellipse cx="12" cy="6.5" rx="7.5" ry="3"/><path d="M4.5 6.5v5c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-5"/><path d="M4.5 11.5v5c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-5"/>',export:'<path d="M12 4v11"/><path d="M8 8l4-4 4 4"/><path d="M4.5 15.5v3a1.5 1.5 0 0 0 1.5 1.5h12a1.5 1.5 0 0 0 1.5-1.5v-3"/>',logout:'<path d="M9.5 4.5H5.5a1.5 1.5 0 0 0-1.5 1.5v12a1.5 1.5 0 0 0 1.5 1.5h4"/><path d="M15 8.5l4 3.5-4 3.5"/><path d="M19 12H9.5"/>',alert:'<path d="M12 4L3.5 19h17L12 4z"/><path d="M12 9.5v4.5"/><circle cx="12" cy="16.5" r="0.6" fill="currentColor"/>',award:'<circle cx="12" cy="9" r="5"/><path d="M9 13.5L7.5 21 12 18.8 16.5 21 15 13.5"/>',target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',book:'<path d="M4.5 5.5A2.5 2.5 0 0 1 7 3h12.5v16.5H7a2.5 2.5 0 0 0-2.5 2.5V5.5z"/><path d="M4.5 19.5A2.5 2.5 0 0 1 7 17h12.5"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',eye:'<path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z"/><circle cx="12" cy="12" r="2.5"/>',arrowRight:'<path d="M5 12h14M13 6l6 6-6 6"/>',decision:'<circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="6.5" r="2.5"/><circle cx="12" cy="17.5" r="2.5"/><path d="M8.5 8.2L11 15.2M15.5 8.2L13 15.2"/>'};function g(l,{size:n=16,className:h=""}={}){let t=ot[l]||"";return`<svg class="p-ico ${h}" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${t}</svg>`}var G=[{key:"Analyseren",short:"ANALYSEREN"},{key:"Adviseren",short:"ADVISEREN"},{key:"Ontwerpen",short:"ONTWERPEN"},{key:"Realiseren",short:"REALISEREN"},{key:"Manage & Control",short:"MANAGE & CTRL"}];function q(l){let n=String(l||"").match(/(\d+(?:\.\d+)?)\s*\(\s*(\d+(?:\.\d+)?)\s*\)/);if(!n)return{got:0,max:0,ratio:0};let h=Number(n[1]),t=Number(n[2]);return{got:h,max:t,ratio:t>0?Math.min(1,Math.max(0,h/t)):0}}function nt(l){let n=String(l||"").toLowerCase();return n.includes("boven")?"var(--ok, #34d399)":n.includes("op niveau")?"var(--text, #f1f5f9)":n.includes("ontwikkeling")?"var(--warn, #f59e0b)":"var(--silver, #94a3b8)"}function tt(l){if(!l||!l.scores)return'<div class="empty-hairline">No Kennismeting data available for radar projection.</div>';let n=175,h=122,t=70,c=(v,$)=>{let x=-Math.PI/2+v*2*Math.PI/G.length;return[n+Math.cos(x)*t*$,h+Math.sin(x)*t*$]},m=[1,.66,.33].map(v=>`<polygon points="${G.map((x,S)=>c(S,v).map(L=>L.toFixed(1)).join(",")).join(" ")}" fill="none" stroke="${v===1?"var(--line-strong, rgba(255,255,255,0.16))":"var(--line, rgba(255,255,255,0.08))"}" stroke-width="1"/>`).join(""),y=G.map((v,$)=>{let[x,S]=c($,1);return`<line x1="${n}" y1="${h}" x2="${x.toFixed(1)}" y2="${S.toFixed(1)}" stroke="var(--line, rgba(255,255,255,0.08))" stroke-width="1"/>`}).join(""),E=G.map((v,$)=>{let x=l.scores[v.key]||{score:"0 (0)",level:""},S=q(x.score),[L,B]=c($,Math.max(.08,S.ratio)),[F,R]=c($,1.2);return{...v,cell:x,...S,x:L,y:B,lx:F,ly:R,color:nt(x.level)}}),A=E.map(v=>`${v.x.toFixed(1)},${v.y.toFixed(1)}`).join(" "),p=E.map(v=>`<circle cx="${v.x.toFixed(1)}" cy="${v.y.toFixed(1)}" r="3.6" fill="${v.color}" stroke="var(--void, #040508)" stroke-width="1.4"/>`).join(""),M=E.map((v,$)=>{let x=$===0?"middle":$===1||$===2?"start":"end",S=$===0?0:$===1||$===2?5:-5,L=$===0?-12:$===2||$===3?10:3,B=v.max>0?`${v.got}/${v.max}`:"\u2014";return`
        <text x="${(v.lx+S).toFixed(1)}" y="${(v.ly+L).toFixed(1)}" fill="${v.color}" font-size="9.5" font-weight="600" font-family="monospace" text-anchor="${x}">${v.short}</text>
        <text x="${(v.lx+S).toFixed(1)}" y="${(v.ly+L+11).toFixed(1)}" fill="var(--silver, #94a3b8)" font-size="9" font-family="monospace" text-anchor="${x}">${B}</text>
      `}).join("");return`
    <svg class="competency-radar-svg" viewBox="0 0 350 248" role="img" aria-label="${l.code} competency radar">
      <defs>
        <radialGradient id="radarFillGrad" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stop-color="#ff2a55" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="#e11d48" stop-opacity="0.16"/>
        </radialGradient>
      </defs>
      ${m}
      ${y}
      <polygon points="${A}" fill="url(#radarFillGrad)" stroke="#ff2a55" stroke-width="1.8" stroke-linejoin="round"/>
      ${p}
      ${M}
    </svg>
  `}function a(l){return String(l??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function it(){let l=Number(new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Amsterdam",hour:"2-digit",hour12:!1}).format(new Date));return l>=5&&l<12?"Good morning":l>=12&&l<18?"Good afternoon":"Good evening"}function et(){return new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Amsterdam",weekday:"short",day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit",hour12:!1}).format(new Date)}function U(l){if(!l)return"\u2014";if(/^\d{4}-\d{2}-\d{2}$/.test(l))return`${l} (All day)`;let n=new Date(l);return Number.isNaN(n.getTime())?l:new Intl.DateTimeFormat("nl-NL",{timeZone:"Europe/Amsterdam",weekday:"short",day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}).format(n)}function Y(l,n,h){if(h||/^\d{4}-\d{2}-\d{2}$/.test(l||""))return{day:l||"\u2014",time:"All day"};let t=new Date(l),c=n?new Date(n):null;if(Number.isNaN(t.getTime()))return{day:l,time:""};let m=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Amsterdam",weekday:"short",day:"2-digit",month:"short"}).format(t),y=E=>new Intl.DateTimeFormat("nl-NL",{timeZone:"Europe/Amsterdam",hour:"2-digit",minute:"2-digit"}).format(E);return{day:m,time:c&&!Number.isNaN(c.getTime())?`${y(t)}\u2013${y(c)}`:y(t)}}function lt(l,n){if(!l||!n)return"";let h=Date.parse(`${l.slice(0,10)}T00:00:00Z`)-Date.parse(`${n}T00:00:00Z`);if(Number.isNaN(h))return"";let t=Math.round(h/864e5);return t<0?`${Math.abs(t)}d overdue`:t===0?"Today":t===1?"Tomorrow":`in ${t}d`}function _(l){let n=String(l||"").toLowerCase();return n.includes("boven")?"tag-boven":n.includes("op niveau")||n==="done"||n==="verified"||n==="ok"?"tag-ok":n.includes("deels")||n.includes("ontwikkeling")||n.includes("progress")||n.includes("repair")||n==="partial"?"tag-warn":n.includes("blind")||n.includes("error")||n.includes("blocked")?"tag-danger":n.includes("niet gepubliceerd")?"":"tag-info"}function Q(l,n,h=11){let t=Math.max(1,Math.min(n||h,h)),c=n>0?Math.round(l/n*t):0,m=[];for(let y=0;y<t;y+=1){let E=y<c?"done":y===c&&l<n?"active":"";m.push(`<div class="step-seg ${E}"></div>`)}return`<div class="step-bar" style="--steps:${t}">${m.join("")}</div>`}function st({root:l,bridge:n}){let h=()=>{},t={requiresAuth:!!n.requiresAuth,authenticated:!n.requiresAuth,checkingAuth:!!n.requiresAuth,loginError:"",showToken:!1,tab:"home",schoolSubTab:"schedule",selectedKmCode:"KM5",loading:!1,syncing:!1,toast:null,confirmModal:null,cmdInput:"",cmdResults:null,dashboard:null,schedule:[],showHolidays:!1,showCompletedDeadlines:!1,schoolResults:[],resultsBlockFilter:"",schoolDocs:{totalCount:0,blocks:[],documents:[]},schoolFilter:{query:"",courseBlock:""},projects:[],tasks:[],taskFilter:{includeDone:!1,projectId:""},editingProjectId:null,decisionProjectId:null,editingEventUid:null,notes:[],noteQuery:"",expandedNoteIds:new Set,showNoteComposer:!1,showMasteryForm:!1,mastery:[],syncStatus:null};function c(){let o=l.querySelector("#polaris-toast-slot");o&&(o.innerHTML=t.toast?`<div class="toast is-${t.toast.kind}" role="status">
          ${g(t.toast.kind==="error"?"alert":t.toast.kind==="ok"?"check":"spark",{size:14})}
          <span>${a(t.toast.message)}</span>
        </div>`:"")}function m(o,e="info"){t.toast={message:o,kind:e},c(),clearTimeout(m._t),m._t=setTimeout(()=>{t.toast=null,c()},3500)}function y({title:o,desc:e,confirmLabel:i="Confirm",danger:s=!0,onConfirm:d}){t.confirmModal={title:o,desc:e,confirmLabel:i,danger:s,onConfirm:d},b()}function E(){if(t.syncing||t.loading)return"syncing";let o=t.dashboard?.syncHealth;return o?o.timetableLatest?.status==="error"?"error":!o.timetableConfigured||o.timetableStale?"attention":"nominal":"nominal"}async function A(){let[o,e,i]=await Promise.all([n.searchNotes({limit:4}).catch(()=>({notes:[]})),n.listMastery({}).catch(()=>({items:[]})),n.listResults({category:"kennismeting"}).catch(()=>({results:[]}))]);if(t.notes=o.notes||[],t.mastery=e.items||[],i.results?.length){t.schoolResults=i.results;let s=i.results[i.results.length-1];s&&(t.selectedKmCode=s.code)}b()}async function p(o=t.tab){if(t.authenticated){t.loading=!0,b();try{if(o==="home"){let[e,i,s,d]=await Promise.all([n.getDashboard("home"),n.searchNotes({limit:4}).catch(()=>({notes:[]})),n.listMastery({}).catch(()=>({items:[]})),n.listResults({category:"kennismeting"}).catch(()=>({results:[]}))]);t.dashboard=e.dashboard,t.notes=i.notes||[],t.mastery=s.items||[],d.results?.length&&(t.schoolResults=d.results,t.selectedKmCode=d.results[d.results.length-1].code)}else if(o==="school"){let[e,i,s,d]=await Promise.all([n.getSchedule({days:60,includeAllDay:t.showHolidays,includeHolidays:t.showHolidays}),n.searchSchoolDocs({...t.schoolFilter,limit:60}),n.listTasks({includeDone:!0,limit:150}),n.listResults({})]);t.schedule=e.events||[],t.schoolDocs=i,t.tasks=s.tasks||[],t.schoolResults=d.results||[];let u=t.schoolResults.filter(T=>T.category==="kennismeting");u.length>0&&!u.some(T=>T.code===t.selectedKmCode)&&(t.selectedKmCode=u[u.length-1].code)}else if(o==="projects"){let[e,i]=await Promise.all([n.listProjects({}),n.listTasks({includeDone:t.taskFilter.includeDone,projectId:t.taskFilter.projectId||void 0,limit:150})]);t.projects=e.projects||[],t.tasks=i.tasks||[]}else if(o==="vault"){let[e,i]=await Promise.all([n.searchNotes({query:t.noteQuery||void 0,limit:60}),n.listMastery({})]);t.notes=e.notes||[],t.mastery=i.items||[]}else o==="sync"&&(t.syncStatus=await n.getSyncStatus({historyLimit:20}))}catch(e){m(e.message,"error")}finally{t.loading=!1,b()}}}async function M(o){let e=String(o||"").trim();if(!e)return;t.cmdInput="";let i=e.toLowerCase();if(i==="/school"||i==="/schedule")return t.tab="school",t.schoolSubTab="schedule",t.cmdResults=null,p("school");if(i==="/results"||i==="/scores"||i==="/km")return t.tab="school",t.schoolSubTab="results",t.cmdResults=null,p("school");if(i==="/python")return t.tab="projects",t.taskFilter.projectId="python",t.cmdResults=null,p("projects");if(i==="/projects"||i==="/tasks")return t.tab="projects",t.cmdResults=null,p("projects");if(i==="/vault"||i==="/dojo")return t.tab="vault",t.cmdResults=null,p("vault");if(i==="/sync"){t.syncing=!0,b();try{let s=await n.syncTimetable();m(s.ok?`Synced ${s.totalParsed} events.`:s.error||"Sync failed.",s.ok?"ok":"error")}finally{t.syncing=!1}return p(t.tab)}if(i.startsWith("/task ")){let s=e.slice(6).trim();if(s)return await n.upsertTask({title:s,priority:"P2"}),m(`Queued task: ${s}`,"ok"),p("home")}if(i.startsWith("/search ")||!n.canMessageAlie){let s=i.startsWith("/search ")?e.slice(8).trim():e;if(!s)return;let[d,u]=await Promise.all([n.searchSchoolDocs({query:s,limit:6}).catch(()=>({documents:[]})),n.searchNotes({query:s,limit:4}).catch(()=>({notes:[]}))]);t.cmdResults={query:s,docs:d.documents||[],notes:u.notes||[]},b();return}await n.askAlie(e,m)}function v(){let o=t.dashboard;if(!o)return'<div class="orbit-home" style="justify-content:center;align-items:center;"><canvas id="orbitCoreCanvas" class="orbit-canvas"></canvas><div class="core-kicker">INITIALIZING POLARIS CORE...</div></div>';let e=o.syncHealth,i=[...o.todayClasses,...o.upcomingClasses].slice(0,4),s=o.urgentTasks.find(f=>f.status==="in_progress")||o.urgentTasks[0]||null,d=o.urgentTasks.filter(f=>f!==s).slice(0,2),u=o.activeProjects.find(f=>f.id==="python")||o.activeProjects[0]||null,T=o.activeProjects.find(f=>f.id==="polaris")||null,N=t.schoolResults.filter(f=>f.category==="kennismeting").slice(-1)[0]||null,P=N?.scores?Object.entries(N.scores).map(([f,H])=>({comp:f,...H,ratio:q(H.score).ratio})).sort((f,H)=>H.ratio-f.ratio):[],r=P[0]||null,k=P.length>1?P[P.length-1]:null,z=t.mastery.filter(f=>f.state==="In Repair").slice(0,2),D=s?lt(s.dueIso,o.todayDate):"",I=i[0]||null,O=I?Y(I.startIso,I.endIso,I.isAllDay):null,j="";e.timetableConfigured?e.timetableLatest?.status==="error"?j=`<div class="alert-strip danger"><span>Last timetable sync failed (cached classes preserved): ${a(e.timetableLatest.errorMessage)}</span><button class="btn btn-sm" data-action="sync-timetable">Retry</button></div>`:e.timetableStale&&(j=`<div class="alert-strip info"><span>Timetable cache is over 6h old (last sync: ${a(U(e.timetableLastSuccess?.finishedAt))}).</span><button class="btn btn-sm btn-crimson" data-action="sync-timetable">Refresh</button></div>`):j='<div class="alert-strip warn"><span>Windesheim timetable feed is not configured. Add it safely in Telemetry.</span><button class="btn btn-sm" data-action="go-tab" data-tab="sync">Configure</button></div>';let at=n.canMessageAlie?"Prompt ALIE directly, or run /search, /task, /sync, /python, /results...":"Search 470 school docs & vault notes, or run /task <title>, /sync, /python, /results...";return`
      ${j}
      <div class="orbit-home">
        <div class="orbit-grid">
          <!-- UPPER LEFT: 01 // ACTIVE DELIVERABLE LOCK -->
          <section class="hud-bracket">
            <div class="hud-head">
              <span>01 // DELIVERABLE LOCK</span>
              <button class="hud-link" data-action="go-tab" data-tab="school">OPEN &rarr;</button>
            </div>
            ${s?`
              <div class="hud-title">${a(s.title)}</div>
              <div class="hud-line">
                <span>Status</span>
                <strong class="mono" style="color:${s.status==="in_progress"?"var(--warn)":"var(--crimson-hot)"};">${s.status==="in_progress"?"WORKING ON":a(s.priority)}${D?` &middot; ${a(D.toUpperCase())}`:""}</strong>
              </div>
              <div class="hud-line">
                <span>Deadline</span>
                <strong class="mono">${a(s.dueIso?U(s.dueIso):s.deadlineLabel||"In class")}</strong>
              </div>
              ${d.map(f=>`<div class="hud-line"><span>${a(f.title)}</span><span class="mono">${a(f.dueIso?f.dueIso.slice(5,10):f.deadlineLabel)}</span></div>`).join("")}
              <div class="form-row" style="margin-top:4px;">
                <button class="btn btn-sm btn-crimson" data-action="complete-task" data-id="${s.id}">${g("check",{size:12})} Mark Done</button>
                ${n.canMessageAlie?`<button class="btn btn-sm btn-ghost" data-action="ask-dojo" data-topic="${a(s.title)}">Ask ALIE</button>`:""}
              </div>`:`<div class="hud-title">No urgent deadlines</div><div class="hud-line"><span>All active deliverables clear</span><span class="mono">${o.counts.openTasks} open</span></div>`}
          </section>

          <!-- CENTERPIECE: LIVING ALIE ORBITAL CORE -->
          <div class="orbit-core-column">
            <canvas id="orbitCoreCanvas" class="orbit-canvas" title="Click to pulse ALIE Core"></canvas>
            <div class="core-kicker">ALIE CORE // ${E().toUpperCase()}</div>
            <h2 class="core-greeting">${a(it())}.</h2>
            <p class="core-readout">
              ${s?`Focus on <strong>${a(s.title)}</strong>${D?` (${a(D)})`:""}. `:""}${O?`Next class: <strong>${a(I.summary)}</strong> on ${a(O.day)}.`:`${o.counts.schoolDocuments} school docs &middot; ${o.counts.openTasks} open items.`}
            </p>
          </div>

          <!-- UPPER RIGHT: 02 // NEXT SCHEDULE VECTOR -->
          <section class="hud-bracket align-right">
            <div class="hud-head">
              <span>02 // SCHEDULE VECTOR</span>
              <button class="hud-link" data-action="go-tab" data-tab="school">TIMETABLE &rarr;</button>
            </div>
            ${i.length>0?`
              <div class="hud-title">${a(i[0].summary)}</div>
              ${i.map((f,H)=>{let X=Y(f.startIso,f.endIso,f.isAllDay);return`<div class="hud-line">
                    <strong class="mono" style="color:${/kennismeting|datapunt/i.test(f.summary)?"var(--crimson-hot)":H===0?"var(--text)":"var(--silver)"};">${a(X.day)} ${a(X.time.split("\u2013")[0])}</strong>
                    <span>${a(f.summary)}${f.location?` [${a(f.location)}]`:""}</span>
                  </div>`}).join("")}`:'<div class="hud-title">No cached sessions</div><div class="hud-line"><span>Run timetable sync</span><button class="hud-link" data-action="sync-timetable">SYNC NOW</button></div>'}
          </section>

          <!-- LOWER LEFT: 03 // EXECUTION TRACKS -->
          <section class="hud-bracket">
            <div class="hud-head">
              <span>03 // EXECUTION TRACKS</span>
              <button class="hud-link" data-action="open-python-course">PYTHON &rarr;</button>
            </div>
            ${u?`
              <div class="hud-title">${a(u.name)}</div>
              <div class="hud-line"><span>Phase</span><strong>${a(u.currentPhase||"Active")}</strong></div>
              <div class="hud-line"><span>Modules</span><span class="mono">${u.doneTasks}/${u.openTasks+u.doneTasks} completed &middot; Self-paced</span></div>
              ${Q(u.doneTasks,u.openTasks+u.doneTasks,11)}
              ${T?`<div class="hud-line" style="margin-top:4px;"><span>POLARIS OS</span><span class="mono">${a(T.currentPhase||T.status)}</span></div>`:""}`:'<div class="hud-title">No active tracks</div>'}
          </section>

          <!-- LOWER RIGHT: 04 // COMPETENCY & MEMORY -->
          <section class="hud-bracket align-right">
            <div class="hud-head">
              <span>04 // COMPETENCY &amp; MEMORY</span>
              <button class="hud-link" data-action="go-school-results">RADAR &rarr;</button>
            </div>
            <div class="hud-title">${N?`${a(N.code)} Signal`:"Study Dojo"}</div>
            ${r?`<div class="hud-line"><strong style="color:var(--ok);">${a(r.comp)} ${a(r.score)}</strong><span>${a(r.level)}</span></div>`:""}
            ${k?`<div class="hud-line"><strong style="color:var(--warn);">${a(k.comp)} ${a(k.score)}</strong><span>${a(k.level)}</span></div>`:""}
            ${z.length>0?`<div class="hud-line"><strong style="color:var(--warn);">In Repair (${t.mastery.filter(f=>f.state==="In Repair").length})</strong><span>${a(z[0].topic.slice(0,34))}${z[0].topic.length>34?"\u2026":""}</span></div>`:`<div class="hud-line"><strong class="mono">${o.studySnapshot.verified}/${o.studySnapshot.total}</strong><span>Study Dojo Verified</span></div>`}
            <div class="hud-line">
              <span class="mono">${o.counts.schoolDocuments} docs &middot; ${o.counts.notes} notes</span>
              <span class="mono">${a(n.modeLabel||"LOCAL")}</span>
            </div>
          </section>
        </div>

        <!-- LIVING ALIE COMMAND BAR -->
        <div class="cmd-dock-wrap">
          ${t.cmdResults?`<div class="cmd-results-tray">
                  <div class="band-header">
                    <span class="band-kicker">SEARCH // "${a(t.cmdResults.query)}"</span>
                    <button class="hud-link" data-action="close-cmd-results">CLOSE [ESC]</button>
                  </div>
                  ${t.cmdResults.docs.length===0&&t.cmdResults.notes.length===0?'<div class="band-meta">No matching school documents or Knowledge Vault notes.</div>':`
                    ${t.cmdResults.notes.map(f=>`<div class="hud-line"><strong>[NOTE] ${a(f.title)}</strong><button class="hud-link" data-action="go-tab" data-tab="vault">OPEN VAULT</button></div>`).join("")}
                    ${t.cmdResults.docs.map(f=>`<div class="hud-line">
                          <span><strong>[${a(f.courseBlock)}]</strong> ${a(f.tocTitle||f.filename)}</span>
                          ${n.canOpenFile?`<button class="hud-link" data-action="open-file" data-path="${a(f.absPath)}">OPEN</button>`:`<span class="mono">${a(f.rootName)}</span>`}
                        </div>`).join("")}`}
                </div>`:""}
          <div class="cmd-bar">
            <span class="cmd-prefix">${n.canMessageAlie?"ALIE>":"CMD>"}</span>
            <input id="home-cmd-input" type="text" placeholder="${a(at)}" value="${a(t.cmdInput)}" />
            <button class="btn btn-sm btn-primary" data-action="run-cmd">Execute</button>
          </div>
          <div class="cmd-chips">
            ${n.canMessageAlie?`<button class="cmd-chip" data-action="ask-briefing">${g("spark",{size:11})} Daily Briefing</button>`:""}
            <button class="cmd-chip" data-action="sync-timetable">${g("sync",{size:11})} Sync Timetable</button>
            <button class="cmd-chip" data-action="go-school-results">${g("award",{size:11})} KM1\u2013KM5 Radar</button>
            <button class="cmd-chip" data-action="open-python-course">${g("book",{size:11})} Python M0\u2013M10</button>
            <button class="cmd-chip" data-action="go-tab" data-tab="vault">${g("vault",{size:11})} Study Dojo</button>
          </div>
        </div>
      </div>
    `}function $(){let o=t.tasks.filter(r=>r.source==="brightspace_html"||r.source==="windesheim_results"),e=t.showCompletedDeadlines?o:o.filter(r=>r.status!=="done"),i=o.filter(r=>r.status==="done").length,s=t.schoolResults.filter(r=>r.category==="kennismeting"),d=s.find(r=>r.code===t.selectedKmCode)||s[s.length-1]||null,u=t.schoolResults.filter(r=>r.category==="datapunt"&&(!t.resultsBlockFilter||r.courseBlock===t.resultsBlockFilter)),T=[...new Set(t.schoolResults.filter(r=>r.category==="datapunt").map(r=>r.courseBlock))],N=(t.schoolDocs.blocks||[]).map(r=>`<option value="${a(r.courseBlock)}" ${t.schoolFilter.courseBlock===r.courseBlock?"selected":""}>${a(r.courseBlock)} (${r.count})</option>`).join(""),P="";if(t.schoolSubTab==="schedule")P=`
        <div class="mono-split">
          <section class="mono-col">
            <div class="band-header">
              <span class="band-kicker">${g("calendar",{size:14})} 01.A // POST-HOLIDAY SCHEDULE (60D)</span>
              <div class="stream-actions">
                <label class="band-meta" style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;">
                  <input id="toggle-holidays" type="checkbox" ${t.showHolidays?"checked":""} /> HOLIDAYS
                </label>
                <button class="btn btn-sm btn-primary" data-action="sync-timetable" ${t.syncing?"disabled":""}>${g("sync",{size:12})} Sync</button>
              </div>
            </div>
            <div class="stream-list">
              ${t.schedule.length===0?'<div class="empty-hairline">No upcoming sessions cached. Click Sync to fetch your latest Windesheim schedule.</div>':t.schedule.map(r=>{let k=Y(r.startIso,r.endIso,r.isAllDay);return`
                  <div class="stream-row ${/kennismeting|datapunt/i.test(r.summary)?"is-focus":""}" style="flex-direction:column;">
                    <div class="sched-row">
                      <div class="sched-time">
                        <div class="sched-day">${a(k.day)}</div>
                        <div>${a(k.time)}</div>
                      </div>
                      <div class="stream-main">
                        <div class="stream-title">${a(r.summary)}</div>
                        <div class="stream-sub">
                          ${r.location?`<span class="mono">${g("pin",{size:11})} ${a(r.location)}</span>`:""}
                          ${r.teacher?`<span>${a(r.teacher)}</span>`:""}
                        </div>
                        ${r.userPrepNotes?`<div class="next-callout" style="margin-top:6px;"><strong>Prep:</strong> ${a(r.userPrepNotes)}</div>`:""}
                      </div>
                      <div class="stream-actions">
                        <button class="btn btn-sm" data-action="edit-prep" data-uid="${a(r.uid)}">${t.editingEventUid===r.uid?"Close":"Note"}</button>
                        ${n.canMessageAlie?`<button class="btn btn-sm btn-crimson" data-action="ask-dojo" data-topic="${a(r.summary)}">Dojo</button>`:""}
                      </div>
                    </div>
                    ${t.editingEventUid===r.uid?`<div class="form-row" style="width:100%;margin-top:8px;">
                            <input id="prep-note-input" class="grow" type="text" placeholder="Class preparation notes..." value="${a(r.userPrepNotes)}" />
                            <button class="btn btn-sm btn-primary" data-action="save-prep" data-uid="${a(r.uid)}">Save</button>
                          </div>`:""}
                  </div>`}).join("")}
            </div>
          </section>

          <section class="mono-col">
            <div class="band-header">
              <span class="band-kicker">${g("target",{size:14})} 01.B // DATAPUNTEN (${e.length} SHOWN &middot; ${i} DONE)</span>
              <div class="stream-actions">
                <label class="band-meta" style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;">
                  <input id="toggle-done-deadlines" type="checkbox" ${t.showCompletedDeadlines?"checked":""} /> DONE
                </label>
                <button class="btn btn-sm" data-action="scan-school">Re-Scan</button>
              </div>
            </div>
            <div class="stream-list">
              ${e.length===0?'<div class="empty-hairline">No active Datapunten queued. Toggle DONE to view completed deliverables.</div>':e.map(r=>`
                  <div class="stream-row ${r.status==="in_progress"?"is-focus":""}">
                    <div class="stream-main">
                      <div class="stream-title">
                        <span class="tag ${r.status==="done"?"tag-ok":r.status==="in_progress"?"tag-warn":"tag-info"}">${a(r.status==="in_progress"?"Working On":r.status)}</span>
                        <span>${a(r.title)}</span>
                      </div>
                      <div class="stream-sub">
                        <span>${a(r.courseBlock)}</span>
                        <span class="mono">${a(r.dueIso?U(r.dueIso):r.deadlineLabel||"In class")}</span>
                      </div>
                      ${r.notes?`<div class="band-meta" style="margin-top:4px;font-family:var(--font-sans);">${a(r.notes.slice(0,160))}${r.notes.length>160?"\u2026":""}</div>`:""}
                    </div>
                    <div class="stream-actions">
                      ${r.status!=="done"?`<button class="btn btn-sm btn-crimson" data-action="complete-task" data-id="${r.id}">${g("check",{size:12})} Done</button>`:""}
                    </div>
                  </div>`).join("")}
            </div>
          </section>
        </div>
      `;else if(t.schoolSubTab==="results"){let r=["Analyseren","Adviseren","Ontwerpen","Realiseren","Manage & Control"];P=`
        <section class="mono-band">
          <div class="band-header">
            <span class="band-kicker">${g("award",{size:14})} 01.B // COMPETENCY RADAR &amp; KENNISMETING MATRIX</span>
            <div class="km-selector" role="group" aria-label="Select Kennismeting for radar">
              ${s.map(k=>`<button class="km-btn ${d?.code===k.code?"active":""}" data-action="select-km" data-code="${a(k.code)}">${a(k.code)}</button>`).join("")}
            </div>
          </div>

          <div class="radar-shell">
            <div>
              ${tt(d)}
              ${d?.notes?`<div class="band-meta" style="text-align:center;font-family:var(--font-sans);margin-top:4px;">${a(d.notes)}</div>`:""}
            </div>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Test</th>${r.map(k=>`<th>${a(k)}</th>`).join("")}</tr></thead>
                <tbody>
                  ${s.map(k=>`
                    <tr style="${d?.code===k.code?"background:var(--crimson-soft);":""}">
                      <td class="mono"><strong>${a(k.code)}</strong></td>
                      ${r.map(z=>{let D=k.scores[z];return D?`<td><span class="tag ${_(D.level)}" title="${a(D.level)}">${a(D.score)}</span></td>`:'<td class="band-meta">\u2014</td>'}).join("")}
                    </tr>`).join("")}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section class="mono-band">
          <div class="band-header">
            <span class="band-kicker">${g("target",{size:14})} DATAPUNTEN ASSESSMENT LEDGER (${u.length})</span>
            <select id="results-block-filter" aria-label="Filter results by block">
              <option value="">All course blocks</option>
              ${T.map(k=>`<option value="${a(k)}" ${t.resultsBlockFilter===k?"selected":""}>${a(k)}</option>`).join("")}
            </select>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Code</th><th>Block</th><th>Status</th><th>Criteria Breakdown</th></tr></thead>
              <tbody>
                ${u.map(k=>`
                  <tr>
                    <td><strong class="mono">${a(k.code)}</strong><div class="band-meta" style="font-family:var(--font-sans);">${a(k.title)}</div></td>
                    <td>${a(k.courseBlock)}</td>
                    <td><span class="tag ${_(k.overallStatus)}">${a(k.overallStatus)}</span></td>
                    <td style="color:var(--silver);">${a(k.notes)}</td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </section>
      `}else P=`
        <section class="mono-band">
          <div class="band-header">
            <span class="band-kicker">${g("file",{size:14})} 01.C // SCHOOL DOCUMENT ARCHIVE (${t.schoolDocs.totalCount} FILES, READ-ONLY)</span>
            <button class="btn btn-sm" data-action="scan-school">${g("sync",{size:12})} Re-Scan Exports</button>
          </div>
          <div class="form-row">
            <input id="school-search-input" class="grow" type="text" placeholder="Search DP23, MQTT, ESP32, SQL, Reader..." value="${a(t.schoolFilter.query)}" />
            <select id="school-block-select" aria-label="Filter docs by block">
              <option value="">All course blocks</option>
              ${N}
            </select>
            <button class="btn btn-primary" data-action="filter-school">${g("search",{size:13})} Search</button>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Document</th><th>Block &amp; Tags</th><th>Root</th>${n.canOpenFile||n.canMessageAlie?"<th>Actions</th>":""}</tr></thead>
              <tbody>
                ${(t.schoolDocs.documents||[]).length===0?'<tr><td colspan="4"><div class="empty-hairline">No matching documents found.</div></td></tr>':t.schoolDocs.documents.map(r=>`
                    <tr>
                      <td>
                        <div class="stream-title">
                          <span class="tag">${a((r.ext||"").replace(".","").toUpperCase()||"FILE")}</span>
                          <span>${a(r.tocTitle||r.filename)}</span>
                          ${r.isDuplicateContent?'<span class="tag">DUP</span>':""}
                        </div>
                        <div class="band-meta" style="margin-top:2px;">${a(r.relPath)}</div>
                      </td>
                      <td>${a(r.courseBlock)}${r.inferredTag?`<div class="band-meta">${a(r.inferredTag)}</div>`:""}</td>
                      <td class="band-meta">${a(r.rootName)}</td>
                      ${n.canOpenFile||n.canMessageAlie?`<td><div class="stream-actions">
                              ${n.canOpenFile?`<button class="btn btn-sm" data-action="open-file" data-path="${a(r.absPath)}">Open</button>`:""}
                              ${n.canMessageAlie?`<button class="btn btn-sm btn-crimson" data-action="ask-dojo" data-topic="${a(r.tocTitle||r.filename)}">Dojo</button>`:""}
                            </div></td>`:""}
                    </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </section>
      `;return`
      <div class="monolith-page">
        <div class="sub-strip">
          <div class="sub-tabs" role="tablist">
            <button class="sub-tab ${t.schoolSubTab==="schedule"?"active":""}" data-action="school-subtab" data-sub="schedule">A // Schedule &amp; Deadlines</button>
            <button class="sub-tab ${t.schoolSubTab==="results"?"active":""}" data-action="school-subtab" data-sub="results">B // Competency Radar &amp; Results (${t.schoolResults.length})</button>
            <button class="sub-tab ${t.schoolSubTab==="docs"?"active":""}" data-action="school-subtab" data-sub="docs">C // Archive (${t.schoolDocs.totalCount})</button>
          </div>
          <span class="band-meta">WINDESHEIM HBO-ICT // BC1 26-27</span>
        </div>
        ${P}
      </div>
    `}function x(){let o=t.projects.map(e=>`<option value="${a(e.id)}">${a(e.name)}</option>`).join("");return`
      <div class="monolith-page">
        <div class="mono-split left-narrow">
          <section class="mono-col">
            <div class="band-header">
              <span class="band-kicker">${g("projects",{size:14})} 02.A // ACTIVE TRACKS (${t.projects.length})</span>
              <button class="btn btn-sm" data-action="discover-projects">Discover</button>
            </div>

            ${t.projects.length===0?'<div class="empty-hairline">No projects tracked.</div>':t.projects.map(e=>{let i=e.openTasks+e.doneTasks,s=t.editingProjectId===e.id,d=t.decisionProjectId===e.id;return`
                <div class="track-block">
                  <div class="band-header">
                    <div class="stream-title">
                      <span>${a(e.name)}</span>
                      <span class="tag tag-crimson">${a(e.priority)}</span>
                      <span class="tag tag-info">${a(e.status)}</span>
                    </div>
                    <div class="stream-actions">
                      <button class="btn btn-sm" data-action="toggle-edit-project" data-id="${a(e.id)}">${s?"Close":"Edit"}</button>
                      <button class="btn btn-sm" data-action="toggle-decision-form" data-id="${a(e.id)}">+ Decision</button>
                      ${n.canAttachContext?`<button class="btn btn-sm" data-action="attach-project" data-id="${a(e.id)}">${g("attach",{size:12})}</button>`:""}
                    </div>
                  </div>
                  <div class="stream-sub">
                    ${e.currentPhase?`<span>${a(e.currentPhase)}</span>`:""}
                    <span class="mono">${e.doneTasks}/${i} DONE</span>
                    <span class="mono">${e.decisions.length} DECISIONS</span>
                  </div>
                  ${i>0?Q(e.doneTasks,i,11):""}
                  ${e.nextStep?`<div class="next-callout"><strong>Next:</strong> ${a(e.nextStep)}</div>`:""}
                  ${e.blocker?`<div class="alert-strip danger" style="padding:7px 10px;"><span><strong>Blocker:</strong> ${a(e.blocker)}</span></div>`:""}
                  ${e.docs.length>0&&n.canOpenFile?`<div class="form-row">
                          <span class="band-meta">DOCS:</span>
                          ${e.docs.slice(0,4).map(u=>`<button class="btn btn-sm btn-ghost" data-action="open-file" data-path="${a(u)}">${g("file",{size:11})} ${a(u.split(/[\\/]/).pop())}</button>`).join("")}
                        </div>`:""}
                  ${e.decisions.length>0?`<div class="band-meta" style="font-family:var(--font-sans);color:var(--silver);"><strong style="color:var(--text);">Decision:</strong> ${a(e.decisions[0].decision)}</div>`:""}
                  ${d?`<div class="form-row" style="flex-direction:column;align-items:stretch;padding-top:6px;">
                          <input id="dec-title-${a(e.id)}" type="text" placeholder="Decision made..." />
                          <input id="dec-why-${a(e.id)}" type="text" placeholder="Rationale..." />
                          <div class="form-row">
                            <button class="btn btn-sm btn-primary" data-action="save-decision" data-id="${a(e.id)}">Record Decision</button>
                          </div>
                        </div>`:""}
                  ${s?`<div style="display:flex;flex-direction:column;gap:8px;padding-top:8px;border-top:1px solid var(--line-faint);">
                          <div class="form-row">
                            <select id="ep-status-${a(e.id)}">
                              ${["active","planned","paused","completed","archived"].map(u=>`<option value="${u}" ${e.status===u?"selected":""}>${u}</option>`).join("")}
                            </select>
                            <select id="ep-priority-${a(e.id)}">
                              ${["P1","P2","P3"].map(u=>`<option value="${u}" ${e.priority===u?"selected":""}>${u}</option>`).join("")}
                            </select>
                            <input id="ep-phase-${a(e.id)}" class="grow" type="text" placeholder="Phase" value="${a(e.currentPhase)}" />
                          </div>
                          <input id="ep-next-${a(e.id)}" type="text" placeholder="Next concrete step" value="${a(e.nextStep)}" />
                          <input id="ep-blocker-${a(e.id)}" type="text" placeholder="Blocker (empty if none)" value="${a(e.blocker)}" />
                          <div class="form-row" style="justify-content:space-between;">
                            <button class="btn btn-sm btn-primary" data-action="save-project" data-id="${a(e.id)}">Save</button>
                            <button class="btn btn-sm btn-danger" data-action="confirm-delete-project" data-id="${a(e.id)}" data-name="${a(e.name)}">Remove</button>
                          </div>
                        </div>`:""}
                </div>`}).join("")}
          </section>

          <section class="mono-col">
            <div class="band-header">
              <span class="band-kicker">${g("check",{size:14})} 02.B // MISSION QUEUE &amp; MODULES (${t.tasks.length})</span>
              <div class="stream-actions">
                <select id="filter-task-project" aria-label="Filter tasks by project">
                  <option value="">All projects</option>
                  ${t.projects.map(e=>`<option value="${a(e.id)}" ${t.taskFilter.projectId===e.id?"selected":""}>${a(e.name)}</option>`).join("")}
                </select>
                <label class="band-meta" style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;">
                  <input id="toggle-done-tasks" type="checkbox" ${t.taskFilter.includeDone?"checked":""} /> DONE
                </label>
              </div>
            </div>

            <div class="form-row">
              <input id="new-task-title" class="grow" type="text" placeholder="Add a concrete task or study milestone..." />
              <select id="new-task-priority" aria-label="Priority"><option value="P1">P1</option><option value="P2" selected>P2</option><option value="P3">P3</option></select>
              <select id="new-task-project" aria-label="Project"><option value="">No project</option>${o}</select>
            </div>
            <div class="form-row">
              <input id="new-task-due" type="date" aria-label="Optional due date" />
              <select id="new-task-recur" aria-label="Recurrence"><option value="">One-off</option><option value="daily">Daily</option><option value="weekdays">Weekdays</option><option value="weekly">Weekly</option></select>
              <button class="btn btn-primary" data-action="add-task">${g("plus",{size:13})} Queue Task</button>
            </div>

            <div class="stream-list">
              ${t.tasks.length===0?'<div class="empty-hairline">No tasks in this filter.</div>':t.tasks.map(e=>`
                  <div class="stream-row ${e.status==="in_progress"?"is-focus":""}">
                    <div class="stream-main">
                      <div class="stream-title" style="${e.status==="done"?"text-decoration:line-through;opacity:0.55;":""}">
                        <span class="tag ${e.priority==="P1"?"tag-crimson":e.priority==="P2"?"tag-info":""}">${a(e.priority)}</span>
                        ${e.status==="in_progress"?'<span class="tag tag-warn">Working On</span>':""}
                        <span>${a(e.title)}</span>
                      </div>
                      <div class="stream-sub">
                        <span class="mono">${a(e.dueIso?U(e.dueIso):e.deadlineLabel||"Self-paced")}</span>
                        ${e.projectId?`<span class="tag">${a(e.projectId)}</span>`:""}
                        ${e.recurrenceRule?`<span class="tag">Recurs: ${a(e.recurrenceRule)}</span>`:""}
                      </div>
                      ${e.notes?`<div class="band-meta" style="margin-top:4px;font-family:var(--font-sans);">${a(e.notes.slice(0,150))}${e.notes.length>150?"\u2026":""}</div>`:""}
                    </div>
                    <div class="stream-actions">
                      ${e.status!=="done"?`<button class="btn btn-sm btn-crimson" data-action="complete-task" data-id="${e.id}">${g("check",{size:12})} Done</button>`:""}
                      <button class="btn btn-sm btn-ghost" data-action="confirm-delete-task" data-id="${e.id}" data-title="${a(e.title)}" aria-label="Delete task">${g("trash",{size:13})}</button>
                    </div>
                  </div>`).join("")}
            </div>
          </section>
        </div>
      </div>
    `}function S(){let o=[{key:"In Repair",label:"IN REPAIR // PRIORITY FOCUS",cls:"tag-warn"},{key:"Blind Spots",label:"BLIND SPOTS // QUEUED",cls:"tag-danger"},{key:"Verified",label:"VERIFIED MASTERY",cls:"tag-ok"}],e=t.mastery.filter(i=>i.state==="Verified").length;return`
      <div class="monolith-page">
        <div class="mono-split even">
          <section class="mono-col">
            <div class="band-header">
              <span class="band-kicker">${g("vault",{size:14})} 03.A // KNOWLEDGE VAULT (${t.notes.length})</span>
              <button class="btn btn-sm btn-primary" data-action="toggle-note-composer">${t.showNoteComposer?"Close":"+ New Note"}</button>
            </div>
            <div class="form-row">
              <input id="vault-search" class="grow" type="text" placeholder="Full-text search notes (FTS5)..." value="${a(t.noteQuery)}" />
              <button class="btn" data-action="search-notes">${g("search",{size:13})} Search</button>
            </div>
            ${t.showNoteComposer?`<div class="track-block" style="border-top:1px solid var(--crimson-line);padding-top:12px;">
                    <div class="form-row">
                      <input id="note-title" class="grow" type="text" placeholder="Note title..." />
                      <input id="note-tags" type="text" placeholder="tags (comma-separated)" />
                    </div>
                    <textarea id="note-body" placeholder="Markdown notes, troubleshooting discoveries, summaries..."></textarea>
                    <div class="form-row">
                      <button class="btn btn-sm btn-primary" data-action="add-note">Save Entry</button>
                    </div>
                  </div>`:""}
            <div class="stream-list">
              ${t.notes.length===0?'<div class="empty-hairline">No knowledge entries match this query.</div>':t.notes.map(i=>{let s=t.expandedNoteIds.has(i.id),d=s||i.bodyMd.length<=260?i.bodyMd:`${i.bodyMd.slice(0,260)}\u2026`;return`
                  <div class="stream-row" style="flex-direction:column;">
                    <div class="band-header" style="width:100%;">
                      <div class="stream-title">${a(i.title)}</div>
                      <div class="stream-actions">
                        ${i.bodyMd.length>260?`<button class="btn btn-sm btn-ghost" data-action="toggle-note-expand" data-id="${i.id}">${s?"Collapse":"Read Full"}</button>`:""}
                        ${n.canAttachContext?`<button class="btn btn-sm" data-action="attach-note" data-id="${i.id}">${g("attach",{size:12})}</button>`:""}
                        <button class="btn btn-sm btn-ghost" data-action="confirm-delete-note" data-id="${i.id}" data-title="${a(i.title)}" aria-label="Delete note">${g("trash",{size:13})}</button>
                      </div>
                    </div>
                    <div class="stream-sub">
                      ${(i.tags||[]).map(u=>`<span class="tag">${a(u)}</span>`).join("")}
                      <span class="mono">${a(U(i.updatedAt))}</span>
                    </div>
                    <div class="note-body">${a(d)}</div>
                  </div>`}).join("")}
            </div>
          </section>

          <section class="mono-col">
            <div class="band-header">
              <span class="band-kicker">${g("spark",{size:14})} 03.B // STUDY DOJO MASTERY (${e}/${t.mastery.length})</span>
              <button class="btn btn-sm" data-action="toggle-mastery-form">${t.showMasteryForm?"Close":"+ Track Topic"}</button>
            </div>
            ${Q(e,t.mastery.length,Math.min(t.mastery.length||9,12))}
            ${t.showMasteryForm?`<div class="track-block" style="border-top:1px solid var(--crimson-line);padding-top:12px;">
                    <div class="form-row">
                      <input id="m-topic" class="grow" type="text" placeholder="Topic name..." />
                      <input id="m-course" type="text" placeholder="Course / Track" />
                    </div>
                    <div class="form-row">
                      <select id="m-state">
                        <option value="Blind Spots">Blind Spots</option>
                        <option value="In Repair">In Repair</option>
                        <option value="Verified">Verified (requires evidence)</option>
                      </select>
                      <input id="m-evidence" class="grow" type="text" placeholder="Concrete evidence of independent mastery..." />
                    </div>
                    <div class="form-row">
                      <button class="btn btn-sm btn-primary" data-action="save-mastery">Save Mastery</button>
                    </div>
                  </div>`:""}
            ${o.map(i=>{let s=t.mastery.filter(d=>d.state===i.key);return s.length===0?"":`
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <div class="band-meta" style="margin-bottom:4px;">${a(i.label)} (${s.length})</div>
                    <div class="stream-list">
                      ${s.map(d=>`
                        <div class="stream-row">
                          <div class="stream-main">
                            <div class="stream-title"><span class="tag ${i.cls}">${a(d.state)}</span> ${a(d.topic)}</div>
                            <div class="stream-sub">
                              ${d.course?`<span>${a(d.course)}</span>`:""}
                              ${d.evidenceNotes?`<span>${a(d.evidenceNotes)}</span>`:""}
                            </div>
                          </div>
                          ${n.canMessageAlie?`<button class="btn btn-sm btn-crimson" data-action="ask-dojo" data-topic="${a(d.topic)}">Practice</button>`:""}
                        </div>`).join("")}
                    </div>
                  </div>`}).join("")||'<div class="empty-hairline">No Study Dojo topics tracked yet.</div>'}
          </section>
        </div>
      </div>
    `}function L(){let o=t.syncStatus;return o?`
      <div class="monolith-page">
        <div class="mono-split even" style="border-bottom:1px solid var(--line);">
          <section class="mono-col">
            <div class="band-header">
              <span class="band-kicker">${g("shield",{size:14})} 04.A // ALIE SIGNAL &amp; TIMETABLE SECRET</span>
              <span class="tag ${o.timetableSecret?.configured?"tag-ok":"tag-warn"}">${o.timetableSecret?.configured?"Configured":"Unconfigured"}</span>
            </div>
            <canvas id="telemetryWaveform" class="waveform-canvas" aria-hidden="true"></canvas>
            <div class="band-meta" style="font-family:var(--font-sans);">
              Saved strictly inside owner-only <code>secrets.json</code> (outside Git and never exposed to LLM context).
              ${o.timetableSecret?.maskedUrl?`<div class="mono" style="margin-top:6px;color:var(--text);word-break:break-all;">${a(o.timetableSecret.maskedUrl)}</div>`:""}
            </div>
            <div class="form-row">
              <input id="secret-ical-url" class="grow" type="password" placeholder="Update Windesheim HTTPS iCal URL..." />
              <button class="btn btn-primary" data-action="save-ical-url">Save Secret</button>
            </div>
            <div class="form-row">
              <button class="btn btn-crimson" data-action="sync-timetable" ${t.syncing?"disabled":""}>${g("sync",{size:12})} Sync Timetable</button>
              <button class="btn" data-action="scan-school">${g("file",{size:12})} Scan School Docs</button>
              ${n.canLogout?`<button class="btn btn-danger" data-action="logout">${g("logout",{size:12})} Sign Out</button>`:""}
            </div>
          </section>

          <section class="mono-col">
            <div class="band-header">
              <span class="band-kicker">${g("backup",{size:14})} 04.B // VERIFIED BACKUPS &amp; SNAPSHOTS</span>
              <span class="band-meta">${(o.backups||[]).length} RETAINED</span>
            </div>
            <div class="band-meta" style="font-family:var(--font-sans);">
              Online SQLite snapshots pass <code>PRAGMA integrity_check</code> and strictly exclude <code>secrets.json</code>.
            </div>
            <div class="form-row">
              <button class="btn btn-primary" data-action="create-backup">${g("backup",{size:12})} Create Backup</button>
              <button class="btn" data-action="export-snapshot">${g("export",{size:12})} Export JSON + MD</button>
            </div>
            <div class="stream-list">
              ${(o.backups||[]).length===0?'<div class="empty-hairline">No backups created yet.</div>':o.backups.slice(0,5).map(e=>`
                  <div class="stream-row">
                    <div class="stream-main">
                      <div class="stream-title mono" style="font-size:11.5px;">${a(e.filename)}</div>
                      <div class="stream-sub"><span>${(e.sizeBytes/1024).toFixed(1)} KB</span><span class="mono">${a(U(e.createdAt))}</span></div>
                    </div>
                    <span class="tag tag-ok">Verified</span>
                  </div>`).join("")}
            </div>
          </section>
        </div>

        <section class="mono-band">
          <div class="band-header">
            <span class="band-kicker">${g("sync",{size:14})} 04.C // SYNCHRONIZATION AUDIT LEDGER</span>
            <span class="band-meta">${(o.recentRuns||[]).length} RECORDED RUNS</span>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Source</th><th>Status</th><th>Delta (+ / ~ / -)</th><th>Finished</th><th>Detail</th></tr></thead>
              <tbody>
                ${(o.recentRuns||[]).length===0?'<tr><td colspan="5"><div class="empty-hairline">No synchronization runs logged yet.</div></td></tr>':o.recentRuns.map(e=>`
                    <tr>
                      <td class="mono"><strong>${a(e.source)}</strong></td>
                      <td><span class="tag ${_(e.status)}">${a(e.status)}</span></td>
                      <td class="mono">+${e.addedCount} / ~${e.updatedCount} / -${e.removedCount}</td>
                      <td class="mono">${a(U(e.finishedAt))}</td>
                      <td style="color:var(--silver);">${a(e.errorMessage||(e.httpStatus?`HTTP ${e.httpStatus}`:"OK"))}</td>
                    </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    `:'<div class="mono-band"><div class="empty-hairline">Loading system telemetry...</div></div>'}function B(){return`
      <div class="login-gate">
        <div class="login-panel">
          <canvas id="loginCoreCanvas" style="width:170px;height:170px;display:block;"></canvas>
          <h1>POLARIS</h1>
          <div class="band-meta">ALIE // PRIVATE COMMAND OPERATING SYSTEM</div>
          ${t.loginError?`<div class="alert-strip danger" style="width:100%;padding:8px 10px;"><span>${a(t.loginError)}</span></div>`:""}
          <div style="width:100%;display:flex;flex-direction:column;gap:8px;margin-top:6px;text-align:left;">
            <label for="login-token" class="band-meta">SERVER ACCESS TOKEN</label>
            <div class="form-row">
              <input id="login-token" class="grow" type="${t.showToken?"text":"password"}" placeholder="Paste access token..." autocomplete="current-password" />
              <button class="btn" type="button" data-action="toggle-show-token" aria-label="Toggle visibility">${g("eye",{size:14})}</button>
            </div>
            <button class="btn btn-primary" style="width:100%;min-height:38px;" data-action="login">${g("shield",{size:14})} Authenticate Device</button>
            <div class="band-meta" style="text-align:center;font-family:var(--font-sans);">Paired once via 30-day HttpOnly session cookie.</div>
          </div>
        </div>
      </div>
    `}function F(){if(!t.confirmModal)return"";let o=t.confirmModal;return`
      <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-heading">
        <div class="modal-box">
          <h3 id="modal-heading" class="modal-title">${g("alert",{size:16})} ${a(o.title)}</h3>
          <p class="modal-desc">${a(o.desc)}</p>
          <div class="modal-actions">
            <button class="btn btn-ghost" data-action="modal-cancel">Cancel</button>
            <button class="btn ${o.danger?"btn-danger":"btn-primary"}" data-action="modal-confirm">${a(o.confirmLabel)}</button>
          </div>
        </div>
      </div>
    `}function R(){h(),h=()=>{};let o=E(),e=document.getElementById("orbitCoreCanvas");if(e){h=K(e,{status:o,interactive:!0,onPulse:()=>{let d=document.getElementById("home-cmd-input");d&&d.focus()}});return}let i=document.getElementById("loginCoreCanvas");if(i){h=K(i,{status:"nominal",interactive:!1});return}let s=document.getElementById("telemetryWaveform");s&&(h=J(s,{status:o}))}function b(){if(h(),h=()=>{},t.checkingAuth){l.innerHTML='<div class="login-gate"><div style="display:flex;flex-direction:column;align-items:center;gap:12px;"><canvas id="loginCoreCanvas" style="width:150px;height:150px;"></canvas><div class="band-meta">ESTABLISHING LINK TO POLARIS...</div></div></div>',R();return}if(t.requiresAuth&&!t.authenticated){l.innerHTML=B(),R();return}let o=[{id:"home",idx:"00",label:"Core",short:"Core",ico:"spark",badge:null},{id:"school",idx:"01",label:"School",short:"School",ico:"school",badge:null},{id:"projects",idx:"02",label:"Execution",short:"Exec",ico:"projects",badge:t.dashboard?.counts?.openTasks??null},{id:"vault",idx:"03",label:"Vault",short:"Vault",ico:"vault",badge:t.dashboard?.counts?.notes??null},{id:"sync",idx:"04",label:"Telemetry",short:"Sync",ico:"sync",badge:null}],e=E(),i=e==="error"?"":e==="attention"?"warn":"ok",s=e==="syncing"?"SYNCING":e==="error"?"ERROR":e==="attention"?"STALE":"NOMINAL",d="";t.tab==="home"?d=v():t.tab==="school"?d=$():t.tab==="projects"?d=x():t.tab==="vault"?d=S():t.tab==="sync"&&(d=L()),l.innerHTML=`
      <div class="os-frame">
        <header class="top-strip">
          <button class="strip-brand" data-action="go-tab" data-tab="home" title="Return to Sovereign Orbit">
            <span class="pulse-dot ${i}"></span>
            <span>POLARIS</span>
            <span class="sep">// ALIE</span>
          </button>

          <nav class="top-nav" aria-label="Primary modules">
            ${o.map(u=>`
              <button class="top-nav-btn ${t.tab===u.id?"active":""}" data-action="go-tab" data-tab="${u.id}">
                <span class="idx">${u.idx}</span>
                <span>${u.label}</span>
                ${u.badge!==null&&u.badge!==void 0?`<span class="cnt">${u.badge}</span>`:""}
              </button>`).join("")}
          </nav>

          <div class="strip-right">
            <span class="live-clock-text" id="liveAmsterdamClock">${a(et())}</span>
            <span class="live-status-pill"><span class="pulse-dot ${i}"></span>${s}</span>
            <button class="btn btn-sm btn-ghost" data-action="refresh" ${t.loading?"disabled":""} title="Refresh data" aria-label="Refresh">${g("sync",{size:13})}</button>
          </div>
        </header>

        <main class="os-stage">${d}</main>
      </div>

      <nav class="mobile-dock" aria-label="Mobile navigation">
        ${o.map(u=>`
          <button class="dock-btn ${t.tab===u.id?"active":""}" data-action="go-tab" data-tab="${u.id}">
            ${g(u.ico,{size:17})}
            <span>${u.short}</span>
          </button>`).join("")}
      </nav>

      ${F()}
      <div id="polaris-toast-slot">${t.toast?`<div class="toast is-${t.toast.kind}" role="status">
              ${g(t.toast.kind==="error"?"alert":t.toast.kind==="ok"?"check":"spark",{size:14})}
              <span>${a(t.toast.message)}</span>
            </div>`:""}</div>
    `,R()}setInterval(()=>{let o=document.getElementById("liveAmsterdamClock");o&&(o.textContent=et())},3e4);async function C(){let o=document.getElementById("login-token")?.value?.trim();if(!o){t.loginError="Enter your server access token.",b();return}t.loginError="";try{await n.login(o),t.authenticated=!0,await p("home")}catch(e){t.loginError=e.message,b()}}return l.addEventListener("click",async o=>{let e=o.target.closest("[data-action]");if(!e)return;let i=e.dataset.action;try{if(i==="toggle-show-token"){t.showToken=!t.showToken;let s=document.getElementById("login-token")?.value||"";b();let d=document.getElementById("login-token");d&&(d.value=s)}else if(i==="login")await C();else if(i==="logout")await n.logout(),t.authenticated=!1,b();else if(i==="modal-cancel")t.confirmModal=null,b();else if(i==="modal-confirm"){let s=t.confirmModal?.onConfirm;t.confirmModal=null,b(),s&&await s()}else if(i==="close-cmd-results")t.cmdResults=null,b();else if(i==="run-cmd"){let s=document.getElementById("home-cmd-input")?.value||"";await M(s)}else if(i==="go-tab")t.tab=e.dataset.tab,t.cmdResults=null,await p(t.tab);else if(i==="school-subtab")t.schoolSubTab=e.dataset.sub,b();else if(i==="select-km")t.selectedKmCode=e.dataset.code,b();else if(i==="go-school-results")t.tab="school",t.schoolSubTab="results",await p("school");else if(i==="open-python-course")t.tab="projects",t.taskFilter.projectId="python",await p("projects");else if(i==="refresh")await p(t.tab);else if(i==="sync-timetable"){t.syncing=!0,b();try{let s=await n.syncTimetable();m(s.ok?`Synced ${s.totalParsed} timetable events.`:s.error||"Timetable sync failed.",s.ok?"ok":"error")}finally{t.syncing=!1}await p(t.tab)}else if(i==="scan-school"){t.syncing=!0,b();try{let s=await n.scanSchoolDocs();m(`Indexed ${s.totalIndexed} school docs (${s.deadlinesImported} deadlines).`,"ok")}finally{t.syncing=!1}await p(t.tab)}else if(i==="filter-school")t.schoolFilter.query=document.getElementById("school-search-input")?.value||"",t.schoolFilter.courseBlock=document.getElementById("school-block-select")?.value||"",await p("school");else if(i==="open-file")n.openFile&&await n.openFile(e.dataset.path,m);else if(i==="edit-prep")t.editingEventUid=t.editingEventUid===e.dataset.uid?null:e.dataset.uid,b();else if(i==="save-prep"){let s=e.dataset.uid,d=document.getElementById("prep-note-input")?.value??"";await n.updateEventNotes(s,d),t.editingEventUid=null,m("Saved class prep note.","ok"),await p("school")}else if(i==="discover-projects"){let s=await n.discoverProjects();m(`Workspace scan complete (${s.discovered} checked, +${s.added} new).`,"ok"),await p("projects")}else if(i==="toggle-edit-project")t.editingProjectId=t.editingProjectId===e.dataset.id?null:e.dataset.id,t.decisionProjectId=null,b();else if(i==="toggle-decision-form")t.decisionProjectId=t.decisionProjectId===e.dataset.id?null:e.dataset.id,t.editingProjectId=null,b();else if(i==="save-decision"){let s=e.dataset.id,d=document.getElementById(`dec-title-${s}`)?.value?.trim(),u=document.getElementById(`dec-why-${s}`)?.value?.trim()||"";if(!d)return m("Enter a decision summary first.","error");await n.logDecision({projectId:s,decision:d,rationale:u}),t.decisionProjectId=null,m("Decision logged.","ok"),await p("projects")}else if(i==="save-project"){let s=e.dataset.id;await n.upsertProject({id:s,status:document.getElementById(`ep-status-${s}`)?.value,priority:document.getElementById(`ep-priority-${s}`)?.value,currentPhase:document.getElementById(`ep-phase-${s}`)?.value,nextStep:document.getElementById(`ep-next-${s}`)?.value,blocker:document.getElementById(`ep-blocker-${s}`)?.value}),t.editingProjectId=null,m("Project updated.","ok"),await p("projects")}else if(i==="confirm-delete-project"){let s=e.dataset.id,d=e.dataset.name;y({title:`Remove "${d}" from POLARIS`,desc:"Removes this project from POLARIS tracking and ignores it on future workspace discovery. Files on disk are untouched.",confirmLabel:"Remove",danger:!0,onConfirm:async()=>{await n.deleteProject(s),t.editingProjectId=null,m(`Removed "${d}".`,"ok"),await p("projects")}})}else if(i==="add-task"){let s=document.getElementById("new-task-title")?.value?.trim();if(!s)return m("Enter a task title first.","error");let d=document.getElementById("new-task-due")?.value||"";await n.upsertTask({title:s,priority:document.getElementById("new-task-priority")?.value||"P2",projectId:document.getElementById("new-task-project")?.value||null,dueIso:d?`${d}T17:00:00+01:00`:null,recurrenceRule:document.getElementById("new-task-recur")?.value||""}),m("Task queued.","ok"),await p("projects")}else if(i==="complete-task"){let s=await n.completeTask(Number(e.dataset.id));m(s.nextRecurringTask?"Done \u2014 next recurring task scheduled.":"Marked done.","ok"),await p(t.tab)}else if(i==="confirm-delete-task"){let s=Number(e.dataset.id),d=e.dataset.title;y({title:"Delete Task",desc:`Permanently delete "${d}"?`,confirmLabel:"Delete",danger:!0,onConfirm:async()=>{await n.deleteTask(s),m("Task deleted.","ok"),await p("projects")}})}else if(i==="toggle-note-composer")t.showNoteComposer=!t.showNoteComposer,b();else if(i==="toggle-mastery-form")t.showMasteryForm=!t.showMasteryForm,b();else if(i==="toggle-note-expand"){let s=Number(e.dataset.id);t.expandedNoteIds.has(s)?t.expandedNoteIds.delete(s):t.expandedNoteIds.add(s),b()}else if(i==="search-notes")t.noteQuery=document.getElementById("vault-search")?.value||"",await p("vault");else if(i==="add-note"){let s=document.getElementById("note-title")?.value?.trim(),d=document.getElementById("note-body")?.value||"",u=document.getElementById("note-tags")?.value||"";if(!s)return m("Enter a note title first.","error");let T=u.split(",").map(N=>N.trim()).filter(Boolean);await n.upsertNote({title:s,bodyMd:d,tags:T}),t.showNoteComposer=!1,m("Saved to Knowledge Vault.","ok"),await p("vault")}else if(i==="confirm-delete-note"){let s=Number(e.dataset.id),d=e.dataset.title;y({title:"Delete Knowledge Note",desc:`Permanently delete "${d}"?`,confirmLabel:"Delete",danger:!0,onConfirm:async()=>{await n.deleteNote(s),m("Note deleted.","ok"),await p("vault")}})}else if(i==="save-mastery"){let s=document.getElementById("m-topic")?.value?.trim(),d=document.getElementById("m-course")?.value?.trim()||"",u=document.getElementById("m-state")?.value||"Blind Spots",T=document.getElementById("m-evidence")?.value?.trim()||"";if(!s)return m("Enter a topic first.","error");await n.upsertMastery({topic:s,course:d,state:u,evidenceNotes:T}),t.showMasteryForm=!1,m(`Saved mastery: ${s} (${u}).`,"ok"),await p("vault")}else if(i==="save-ical-url"){let s=document.getElementById("secret-ical-url")?.value?.trim();if(!s)return m("Paste your HTTPS Windesheim iCal URL first.","error");await n.setTimetableUrl(s),m("Saved timetable secret.","ok"),await p("sync")}else if(i==="create-backup"){let s=await n.createBackup();m(`Verified backup: ${s.filename}`,"ok"),await p("sync")}else if(i==="export-snapshot"){let s=await n.exportSnapshot();m(`Exported snapshot (${s.counts.tasks} tasks, ${s.counts.notes} notes).`,"ok"),await p("sync")}else if(i==="ask-briefing"&&n.askAlie)await n.askAlie("ALIE, give me a concise POLARIS briefing: active Datapunt focus, upcoming post-holiday Windesheim classes, Python progress, and the single highest-value next step.",m);else if(i==="ask-dojo"&&n.askAlie)await n.askAlie(`ALIE, start an AI Study Dojo session on "${e.dataset.topic}". Check my POLARIS mastery status and relevant school materials first.`,m);else if(i==="attach-project"&&n.attachContext){let s=await n.getProject(e.dataset.id);s.project&&await n.attachContext(`Project: ${s.project.name}`,JSON.stringify(s.project,null,2),m)}else if(i==="attach-note"&&n.attachContext){let s=t.notes.find(d=>d.id===Number(e.dataset.id));s&&await n.attachContext(`Note: ${s.title}`,`# ${s.title}

${s.bodyMd}`,m)}}catch(s){m(s.message,"error")}}),l.addEventListener("input",o=>{o.target.id==="home-cmd-input"&&(t.cmdInput=o.target.value)}),l.addEventListener("change",async o=>{o.target.id==="toggle-done-tasks"?(t.taskFilter.includeDone=o.target.checked,await p("projects")):o.target.id==="filter-task-project"?(t.taskFilter.projectId=o.target.value,await p("projects")):o.target.id==="toggle-holidays"?(t.showHolidays=o.target.checked,await p("school")):o.target.id==="toggle-done-deadlines"?(t.showCompletedDeadlines=o.target.checked,b()):o.target.id==="results-block-filter"&&(t.resultsBlockFilter=o.target.value,b())}),l.addEventListener("keydown",async o=>{if(o.key==="Escape"){t.confirmModal?(t.confirmModal=null,b()):t.cmdResults&&(t.cmdResults=null,b());return}o.key==="Enter"&&(o.target.id==="login-token"?(o.preventDefault(),await C()):o.target.id==="home-cmd-input"?(o.preventDefault(),await M(o.target.value)):o.target.id==="school-search-input"?(o.preventDefault(),t.schoolFilter.query=o.target.value,t.schoolFilter.courseBlock=document.getElementById("school-block-select")?.value||"",await p("school")):o.target.id==="vault-search"?(o.preventDefault(),t.noteQuery=o.target.value,await p("vault")):o.target.id==="new-task-title"&&(o.preventDefault(),l.querySelector('[data-action="add-task"]')?.click()))}),{state:t,render:b,loadTabData:p,setAuthState({authenticated:o,checkingAuth:e=!1}){t.authenticated=o,t.checkingAuth=e,b()},applyExternalDashboard(o,e){t.dashboard=o,e&&(t.tab=e),t.loading=!1,b(),t.tab==="home"?A():p(t.tab)}}}var ct=document.getElementById("root"),Z=null;async function w(l,{method:n="GET",query:h=null,body:t=null}={}){let c=l;if(h){let A=new URLSearchParams;for(let[M,v]of Object.entries(h))v!=null&&v!==""&&A.set(M,String(v));let p=A.toString();p&&(c+=`?${p}`)}let m={method:n,credentials:"same-origin",headers:{}};t!==null&&(m.headers["Content-Type"]="application/json",m.body=JSON.stringify(t));let y=await fetch(c,m),E=await y.json().catch(()=>({}));if(y.status===401&&l!=="/api/auth/login")throw Z&&Z.setAuthState({authenticated:!1,checkingAuth:!1}),new Error(E.error||"Session expired. Sign in again.");if(!y.ok)throw new Error(E.error||`Request failed (HTTP ${y.status})`);return E}var rt={requiresAuth:!0,canMessageAlie:!1,canAttachContext:!1,canOpenFile:!1,canLogout:!0,modeLabel:"WEB // PWA",login:l=>w("/api/auth/login",{method:"POST",body:{token:l}}),logout:()=>w("/api/auth/logout",{method:"POST"}),getDashboard:l=>w("/api/dashboard",{query:{tab:l}}),getSchedule:l=>w("/api/schedule",{query:l}),syncTimetable:()=>w("/api/sync/timetable",{method:"POST"}),updateEventNotes:(l,n)=>w(`/api/schedule/${encodeURIComponent(l)}/notes`,{method:"PATCH",body:{notes:n}}),scanSchoolDocs:()=>w("/api/sync/school-docs",{method:"POST"}),searchSchoolDocs:l=>w("/api/school/docs",{query:l}),listResults:l=>w("/api/school/results",{query:l}),listProjects:l=>w("/api/projects",{query:l}),getProject:l=>w(`/api/projects/${encodeURIComponent(l)}`),discoverProjects:()=>w("/api/projects/discover",{method:"POST"}),upsertProject:l=>w("/api/projects",{method:"POST",body:l}),deleteProject:l=>w(`/api/projects/${encodeURIComponent(l)}`,{method:"DELETE",query:{ignoreFutureDiscovery:"true"}}),logDecision:l=>w(`/api/projects/${encodeURIComponent(l.projectId)}/decisions`,{method:"POST",body:l}),listTasks:l=>w("/api/tasks",{query:l}),upsertTask:l=>w("/api/tasks",{method:"POST",body:l}),completeTask:l=>w(`/api/tasks/${l}/complete`,{method:"POST"}),deleteTask:l=>w(`/api/tasks/${l}`,{method:"DELETE"}),searchNotes:l=>w("/api/vault/notes",{query:l}),upsertNote:l=>w("/api/vault/notes",{method:"POST",body:l}),deleteNote:l=>w(`/api/vault/notes/${l}`,{method:"DELETE"}),listMastery:l=>w("/api/vault/mastery",{query:l}),upsertMastery:l=>w("/api/vault/mastery",{method:"POST",body:l}),getSyncStatus:l=>w("/api/sync/status",{query:l}),setTimetableUrl:l=>w("/api/system/timetable-url",{method:"POST",body:{url:l}}),createBackup:()=>w("/api/system/backup",{method:"POST",body:{}}),exportSnapshot:()=>w("/api/system/export",{method:"POST"})},W=st({root:ct,bridge:rt});Z=W;async function dt(){document.documentElement.dataset.theme="dark",W.render();try{let n=await(await fetch("/api/ping",{credentials:"same-origin"})).json();W.setAuthState({authenticated:!!n.authenticated,checkingAuth:!1}),n.authenticated&&await W.loadTabData("home")}catch{W.setAuthState({authenticated:!1,checkingAuth:!1})}}dt();
