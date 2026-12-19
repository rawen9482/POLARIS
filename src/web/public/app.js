var G=()=>typeof window<"u"&&window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;function J(l,{status:o="nominal",interactive:b=!0,onPulse:t=null}={}){if(!l)return()=>{};let c=l.getContext("2d");if(!c)return()=>{};let m=0,y=0,E=0,M=0,u=0,w=0,h=!1,g=()=>document.documentElement.dataset.theme==="light";function k(){let D=l.getBoundingClientRect(),C=Math.max(Math.min(D.width||300,D.height||300),140),R=Math.min(window.devicePixelRatio||1,2);return l.width=Math.round(C*R),l.height=Math.round(C*R),c.setTransform(R,0,0,R,0,0),C}let I=k();function P(){h||(I=k(),G()&&j(performance.now()))}function B(D){if(!b)return;let C=l.getBoundingClientRect();if(!C.width||!C.height)return;let R=((D.clientX-C.left)/C.width-.5)*2,N=((D.clientY-C.top)/C.height-.5)*2;E=Math.max(-1,Math.min(1,R))*8,M=Math.max(-1,Math.min(1,N))*8}function H(){E=0,M=0}function O(){y=1,t&&t(),G()&&j(performance.now())}b&&(l.addEventListener("pointermove",B),l.addEventListener("pointerleave",H),l.addEventListener("click",O)),window.addEventListener("resize",P);function j(D){if(h)return;let C=g(),R=I/2,N=I/2,f=I*.44;u+=(E-u)*.08,w+=(M-w)*.08,y*=.92,c.clearRect(0,0,I,I);let W=o==="attention"?"#f59e0b":"#ff2a55",n=o==="attention"?"245, 158, 11":"225, 29, 72",e=C?"15, 23, 42":"241, 245, 249",a=o==="syncing"?4.8:o==="error"?2.2:1,i=c.createRadialGradient(R+u*.6,N+w*.6,f*.06,R,N,f*1.12);if(i.addColorStop(0,`rgba(${n}, ${(C?.22:.36)+y*.3})`),i.addColorStop(.38,`rgba(${n}, ${C?.07:.12})`),i.addColorStop(1,`rgba(${n}, 0)`),c.fillStyle=i,c.beginPath(),c.arc(R,N,f*1.12,0,Math.PI*2),c.fill(),y>.03){let A=f*(.28+(1-y)*.78);c.strokeStyle=`rgba(${n}, ${y*.75})`,c.lineWidth=1.6,c.beginPath(),c.arc(R,N,A,0,Math.PI*2),c.stroke()}c.save(),c.translate(R+u*.25,N+w*.25),c.rotate(D*14e-5*a);let d=72;for(let A=0;A<d;A+=1){let r=A/d*Math.PI*2,$=A%6===0;c.strokeStyle=`rgba(${e}, ${$?.28:.09})`,c.lineWidth=$?1.25:.75,c.beginPath(),c.moveTo(Math.cos(r)*(f*.91),Math.sin(r)*(f*.91)),c.lineTo(Math.cos(r)*(f*($?.99:.95)),Math.sin(r)*(f*($?.99:.95))),c.stroke()}c.strokeStyle=W,c.lineWidth=2,c.lineCap="round",c.beginPath(),c.arc(0,0,f*.85,-.5,1.05),c.stroke(),c.strokeStyle=`rgba(${e}, 0.22)`,c.lineWidth=1,c.beginPath(),c.arc(0,0,f*.85,Math.PI-.3,Math.PI+.75),c.stroke(),c.restore(),c.save(),c.translate(R+u*.5,N+w*.5),c.rotate(-D*28e-5*a),c.setLineDash([3,7]),c.strokeStyle=`rgba(${e}, 0.2)`,c.lineWidth=1,c.beginPath(),c.arc(0,0,f*.65,0,Math.PI*2),c.stroke(),c.setLineDash([]),c.strokeStyle=`rgba(${n}, 0.82)`,c.lineWidth=1.6,c.beginPath(),c.arc(0,0,f*.65,.4,2.15),c.stroke();let p=Math.cos(2.15)*(f*.65),T=Math.sin(2.15)*(f*.65);c.fillStyle=W,c.beginPath(),c.arc(p,T,3.2,0,Math.PI*2),c.fill(),c.restore();let L=1+Math.sin(D*.002)*.035+y*.12;c.save(),c.translate(R+u*.85,N+w*.85),c.scale(L,L),c.rotate(D*42e-5*a),c.strokeStyle=`rgba(${n}, 0.45)`,c.lineWidth=1,c.beginPath(),c.arc(0,0,f*.44,0,Math.PI*2),c.stroke(),c.fillStyle=`rgba(${n}, ${C?.14:.19})`,c.strokeStyle=`rgba(${n}, 0.85)`,c.lineWidth=1.25,c.beginPath();for(let A=0;A<8;A+=1){let r=A/8*Math.PI*2,$=A%2===0?f*.42:f*.14;A===0?c.moveTo(Math.cos(r)*$,Math.sin(r)*$):c.lineTo(Math.cos(r)*$,Math.sin(r)*$)}c.closePath(),c.fill(),c.stroke(),c.restore(),c.save(),c.translate(R+u,N+w),c.fillStyle=C?"#ffffff":"#050609",c.strokeStyle=W,c.lineWidth=2,c.beginPath(),c.arc(0,0,f*.11,0,Math.PI*2),c.fill(),c.stroke(),c.fillStyle=W,c.beginPath(),c.arc(0,0,f*.044+y*3,0,Math.PI*2),c.fill(),c.restore(),G()||(m=requestAnimationFrame(j))}return j(performance.now()),()=>{h=!0,cancelAnimationFrame(m),window.removeEventListener("resize",P),b&&(l.removeEventListener("pointermove",B),l.removeEventListener("pointerleave",H),l.removeEventListener("click",O))}}function lt(l,{status:o="nominal"}={}){if(!l)return()=>{};let b=l.getContext("2d");if(!b)return()=>{};let t=0,c=!1,m=()=>document.documentElement.dataset.theme==="light";function y(){let w=l.getBoundingClientRect(),h=Math.max(w.width||360,200),g=Math.max(w.height||86,68),k=Math.min(window.devicePixelRatio||1,2);return l.width=Math.round(h*k),l.height=Math.round(g*k),b.setTransform(k,0,0,k,0,0),{w:h,h:g}}let E=y();function M(){c||(E=y(),G()&&u(performance.now()))}window.addEventListener("resize",M);function u(w){if(c)return;let{w:h,h:g}=E,k=g/2,I=m();b.clearRect(0,0,h,g);let P=o==="attention"?"245, 158, 11":"225, 29, 72",B=o==="attention"?"rgba(245, 158, 11, 0.92)":"rgba(255, 42, 85, 0.92)";b.strokeStyle=I?"rgba(15, 23, 42, 0.12)":"rgba(255, 255, 255, 0.08)",b.lineWidth=1,b.beginPath(),b.moveTo(0,k),b.lineTo(h,k),b.stroke();let H=[{amp:g*.34,freq:.017,speed:.0014,color:B,lw:1.8},{amp:g*.22,freq:.027,speed:-.002,color:`rgba(${P}, 0.45)`,lw:1.2},{amp:g*.12,freq:.041,speed:.0026,color:I?"rgba(15, 23, 42, 0.22)":"rgba(241, 245, 249, 0.22)",lw:.9}];for(let O of H){b.strokeStyle=O.color,b.lineWidth=O.lw,b.beginPath();for(let j=0;j<=h;j+=3){let D=Math.sin(j/h*Math.PI),C=k+Math.sin(j*O.freq+w*O.speed)*O.amp*D*(.72+.28*Math.cos(j*.009-w*.001));j===0?b.moveTo(j,C):b.lineTo(j,C)}b.stroke()}G()||(t=requestAnimationFrame(u))}return u(performance.now()),()=>{c=!0,cancelAnimationFrame(t),window.removeEventListener("resize",M)}}var pt={home:'<path d="M3 10.5L12 3l9 7.5"/><path d="M5.5 9.5V20h13V9.5"/><path d="M9.5 20v-5.5h5V20"/>',school:'<path d="M2.5 9.5L12 4.5l9.5 5L12 14.5 2.5 9.5z"/><path d="M6 11.5v5c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-5"/><path d="M21.5 9.5v6"/>',projects:'<rect x="3.5" y="4" width="7" height="7" rx="1.5"/><rect x="13.5" y="4" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="6.5" rx="1.5"/><path d="M13.5 16.75h7M17 13.5v6.5"/>',vault:'<path d="M5 4.5h11a2 2 0 0 1 2 2v13l-6-3-6 3v-13a2 2 0 0 1 2-2z"/><path d="M9 9h6"/>',sync:'<path d="M20 12a8 8 0 0 0-13.7-5.6L4 8.5"/><path d="M4 4.5v4h4"/><path d="M4 12a8 8 0 0 0 13.7 5.6L20 15.5"/><path d="M20 19.5v-4h-4"/>',calendar:'<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 9.5h17M8 3.5v3M16 3.5v3"/>',clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',pin:'<path d="M12 20.5s6.5-5.2 6.5-10a6.5 6.5 0 1 0-13 0c0 4.8 6.5 10 6.5 10z"/><circle cx="12" cy="10.5" r="2.2"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',trash:'<path d="M4.5 7h15M9.5 7V4.5h5V7M7 7l1 12.5h8L17 7"/><path d="M10.5 11v5M13.5 11v5"/>',edit:'<path d="M15.5 4.5l4 4L9 19H5v-4L15.5 4.5z"/>',spark:'<path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3z"/>',attach:'<path d="M20.5 11.5l-8.4 8.4a5 5 0 0 1-7.1-7.1l9.2-9.2a3.3 3.3 0 0 1 4.7 4.7l-9.2 9.2a1.6 1.6 0 0 1-2.3-2.3l8.1-8.1"/>',file:'<path d="M6.5 3.5h7.5l4.5 4.5v12.5h-12V3.5z"/><path d="M14 3.5V8h4.5"/>',search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20"/>',shield:'<path d="M12 3l7.5 3v6c0 4.6-3.2 7.8-7.5 9-4.3-1.2-7.5-4.4-7.5-9V6L12 3z"/><path d="M9 12.2l2 2 4-4.2"/>',backup:'<ellipse cx="12" cy="6.5" rx="7.5" ry="3"/><path d="M4.5 6.5v5c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-5"/><path d="M4.5 11.5v5c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-5"/>',export:'<path d="M12 4v11"/><path d="M8 8l4-4 4 4"/><path d="M4.5 15.5v3a1.5 1.5 0 0 0 1.5 1.5h12a1.5 1.5 0 0 0 1.5-1.5v-3"/>',logout:'<path d="M9.5 4.5H5.5a1.5 1.5 0 0 0-1.5 1.5v12a1.5 1.5 0 0 0 1.5 1.5h4"/><path d="M15 8.5l4 3.5-4 3.5"/><path d="M19 12H9.5"/>',alert:'<path d="M12 4L3.5 19h17L12 4z"/><path d="M12 9.5v4.5"/><circle cx="12" cy="16.5" r="0.6" fill="currentColor"/>',award:'<circle cx="12" cy="9" r="5"/><path d="M9 13.5L7.5 21 12 18.8 16.5 21 15 13.5"/>',target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',book:'<path d="M4.5 5.5A2.5 2.5 0 0 1 7 3h12.5v16.5H7a2.5 2.5 0 0 0-2.5 2.5V5.5z"/><path d="M4.5 19.5A2.5 2.5 0 0 1 7 17h12.5"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',eye:'<path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z"/><circle cx="12" cy="12" r="2.5"/>',arrowRight:'<path d="M5 12h14M13 6l6 6-6 6"/>',decision:'<circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="6.5" r="2.5"/><circle cx="12" cy="17.5" r="2.5"/><path d="M8.5 8.2L11 15.2M15.5 8.2L13 15.2"/>'};function v(l,{size:o=16,className:b=""}={}){let t=pt[l]||"";return`<svg class="p-ico ${b}" width="${o}" height="${o}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${t}</svg>`}var Z=[{key:"Analyseren",short:"ANALYSEREN"},{key:"Adviseren",short:"ADVISEREN"},{key:"Ontwerpen",short:"ONTWERPEN"},{key:"Realiseren",short:"REALISEREN"},{key:"Manage & Control",short:"MANAGE & CTRL"}];function tt(l){let o=String(l||"").match(/(\d+(?:\.\d+)?)\s*\(\s*(\d+(?:\.\d+)?)\s*\)/);if(!o)return{got:0,max:0,ratio:0};let b=Number(o[1]),t=Number(o[2]);return{got:b,max:t,ratio:t>0?Math.min(1,Math.max(0,b/t)):0}}function mt(l){let o=String(l||"").toLowerCase();return o.includes("boven")?"var(--ok, #34d399)":o.includes("op niveau")?"var(--text, #f1f5f9)":o.includes("ontwikkeling")?"var(--warn, #f59e0b)":"var(--silver, #94a3b8)"}function ct(l){if(!l||!l.scores)return'<div class="empty-hairline">No Kennismeting data available for radar projection.</div>';let o=175,b=122,t=70,c=(h,g)=>{let k=-Math.PI/2+h*2*Math.PI/Z.length;return[o+Math.cos(k)*t*g,b+Math.sin(k)*t*g]},m=[1,.66,.33].map(h=>`<polygon points="${Z.map((k,I)=>c(I,h).map(P=>P.toFixed(1)).join(",")).join(" ")}" fill="none" stroke="${h===1?"var(--line-strong, rgba(255,255,255,0.16))":"var(--line, rgba(255,255,255,0.08))"}" stroke-width="1"/>`).join(""),y=Z.map((h,g)=>{let[k,I]=c(g,1);return`<line x1="${o}" y1="${b}" x2="${k.toFixed(1)}" y2="${I.toFixed(1)}" stroke="var(--line, rgba(255,255,255,0.08))" stroke-width="1"/>`}).join(""),E=Z.map((h,g)=>{let k=l.scores[h.key]||{score:"0 (0)",level:""},I=tt(k.score),[P,B]=c(g,Math.max(.08,I.ratio)),[H,O]=c(g,1.2);return{...h,cell:k,...I,x:P,y:B,lx:H,ly:O,color:mt(k.level)}}),M=E.map(h=>`${h.x.toFixed(1)},${h.y.toFixed(1)}`).join(" "),u=E.map(h=>`<circle cx="${h.x.toFixed(1)}" cy="${h.y.toFixed(1)}" r="3.6" fill="${h.color}" stroke="var(--void, #040508)" stroke-width="1.4"/>`).join(""),w=E.map((h,g)=>{let k=g===0?"middle":g===1||g===2?"start":"end",I=g===0?0:g===1||g===2?5:-5,P=g===0?-12:g===2||g===3?10:3,B=h.max>0?`${h.got}/${h.max}`:"\u2014";return`
        <text x="${(h.lx+I).toFixed(1)}" y="${(h.ly+P).toFixed(1)}" fill="${h.color}" font-size="9.5" font-weight="600" font-family="monospace" text-anchor="${k}">${h.short}</text>
        <text x="${(h.lx+I).toFixed(1)}" y="${(h.ly+P+11).toFixed(1)}" fill="var(--silver, #94a3b8)" font-size="9" font-family="monospace" text-anchor="${k}">${B}</text>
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
      <polygon points="${M}" fill="url(#radarFillGrad)" stroke="#ff2a55" stroke-width="1.8" stroke-linejoin="round"/>
      ${u}
      ${w}
    </svg>
  `}function s(l){return String(l??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function X(l){return l.replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/\*([^*\n]+)\*/g,"<em>$1</em>")}function et(l){let o=String(l||"").replace(/\r\n/g,`
`);if(!o.trim())return"";let b=o.split(/(```[\s\S]*?```)/g),t=[];for(let c of b){if(c.startsWith("```")&&c.endsWith("```")){let w=c.slice(3,-3).replace(/^[a-zA-Z0-9_+-]*\n/,"");t.push(`<pre><code>${s(w)}</code></pre>`);continue}let m=c.split(`
`),y=null,E=[],M=()=>{E.length>0&&(t.push(`<p>${E.join("<br/>")}</p>`),E=[])},u=()=>{y&&(t.push(`</${y}>`),y=null)};for(let w of m){let h=w.trim();if(!h){M(),u();continue}let g=h.match(/^(#{1,4})\s+(.+)$/);if(g){M(),u();let P=g[1].length<=2?"h3":"h4";t.push(`<${P}>${X(s(g[2]))}</${P}>`);continue}let k=h.match(/^[-*•]\s+(.+)$/);if(k){M(),y!=="ul"&&(u(),y="ul",t.push("<ul>")),t.push(`<li>${X(s(k[1]))}</li>`);continue}let I=h.match(/^\d+\.\s+(.+)$/);if(I){M(),y!=="ol"&&(u(),y="ol",t.push("<ol>")),t.push(`<li>${X(s(I[1]))}</li>`);continue}u(),E.push(X(s(h)))}M(),u()}return t.join("")}function ht(){let l=Number(new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Amsterdam",hour:"2-digit",hour12:!1}).format(new Date));return l>=5&&l<12?"Good morning":l>=12&&l<18?"Good afternoon":"Good evening"}function rt(){return new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Amsterdam",weekday:"short",day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit",hour12:!1}).format(new Date)}function F(l){if(!l)return"\u2014";if(/^\d{4}-\d{2}-\d{2}$/.test(l))return`${l} (All day)`;let o=new Date(l);return Number.isNaN(o.getTime())?l:new Intl.DateTimeFormat("nl-NL",{timeZone:"Europe/Amsterdam",weekday:"short",day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}).format(o)}function st(l,o,b){if(b||/^\d{4}-\d{2}-\d{2}$/.test(l||""))return{day:l||"\u2014",time:"All day"};let t=new Date(l),c=o?new Date(o):null;if(Number.isNaN(t.getTime()))return{day:l,time:""};let m=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Amsterdam",weekday:"short",day:"2-digit",month:"short"}).format(t),y=E=>new Intl.DateTimeFormat("nl-NL",{timeZone:"Europe/Amsterdam",hour:"2-digit",minute:"2-digit"}).format(E);return{day:m,time:c&&!Number.isNaN(c.getTime())?`${y(t)}\u2013${y(c)}`:y(t)}}function vt(l,o){if(!l||!o)return"";let b=Date.parse(`${l.slice(0,10)}T00:00:00Z`)-Date.parse(`${o}T00:00:00Z`);if(Number.isNaN(b))return"";let t=Math.round(b/864e5);return t<0?`${Math.abs(t)}d overdue`:t===0?"Today":t===1?"Tomorrow":`in ${t}d`}function at(l){let o=String(l||"").toLowerCase();return o.includes("boven")?"tag-boven":o.includes("op niveau")||o==="done"||o==="verified"||o==="ok"?"tag-ok":o.includes("deels")||o.includes("ontwikkeling")||o.includes("progress")||o.includes("repair")||o==="partial"?"tag-warn":o.includes("blind")||o.includes("error")||o.includes("blocked")?"tag-danger":o.includes("niet gepubliceerd")?"":"tag-info"}function ot(l,o,b=11){let t=Math.max(1,Math.min(o||b,b)),c=o>0?Math.round(l/o*t):0,m=[];for(let y=0;y<t;y+=1){let E=y<c?"done":y===c&&l<o?"active":"";m.push(`<div class="step-seg ${E}"></div>`)}return`<div class="step-bar" style="--steps:${t}">${m.join("")}</div>`}function dt({root:l,bridge:o}){let b=()=>{},t={requiresAuth:!!o.requiresAuth,authenticated:!o.requiresAuth,checkingAuth:!!o.requiresAuth,loginError:"",showToken:!1,tab:"home",schoolSubTab:"schedule",selectedKmCode:"KM5",loading:!1,syncing:!1,toast:null,confirmModal:null,cmdInput:"",cmdResults:null,dashboard:null,schedule:[],showHolidays:!1,showCompletedDeadlines:!1,schoolResults:[],resultsBlockFilter:"",schoolDocs:{totalCount:0,blocks:[],documents:[]},schoolFilter:{query:"",courseBlock:""},projects:[],tasks:[],taskFilter:{includeDone:!1,projectId:""},editingProjectId:null,decisionProjectId:null,editingEventUid:null,notes:[],noteQuery:"",expandedNoteIds:new Set,showNoteComposer:!1,showMasteryForm:!1,mastery:[],syncStatus:null,alieSessions:[],alieActiveSession:null,alieStreaming:!1,alieStreamText:"",alieStreamTools:[],alieDraft:""};function c(){let n=l.querySelector("#polaris-toast-slot");n&&(n.innerHTML=t.toast?`<div class="toast is-${t.toast.kind}" role="status">
          ${v(t.toast.kind==="error"?"alert":t.toast.kind==="ok"?"check":"spark",{size:14})}
          <span>${s(t.toast.message)}</span>
        </div>`:"")}function m(n,e="info"){t.toast={message:n,kind:e},c(),clearTimeout(m._t),m._t=setTimeout(()=>{t.toast=null,c()},3500)}function y({title:n,desc:e,confirmLabel:a="Confirm",danger:i=!0,onConfirm:d}){t.confirmModal={title:n,desc:e,confirmLabel:a,danger:i,onConfirm:d},f()}function E(){if(t.syncing||t.loading)return"syncing";let n=t.dashboard?.syncHealth;return n?n.timetableLatest?.status==="error"?"error":!n.timetableConfigured||n.timetableStale?"attention":"nominal":"nominal"}async function M(){let[n,e,a]=await Promise.all([o.searchNotes({limit:4}).catch(()=>({notes:[]})),o.listMastery({}).catch(()=>({items:[]})),o.listResults({category:"kennismeting"}).catch(()=>({results:[]}))]);if(t.notes=n.notes||[],t.mastery=e.items||[],a.results?.length){t.schoolResults=a.results;let i=a.results[a.results.length-1];i&&(t.selectedKmCode=i.code)}f()}async function u(n=t.tab){if(t.authenticated){t.loading=!0,f();try{if(n==="home"){let[e,a,i,d]=await Promise.all([o.getDashboard("home"),o.searchNotes({limit:4}).catch(()=>({notes:[]})),o.listMastery({}).catch(()=>({items:[]})),o.listResults({category:"kennismeting"}).catch(()=>({results:[]}))]);t.dashboard=e.dashboard,t.notes=a.notes||[],t.mastery=i.items||[],d.results?.length&&(t.schoolResults=d.results,t.selectedKmCode=d.results[d.results.length-1].code)}else if(n==="school"){let[e,a,i,d]=await Promise.all([o.getSchedule({days:60,includeAllDay:t.showHolidays,includeHolidays:t.showHolidays}),o.searchSchoolDocs({...t.schoolFilter,limit:60}),o.listTasks({includeDone:!0,limit:150}),o.listResults({})]);t.schedule=e.events||[],t.schoolDocs=a,t.tasks=i.tasks||[],t.schoolResults=d.results||[];let p=t.schoolResults.filter(T=>T.category==="kennismeting");p.length>0&&!p.some(T=>T.code===t.selectedKmCode)&&(t.selectedKmCode=p[p.length-1].code)}else if(n==="projects"){let[e,a]=await Promise.all([o.listProjects({}),o.listTasks({includeDone:t.taskFilter.includeDone,projectId:t.taskFilter.projectId||void 0,limit:150})]);t.projects=e.projects||[],t.tasks=a.tasks||[]}else if(n==="vault"){let[e,a]=await Promise.all([o.searchNotes({query:t.noteQuery||void 0,limit:60}),o.listMastery({})]);t.notes=e.notes||[],t.mastery=a.items||[]}else if(n==="sync")t.syncStatus=await o.getSyncStatus({historyLimit:20});else if(n==="alie"&&o.hasEmbeddedAlie){let e=await o.listAlieSessions();t.alieSessions=e.sessions||[];let a=t.alieActiveSession?.id||t.alieSessions[0]?.id||null;if(a){let i=await o.getAlieSession(a).catch(()=>null);t.alieActiveSession=i?.session||null}}}catch(e){m(e.message,"error")}finally{t.loading=!1,f(),n==="alie"&&w()}}}function w(){let n=document.getElementById("alie-msg-scroll");n&&(n.scrollTop=n.scrollHeight)}function h(){let n=document.getElementById("alie-stream-body");n&&(n.innerHTML=t.alieStreamText?`${et(t.alieStreamText)}<span class="alie-cursor"></span>`:'<span class="band-meta">THINKING &amp; CHECKING POLARIS CONTEXT...</span><span class="alie-cursor"></span>');let e=document.getElementById("alie-stream-tools");e&&t.alieStreamTools.length>0&&(e.innerHTML=t.alieStreamTools.map(a=>`<span class="tag tag-info">${s(a)}</span>`).join("")),w()}async function g(n,{newSession:e=!1,mode:a="general"}={}){let i=String(n||"").trim();if(!i||!o.hasEmbeddedAlie)return;if(t.alieStreaming){m("ALIE is already responding. Wait a moment or tap Stop.","info");return}t.tab="alie",t.alieDraft="",e&&(t.alieActiveSession=null);let d=t.alieActiveSession?.id||null;t.alieActiveSession||(t.alieActiveSession={id:"",title:i.slice(0,72),mode:a,agyConversationId:"",messages:[]}),t.alieActiveSession.messages.push({id:Date.now(),role:"user",content:i,tools:[],createdAt:new Date().toISOString()}),t.alieStreaming=!0,t.alieStreamText="",t.alieStreamTools=[],f(),w();let p=d;try{let T=await o.streamAlieChat({sessionId:d,prompt:i,mode:a,onEvent:(A,r)=>{A==="session"&&r.sessionId?(p=r.sessionId,t.alieActiveSession&&(t.alieActiveSession.id=r.sessionId,t.alieActiveSession.title=r.title||t.alieActiveSession.title)):A==="tool"&&r.toolName?t.alieStreamTools.includes(r.toolName)||(t.alieStreamTools.push(r.toolName),h()):A==="delta"&&r.text&&(t.alieStreamText+=r.text,h())}});T?.sessionId&&(p=T.sessionId),T?.message&&t.alieActiveSession?t.alieActiveSession.messages.push(T.message):t.alieStreamText&&t.alieActiveSession&&t.alieActiveSession.messages.push({id:Date.now()+1,role:"assistant",content:t.alieStreamText,tools:[...t.alieStreamTools],createdAt:new Date().toISOString()});let L=await o.listAlieSessions().catch(()=>null);L?.sessions&&(t.alieSessions=L.sessions)}catch(T){let L=!1;if(p){m("Reconnecting to POLARIS server...","info");for(let r=0;r<30;r+=1){await new Promise(U=>setTimeout(U,2e3));let $=await o.getAlieSession(p).catch(()=>null);if($?.session&&!$.busy){t.alieActiveSession=$.session,L=!0;break}}}L||(m(T.message,"error"),t.alieActiveSession&&t.alieActiveSession.messages.push({id:Date.now()+2,role:"error",content:T.message,tools:[],createdAt:new Date().toISOString()}));let A=await o.listAlieSessions().catch(()=>null);A?.sessions&&(t.alieSessions=A.sessions)}finally{t.alieStreaming=!1,t.alieStreamText="",t.alieStreamTools=[],f(),w()}}async function k(n,{mode:e="general",newSession:a=!1}={}){if(o.hasEmbeddedAlie)return g(n,{newSession:a,mode:e});if(o.askAlie)return o.askAlie(n,m);m("ALIE chat is not available on this surface.","info")}async function I(n){let e=String(n||"").trim();if(!e)return;t.cmdInput="";let a=e.toLowerCase();if(a==="/school"||a==="/schedule")return t.tab="school",t.schoolSubTab="schedule",t.cmdResults=null,u("school");if(a==="/results"||a==="/scores"||a==="/km")return t.tab="school",t.schoolSubTab="results",t.cmdResults=null,u("school");if(a==="/python")return t.tab="projects",t.taskFilter.projectId="python",t.cmdResults=null,u("projects");if(a==="/projects"||a==="/tasks")return t.tab="projects",t.cmdResults=null,u("projects");if(a==="/vault"||a==="/dojo")return t.tab="vault",t.cmdResults=null,u("vault");if(a==="/sync"){t.syncing=!0,f();try{let i=await o.syncTimetable();m(i.ok?`Synced ${i.totalParsed} events.`:i.error||"Sync failed.",i.ok?"ok":"error")}finally{t.syncing=!1}return u(t.tab)}if(a.startsWith("/task ")){let i=e.slice(6).trim();if(i)return await o.upsertTask({title:i,priority:"P2"}),m(`Queued task: ${i}`,"ok"),u("home")}if(a==="/alie"&&o.hasEmbeddedAlie)return t.tab="alie",t.cmdResults=null,u("alie");if(a.startsWith("/search ")||!o.canMessageAlie){let i=a.startsWith("/search ")?e.slice(8).trim():e;if(!i)return;let[d,p]=await Promise.all([o.searchSchoolDocs({query:i,limit:6}).catch(()=>({documents:[]})),o.searchNotes({query:i,limit:4}).catch(()=>({notes:[]}))]);t.cmdResults={query:i,docs:d.documents||[],notes:p.notes||[]},f();return}await k(e,{newSession:!0,mode:"general"})}function P(){let n=t.dashboard;if(!n)return'<div class="orbit-home" style="justify-content:center;align-items:center;"><canvas id="orbitCoreCanvas" class="orbit-canvas"></canvas><div class="core-kicker">INITIALIZING POLARIS CORE...</div></div>';let e=n.syncHealth,a=[...n.todayClasses,...n.upcomingClasses].slice(0,4),i=n.urgentTasks.find(S=>S.status==="in_progress")||n.urgentTasks[0]||null,d=n.urgentTasks.filter(S=>S!==i).slice(0,2),p=n.activeProjects.find(S=>S.id==="python")||n.activeProjects[0]||null,T=n.activeProjects.find(S=>S.id==="polaris")||null,L=t.schoolResults.filter(S=>S.category==="kennismeting").slice(-1)[0]||null,A=L?.scores?Object.entries(L.scores).map(([S,V])=>({comp:S,...V,ratio:tt(V.score).ratio})).sort((S,V)=>V.ratio-S.ratio):[],r=A[0]||null,$=A.length>1?A[A.length-1]:null,U=t.mastery.filter(S=>S.state==="In Repair").slice(0,2),z=i?vt(i.dueIso,n.todayDate):"",q=a[0]||null,nt=q?st(q.startIso,q.endIso,q.isAllDay):null,Q="";e.timetableConfigured?e.timetableLatest?.status==="error"?Q=`<div class="alert-strip danger"><span>Last timetable sync failed (cached classes preserved): ${s(e.timetableLatest.errorMessage)}</span><button class="btn btn-sm" data-action="sync-timetable">Retry</button></div>`:e.timetableStale&&(Q=`<div class="alert-strip info"><span>Timetable cache is over 6h old (last sync: ${s(F(e.timetableLastSuccess?.finishedAt))}).</span><button class="btn btn-sm btn-crimson" data-action="sync-timetable">Refresh</button></div>`):Q='<div class="alert-strip warn"><span>Windesheim timetable feed is not configured. Add it safely in Telemetry.</span><button class="btn btn-sm" data-action="go-tab" data-tab="sync">Configure</button></div>';let ut=o.canMessageAlie?"Prompt ALIE directly, or run /search, /task, /sync, /python, /results...":"Search 470 school docs & vault notes, or run /task <title>, /sync, /python, /results...";return`
      ${Q}
      <div class="orbit-home">
        <div class="orbit-grid">
          <!-- UPPER LEFT: 01 // ACTIVE DELIVERABLE LOCK -->
          <section class="hud-bracket">
            <div class="hud-head">
              <span>01 // DELIVERABLE LOCK</span>
              <button class="hud-link" data-action="go-tab" data-tab="school">OPEN &rarr;</button>
            </div>
            ${i?`
              <div class="hud-title">${s(i.title)}</div>
              <div class="hud-line">
                <span>Status</span>
                <strong class="mono" style="color:${i.status==="in_progress"?"var(--warn)":"var(--crimson-hot)"};">${i.status==="in_progress"?"WORKING ON":s(i.priority)}${z?` &middot; ${s(z.toUpperCase())}`:""}</strong>
              </div>
              <div class="hud-line">
                <span>Deadline</span>
                <strong class="mono">${s(i.dueIso?F(i.dueIso):i.deadlineLabel||"In class")}</strong>
              </div>
              ${d.map(S=>`<div class="hud-line"><span>${s(S.title)}</span><span class="mono">${s(S.dueIso?S.dueIso.slice(5,10):S.deadlineLabel)}</span></div>`).join("")}
              <div class="form-row" style="margin-top:4px;">
                <button class="btn btn-sm btn-crimson" data-action="complete-task" data-id="${i.id}">${v("check",{size:12})} Mark Done</button>
                ${o.canMessageAlie?`<button class="btn btn-sm btn-ghost" data-action="ask-dojo" data-topic="${s(i.title)}">Ask ALIE</button>`:""}
              </div>`:`<div class="hud-title">No urgent deadlines</div><div class="hud-line"><span>All active deliverables clear</span><span class="mono">${n.counts.openTasks} open</span></div>`}
          </section>

          <!-- CENTERPIECE: LIVING ALIE ORBITAL CORE -->
          <div class="orbit-core-column">
            <canvas id="orbitCoreCanvas" class="orbit-canvas" title="Click to pulse ALIE Core"></canvas>
            <div class="core-kicker">ALIE CORE // ${E().toUpperCase()}</div>
            <h2 class="core-greeting">${s(ht())}.</h2>
            <p class="core-readout">
              ${i?`Focus on <strong>${s(i.title)}</strong>${z?` (${s(z)})`:""}. `:""}${nt?`Next class: <strong>${s(q.summary)}</strong> on ${s(nt.day)}.`:`${n.counts.schoolDocuments} school docs &middot; ${n.counts.openTasks} open items.`}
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
              ${a.map((S,V)=>{let it=st(S.startIso,S.endIso,S.isAllDay);return`<div class="hud-line">
                    <strong class="mono" style="color:${/kennismeting|datapunt/i.test(S.summary)?"var(--crimson-hot)":V===0?"var(--text)":"var(--silver)"};">${s(it.day)} ${s(it.time.split("\u2013")[0])}</strong>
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
              ${ot(p.doneTasks,p.openTasks+p.doneTasks,11)}
              ${T?`<div class="hud-line" style="margin-top:4px;"><span>POLARIS OS</span><span class="mono">${s(T.currentPhase||T.status)}</span></div>`:""}`:'<div class="hud-title">No active tracks</div>'}
          </section>

          <!-- LOWER RIGHT: 04 // COMPETENCY & MEMORY -->
          <section class="hud-bracket align-right">
            <div class="hud-head">
              <span>04 // COMPETENCY &amp; MEMORY</span>
              <button class="hud-link" data-action="go-school-results">RADAR &rarr;</button>
            </div>
            <div class="hud-title">${L?`${s(L.code)} Signal`:"Study Dojo"}</div>
            ${r?`<div class="hud-line"><strong style="color:var(--ok);">${s(r.comp)} ${s(r.score)}</strong><span>${s(r.level)}</span></div>`:""}
            ${$?`<div class="hud-line"><strong style="color:var(--warn);">${s($.comp)} ${s($.score)}</strong><span>${s($.level)}</span></div>`:""}
            ${U.length>0?`<div class="hud-line"><strong style="color:var(--warn);">In Repair (${t.mastery.filter(S=>S.state==="In Repair").length})</strong><span>${s(U[0].topic.slice(0,34))}${U[0].topic.length>34?"\u2026":""}</span></div>`:`<div class="hud-line"><strong class="mono">${n.studySnapshot.verified}/${n.studySnapshot.total}</strong><span>Study Dojo Verified</span></div>`}
            <div class="hud-line">
              <span class="mono">${n.counts.schoolDocuments} docs &middot; ${n.counts.notes} notes</span>
              <span class="mono">${s(o.modeLabel||"LOCAL")}</span>
            </div>
          </section>
        </div>

        <!-- LIVING ALIE COMMAND BAR -->
        <div class="cmd-dock-wrap">
          ${t.cmdResults?`<div class="cmd-results-tray">
                  <div class="band-header">
                    <span class="band-kicker">SEARCH // "${s(t.cmdResults.query)}"</span>
                    <button class="hud-link" data-action="close-cmd-results">CLOSE [ESC]</button>
                  </div>
                  ${t.cmdResults.docs.length===0&&t.cmdResults.notes.length===0?'<div class="band-meta">No matching school documents or Knowledge Vault notes.</div>':`
                    ${t.cmdResults.notes.map(S=>`<div class="hud-line"><strong>[NOTE] ${s(S.title)}</strong><button class="hud-link" data-action="go-tab" data-tab="vault">OPEN VAULT</button></div>`).join("")}
                    ${t.cmdResults.docs.map(S=>`<div class="hud-line">
                          <span><strong>[${s(S.courseBlock)}]</strong> ${s(S.tocTitle||S.filename)}</span>
                          ${o.canOpenFile?`<button class="hud-link" data-action="open-file" data-path="${s(S.absPath)}">OPEN</button>`:`<span class="mono">${s(S.rootName)}</span>`}
                        </div>`).join("")}`}
                </div>`:""}
          <div class="cmd-bar">
            <span class="cmd-prefix">${o.canMessageAlie?"ALIE>":"CMD>"}</span>
            <input id="home-cmd-input" type="text" placeholder="${s(ut)}" value="${s(t.cmdInput)}" />
            <button class="btn btn-sm btn-primary" data-action="run-cmd">Execute</button>
          </div>
          <div class="cmd-chips">
            ${o.canMessageAlie?`<button class="cmd-chip" data-action="ask-briefing">${v("spark",{size:11})} Daily Briefing</button>`:""}
            <button class="cmd-chip" data-action="sync-timetable">${v("sync",{size:11})} Sync Timetable</button>
            <button class="cmd-chip" data-action="go-school-results">${v("award",{size:11})} KM1\u2013KM5 Radar</button>
            <button class="cmd-chip" data-action="open-python-course">${v("book",{size:11})} Python M0\u2013M10</button>
            <button class="cmd-chip" data-action="go-tab" data-tab="vault">${v("vault",{size:11})} Study Dojo</button>
          </div>
        </div>
      </div>
    `}function B(){let n=t.tasks.filter(r=>r.source==="brightspace_html"||r.source==="windesheim_results"),e=t.showCompletedDeadlines?n:n.filter(r=>r.status!=="done"),a=n.filter(r=>r.status==="done").length,i=t.schoolResults.filter(r=>r.category==="kennismeting"),d=i.find(r=>r.code===t.selectedKmCode)||i[i.length-1]||null,p=t.schoolResults.filter(r=>r.category==="datapunt"&&(!t.resultsBlockFilter||r.courseBlock===t.resultsBlockFilter)),T=[...new Set(t.schoolResults.filter(r=>r.category==="datapunt").map(r=>r.courseBlock))],L=(t.schoolDocs.blocks||[]).map(r=>`<option value="${s(r.courseBlock)}" ${t.schoolFilter.courseBlock===r.courseBlock?"selected":""}>${s(r.courseBlock)} (${r.count})</option>`).join(""),A="";if(t.schoolSubTab==="schedule")A=`
        <div class="mono-split">
          <section class="mono-col">
            <div class="band-header">
              <span class="band-kicker">${v("calendar",{size:14})} 01.A // POST-HOLIDAY SCHEDULE (60D)</span>
              <div class="stream-actions">
                <label class="band-meta" style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;">
                  <input id="toggle-holidays" type="checkbox" ${t.showHolidays?"checked":""} /> HOLIDAYS
                </label>
                <button class="btn btn-sm btn-primary" data-action="sync-timetable" ${t.syncing?"disabled":""}>${v("sync",{size:12})} Sync</button>
              </div>
            </div>
            <div class="stream-list">
              ${t.schedule.length===0?'<div class="empty-hairline">No upcoming sessions cached. Click Sync to fetch your latest Windesheim schedule.</div>':t.schedule.map(r=>{let $=st(r.startIso,r.endIso,r.isAllDay);return`
                  <div class="stream-row ${/kennismeting|datapunt/i.test(r.summary)?"is-focus":""}" style="flex-direction:column;">
                    <div class="sched-row">
                      <div class="sched-time">
                        <div class="sched-day">${s($.day)}</div>
                        <div>${s($.time)}</div>
                      </div>
                      <div class="stream-main">
                        <div class="stream-title">${s(r.summary)}</div>
                        <div class="stream-sub">
                          ${r.location?`<span class="mono">${v("pin",{size:11})} ${s(r.location)}</span>`:""}
                          ${r.teacher?`<span>${s(r.teacher)}</span>`:""}
                        </div>
                        ${r.userPrepNotes?`<div class="next-callout" style="margin-top:6px;"><strong>Prep:</strong> ${s(r.userPrepNotes)}</div>`:""}
                      </div>
                      <div class="stream-actions">
                        <button class="btn btn-sm" data-action="edit-prep" data-uid="${s(r.uid)}">${t.editingEventUid===r.uid?"Close":"Note"}</button>
                        ${o.canMessageAlie?`<button class="btn btn-sm btn-crimson" data-action="ask-dojo" data-topic="${s(r.summary)}">Dojo</button>`:""}
                      </div>
                    </div>
                    ${t.editingEventUid===r.uid?`<div class="form-row" style="width:100%;margin-top:8px;">
                            <input id="prep-note-input" class="grow" type="text" placeholder="Class preparation notes..." value="${s(r.userPrepNotes)}" />
                            <button class="btn btn-sm btn-primary" data-action="save-prep" data-uid="${s(r.uid)}">Save</button>
                          </div>`:""}
                  </div>`}).join("")}
            </div>
          </section>

          <section class="mono-col">
            <div class="band-header">
              <span class="band-kicker">${v("target",{size:14})} 01.B // DATAPUNTEN (${e.length} SHOWN &middot; ${a} DONE)</span>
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
                        <span class="tag ${r.status==="done"?"tag-ok":r.status==="in_progress"?"tag-warn":"tag-info"}">${s(r.status==="in_progress"?"Working On":r.status)}</span>
                        <span>${s(r.title)}</span>
                      </div>
                      <div class="stream-sub">
                        <span>${s(r.courseBlock)}</span>
                        <span class="mono">${s(r.dueIso?F(r.dueIso):r.deadlineLabel||"In class")}</span>
                      </div>
                      ${r.notes?`<div class="band-meta" style="margin-top:4px;font-family:var(--font-sans);">${s(r.notes.slice(0,160))}${r.notes.length>160?"\u2026":""}</div>`:""}
                    </div>
                    <div class="stream-actions">
                      ${r.status!=="done"?`<button class="btn btn-sm btn-crimson" data-action="complete-task" data-id="${r.id}">${v("check",{size:12})} Done</button>`:""}
                    </div>
                  </div>`).join("")}
            </div>
          </section>
        </div>
      `;else if(t.schoolSubTab==="results"){let r=["Analyseren","Adviseren","Ontwerpen","Realiseren","Manage & Control"];A=`
        <section class="mono-band">
          <div class="band-header">
            <span class="band-kicker">${v("award",{size:14})} 01.B // COMPETENCY RADAR &amp; KENNISMETING MATRIX</span>
            <div class="km-selector" role="group" aria-label="Select Kennismeting for radar">
              ${i.map($=>`<button class="km-btn ${d?.code===$.code?"active":""}" data-action="select-km" data-code="${s($.code)}">${s($.code)}</button>`).join("")}
            </div>
          </div>

          <div class="radar-shell">
            <div>
              ${ct(d)}
              ${d?.notes?`<div class="band-meta" style="text-align:center;font-family:var(--font-sans);margin-top:4px;">${s(d.notes)}</div>`:""}
            </div>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Test</th>${r.map($=>`<th>${s($)}</th>`).join("")}</tr></thead>
                <tbody>
                  ${i.map($=>`
                    <tr style="${d?.code===$.code?"background:var(--crimson-soft);":""}">
                      <td class="mono"><strong>${s($.code)}</strong></td>
                      ${r.map(U=>{let z=$.scores[U];return z?`<td><span class="tag ${at(z.level)}" title="${s(z.level)}">${s(z.score)}</span></td>`:'<td class="band-meta">\u2014</td>'}).join("")}
                    </tr>`).join("")}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section class="mono-band">
          <div class="band-header">
            <span class="band-kicker">${v("target",{size:14})} DATAPUNTEN ASSESSMENT LEDGER (${p.length})</span>
            <select id="results-block-filter" aria-label="Filter results by block">
              <option value="">All course blocks</option>
              ${T.map($=>`<option value="${s($)}" ${t.resultsBlockFilter===$?"selected":""}>${s($)}</option>`).join("")}
            </select>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Code</th><th>Block</th><th>Status</th><th>Criteria Breakdown</th></tr></thead>
              <tbody>
                ${p.map($=>`
                  <tr>
                    <td><strong class="mono">${s($.code)}</strong><div class="band-meta" style="font-family:var(--font-sans);">${s($.title)}</div></td>
                    <td>${s($.courseBlock)}</td>
                    <td><span class="tag ${at($.overallStatus)}">${s($.overallStatus)}</span></td>
                    <td style="color:var(--silver);">${s($.notes)}</td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </section>
      `}else A=`
        <section class="mono-band">
          <div class="band-header">
            <span class="band-kicker">${v("file",{size:14})} 01.C // SCHOOL DOCUMENT ARCHIVE (${t.schoolDocs.totalCount} FILES, READ-ONLY)</span>
            <button class="btn btn-sm" data-action="scan-school">${v("sync",{size:12})} Re-Scan Exports</button>
          </div>
          <div class="form-row">
            <input id="school-search-input" class="grow" type="text" placeholder="Search DP23, MQTT, ESP32, SQL, Reader..." value="${s(t.schoolFilter.query)}" />
            <select id="school-block-select" aria-label="Filter docs by block">
              <option value="">All course blocks</option>
              ${L}
            </select>
            <button class="btn btn-primary" data-action="filter-school">${v("search",{size:13})} Search</button>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Document</th><th>Block &amp; Tags</th><th>Root</th>${o.canOpenFile||o.canMessageAlie?"<th>Actions</th>":""}</tr></thead>
              <tbody>
                ${(t.schoolDocs.documents||[]).length===0?'<tr><td colspan="4"><div class="empty-hairline">No matching documents found.</div></td></tr>':t.schoolDocs.documents.map(r=>`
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
                      ${o.canOpenFile||o.canMessageAlie?`<td><div class="stream-actions">
                              ${o.canOpenFile?`<button class="btn btn-sm" data-action="open-file" data-path="${s(r.absPath)}">Open</button>`:""}
                              ${o.canMessageAlie?`<button class="btn btn-sm btn-crimson" data-action="ask-dojo" data-topic="${s(r.tocTitle||r.filename)}">Dojo</button>`:""}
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
        ${A}
      </div>
    `}function H(){let n=t.projects.map(e=>`<option value="${s(e.id)}">${s(e.name)}</option>`).join("");return`
      <div class="monolith-page">
        <div class="mono-split left-narrow">
          <section class="mono-col">
            <div class="band-header">
              <span class="band-kicker">${v("projects",{size:14})} 02.A // ACTIVE TRACKS (${t.projects.length})</span>
              <button class="btn btn-sm" data-action="discover-projects">Discover</button>
            </div>

            ${t.projects.length===0?'<div class="empty-hairline">No projects tracked.</div>':t.projects.map(e=>{let a=e.openTasks+e.doneTasks,i=t.editingProjectId===e.id,d=t.decisionProjectId===e.id;return`
                <div class="track-block">
                  <div class="band-header">
                    <div class="stream-title">
                      <span>${s(e.name)}</span>
                      <span class="tag tag-crimson">${s(e.priority)}</span>
                      <span class="tag tag-info">${s(e.status)}</span>
                    </div>
                    <div class="stream-actions">
                      <button class="btn btn-sm" data-action="toggle-edit-project" data-id="${s(e.id)}">${i?"Close":"Edit"}</button>
                      <button class="btn btn-sm" data-action="toggle-decision-form" data-id="${s(e.id)}">+ Decision</button>
                      ${o.canAttachContext?`<button class="btn btn-sm" data-action="attach-project" data-id="${s(e.id)}">${v("attach",{size:12})}</button>`:""}
                    </div>
                  </div>
                  <div class="stream-sub">
                    ${e.currentPhase?`<span>${s(e.currentPhase)}</span>`:""}
                    <span class="mono">${e.doneTasks}/${a} DONE</span>
                    <span class="mono">${e.decisions.length} DECISIONS</span>
                  </div>
                  ${a>0?ot(e.doneTasks,a,11):""}
                  ${e.nextStep?`<div class="next-callout"><strong>Next:</strong> ${s(e.nextStep)}</div>`:""}
                  ${e.blocker?`<div class="alert-strip danger" style="padding:7px 10px;"><span><strong>Blocker:</strong> ${s(e.blocker)}</span></div>`:""}
                  ${e.docs.length>0&&o.canOpenFile?`<div class="form-row">
                          <span class="band-meta">DOCS:</span>
                          ${e.docs.slice(0,4).map(p=>`<button class="btn btn-sm btn-ghost" data-action="open-file" data-path="${s(p)}">${v("file",{size:11})} ${s(p.split(/[\\/]/).pop())}</button>`).join("")}
                        </div>`:""}
                  ${e.decisions.length>0?`<div class="band-meta" style="font-family:var(--font-sans);color:var(--silver);"><strong style="color:var(--text);">Decision:</strong> ${s(e.decisions[0].decision)}</div>`:""}
                  ${d?`<div class="form-row" style="flex-direction:column;align-items:stretch;padding-top:6px;">
                          <input id="dec-title-${s(e.id)}" type="text" placeholder="Decision made..." />
                          <input id="dec-why-${s(e.id)}" type="text" placeholder="Rationale..." />
                          <div class="form-row">
                            <button class="btn btn-sm btn-primary" data-action="save-decision" data-id="${s(e.id)}">Record Decision</button>
                          </div>
                        </div>`:""}
                  ${i?`<div style="display:flex;flex-direction:column;gap:8px;padding-top:8px;border-top:1px solid var(--line-faint);">
                          <div class="form-row">
                            <select id="ep-status-${s(e.id)}">
                              ${["active","planned","paused","completed","archived"].map(p=>`<option value="${p}" ${e.status===p?"selected":""}>${p}</option>`).join("")}
                            </select>
                            <select id="ep-priority-${s(e.id)}">
                              ${["P1","P2","P3"].map(p=>`<option value="${p}" ${e.priority===p?"selected":""}>${p}</option>`).join("")}
                            </select>
                            <input id="ep-phase-${s(e.id)}" class="grow" type="text" placeholder="Phase" value="${s(e.currentPhase)}" />
                          </div>
                          <input id="ep-next-${s(e.id)}" type="text" placeholder="Next concrete step" value="${s(e.nextStep)}" />
                          <input id="ep-blocker-${s(e.id)}" type="text" placeholder="Blocker (empty if none)" value="${s(e.blocker)}" />
                          <div class="form-row" style="justify-content:space-between;">
                            <button class="btn btn-sm btn-primary" data-action="save-project" data-id="${s(e.id)}">Save</button>
                            <button class="btn btn-sm btn-danger" data-action="confirm-delete-project" data-id="${s(e.id)}" data-name="${s(e.name)}">Remove</button>
                          </div>
                        </div>`:""}
                </div>`}).join("")}
          </section>

          <section class="mono-col">
            <div class="band-header">
              <span class="band-kicker">${v("check",{size:14})} 02.B // MISSION QUEUE &amp; MODULES (${t.tasks.length})</span>
              <div class="stream-actions">
                <select id="filter-task-project" aria-label="Filter tasks by project">
                  <option value="">All projects</option>
                  ${t.projects.map(e=>`<option value="${s(e.id)}" ${t.taskFilter.projectId===e.id?"selected":""}>${s(e.name)}</option>`).join("")}
                </select>
                <label class="band-meta" style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;">
                  <input id="toggle-done-tasks" type="checkbox" ${t.taskFilter.includeDone?"checked":""} /> DONE
                </label>
              </div>
            </div>

            <div class="form-row">
              <input id="new-task-title" class="grow" type="text" placeholder="Add a concrete task or study milestone..." />
              <select id="new-task-priority" aria-label="Priority"><option value="P1">P1</option><option value="P2" selected>P2</option><option value="P3">P3</option></select>
              <select id="new-task-project" aria-label="Project"><option value="">No project</option>${n}</select>
            </div>
            <div class="form-row">
              <input id="new-task-due" type="date" aria-label="Optional due date" />
              <select id="new-task-recur" aria-label="Recurrence"><option value="">One-off</option><option value="daily">Daily</option><option value="weekdays">Weekdays</option><option value="weekly">Weekly</option></select>
              <button class="btn btn-primary" data-action="add-task">${v("plus",{size:13})} Queue Task</button>
            </div>

            <div class="stream-list">
              ${t.tasks.length===0?'<div class="empty-hairline">No tasks in this filter.</div>':t.tasks.map(e=>`
                  <div class="stream-row ${e.status==="in_progress"?"is-focus":""}">
                    <div class="stream-main">
                      <div class="stream-title" style="${e.status==="done"?"text-decoration:line-through;opacity:0.55;":""}">
                        <span class="tag ${e.priority==="P1"?"tag-crimson":e.priority==="P2"?"tag-info":""}">${s(e.priority)}</span>
                        ${e.status==="in_progress"?'<span class="tag tag-warn">Working On</span>':""}
                        <span>${s(e.title)}</span>
                      </div>
                      <div class="stream-sub">
                        <span class="mono">${s(e.dueIso?F(e.dueIso):e.deadlineLabel||"Self-paced")}</span>
                        ${e.projectId?`<span class="tag">${s(e.projectId)}</span>`:""}
                        ${e.recurrenceRule?`<span class="tag">Recurs: ${s(e.recurrenceRule)}</span>`:""}
                      </div>
                      ${e.notes?`<div class="band-meta" style="margin-top:4px;font-family:var(--font-sans);">${s(e.notes.slice(0,150))}${e.notes.length>150?"\u2026":""}</div>`:""}
                    </div>
                    <div class="stream-actions">
                      ${e.status!=="done"?`<button class="btn btn-sm btn-crimson" data-action="complete-task" data-id="${e.id}">${v("check",{size:12})} Done</button>`:""}
                      <button class="btn btn-sm btn-ghost" data-action="confirm-delete-task" data-id="${e.id}" data-title="${s(e.title)}" aria-label="Delete task">${v("trash",{size:13})}</button>
                    </div>
                  </div>`).join("")}
            </div>
          </section>
        </div>
      </div>
    `}function O(){let n=[{key:"In Repair",label:"IN REPAIR // PRIORITY FOCUS",cls:"tag-warn"},{key:"Blind Spots",label:"BLIND SPOTS // QUEUED",cls:"tag-danger"},{key:"Verified",label:"VERIFIED MASTERY",cls:"tag-ok"}],e=t.mastery.filter(a=>a.state==="Verified").length;return`
      <div class="monolith-page">
        <div class="mono-split even">
          <section class="mono-col">
            <div class="band-header">
              <span class="band-kicker">${v("vault",{size:14})} 03.A // KNOWLEDGE VAULT (${t.notes.length})</span>
              <button class="btn btn-sm btn-primary" data-action="toggle-note-composer">${t.showNoteComposer?"Close":"+ New Note"}</button>
            </div>
            <div class="form-row">
              <input id="vault-search" class="grow" type="text" placeholder="Full-text search notes (FTS5)..." value="${s(t.noteQuery)}" />
              <button class="btn" data-action="search-notes">${v("search",{size:13})} Search</button>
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
              ${t.notes.length===0?'<div class="empty-hairline">No knowledge entries match this query.</div>':t.notes.map(a=>{let i=t.expandedNoteIds.has(a.id),d=i||a.bodyMd.length<=260?a.bodyMd:`${a.bodyMd.slice(0,260)}\u2026`;return`
                  <div class="stream-row" style="flex-direction:column;">
                    <div class="band-header" style="width:100%;">
                      <div class="stream-title">${s(a.title)}</div>
                      <div class="stream-actions">
                        ${a.bodyMd.length>260?`<button class="btn btn-sm btn-ghost" data-action="toggle-note-expand" data-id="${a.id}">${i?"Collapse":"Read Full"}</button>`:""}
                        ${o.canAttachContext?`<button class="btn btn-sm" data-action="attach-note" data-id="${a.id}">${v("attach",{size:12})}</button>`:""}
                        <button class="btn btn-sm btn-ghost" data-action="confirm-delete-note" data-id="${a.id}" data-title="${s(a.title)}" aria-label="Delete note">${v("trash",{size:13})}</button>
                      </div>
                    </div>
                    <div class="stream-sub">
                      ${(a.tags||[]).map(p=>`<span class="tag">${s(p)}</span>`).join("")}
                      <span class="mono">${s(F(a.updatedAt))}</span>
                    </div>
                    <div class="note-body">${s(d)}</div>
                  </div>`}).join("")}
            </div>
          </section>

          <section class="mono-col">
            <div class="band-header">
              <span class="band-kicker">${v("spark",{size:14})} 03.B // STUDY DOJO MASTERY (${e}/${t.mastery.length})</span>
              <button class="btn btn-sm" data-action="toggle-mastery-form">${t.showMasteryForm?"Close":"+ Track Topic"}</button>
            </div>
            ${ot(e,t.mastery.length,Math.min(t.mastery.length||9,12))}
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
            ${n.map(a=>{let i=t.mastery.filter(d=>d.state===a.key);return i.length===0?"":`
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <div class="band-meta" style="margin-bottom:4px;">${s(a.label)} (${i.length})</div>
                    <div class="stream-list">
                      ${i.map(d=>`
                        <div class="stream-row">
                          <div class="stream-main">
                            <div class="stream-title"><span class="tag ${a.cls}">${s(d.state)}</span> ${s(d.topic)}</div>
                            <div class="stream-sub">
                              ${d.course?`<span>${s(d.course)}</span>`:""}
                              ${d.evidenceNotes?`<span>${s(d.evidenceNotes)}</span>`:""}
                            </div>
                          </div>
                          ${o.canMessageAlie?`<button class="btn btn-sm btn-crimson" data-action="ask-dojo" data-topic="${s(d.topic)}">Practice</button>`:""}
                        </div>`).join("")}
                    </div>
                  </div>`}).join("")||'<div class="empty-hairline">No Study Dojo topics tracked yet.</div>'}
          </section>
        </div>
      </div>
    `}function j(){let n=t.syncStatus;return n?`
      <div class="monolith-page">
        <div class="mono-split even" style="border-bottom:1px solid var(--line);">
          <section class="mono-col">
            <div class="band-header">
              <span class="band-kicker">${v("shield",{size:14})} 04.A // ALIE SIGNAL &amp; TIMETABLE SECRET</span>
              <span class="tag ${n.timetableSecret?.configured?"tag-ok":"tag-warn"}">${n.timetableSecret?.configured?"Configured":"Unconfigured"}</span>
            </div>
            <canvas id="telemetryWaveform" class="waveform-canvas" aria-hidden="true"></canvas>
            <div class="band-meta" style="font-family:var(--font-sans);">
              Saved strictly inside owner-only <code>secrets.json</code> (outside Git and never exposed to LLM context).
              ${n.timetableSecret?.maskedUrl?`<div class="mono" style="margin-top:6px;color:var(--text);word-break:break-all;">${s(n.timetableSecret.maskedUrl)}</div>`:""}
            </div>
            <div class="form-row">
              <input id="secret-ical-url" class="grow" type="password" placeholder="Update Windesheim HTTPS iCal URL..." />
              <button class="btn btn-primary" data-action="save-ical-url">Save Secret</button>
            </div>
            <div class="form-row">
              <button class="btn btn-crimson" data-action="sync-timetable" ${t.syncing?"disabled":""}>${v("sync",{size:12})} Sync Timetable</button>
              <button class="btn" data-action="scan-school">${v("file",{size:12})} Scan School Docs</button>
              ${o.canLogout?`<button class="btn btn-danger" data-action="logout">${v("logout",{size:12})} Sign Out</button>`:""}
            </div>
          </section>

          <section class="mono-col">
            <div class="band-header">
              <span class="band-kicker">${v("backup",{size:14})} 04.B // VERIFIED BACKUPS &amp; SNAPSHOTS</span>
              <span class="band-meta">${(n.backups||[]).length} RETAINED</span>
            </div>
            <div class="band-meta" style="font-family:var(--font-sans);">
              Online SQLite snapshots pass <code>PRAGMA integrity_check</code> and strictly exclude <code>secrets.json</code>.
            </div>
            <div class="form-row">
              <button class="btn btn-primary" data-action="create-backup">${v("backup",{size:12})} Create Backup</button>
              <button class="btn" data-action="export-snapshot">${v("export",{size:12})} Export JSON + MD</button>
            </div>
            <div class="stream-list">
              ${(n.backups||[]).length===0?'<div class="empty-hairline">No backups created yet.</div>':n.backups.slice(0,5).map(e=>`
                  <div class="stream-row">
                    <div class="stream-main">
                      <div class="stream-title mono" style="font-size:11.5px;">${s(e.filename)}</div>
                      <div class="stream-sub"><span>${(e.sizeBytes/1024).toFixed(1)} KB</span><span class="mono">${s(F(e.createdAt))}</span></div>
                    </div>
                    <span class="tag tag-ok">Verified</span>
                  </div>`).join("")}
            </div>
          </section>
        </div>

        <section class="mono-band">
          <div class="band-header">
            <span class="band-kicker">${v("sync",{size:14})} 04.C // SYNCHRONIZATION AUDIT LEDGER</span>
            <span class="band-meta">${(n.recentRuns||[]).length} RECORDED RUNS</span>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Source</th><th>Status</th><th>Delta (+ / ~ / -)</th><th>Finished</th><th>Detail</th></tr></thead>
              <tbody>
                ${(n.recentRuns||[]).length===0?'<tr><td colspan="5"><div class="empty-hairline">No synchronization runs logged yet.</div></td></tr>':n.recentRuns.map(e=>`
                    <tr>
                      <td class="mono"><strong>${s(e.source)}</strong></td>
                      <td><span class="tag ${at(e.status)}">${s(e.status)}</span></td>
                      <td class="mono">+${e.addedCount} / ~${e.updatedCount} / -${e.removedCount}</td>
                      <td class="mono">${s(F(e.finishedAt))}</td>
                      <td style="color:var(--silver);">${s(e.errorMessage||(e.httpStatus?`HTTP ${e.httpStatus}`:"OK"))}</td>
                    </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    `:'<div class="mono-band"><div class="empty-hairline">Loading system telemetry...</div></div>'}function D(){let n=t.alieActiveSession,e=n?.messages||[];return`
      <div class="alie-shell">
        <aside class="alie-rail">
          <div class="band-header">
            <span class="band-kicker">${v("spark",{size:13})} ALIE THREADS</span>
            <button class="btn btn-sm btn-primary" data-action="alie-new-session" ${t.alieStreaming?"disabled":""}>${v("plus",{size:12})} New</button>
          </div>
          <div class="alie-session-list">
            ${t.alieSessions.length===0?'<div class="band-meta" style="padding:10px 4px;">No saved conversations yet.</div>':t.alieSessions.map(a=>`
                <div class="alie-session-row ${n?.id===a.id?"active":""}">
                  <button class="alie-session-pick" data-action="alie-pick-session" data-id="${s(a.id)}">
                    <span class="alie-session-title">${s(a.title)}</span>
                    <span class="alie-session-meta">${a.messageCount} msgs &middot; ${s(F(a.updatedAt))}</span>
                  </button>
                  <button class="btn btn-sm btn-ghost" data-action="alie-delete-session" data-id="${s(a.id)}" data-title="${s(a.title)}" aria-label="Delete thread">${v("trash",{size:12})}</button>
                </div>`).join("")}
          </div>
        </aside>

        <section class="alie-main">
          <div class="alie-header">
            <div>
              <div class="band-kicker">${v("spark",{size:13})} ALIE // NEURAL LINK</div>
              <div class="band-meta">${s(n?.title||"Ready on polaris-server \xB7 Linked to live POLARIS database")}</div>
            </div>
            <div class="stream-actions">
              <button class="btn btn-sm" data-action="alie-new-session" ${t.alieStreaming?"disabled":""}>${v("plus",{size:12})} New Thread</button>
            </div>
          </div>

          <div class="alie-mobile-sessions">
            <select id="alie-mobile-select" class="grow" aria-label="Switch ALIE thread" ${t.alieStreaming?"disabled":""}>
              <option value="">+ New Thread</option>
              ${t.alieSessions.map(a=>`<option value="${s(a.id)}" ${n?.id===a.id?"selected":""}>${s(a.title.slice(0,42))} (${a.messageCount})</option>`).join("")}
            </select>
            ${n?.id?`<button class="btn btn-sm btn-ghost" data-action="alie-delete-session" data-id="${s(n.id)}" data-title="${s(n.title)}" aria-label="Delete thread">${v("trash",{size:13})}</button>`:""}
          </div>

          <div id="alie-msg-scroll" class="alie-messages">
            ${e.length===0&&!t.alieStreaming?`
              <div class="alie-empty">
                <h2>ALIE ONLINE // POLARIS</h2>
                <p>Connected directly to your live Windesheim timetable, KM1\u2013KM5 scores, 470 school docs, Python M0\u2013M10 curriculum, and Study Dojo mastery tracker.</p>
                <div class="cmd-chips">
                  <button class="cmd-chip" data-action="alie-quick-prompt" data-mode="briefing" data-prompt="ALIE, give me a concise POLARIS briefing: active Datapunt focus, upcoming post-holiday Windesheim classes, Python progress, and the single highest-value next step.">${v("spark",{size:11})} Daily Briefing</button>
                  <button class="cmd-chip" data-action="alie-quick-prompt" data-mode="dojo" data-prompt="ALIE, start an AI Study Dojo session on DP23 (TO & Testplan). Check my POLARIS mastery status and school docs first.">${v("target",{size:11})} Study Dojo: DP23</button>
                  <button class="cmd-chip" data-action="alie-quick-prompt" data-mode="dojo" data-prompt="ALIE, start a Study Dojo diagnostic on Python M1\u2013M2 (Variables, Strings, Lists & Loops) from Python Crash Course.">${v("book",{size:11})} Python M1\u2013M2</button>
                  <button class="cmd-chip" data-action="alie-quick-prompt" data-mode="dojo" data-prompt="ALIE, review my KM5 competency results in POLARIS and suggest a focused Study Dojo drill for my weakest axis.">${v("award",{size:11})} KM5 Weakness Drill</button>
                </div>
              </div>`:`
              ${e.map(a=>`
                <article class="alie-msg is-${s(a.role)}">
                  <div class="alie-msg-head">
                    <strong>${a.role==="user"?"YOU":a.role==="error"?"SYSTEM":"ALIE"}</strong>
                    <span>${a.durationSeconds?`${a.durationSeconds.toFixed(1)}s &middot; `:""}${s(F(a.createdAt))}</span>
                  </div>
                  ${a.tools&&a.tools.length>0?`<div class="alie-tools-row">${a.tools.map(i=>`<span class="tag tag-info">${s(i)}</span>`).join("")}</div>`:""}
                  <div class="alie-md">${a.role==="user"?`<p>${s(a.content).replace(/\n/g,"<br/>")}</p>`:et(a.content)}</div>
                </article>`).join("")}
              ${t.alieStreaming?`
                <article class="alie-msg is-assistant">
                  <div class="alie-msg-head">
                    <strong>ALIE // STREAMING</strong>
                    <span>LIVE</span>
                  </div>
                  <div id="alie-stream-tools" class="alie-tools-row">
                    ${t.alieStreamTools.map(a=>`<span class="tag tag-info">${s(a)}</span>`).join("")}
                  </div>
                  <div id="alie-stream-body" class="alie-md">
                    ${t.alieStreamText?`${et(t.alieStreamText)}<span class="alie-cursor"></span>`:'<span class="band-meta">THINKING &amp; CHECKING POLARIS CONTEXT...</span><span class="alie-cursor"></span>'}
                  </div>
                </article>`:""}`}
          </div>

          <div class="alie-composer">
            <div class="alie-composer-row">
              <textarea id="alie-chat-input" placeholder="Message ALIE (Study Dojo, DP23 prep, Python, schedule, tasks)..." ${t.alieStreaming?"disabled":""}>${s(t.alieDraft)}</textarea>
              ${t.alieStreaming?`<button class="btn btn-danger" style="min-height:44px;" data-action="alie-stop">${v("close",{size:13})} Stop</button>`:`<button class="btn btn-primary" style="min-height:44px;" data-action="alie-send">${v("arrowRight",{size:14})} Send</button>`}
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
          ${t.loginError?`<div class="alert-strip danger" style="width:100%;padding:8px 10px;"><span>${s(t.loginError)}</span></div>`:""}
          <div style="width:100%;display:flex;flex-direction:column;gap:8px;margin-top:6px;text-align:left;">
            <label for="login-token" class="band-meta">SERVER ACCESS TOKEN</label>
            <div class="form-row">
              <input id="login-token" class="grow" type="${t.showToken?"text":"password"}" placeholder="Paste access token..." autocomplete="current-password" />
              <button class="btn" type="button" data-action="toggle-show-token" aria-label="Toggle visibility">${v("eye",{size:14})}</button>
            </div>
            <button class="btn btn-primary" style="width:100%;min-height:38px;" data-action="login">${v("shield",{size:14})} Authenticate Device</button>
            <div class="band-meta" style="text-align:center;font-family:var(--font-sans);">Paired once via 30-day HttpOnly session cookie.</div>
          </div>
        </div>
      </div>
    `}function R(){if(!t.confirmModal)return"";let n=t.confirmModal;return`
      <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-heading">
        <div class="modal-box">
          <h3 id="modal-heading" class="modal-title">${v("alert",{size:16})} ${s(n.title)}</h3>
          <p class="modal-desc">${s(n.desc)}</p>
          <div class="modal-actions">
            <button class="btn btn-ghost" data-action="modal-cancel">Cancel</button>
            <button class="btn ${n.danger?"btn-danger":"btn-primary"}" data-action="modal-confirm">${s(n.confirmLabel)}</button>
          </div>
        </div>
      </div>
    `}function N(){b(),b=()=>{};let n=E(),e=document.getElementById("orbitCoreCanvas");if(e){b=J(e,{status:n,interactive:!0,onPulse:()=>{let d=document.getElementById("home-cmd-input");d&&d.focus()}});return}let a=document.getElementById("loginCoreCanvas");if(a){b=J(a,{status:"nominal",interactive:!1});return}let i=document.getElementById("telemetryWaveform");i&&(b=lt(i,{status:n}))}function f(){if(b(),b=()=>{},t.checkingAuth){l.innerHTML='<div class="login-gate"><div style="display:flex;flex-direction:column;align-items:center;gap:12px;"><canvas id="loginCoreCanvas" style="width:150px;height:150px;"></canvas><div class="band-meta">ESTABLISHING LINK TO POLARIS...</div></div></div>',N();return}if(t.requiresAuth&&!t.authenticated){l.innerHTML=C(),N();return}let n=[{id:"home",idx:"00",label:"Core",short:"Core",ico:"spark",badge:null},{id:"school",idx:"01",label:"School",short:"School",ico:"school",badge:null},{id:"projects",idx:"02",label:"Execution",short:"Exec",ico:"projects",badge:t.dashboard?.counts?.openTasks??null},{id:"vault",idx:"03",label:"Vault",short:"Vault",ico:"vault",badge:t.dashboard?.counts?.notes??null},{id:"sync",idx:"04",label:"Telemetry",short:"Sync",ico:"sync",badge:null}],e=E(),a=e==="error"?"":e==="attention"?"warn":"ok",i=e==="syncing"?"SYNCING":e==="error"?"ERROR":e==="attention"?"STALE":"NOMINAL",d="";t.tab==="home"?d=P():t.tab==="school"?d=B():t.tab==="projects"?d=H():t.tab==="vault"?d=O():t.tab==="sync"?d=j():t.tab==="alie"&&(d=D()),l.innerHTML=`
      <div class="os-frame">
        <header class="top-strip">
          <button class="strip-brand" data-action="go-tab" data-tab="home" title="Return to Sovereign Orbit">
            <span class="pulse-dot ${a}"></span>
            <span>POLARIS</span>
            <span class="sep">// ALIE</span>
          </button>

          <nav class="top-nav" aria-label="Primary modules">
            ${n.map(p=>`
              <button class="top-nav-btn ${t.tab===p.id?"active":""}" data-action="go-tab" data-tab="${p.id}">
                <span class="idx">${p.idx}</span>
                <span>${p.label}</span>
                ${p.badge!==null&&p.badge!==void 0?`<span class="cnt">${p.badge}</span>`:""}
              </button>`).join("")}
          </nav>

          <div class="strip-right">
            <span class="live-clock-text" id="liveAmsterdamClock">${s(rt())}</span>
            <span class="live-status-pill"><span class="pulse-dot ${a}"></span>${i}</span>
            ${o.hasEmbeddedAlie?`<button class="alie-launch-btn ${t.tab==="alie"?"active":""}" data-action="go-tab" data-tab="alie" title="Open ALIE Neural Console">${v("spark",{size:12})} ALIE</button>`:""}
            <button class="btn btn-sm btn-ghost" data-action="refresh" ${t.loading?"disabled":""} title="Refresh data" aria-label="Refresh">${v("sync",{size:13})}</button>
          </div>
        </header>

        <main class="os-stage">${d}</main>
      </div>

      <nav class="mobile-dock" aria-label="Mobile navigation">
        ${n.map(p=>`
          <button class="dock-btn ${t.tab===p.id?"active":""}" data-action="go-tab" data-tab="${p.id}">
            ${v(p.ico,{size:17})}
            <span>${p.short}</span>
          </button>`).join("")}
      </nav>

      ${R()}
      <div id="polaris-toast-slot">${t.toast?`<div class="toast is-${t.toast.kind}" role="status">
              ${v(t.toast.kind==="error"?"alert":t.toast.kind==="ok"?"check":"spark",{size:14})}
              <span>${s(t.toast.message)}</span>
            </div>`:""}</div>
    `,N()}setInterval(()=>{let n=document.getElementById("liveAmsterdamClock");n&&(n.textContent=rt())},3e4);async function W(){let n=document.getElementById("login-token")?.value?.trim();if(!n){t.loginError="Enter your server access token.",f();return}t.loginError="";try{await o.login(n),t.authenticated=!0,await u("home")}catch(e){t.loginError=e.message,f()}}return l.addEventListener("click",async n=>{let e=n.target.closest("[data-action]");if(!e)return;let a=e.dataset.action;try{if(a==="toggle-show-token"){t.showToken=!t.showToken;let i=document.getElementById("login-token")?.value||"";f();let d=document.getElementById("login-token");d&&(d.value=i)}else if(a==="login")await W();else if(a==="logout")await o.logout(),t.authenticated=!1,f();else if(a==="modal-cancel")t.confirmModal=null,f();else if(a==="modal-confirm"){let i=t.confirmModal?.onConfirm;t.confirmModal=null,f(),i&&await i()}else if(a==="close-cmd-results")t.cmdResults=null,f();else if(a==="run-cmd"){let i=document.getElementById("home-cmd-input")?.value||"";await I(i)}else if(a==="go-tab")t.tab=e.dataset.tab,t.cmdResults=null,await u(t.tab);else if(a==="school-subtab")t.schoolSubTab=e.dataset.sub,f();else if(a==="select-km")t.selectedKmCode=e.dataset.code,f();else if(a==="go-school-results")t.tab="school",t.schoolSubTab="results",await u("school");else if(a==="open-python-course")t.tab="projects",t.taskFilter.projectId="python",await u("projects");else if(a==="refresh")await u(t.tab);else if(a==="sync-timetable"){t.syncing=!0,f();try{let i=await o.syncTimetable();m(i.ok?`Synced ${i.totalParsed} timetable events.`:i.error||"Timetable sync failed.",i.ok?"ok":"error")}finally{t.syncing=!1}await u(t.tab)}else if(a==="scan-school"){t.syncing=!0,f();try{let i=await o.scanSchoolDocs();m(`Indexed ${i.totalIndexed} school docs (${i.deadlinesImported} deadlines).`,"ok")}finally{t.syncing=!1}await u(t.tab)}else if(a==="filter-school")t.schoolFilter.query=document.getElementById("school-search-input")?.value||"",t.schoolFilter.courseBlock=document.getElementById("school-block-select")?.value||"",await u("school");else if(a==="open-file")o.openFile&&await o.openFile(e.dataset.path,m);else if(a==="edit-prep")t.editingEventUid=t.editingEventUid===e.dataset.uid?null:e.dataset.uid,f();else if(a==="save-prep"){let i=e.dataset.uid,d=document.getElementById("prep-note-input")?.value??"";await o.updateEventNotes(i,d),t.editingEventUid=null,m("Saved class prep note.","ok"),await u("school")}else if(a==="discover-projects"){let i=await o.discoverProjects();m(`Workspace scan complete (${i.discovered} checked, +${i.added} new).`,"ok"),await u("projects")}else if(a==="toggle-edit-project")t.editingProjectId=t.editingProjectId===e.dataset.id?null:e.dataset.id,t.decisionProjectId=null,f();else if(a==="toggle-decision-form")t.decisionProjectId=t.decisionProjectId===e.dataset.id?null:e.dataset.id,t.editingProjectId=null,f();else if(a==="save-decision"){let i=e.dataset.id,d=document.getElementById(`dec-title-${i}`)?.value?.trim(),p=document.getElementById(`dec-why-${i}`)?.value?.trim()||"";if(!d)return m("Enter a decision summary first.","error");await o.logDecision({projectId:i,decision:d,rationale:p}),t.decisionProjectId=null,m("Decision logged.","ok"),await u("projects")}else if(a==="save-project"){let i=e.dataset.id;await o.upsertProject({id:i,status:document.getElementById(`ep-status-${i}`)?.value,priority:document.getElementById(`ep-priority-${i}`)?.value,currentPhase:document.getElementById(`ep-phase-${i}`)?.value,nextStep:document.getElementById(`ep-next-${i}`)?.value,blocker:document.getElementById(`ep-blocker-${i}`)?.value}),t.editingProjectId=null,m("Project updated.","ok"),await u("projects")}else if(a==="confirm-delete-project"){let i=e.dataset.id,d=e.dataset.name;y({title:`Remove "${d}" from POLARIS`,desc:"Removes this project from POLARIS tracking and ignores it on future workspace discovery. Files on disk are untouched.",confirmLabel:"Remove",danger:!0,onConfirm:async()=>{await o.deleteProject(i),t.editingProjectId=null,m(`Removed "${d}".`,"ok"),await u("projects")}})}else if(a==="add-task"){let i=document.getElementById("new-task-title")?.value?.trim();if(!i)return m("Enter a task title first.","error");let d=document.getElementById("new-task-due")?.value||"";await o.upsertTask({title:i,priority:document.getElementById("new-task-priority")?.value||"P2",projectId:document.getElementById("new-task-project")?.value||null,dueIso:d?`${d}T17:00:00+01:00`:null,recurrenceRule:document.getElementById("new-task-recur")?.value||""}),m("Task queued.","ok"),await u("projects")}else if(a==="complete-task"){let i=await o.completeTask(Number(e.dataset.id));m(i.nextRecurringTask?"Done \u2014 next recurring task scheduled.":"Marked done.","ok"),await u(t.tab)}else if(a==="confirm-delete-task"){let i=Number(e.dataset.id),d=e.dataset.title;y({title:"Delete Task",desc:`Permanently delete "${d}"?`,confirmLabel:"Delete",danger:!0,onConfirm:async()=>{await o.deleteTask(i),m("Task deleted.","ok"),await u("projects")}})}else if(a==="toggle-note-composer")t.showNoteComposer=!t.showNoteComposer,f();else if(a==="toggle-mastery-form")t.showMasteryForm=!t.showMasteryForm,f();else if(a==="toggle-note-expand"){let i=Number(e.dataset.id);t.expandedNoteIds.has(i)?t.expandedNoteIds.delete(i):t.expandedNoteIds.add(i),f()}else if(a==="search-notes")t.noteQuery=document.getElementById("vault-search")?.value||"",await u("vault");else if(a==="add-note"){let i=document.getElementById("note-title")?.value?.trim(),d=document.getElementById("note-body")?.value||"",p=document.getElementById("note-tags")?.value||"";if(!i)return m("Enter a note title first.","error");let T=p.split(",").map(L=>L.trim()).filter(Boolean);await o.upsertNote({title:i,bodyMd:d,tags:T}),t.showNoteComposer=!1,m("Saved to Knowledge Vault.","ok"),await u("vault")}else if(a==="confirm-delete-note"){let i=Number(e.dataset.id),d=e.dataset.title;y({title:"Delete Knowledge Note",desc:`Permanently delete "${d}"?`,confirmLabel:"Delete",danger:!0,onConfirm:async()=>{await o.deleteNote(i),m("Note deleted.","ok"),await u("vault")}})}else if(a==="save-mastery"){let i=document.getElementById("m-topic")?.value?.trim(),d=document.getElementById("m-course")?.value?.trim()||"",p=document.getElementById("m-state")?.value||"Blind Spots",T=document.getElementById("m-evidence")?.value?.trim()||"";if(!i)return m("Enter a topic first.","error");await o.upsertMastery({topic:i,course:d,state:p,evidenceNotes:T}),t.showMasteryForm=!1,m(`Saved mastery: ${i} (${p}).`,"ok"),await u("vault")}else if(a==="save-ical-url"){let i=document.getElementById("secret-ical-url")?.value?.trim();if(!i)return m("Paste your HTTPS Windesheim iCal URL first.","error");await o.setTimetableUrl(i),m("Saved timetable secret.","ok"),await u("sync")}else if(a==="create-backup"){let i=await o.createBackup();m(`Verified backup: ${i.filename}`,"ok"),await u("sync")}else if(a==="export-snapshot"){let i=await o.exportSnapshot();m(`Exported snapshot (${i.counts.tasks} tasks, ${i.counts.notes} notes).`,"ok"),await u("sync")}else if(a==="ask-briefing")await k("ALIE, give me a concise POLARIS briefing: active Datapunt focus, upcoming post-holiday Windesheim classes, Python progress, and the single highest-value next step.",{newSession:!0,mode:"briefing"});else if(a==="ask-dojo")await k(`ALIE, start an AI Study Dojo session on "${e.dataset.topic}". Check my POLARIS mastery status and relevant school materials first.`,{newSession:!0,mode:"dojo"});else if(a==="alie-new-session")t.alieActiveSession=null,t.alieDraft="",f(),document.getElementById("alie-chat-input")?.focus();else if(a==="alie-pick-session"){let i=await o.getAlieSession(e.dataset.id);t.alieActiveSession=i.session||null,f(),w()}else if(a==="alie-delete-session"){let i=e.dataset.id,d=e.dataset.title||"this thread";y({title:"Delete ALIE Thread",desc:`Remove "${d}" from POLARIS history?`,confirmLabel:"Delete",danger:!0,onConfirm:async()=>{await o.deleteAlieSession(i),t.alieActiveSession?.id===i&&(t.alieActiveSession=null),m("Deleted thread.","ok"),await u("alie")}})}else if(a==="alie-send"){let i=document.getElementById("alie-chat-input")?.value||t.alieDraft;await g(i,{newSession:!t.alieActiveSession?.id})}else if(a==="alie-stop")await o.cancelAlieTurn(),m("Stopping ALIE...","info");else if(a==="alie-quick-prompt")await g(e.dataset.prompt,{newSession:!0,mode:e.dataset.mode||"general"});else if(a==="attach-project"&&o.attachContext){let i=await o.getProject(e.dataset.id);i.project&&await o.attachContext(`Project: ${i.project.name}`,JSON.stringify(i.project,null,2),m)}else if(a==="attach-note"&&o.attachContext){let i=t.notes.find(d=>d.id===Number(e.dataset.id));i&&await o.attachContext(`Note: ${i.title}`,`# ${i.title}

${i.bodyMd}`,m)}}catch(i){m(i.message,"error")}}),l.addEventListener("input",n=>{n.target.id==="home-cmd-input"?t.cmdInput=n.target.value:n.target.id==="alie-chat-input"&&(t.alieDraft=n.target.value)}),l.addEventListener("change",async n=>{if(n.target.id==="toggle-done-tasks")t.taskFilter.includeDone=n.target.checked,await u("projects");else if(n.target.id==="filter-task-project")t.taskFilter.projectId=n.target.value,await u("projects");else if(n.target.id==="toggle-holidays")t.showHolidays=n.target.checked,await u("school");else if(n.target.id==="toggle-done-deadlines")t.showCompletedDeadlines=n.target.checked,f();else if(n.target.id==="results-block-filter")t.resultsBlockFilter=n.target.value,f();else if(n.target.id==="alie-mobile-select"){let e=n.target.value;if(!e)t.alieActiveSession=null,f();else{let a=await o.getAlieSession(e);t.alieActiveSession=a.session||null,f(),w()}}}),l.addEventListener("keydown",async n=>{if(n.key==="Escape"){t.confirmModal?(t.confirmModal=null,f()):t.cmdResults&&(t.cmdResults=null,f());return}n.key==="Enter"&&(n.target.id==="login-token"?(n.preventDefault(),await W()):n.target.id==="home-cmd-input"?(n.preventDefault(),await I(n.target.value)):n.target.id==="alie-chat-input"&&!n.shiftKey?(n.preventDefault(),await g(n.target.value,{newSession:!t.alieActiveSession?.id})):n.target.id==="school-search-input"?(n.preventDefault(),t.schoolFilter.query=n.target.value,t.schoolFilter.courseBlock=document.getElementById("school-block-select")?.value||"",await u("school")):n.target.id==="vault-search"?(n.preventDefault(),t.noteQuery=n.target.value,await u("vault")):n.target.id==="new-task-title"&&(n.preventDefault(),l.querySelector('[data-action="add-task"]')?.click()))}),{state:t,render:f,loadTabData:u,setAuthState({authenticated:n,checkingAuth:e=!1}){t.authenticated=n,t.checkingAuth=e,f()},applyExternalDashboard(n,e){t.dashboard=n,e&&(t.tab=e),t.loading=!1,f(),t.tab==="home"?M():u(t.tab)}}}var bt=document.getElementById("root"),_=null;async function x(l,{method:o="GET",query:b=null,body:t=null}={}){let c=l;if(b){let M=new URLSearchParams;for(let[w,h]of Object.entries(b))h!=null&&h!==""&&M.set(w,String(h));let u=M.toString();u&&(c+=`?${u}`)}let m={method:o,credentials:"same-origin",headers:{}};t!==null&&(m.headers["Content-Type"]="application/json",m.body=JSON.stringify(t));let y=await fetch(c,m),E=await y.json().catch(()=>({}));if(y.status===401&&l!=="/api/auth/login")throw _&&_.setAuthState({authenticated:!1,checkingAuth:!1}),new Error(E.error||"Session expired. Sign in again.");if(!y.ok)throw new Error(E.error||`Request failed (HTTP ${y.status})`);return E}var K={requiresAuth:!0,canMessageAlie:!1,hasEmbeddedAlie:!1,canAttachContext:!1,canOpenFile:!1,canLogout:!0,modeLabel:"WEB // PWA",async login(l){let o=await x("/api/auth/login",{method:"POST",body:{token:l}}),b=!!o?.alieAvailable;return K.hasEmbeddedAlie=b,K.canMessageAlie=b,o},async logout(){return K.hasEmbeddedAlie=!1,K.canMessageAlie=!1,x("/api/auth/logout",{method:"POST"})},getAlieStatus:()=>x("/api/alie/status"),listAlieSessions:()=>x("/api/alie/sessions"),getAlieSession:l=>x(`/api/alie/sessions/${encodeURIComponent(l)}`),deleteAlieSession:l=>x(`/api/alie/sessions/${encodeURIComponent(l)}`,{method:"DELETE"}),cancelAlieTurn:()=>x("/api/alie/cancel",{method:"POST"}),async streamAlieChat({sessionId:l=null,prompt:o,mode:b="general",onEvent:t=()=>{}}){let c=await fetch("/api/alie/chat",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json",Accept:"text/event-stream"},body:JSON.stringify({sessionId:l,prompt:o,mode:b})});if(c.status===401)throw _&&_.setAuthState({authenticated:!1,checkingAuth:!1}),new Error("Session expired. Sign in again.");if(!c.ok){let w=await c.json().catch(()=>({}));throw new Error(w.error||`ALIE request failed (HTTP ${c.status})`)}if(!c.body||typeof c.body.getReader!="function")throw new Error("Streaming is not supported by this browser.");let m=c.body.getReader(),y=new TextDecoder("utf-8"),E="",M=null,u=w=>{if(!w.trim()||w.trim().startsWith(":"))return;let h="message",g=[];for(let k of w.split(/\r?\n/))k.startsWith("event:")?h=k.slice(6).trim():k.startsWith("data:")&&g.push(k.slice(5).trim());if(g.length!==0)try{let k=JSON.parse(g.join(`
`));t(h,k),h==="done"&&(M=k)}catch{}};for(;;){let{value:w,done:h}=await m.read();if(h)break;E+=y.decode(w,{stream:!0});let g=E.split(/\r?\n\r?\n/);E=g.pop()||"";for(let k of g)u(k)}return E.trim()&&u(E),M},getDashboard:l=>x("/api/dashboard",{query:{tab:l}}),getSchedule:l=>x("/api/schedule",{query:l}),syncTimetable:()=>x("/api/sync/timetable",{method:"POST"}),updateEventNotes:(l,o)=>x(`/api/schedule/${encodeURIComponent(l)}/notes`,{method:"PATCH",body:{notes:o}}),scanSchoolDocs:()=>x("/api/sync/school-docs",{method:"POST"}),searchSchoolDocs:l=>x("/api/school/docs",{query:l}),listResults:l=>x("/api/school/results",{query:l}),listProjects:l=>x("/api/projects",{query:l}),getProject:l=>x(`/api/projects/${encodeURIComponent(l)}`),discoverProjects:()=>x("/api/projects/discover",{method:"POST"}),upsertProject:l=>x("/api/projects",{method:"POST",body:l}),deleteProject:l=>x(`/api/projects/${encodeURIComponent(l)}`,{method:"DELETE",query:{ignoreFutureDiscovery:"true"}}),logDecision:l=>x(`/api/projects/${encodeURIComponent(l.projectId)}/decisions`,{method:"POST",body:l}),listTasks:l=>x("/api/tasks",{query:l}),upsertTask:l=>x("/api/tasks",{method:"POST",body:l}),completeTask:l=>x(`/api/tasks/${l}/complete`,{method:"POST"}),deleteTask:l=>x(`/api/tasks/${l}`,{method:"DELETE"}),searchNotes:l=>x("/api/vault/notes",{query:l}),upsertNote:l=>x("/api/vault/notes",{method:"POST",body:l}),deleteNote:l=>x(`/api/vault/notes/${l}`,{method:"DELETE"}),listMastery:l=>x("/api/vault/mastery",{query:l}),upsertMastery:l=>x("/api/vault/mastery",{method:"POST",body:l}),getSyncStatus:l=>x("/api/sync/status",{query:l}),setTimetableUrl:l=>x("/api/system/timetable-url",{method:"POST",body:{url:l}}),createBackup:()=>x("/api/system/backup",{method:"POST",body:{}}),exportSnapshot:()=>x("/api/system/export",{method:"POST"})},Y=dt({root:bt,bridge:K});_=Y;async function ft(){document.documentElement.dataset.theme="dark",Y.render();try{let o=await(await fetch("/api/ping",{credentials:"same-origin"})).json(),b=!!(o.authenticated&&o.alieAvailable);K.hasEmbeddedAlie=b,K.canMessageAlie=b,Y.setAuthState({authenticated:!!o.authenticated,checkingAuth:!1}),o.authenticated&&await Y.loadTabData("home")}catch{Y.setAuthState({authenticated:!1,checkingAuth:!1})}}ft();
