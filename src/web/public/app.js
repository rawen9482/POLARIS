var q=()=>typeof window<"u"&&window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;function J(l,{status:n="nominal",interactive:g=!0,onPulse:e=null}={}){if(!l)return()=>{};let c=l.getContext("2d");if(!c)return()=>{};let h=0,k=0,x=0,L=0,u=0,w=0,v=!1,y=()=>document.documentElement.dataset.theme==="light";function $(){let D=l.getBoundingClientRect(),C=Math.max(Math.min(D.width||300,D.height||300),140),P=Math.min(window.devicePixelRatio||1,2);return l.width=Math.round(C*P),l.height=Math.round(C*P),c.setTransform(P,0,0,P,0,0),C}let M=$();function j(){v||(M=$(),q()&&R(performance.now()))}function B(D){if(!g)return;let C=l.getBoundingClientRect();if(!C.width||!C.height)return;let P=((D.clientX-C.left)/C.width-.5)*2,N=((D.clientY-C.top)/C.height-.5)*2;x=Math.max(-1,Math.min(1,P))*8,L=Math.max(-1,Math.min(1,N))*8}function V(){x=0,L=0}function O(){k=1,e&&e(),q()&&R(performance.now())}g&&(l.addEventListener("pointermove",B),l.addEventListener("pointerleave",V),l.addEventListener("click",O)),window.addEventListener("resize",j);function R(D){if(v)return;let C=y(),P=M/2,N=M/2,b=M*.44;u+=(x-u)*.08,w+=(L-w)*.08,k*=.92,c.clearRect(0,0,M,M);let H=n==="attention"?"#f59e0b":"#ff2a55",i=n==="attention"?"245, 158, 11":"225, 29, 72",t=C?"15, 23, 42":"241, 245, 249",a=n==="syncing"?4.8:n==="error"?2.2:1,o=c.createRadialGradient(P+u*.6,N+w*.6,b*.06,P,N,b*1.12);if(o.addColorStop(0,`rgba(${i}, ${(C?.22:.36)+k*.3})`),o.addColorStop(.38,`rgba(${i}, ${C?.07:.12})`),o.addColorStop(1,`rgba(${i}, 0)`),c.fillStyle=o,c.beginPath(),c.arc(P,N,b*1.12,0,Math.PI*2),c.fill(),k>.03){let A=b*(.28+(1-k)*.78);c.strokeStyle=`rgba(${i}, ${k*.75})`,c.lineWidth=1.6,c.beginPath(),c.arc(P,N,A,0,Math.PI*2),c.stroke()}c.save(),c.translate(P+u*.25,N+w*.25),c.rotate(D*14e-5*a);let d=72;for(let A=0;A<d;A+=1){let r=A/d*Math.PI*2,f=A%6===0;c.strokeStyle=`rgba(${t}, ${f?.28:.09})`,c.lineWidth=f?1.25:.75,c.beginPath(),c.moveTo(Math.cos(r)*(b*.91),Math.sin(r)*(b*.91)),c.lineTo(Math.cos(r)*(b*(f?.99:.95)),Math.sin(r)*(b*(f?.99:.95))),c.stroke()}c.strokeStyle=H,c.lineWidth=2,c.lineCap="round",c.beginPath(),c.arc(0,0,b*.85,-.5,1.05),c.stroke(),c.strokeStyle=`rgba(${t}, 0.22)`,c.lineWidth=1,c.beginPath(),c.arc(0,0,b*.85,Math.PI-.3,Math.PI+.75),c.stroke(),c.restore(),c.save(),c.translate(P+u*.5,N+w*.5),c.rotate(-D*28e-5*a),c.setLineDash([3,7]),c.strokeStyle=`rgba(${t}, 0.2)`,c.lineWidth=1,c.beginPath(),c.arc(0,0,b*.65,0,Math.PI*2),c.stroke(),c.setLineDash([]),c.strokeStyle=`rgba(${i}, 0.82)`,c.lineWidth=1.6,c.beginPath(),c.arc(0,0,b*.65,.4,2.15),c.stroke();let p=Math.cos(2.15)*(b*.65),I=Math.sin(2.15)*(b*.65);c.fillStyle=H,c.beginPath(),c.arc(p,I,3.2,0,Math.PI*2),c.fill(),c.restore();let T=1+Math.sin(D*.002)*.035+k*.12;c.save(),c.translate(P+u*.85,N+w*.85),c.scale(T,T),c.rotate(D*42e-5*a),c.strokeStyle=`rgba(${i}, 0.45)`,c.lineWidth=1,c.beginPath(),c.arc(0,0,b*.44,0,Math.PI*2),c.stroke(),c.fillStyle=`rgba(${i}, ${C?.14:.19})`,c.strokeStyle=`rgba(${i}, 0.85)`,c.lineWidth=1.25,c.beginPath();for(let A=0;A<8;A+=1){let r=A/8*Math.PI*2,f=A%2===0?b*.42:b*.14;A===0?c.moveTo(Math.cos(r)*f,Math.sin(r)*f):c.lineTo(Math.cos(r)*f,Math.sin(r)*f)}c.closePath(),c.fill(),c.stroke(),c.restore(),c.save(),c.translate(P+u,N+w),c.fillStyle=C?"#ffffff":"#050609",c.strokeStyle=H,c.lineWidth=2,c.beginPath(),c.arc(0,0,b*.11,0,Math.PI*2),c.fill(),c.stroke(),c.fillStyle=H,c.beginPath(),c.arc(0,0,b*.044+k*3,0,Math.PI*2),c.fill(),c.restore(),q()||(h=requestAnimationFrame(R))}return R(performance.now()),()=>{v=!0,cancelAnimationFrame(h),window.removeEventListener("resize",j),g&&(l.removeEventListener("pointermove",B),l.removeEventListener("pointerleave",V),l.removeEventListener("click",O))}}function le(l,{status:n="nominal"}={}){if(!l)return()=>{};let g=l.getContext("2d");if(!g)return()=>{};let e=0,c=!1,h=()=>document.documentElement.dataset.theme==="light";function k(){let w=l.getBoundingClientRect(),v=Math.max(w.width||360,200),y=Math.max(w.height||86,68),$=Math.min(window.devicePixelRatio||1,2);return l.width=Math.round(v*$),l.height=Math.round(y*$),g.setTransform($,0,0,$,0,0),{w:v,h:y}}let x=k();function L(){c||(x=k(),q()&&u(performance.now()))}window.addEventListener("resize",L);function u(w){if(c)return;let{w:v,h:y}=x,$=y/2,M=h();g.clearRect(0,0,v,y);let j=n==="attention"?"245, 158, 11":"225, 29, 72",B=n==="attention"?"rgba(245, 158, 11, 0.92)":"rgba(255, 42, 85, 0.92)";g.strokeStyle=M?"rgba(15, 23, 42, 0.12)":"rgba(255, 255, 255, 0.08)",g.lineWidth=1,g.beginPath(),g.moveTo(0,$),g.lineTo(v,$),g.stroke();let V=[{amp:y*.34,freq:.017,speed:.0014,color:B,lw:1.8},{amp:y*.22,freq:.027,speed:-.002,color:`rgba(${j}, 0.45)`,lw:1.2},{amp:y*.12,freq:.041,speed:.0026,color:M?"rgba(15, 23, 42, 0.22)":"rgba(241, 245, 249, 0.22)",lw:.9}];for(let O of V){g.strokeStyle=O.color,g.lineWidth=O.lw,g.beginPath();for(let R=0;R<=v;R+=3){let D=Math.sin(R/v*Math.PI),C=$+Math.sin(R*O.freq+w*O.speed)*O.amp*D*(.72+.28*Math.cos(R*.009-w*.001));R===0?g.moveTo(R,C):g.lineTo(R,C)}g.stroke()}q()||(e=requestAnimationFrame(u))}return u(performance.now()),()=>{c=!0,cancelAnimationFrame(e),window.removeEventListener("resize",L)}}var pe={home:'<path d="M3 10.5L12 3l9 7.5"/><path d="M5.5 9.5V20h13V9.5"/><path d="M9.5 20v-5.5h5V20"/>',school:'<path d="M2.5 9.5L12 4.5l9.5 5L12 14.5 2.5 9.5z"/><path d="M6 11.5v5c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-5"/><path d="M21.5 9.5v6"/>',projects:'<rect x="3.5" y="4" width="7" height="7" rx="1.5"/><rect x="13.5" y="4" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="6.5" rx="1.5"/><path d="M13.5 16.75h7M17 13.5v6.5"/>',vault:'<path d="M5 4.5h11a2 2 0 0 1 2 2v13l-6-3-6 3v-13a2 2 0 0 1 2-2z"/><path d="M9 9h6"/>',sync:'<path d="M20 12a8 8 0 0 0-13.7-5.6L4 8.5"/><path d="M4 4.5v4h4"/><path d="M4 12a8 8 0 0 0 13.7 5.6L20 15.5"/><path d="M20 19.5v-4h-4"/>',calendar:'<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 9.5h17M8 3.5v3M16 3.5v3"/>',clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',pin:'<path d="M12 20.5s6.5-5.2 6.5-10a6.5 6.5 0 1 0-13 0c0 4.8 6.5 10 6.5 10z"/><circle cx="12" cy="10.5" r="2.2"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',trash:'<path d="M4.5 7h15M9.5 7V4.5h5V7M7 7l1 12.5h8L17 7"/><path d="M10.5 11v5M13.5 11v5"/>',edit:'<path d="M15.5 4.5l4 4L9 19H5v-4L15.5 4.5z"/>',spark:'<path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3z"/>',attach:'<path d="M20.5 11.5l-8.4 8.4a5 5 0 0 1-7.1-7.1l9.2-9.2a3.3 3.3 0 0 1 4.7 4.7l-9.2 9.2a1.6 1.6 0 0 1-2.3-2.3l8.1-8.1"/>',file:'<path d="M6.5 3.5h7.5l4.5 4.5v12.5h-12V3.5z"/><path d="M14 3.5V8h4.5"/>',search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20"/>',shield:'<path d="M12 3l7.5 3v6c0 4.6-3.2 7.8-7.5 9-4.3-1.2-7.5-4.4-7.5-9V6L12 3z"/><path d="M9 12.2l2 2 4-4.2"/>',backup:'<ellipse cx="12" cy="6.5" rx="7.5" ry="3"/><path d="M4.5 6.5v5c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-5"/><path d="M4.5 11.5v5c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-5"/>',export:'<path d="M12 4v11"/><path d="M8 8l4-4 4 4"/><path d="M4.5 15.5v3a1.5 1.5 0 0 0 1.5 1.5h12a1.5 1.5 0 0 0 1.5-1.5v-3"/>',logout:'<path d="M9.5 4.5H5.5a1.5 1.5 0 0 0-1.5 1.5v12a1.5 1.5 0 0 0 1.5 1.5h4"/><path d="M15 8.5l4 3.5-4 3.5"/><path d="M19 12H9.5"/>',alert:'<path d="M12 4L3.5 19h17L12 4z"/><path d="M12 9.5v4.5"/><circle cx="12" cy="16.5" r="0.6" fill="currentColor"/>',award:'<circle cx="12" cy="9" r="5"/><path d="M9 13.5L7.5 21 12 18.8 16.5 21 15 13.5"/>',target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',book:'<path d="M4.5 5.5A2.5 2.5 0 0 1 7 3h12.5v16.5H7a2.5 2.5 0 0 0-2.5 2.5V5.5z"/><path d="M4.5 19.5A2.5 2.5 0 0 1 7 17h12.5"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',eye:'<path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z"/><circle cx="12" cy="12" r="2.5"/>',arrowRight:'<path d="M5 12h14M13 6l6 6-6 6"/>',decision:'<circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="6.5" r="2.5"/><circle cx="12" cy="17.5" r="2.5"/><path d="M8.5 8.2L11 15.2M15.5 8.2L13 15.2"/>'};function m(l,{size:n=16,className:g=""}={}){let e=pe[l]||"";return`<svg class="p-ico ${g}" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`}var Z=[{key:"Analyseren",short:"ANALYSEREN"},{key:"Adviseren",short:"ADVISEREN"},{key:"Ontwerpen",short:"ONTWERPEN"},{key:"Realiseren",short:"REALISEREN"},{key:"Manage & Control",short:"MANAGE & CTRL"}];function ee(l){let n=String(l||"").match(/(\d+(?:\.\d+)?)\s*\(\s*(\d+(?:\.\d+)?)\s*\)/);if(!n)return{got:0,max:0,ratio:0};let g=Number(n[1]),e=Number(n[2]);return{got:g,max:e,ratio:e>0?Math.min(1,Math.max(0,g/e)):0}}function me(l){let n=String(l||"").toLowerCase();return n.includes("boven")?"var(--ok, #34d399)":n.includes("op niveau")?"var(--text, #f1f5f9)":n.includes("ontwikkeling")?"var(--warn, #f59e0b)":"var(--silver, #94a3b8)"}function ce(l){if(!l||!l.scores)return'<div class="empty-hairline">No Kennismeting data available for radar projection.</div>';let n=175,g=122,e=70,c=(v,y)=>{let $=-Math.PI/2+v*2*Math.PI/Z.length;return[n+Math.cos($)*e*y,g+Math.sin($)*e*y]},h=[1,.66,.33].map(v=>`<polygon points="${Z.map(($,M)=>c(M,v).map(j=>j.toFixed(1)).join(",")).join(" ")}" fill="none" stroke="${v===1?"var(--line-strong, rgba(255,255,255,0.16))":"var(--line, rgba(255,255,255,0.08))"}" stroke-width="1"/>`).join(""),k=Z.map((v,y)=>{let[$,M]=c(y,1);return`<line x1="${n}" y1="${g}" x2="${$.toFixed(1)}" y2="${M.toFixed(1)}" stroke="var(--line, rgba(255,255,255,0.08))" stroke-width="1"/>`}).join(""),x=Z.map((v,y)=>{let $=l.scores[v.key]||{score:"0 (0)",level:""},M=ee($.score),[j,B]=c(y,Math.max(.08,M.ratio)),[V,O]=c(y,1.2);return{...v,cell:$,...M,x:j,y:B,lx:V,ly:O,color:me($.level)}}),L=x.map(v=>`${v.x.toFixed(1)},${v.y.toFixed(1)}`).join(" "),u=x.map(v=>`<circle cx="${v.x.toFixed(1)}" cy="${v.y.toFixed(1)}" r="3.6" fill="${v.color}" stroke="var(--void, #040508)" stroke-width="1.4"/>`).join(""),w=x.map((v,y)=>{let $=y===0?"middle":y===1||y===2?"start":"end",M=y===0?0:y===1||y===2?5:-5,j=y===0?-12:y===2||y===3?10:3,B=v.max>0?`${v.got}/${v.max}`:"\u2014";return`
        <text x="${(v.lx+M).toFixed(1)}" y="${(v.ly+j).toFixed(1)}" fill="${v.color}" font-size="9.5" font-weight="600" font-family="monospace" text-anchor="${$}">${v.short}</text>
        <text x="${(v.lx+M).toFixed(1)}" y="${(v.ly+j+11).toFixed(1)}" fill="var(--silver, #94a3b8)" font-size="9" font-family="monospace" text-anchor="${$}">${B}</text>
      `}).join("");return`
    <svg class="competency-radar-svg" viewBox="0 0 350 248" role="img" aria-label="${l.code} competency radar">
      <defs>
        <radialGradient id="radarFillGrad" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stop-color="#ff2a55" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="#e11d48" stop-opacity="0.16"/>
        </radialGradient>
      </defs>
      ${h}
      ${k}
      <polygon points="${L}" fill="url(#radarFillGrad)" stroke="#ff2a55" stroke-width="1.8" stroke-linejoin="round"/>
      ${u}
      ${w}
    </svg>
  `}function s(l){return String(l??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function X(l){return l.replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/\*([^*\n]+)\*/g,"<em>$1</em>")}function te(l){let n=String(l||"").replace(/\r\n/g,`
`);if(!n.trim())return"";let g=n.split(/(```[\s\S]*?```)/g),e=[];for(let c of g){if(c.startsWith("```")&&c.endsWith("```")){let w=c.slice(3,-3).replace(/^[a-zA-Z0-9_+-]*\n/,"");e.push(`<pre><code>${s(w)}</code></pre>`);continue}let h=c.split(`
`),k=null,x=[],L=()=>{x.length>0&&(e.push(`<p>${x.join("<br/>")}</p>`),x=[])},u=()=>{k&&(e.push(`</${k}>`),k=null)};for(let w of h){let v=w.trim();if(!v){L(),u();continue}let y=v.match(/^(#{1,4})\s+(.+)$/);if(y){L(),u();let j=y[1].length<=2?"h3":"h4";e.push(`<${j}>${X(s(y[2]))}</${j}>`);continue}let $=v.match(/^[-*•]\s+(.+)$/);if($){L(),k!=="ul"&&(u(),k="ul",e.push("<ul>")),e.push(`<li>${X(s($[1]))}</li>`);continue}let M=v.match(/^\d+\.\s+(.+)$/);if(M){L(),k!=="ol"&&(u(),k="ol",e.push("<ol>")),e.push(`<li>${X(s(M[1]))}</li>`);continue}u(),x.push(X(s(v)))}L(),u()}return e.join("")}function he(){let l=Number(new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Amsterdam",hour:"2-digit",hour12:!1}).format(new Date));return l>=5&&l<12?"Good morning":l>=12&&l<18?"Good afternoon":"Good evening"}function re(){return new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Amsterdam",weekday:"short",day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit",hour12:!1}).format(new Date)}function z(l){if(!l)return"\u2014";if(/^\d{4}-\d{2}-\d{2}$/.test(l))return`${l} (All day)`;let n=new Date(l);return Number.isNaN(n.getTime())?l:new Intl.DateTimeFormat("nl-NL",{timeZone:"Europe/Amsterdam",weekday:"short",day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}).format(n)}function se(l,n,g){if(g||/^\d{4}-\d{2}-\d{2}$/.test(l||""))return{day:l||"\u2014",time:"All day"};let e=new Date(l),c=n?new Date(n):null;if(Number.isNaN(e.getTime()))return{day:l,time:""};let h=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Amsterdam",weekday:"short",day:"2-digit",month:"short"}).format(e),k=x=>new Intl.DateTimeFormat("nl-NL",{timeZone:"Europe/Amsterdam",hour:"2-digit",minute:"2-digit"}).format(x);return{day:h,time:c&&!Number.isNaN(c.getTime())?`${k(e)}\u2013${k(c)}`:k(e)}}function ve(l,n){if(!l||!n)return"";let g=Date.parse(`${l.slice(0,10)}T00:00:00Z`)-Date.parse(`${n}T00:00:00Z`);if(Number.isNaN(g))return"";let e=Math.round(g/864e5);return e<0?`${Math.abs(e)}d overdue`:e===0?"Today":e===1?"Tomorrow":`in ${e}d`}function ae(l){let n=String(l||"").toLowerCase();return n.includes("boven")?"tag-boven":n.includes("op niveau")||n==="done"||n==="verified"||n==="ok"?"tag-ok":n.includes("deels")||n.includes("ontwikkeling")||n.includes("progress")||n.includes("repair")||n==="partial"?"tag-warn":n.includes("blind")||n.includes("error")||n.includes("blocked")?"tag-danger":n.includes("niet gepubliceerd")?"":"tag-info"}function oe(l,n,g=11){let e=Math.max(1,Math.min(n||g,g)),c=n>0?Math.round(l/n*e):0,h=[];for(let k=0;k<e;k+=1){let x=k<c?"done":k===c&&l<n?"active":"";h.push(`<div class="step-seg ${x}"></div>`)}return`<div class="step-bar" style="--steps:${e}">${h.join("")}</div>`}function de({root:l,bridge:n}){let g=()=>{},e={requiresAuth:!!n.requiresAuth,authenticated:!n.requiresAuth,checkingAuth:!!n.requiresAuth,loginError:"",showToken:!1,tab:"home",schoolSubTab:"schedule",selectedKmCode:"KM5",loading:!1,syncing:!1,toast:null,confirmModal:null,cmdInput:"",cmdResults:null,dashboard:null,schedule:[],showHolidays:!1,showCompletedDeadlines:!1,schoolResults:[],resultsBlockFilter:"",schoolDocs:{totalCount:0,blocks:[],documents:[]},schoolFilter:{query:"",courseBlock:""},projects:[],tasks:[],taskFilter:{includeDone:!1,projectId:""},editingProjectId:null,decisionProjectId:null,editingEventUid:null,notes:[],noteQuery:"",expandedNoteIds:new Set,showNoteComposer:!1,showMasteryForm:!1,mastery:[],syncStatus:null,serverVitals:null,alieSessions:[],alieActiveSession:null,alieStreaming:!1,alieStreamText:"",alieStreamTools:[],alieDraft:""};function c(){let i=l.querySelector("#polaris-toast-slot");i&&(i.innerHTML=e.toast?`<div class="toast is-${e.toast.kind}" role="status">
          ${m(e.toast.kind==="error"?"alert":e.toast.kind==="ok"?"check":"spark",{size:14})}
          <span>${s(e.toast.message)}</span>
        </div>`:"")}function h(i,t="info"){e.toast={message:i,kind:t},c(),clearTimeout(h._t),h._t=setTimeout(()=>{e.toast=null,c()},3500)}function k({title:i,desc:t,confirmLabel:a="Confirm",danger:o=!0,onConfirm:d}){e.confirmModal={title:i,desc:t,confirmLabel:a,danger:o,onConfirm:d},b()}function x(){if(e.syncing||e.loading)return"syncing";let i=e.dashboard?.syncHealth;return i?i.timetableLatest?.status==="error"?"error":!i.timetableConfigured||i.timetableStale?"attention":"nominal":"nominal"}async function L(){let[i,t,a]=await Promise.all([n.searchNotes({limit:4}).catch(()=>({notes:[]})),n.listMastery({}).catch(()=>({items:[]})),n.listResults({category:"kennismeting"}).catch(()=>({results:[]}))]);if(e.notes=i.notes||[],e.mastery=t.items||[],a.results?.length){e.schoolResults=a.results;let o=a.results[a.results.length-1];o&&(e.selectedKmCode=o.code)}b()}async function u(i=e.tab){if(e.authenticated){e.loading=!0,b();try{if(i==="home"){let[t,a,o,d]=await Promise.all([n.getDashboard("home"),n.searchNotes({limit:4}).catch(()=>({notes:[]})),n.listMastery({}).catch(()=>({items:[]})),n.listResults({category:"kennismeting"}).catch(()=>({results:[]}))]);e.dashboard=t.dashboard,e.notes=a.notes||[],e.mastery=o.items||[],d.results?.length&&(e.schoolResults=d.results,e.selectedKmCode=d.results[d.results.length-1].code)}else if(i==="school"){let[t,a,o,d]=await Promise.all([n.getSchedule({days:60,includeAllDay:e.showHolidays,includeHolidays:e.showHolidays}),n.searchSchoolDocs({...e.schoolFilter,limit:60}),n.listTasks({includeDone:!0,limit:150}),n.listResults({})]);e.schedule=t.events||[],e.schoolDocs=a,e.tasks=o.tasks||[],e.schoolResults=d.results||[];let p=e.schoolResults.filter(I=>I.category==="kennismeting");p.length>0&&!p.some(I=>I.code===e.selectedKmCode)&&(e.selectedKmCode=p[p.length-1].code)}else if(i==="projects"){let[t,a]=await Promise.all([n.listProjects({}),n.listTasks({includeDone:e.taskFilter.includeDone,projectId:e.taskFilter.projectId||void 0,limit:150})]);e.projects=t.projects||[],e.tasks=a.tasks||[]}else if(i==="vault"){let[t,a]=await Promise.all([n.searchNotes({query:e.noteQuery||void 0,limit:60}),n.listMastery({})]);e.notes=t.notes||[],e.mastery=a.items||[]}else if(i==="sync"){let[t,a]=await Promise.all([n.getSyncStatus({historyLimit:20}),n.getServerVitals?n.getServerVitals().catch(()=>null):Promise.resolve(null)]);e.syncStatus=t,e.serverVitals=a?.vitals||null}else if(i==="alie"&&n.hasEmbeddedAlie){let t=await n.listAlieSessions();e.alieSessions=t.sessions||[];let a=e.alieActiveSession?.id||e.alieSessions[0]?.id||null;if(a){let o=await n.getAlieSession(a).catch(()=>null);e.alieActiveSession=o?.session||null}}}catch(t){h(t.message,"error")}finally{e.loading=!1,b(),i==="alie"&&w()}}}function w(){let i=document.getElementById("alie-msg-scroll");i&&(i.scrollTop=i.scrollHeight)}function v(){let i=document.getElementById("alie-stream-body");i&&(i.innerHTML=e.alieStreamText?`${te(e.alieStreamText)}<span class="alie-cursor"></span>`:'<span class="band-meta">THINKING &amp; CHECKING POLARIS CONTEXT...</span><span class="alie-cursor"></span>');let t=document.getElementById("alie-stream-tools");t&&e.alieStreamTools.length>0&&(t.innerHTML=e.alieStreamTools.map(a=>`<span class="tag tag-info">${s(a)}</span>`).join("")),w()}async function y(i,{newSession:t=!1,mode:a="general"}={}){let o=String(i||"").trim();if(!o||!n.hasEmbeddedAlie)return;if(e.alieStreaming){h("ALIE is already responding. Wait a moment or tap Stop.","info");return}e.tab="alie",e.alieDraft="",t&&(e.alieActiveSession=null);let d=e.alieActiveSession?.id||null;e.alieActiveSession||(e.alieActiveSession={id:"",title:o.slice(0,72),mode:a,agyConversationId:"",messages:[]}),e.alieActiveSession.messages.push({id:Date.now(),role:"user",content:o,tools:[],createdAt:new Date().toISOString()}),e.alieStreaming=!0,e.alieStreamText="",e.alieStreamTools=[],b(),w();let p=d;try{let I=await n.streamAlieChat({sessionId:d,prompt:o,mode:a,onEvent:(A,r)=>{A==="session"&&r.sessionId?(p=r.sessionId,e.alieActiveSession&&(e.alieActiveSession.id=r.sessionId,e.alieActiveSession.title=r.title||e.alieActiveSession.title)):A==="tool"&&r.toolName?e.alieStreamTools.includes(r.toolName)||(e.alieStreamTools.push(r.toolName),v()):A==="delta"&&r.text&&(e.alieStreamText+=r.text,v())}});I?.sessionId&&(p=I.sessionId),I?.message&&e.alieActiveSession?e.alieActiveSession.messages.push(I.message):e.alieStreamText&&e.alieActiveSession&&e.alieActiveSession.messages.push({id:Date.now()+1,role:"assistant",content:e.alieStreamText,tools:[...e.alieStreamTools],createdAt:new Date().toISOString()});let T=await n.listAlieSessions().catch(()=>null);T?.sessions&&(e.alieSessions=T.sessions)}catch(I){let T=!1;if(p){h("Reconnecting to POLARIS server...","info");for(let r=0;r<30;r+=1){await new Promise(U=>setTimeout(U,2e3));let f=await n.getAlieSession(p).catch(()=>null);if(f?.session&&!f.busy){e.alieActiveSession=f.session,T=!0;break}}}T||(h(I.message,"error"),e.alieActiveSession&&e.alieActiveSession.messages.push({id:Date.now()+2,role:"error",content:I.message,tools:[],createdAt:new Date().toISOString()}));let A=await n.listAlieSessions().catch(()=>null);A?.sessions&&(e.alieSessions=A.sessions)}finally{e.alieStreaming=!1,e.alieStreamText="",e.alieStreamTools=[],b(),w()}}async function $(i,{mode:t="general",newSession:a=!1}={}){if(n.hasEmbeddedAlie)return y(i,{newSession:a,mode:t});if(n.askAlie)return n.askAlie(i,h);h("ALIE chat is not available on this surface.","info")}async function M(i){let t=String(i||"").trim();if(!t)return;e.cmdInput="";let a=t.toLowerCase();if(a==="/school"||a==="/schedule")return e.tab="school",e.schoolSubTab="schedule",e.cmdResults=null,u("school");if(a==="/results"||a==="/scores"||a==="/km")return e.tab="school",e.schoolSubTab="results",e.cmdResults=null,u("school");if(a==="/python")return e.tab="projects",e.taskFilter.projectId="python",e.cmdResults=null,u("projects");if(a==="/projects"||a==="/tasks")return e.tab="projects",e.cmdResults=null,u("projects");if(a==="/vault"||a==="/dojo")return e.tab="vault",e.cmdResults=null,u("vault");if(a==="/sync"){e.syncing=!0,b();try{let o=await n.syncTimetable();h(o.ok?`Synced ${o.totalParsed} events.`:o.error||"Sync failed.",o.ok?"ok":"error")}finally{e.syncing=!1}return u(e.tab)}if(a.startsWith("/task ")){let o=t.slice(6).trim();if(o)return await n.upsertTask({title:o,priority:"P2"}),h(`Queued task: ${o}`,"ok"),u("home")}if(a==="/alie"&&n.hasEmbeddedAlie)return e.tab="alie",e.cmdResults=null,u("alie");if(a.startsWith("/search ")||!n.canMessageAlie){let o=a.startsWith("/search ")?t.slice(8).trim():t;if(!o)return;let[d,p]=await Promise.all([n.searchSchoolDocs({query:o,limit:6}).catch(()=>({documents:[]})),n.searchNotes({query:o,limit:4}).catch(()=>({notes:[]}))]);e.cmdResults={query:o,docs:d.documents||[],notes:p.notes||[]},b();return}await $(t,{newSession:!0,mode:"general"})}function j(){let i=e.dashboard;if(!i)return'<div class="orbit-home" style="justify-content:center;align-items:center;"><canvas id="orbitCoreCanvas" class="orbit-canvas"></canvas><div class="core-kicker">INITIALIZING POLARIS CORE...</div></div>';let t=i.syncHealth,a=[...i.todayClasses,...i.upcomingClasses].slice(0,4),o=i.urgentTasks.find(S=>S.status==="in_progress")||i.urgentTasks[0]||null,d=i.urgentTasks.filter(S=>S!==o).slice(0,2),p=i.activeProjects.find(S=>S.id==="python")||i.activeProjects[0]||null,I=i.activeProjects.find(S=>S.id==="polaris")||null,T=e.schoolResults.filter(S=>S.category==="kennismeting").slice(-1)[0]||null,A=T?.scores?Object.entries(T.scores).map(([S,G])=>({comp:S,...G,ratio:ee(G.score).ratio})).sort((S,G)=>G.ratio-S.ratio):[],r=A[0]||null,f=A.length>1?A[A.length-1]:null,U=e.mastery.filter(S=>S.state==="In Repair").slice(0,2),F=o?ve(o.dueIso,i.todayDate):"",K=a[0]||null,ne=K?se(K.startIso,K.endIso,K.isAllDay):null,Q="";t.timetableConfigured?t.timetableLatest?.status==="error"?Q=`<div class="alert-strip danger"><span>Last timetable sync failed (cached classes preserved): ${s(t.timetableLatest.errorMessage)}</span><button class="btn btn-sm" data-action="sync-timetable">Retry</button></div>`:t.timetableStale&&(Q=`<div class="alert-strip info"><span>Timetable cache is over 6h old (last sync: ${s(z(t.timetableLastSuccess?.finishedAt))}).</span><button class="btn btn-sm btn-crimson" data-action="sync-timetable">Refresh</button></div>`):Q='<div class="alert-strip warn"><span>Windesheim timetable feed is not configured. Add it safely in Telemetry.</span><button class="btn btn-sm" data-action="go-tab" data-tab="sync">Configure</button></div>';let ue=n.canMessageAlie?"Prompt ALIE directly, or run /search, /task, /sync, /python, /results...":"Search 470 school docs & vault notes, or run /task <title>, /sync, /python, /results...";return`
      ${Q}
      <div class="orbit-home">
        <div class="orbit-grid">
          <!-- UPPER LEFT: 01 // ACTIVE DELIVERABLE LOCK -->
          <section class="hud-bracket">
            <div class="hud-head">
              <span>01 // DELIVERABLE LOCK</span>
              <button class="hud-link" data-action="go-tab" data-tab="school">OPEN &rarr;</button>
            </div>
            ${o?`
              <div class="hud-title">${s(o.title)}</div>
              <div class="hud-line">
                <span>Status</span>
                <strong class="mono" style="color:${o.status==="in_progress"?"var(--warn)":"var(--crimson-hot)"};">${o.status==="in_progress"?"WORKING ON":s(o.priority)}${F?` &middot; ${s(F.toUpperCase())}`:""}</strong>
              </div>
              <div class="hud-line">
                <span>Deadline</span>
                <strong class="mono">${s(o.dueIso?z(o.dueIso):o.deadlineLabel||"In class")}</strong>
              </div>
              ${d.map(S=>`<div class="hud-line"><span>${s(S.title)}</span><span class="mono">${s(S.dueIso?S.dueIso.slice(5,10):S.deadlineLabel)}</span></div>`).join("")}
              <div class="form-row" style="margin-top:4px;">
                <button class="btn btn-sm btn-crimson" data-action="complete-task" data-id="${o.id}">${m("check",{size:12})} Mark Done</button>
                ${n.canMessageAlie?`<button class="btn btn-sm btn-ghost" data-action="ask-dojo" data-topic="${s(o.title)}">Ask ALIE</button>`:""}
              </div>`:`<div class="hud-title">No urgent deadlines</div><div class="hud-line"><span>All active deliverables clear</span><span class="mono">${i.counts.openTasks} open</span></div>`}
          </section>

          <!-- CENTERPIECE: LIVING ALIE ORBITAL CORE -->
          <div class="orbit-core-column">
            <canvas id="orbitCoreCanvas" class="orbit-canvas" title="Click to pulse ALIE Core"></canvas>
            <div class="core-kicker">ALIE CORE // ${x().toUpperCase()}</div>
            <h2 class="core-greeting">${s(he())}.</h2>
            <p class="core-readout">
              ${o?`Focus on <strong>${s(o.title)}</strong>${F?` (${s(F)})`:""}. `:""}${ne?`Next class: <strong>${s(K.summary)}</strong> on ${s(ne.day)}.`:`${i.counts.schoolDocuments} school docs &middot; ${i.counts.openTasks} open items.`}
            </p>
          </div>

          <!-- UPPER RIGHT: 02 // NEXT SCHEDULE VECTOR -->
          <section class="hud-bracket align-right">
            <div class="hud-head">
              <span>02 // SCHEDULE VECTOR</span>
              <button class="hud-link" data-action="go-tab" data-tab="school">TIMETABLE &rarr;</button>
            </div>
            ${a.length>0?`
              <div class="hud-title">${s(a[0].summary)}</div>
              ${a.map((S,G)=>{let ie=se(S.startIso,S.endIso,S.isAllDay);return`<div class="hud-line">
                    <strong class="mono" style="color:${/kennismeting|datapunt/i.test(S.summary)?"var(--crimson-hot)":G===0?"var(--text)":"var(--silver)"};">${s(ie.day)} ${s(ie.time.split("\u2013")[0])}</strong>
                    <span>${s(S.summary)}${S.location?` [${s(S.location)}]`:""}</span>
                  </div>`}).join("")}`:'<div class="hud-title">No cached sessions</div><div class="hud-line"><span>Run timetable sync</span><button class="hud-link" data-action="sync-timetable">SYNC NOW</button></div>'}
          </section>

          <!-- LOWER LEFT: 03 // EXECUTION TRACKS -->
          <section class="hud-bracket">
            <div class="hud-head">
              <span>03 // EXECUTION TRACKS</span>
              <button class="hud-link" data-action="open-python-course">PYTHON &rarr;</button>
            </div>
            ${p?`
              <div class="hud-title">${s(p.name)}</div>
              <div class="hud-line"><span>Phase</span><strong>${s(p.currentPhase||"Active")}</strong></div>
              <div class="hud-line"><span>Modules</span><span class="mono">${p.doneTasks}/${p.openTasks+p.doneTasks} completed &middot; Self-paced</span></div>
              ${oe(p.doneTasks,p.openTasks+p.doneTasks,11)}
              ${I?`<div class="hud-line" style="margin-top:4px;"><span>POLARIS OS</span><span class="mono">${s(I.currentPhase||I.status)}</span></div>`:""}`:'<div class="hud-title">No active tracks</div>'}
          </section>

          <!-- LOWER RIGHT: 04 // COMPETENCY & MEMORY -->
          <section class="hud-bracket align-right">
            <div class="hud-head">
              <span>04 // COMPETENCY &amp; MEMORY</span>
              <button class="hud-link" data-action="go-school-results">RADAR &rarr;</button>
            </div>
            <div class="hud-title">${T?`${s(T.code)} Signal`:"Study Dojo"}</div>
            ${r?`<div class="hud-line"><strong style="color:var(--ok);">${s(r.comp)} ${s(r.score)}</strong><span>${s(r.level)}</span></div>`:""}
            ${f?`<div class="hud-line"><strong style="color:var(--warn);">${s(f.comp)} ${s(f.score)}</strong><span>${s(f.level)}</span></div>`:""}
            ${U.length>0?`<div class="hud-line"><strong style="color:var(--warn);">In Repair (${e.mastery.filter(S=>S.state==="In Repair").length})</strong><span>${s(U[0].topic.slice(0,34))}${U[0].topic.length>34?"\u2026":""}</span></div>`:`<div class="hud-line"><strong class="mono">${i.studySnapshot.verified}/${i.studySnapshot.total}</strong><span>Study Dojo Verified</span></div>`}
            <div class="hud-line">
              <span class="mono">${i.counts.schoolDocuments} docs &middot; ${i.counts.notes} notes</span>
              <span class="mono">${s(n.modeLabel||"LOCAL")}</span>
            </div>
          </section>
        </div>

        <!-- LIVING ALIE COMMAND BAR -->
        <div class="cmd-dock-wrap">
          ${e.cmdResults?`<div class="cmd-results-tray">
                  <div class="band-header">
                    <span class="band-kicker">SEARCH // "${s(e.cmdResults.query)}"</span>
                    <button class="hud-link" data-action="close-cmd-results">CLOSE [ESC]</button>
                  </div>
                  ${e.cmdResults.docs.length===0&&e.cmdResults.notes.length===0?'<div class="band-meta">No matching school documents or Knowledge Vault notes.</div>':`
                    ${e.cmdResults.notes.map(S=>`<div class="hud-line"><strong>[NOTE] ${s(S.title)}</strong><button class="hud-link" data-action="go-tab" data-tab="vault">OPEN VAULT</button></div>`).join("")}
                    ${e.cmdResults.docs.map(S=>`<div class="hud-line">
                          <span><strong>[${s(S.courseBlock)}]</strong> ${s(S.tocTitle||S.filename)}</span>
                          ${n.canOpenFile?`<button class="hud-link" data-action="open-file" data-path="${s(S.absPath)}">OPEN</button>`:`<span class="mono">${s(S.rootName)}</span>`}
                        </div>`).join("")}`}
                </div>`:""}
          <div class="cmd-bar">
            <span class="cmd-prefix">${n.canMessageAlie?"ALIE>":"CMD>"}</span>
            <input id="home-cmd-input" type="text" placeholder="${s(ue)}" value="${s(e.cmdInput)}" />
            <button class="btn btn-sm btn-primary" data-action="run-cmd">Execute</button>
          </div>
          <div class="cmd-chips">
            ${n.canMessageAlie?`<button class="cmd-chip" data-action="ask-next-prep">${m("target",{size:11})} Volgende Les Voorbereiden</button>`:""}
            ${n.canMessageAlie?`<button class="cmd-chip" data-action="ask-briefing">${m("spark",{size:11})} Dagelijkse Briefing</button>`:""}
            <button class="cmd-chip" data-action="sync-timetable">${m("sync",{size:11})} Sync Timetable</button>
            <button class="cmd-chip" data-action="go-school-results">${m("award",{size:11})} KM1\u2013KM5 Radar</button>
            <button class="cmd-chip" data-action="open-python-course">${m("book",{size:11})} Python M0\u2013M10</button>
            <button class="cmd-chip" data-action="go-tab" data-tab="vault">${m("vault",{size:11})} Study Dojo</button>
          </div>
        </div>
      </div>
    `}function B(){let i=e.tasks.filter(r=>r.source==="brightspace_html"||r.source==="windesheim_results"),t=e.showCompletedDeadlines?i:i.filter(r=>r.status!=="done"),a=i.filter(r=>r.status==="done").length,o=e.schoolResults.filter(r=>r.category==="kennismeting"),d=o.find(r=>r.code===e.selectedKmCode)||o[o.length-1]||null,p=e.schoolResults.filter(r=>r.category==="datapunt"&&(!e.resultsBlockFilter||r.courseBlock===e.resultsBlockFilter)),I=[...new Set(e.schoolResults.filter(r=>r.category==="datapunt").map(r=>r.courseBlock))],T=(e.schoolDocs.blocks||[]).map(r=>`<option value="${s(r.courseBlock)}" ${e.schoolFilter.courseBlock===r.courseBlock?"selected":""}>${s(r.courseBlock)} (${r.count})</option>`).join(""),A="";if(e.schoolSubTab==="schedule")A=`
        <div class="mono-split">
          <section class="mono-col">
            <div class="band-header">
              <span class="band-kicker">${m("calendar",{size:14})} 01.A // POST-HOLIDAY SCHEDULE (60D)</span>
              <div class="stream-actions">
                <label class="band-meta" style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;">
                  <input id="toggle-holidays" type="checkbox" ${e.showHolidays?"checked":""} /> HOLIDAYS
                </label>
                <button class="btn btn-sm btn-primary" data-action="sync-timetable" ${e.syncing?"disabled":""}>${m("sync",{size:12})} Sync</button>
              </div>
            </div>
            <div class="stream-list">
              ${e.schedule.length===0?'<div class="empty-hairline">No upcoming sessions cached. Click Sync to fetch your latest Windesheim schedule.</div>':e.schedule.map(r=>{let f=se(r.startIso,r.endIso,r.isAllDay);return`
                  <div class="stream-row ${/kennismeting|datapunt/i.test(r.summary)?"is-focus":""}" style="flex-direction:column;">
                    <div class="sched-row">
                      <div class="sched-time">
                        <div class="sched-day">${s(f.day)}</div>
                        <div>${s(f.time)}</div>
                      </div>
                      <div class="stream-main">
                        <div class="stream-title">${s(r.summary)}</div>
                        <div class="stream-sub">
                          ${r.location?`<span class="mono">${m("pin",{size:11})} ${s(r.location)}</span>`:""}
                          ${r.teacher?`<span>${s(r.teacher)}</span>`:""}
                        </div>
                        ${r.userPrepNotes?`<div class="next-callout" style="margin-top:6px;"><strong>Prep:</strong> ${s(r.userPrepNotes)}</div>`:""}
                      </div>
                      <div class="stream-actions">
                        <button class="btn btn-sm" data-action="edit-prep" data-uid="${s(r.uid)}">${e.editingEventUid===r.uid?"Close":"Note"}</button>
                        ${n.canMessageAlie?`<button class="btn btn-sm btn-primary" data-action="ask-prep" data-topic="${s(r.summary)}" data-when="${s(`${f.day} ${f.time}`)}" data-loc="${s(r.location||"")}" data-notes="${s(r.userPrepNotes||"")}">Voorbereiden</button>`:""}
                        ${n.canMessageAlie?`<button class="btn btn-sm btn-crimson" data-action="ask-dojo" data-topic="${s(r.summary)}">Dojo</button>`:""}
                      </div>
                    </div>
                    ${e.editingEventUid===r.uid?`<div class="form-row" style="width:100%;margin-top:8px;">
                            <input id="prep-note-input" class="grow" type="text" placeholder="Class preparation notes..." value="${s(r.userPrepNotes)}" />
                            <button class="btn btn-sm btn-primary" data-action="save-prep" data-uid="${s(r.uid)}">Save</button>
                          </div>`:""}
                  </div>`}).join("")}
            </div>
          </section>

          <section class="mono-col">
            <div class="band-header">
              <span class="band-kicker">${m("target",{size:14})} 01.B // DATAPUNTEN (${t.length} SHOWN &middot; ${a} DONE)</span>
              <div class="stream-actions">
                <label class="band-meta" style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;">
                  <input id="toggle-done-deadlines" type="checkbox" ${e.showCompletedDeadlines?"checked":""} /> DONE
                </label>
                <button class="btn btn-sm" data-action="scan-school">Re-Scan</button>
              </div>
            </div>
            <div class="stream-list">
              ${t.length===0?'<div class="empty-hairline">No active Datapunten queued. Toggle DONE to view completed deliverables.</div>':t.map(r=>`
                  <div class="stream-row ${r.status==="in_progress"?"is-focus":""}">
                    <div class="stream-main">
                      <div class="stream-title">
                        <span class="tag ${r.status==="done"?"tag-ok":r.status==="in_progress"?"tag-warn":"tag-info"}">${s(r.status==="in_progress"?"Working On":r.status)}</span>
                        <span>${s(r.title)}</span>
                      </div>
                      <div class="stream-sub">
                        <span>${s(r.courseBlock)}</span>
                        <span class="mono">${s(r.dueIso?z(r.dueIso):r.deadlineLabel||"In class")}</span>
                      </div>
                      ${r.notes?`<div class="band-meta" style="margin-top:4px;font-family:var(--font-sans);">${s(r.notes.slice(0,160))}${r.notes.length>160?"\u2026":""}</div>`:""}
                    </div>
                    <div class="stream-actions">
                      ${r.status!=="done"?`<button class="btn btn-sm btn-crimson" data-action="complete-task" data-id="${r.id}">${m("check",{size:12})} Done</button>`:""}
                    </div>
                  </div>`).join("")}
            </div>
          </section>
        </div>
      `;else if(e.schoolSubTab==="results"){let r=["Analyseren","Adviseren","Ontwerpen","Realiseren","Manage & Control"];A=`
        <section class="mono-band">
          <div class="band-header">
            <span class="band-kicker">${m("award",{size:14})} 01.B // COMPETENCY RADAR &amp; KENNISMETING MATRIX</span>
            <div class="km-selector" role="group" aria-label="Select Kennismeting for radar">
              ${o.map(f=>`<button class="km-btn ${d?.code===f.code?"active":""}" data-action="select-km" data-code="${s(f.code)}">${s(f.code)}</button>`).join("")}
            </div>
          </div>

          <div class="radar-shell">
            <div>
              ${ce(d)}
              ${d?.notes?`<div class="band-meta" style="text-align:center;font-family:var(--font-sans);margin-top:4px;">${s(d.notes)}</div>`:""}
            </div>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Test</th>${r.map(f=>`<th>${s(f)}</th>`).join("")}</tr></thead>
                <tbody>
                  ${o.map(f=>`
                    <tr style="${d?.code===f.code?"background:var(--crimson-soft);":""}">
                      <td class="mono"><strong>${s(f.code)}</strong></td>
                      ${r.map(U=>{let F=f.scores[U];return F?`<td><span class="tag ${ae(F.level)}" title="${s(F.level)}">${s(F.score)}</span></td>`:'<td class="band-meta">\u2014</td>'}).join("")}
                    </tr>`).join("")}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section class="mono-band">
          <div class="band-header">
            <span class="band-kicker">${m("target",{size:14})} DATAPUNTEN ASSESSMENT LEDGER (${p.length})</span>
            <select id="results-block-filter" aria-label="Filter results by block">
              <option value="">All course blocks</option>
              ${I.map(f=>`<option value="${s(f)}" ${e.resultsBlockFilter===f?"selected":""}>${s(f)}</option>`).join("")}
            </select>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Code</th><th>Block</th><th>Status</th><th>Criteria Breakdown</th></tr></thead>
              <tbody>
                ${p.map(f=>`
                  <tr>
                    <td><strong class="mono">${s(f.code)}</strong><div class="band-meta" style="font-family:var(--font-sans);">${s(f.title)}</div></td>
                    <td>${s(f.courseBlock)}</td>
                    <td><span class="tag ${ae(f.overallStatus)}">${s(f.overallStatus)}</span></td>
                    <td style="color:var(--silver);">${s(f.notes)}</td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </section>
      `}else A=`
        <section class="mono-band">
          <div class="band-header">
            <span class="band-kicker">${m("file",{size:14})} 01.C // SCHOOL DOCUMENT ARCHIVE (${e.schoolDocs.totalCount} FILES, READ-ONLY)</span>
            <button class="btn btn-sm" data-action="scan-school">${m("sync",{size:12})} Re-Scan Exports</button>
          </div>
          <div class="form-row">
            <input id="school-search-input" class="grow" type="text" placeholder="Search DP23, MQTT, ESP32, SQL, Reader..." value="${s(e.schoolFilter.query)}" />
            <select id="school-block-select" aria-label="Filter docs by block">
              <option value="">All course blocks</option>
              ${T}
            </select>
            <button class="btn btn-primary" data-action="filter-school">${m("search",{size:13})} Search</button>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Document</th><th>Block &amp; Tags</th><th>Root</th>${n.canOpenFile||n.canMessageAlie?"<th>Actions</th>":""}</tr></thead>
              <tbody>
                ${(e.schoolDocs.documents||[]).length===0?'<tr><td colspan="4"><div class="empty-hairline">No matching documents found.</div></td></tr>':e.schoolDocs.documents.map(r=>`
                    <tr>
                      <td>
                        <div class="stream-title">
                          <span class="tag">${s((r.ext||"").replace(".","").toUpperCase()||"FILE")}</span>
                          <span>${s(r.tocTitle||r.filename)}</span>
                          ${r.isDuplicateContent?'<span class="tag">DUP</span>':""}
                        </div>
                        <div class="band-meta" style="margin-top:2px;">${s(r.relPath)}</div>
                      </td>
                      <td>${s(r.courseBlock)}${r.inferredTag?`<div class="band-meta">${s(r.inferredTag)}</div>`:""}</td>
                      <td class="band-meta">${s(r.rootName)}</td>
                      ${n.canOpenFile||n.canMessageAlie?`<td><div class="stream-actions">
                              ${n.canOpenFile?`<button class="btn btn-sm" data-action="open-file" data-path="${s(r.absPath)}">Open</button>`:""}
                              ${n.canMessageAlie?`<button class="btn btn-sm btn-crimson" data-action="ask-dojo" data-topic="${s(r.tocTitle||r.filename)}">Dojo</button>`:""}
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
            <button class="sub-tab ${e.schoolSubTab==="schedule"?"active":""}" data-action="school-subtab" data-sub="schedule">A // Schedule &amp; Deadlines</button>
            <button class="sub-tab ${e.schoolSubTab==="results"?"active":""}" data-action="school-subtab" data-sub="results">B // Competency Radar &amp; Results (${e.schoolResults.length})</button>
            <button class="sub-tab ${e.schoolSubTab==="docs"?"active":""}" data-action="school-subtab" data-sub="docs">C // Archive (${e.schoolDocs.totalCount})</button>
          </div>
          <span class="band-meta">WINDESHEIM HBO-ICT // BC1 26-27</span>
        </div>
        ${A}
      </div>
    `}function V(){let i=e.projects.map(t=>`<option value="${s(t.id)}">${s(t.name)}</option>`).join("");return`
      <div class="monolith-page">
        <div class="mono-split left-narrow">
          <section class="mono-col">
            <div class="band-header">
              <span class="band-kicker">${m("projects",{size:14})} 02.A // ACTIVE TRACKS (${e.projects.length})</span>
              <button class="btn btn-sm" data-action="discover-projects">Discover</button>
            </div>

            ${e.projects.length===0?'<div class="empty-hairline">No projects tracked.</div>':e.projects.map(t=>{let a=t.openTasks+t.doneTasks,o=e.editingProjectId===t.id,d=e.decisionProjectId===t.id;return`
                <div class="track-block">
                  <div class="band-header">
                    <div class="stream-title">
                      <span>${s(t.name)}</span>
                      <span class="tag tag-crimson">${s(t.priority)}</span>
                      <span class="tag tag-info">${s(t.status)}</span>
                    </div>
                    <div class="stream-actions">
                      <button class="btn btn-sm" data-action="toggle-edit-project" data-id="${s(t.id)}">${o?"Close":"Edit"}</button>
                      <button class="btn btn-sm" data-action="toggle-decision-form" data-id="${s(t.id)}">+ Decision</button>
                      ${n.canAttachContext?`<button class="btn btn-sm" data-action="attach-project" data-id="${s(t.id)}">${m("attach",{size:12})}</button>`:""}
                    </div>
                  </div>
                  <div class="stream-sub">
                    ${t.currentPhase?`<span>${s(t.currentPhase)}</span>`:""}
                    <span class="mono">${t.doneTasks}/${a} DONE</span>
                    <span class="mono">${t.decisions.length} DECISIONS</span>
                  </div>
                  ${a>0?oe(t.doneTasks,a,11):""}
                  ${t.nextStep?`<div class="next-callout"><strong>Next:</strong> ${s(t.nextStep)}</div>`:""}
                  ${t.blocker?`<div class="alert-strip danger" style="padding:7px 10px;"><span><strong>Blocker:</strong> ${s(t.blocker)}</span></div>`:""}
                  ${t.docs.length>0&&n.canOpenFile?`<div class="form-row">
                          <span class="band-meta">DOCS:</span>
                          ${t.docs.slice(0,4).map(p=>`<button class="btn btn-sm btn-ghost" data-action="open-file" data-path="${s(p)}">${m("file",{size:11})} ${s(p.split(/[\\/]/).pop())}</button>`).join("")}
                        </div>`:""}
                  ${t.decisions.length>0?`<div class="band-meta" style="font-family:var(--font-sans);color:var(--silver);"><strong style="color:var(--text);">Decision:</strong> ${s(t.decisions[0].decision)}</div>`:""}
                  ${d?`<div class="form-row" style="flex-direction:column;align-items:stretch;padding-top:6px;">
                          <input id="dec-title-${s(t.id)}" type="text" placeholder="Decision made..." />
                          <input id="dec-why-${s(t.id)}" type="text" placeholder="Rationale..." />
                          <div class="form-row">
                            <button class="btn btn-sm btn-primary" data-action="save-decision" data-id="${s(t.id)}">Record Decision</button>
                          </div>
                        </div>`:""}
                  ${o?`<div style="display:flex;flex-direction:column;gap:8px;padding-top:8px;border-top:1px solid var(--line-faint);">
                          <div class="form-row">
                            <select id="ep-status-${s(t.id)}">
                              ${["active","planned","paused","completed","archived"].map(p=>`<option value="${p}" ${t.status===p?"selected":""}>${p}</option>`).join("")}
                            </select>
                            <select id="ep-priority-${s(t.id)}">
                              ${["P1","P2","P3"].map(p=>`<option value="${p}" ${t.priority===p?"selected":""}>${p}</option>`).join("")}
                            </select>
                            <input id="ep-phase-${s(t.id)}" class="grow" type="text" placeholder="Phase" value="${s(t.currentPhase)}" />
                          </div>
                          <input id="ep-next-${s(t.id)}" type="text" placeholder="Next concrete step" value="${s(t.nextStep)}" />
                          <input id="ep-blocker-${s(t.id)}" type="text" placeholder="Blocker (empty if none)" value="${s(t.blocker)}" />
                          <div class="form-row" style="justify-content:space-between;">
                            <button class="btn btn-sm btn-primary" data-action="save-project" data-id="${s(t.id)}">Save</button>
                            <button class="btn btn-sm btn-danger" data-action="confirm-delete-project" data-id="${s(t.id)}" data-name="${s(t.name)}">Remove</button>
                          </div>
                        </div>`:""}
                </div>`}).join("")}
          </section>

          <section class="mono-col">
            <div class="band-header">
              <span class="band-kicker">${m("check",{size:14})} 02.B // MISSION QUEUE &amp; MODULES (${e.tasks.length})</span>
              <div class="stream-actions">
                <select id="filter-task-project" aria-label="Filter tasks by project">
                  <option value="">All projects</option>
                  ${e.projects.map(t=>`<option value="${s(t.id)}" ${e.taskFilter.projectId===t.id?"selected":""}>${s(t.name)}</option>`).join("")}
                </select>
                <label class="band-meta" style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;">
                  <input id="toggle-done-tasks" type="checkbox" ${e.taskFilter.includeDone?"checked":""} /> DONE
                </label>
              </div>
            </div>

            <div class="form-row">
              <input id="new-task-title" class="grow" type="text" placeholder="Add a concrete task or study milestone..." />
              <select id="new-task-priority" aria-label="Priority"><option value="P1">P1</option><option value="P2" selected>P2</option><option value="P3">P3</option></select>
              <select id="new-task-project" aria-label="Project"><option value="">No project</option>${i}</select>
            </div>
            <div class="form-row">
              <input id="new-task-due" type="date" aria-label="Optional due date" />
              <select id="new-task-recur" aria-label="Recurrence"><option value="">One-off</option><option value="daily">Daily</option><option value="weekdays">Weekdays</option><option value="weekly">Weekly</option></select>
              <button class="btn btn-primary" data-action="add-task">${m("plus",{size:13})} Queue Task</button>
            </div>

            <div class="stream-list">
              ${e.tasks.length===0?'<div class="empty-hairline">No tasks in this filter.</div>':e.tasks.map(t=>`
                  <div class="stream-row ${t.status==="in_progress"?"is-focus":""}">
                    <div class="stream-main">
                      <div class="stream-title" style="${t.status==="done"?"text-decoration:line-through;opacity:0.55;":""}">
                        <span class="tag ${t.priority==="P1"?"tag-crimson":t.priority==="P2"?"tag-info":""}">${s(t.priority)}</span>
                        ${t.status==="in_progress"?'<span class="tag tag-warn">Working On</span>':""}
                        <span>${s(t.title)}</span>
                      </div>
                      <div class="stream-sub">
                        <span class="mono">${s(t.dueIso?z(t.dueIso):t.deadlineLabel||"Self-paced")}</span>
                        ${t.projectId?`<span class="tag">${s(t.projectId)}</span>`:""}
                        ${t.recurrenceRule?`<span class="tag">Recurs: ${s(t.recurrenceRule)}</span>`:""}
                      </div>
                      ${t.notes?`<div class="band-meta" style="margin-top:4px;font-family:var(--font-sans);">${s(t.notes.slice(0,150))}${t.notes.length>150?"\u2026":""}</div>`:""}
                    </div>
                    <div class="stream-actions">
                      ${t.status!=="done"?`<button class="btn btn-sm btn-crimson" data-action="complete-task" data-id="${t.id}">${m("check",{size:12})} Done</button>`:""}
                      <button class="btn btn-sm btn-ghost" data-action="confirm-delete-task" data-id="${t.id}" data-title="${s(t.title)}" aria-label="Delete task">${m("trash",{size:13})}</button>
                    </div>
                  </div>`).join("")}
            </div>
          </section>
        </div>
      </div>
    `}function O(){let i=[{key:"In Repair",label:"IN REPAIR // PRIORITY FOCUS",cls:"tag-warn"},{key:"Blind Spots",label:"BLIND SPOTS // QUEUED",cls:"tag-danger"},{key:"Verified",label:"VERIFIED MASTERY",cls:"tag-ok"}],t=e.mastery.filter(a=>a.state==="Verified").length;return`
      <div class="monolith-page">
        <div class="mono-split even">
          <section class="mono-col">
            <div class="band-header">
              <span class="band-kicker">${m("vault",{size:14})} 03.A // KNOWLEDGE VAULT (${e.notes.length})</span>
              <button class="btn btn-sm btn-primary" data-action="toggle-note-composer">${e.showNoteComposer?"Close":"+ New Note"}</button>
            </div>
            <div class="form-row">
              <input id="vault-search" class="grow" type="text" placeholder="Full-text search notes (FTS5)..." value="${s(e.noteQuery)}" />
              <button class="btn" data-action="search-notes">${m("search",{size:13})} Search</button>
            </div>
            ${e.showNoteComposer?`<div class="track-block" style="border-top:1px solid var(--crimson-line);padding-top:12px;">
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
              ${e.notes.length===0?'<div class="empty-hairline">No knowledge entries match this query.</div>':e.notes.map(a=>{let o=e.expandedNoteIds.has(a.id),d=o||a.bodyMd.length<=260?a.bodyMd:`${a.bodyMd.slice(0,260)}\u2026`;return`
                  <div class="stream-row" style="flex-direction:column;">
                    <div class="band-header" style="width:100%;">
                      <div class="stream-title">${s(a.title)}</div>
                      <div class="stream-actions">
                        ${a.bodyMd.length>260?`<button class="btn btn-sm btn-ghost" data-action="toggle-note-expand" data-id="${a.id}">${o?"Collapse":"Read Full"}</button>`:""}
                        ${n.canAttachContext?`<button class="btn btn-sm" data-action="attach-note" data-id="${a.id}">${m("attach",{size:12})}</button>`:""}
                        <button class="btn btn-sm btn-ghost" data-action="confirm-delete-note" data-id="${a.id}" data-title="${s(a.title)}" aria-label="Delete note">${m("trash",{size:13})}</button>
                      </div>
                    </div>
                    <div class="stream-sub">
                      ${(a.tags||[]).map(p=>`<span class="tag">${s(p)}</span>`).join("")}
                      <span class="mono">${s(z(a.updatedAt))}</span>
                    </div>
                    <div class="note-body">${s(d)}</div>
                  </div>`}).join("")}
            </div>
          </section>

          <section class="mono-col">
            <div class="band-header">
              <span class="band-kicker">${m("spark",{size:14})} 03.B // STUDY DOJO MASTERY (${t}/${e.mastery.length})</span>
              <button class="btn btn-sm" data-action="toggle-mastery-form">${e.showMasteryForm?"Close":"+ Track Topic"}</button>
            </div>
            ${oe(t,e.mastery.length,Math.min(e.mastery.length||9,12))}
            ${e.showMasteryForm?`<div class="track-block" style="border-top:1px solid var(--crimson-line);padding-top:12px;">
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
            ${i.map(a=>{let o=e.mastery.filter(d=>d.state===a.key);return o.length===0?"":`
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <div class="band-meta" style="margin-bottom:4px;">${s(a.label)} (${o.length})</div>
                    <div class="stream-list">
                      ${o.map(d=>`
                        <div class="stream-row">
                          <div class="stream-main">
                            <div class="stream-title"><span class="tag ${a.cls}">${s(d.state)}</span> ${s(d.topic)}</div>
                            <div class="stream-sub">
                              ${d.course?`<span>${s(d.course)}</span>`:""}
                              ${d.evidenceNotes?`<span>${s(d.evidenceNotes)}</span>`:""}
                            </div>
                          </div>
                          ${n.canMessageAlie?`<button class="btn btn-sm btn-crimson" data-action="ask-dojo" data-topic="${s(d.topic)}">Practice</button>`:""}
                        </div>`).join("")}
                    </div>
                  </div>`}).join("")||'<div class="empty-hairline">No Study Dojo topics tracked yet.</div>'}
          </section>
        </div>
      </div>
    `}function R(){let i=e.syncStatus;return i?`
      <div class="monolith-page">
        <div class="mono-split even" style="border-bottom:1px solid var(--line);">
          <section class="mono-col">
            <div class="band-header">
              <span class="band-kicker">${m("shield",{size:14})} 04.A // ALIE SIGNAL &amp; TIMETABLE SECRET</span>
              <span class="tag ${i.timetableSecret?.configured?"tag-ok":"tag-warn"}">${i.timetableSecret?.configured?"Configured":"Unconfigured"}</span>
            </div>
            <canvas id="telemetryWaveform" class="waveform-canvas" aria-hidden="true"></canvas>
            <div class="band-meta" style="font-family:var(--font-sans);">
              Saved strictly inside owner-only <code>secrets.json</code> (outside Git and never exposed to LLM context).
              ${i.timetableSecret?.maskedUrl?`<div class="mono" style="margin-top:6px;color:var(--text);word-break:break-all;">${s(i.timetableSecret.maskedUrl)}</div>`:""}
            </div>
            <div class="form-row">
              <input id="secret-ical-url" class="grow" type="password" placeholder="Update Windesheim HTTPS iCal URL..." />
              <button class="btn btn-primary" data-action="save-ical-url">Save Secret</button>
            </div>
            <div class="form-row">
              <button class="btn btn-crimson" data-action="sync-timetable" ${e.syncing?"disabled":""}>${m("sync",{size:12})} Sync Timetable</button>
              <button class="btn" data-action="scan-school">${m("file",{size:12})} Scan School Docs</button>
              ${n.canLogout?`<button class="btn btn-danger" data-action="logout">${m("logout",{size:12})} Sign Out</button>`:""}
            </div>
          </section>

          <section class="mono-col">
            <div class="band-header">
              <span class="band-kicker">${m("backup",{size:14})} 04.B // VERIFIED BACKUPS &amp; SNAPSHOTS</span>
              <span class="band-meta">${(i.backups||[]).length} RETAINED</span>
            </div>
            <div class="band-meta" style="font-family:var(--font-sans);">
              Online SQLite snapshots pass <code>PRAGMA integrity_check</code> and strictly exclude <code>secrets.json</code>.
            </div>
            <div class="form-row">
              <button class="btn btn-primary" data-action="create-backup">${m("backup",{size:12})} Create Backup</button>
              <button class="btn" data-action="export-snapshot">${m("export",{size:12})} Export JSON + MD</button>
            </div>
            <div class="stream-list">
              ${(i.backups||[]).length===0?'<div class="empty-hairline">No backups created yet.</div>':i.backups.slice(0,5).map(t=>`
                  <div class="stream-row">
                    <div class="stream-main">
                      <div class="stream-title mono" style="font-size:11.5px;">${s(t.filename)}</div>
                      <div class="stream-sub"><span>${(t.sizeBytes/1024).toFixed(1)} KB</span><span class="mono">${s(z(t.createdAt))}</span></div>
                    </div>
                    <span class="tag tag-ok">Verified</span>
                  </div>`).join("")}
            </div>
          </section>
        </div>

        <section class="mono-band">
          <div class="band-header">
            <span class="band-kicker">${m("sync",{size:14})} 04.C // SYNCHRONIZATION AUDIT LEDGER</span>
            <span class="band-meta">${(i.recentRuns||[]).length} RECORDED RUNS</span>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Source</th><th>Status</th><th>Delta (+ / ~ / -)</th><th>Finished</th><th>Detail</th></tr></thead>
              <tbody>
                ${(i.recentRuns||[]).length===0?'<tr><td colspan="5"><div class="empty-hairline">No synchronization runs logged yet.</div></td></tr>':i.recentRuns.map(t=>`
                    <tr>
                      <td class="mono"><strong>${s(t.source)}</strong></td>
                      <td><span class="tag ${ae(t.status)}">${s(t.status)}</span></td>
                      <td class="mono">+${t.addedCount} / ~${t.updatedCount} / -${t.removedCount}</td>
                      <td class="mono">${s(z(t.finishedAt))}</td>
                      <td style="color:var(--silver);">${s(t.errorMessage||(t.httpStatus?`HTTP ${t.httpStatus}`:"OK"))}</td>
                    </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </section>

        ${e.serverVitals?(()=>{let t=e.serverVitals,a=T=>(T/1024**3).toFixed(1),o=T=>{let A=Math.floor(T/86400),r=Math.floor(T%86400/3600),f=Math.floor(T%3600/60);return A>0?`${A}d ${r}h ${f}m`:`${r}h ${f}m`},d=t.memory.totalBytes>0?Math.round(t.memory.usedBytes/t.memory.totalBytes*100):0,p=t.disk?.totalBytes?Math.round(t.disk.usedBytes/t.disk.totalBytes*100):0,I=T=>`<span class="tag ${T==="active"?"tag-ok":T==="n/a"?"":"tag-danger"}">${s(T)}</span>`;return`
        <section class="mono-band">
          <div class="band-header">
            <span class="band-kicker">${m("shield",{size:14})} 04.D // LIVE FLEET VITALS (${s(t.hostname)})</span>
            <span class="band-meta">${s(t.osName)} &middot; NODE ${s(t.nodeVersion)} &middot; UP ${s(o(t.uptimeSeconds))}</span>
          </div>
          <div class="mono-split even" style="border-top:1px solid var(--line-faint);">
            <div class="mono-col" style="padding:14px 0;">
              <div class="hud-line"><span>CPU Load (1m / 5m / 15m)</span><strong class="mono">${t.loadAvg.join(" / ")} (${t.cpuCount} threads)</strong></div>
              <div class="hud-line"><span>Memory</span><strong class="mono">${a(t.memory.usedBytes)} / ${a(t.memory.totalBytes)} GiB (${d}%)</strong></div>
              ${t.disk?`<div class="hud-line"><span>Storage (data volume)</span><strong class="mono">${a(t.disk.freeBytes)} GiB free / ${a(t.disk.totalBytes)} GiB (${p}% used)</strong></div>`:""}
            </div>
            <div class="mono-col" style="padding:14px 0 14px 20px;">
              ${t.services?`
              <div class="hud-line"><span>polaris-web.service</span>${I(t.services.polarisWeb)}</div>
              <div class="hud-line"><span>syncthing.service</span>${I(t.services.syncthing)}</div>
              <div class="hud-line"><span>antigravity-cli-daemon</span>${I(t.services.alieDaemon)}</div>`:'<div class="hud-line"><span>Service checks</span><span class="band-meta">Available on Linux server host</span></div>'}
            </div>
          </div>
        </section>`})():""}
      </div>
    `:'<div class="mono-band"><div class="empty-hairline">Loading system telemetry...</div></div>'}function D(){let i=e.alieActiveSession,t=i?.messages||[];return`
      <div class="alie-shell">
        <aside class="alie-rail">
          <div class="band-header">
            <span class="band-kicker">${m("spark",{size:13})} ALIE THREADS</span>
            <button class="btn btn-sm btn-primary" data-action="alie-new-session" ${e.alieStreaming?"disabled":""}>${m("plus",{size:12})} New</button>
          </div>
          <div class="alie-session-list">
            ${e.alieSessions.length===0?'<div class="band-meta" style="padding:10px 4px;">No saved conversations yet.</div>':e.alieSessions.map(a=>`
                <div class="alie-session-row ${i?.id===a.id?"active":""}">
                  <button class="alie-session-pick" data-action="alie-pick-session" data-id="${s(a.id)}">
                    <span class="alie-session-title">${s(a.title)}</span>
                    <span class="alie-session-meta">${a.messageCount} msgs &middot; ${s(z(a.updatedAt))}</span>
                  </button>
                  <button class="btn btn-sm btn-ghost" data-action="alie-delete-session" data-id="${s(a.id)}" data-title="${s(a.title)}" aria-label="Delete thread">${m("trash",{size:12})}</button>
                </div>`).join("")}
          </div>
        </aside>

        <section class="alie-main">
          <div class="alie-header">
            <div>
              <div class="band-kicker">${m("spark",{size:13})} ALIE // NEURAL LINK</div>
              <div class="band-meta">${s(i?.title||"Ready on polaris-server \xB7 Linked to live POLARIS database")}</div>
            </div>
            <div class="stream-actions">
              <button class="btn btn-sm" data-action="alie-new-session" ${e.alieStreaming?"disabled":""}>${m("plus",{size:12})} New Thread</button>
            </div>
          </div>

          <div class="alie-mobile-sessions">
            <select id="alie-mobile-select" class="grow" aria-label="Switch ALIE thread" ${e.alieStreaming?"disabled":""}>
              <option value="">+ New Thread</option>
              ${e.alieSessions.map(a=>`<option value="${s(a.id)}" ${i?.id===a.id?"selected":""}>${s(a.title.slice(0,42))} (${a.messageCount})</option>`).join("")}
            </select>
            ${i?.id?`<button class="btn btn-sm btn-ghost" data-action="alie-delete-session" data-id="${s(i.id)}" data-title="${s(i.title)}" aria-label="Delete thread">${m("trash",{size:13})}</button>`:""}
          </div>

          <div id="alie-msg-scroll" class="alie-messages">
            ${t.length===0&&!e.alieStreaming?`
              <div class="alie-empty">
                <h2>ALIE ONLINE // POLARIS</h2>
                <p>Connected directly to your live Windesheim timetable, KM1\u2013KM5 scores, 470 school docs, Python M0\u2013M10 curriculum, and Study Dojo mastery tracker.</p>
                <div class="cmd-chips">
                  <button class="cmd-chip" data-action="alie-quick-prompt" data-mode="prep" data-prompt="Geef me een korte voorbereiding (sneak peek) op mijn eerstvolgende Windesheim-les in POLARIS. Check mijn rooster, Brightspace-documenten en Study Dojo mastery: waar gaat de les over, wat kan ik verwachten, welke bestanden zijn relevant en stel 1 snelle warm-up vraag.">${m("target",{size:11})} Volgende Les Voorbereiden</button>
                  <button class="cmd-chip" data-action="alie-quick-prompt" data-mode="briefing" data-prompt="ALIE, geef me een korte POLARIS-briefing in het Nederlands: actieve Datapunt-focus, eerstvolgende lessen, Python-voortgang en de belangrijkste volgende stap.">${m("spark",{size:11})} Dagelijkse Briefing</button>
                  <button class="cmd-chip" data-action="alie-quick-prompt" data-mode="dojo" data-prompt="ALIE, start een AI Study Dojo sessie over DP23 (TO & Testplan). Check eerst mijn POLARIS mastery en relevante schooldocumenten.">${m("target",{size:11})} Study Dojo: DP23</button>
                  <button class="cmd-chip" data-action="alie-quick-prompt" data-mode="dojo" data-prompt="ALIE, start een korte Study Dojo diagnose over Python M1\u2013M2 (Variabelen, Strings, Lists & Loops) uit Python Crash Course.">${m("book",{size:11})} Python M1\u2013M2</button>
                </div>
              </div>`:`
              ${t.map(a=>`
                <article class="alie-msg is-${s(a.role)}">
                  <div class="alie-msg-head">
                    <strong>${a.role==="user"?"YOU":a.role==="error"?"SYSTEM":"ALIE"}</strong>
                    <span>${a.durationSeconds?`${a.durationSeconds.toFixed(1)}s &middot; `:""}${s(z(a.createdAt))}</span>
                  </div>
                  ${a.tools&&a.tools.length>0?`<div class="alie-tools-row">${a.tools.map(o=>`<span class="tag tag-info">${s(o)}</span>`).join("")}</div>`:""}
                  <div class="alie-md">${a.role==="user"?`<p>${s(a.content).replace(/\n/g,"<br/>")}</p>`:te(a.content)}</div>
                </article>`).join("")}
              ${e.alieStreaming?`
                <article class="alie-msg is-assistant">
                  <div class="alie-msg-head">
                    <strong>ALIE // STREAMING</strong>
                    <span>LIVE</span>
                  </div>
                  <div id="alie-stream-tools" class="alie-tools-row">
                    ${e.alieStreamTools.map(a=>`<span class="tag tag-info">${s(a)}</span>`).join("")}
                  </div>
                  <div id="alie-stream-body" class="alie-md">
                    ${e.alieStreamText?`${te(e.alieStreamText)}<span class="alie-cursor"></span>`:'<span class="band-meta">THINKING &amp; CHECKING POLARIS CONTEXT...</span><span class="alie-cursor"></span>'}
                  </div>
                </article>`:""}`}
          </div>

          <div class="alie-composer">
            <div class="alie-composer-row">
              <textarea id="alie-chat-input" placeholder="Message ALIE (Study Dojo, DP23 prep, Python, schedule, tasks)..." ${e.alieStreaming?"disabled":""}>${s(e.alieDraft)}</textarea>
              ${e.alieStreaming?`<button class="btn btn-danger" style="min-height:44px;" data-action="alie-stop">${m("close",{size:13})} Stop</button>`:`<button class="btn btn-primary" style="min-height:44px;" data-action="alie-send">${m("arrowRight",{size:14})} Send</button>`}
            </div>
          </div>
        </section>
      </div>
    `}function C(){return`
      <div class="login-gate">
        <div class="login-panel">
          <canvas id="loginCoreCanvas" style="width:170px;height:170px;display:block;"></canvas>
          <h1>POLARIS</h1>
          <div class="band-meta">ALIE // PRIVATE COMMAND OPERATING SYSTEM</div>
          ${e.loginError?`<div class="alert-strip danger" style="width:100%;padding:8px 10px;"><span>${s(e.loginError)}</span></div>`:""}
          <div style="width:100%;display:flex;flex-direction:column;gap:8px;margin-top:6px;text-align:left;">
            <label for="login-token" class="band-meta">SERVER ACCESS TOKEN</label>
            <div class="form-row">
              <input id="login-token" class="grow" type="${e.showToken?"text":"password"}" placeholder="Paste access token..." autocomplete="current-password" />
              <button class="btn" type="button" data-action="toggle-show-token" aria-label="Toggle visibility">${m("eye",{size:14})}</button>
            </div>
            <button class="btn btn-primary" style="width:100%;min-height:38px;" data-action="login">${m("shield",{size:14})} Authenticate Device</button>
            <div class="band-meta" style="text-align:center;font-family:var(--font-sans);">Paired once via 30-day HttpOnly session cookie.</div>
          </div>
        </div>
      </div>
    `}function P(){if(!e.confirmModal)return"";let i=e.confirmModal;return`
      <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-heading">
        <div class="modal-box">
          <h3 id="modal-heading" class="modal-title">${m("alert",{size:16})} ${s(i.title)}</h3>
          <p class="modal-desc">${s(i.desc)}</p>
          <div class="modal-actions">
            <button class="btn btn-ghost" data-action="modal-cancel">Cancel</button>
            <button class="btn ${i.danger?"btn-danger":"btn-primary"}" data-action="modal-confirm">${s(i.confirmLabel)}</button>
          </div>
        </div>
      </div>
    `}function N(){g(),g=()=>{};let i=x(),t=document.getElementById("orbitCoreCanvas");if(t){g=J(t,{status:i,interactive:!0,onPulse:()=>{let d=document.getElementById("home-cmd-input");d&&d.focus()}});return}let a=document.getElementById("loginCoreCanvas");if(a){g=J(a,{status:"nominal",interactive:!1});return}let o=document.getElementById("telemetryWaveform");o&&(g=le(o,{status:i}))}function b(){if(g(),g=()=>{},e.checkingAuth){l.innerHTML='<div class="login-gate"><div style="display:flex;flex-direction:column;align-items:center;gap:12px;"><canvas id="loginCoreCanvas" style="width:150px;height:150px;"></canvas><div class="band-meta">ESTABLISHING LINK TO POLARIS...</div></div></div>',N();return}if(e.requiresAuth&&!e.authenticated){l.innerHTML=C(),N();return}let i=[{id:"home",idx:"00",label:"Core",short:"Core",ico:"spark",badge:null},{id:"school",idx:"01",label:"School",short:"School",ico:"school",badge:null},{id:"projects",idx:"02",label:"Execution",short:"Exec",ico:"projects",badge:e.dashboard?.counts?.openTasks??null},{id:"vault",idx:"03",label:"Vault",short:"Vault",ico:"vault",badge:e.dashboard?.counts?.notes??null},{id:"sync",idx:"04",label:"Telemetry",short:"Sync",ico:"sync",badge:null}],t=x(),a=t==="error"?"":t==="attention"?"warn":"ok",o=t==="syncing"?"SYNCING":t==="error"?"ERROR":t==="attention"?"STALE":"NOMINAL",d="";e.tab==="home"?d=j():e.tab==="school"?d=B():e.tab==="projects"?d=V():e.tab==="vault"?d=O():e.tab==="sync"?d=R():e.tab==="alie"&&(d=D()),l.innerHTML=`
      <div class="os-frame">
        <header class="top-strip">
          <button class="strip-brand" data-action="go-tab" data-tab="home" title="Return to Sovereign Orbit">
            <span class="pulse-dot ${a}"></span>
            <span>POLARIS</span>
            <span class="sep">// ALIE</span>
          </button>

          <nav class="top-nav" aria-label="Primary modules">
            ${i.map(p=>`
              <button class="top-nav-btn ${e.tab===p.id?"active":""}" data-action="go-tab" data-tab="${p.id}">
                <span class="idx">${p.idx}</span>
                <span>${p.label}</span>
                ${p.badge!==null&&p.badge!==void 0?`<span class="cnt">${p.badge}</span>`:""}
              </button>`).join("")}
          </nav>

          <div class="strip-right">
            <span class="live-clock-text" id="liveAmsterdamClock">${s(re())}</span>
            <span class="live-status-pill"><span class="pulse-dot ${a}"></span>${o}</span>
            ${n.hasEmbeddedAlie?`<button class="alie-launch-btn ${e.tab==="alie"?"active":""}" data-action="go-tab" data-tab="alie" title="Open ALIE Neural Console">${m("spark",{size:12})} ALIE</button>`:""}
            <button class="btn btn-sm btn-ghost" data-action="refresh" ${e.loading?"disabled":""} title="Refresh data" aria-label="Refresh">${m("sync",{size:13})}</button>
          </div>
        </header>

        <main class="os-stage">${d}</main>
      </div>

      <nav class="mobile-dock" aria-label="Mobile navigation">
        ${i.map(p=>`
          <button class="dock-btn ${e.tab===p.id?"active":""}" data-action="go-tab" data-tab="${p.id}">
            ${m(p.ico,{size:17})}
            <span>${p.short}</span>
          </button>`).join("")}
      </nav>

      ${P()}
      <div id="polaris-toast-slot">${e.toast?`<div class="toast is-${e.toast.kind}" role="status">
              ${m(e.toast.kind==="error"?"alert":e.toast.kind==="ok"?"check":"spark",{size:14})}
              <span>${s(e.toast.message)}</span>
            </div>`:""}</div>
    `,N()}setInterval(()=>{let i=document.getElementById("liveAmsterdamClock");i&&(i.textContent=re())},3e4);async function H(){let i=document.getElementById("login-token")?.value?.trim();if(!i){e.loginError="Enter your server access token.",b();return}e.loginError="";try{await n.login(i),e.authenticated=!0,await u("home")}catch(t){e.loginError=t.message,b()}}return l.addEventListener("click",async i=>{let t=i.target.closest("[data-action]");if(!t)return;let a=t.dataset.action;try{if(a==="toggle-show-token"){e.showToken=!e.showToken;let o=document.getElementById("login-token")?.value||"";b();let d=document.getElementById("login-token");d&&(d.value=o)}else if(a==="login")await H();else if(a==="logout")await n.logout(),e.authenticated=!1,b();else if(a==="modal-cancel")e.confirmModal=null,b();else if(a==="modal-confirm"){let o=e.confirmModal?.onConfirm;e.confirmModal=null,b(),o&&await o()}else if(a==="close-cmd-results")e.cmdResults=null,b();else if(a==="run-cmd"){let o=document.getElementById("home-cmd-input")?.value||"";await M(o)}else if(a==="go-tab")e.tab=t.dataset.tab,e.cmdResults=null,await u(e.tab);else if(a==="school-subtab")e.schoolSubTab=t.dataset.sub,b();else if(a==="select-km")e.selectedKmCode=t.dataset.code,b();else if(a==="go-school-results")e.tab="school",e.schoolSubTab="results",await u("school");else if(a==="open-python-course")e.tab="projects",e.taskFilter.projectId="python",await u("projects");else if(a==="refresh")await u(e.tab);else if(a==="sync-timetable"){e.syncing=!0,b();try{let o=await n.syncTimetable();h(o.ok?`Synced ${o.totalParsed} timetable events.`:o.error||"Timetable sync failed.",o.ok?"ok":"error")}finally{e.syncing=!1}await u(e.tab)}else if(a==="scan-school"){e.syncing=!0,b();try{let o=await n.scanSchoolDocs();h(`Indexed ${o.totalIndexed} school docs (${o.deadlinesImported} deadlines).`,"ok")}finally{e.syncing=!1}await u(e.tab)}else if(a==="filter-school")e.schoolFilter.query=document.getElementById("school-search-input")?.value||"",e.schoolFilter.courseBlock=document.getElementById("school-block-select")?.value||"",await u("school");else if(a==="open-file")n.openFile&&await n.openFile(t.dataset.path,h);else if(a==="edit-prep")e.editingEventUid=e.editingEventUid===t.dataset.uid?null:t.dataset.uid,b();else if(a==="save-prep"){let o=t.dataset.uid,d=document.getElementById("prep-note-input")?.value??"";await n.updateEventNotes(o,d),e.editingEventUid=null,h("Saved class prep note.","ok"),await u("school")}else if(a==="discover-projects"){let o=await n.discoverProjects();h(`Workspace scan complete (${o.discovered} checked, +${o.added} new).`,"ok"),await u("projects")}else if(a==="toggle-edit-project")e.editingProjectId=e.editingProjectId===t.dataset.id?null:t.dataset.id,e.decisionProjectId=null,b();else if(a==="toggle-decision-form")e.decisionProjectId=e.decisionProjectId===t.dataset.id?null:t.dataset.id,e.editingProjectId=null,b();else if(a==="save-decision"){let o=t.dataset.id,d=document.getElementById(`dec-title-${o}`)?.value?.trim(),p=document.getElementById(`dec-why-${o}`)?.value?.trim()||"";if(!d)return h("Enter a decision summary first.","error");await n.logDecision({projectId:o,decision:d,rationale:p}),e.decisionProjectId=null,h("Decision logged.","ok"),await u("projects")}else if(a==="save-project"){let o=t.dataset.id;await n.upsertProject({id:o,status:document.getElementById(`ep-status-${o}`)?.value,priority:document.getElementById(`ep-priority-${o}`)?.value,currentPhase:document.getElementById(`ep-phase-${o}`)?.value,nextStep:document.getElementById(`ep-next-${o}`)?.value,blocker:document.getElementById(`ep-blocker-${o}`)?.value}),e.editingProjectId=null,h("Project updated.","ok"),await u("projects")}else if(a==="confirm-delete-project"){let o=t.dataset.id,d=t.dataset.name;k({title:`Remove "${d}" from POLARIS`,desc:"Removes this project from POLARIS tracking and ignores it on future workspace discovery. Files on disk are untouched.",confirmLabel:"Remove",danger:!0,onConfirm:async()=>{await n.deleteProject(o),e.editingProjectId=null,h(`Removed "${d}".`,"ok"),await u("projects")}})}else if(a==="add-task"){let o=document.getElementById("new-task-title")?.value?.trim();if(!o)return h("Enter a task title first.","error");let d=document.getElementById("new-task-due")?.value||"";await n.upsertTask({title:o,priority:document.getElementById("new-task-priority")?.value||"P2",projectId:document.getElementById("new-task-project")?.value||null,dueIso:d?`${d}T17:00:00+01:00`:null,recurrenceRule:document.getElementById("new-task-recur")?.value||""}),h("Task queued.","ok"),await u("projects")}else if(a==="complete-task"){let o=await n.completeTask(Number(t.dataset.id));h(o.nextRecurringTask?"Done \u2014 next recurring task scheduled.":"Marked done.","ok"),await u(e.tab)}else if(a==="confirm-delete-task"){let o=Number(t.dataset.id),d=t.dataset.title;k({title:"Delete Task",desc:`Permanently delete "${d}"?`,confirmLabel:"Delete",danger:!0,onConfirm:async()=>{await n.deleteTask(o),h("Task deleted.","ok"),await u("projects")}})}else if(a==="toggle-note-composer")e.showNoteComposer=!e.showNoteComposer,b();else if(a==="toggle-mastery-form")e.showMasteryForm=!e.showMasteryForm,b();else if(a==="toggle-note-expand"){let o=Number(t.dataset.id);e.expandedNoteIds.has(o)?e.expandedNoteIds.delete(o):e.expandedNoteIds.add(o),b()}else if(a==="search-notes")e.noteQuery=document.getElementById("vault-search")?.value||"",await u("vault");else if(a==="add-note"){let o=document.getElementById("note-title")?.value?.trim(),d=document.getElementById("note-body")?.value||"",p=document.getElementById("note-tags")?.value||"";if(!o)return h("Enter a note title first.","error");let I=p.split(",").map(T=>T.trim()).filter(Boolean);await n.upsertNote({title:o,bodyMd:d,tags:I}),e.showNoteComposer=!1,h("Saved to Knowledge Vault.","ok"),await u("vault")}else if(a==="confirm-delete-note"){let o=Number(t.dataset.id),d=t.dataset.title;k({title:"Delete Knowledge Note",desc:`Permanently delete "${d}"?`,confirmLabel:"Delete",danger:!0,onConfirm:async()=>{await n.deleteNote(o),h("Note deleted.","ok"),await u("vault")}})}else if(a==="save-mastery"){let o=document.getElementById("m-topic")?.value?.trim(),d=document.getElementById("m-course")?.value?.trim()||"",p=document.getElementById("m-state")?.value||"Blind Spots",I=document.getElementById("m-evidence")?.value?.trim()||"";if(!o)return h("Enter a topic first.","error");await n.upsertMastery({topic:o,course:d,state:p,evidenceNotes:I}),e.showMasteryForm=!1,h(`Saved mastery: ${o} (${p}).`,"ok"),await u("vault")}else if(a==="save-ical-url"){let o=document.getElementById("secret-ical-url")?.value?.trim();if(!o)return h("Paste your HTTPS Windesheim iCal URL first.","error");await n.setTimetableUrl(o),h("Saved timetable secret.","ok"),await u("sync")}else if(a==="create-backup"){let o=await n.createBackup();h(`Verified backup: ${o.filename}`,"ok"),await u("sync")}else if(a==="export-snapshot"){let o=await n.exportSnapshot();h(`Exported snapshot (${o.counts.tasks} tasks, ${o.counts.notes} notes).`,"ok"),await u("sync")}else if(a==="ask-briefing")await $("ALIE, geef me een korte POLARIS-briefing in het Nederlands: actieve Datapunt-focus, eerstvolgende lessen, Python-voortgang en de belangrijkste volgende stap.",{newSession:!0,mode:"briefing"});else if(a==="ask-next-prep"){let o=[...e.dashboard?.todayClasses||[],...e.dashboard?.upcomingClasses||[]][0],d=o?`les "${o.summary}" (${z(o.startIso)}${o.location?`, lokaal ${o.location}`:""})`:"mijn eerstvolgende Windesheim-les";await $(`ALIE, gebruik Voorbereidingsmodus voor ${d}. Check mijn Brightspace-documenten, resultaten en Study Dojo mastery in POLARIS en geef een korte sneak peek: waar gaat de les over, wat kan ik verwachten, welke documenten zijn handig en 1 snelle warm-up vraag.`,{newSession:!0,mode:"prep"})}else if(a==="ask-prep"){let o=t.dataset.topic||"deze les",d=t.dataset.when||"",p=t.dataset.loc||"",I=t.dataset.notes||"";await $(`ALIE, gebruik Voorbereidingsmodus voor les "${o}"${d?` (${d}${p?`, lokaal ${p}`:""})`:""}${I?`. Mijn eigen notities: ${I}`:""}. Check mijn Brightspace-documenten en Study Dojo mastery in POLARIS en geef een korte sneak peek: waar gaat de les over, wat kan ik verwachten, welke documenten zijn relevant en 1 snelle warm-up vraag.`,{newSession:!0,mode:"prep"})}else if(a==="ask-dojo")await $(`ALIE, start een AI Study Dojo sessie over "${t.dataset.topic}". Check eerst mijn POLARIS mastery status en relevante schooldocumenten.`,{newSession:!0,mode:"dojo"});else if(a==="alie-new-session")e.alieActiveSession=null,e.alieDraft="",b(),document.getElementById("alie-chat-input")?.focus();else if(a==="alie-pick-session"){let o=await n.getAlieSession(t.dataset.id);e.alieActiveSession=o.session||null,b(),w()}else if(a==="alie-delete-session"){let o=t.dataset.id,d=t.dataset.title||"this thread";k({title:"Delete ALIE Thread",desc:`Remove "${d}" from POLARIS history?`,confirmLabel:"Delete",danger:!0,onConfirm:async()=>{await n.deleteAlieSession(o),e.alieActiveSession?.id===o&&(e.alieActiveSession=null),h("Deleted thread.","ok"),await u("alie")}})}else if(a==="alie-send"){let o=document.getElementById("alie-chat-input")?.value||e.alieDraft;await y(o,{newSession:!e.alieActiveSession?.id})}else if(a==="alie-stop")await n.cancelAlieTurn(),h("Stopping ALIE...","info");else if(a==="alie-quick-prompt")await y(t.dataset.prompt,{newSession:!0,mode:t.dataset.mode||"general"});else if(a==="attach-project"&&n.attachContext){let o=await n.getProject(t.dataset.id);o.project&&await n.attachContext(`Project: ${o.project.name}`,JSON.stringify(o.project,null,2),h)}else if(a==="attach-note"&&n.attachContext){let o=e.notes.find(d=>d.id===Number(t.dataset.id));o&&await n.attachContext(`Note: ${o.title}`,`# ${o.title}

${o.bodyMd}`,h)}}catch(o){h(o.message,"error")}}),l.addEventListener("input",i=>{i.target.id==="home-cmd-input"?e.cmdInput=i.target.value:i.target.id==="alie-chat-input"&&(e.alieDraft=i.target.value)}),l.addEventListener("change",async i=>{if(i.target.id==="toggle-done-tasks")e.taskFilter.includeDone=i.target.checked,await u("projects");else if(i.target.id==="filter-task-project")e.taskFilter.projectId=i.target.value,await u("projects");else if(i.target.id==="toggle-holidays")e.showHolidays=i.target.checked,await u("school");else if(i.target.id==="toggle-done-deadlines")e.showCompletedDeadlines=i.target.checked,b();else if(i.target.id==="results-block-filter")e.resultsBlockFilter=i.target.value,b();else if(i.target.id==="alie-mobile-select"){let t=i.target.value;if(!t)e.alieActiveSession=null,b();else{let a=await n.getAlieSession(t);e.alieActiveSession=a.session||null,b(),w()}}}),l.addEventListener("keydown",async i=>{if(i.key==="Escape"){e.confirmModal?(e.confirmModal=null,b()):e.cmdResults&&(e.cmdResults=null,b());return}i.key==="Enter"&&(i.target.id==="login-token"?(i.preventDefault(),await H()):i.target.id==="home-cmd-input"?(i.preventDefault(),await M(i.target.value)):i.target.id==="alie-chat-input"&&!i.shiftKey?(i.preventDefault(),await y(i.target.value,{newSession:!e.alieActiveSession?.id})):i.target.id==="school-search-input"?(i.preventDefault(),e.schoolFilter.query=i.target.value,e.schoolFilter.courseBlock=document.getElementById("school-block-select")?.value||"",await u("school")):i.target.id==="vault-search"?(i.preventDefault(),e.noteQuery=i.target.value,await u("vault")):i.target.id==="new-task-title"&&(i.preventDefault(),l.querySelector('[data-action="add-task"]')?.click()))}),{state:e,render:b,loadTabData:u,setAuthState({authenticated:i,checkingAuth:t=!1}){e.authenticated=i,e.checkingAuth=t,b()},applyExternalDashboard(i,t){e.dashboard=i,t&&(e.tab=t),e.loading=!1,b(),e.tab==="home"?L():u(e.tab)}}}var ge=document.getElementById("root"),_=null;async function E(l,{method:n="GET",query:g=null,body:e=null}={}){let c=l;if(g){let L=new URLSearchParams;for(let[w,v]of Object.entries(g))v!=null&&v!==""&&L.set(w,String(v));let u=L.toString();u&&(c+=`?${u}`)}let h={method:n,credentials:"same-origin",headers:{}};e!==null&&(h.headers["Content-Type"]="application/json",h.body=JSON.stringify(e));let k=await fetch(c,h),x=await k.json().catch(()=>({}));if(k.status===401&&l!=="/api/auth/login")throw _&&_.setAuthState({authenticated:!1,checkingAuth:!1}),new Error(x.error||"Session expired. Sign in again.");if(!k.ok)throw new Error(x.error||`Request failed (HTTP ${k.status})`);return x}var W={requiresAuth:!0,canMessageAlie:!1,hasEmbeddedAlie:!1,canAttachContext:!1,canOpenFile:!1,canLogout:!0,modeLabel:"WEB // PWA",async login(l){let n=await E("/api/auth/login",{method:"POST",body:{token:l}}),g=!!n?.alieAvailable;return W.hasEmbeddedAlie=g,W.canMessageAlie=g,n},async logout(){return W.hasEmbeddedAlie=!1,W.canMessageAlie=!1,E("/api/auth/logout",{method:"POST"})},getAlieStatus:()=>E("/api/alie/status"),listAlieSessions:()=>E("/api/alie/sessions"),getAlieSession:l=>E(`/api/alie/sessions/${encodeURIComponent(l)}`),deleteAlieSession:l=>E(`/api/alie/sessions/${encodeURIComponent(l)}`,{method:"DELETE"}),cancelAlieTurn:()=>E("/api/alie/cancel",{method:"POST"}),async streamAlieChat({sessionId:l=null,prompt:n,mode:g="general",onEvent:e=()=>{}}){let c=await fetch("/api/alie/chat",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json",Accept:"text/event-stream"},body:JSON.stringify({sessionId:l,prompt:n,mode:g})});if(c.status===401)throw _&&_.setAuthState({authenticated:!1,checkingAuth:!1}),new Error("Session expired. Sign in again.");if(!c.ok){let w=await c.json().catch(()=>({}));throw new Error(w.error||`ALIE request failed (HTTP ${c.status})`)}if(!c.body||typeof c.body.getReader!="function")throw new Error("Streaming is not supported by this browser.");let h=c.body.getReader(),k=new TextDecoder("utf-8"),x="",L=null,u=w=>{if(!w.trim()||w.trim().startsWith(":"))return;let v="message",y=[];for(let $ of w.split(/\r?\n/))$.startsWith("event:")?v=$.slice(6).trim():$.startsWith("data:")&&y.push($.slice(5).trim());if(y.length!==0)try{let $=JSON.parse(y.join(`
`));e(v,$),v==="done"&&(L=$)}catch{}};for(;;){let{value:w,done:v}=await h.read();if(v)break;x+=k.decode(w,{stream:!0});let y=x.split(/\r?\n\r?\n/);x=y.pop()||"";for(let $ of y)u($)}return x.trim()&&u(x),L},getDashboard:l=>E("/api/dashboard",{query:{tab:l}}),getSchedule:l=>E("/api/schedule",{query:l}),syncTimetable:()=>E("/api/sync/timetable",{method:"POST"}),updateEventNotes:(l,n)=>E(`/api/schedule/${encodeURIComponent(l)}/notes`,{method:"PATCH",body:{notes:n}}),scanSchoolDocs:()=>E("/api/sync/school-docs",{method:"POST"}),searchSchoolDocs:l=>E("/api/school/docs",{query:l}),listResults:l=>E("/api/school/results",{query:l}),listProjects:l=>E("/api/projects",{query:l}),getProject:l=>E(`/api/projects/${encodeURIComponent(l)}`),discoverProjects:()=>E("/api/projects/discover",{method:"POST"}),upsertProject:l=>E("/api/projects",{method:"POST",body:l}),deleteProject:l=>E(`/api/projects/${encodeURIComponent(l)}`,{method:"DELETE",query:{ignoreFutureDiscovery:"true"}}),logDecision:l=>E(`/api/projects/${encodeURIComponent(l.projectId)}/decisions`,{method:"POST",body:l}),listTasks:l=>E("/api/tasks",{query:l}),upsertTask:l=>E("/api/tasks",{method:"POST",body:l}),completeTask:l=>E(`/api/tasks/${l}/complete`,{method:"POST"}),deleteTask:l=>E(`/api/tasks/${l}`,{method:"DELETE"}),searchNotes:l=>E("/api/vault/notes",{query:l}),upsertNote:l=>E("/api/vault/notes",{method:"POST",body:l}),deleteNote:l=>E(`/api/vault/notes/${l}`,{method:"DELETE"}),listMastery:l=>E("/api/vault/mastery",{query:l}),upsertMastery:l=>E("/api/vault/mastery",{method:"POST",body:l}),getSyncStatus:l=>E("/api/sync/status",{query:l}),getServerVitals:()=>E("/api/system/vitals"),setTimetableUrl:l=>E("/api/system/timetable-url",{method:"POST",body:{url:l}}),createBackup:()=>E("/api/system/backup",{method:"POST",body:{}}),exportSnapshot:()=>E("/api/system/export",{method:"POST"})},Y=de({root:ge,bridge:W});_=Y;async function be(){document.documentElement.dataset.theme="dark",Y.render();try{let n=await(await fetch("/api/ping",{credentials:"same-origin"})).json(),g=!!(n.authenticated&&n.alieAvailable);W.hasEmbeddedAlie=g,W.canMessageAlie=g,Y.setAuthState({authenticated:!!n.authenticated,checkingAuth:!1}),n.authenticated&&await Y.loadTabData("home")}catch{Y.setAuthState({authenticated:!1,checkingAuth:!1})}}be();
