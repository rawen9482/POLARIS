var se=()=>typeof window<"u"&&window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;function pe(t,{status:s="nominal",interactive:l=!0,onPulse:i=null}={}){if(!t)return()=>{};let n=t.getContext("2d");if(!n)return()=>{};let e=0,r=0,g=0,f=0,$=0,y=0,b=!1,u=()=>document.documentElement.dataset.theme==="light";function m(){let N=t.getBoundingClientRect(),S=Math.max(Math.min(N.width||292,N.height||292),140),L=Math.min(window.devicePixelRatio||1,2);return t.width=Math.round(S*L),t.height=Math.round(S*L),n.setTransform(L,0,0,L,0,0),S}let T=m();function C(){b||(T=m(),se()&&D(performance.now()))}function j(N){if(!l)return;let S=t.getBoundingClientRect();if(!S.width||!S.height)return;let L=((N.clientX-S.left)/S.width-.5)*2,z=((N.clientY-S.top)/S.height-.5)*2;g=Math.max(-1,Math.min(1,L))*6,f=Math.max(-1,Math.min(1,z))*6}function F(){g=0,f=0}function P(){r=1,i&&i(),se()&&D(performance.now())}l&&(t.addEventListener("pointermove",j),t.addEventListener("pointerleave",F),t.addEventListener("click",P)),window.addEventListener("resize",C);function D(N){if(b)return;let S=u(),L=T/2,z=T/2,A=T*.455;$+=(g-$)*.08,y+=(f-y)*.08,r*=.91,n.clearRect(0,0,T,T);let w=S?"#0284c7":"#42C8FF",G=S?"2, 132, 199":"66, 200, 255",J="20, 125, 206",Z=S?"#C51F3A":"#FF405C",_=S?"197, 31, 58":"255, 64, 92",k="#F59E0B",de="245, 158, 11",ee=S?"15, 23, 42":"234, 242, 255",H=s==="error",te=s==="attention",p=s==="thinking",d=s==="syncing",c=H?Z:te?k:w,o=H?_:te?de:G,v=Z,E=_,I=d?3.8:p?3:H?1.8:1,B=n.createRadialGradient(L+$*.45,z+y*.45,A*.04,L,z,A*1.06);if(B.addColorStop(0,`rgba(${H?_:G}, ${(S?.16:.24)+r*.2})`),B.addColorStop(.42,`rgba(${J}, ${S?.06:.11})`),B.addColorStop(1,`rgba(${J}, 0)`),n.fillStyle=B,n.beginPath(),n.arc(L,z,A*1.06,0,Math.PI*2),n.fill(),r>.03){let R=A*(.24+(1-r)*.74);n.strokeStyle=`rgba(${_}, ${r*.65})`,n.lineWidth=1.4,n.beginPath(),n.arc(L,z,R,0,Math.PI*2),n.stroke()}n.save(),n.translate(L+$*.2,z+y*.2),n.strokeStyle=`rgba(${o}, ${S?.22:.18})`,n.lineWidth=1,n.beginPath(),n.arc(0,0,A*.99,0,Math.PI*2),n.stroke(),n.rotate(N*11e-5*I);let U=72;for(let R=0;R<U;R+=1){let V=R/U*Math.PI*2,Y=R%18===0,K=R%6===0,Q=A*(Y?.87:K?.9:.935),$e=A*.975;n.strokeStyle=Y?`rgba(${o}, 0.72)`:K?`rgba(${ee}, 0.28)`:`rgba(${ee}, 0.1)`,n.lineWidth=Y?1.5:K?1.1:.75,n.beginPath(),n.moveTo(Math.cos(V)*Q,Math.sin(V)*Q),n.lineTo(Math.cos(V)*$e,Math.sin(V)*$e),n.stroke()}n.strokeStyle=c,n.lineWidth=2.1,n.lineCap="butt",n.beginPath(),n.arc(0,0,A*.84,-.75,.95),n.stroke(),n.strokeStyle=`rgba(${E}, ${p||H?.92:.68})`,n.lineWidth=1.75,n.beginPath(),n.arc(0,0,A*.84,Math.PI-.45,Math.PI+.55),n.stroke(),n.restore(),n.save(),n.translate(L+$*.42,z+y*.42),n.rotate(-N*22e-5*I);let O=12,he=.085,be=Math.PI*2/O;for(let R=0;R<O;R+=1){let V=R*be+he,Y=(R+1)*be-he,K=R===0||p&&R===6||H&&R%3===0,Q=R%3===1||R%4===2;n.strokeStyle=K?`rgba(${E}, 0.72)`:Q?`rgba(${o}, 0.48)`:`rgba(${ee}, 0.12)`,n.lineWidth=K||Q?3.4:2,n.beginPath(),n.arc(0,0,A*.72,V,Y),n.stroke()}n.setLineDash([2.5,5.5]),n.strokeStyle=`rgba(${o}, 0.3)`,n.lineWidth=1,n.beginPath(),n.arc(0,0,A*.58,0,Math.PI*2),n.stroke(),n.setLineDash([]),n.strokeStyle=`rgba(${o}, 0.82)`,n.lineWidth=1.5,n.beginPath(),n.arc(0,0,A*.58,.35,1.85),n.stroke();let Oe=Math.cos(1.85)*(A*.58),Pe=Math.sin(1.85)*(A*.58);n.fillStyle=c,n.beginPath(),n.arc(Oe,Pe,2.8,0,Math.PI*2),n.fill();let je=Math.cos(Math.PI+1.85)*(A*.58),Be=Math.sin(Math.PI+1.85)*(A*.58);n.fillStyle=v,n.beginPath(),n.arc(je,Be,2.3,0,Math.PI*2),n.fill(),n.restore();let fe=1+Math.sin(N*.0018)*.028+r*.09;n.save(),n.translate(L+$*.72,z+y*.72),n.scale(fe,fe),n.strokeStyle=`rgba(${o}, 0.38)`,n.lineWidth=1.1,n.beginPath(),n.arc(0,0,A*.43,0,Math.PI*2),n.stroke(),n.save(),n.rotate(N*28e-5*I),n.strokeStyle=`rgba(${ee}, 0.14)`,n.lineWidth=.8;for(let R=0;R<4;R+=1){let V=R*Math.PI/2+Math.PI/4;n.beginPath(),n.moveTo(Math.cos(V)*(A*.22),Math.sin(V)*(A*.22)),n.lineTo(Math.cos(V)*(A*.43),Math.sin(V)*(A*.43)),n.stroke()}n.restore(),n.fillStyle=`rgba(${o}, ${S?.12:.14})`,n.strokeStyle=c,n.lineWidth=1.35,n.beginPath();for(let R=0;R<8;R+=1){let V=-Math.PI/2+R/8*Math.PI*2,Y=R%2===0?A*.4:A*.125,K=Math.cos(V)*Y,Q=Math.sin(V)*Y;R===0?n.moveTo(K,Q):n.lineTo(K,Q)}n.closePath(),n.fill(),n.stroke(),n.restore(),n.save(),n.translate(L+$*.9,z+y*.9),n.fillStyle=S?"#ffffff":"#080B12",n.strokeStyle=c,n.lineWidth=1.75,n.beginPath(),n.arc(0,0,A*.125,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle=v,n.beginPath(),n.arc(0,0,A*.05+r*2.5,0,Math.PI*2),n.fill(),n.restore(),se()||(e=requestAnimationFrame(D))}return D(performance.now()),()=>{b=!0,cancelAnimationFrame(e),window.removeEventListener("resize",C),l&&(t.removeEventListener("pointermove",j),t.removeEventListener("pointerleave",F),t.removeEventListener("click",P))}}function ye(t,{status:s="nominal"}={}){if(!t)return()=>{};let l=t.getContext("2d");if(!l)return()=>{};let i=0,n=!1,e=()=>document.documentElement.dataset.theme==="light";function r(){let y=t.getBoundingClientRect(),b=Math.max(y.width||360,200),u=Math.max(y.height||82,66),m=Math.min(window.devicePixelRatio||1,2);return t.width=Math.round(b*m),t.height=Math.round(u*m),l.setTransform(m,0,0,m,0,0),{w:b,h:u}}let g=r();function f(){n||(g=r(),se()&&$(performance.now()))}window.addEventListener("resize",f);function $(y){if(n)return;let{w:b,h:u}=g,m=u/2,T=e();l.clearRect(0,0,b,u);let C=s==="error"?"rgba(255, 64, 92, 0.92)":s==="attention"?"rgba(245, 158, 11, 0.9)":"rgba(66, 200, 255, 0.92)",j=s==="attention"?"rgba(245, 158, 11, 0.42)":"rgba(255, 64, 92, 0.52)";l.strokeStyle=T?"rgba(15, 23, 42, 0.12)":"rgba(66, 200, 255, 0.12)",l.lineWidth=1,l.beginPath(),l.moveTo(0,m),l.lineTo(b,m),l.stroke();let F=[{amp:u*.32,freq:.017,speed:.0013,color:C,lw:1.75},{amp:u*.2,freq:.028,speed:-.0019,color:j,lw:1.25},{amp:u*.11,freq:.043,speed:.0024,color:T?"rgba(15, 23, 42, 0.18)":"rgba(234, 242, 255, 0.2)",lw:.85}];for(let P of F){l.strokeStyle=P.color,l.lineWidth=P.lw,l.beginPath();for(let D=0;D<=b;D+=3){let N=Math.sin(D/b*Math.PI),S=m+Math.sin(D*P.freq+y*P.speed)*P.amp*N*(.74+.26*Math.cos(D*.009-y*.001));D===0?l.moveTo(D,S):l.lineTo(D,S)}l.stroke()}se()||(i=requestAnimationFrame($))}return $(performance.now()),()=>{n=!0,cancelAnimationFrame(i),window.removeEventListener("resize",f)}}function a(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function le(t){return t.replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/\*([^*\n]+)\*/g,"<em>$1</em>")}function X(t){let s=String(t||"").replace(/\r\n/g,`
`);if(!s.trim())return"";let l=s.split(/(```[\s\S]*?```)/g),i=[];for(let n of l){if(n.startsWith("```")&&n.endsWith("```")){let y=n.slice(3,-3).replace(/^[a-zA-Z0-9_+-]*\n/,"");i.push(`<pre><code>${a(y)}</code></pre>`);continue}let e=n.split(`
`),r=null,g=[],f=()=>{g.length>0&&(i.push(`<p>${g.join("<br/>")}</p>`),g=[])},$=()=>{r&&(i.push(`</${r}>`),r=null)};for(let y of e){let b=y.trim();if(!b){f(),$();continue}let u=b.match(/^(#{1,4})\s+(.+)$/);if(u){f(),$();let C=u[1].length<=2?"h3":"h4";i.push(`<${C}>${le(a(u[2]))}</${C}>`);continue}let m=b.match(/^[-*•]\s+(.+)$/);if(m){f(),r!=="ul"&&($(),r="ul",i.push("<ul>")),i.push(`<li>${le(a(m[1]))}</li>`);continue}let T=b.match(/^\d+\.\s+(.+)$/);if(T){f(),r!=="ol"&&($(),r="ol",i.push("<ol>")),i.push(`<li>${le(a(T[1]))}</li>`);continue}$(),g.push(le(a(b)))}f(),$()}return i.join("")}function ke(t=new Date){let s=Number(new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Amsterdam",hour:"2-digit",hour12:!1}).format(t));return s>=5&&s<12?"Good morning":s>=12&&s<18?"Good afternoon":"Good evening"}function ue(t=new Date){return new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Amsterdam",weekday:"short",day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit",hour12:!1}).format(t)}function Ee(t,s=17,l=0){if(!t||!/^\d{4}-\d{2}-\d{2}$/.test(t))return null;let[i,n,e]=t.split("-").map(Number),r=String(s).padStart(2,"0"),g=String(l).padStart(2,"0");try{let f=new Date(Date.UTC(i,n-1,e,s,l,0)),b=(new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Amsterdam",timeZoneName:"longOffset",hour:"2-digit",minute:"2-digit"}).formatToParts(f).find(m=>m.type==="timeZoneName")?.value||"GMT+01:00").match(/GMT([+-]\d{2}:\d{2})/),u=b?b[1]:"+01:00";return`${t}T${r}:${g}:00${u}`}catch{return`${t}T${r}:${g}:00+01:00`}}function M(t){if(!t)return"\u2014";if(/^\d{4}-\d{2}-\d{2}$/.test(t))return`${t} (All day)`;let s=new Date(t);return Number.isNaN(s.getTime())?t:new Intl.DateTimeFormat("nl-NL",{timeZone:"Europe/Amsterdam",weekday:"short",day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}).format(s)}function ae(t,s,l){if(l||/^\d{4}-\d{2}-\d{2}$/.test(t||""))return{day:t||"\u2014",time:"All day"};let i=new Date(t),n=s?new Date(s):null;if(Number.isNaN(i.getTime()))return{day:t,time:""};let e=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Amsterdam",weekday:"short",day:"2-digit",month:"short"}).format(i),r=g=>new Intl.DateTimeFormat("nl-NL",{timeZone:"Europe/Amsterdam",hour:"2-digit",minute:"2-digit"}).format(g);return{day:e,time:n&&!Number.isNaN(n.getTime())?`${r(i)}\u2013${r(n)}`:r(i)}}function Se(t,s){if(!t||!s)return"";let l=Date.parse(`${t.slice(0,10)}T00:00:00Z`)-Date.parse(`${s}T00:00:00Z`);if(Number.isNaN(l))return"";let i=Math.round(l/864e5);return i<0?`${Math.abs(i)}d overdue`:i===0?"Today":i===1?"Tomorrow":`in ${i}d`}function ne(t){let s=String(t||"").toLowerCase();return s.includes("boven")?"tag-boven":s.includes("op niveau")||s==="done"||s==="verified"||s==="ok"||s==="active"?"tag-ok":s.includes("deels")||s.includes("ontwikkeling")||s.includes("progress")||s.includes("repair")||s==="partial"?"tag-warn":s.includes("blind")||s.includes("error")||s.includes("blocked")||s==="inactive"||s==="failed"?"tag-danger":s.includes("niet gepubliceerd")?"":"tag-info"}function q(t,s,l=11,{tone:i="blue"}={}){let n=Math.max(1,Math.min(s||l,l)),e=s>0?Math.round(t/s*n):0,r=[];for(let g=0;g<n;g+=1){let f=g<e?`done tone-${i}`:g===e&&t<s?"active":"";r.push(`<div class="step-seg ${f}"></div>`)}return`<div class="step-bar" style="--steps:${n}">${r.join("")}</div>`}function me(t,s=16){let l=Math.max(0,Math.min(100,Math.round(t||0))),i=Math.round(l/100*s),n=l>=90?"danger":l>=75?"warn":"blue",e=[];for(let r=0;r<s;r+=1)e.push(`<div class="step-seg ${r<i?`done tone-${n}`:""}"></div>`);return`<div class="step-bar meter" style="--steps:${s}">${e.join("")}</div>`}function ie(t){return(Number(t||0)/1024**3).toFixed(1)}function xe(t){let s=Math.max(0,Math.floor(Number(t||0))),l=Math.floor(s/86400),i=Math.floor(s%86400/3600),n=Math.floor(s%3600/60);return l>0?`${l}d ${i}h ${n}m`:`${i}h ${n}m`}var Fe={home:'<path d="M3 10.5L12 3l9 7.5"/><path d="M5.5 9.5V20h13V9.5"/><path d="M9.5 20v-5.5h5V20"/>',school:'<path d="M2.5 9.5L12 4.5l9.5 5L12 14.5 2.5 9.5z"/><path d="M6 11.5v5c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-5"/><path d="M21.5 9.5v6"/>',projects:'<rect x="3.5" y="4" width="7" height="7" rx="1.5"/><rect x="13.5" y="4" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="6.5" rx="1.5"/><path d="M13.5 16.75h7M17 13.5v6.5"/>',vault:'<path d="M5 4.5h11a2 2 0 0 1 2 2v13l-6-3-6 3v-13a2 2 0 0 1 2-2z"/><path d="M9 9h6"/>',sync:'<path d="M20 12a8 8 0 0 0-13.7-5.6L4 8.5"/><path d="M4 4.5v4h4"/><path d="M4 12a8 8 0 0 0 13.7 5.6L20 15.5"/><path d="M20 19.5v-4h-4"/>',calendar:'<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 9.5h17M8 3.5v3M16 3.5v3"/>',clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',pin:'<path d="M12 20.5s6.5-5.2 6.5-10a6.5 6.5 0 1 0-13 0c0 4.8 6.5 10 6.5 10z"/><circle cx="12" cy="10.5" r="2.2"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',trash:'<path d="M4.5 7h15M9.5 7V4.5h5V7M7 7l1 12.5h8L17 7"/><path d="M10.5 11v5M13.5 11v5"/>',edit:'<path d="M15.5 4.5l4 4L9 19H5v-4L15.5 4.5z"/>',spark:'<path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3z"/>',attach:'<path d="M20.5 11.5l-8.4 8.4a5 5 0 0 1-7.1-7.1l9.2-9.2a3.3 3.3 0 0 1 4.7 4.7l-9.2 9.2a1.6 1.6 0 0 1-2.3-2.3l8.1-8.1"/>',file:'<path d="M6.5 3.5h7.5l4.5 4.5v12.5h-12V3.5z"/><path d="M14 3.5V8h4.5"/>',search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20"/>',shield:'<path d="M12 3l7.5 3v6c0 4.6-3.2 7.8-7.5 9-4.3-1.2-7.5-4.4-7.5-9V6L12 3z"/><path d="M9 12.2l2 2 4-4.2"/>',backup:'<ellipse cx="12" cy="6.5" rx="7.5" ry="3"/><path d="M4.5 6.5v5c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-5"/><path d="M4.5 11.5v5c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-5"/>',export:'<path d="M12 4v11"/><path d="M8 8l4-4 4 4"/><path d="M4.5 15.5v3a1.5 1.5 0 0 0 1.5 1.5h12a1.5 1.5 0 0 0 1.5-1.5v-3"/>',logout:'<path d="M9.5 4.5H5.5a1.5 1.5 0 0 0-1.5 1.5v12a1.5 1.5 0 0 0 1.5 1.5h4"/><path d="M15 8.5l4 3.5-4 3.5"/><path d="M19 12H9.5"/>',alert:'<path d="M12 4L3.5 19h17L12 4z"/><path d="M12 9.5v4.5"/><circle cx="12" cy="16.5" r="0.6" fill="currentColor"/>',award:'<circle cx="12" cy="9" r="5"/><path d="M9 13.5L7.5 21 12 18.8 16.5 21 15 13.5"/>',target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',book:'<path d="M4.5 5.5A2.5 2.5 0 0 1 7 3h12.5v16.5H7a2.5 2.5 0 0 0-2.5 2.5V5.5z"/><path d="M4.5 19.5A2.5 2.5 0 0 1 7 17h12.5"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',eye:'<path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z"/><circle cx="12" cy="12" r="2.5"/>',arrowRight:'<path d="M5 12h14M13 6l6 6-6 6"/>',decision:'<circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="6.5" r="2.5"/><circle cx="12" cy="17.5" r="2.5"/><path d="M8.5 8.2L11 15.2M15.5 8.2L13 15.2"/>',play:'<polygon points="7 5 19 12 7 19 7 5"/>',server:'<rect x="3.5" y="4.5" width="17" height="6" rx="1"/><rect x="3.5" y="13.5" width="17" height="6" rx="1"/><circle cx="7" cy="7.5" r="0.8" fill="currentColor"/><circle cx="7" cy="16.5" r="0.8" fill="currentColor"/>',car:'<path d="M5 13l1.6-4.6A2 2 0 0 1 8.5 7h7a2 2 0 0 1 1.9 1.4L19 13"/><rect x="3.5" y="13" width="17" height="5" rx="1.5"/><circle cx="7.5" cy="18" r="1.5"/><circle cx="16.5" cy="18" r="1.5"/>',message:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8A2.5 2.5 0 0 1 17.5 16H9l-5 4v-4.5V5.5z"/><path d="M8.5 8.5h7M8.5 11.8h4.5"/>'};function h(t,{size:s=16,className:l=""}={}){let i=Fe[t]||"";return`<svg class="p-ico ${l}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${i}</svg>`}function we({state:t}){let s=t.alieActiveSession,l=s?.messages||[],i=t.dashboard?.counts?.schoolDocuments,n=typeof i=="number"?`${i} school docs`:"indexed school docs",e=t.alieMode||"general",r=[{id:"general",label:"Algemeen"},{id:"prep",label:"Voorbereiden"},{id:"dojo",label:"Study Dojo"}];return`
    <div class="alie-shell">
      <aside class="alie-rail">
        <div class="band-header">
          <span class="band-kicker">${h("spark",{size:13})} ALIE THREADS</span>
          <button class="btn btn-sm btn-primary" data-action="alie-new-session" ${t.alieStreaming?"disabled":""}>${h("plus",{size:12})} New</button>
        </div>
        <div class="alie-session-list">
          ${t.alieSessions.length===0?'<div class="band-meta" style="padding:10px 4px;">No saved conversations yet.</div>':t.alieSessions.map(g=>`
              <div class="alie-session-row ${s?.id===g.id?"active":""}">
                <button class="alie-session-pick" data-action="alie-pick-session" data-id="${a(g.id)}">
                  <span class="alie-session-title">${a(g.title)}</span>
                  <span class="alie-session-meta">${g.messageCount} msgs &middot; ${a(M(g.updatedAt))}</span>
                </button>
                <button class="btn btn-sm btn-ghost" data-action="alie-delete-session" data-id="${a(g.id)}" data-title="${a(g.title)}" aria-label="Delete thread">${h("trash",{size:12})}</button>
              </div>`).join("")}
        </div>
      </aside>

      <section class="alie-main">
        <div class="alie-header">
          <div>
            <div class="band-kicker">${h("spark",{size:13})} ALIE // NEURAL LINK</div>
            <div class="band-meta">${a(s?.title||"Linked to live POLARIS database \xB7 Dutch responses")}</div>
          </div>
          <div class="stream-actions">
            <div class="km-selector" role="group" aria-label="ALIE mode">
              ${r.map(g=>`<button class="km-btn ${e===g.id?"active":""}" data-action="alie-set-mode" data-mode="${g.id}" ${t.alieStreaming?"disabled":""}>${a(g.label)}</button>`).join("")}
            </div>
            <button class="btn btn-sm" data-action="alie-new-session" ${t.alieStreaming?"disabled":""}>${h("plus",{size:12})} New</button>
          </div>
        </div>

        <div class="alie-mobile-sessions">
          <select id="alie-mobile-select" class="grow" aria-label="Switch ALIE thread" ${t.alieStreaming?"disabled":""}>
            <option value="">+ New Thread</option>
            ${t.alieSessions.map(g=>`<option value="${a(g.id)}" ${s?.id===g.id?"selected":""}>${a(g.title.slice(0,42))} (${g.messageCount})</option>`).join("")}
          </select>
          ${s?.id?`<button class="btn btn-sm btn-ghost" data-action="alie-delete-session" data-id="${a(s.id)}" data-title="${a(s.title)}" aria-label="Delete thread">${h("trash",{size:13})}</button>`:""}
        </div>

        <div id="alie-msg-scroll" class="alie-messages">
          ${l.length===0&&!t.alieStreaming?`
            <div class="alie-empty">
              <h2>ALIE ONLINE // POLARIS</h2>
              <p>Connected directly to your live Windesheim timetable, KM1\u2013KM5 scores, ${a(n)}, Python curriculum, and Study Dojo mastery tracker.</p>
              <div class="cmd-chips">
                <button class="cmd-chip is-emphasis" data-action="alie-quick-prompt" data-mode="prep" data-prompt="Geef me een korte voorbereiding (sneak peek) op mijn eerstvolgende Windesheim-les in POLARIS. Check mijn rooster, Brightspace-documenten en Study Dojo mastery: waar gaat de les over, wat kan ik verwachten, welke bestanden zijn relevant en stel 1 snelle warm-up vraag.">${h("target",{size:11})} Volgende Les Voorbereiden</button>
                <button class="cmd-chip is-emphasis" data-action="alie-quick-prompt" data-mode="briefing" data-prompt="ALIE, geef me een korte POLARIS-briefing in het Nederlands: actieve Datapunt-focus, eerstvolgende lessen, Python-voortgang en de belangrijkste volgende stap.">${h("spark",{size:11})} Dagelijkse Briefing</button>
                <button class="cmd-chip" data-action="alie-quick-prompt" data-mode="dojo" data-prompt="ALIE, start een AI Study Dojo sessie over DP23 (TO & Testplan). Check eerst mijn POLARIS mastery en relevante schooldocumenten.">${h("target",{size:11})} Study Dojo: DP23</button>
                <button class="cmd-chip" data-action="alie-quick-prompt" data-mode="dojo" data-prompt="ALIE, start een korte Study Dojo diagnose over Python M1\u2013M2 (Variabelen, Strings, Lists & Loops) uit Python Crash Course.">${h("book",{size:11})} Python M1\u2013M2</button>
              </div>
            </div>`:`
            ${l.map(g=>`
              <article class="alie-msg is-${a(g.role)}">
                <div class="alie-msg-head">
                  <strong>${g.role==="user"?"YOU":g.role==="error"?"SYSTEM":"ALIE"}</strong>
                  <span>${g.durationSeconds?`${g.durationSeconds.toFixed(1)}s &middot; `:""}${a(M(g.createdAt))}</span>
                </div>
                ${g.tools&&g.tools.length>0?`<div class="alie-tools-row">${g.tools.map(f=>`<span class="tag tag-info">${a(f)}</span>`).join("")}</div>`:""}
                <div class="alie-md">${g.role==="user"?`<p>${a(g.content).replace(/\n/g,"<br/>")}</p>`:X(g.content)}</div>
              </article>`).join("")}
            ${t.alieStreaming?`
              <article class="alie-msg is-assistant">
                <div class="alie-msg-head">
                  <strong>ALIE // STREAMING</strong>
                  <span>LIVE</span>
                </div>
                <div id="alie-stream-tools" class="alie-tools-row">
                  ${t.alieStreamTools.map(g=>`<span class="tag tag-info">${a(g)}</span>`).join("")}
                </div>
                <div id="alie-stream-body" class="alie-md">
                  ${t.alieStreamText?`${X(t.alieStreamText)}<span class="alie-cursor"></span>`:'<span class="band-meta">CHECKING POLARIS CONTEXT...</span><span class="alie-cursor"></span>'}
                </div>
              </article>`:""}`}
        </div>

        <div class="alie-composer">
          <div class="alie-composer-row">
            <textarea id="alie-chat-input" placeholder="Stuur een bericht naar ALIE (Voorbereiden, Study Dojo, Python, rooster, taken)..." ${t.alieStreaming?"disabled":""}>${a(t.alieDraft)}</textarea>
            ${t.alieStreaming?`<button class="btn btn-danger" style="min-height:44px;" data-action="alie-stop">${h("close",{size:13})} Stop</button>`:`<button class="btn btn-primary" style="min-height:44px;" data-action="alie-send">${h("arrowRight",{size:14})} Send</button>`}
          </div>
        </div>
      </section>
    </div>
  `}var ce=[{key:"Analyseren",short:"ANALYSEREN"},{key:"Adviseren",short:"ADVISEREN"},{key:"Ontwerpen",short:"ONTWERPEN"},{key:"Realiseren",short:"REALISEREN"},{key:"Manage & Control",short:"MANAGE & CTRL"}];function ve(t){let s=String(t||""),l=s.match(/(\d+(?:\.\d+)?)\s*\(\s*(\d+(?:\.\d+)?)\s*\)/)||s.match(/(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/);if(!l)return{got:0,max:0,ratio:0};let i=Number(l[1]),n=Number(l[2]);return{got:i,max:n,ratio:n>0?Math.min(1,Math.max(0,i/n)):0}}function ze(t){let s=String(t||"").toLowerCase();return s.includes("boven")?"var(--ok, #34d399)":s.includes("op niveau")?"var(--blue, #42C8FF)":s.includes("ontwikkeling")?"var(--crimson, #FF405C)":"var(--silver, #8996AA)"}function Ie(t){if(!t||!t.scores)return'<div class="empty-hairline">No Kennismeting data available for radar projection.</div>';let s=175,l=122,i=70,n=(b,u)=>{let m=-Math.PI/2+b*2*Math.PI/ce.length;return[s+Math.cos(m)*i*u,l+Math.sin(m)*i*u]},e=[1,.66,.33].map(b=>`<polygon points="${ce.map((m,T)=>n(T,b).map(C=>C.toFixed(1)).join(",")).join(" ")}" fill="none" stroke="${b===1?"var(--blue-line, rgba(66,200,255,0.34))":"var(--line, rgba(234,242,255,0.1))"}" stroke-width="${b===1?"1.15":"0.9"}" ${b===.66?'stroke-dasharray="3 3"':""}/>`).join(""),r=ce.map((b,u)=>{let[m,T]=n(u,1);return`<line x1="${s}" y1="${l}" x2="${m.toFixed(1)}" y2="${T.toFixed(1)}" stroke="var(--line, rgba(234,242,255,0.1))" stroke-width="1"/>`}).join(""),g=ce.map((b,u)=>{let m=t.scores[b.key]||{score:"0 (0)",level:""},T=ve(m.score),[C,j]=n(u,Math.max(.08,T.ratio)),[F,P]=n(u,1.22);return{...b,cell:m,...T,x:C,y:j,lx:F,ly:P,color:ze(m.level)}}),f=g.map(b=>`${b.x.toFixed(1)},${b.y.toFixed(1)}`).join(" "),$=g.map(b=>`<circle cx="${b.x.toFixed(1)}" cy="${b.y.toFixed(1)}" r="3.8" fill="${b.color}" stroke="var(--void, #080B12)" stroke-width="1.5"/>`).join(""),y=g.map((b,u)=>{let m=u===0?"middle":u===1||u===2?"start":"end",T=u===0?0:u===1||u===2?5:-5,C=u===0?-12:u===2||u===3?10:3,j=b.max>0?`${b.got}/${b.max}`:"\u2014";return`
        <text x="${(b.lx+T).toFixed(1)}" y="${(b.ly+C).toFixed(1)}" fill="${b.color}" font-size="9.5" font-weight="600" font-family="monospace" text-anchor="${m}">${b.short}</text>
        <text x="${(b.lx+T).toFixed(1)}" y="${(b.ly+C+11).toFixed(1)}" fill="var(--silver, #8996AA)" font-size="9" font-family="monospace" text-anchor="${m}">${j}</text>
      `}).join("");return`
    <svg class="competency-radar-svg" viewBox="0 0 350 248" role="img" aria-label="${t.code} competency radar">
      <defs>
        <radialGradient id="radarFillGrad" cx="50%" cy="50%" r="58%">
          <stop offset="0%" stop-color="#42C8FF" stop-opacity="0.34"/>
          <stop offset="72%" stop-color="#147DCE" stop-opacity="0.18"/>
          <stop offset="100%" stop-color="#FF405C" stop-opacity="0.14"/>
        </radialGradient>
      </defs>
      <path d="M${s} ${l-3.5} L${s+3.5} ${l} L${s} ${l+3.5} L${s-3.5} ${l} Z" fill="#FF405C" opacity="0.85"/>
      ${e}
      ${r}
      <polygon points="${f}" fill="url(#radarFillGrad)" stroke="#42C8FF" stroke-width="1.75" stroke-linejoin="round"/>
      ${$}
      ${y}
    </svg>
  `}function Te({state:t,bridge:s,coreStatus:l}){let i=t.dashboard;if(!i)return`
      <div class="orbit-home" style="justify-content:center;align-items:center;">
        <canvas id="orbitCoreCanvas" class="orbit-canvas"></canvas>
        <div class="core-kicker">INITIALIZING POLARIS CORE</div>
      </div>`;let n=i.syncHealth,e=[...i.todayClasses,...i.upcomingClasses].slice(0,4),r=i.urgentTasks.find(w=>w.status==="in_progress")||i.urgentTasks[0]||null,g=i.urgentTasks.filter(w=>w!==r).slice(0,2),f=i.activeProjects.find(w=>w.id==="python")||i.activeProjects[0]||null,$=i.activeProjects.find(w=>w.id==="polaris")||null,y=i.latestKennismeting||t.schoolResults.filter(w=>w.category==="kennismeting").slice(-1)[0]||null,b=y?.scores?Object.entries(y.scores).map(([w,G])=>({comp:w,...G,ratio:ve(G.score).ratio})).sort((w,G)=>G.ratio-w.ratio):[],u=b[0]||null,m=b.length>1?b[b.length-1]:null,T=Array.isArray(i.inRepairMastery)?i.inRepairMastery.slice(0,2):t.mastery.filter(w=>w.state==="In Repair").slice(0,2),C=i.studySnapshot?.inRepair??T.length,j=r?Se(r.dueIso,i.todayDate):"",F=e[0]||null,P=F?ae(F.startIso,F.endIso,F.isAllDay):null,D="";n.timetableConfigured?n.timetableLatest?.status==="error"?D=`<div class="alert-strip danger"><span>Last timetable sync failed (cached classes preserved): ${a(n.timetableLatest.errorMessage)}</span><button class="btn btn-sm btn-primary" data-action="sync-timetable">Retry</button></div>`:n.timetableStale&&(D=`<div class="alert-strip info"><span>Timetable cache is over 6h old (last sync: ${a(M(n.timetableLastSuccess?.finishedAt))}).</span><button class="btn btn-sm btn-blue" data-action="sync-timetable">Refresh</button></div>`):D='<div class="alert-strip warn"><span>Windesheim timetable feed is not configured. Add it safely in Telemetry.</span><button class="btn btn-sm" data-action="go-tab" data-tab="sync">Configure</button></div>';let N=i.counts.schoolDocuments??0,S=s.canMessageAlie?"Prompt ALIE directly, or run /search, /task, /sync, /python, /results...":`Search ${N} school docs & vault notes, or run /task <title>, /sync, /python, /results...`,L=n.timetableConfigured?n.timetableLatest?.status==="error"?"SYNC ERROR":n.timetableStale?"STALE (>6H)":"SYNCED":"UNCONFIGURED",z=!n.timetableConfigured||n.timetableStale?"is-warn":n.timetableLatest?.status==="error"?"is-crimson":"is-ok",A=l==="error"||l==="thinking"?"is-crimson":l==="attention"?"is-warn":"";return`
    ${D}
    <div class="orbit-home">
      <!-- COMPACT REAL-DATA SYSTEM SUMMARY STRIP -->
      <div class="core-telemetry-strip" aria-label="Live POLARIS overview">
        <div class="core-metric">
          <span class="core-metric-label">Upcoming Classes</span>
          <span class="core-metric-val is-blue">${i.todayClasses.length+i.upcomingClasses.length}</span>
        </div>
        <div class="core-metric">
          <span class="core-metric-label">Open Tasks</span>
          <span class="core-metric-val ${i.urgentTasks.length>0?"is-crimson":""}">${i.counts.openTasks}</span>
        </div>
        <div class="core-metric">
          <span class="core-metric-label">Study Dojo Verified</span>
          <span class="core-metric-val is-ok">${i.studySnapshot.verified}/${i.studySnapshot.total}</span>
        </div>
        <div class="core-metric">
          <span class="core-metric-label">Timetable Feed</span>
          <span class="core-metric-val ${z}">${L}</span>
        </div>
      </div>

      <div class="orbit-grid">
        <!-- UPPER LEFT: 01 // ACTIVE DELIVERABLE LOCK (Crimson Command Accent) -->
        <section class="hud-bracket is-command">
          <div class="hud-head">
            <span>01 // DELIVERABLE LOCK</span>
            <button class="hud-link" data-action="go-tab" data-tab="school">OPEN &rarr;</button>
          </div>
          ${r?`
            <div class="hud-title">${a(r.title)}</div>
            <div class="hud-line">
              <span>Status</span>
              <strong class="mono" style="color:${r.status==="in_progress"?"var(--warn)":"var(--crimson)"};">${r.status==="in_progress"?"WORKING ON":a(r.priority)}${j?` &middot; ${a(j.toUpperCase())}`:""}</strong>
            </div>
            <div class="hud-line">
              <span>Deadline</span>
              <strong class="mono">${a(r.dueIso?M(r.dueIso):r.deadlineLabel||"In class")}</strong>
            </div>
            ${g.map(w=>`<div class="hud-line"><span>${a(w.title)}</span><span class="mono">${a(w.dueIso?w.dueIso.slice(5,10):w.deadlineLabel)}</span></div>`).join("")}
            <div class="form-row" style="margin-top:4px;">
              <button class="btn btn-sm btn-primary" data-action="complete-task" data-id="${r.id}">${h("check",{size:12})} Mark Done</button>
              ${s.canMessageAlie?`<button class="btn btn-sm btn-blue" data-action="ask-dojo" data-topic="${a(r.title)}">Ask ALIE</button>`:""}
            </div>`:`<div class="hud-title">No urgent deadlines</div><div class="hud-line"><span>All active deliverables clear</span><span class="mono">${i.counts.openTasks} open</span></div>`}
        </section>

        <!-- CENTERPIECE: POLARIS DUAL-COLOR AI CORE -->
        <div class="orbit-core-column">
          <canvas id="orbitCoreCanvas" class="orbit-canvas" title="Click to focus POLARIS command bar"></canvas>
          <div class="core-kicker ${A}">POLARIS CORE // ${a(l.toUpperCase())}</div>
          <h2 class="core-greeting">${a(ke())}.</h2>
          <p class="core-readout">
            ${r?`Focus on <strong>${a(r.title)}</strong>${j?` (${a(j)})`:""}. `:""}${P?`Next session: <strong>${a(F.summary)}</strong> on ${a(P.day)}.`:`${N} indexed school docs &middot; ${i.counts.openTasks} open items.`}
          </p>
        </div>

        <!-- UPPER RIGHT: 02 // NEXT SCHEDULE VECTOR -->
        <section class="hud-bracket align-right">
          <div class="hud-head">
            <span>02 // SCHEDULE VECTOR</span>
            <button class="hud-link" data-action="go-tab" data-tab="school">TIMETABLE &rarr;</button>
          </div>
          ${e.length>0?`
            <div class="hud-title">${a(e[0].summary)}</div>
            ${e.map((w,G)=>{let J=ae(w.startIso,w.endIso,w.isAllDay);return`<div class="hud-line">
                  <strong class="mono" style="color:${/kennismeting|datapunt/i.test(w.summary)?"var(--crimson)":G===0?"var(--blue)":"var(--silver)"};">${a(J.day)} ${a(J.time.split("\u2013")[0])}</strong>
                  <span>${a(w.summary)}${w.location?` [${a(w.location)}]`:""}</span>
                </div>`}).join("")}`:'<div class="hud-title">No cached sessions</div><div class="hud-line"><span>Run timetable sync</span><button class="hud-link" data-action="sync-timetable">SYNC NOW</button></div>'}
        </section>

        <!-- LOWER LEFT: 03 // EXECUTION TRACKS -->
        <section class="hud-bracket">
          <div class="hud-head">
            <span>03 // EXECUTION TRACKS</span>
            <button class="hud-link" data-action="open-python-course">PYTHON &rarr;</button>
          </div>
          ${f?`
            <div class="hud-title">${a(f.name)}</div>
            <div class="hud-line"><span>Phase</span><strong>${a(f.currentPhase||"Active")}</strong></div>
            <div class="hud-line"><span>Progress</span><span class="mono">${f.doneTasks}/${f.openTasks+f.doneTasks} completed &middot; Self-paced</span></div>
            ${q(f.doneTasks,f.openTasks+f.doneTasks,11,{tone:"blue"})}
            ${$?`<div class="hud-line" style="margin-top:4px;"><span>POLARIS OS</span><span class="mono">${a($.currentPhase||$.status)}</span></div>`:""}`:'<div class="hud-title">No active tracks</div>'}
        </section>

        <!-- LOWER RIGHT: 04 // COMPETENCY & MEMORY -->
        <section class="hud-bracket align-right">
          <div class="hud-head">
            <span>04 // COMPETENCY &amp; MEMORY</span>
            <button class="hud-link" data-action="go-school-results">RADAR &rarr;</button>
          </div>
          <div class="hud-title">${y?`${a(y.code)} Signal`:"Study Dojo"}</div>
          ${u?`<div class="hud-line"><strong style="color:var(--ok);">${a(u.comp)} ${a(u.score)}</strong><span>${a(u.level)}</span></div>`:""}
          ${m?`<div class="hud-line"><strong style="color:var(--crimson);">${a(m.comp)} ${a(m.score)}</strong><span>${a(m.level)}</span></div>`:""}
          ${T.length>0?`<div class="hud-line"><strong style="color:var(--warn);">In Repair (${C})</strong><span>${a(T[0].topic.slice(0,34))}${T[0].topic.length>34?"\u2026":""}</span></div>`:`<div class="hud-line"><strong class="mono">${i.studySnapshot.verified}/${i.studySnapshot.total}</strong><span>Study Dojo Verified</span></div>`}
          <div class="hud-line">
            <span class="mono">${N} docs &middot; ${i.counts.notes} notes</span>
            <span class="mono">${a(s.modeLabel||"LOCAL")}</span>
          </div>
        </section>
      </div>

      <!-- POLARIS COMMAND INTERFACE -->
      <div class="cmd-dock-wrap">
        ${t.cmdResults?`<div class="cmd-results-tray">
                <div class="band-header">
                  <span class="band-kicker">SEARCH // "${a(t.cmdResults.query)}"</span>
                  <button class="hud-link" data-action="close-cmd-results">CLOSE [ESC]</button>
                </div>
                ${t.cmdResults.docs.length===0&&t.cmdResults.notes.length===0?'<div class="band-meta">No matching school documents or Knowledge Vault notes.</div>':`
                  ${t.cmdResults.notes.map(w=>`<div class="hud-line"><strong>[NOTE] ${a(w.title)}</strong><button class="hud-link" data-action="go-tab" data-tab="vault">OPEN VAULT</button></div>`).join("")}
                  ${t.cmdResults.docs.map(w=>`<div class="hud-line">
                        <span><strong>[${a(w.courseBlock)}]</strong> ${a(w.tocTitle||w.filename)}</span>
                        ${s.canOpenFile?`<button class="hud-link" data-action="open-file" data-doc-id="${a(w.id)}" data-path="${a(w.absPath)}">OPEN</button>`:`<span class="mono">${a(w.rootName)}</span>`}
                      </div>`).join("")}`}
              </div>`:""}
        <div class="cmd-bar">
          <span class="cmd-prefix">${s.canMessageAlie?"ALIE>":"CMD>"}</span>
          <input id="home-cmd-input" type="text" placeholder="${a(S)}" value="${a(t.cmdInput)}" />
          <span class="cmd-kbd" title="Press / to focus">/</span>
          <button class="btn btn-sm btn-primary" data-action="run-cmd">Execute</button>
        </div>
        <div class="cmd-chips">
          ${s.canMessageAlie?`<button class="cmd-chip is-emphasis" data-action="ask-next-prep">${h("target",{size:11})} Volgende Les Voorbereiden</button>`:""}
          ${s.canMessageAlie?`<button class="cmd-chip is-emphasis" data-action="ask-briefing">${h("spark",{size:11})} Dagelijkse Briefing</button>`:""}
          <button class="cmd-chip" data-action="sync-timetable">${h("sync",{size:11})} Sync Timetable</button>
          <button class="cmd-chip" data-action="go-school-results">${h("award",{size:11})} KM1\u2013KM5 Radar</button>
          <button class="cmd-chip" data-action="open-python-course">${h("book",{size:11})} Python M0\u2013M10</button>
          <button class="cmd-chip" data-action="go-tab" data-tab="vault">${h("vault",{size:11})} Study Dojo</button>
        </div>
      </div>
    </div>
  `}var Ue={wettelijke_verplichting:{label:"Wettelijke plicht",cls:"tag-crimson"},exameneis:{label:"CBR Exameneis",cls:"tag-info"},veiligheidsadvies:{label:"Veiligheidsadvies",cls:"tag-ok"},ezelsbruggetje:{label:"Ezelsbruggetje",cls:"tag-warn"}};function ge(t){let s=Math.max(0,Math.floor(t||0)),l=String(Math.floor(s/60)).padStart(2,"0"),i=String(s%60).padStart(2,"0");return`${l}:${i}`}function Ve(t){let s=t.progress,l=t.recommendation;return`
    <div class="mono-split">
      <section class="mono-col">
        <div class="band-header">
          <span class="band-kicker">${h("target",{size:14})} AANBEVOLEN VOLGENDE STAP</span>
          <span class="tag ${t.readiness.ready?"tag-boven":"tag-info"}">${a(t.readiness.statusLabel)}</span>
        </div>

        <div class="track-block" style="border-left:2px solid var(--crimson);">
          <div class="stream-title">${a(l.title)}</div>
          <div class="band-meta" style="font-family:var(--font-sans);color:var(--silver);">${a(l.reason)}</div>
          <div class="form-row" style="margin-top:4px;">
            <button class="btn btn-primary" data-action="driving-rec-go" data-rec-action="${a(l.action)}" data-lesson-id="${a(l.lessonId||"")}" data-topic-id="${a(l.topicId||"")}">${h("play",{size:12})} ${a(l.ctaLabel)}</button>
            <button class="btn btn-blue" data-action="driving-subtab" data-sub="cursus">${h("book",{size:12})} Open Cursus</button>
            <button class="btn" data-action="driving-subtab" data-sub="eind">${h("award",{size:12})} Oefenexamen (50)</button>
          </div>
        </div>

        <div class="band-header" style="margin-top:4px;">
          <span class="band-kicker">${h("car",{size:14})} BEHEERSING PER MODULE (${s.masteredTopics}/${s.totalTopics})</span>
          <span class="band-meta">${s.totalQuestionsInBank} ORIGINELE VRAGEN</span>
        </div>
        ${q(s.masteredTopics,s.totalTopics,10,{tone:"blue"})}

        <div class="stream-list">
          ${t.topics.map(i=>`
            <div class="stream-row ${i.masteryLevel==="extra_oefening"?"is-focus":""}">
              <div class="stream-main">
                <div class="stream-title">
                  <span class="mono" style="color:var(--blue);">${a(i.code)}</span>
                  <span>${a(i.title)}</span>
                  <span class="tag ${i.masteryTagCls}">${a(i.masteryLabel)}</span>
                </div>
                <div class="stream-sub">
                  <span>Lessen: ${i.lessonsCompleted}/${i.totalLessons}</span>
                  <span>Uniek goed: ${i.uniqueCorrectCount}/${i.totalQuestions}</span>
                  ${i.attempts>0?`<span class="mono">${i.accuracyPct}% (${i.correct}/${i.attempts})</span>`:"<span>Nog niet geoefend</span>"}
                  ${i.unresolvedMistakes>0?`<span class="tag tag-danger">${i.unresolvedMistakes} open fout</span>`:""}
                  ${i.dueForReview?'<span class="tag tag-warn">Herhaling klaar</span>':""}
                </div>
              </div>
              <div class="stream-actions">
                <button class="btn btn-sm btn-blue" data-action="driving-start-practice" data-topic="${a(i.topicId)}" data-mode="practice">Oefen</button>
              </div>
            </div>`).join("")}
        </div>
      </section>

      <section class="mono-col">
        <div class="band-header">
          <span class="band-kicker is-crimson">${h("shield",{size:14})} EXAMENFORMAT &amp; GEREEDHEID</span>
          <span class="band-meta">GEVERIFIEERD ${a(t.lastVerified)}</span>
        </div>

        <div class="track-block">
          <div class="band-meta">OFFICIEEL CBR RIJBEWIJS B (SINDS ${a(t.examSpec.effectiveSince)})</div>
          <div class="hud-line"><span>Examenvragen</span><strong class="mono">${t.examSpec.scoredQuestions} regulier (+ ${t.examSpec.unscoredTestQuestions} test)</strong></div>
          <div class="hud-line"><span>Tijdsduur</span><strong class="mono">${t.examSpec.standardDurationMinutes} min (extra tijd: ${t.examSpec.extendedDurationMinutes} min)</strong></div>
          <div class="hud-line"><span>Offici\xEBle CBR-slaaggrens</span><strong class="mono" style="color:var(--ok);">\u2265 ${t.examSpec.cbrPassScore}/${t.examSpec.scoredQuestions} (max ${t.examSpec.cbrMaxMistakes} fout)</strong></div>
          <div class="hud-line"><span>Strenge POLARIS-norm</span><strong class="mono" style="color:var(--crimson);">${t.examStats.consecutiveStrictStreak}/${t.examStats.strictTarget} \xD7 50/50</strong></div>
          <div class="band-meta" style="font-family:var(--font-sans);color:var(--silver);margin-top:4px;">${a(t.examSpec.formatSummary)}</div>
        </div>

        <div class="band-header">
          <span class="band-kicker">${h("alert",{size:14})} RECENTE FOUTEN (${s.unresolvedMistakes} OPEN)</span>
          <button class="hud-link" data-action="driving-subtab" data-sub="fouten">LOGBOEK &rarr;</button>
        </div>
        ${t.recentMistakes.length===0?'<div class="empty-hairline">Nog geen fouten vastgelegd. Begin met Les 1.1 of start een oefensessie.</div>':`<div class="stream-list">
                ${t.recentMistakes.slice(0,5).map(i=>`
                  <div class="stream-row ${i.resolved?"":"is-focus"}">
                    <div class="stream-main">
                      <div class="stream-title">
                        <span class="tag ${i.resolved?"tag-ok":"tag-danger"}">${i.resolved?"Opgelost":"Open"}</span>
                        <span class="mono">${a(i.topicCode)}</span>
                        <span>${a(i.prompt.slice(0,74))}${i.prompt.length>74?"\u2026":""}</span>
                      </div>
                      <div class="band-meta" style="font-family:var(--font-sans);margin-top:3px;">Denkfout: ${a(i.probableCause)}</div>
                    </div>
                  </div>`).join("")}
              </div>`}

        <div class="band-header">
          <span class="band-kicker">${h("award",{size:14})} LAATSTE OEFENEXAMENS</span>
          <button class="hud-link" data-action="driving-subtab" data-sub="eind">EINDTOETS &rarr;</button>
        </div>
        ${t.examStats.recentExams.length===0?'<div class="empty-hairline">Nog geen volledige 50-vragen oefenexamens afgerond.</div>':`<div class="stream-list">
                ${t.examStats.recentExams.slice(0,4).map(i=>`
                  <div class="stream-row">
                    <div class="stream-main">
                      <div class="stream-title">
                        <span class="tag ${i.passedStrict?"tag-boven":i.passedCbr?"tag-ok":"tag-danger"}">${i.score}/${i.questionCount}</span>
                        <span>${i.passedStrict?"100% Strenge norm":i.passedCbr?"CBR-norm gehaald":"Extra training nodig"}</span>
                      </div>
                      <div class="stream-sub"><span class="mono">${ge(i.elapsedSeconds)}</span><span>${a(M(i.completedAt))}</span></div>
                    </div>
                    <button class="btn btn-sm" data-action="driving-view-exam" data-id="${i.id}">Bekijk</button>
                  </div>`).join("")}
              </div>`}
      </section>
    </div>
  `}function Ge({state:t,d:s}){let l=t.drivingLesson,i=t.drivingSearchResults;return`
    <div class="mono-split left-narrow">
      <section class="mono-col">
        <div class="band-header">
          <span class="band-kicker">${h("book",{size:14})} CURRICULUM (10 MODULES \xB7 20 LESSEN)</span>
        </div>

        <div class="form-row">
          <input id="driving-search-input" class="grow" type="text" placeholder="Zoek op regel, bord, artikel (bijv. mistlicht, art. 15, 750 kg)..." value="${a(t.drivingSearchQuery)}" />
          <button class="btn btn-blue" data-action="driving-search">${h("search",{size:13})} Zoek</button>
        </div>

        ${i?`<div class="track-block" style="border-left:2px solid var(--blue);">
                <div class="band-header">
                  <span class="band-meta">ZOEKRESULTAAT "${a(i.query)}" (${i.lessons.length} lessen, ${i.questions.length} vragen)</span>
                  <button class="hud-link" data-action="driving-clear-search">SLUIT</button>
                </div>
                ${i.lessons.length===0&&i.questions.length===0?'<div class="band-meta">Geen overeenkomsten gevonden.</div>':`
                  ${i.lessons.map(n=>`<div class="hud-line"><span><strong>Les ${a(n.code)}</strong> ${a(n.title)}</span><button class="hud-link" data-action="driving-open-lesson" data-id="${a(n.id)}">OPEN</button></div>`).join("")}
                  ${i.questions.slice(0,5).map(n=>`<div class="hud-line"><span>[VRAAG] ${a(n.prompt.slice(0,62))}\u2026</span><button class="hud-link" data-action="driving-start-practice" data-topic="${a(n.topicId)}" data-mode="practice">OEFEN</button></div>`).join("")}`}
              </div>`:""}

        <div style="display:flex;flex-direction:column;gap:10px;">
          ${s.curriculumSummary.map(n=>{let e=s.topics.find(r=>r.topicId===n.id);return`
              <div class="track-block" style="padding:12px 13px;gap:6px;">
                <div class="band-header">
                  <span class="mono" style="color:var(--blue);font-size:11px;font-weight:700;">${a(n.code)} // ${a(n.title)}</span>
                  ${e?`<span class="tag ${e.masteryTagCls}">${a(e.masteryShort)}</span>`:""}
                </div>
                <div class="stream-list">
                  ${n.lessons.map(r=>`
                    <div class="stream-row ${l?.id===r.id?"is-focus":""}" style="padding:8px 8px 8px 10px;">
                      <div class="stream-main">
                        <div class="stream-title" style="font-size:12.5px;">
                          <span class="tag ${r.completed?"tag-ok":""}">${r.completed?"\u2713":a(r.code)}</span>
                          <span>${a(r.title)}</span>
                          ${r.isManualExtra?'<span class="tag tag-warn">Schakelauto</span>':""}
                        </div>
                        <div class="stream-sub"><span>~${r.estimatedMinutes} min</span><span>${r.questionCount} oefenvragen</span></div>
                      </div>
                      <button class="btn btn-sm ${l?.id===r.id?"btn-primary":"btn-blue"}" data-action="driving-open-lesson" data-id="${a(r.id)}">Open</button>
                    </div>`).join("")}
                </div>
              </div>`}).join("")}
        </div>
      </section>

      <section class="mono-col">
        ${l?`
          <div class="band-header">
            <span class="band-kicker">${h("book",{size:14})} LES ${a(l.code)} // ${a(l.moduleTitle)}</span>
            <div class="stream-actions">
              <span class="tag ${l.completed?"tag-ok":"tag-info"}">${l.completed?"Afgerond":"Bezig"}</span>
              ${l.isManualExtra?'<span class="tag tag-warn">Schakelauto + Theorie</span>':""}
            </div>
          </div>

          <h2 style="margin:0;font-size:19px;font-weight:600;color:var(--text);">${a(l.title)}</h2>
          <p style="margin:0;color:var(--silver);line-height:1.6;">${a(l.intro)}</p>

          ${l.diagramSvg||""}

          <!-- 1. BEGRIPPENLIJST -->
          <div class="track-block">
            <div class="band-kicker" style="font-size:10.5px;">BEGRIPPEN &amp; VERKEERSTERMEN</div>
            ${l.glossary.map(n=>`<div class="hud-line" style="flex-direction:column;align-items:flex-start;gap:2px;"><strong>${a(n.term)}</strong><span>${a(n.def)}</span></div>`).join("")}
          </div>

          <!-- 2. EXACTE REGELS, UITZONDERINGEN & BRONNEN -->
          <div style="display:flex;flex-direction:column;gap:10px;">
            <div class="band-kicker" style="font-size:10.5px;">EXACTE REGELS, UITZONDERINGEN &amp; OFFICIELE BRON</div>
            ${l.rules.map(n=>{let e=Ue[n.type]||{label:n.type,cls:""};return`
              <div class="driving-rule-card">
                <div class="band-header">
                  <strong style="color:var(--text);">${a(n.title)}</strong>
                  <span class="tag ${e.cls}">${a(e.label)}</span>
                </div>
                <p style="margin:6px 0;color:var(--text);">${a(n.rule)}</p>
                <div class="band-meta" style="font-family:var(--font-sans);color:var(--silver);"><strong>Wanneer:</strong> ${a(n.when)}</div>
                <div class="band-meta" style="font-family:var(--font-sans);color:var(--warn);margin-top:3px;"><strong>Uitzonderingen:</strong> ${a(n.exceptions)}</div>
                <div class="band-meta" style="font-family:var(--font-sans);color:var(--silver);margin-top:3px;"><strong>Waarom:</strong> ${a(n.why)}</div>
                <div class="stream-sub" style="margin-top:6px;">
                  <span class="tag tag-info">${a(n.articleRef)}</span>
                  <span class="mono">Gecontroleerd: ${a(n.verifiedAt)}</span>
                </div>
              </div>`}).join("")}
          </div>

          <!-- 3. PRAKTIJKVOORBEELDEN & EXAMENVALLEN -->
          <div class="vitals-grid">
            <div class="vitals-card">
              <div class="band-kicker" style="font-size:10.5px;">PRAKTIJKVOORBEELDEN</div>
              <ul style="margin:0;padding-left:18px;color:var(--silver);display:flex;flex-direction:column;gap:6px;">
                ${l.examples.map(n=>`<li>${a(n)}</li>`).join("")}
              </ul>
            </div>
            <div class="vitals-card" style="border-left:2px solid var(--crimson);">
              <div class="band-kicker is-crimson" style="font-size:10.5px;">VEELGEMAAKTE FOUTEN &amp; EXAMENVALLEN</div>
              <ul style="margin:0;padding-left:18px;color:var(--silver);display:flex;flex-direction:column;gap:6px;">
                ${l.pitfalls.map(n=>`<li>${a(n)}</li>`).join("")}
              </ul>
            </div>
          </div>

          <!-- 4. VERGELIJKINGEN -->
          <div class="table-wrap">
            <table>
              <thead><tr><th>Regel / Situatie A</th><th>Niet verwarren met B</th></tr></thead>
              <tbody>
                ${l.comparisons.map(n=>`<tr><td>${a(n.left)}</td><td style="color:var(--blue);">${a(n.right)}</td></tr>`).join("")}
              </tbody>
            </table>
          </div>

          <!-- 5. PERSOONLIJKE NOTITIES & LES AFRONDEN -->
          <div class="track-block">
            <div class="band-header">
              <span class="band-kicker" style="font-size:10.5px;">PERSOONLIJKE LESNOTITIES</span>
              <div class="stream-actions">
                <button class="btn btn-sm btn-blue" data-action="driving-save-lesson-notes" data-id="${a(l.id)}">Bewaar notitie</button>
                <button class="btn btn-sm ${l.completed?"":"btn-primary"}" data-action="driving-toggle-lesson-complete" data-id="${a(l.id)}" data-completed="${l.completed?"1":"0"}">${h("check",{size:12})} ${l.completed?"Gemarkeerd als afgerond":"Markeer les afgerond"}</button>
              </div>
            </div>
            <textarea id="driving-lesson-note" placeholder="Schrijf hier je eigen ezelsbruggetje of lastige punten voor deze les...">${a(l.userNotes||"")}</textarea>
            <div class="form-row" style="justify-content:space-between;">
              <div>
                ${l.prevLessonId?`<button class="btn btn-sm" data-action="driving-open-lesson" data-id="${a(l.prevLessonId)}">&larr; Vorige les</button>`:""}
                ${l.nextLessonId?`<button class="btn btn-sm btn-blue" data-action="driving-open-lesson" data-id="${a(l.nextLessonId)}">Volgende les &rarr;</button>`:""}
              </div>
              <button class="btn btn-sm btn-primary" data-action="driving-start-practice" data-lesson="${a(l.id)}" data-topic="${a(l.moduleId)}" data-mode="lesson">${h("play",{size:12})} Start korte lestoets (${l.questions.length} vragen)</button>
            </div>
          </div>`:'<div class="empty-hairline">Kies een les links (start bij Les 1.1 als je vanaf nul begint) om de volledige uitleg, voorbeelden, examenvallen en korte oefentoets te openen.</div>'}
      </section>
    </div>
  `}function He({state:t,d:s}){let l=t.drivingPracticeQuestions||[],i=t.drivingPracticeIndex||0,n=l[i]||null,e=t.drivingLastFeedback;return`
    <section class="mono-band">
      <div class="band-header">
        <span class="band-kicker">${h("target",{size:14})} ADAPTIEF OEFENEN &amp; TOETSEN</span>
        <span class="band-meta">ANTWOORDEN BLIJVEN VERBORGEN TOT JE KIEST</span>
      </div>

      <div class="form-row">
        <select id="driving-practice-topic" aria-label="Kies onderwerp">
          <option value="">Alle onderwerpen (gemengd)</option>
          ${s.topics.map(r=>`<option value="${a(r.topicId)}" ${t.drivingPracticeTopic===r.topicId?"selected":""}>${a(r.code)} \u2014 ${a(r.title)} (${a(r.masteryShort)})</option>`).join("")}
        </select>
        <select id="driving-practice-diff" aria-label="Moeilijkheidsgraad">
          <option value="" ${t.drivingPracticeDiff?"":"selected"}>Alle niveaus</option>
          <option value="basis" ${t.drivingPracticeDiff==="basis"?"selected":""}>Basis</option>
          <option value="gemiddeld" ${t.drivingPracticeDiff==="gemiddeld"?"selected":""}>Gemiddeld</option>
          <option value="moeilijk" ${t.drivingPracticeDiff==="moeilijk"?"selected":""}>Moeilijk (examenvallen)</option>
        </select>
        <button class="btn btn-primary" data-action="driving-load-practice" data-mode="practice">${h("play",{size:12})} Start oefenset</button>
        <button class="btn btn-blue" data-action="driving-load-practice" data-mode="review">${h("sync",{size:12})} Herhaal fouten</button>
        <button class="btn" data-action="driving-load-practice" data-mode="mixed">Gemengde 15-vragen toets</button>
      </div>

      ${n?`
        <div class="track-block" style="max-width:860px;">
          <div class="band-header">
            <div class="stream-actions">
              <span class="tag tag-info">VRAAG ${i+1} / ${l.length}</span>
              <span class="tag">${a(n.type)}</span>
              <span class="tag ${n.difficulty==="moeilijk"?"tag-crimson":n.difficulty==="gemiddeld"?"tag-warn":"tag-ok"}">${a(n.difficulty)}</span>
            </div>
            <span class="band-meta mono">${a(n.articleRef)}</span>
          </div>

          ${n.diagramSvg||""}

          <div style="font-size:15.5px;font-weight:600;color:var(--text);line-height:1.5;">${a(n.prompt)}</div>

          <div class="driving-options">
            ${n.options.map((r,g)=>{let f="";e&&e.questionId===n.id&&(g===e.correctIndex?f="is-correct":g===e.selectedIndex&&!e.isCorrect&&(f="is-wrong"));let $=String.fromCharCode(65+g);return`
              <button class="driving-option-btn ${f}" data-action="driving-answer" data-qid="${a(n.id)}" data-idx="${g}" ${e&&e.questionId===n.id?"disabled":""}>
                <span class="driving-opt-key">${$}</span>
                <span>${a(r)}</span>
              </button>`}).join("")}
          </div>

          ${e&&e.questionId===n.id?`
            <div class="driving-feedback ${e.isCorrect?"is-ok":"is-wrong"}">
              <div class="band-header">
                <strong style="color:${e.isCorrect?"var(--ok)":"var(--crimson)"};">${e.isCorrect?"\u2713 GOED BEANTWOORD":"\u2715 FOUT BEANTWOORD \u2014 DENKFOUT GEVONDEN"}</strong>
                <span class="tag ${e.topicProgress.masteryTagCls}">${a(e.topicProgress.masteryLabel)} (${e.topicProgress.accuracyPct}%)</span>
              </div>
              ${!e.isCorrect&&e.probableCause?`<div style="margin-top:6px;color:var(--warn);"><strong>Vermoedelijke denkfout:</strong> ${a(e.probableCause)}</div>`:""}
              <p style="margin:8px 0 4px;color:var(--text);line-height:1.55;">${a(e.explanation)}</p>
              <div class="stream-sub">
                <span class="tag tag-info">${a(e.articleRef)}</span>
                <span class="mono">Bron gecontroleerd: ${a(e.verifiedAt)}</span>
              </div>
              <div class="form-row" style="margin-top:10px;">
                ${!e.isCorrect&&e.followUpQuestion?'<button class="btn btn-primary" data-action="driving-load-followup">Nieuwe vraag over dit onderwerp &rarr;</button>':""}
                ${i+1<l.length?'<button class="btn btn-blue" data-action="driving-next-question">Volgende vraag &rarr;</button>':'<button class="btn btn-blue" data-action="driving-load-practice" data-mode="practice">Nieuwe oefenset laden</button>'}
              </div>
            </div>`:""}
        </div>`:'<div class="empty-hairline">Kies een onderwerp of klik op <strong>Start oefenset</strong> om met originele CBR-oefenvragen te trainen.</div>'}
    </section>
  `}function We({state:t,d:s}){let l=t.drivingMistakes||[],i=l.filter(n=>!n.resolved).length;return`
    <section class="mono-band">
      <div class="band-header">
        <span class="band-kicker is-crimson">${h("alert",{size:14})} PERSOONLIJK FOUTENLOGBOEK (${i} OPEN / ${l.length} TOTAAL)</span>
        <div class="stream-actions">
          <select id="driving-mistake-topic" aria-label="Filter fouten op onderwerp">
            <option value="">Alle onderwerpen</option>
            ${s.topics.map(n=>`<option value="${a(n.topicId)}" ${t.drivingMistakeTopic===n.topicId?"selected":""}>${a(n.code)} \u2014 ${a(n.title)}</option>`).join("")}
          </select>
          <label class="band-meta" style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;">
            <input id="driving-mistake-open-only" type="checkbox" ${t.drivingMistakeOpenOnly?"checked":""} /> ALLEEN OPEN
          </label>
        </div>
      </div>

      <div class="band-meta" style="font-family:var(--font-sans);">
        Een open fout wordt pas opgelost wanneer je een <strong>andere, nieuwe vraag</strong> binnen hetzelfde onderwerp correct beantwoordt \u2014 zo bewijs je dat je de regel echt begrijpt.
      </div>

      ${l.length===0?'<div class="empty-hairline">Geen fouten in dit filter. Ga door met oefenen of start een oefenexamen.</div>':`<div class="stream-list">
              ${l.map(n=>`
                <div class="stream-row ${n.resolved?"":"is-focus"}">
                  <div class="stream-main">
                    <div class="stream-title">
                      <span class="tag ${n.resolved?"tag-ok":"tag-danger"}">${n.resolved?"Opgelost":"Open"}</span>
                      <span class="mono" style="color:var(--blue);">${a(n.topicCode)}</span>
                      <span>${a(n.prompt)}</span>
                    </div>
                    <div class="stream-sub">
                      <span style="color:var(--crimson);">Jouw keuze: ${a(n.selectedOption)}</span>
                      <span style="color:var(--ok);">Juist: ${a(n.correctOption)}</span>
                    </div>
                    <div class="band-meta" style="font-family:var(--font-sans);color:var(--warn);margin-top:4px;"><strong>Denkfout:</strong> ${a(n.probableCause)}</div>
                    <div class="band-meta" style="font-family:var(--font-sans);margin-top:3px;">${a(n.explanation)} <span class="mono">(${a(n.articleRef)})</span></div>
                  </div>
                  <div class="stream-actions">
                    <button class="btn btn-sm btn-blue" data-action="driving-start-practice" data-topic="${a(n.topicId)}" data-mode="review">Herstel</button>
                  </div>
                </div>`).join("")}
            </div>`}
    </section>
  `}function Ke(t){return`
    <section class="mono-band">
      <div class="band-header">
        <span class="band-kicker">${h("award",{size:14})} VOORTGANG, BEHEERSING &amp; GESPREIDE HERHALING</span>
        <span class="band-meta">CURSUS v${a(t.version)} \xB7 GECONTROLEERD ${a(t.lastVerified)}</span>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Module</th>
              <th>Beheersingsniveau</th>
              <th>Lessen</th>
              <th>Score &amp; Uniek</th>
              <th>Moeilijk</th>
              <th>Zekerheid</th>
              <th>Volgende herhaling</th>
            </tr>
          </thead>
          <tbody>
            ${t.topics.map(s=>`
              <tr>
                <td><strong class="mono" style="color:var(--blue);">${a(s.code)}</strong> ${a(s.title)}</td>
                <td><span class="tag ${s.masteryTagCls}">${a(s.masteryLabel)}</span></td>
                <td class="mono">${s.lessonsCompleted}/${s.totalLessons}</td>
                <td class="mono">${s.attempts>0?`${s.accuracyPct}% (${s.correct}/${s.attempts})`:"\u2014"} \xB7 ${s.uniqueCorrectCount}/${s.totalQuestions}</td>
                <td class="mono">${s.hardCorrect}/${s.hardAttempts}</td>
                <td>
                  <select id="driving-conf-${a(s.topicId)}" name="driving-conf-${a(s.topicId)}" class="driving-conf-select" data-topic-id="${a(s.topicId)}" aria-label="Zekerheid ${a(s.code)}">
                    <option value="onzeker" ${s.confidence==="onzeker"?"selected":""}>Onzeker</option>
                    <option value="gemiddeld" ${s.confidence==="gemiddeld"?"selected":""}>Gemiddeld</option>
                    <option value="zeker" ${s.confidence==="zeker"?"selected":""}>Zeker</option>
                  </select>
                </td>
                <td class="mono">${s.nextReviewAt?`${s.dueForReview?'<span class="tag tag-warn">Nu</span> ':""}${a(M(s.nextReviewAt))}`:"\u2014"}</td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </section>

    <section class="mono-band">
      <div class="band-header">
        <span class="band-kicker">${h("shield",{size:14})} OFFICIEEL BRONNENREGISTER &amp; VERSIEBEHEER</span>
        <span class="band-meta">${t.sources.length} OFFICIELE BRONNEN</span>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Bron</th><th>Dekking</th><th>URL</th><th>Gecontroleerd</th></tr></thead>
          <tbody>
            ${t.sources.map(s=>`
              <tr>
                <td><strong>${a(s.name)}</strong></td>
                <td style="color:var(--silver);">${a(s.scope)}</td>
                <td class="mono" style="font-size:11px;color:var(--blue);">${a(s.url)}</td>
                <td class="mono">${a(s.verifiedAt)}</td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </section>
  `}function qe({state:t,d:s}){let l=t.drivingActiveExam,i=t.drivingExamReview;if(l&&l.status==="in_progress"){let n=t.drivingExamIndex||0,e=l.questions[n],r=t.drivingExamAnswers||{},g=Object.keys(r).length,f=Math.max(0,l.durationSeconds-(t.drivingExamElapsedSec||0));return`
      <section class="mono-band">
        <div class="band-header">
          <span class="band-kicker is-crimson">${h("clock",{size:14})} CBR-OEFENEXAMEN #${l.id} \u2014 EXAMENOMSTANDIGHEDEN</span>
          <div class="stream-actions">
            <span class="driving-timer ${f<=300?"is-low":""}" id="driving-exam-timer">${ge(f)}</span>
            <span class="tag tag-info">${g}/${l.questionCount} BEANTWOORD</span>
            <button class="btn btn-sm btn-primary" data-action="driving-submit-exam">Inleveren &amp; Nakijken</button>
          </div>
        </div>

        <div class="driving-exam-grid" aria-label="Vraagnavigatie">
          ${l.questions.map(($,y)=>{let b=r[$.id]!==void 0;return`<button class="exam-cell ${y===n?"is-current":""} ${b?"is-answered":""}" data-action="driving-exam-jump" data-idx="${y}">${y+1}</button>`}).join("")}
        </div>

        ${e?`
          <div class="track-block" style="max-width:860px;">
            <div class="band-header">
              <span class="tag tag-info">VRAAG ${n+1} VAN ${l.questionCount}</span>
              <span class="tag">${a(e.type)}</span>
            </div>
            ${e.diagramSvg||""}
            <div style="font-size:15.5px;font-weight:600;color:var(--text);line-height:1.5;">${a(e.prompt)}</div>
            <div class="driving-options">
              ${e.options.map(($,y)=>{let b=r[e.id]===y,u=String.fromCharCode(65+y);return`
                <button class="driving-option-btn ${b?"is-selected":""}" data-action="driving-exam-pick" data-qid="${a(e.id)}" data-idx="${y}">
                  <span class="driving-opt-key">${u}</span>
                  <span>${a($)}</span>
                </button>`}).join("")}
            </div>
            <div class="form-row" style="justify-content:space-between;margin-top:8px;">
              <button class="btn" data-action="driving-exam-jump" data-idx="${Math.max(0,n-1)}" ${n===0?"disabled":""}>&larr; Vorige</button>
              ${n+1<l.questionCount?`<button class="btn btn-blue" data-action="driving-exam-jump" data-idx="${n+1}">Volgende &rarr;</button>`:`<button class="btn btn-primary" data-action="driving-submit-exam">Examen inleveren (${g}/${l.questionCount})</button>`}
            </div>
          </div>`:""}
      </section>
    `}return`
    <section class="mono-band">
      <div class="band-header">
        <span class="band-kicker is-crimson">${h("award",{size:14})} EINDVOORBEREIDING &amp; STRENGE GEREEDHEIDSNORM</span>
        <div class="stream-actions">
          <button class="btn btn-primary" data-action="driving-start-exam" data-count="50" data-duration="1800">${h("play",{size:12})} Start Volledig CBR-Examen (50 vragen \xB7 30 min)</button>
          <button class="btn btn-blue" data-action="driving-start-exam" data-count="50" data-duration="2700">Extra tijd (45 min)</button>
        </div>
      </div>

      <div class="alert-strip info" style="border:1px solid var(--blue-line);border-radius:var(--radius-sm);">
        <span>${a(s.readiness.disclaimer)}</span>
      </div>

      <div class="vitals-grid">
        <div class="vitals-card">
          <div class="band-kicker" style="font-size:10.5px;">GEREEDHEIDSCHECKLIST</div>
          ${s.readiness.checks.map(n=>`
            <div class="hud-line">
              <span>${n.done?"\u2713":"\u25CB"} ${a(n.label)}</span>
              <span class="tag ${n.done?"tag-ok":"tag-warn"}">${a(n.detail)}</span>
            </div>`).join("")}
        </div>

        <div class="vitals-card">
          <div class="band-kicker" style="font-size:10.5px;">OPEENVOLGENDE 50/50 REEKS</div>
          <div class="hud-line"><span>Huidige foutloze reeks</span><strong class="mono" style="color:var(--crimson);">${s.examStats.consecutiveStrictStreak} / ${s.examStats.strictTarget}</strong></div>
          ${q(s.examStats.consecutiveStrictStreak,s.examStats.strictTarget,5,{tone:"ok"})}
          <div class="hud-line"><span>Gemaakte volledige examens</span><strong class="mono">${s.examStats.fullExamCount}</strong></div>
          <div class="hud-line"><span>Beste score</span><strong class="mono">${s.examStats.bestScore}/50</strong></div>
          <div class="hud-line"><span>Gemiddelde score</span><strong class="mono">${s.examStats.avgScore!==null?`${s.examStats.avgScore}/50`:"\u2014"}</strong></div>
        </div>
      </div>

      ${i?`
        <div class="track-block" style="border-left:2px solid ${i.passedStrict?"var(--ok)":i.passedCbr?"var(--blue)":"var(--crimson)"};">
          <div class="band-header">
            <span class="band-kicker">UITSLAG OEFENEXAMEN #${i.id}: ${i.score}/${i.questionCount} (${ge(i.elapsedSeconds)})</span>
            <div class="stream-actions">
              <span class="tag ${i.passedStrict?"tag-boven":i.passedCbr?"tag-ok":"tag-danger"}">${i.passedStrict?"100% STRENGE NORM":i.passedCbr?"CBR-NORM GEHAALD (\u226544)":"ONVOLDOENDE (<44)"}</span>
              <button class="btn btn-sm btn-ghost" data-action="driving-close-exam-review">Sluit</button>
            </div>
          </div>

          <div class="table-wrap">
            <table>
              <thead><tr><th>Onderwerp</th><th>Score</th><th>Status</th><th>Actie</th></tr></thead>
              <tbody>
                ${Object.values(i.topicBreakdown||{}).map(n=>`
                  <tr>
                    <td><strong class="mono">${a(n.code)}</strong> ${a(n.title)}</td>
                    <td class="mono">${n.correct}/${n.total} (${n.pct}%)</td>
                    <td><span class="tag ${n.pct===100?"tag-ok":n.pct>=80?"tag-warn":"tag-danger"}">${n.pct===100?"Foutloos":"Herhaling nodig"}</span></td>
                    <td>${n.pct<100?`<button class="btn btn-sm btn-blue" data-action="driving-start-practice" data-topic="${a(n.topicId)}" data-mode="review">Train zwak punt</button>`:"\u2014"}</td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>

          <div class="band-meta">FOUT BEANTWOORDE VRAGEN (${(i.reviewItems||[]).filter(n=>!n.isCorrect).length})</div>
          <div class="stream-list">
            ${(i.reviewItems||[]).filter(n=>!n.isCorrect).map(n=>`
              <div class="stream-row is-focus">
                <div class="stream-main">
                  <div class="stream-title">${a(n.prompt)}</div>
                  <div class="stream-sub">
                    <span style="color:var(--crimson);">Jouw antwoord: ${n.selectedIndex>=0?a(n.options[n.selectedIndex]):"Niet beantwoord"}</span>
                    <span style="color:var(--ok);">Juist: ${a(n.options[n.correctIndex])}</span>
                  </div>
                  <div class="band-meta" style="font-family:var(--font-sans);margin-top:4px;">${a(n.explanation)} <span class="mono">(${a(n.articleRef)})</span></div>
                </div>
              </div>`).join("")||`<div class="empty-hairline" style="color:var(--ok);">Foutloos examen! Alle ${i.questionCount} vragen juist beantwoord.</div>`}
          </div>
        </div>`:""}
    </section>
  `}function Ae({state:t}){let s=t.drivingDashboard;if(!s)return'<div class="mono-band"><div class="empty-hairline">POLARIS // RIJBEWIJSACADEMIE wordt geladen...</div></div>';let l=t.drivingSubTab||"overzicht",i=[{id:"overzicht",label:"A // Overzicht"},{id:"cursus",label:`B // Cursus (${s.progress.completedLessons}/${s.progress.totalLessons})`},{id:"oefenen",label:"C // Oefenen"},{id:"fouten",label:`D // Foutenlogboek (${s.progress.unresolvedMistakes})`},{id:"voortgang",label:"E // Voortgang & Bronnen"},{id:"eind",label:`F // Eindvoorbereiding (${s.examStats.consecutiveStrictStreak}/${s.examStats.strictTarget})`}],n="";return l==="overzicht"?n=Ve(s):l==="cursus"?n=Ge({state:t,d:s}):l==="oefenen"?n=He({state:t,d:s}):l==="fouten"?n=We({state:t,d:s}):l==="voortgang"?n=Ke(s):l==="eind"&&(n=qe({state:t,d:s})),`
    <div class="monolith-page">
      <div class="sub-strip">
        <div class="sub-tabs" role="tablist">
          ${i.map(e=>`<button class="sub-tab ${l===e.id?"active":""}" data-action="driving-subtab" data-sub="${e.id}">${a(e.label)}</button>`).join("")}
        </div>
        <span class="band-meta">POLARIS // RIJBEWIJSACADEMIE (B \xB7 SCHAKELAUTO)</span>
      </div>

      <div class="workspace-summary-bar">
        <div class="summary-stats">
          <span class="summary-stat is-blue">VOORTGANG: <strong>${s.progress.coursePct}%</strong></span>
          <span class="summary-stat">LESSEN: <strong>${s.progress.completedLessons}/${s.progress.totalLessons}</strong></span>
          <span class="summary-stat is-ok">BEHEERST: <strong>${s.progress.masteredTopics}/${s.progress.totalTopics}</strong></span>
          <span class="summary-stat ${s.progress.unresolvedMistakes>0?"is-crimson":""}">OPEN FOUTEN: <strong>${s.progress.unresolvedMistakes}</strong></span>
          <span class="summary-stat">50/50 REEKS: <strong>${s.examStats.consecutiveStrictStreak}/${s.examStats.strictTarget}</strong></span>
        </div>
      </div>

      ${n}
    </div>
  `}function Re({state:t,bridge:s}){let l=t.projects.map(r=>`<option value="${a(r.id)}">${a(r.name)}</option>`).join(""),i=t.tasks.filter(r=>r.status!=="done").length,n=t.tasks.filter(r=>r.status==="in_progress").length,e=t.projects.filter(r=>!!r.blocker).length;return`
    <div class="monolith-page">
      <div class="workspace-summary-bar">
        <div class="summary-stats">
          <span class="summary-stat is-blue">ACTIVE TRACKS: <strong>${t.projects.length}</strong></span>
          <span class="summary-stat">QUEUED TASKS: <strong>${i}</strong></span>
          <span class="summary-stat ${n>0?"is-ok":""}">IN FOCUS: <strong>${n}</strong></span>
          <span class="summary-stat ${e>0?"is-crimson":""}">BLOCKERS: <strong>${e}</strong></span>
        </div>
      </div>

      <div class="mono-split left-narrow">
        <section class="mono-col">
          <div class="band-header">
            <span class="band-kicker">${h("projects",{size:14})} 02.A // ACTIVE TRACKS (${t.projects.length})</span>
            <button class="btn btn-sm" data-action="discover-projects">Discover</button>
          </div>

          ${t.projects.length===0?'<div class="empty-hairline">No projects tracked yet. Click Discover to scan workspace folders.</div>':t.projects.map(r=>{let g=r.openTasks+r.doneTasks,f=t.editingProjectId===r.id,$=t.decisionProjectId===r.id;return`
              <div class="track-block ${r.blocker?"has-blocker":""}">
                <div class="band-header">
                  <div class="stream-title">
                    <span>${a(r.name)}</span>
                    <span class="tag ${r.priority==="P1"?"tag-crimson":"tag-info"}">${a(r.priority)}</span>
                    <span class="tag">${a(r.status)}</span>
                  </div>
                  <div class="stream-actions">
                    <button class="btn btn-sm" data-action="toggle-edit-project" data-id="${a(r.id)}">${f?"Close":"Edit"}</button>
                    <button class="btn btn-sm btn-blue" data-action="toggle-decision-form" data-id="${a(r.id)}">+ Decision</button>
                    ${s.canAttachContext?`<button class="btn btn-sm" data-action="attach-project" data-id="${a(r.id)}" title="Attach to ALIE">${h("attach",{size:12})}</button>`:""}
                  </div>
                </div>
                <div class="stream-sub">
                  ${r.currentPhase?`<span>${a(r.currentPhase)}</span>`:""}
                  <span class="mono">${r.doneTasks}/${g} DONE</span>
                  <span class="mono">${r.decisions.length} DECISIONS</span>
                </div>
                ${g>0?q(r.doneTasks,g,11,{tone:"blue"}):""}
                ${r.nextStep?`<div class="next-callout"><strong>Next:</strong> ${a(r.nextStep)}</div>`:""}
                ${r.blocker?`<div class="alert-strip danger" style="padding:7px 10px;border:1px solid var(--crimson-line);"><span><strong>Blocker:</strong> ${a(r.blocker)}</span></div>`:""}
                ${r.docs.length>0&&(s.canOpenLocalPath??s.canOpenFile)?`<div class="form-row">
                        <span class="band-meta">DOCS:</span>
                        ${r.docs.slice(0,4).map(y=>`<button class="btn btn-sm btn-ghost" data-action="open-file" data-path="${a(y)}">${h("file",{size:11})} ${a(y.split(/[\\/]/).pop())}</button>`).join("")}
                      </div>`:""}
                ${r.decisions.length>0?`<div class="band-meta" style="font-family:var(--font-sans);color:var(--silver);"><strong style="color:var(--text);">Decision:</strong> ${a(r.decisions[0].decision)}</div>`:""}
                ${$?`<div class="form-row" style="flex-direction:column;align-items:stretch;padding-top:6px;">
                        <input id="dec-title-${a(r.id)}" type="text" placeholder="Decision made..." />
                        <input id="dec-why-${a(r.id)}" type="text" placeholder="Rationale..." />
                        <div class="form-row">
                          <button class="btn btn-sm btn-primary" data-action="save-decision" data-id="${a(r.id)}">Record Decision</button>
                        </div>
                      </div>`:""}
                ${f?`<div style="display:flex;flex-direction:column;gap:8px;padding-top:8px;border-top:1px solid var(--line-faint);">
                        <div class="form-row">
                          <select id="ep-status-${a(r.id)}">
                            ${["active","planned","paused","completed","archived"].map(y=>`<option value="${y}" ${r.status===y?"selected":""}>${y}</option>`).join("")}
                          </select>
                          <select id="ep-priority-${a(r.id)}">
                            ${["P1","P2","P3"].map(y=>`<option value="${y}" ${r.priority===y?"selected":""}>${y}</option>`).join("")}
                          </select>
                          <input id="ep-phase-${a(r.id)}" class="grow" type="text" placeholder="Phase" value="${a(r.currentPhase)}" />
                        </div>
                        <input id="ep-next-${a(r.id)}" type="text" placeholder="Next concrete step" value="${a(r.nextStep)}" />
                        <input id="ep-blocker-${a(r.id)}" type="text" placeholder="Blocker (empty if none)" value="${a(r.blocker)}" />
                        <div class="form-row" style="justify-content:space-between;">
                          <button class="btn btn-sm btn-primary" data-action="save-project" data-id="${a(r.id)}">Save</button>
                          <button class="btn btn-sm btn-danger" data-action="confirm-delete-project" data-id="${a(r.id)}" data-name="${a(r.name)}">Remove</button>
                        </div>
                      </div>`:""}
              </div>`}).join("")}
        </section>

        <section class="mono-col">
          <div class="band-header">
            <span class="band-kicker">${h("check",{size:14})} 02.B // MISSION QUEUE &amp; MODULES (${t.tasks.length})</span>
            <div class="stream-actions">
              <select id="filter-task-project" aria-label="Filter tasks by project">
                <option value="">All projects</option>
                ${t.projects.map(r=>`<option value="${a(r.id)}" ${t.taskFilter.projectId===r.id?"selected":""}>${a(r.name)}</option>`).join("")}
              </select>
              <label class="band-meta" style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;">
                <input id="toggle-done-tasks" type="checkbox" ${t.taskFilter.includeDone?"checked":""} /> DONE
              </label>
            </div>
          </div>

          <div class="form-row">
            <input id="new-task-title" class="grow" type="text" placeholder="Add a concrete task or study milestone..." />
            <select id="new-task-priority" aria-label="Priority"><option value="P1">P1</option><option value="P2" selected>P2</option><option value="P3">P3</option></select>
            <select id="new-task-project" aria-label="Project"><option value="">No project</option>${l}</select>
          </div>
          <div class="form-row">
            <input id="new-task-due" type="date" aria-label="Optional due date" />
            <select id="new-task-recur" aria-label="Recurrence"><option value="">One-off</option><option value="daily">Daily</option><option value="weekdays">Weekdays</option><option value="weekly">Weekly</option></select>
            <button class="btn btn-primary" data-action="add-task">${h("plus",{size:13})} Queue Task</button>
          </div>

          <div class="stream-list">
            ${t.tasks.length===0?'<div class="empty-hairline">No tasks in this filter.</div>':t.tasks.map(r=>`
                <div class="stream-row ${r.status==="in_progress"?"is-focus":""}">
                  <div class="stream-main">
                    <div class="stream-title" style="${r.status==="done"?"text-decoration:line-through;opacity:0.55;":""}">
                      <span class="tag ${r.priority==="P1"?"tag-crimson":r.priority==="P2"?"tag-info":""}">${a(r.priority)}</span>
                      ${r.status==="in_progress"?'<span class="tag tag-warn">Working On</span>':""}
                      ${r.status==="blocked"?'<span class="tag tag-danger">Blocked</span>':""}
                      <span>${a(r.title)}</span>
                    </div>
                    <div class="stream-sub">
                      <span class="mono">${a(r.dueIso?M(r.dueIso):r.deadlineLabel||"Self-paced")}</span>
                      ${r.projectId?`<span class="tag">${a(r.projectId)}</span>`:""}
                      ${r.recurrenceRule?`<span class="tag">Recurs: ${a(r.recurrenceRule)}</span>`:""}
                    </div>
                    ${r.notes?`<div class="band-meta" style="margin-top:4px;font-family:var(--font-sans);">${a(r.notes.slice(0,150))}${r.notes.length>150?"\u2026":""}</div>`:""}
                  </div>
                  <div class="stream-actions">
                    ${r.status!=="done"?`<button class="btn btn-sm btn-blue" data-action="toggle-task-focus" data-id="${r.id}" data-status="${a(r.status)}" title="${r.status==="in_progress"?"Return to todo":"Mark as working on"}">${h("play",{size:11})} ${r.status==="in_progress"?"Pause":"Focus"}</button>`:""}
                    ${r.status!=="done"?`<button class="btn btn-sm btn-crimson" data-action="complete-task" data-id="${r.id}">${h("check",{size:12})} Done</button>`:""}
                    <button class="btn btn-sm btn-ghost" data-action="confirm-delete-task" data-id="${r.id}" data-title="${a(r.title)}" aria-label="Delete task">${h("trash",{size:13})}</button>
                  </div>
                </div>`).join("")}
          </div>
        </section>
      </div>
    </div>
  `}function _e(t){let s=Number(t||0);return s>=1024*1024?`${(s/(1024*1024)).toFixed(1)} MB`:s>=1024?`${(s/1024).toFixed(1)} KB`:`${s} B`}function Ye({state:t,status:s,canEmbedElement:l}){let i=!!s?.online,n=!!s?.elementInstalled,e=s?.elementUrl||"/element/";if(!l)return`
      <section class="mono-band">
        <div class="band-header">
          <span class="band-kicker">${h("message",{size:14})} ELEMENT WEB // PRIVATE MATRIX CLIENT</span>
          <span class="tag ${i?"tag-ok":"tag-danger"}">${i?"HOMESERVER ONLINE":"OFFLINE"}</span>
        </div>
        <div class="track-block" style="border-left:2px solid var(--blue);">
          <div class="stream-title">Open POLARIS // Element in your browser or phone PWA</div>
          <div class="band-meta" style="font-family:var(--font-sans);color:var(--silver);">
            The Antigravity side pane blocks embedded WebAssembly chat iframes. Open the live tailnet web client directly (E2EE, device verification, encrypted files, and POLARIS Obsidian theme preconfigured):
          </div>
          <div class="hud-line"><span>Element Web URL</span><strong class="mono" style="color:var(--blue);">${a(e)}</strong></div>
          <div class="hud-line"><span>Matrix Homeserver</span><strong class="mono">${a(s?.publicUrl||"https://polaris-server.tail4490fc.ts.net")}</strong></div>
          <div class="hud-line"><span>User ID</span><strong class="mono">@rawen:${a(s?.serverName||"polaris-server.tail4490fc.ts.net")}</strong></div>
        </div>
      </section>
    `;if(!n)return`
      <section class="mono-band">
        <div class="empty-hairline">
          Element Web bundle is not installed on this host yet. Check <strong>B // Security &amp; Setup</strong> for homeserver status.
        </div>
      </section>
    `;let r=!!t.messagesExpanded,g=s?.bots,f=t.messagesRoomId?`#/room/${encodeURIComponent(t.messagesRoomId)}`:"";return`
    <div class="messages-client-shell ${r?"is-expanded":""}">
      <div class="messages-toolbar">
        <div class="stream-actions">
          <span class="tag ${i?"tag-ok":"tag-danger"}">${i?`${a(s?.serverSoftware||"Matrix")} ONLINE`:"HOMESERVER OFFLINE"}</span>
          <span class="tag tag-info">E2EE DEFAULT</span>
          ${g?.configured?`<button class="btn btn-sm btn-blue" data-action="messages-open-room" data-room="${a(g.alie?.roomId||"")}" title="Open ALIE room in Element">\u2726 ALIE</button>
                 <button class="btn btn-sm btn-crimson" data-action="messages-open-room" data-room="${a(g.jaha?.roomId||"")}" title="Open JAHA room in Element">\u2699 JAHA</button>`:'<span class="tag">TAILNET ONLY</span>'}
          ${t.matrixUnreadCount>0?`<span class="tag tag-crimson">${t.matrixUnreadCount} UNREAD</span>`:""}
        </div>
        <div class="stream-actions">
          <button class="btn btn-sm btn-ghost" data-action="messages-toggle-expand" title="Toggle focus height">
            ${r?"Compact View":"Focus Height"}
          </button>
          <button class="btn btn-sm btn-blue" data-action="messages-reload-frame" title="Reload Element client">
            ${h("sync",{size:12})} Reload
          </button>
          <a class="btn btn-sm btn-primary" href="/element/${f}" target="_blank" rel="noopener noreferrer">
            Fullscreen &nearr;
          </a>
        </div>
      </div>

      <div class="messages-frame-wrap">
        <iframe
          id="polaris-element-frame"
          class="messages-iframe"
          src="/element/${f}"
          title="POLARIS Element Matrix Client"
          allow="clipboard-read; clipboard-write; notifications"
        ></iframe>
      </div>
    </div>
  `}function Qe({state:t,status:s}){let l=s||{},i=l.backups||[];return`
    <div class="mono-split">
      <section class="mono-col">
        <div class="band-header">
          <span class="band-kicker">${h("shield",{size:14})} HOMESERVER HEALTH &amp; SECURITY POSTURE</span>
          <button class="btn btn-sm btn-blue" data-action="refresh">${h("sync",{size:12})} Check</button>
        </div>

        <div class="track-block" style="border-left:2px solid ${l.online?"var(--ok)":"var(--crimson)"};">
          <div class="hud-line"><span>Status</span><span class="tag ${l.online?"tag-ok":"tag-danger"}">${l.online?"ONLINE":`OFFLINE (${a(l.error||"unreachable")})`}</span></div>
          <div class="hud-line"><span>Homeserver Engine</span><strong class="mono">${a(l.serverSoftware||"Tuwunel")}</strong></div>
          <div class="hud-line"><span>Matrix Spec</span><strong class="mono">${a(l.latestMatrixVersion||"\u2014")}</strong></div>
          <div class="hud-line"><span>Element Web Client</span><strong class="mono">${l.elementInstalled?`v${a(l.elementVersion||"installed")}`:"Not installed"}</strong></div>
          <div class="hud-line"><span>E2EE Default (Private/Group)</span><span class="tag ${l.e2eeDefault==="invite"||l.e2eeDefault==="all"?"tag-ok":"tag-warn"}">${a(l.e2eeDefault||"invite")}</span></div>
          <div class="hud-line"><span>Cross-Signing &amp; Key Recovery</span><span class="tag ${l.supportsCrossSigning?"tag-ok":"tag-warn"}">${l.supportsCrossSigning?"SUPPORTED":"UNKNOWN"}</span></div>
          <div class="hud-line"><span>Sliding Sync (Element X iOS)</span><span class="tag ${l.supportsSlidingSync?"tag-ok":"tag-warn"}">${l.supportsSlidingSync?"SUPPORTED (MSC3575)":"STANDARD SYNC"}</span></div>
          <div class="hud-line"><span>Open Registration</span><span class="tag ${l.registrationEnabled===!1?"tag-ok":"tag-danger"}">${l.registrationEnabled===!1?"CLOSED (403)":l.registrationEnabled===!0?"TOKEN-GATED":"UNKNOWN"}</span></div>
          <div class="hud-line"><span>Federation</span><span class="tag ${l.federationEnabled===!1?"tag-info":"tag-warn"}">${l.federationEnabled===!1?"DISABLED (PRIVATE TAILNET)":l.federationEnabled===!0?"ENABLED":"UNKNOWN"}</span></div>
          <div class="hud-line"><span>ALIE &amp; JAHA Matrix Bridge</span><span class="tag ${l.bots?.running?"tag-ok":l.bots?.configured?"tag-warn":""}">${l.bots?.running?"ACTIVE (@alie + @jaha)":l.bots?.configured?"CONFIGURED":"NOT CONFIGURED"}</span></div>
        </div>

        <div class="band-header">
          <span class="band-kicker is-crimson">${h("backup",{size:14})} MATRIX BACKUPS (${l.backupCount||0})</span>
          <button class="btn btn-sm btn-primary" data-action="matrix-backup" ${t.matrixBackingUp?"disabled":""}>
            ${h("backup",{size:12})} ${t.matrixBackingUp?"Backing up...":"Create Matrix Backup"}
          </button>
        </div>

        ${i.length===0?'<div class="empty-hairline">No Matrix backup archives found yet. Click <strong>Create Matrix Backup</strong> to snapshot RocksDB + config.</div>':`<div class="stream-list">
                ${i.map(n=>`
                  <div class="stream-row">
                    <div class="stream-main">
                      <div class="stream-title mono">${a(n.name)}</div>
                      <div class="stream-sub"><span>${_e(n.sizeBytes)}</span><span>${a(M(n.createdAt))}</span></div>
                    </div>
                  </div>`).join("")}
              </div>`}
      </section>

      <section class="mono-col">
        <div class="band-header">
          <span class="band-kicker">${h("server",{size:14})} MULTI-DEVICE CONNECTION GUIDE</span>
        </div>

        <div class="track-block">
          <div class="band-meta">HOMESERVER ADDRESS (TAILSCALE HTTPS ONLY)</div>
          <div class="hud-line"><span>Server URL</span><strong class="mono" style="color:var(--blue);">${a(l.publicUrl||"https://polaris-server.tail4490fc.ts.net")}</strong></div>
          <div class="hud-line"><span>Admin Matrix ID</span><strong class="mono">@rawen:${a(l.serverName||"polaris-server.tail4490fc.ts.net")}</strong></div>
          <div class="band-meta" style="font-family:var(--font-sans);color:var(--silver);margin-top:4px;">
            Connect via <strong>POLARIS \u2192 06 Messages</strong> (PC / Laptop / iPhone PWA), <strong>Element Desktop</strong>, or <strong>Element X / Element iOS</strong> while connected to Tailscale.
          </div>
        </div>

        <div class="track-block" style="border-left:2px solid var(--blue);">
          <div class="band-kicker" style="font-size:10.5px;">E2EE VERIFICATION &amp; KEY RECOVERY (DO THIS ON FIRST LOGIN)</div>
          <ol style="margin:6px 0 0;padding-left:18px;color:var(--silver);display:flex;flex-direction:column;gap:5px;">
            <li>Sign in inside <strong>A // Element Client</strong> using your admin credentials stored on <code>polaris-server</code> (<code>~/.config/polaris-matrix/initial-credentials.txt</code>), then change your password in <strong>Settings &rarr; General</strong>.</li>
            <li>Go to <strong>Settings &rarr; Security &amp; Privacy &rarr; Secure Backup</strong> and enable <strong>Key Backup</strong>. Save your generated <strong>Security Key</strong> offline (e.g., password manager or paper).</li>
            <li>When signing in on a second device (iPhone / school laptop), verify via <strong>Emoji / QR code</strong> or enter your Security Key to decrypt message history.</li>
          </ol>
        </div>

        <div class="track-block" style="border-left:2px solid var(--crimson);">
          <div class="band-kicker is-crimson" style="font-size:10.5px;">PRIVACY BOUNDARIES &amp; FEDERATION TRADE-OFF</div>
          <ul style="margin:6px 0 0;padding-left:18px;color:var(--silver);display:flex;flex-direction:column;gap:5px;">
            <li><strong>Private tailnet only:</strong> Federation is disabled. You can chat privately with accounts you create on <code>${a(l.serverName||"polaris-server.tail4490fc.ts.net")}</code> (your own devices + trusted tailnet/invited accounts). You cannot message external <code>@user:matrix.org</code> users unless you later add a public domain and enable federation.</li>
            <li><strong>What E2EE hides vs. metadata:</strong> Message bodies, reactions, and media attachments in encrypted rooms are end-to-end encrypted. The homeserver still sees room membership, timestamps, room IDs, and tailnet IP addresses.</li>
          </ul>
        </div>
      </section>
    </div>
  `}function Ce({state:t,bridge:s}){let l=t.matrixStatus,i=t.messagesSubTab||"client",n=!!s.canEmbedElement,e=[{id:"client",label:"A // Element Client"},{id:"security",label:"B // Security, Devices & Backups"}],r=i==="security"?Qe({state:t,status:l}):Ye({state:t,status:l,canEmbedElement:n});return`
    <div class="monolith-page ${i==="client"&&n?"is-messages-full":""}">
      <div class="sub-strip">
        <div class="sub-tabs" role="tablist">
          ${e.map(g=>`<button class="sub-tab ${i===g.id?"active":""}" data-action="messages-subtab" data-sub="${g.id}">${a(g.label)}</button>`).join("")}
        </div>
        <span class="band-meta">POLARIS // ELEMENT MATRIX (E2EE \xB7 TAILNET)</span>
      </div>

      ${r}
    </div>
  `}function Ne({state:t,bridge:s}){let l=t.tasks.filter(u=>u.source==="brightspace_html"||u.source==="windesheim_results"),i=t.showCompletedDeadlines?l:l.filter(u=>u.status!=="done"),n=l.filter(u=>u.status==="done").length,e=t.schoolResults.filter(u=>u.category==="kennismeting"),r=e.find(u=>u.code===t.selectedKmCode)||e[e.length-1]||null,g=e[e.length-1]||null,f=t.schoolResults.filter(u=>u.category==="datapunt"&&(!t.resultsBlockFilter||u.courseBlock===t.resultsBlockFilter)),$=[...new Set(t.schoolResults.filter(u=>u.category==="datapunt").map(u=>u.courseBlock))],y=(t.schoolDocs.blocks||[]).map(u=>`<option value="${a(u.courseBlock)}" ${t.schoolFilter.courseBlock===u.courseBlock?"selected":""}>${a(u.courseBlock)} (${u.count})</option>`).join(""),b="";if(t.schoolSubTab==="schedule")b=`
      <div class="mono-split">
        <section class="mono-col">
          <div class="band-header">
            <span class="band-kicker">${h("calendar",{size:14})} 01.A // SCHEDULE VECTOR (60D)</span>
            <div class="stream-actions">
              <label class="band-meta" style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;">
                <input id="toggle-holidays" type="checkbox" ${t.showHolidays?"checked":""} /> HOLIDAYS
              </label>
              <button class="btn btn-sm btn-primary" data-action="sync-timetable" ${t.syncing?"disabled":""}>${h("sync",{size:12})} Sync</button>
            </div>
          </div>
          <div class="stream-list">
            ${t.schedule.length===0?'<div class="empty-hairline">No upcoming sessions cached. Click Sync to fetch your latest Windesheim schedule.</div>':t.schedule.map(u=>{let m=ae(u.startIso,u.endIso,u.isAllDay),T=/kennismeting|datapunt/i.test(u.summary);return`
                <div class="stream-row ${T?"is-focus":""}" style="flex-direction:column;">
                  <div class="sched-row">
                    <div class="sched-time">
                      <div class="sched-day">${a(m.day)}</div>
                      <div>${a(m.time)}</div>
                    </div>
                    <div class="stream-main">
                      <div class="stream-title">
                        ${T?'<span class="tag tag-crimson">ASSESSMENT</span>':""}
                        <span>${a(u.summary)}</span>
                      </div>
                      <div class="stream-sub">
                        ${u.location?`<span class="mono">${h("pin",{size:11})} ${a(u.location)}</span>`:""}
                        ${u.teacher?`<span>${a(u.teacher)}</span>`:""}
                      </div>
                      ${u.userPrepNotes?`<div class="next-callout" style="margin-top:6px;"><strong>Prep:</strong> ${a(u.userPrepNotes)}</div>`:""}
                    </div>
                    <div class="stream-actions">
                      <button class="btn btn-sm" data-action="edit-prep" data-uid="${a(u.uid)}">${t.editingEventUid===u.uid?"Close":"Note"}</button>
                      ${s.canMessageAlie?`<button class="btn btn-sm btn-blue" data-action="ask-prep" data-topic="${a(u.summary)}" data-when="${a(`${m.day} ${m.time}`)}" data-loc="${a(u.location||"")}" data-notes="${a(u.userPrepNotes||"")}">Voorbereiden</button>`:""}
                      ${s.canMessageAlie?`<button class="btn btn-sm btn-crimson" data-action="ask-dojo" data-topic="${a(u.summary)}">Dojo</button>`:""}
                    </div>
                  </div>
                  ${t.editingEventUid===u.uid?`<div class="form-row" style="width:100%;margin-top:8px;">
                          <input id="prep-note-input" class="grow" type="text" placeholder="Class preparation notes..." value="${a(u.userPrepNotes)}" />
                          <button class="btn btn-sm btn-primary" data-action="save-prep" data-uid="${a(u.uid)}">Save</button>
                        </div>`:""}
                </div>`}).join("")}
          </div>
        </section>

        <section class="mono-col">
          <div class="band-header">
            <span class="band-kicker is-crimson">${h("target",{size:14})} 01.B // DATAPUNTEN (${i.length} SHOWN &middot; ${n} DONE)</span>
            <div class="stream-actions">
              <label class="band-meta" style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;">
                <input id="toggle-done-deadlines" type="checkbox" ${t.showCompletedDeadlines?"checked":""} /> DONE
              </label>
              <button class="btn btn-sm" data-action="scan-school">Re-Scan</button>
            </div>
          </div>
          <div class="stream-list">
            ${i.length===0?'<div class="empty-hairline">No active Datapunten queued. Toggle DONE to view completed deliverables.</div>':i.map(u=>`
                <div class="stream-row ${u.status==="in_progress"?"is-focus":""}">
                  <div class="stream-main">
                    <div class="stream-title">
                      <span class="tag ${u.status==="done"?"tag-ok":u.status==="in_progress"?"tag-warn":"tag-info"}">${a(u.status==="in_progress"?"Working On":u.status)}</span>
                      <span>${a(u.title)}</span>
                    </div>
                    <div class="stream-sub">
                      <span>${a(u.courseBlock)}</span>
                      <span class="mono">${a(u.dueIso?M(u.dueIso):u.deadlineLabel||"In class")}</span>
                    </div>
                    ${u.notes?`<div class="band-meta" style="margin-top:4px;font-family:var(--font-sans);">${a(u.notes.slice(0,160))}${u.notes.length>160?"\u2026":""}</div>`:""}
                  </div>
                  <div class="stream-actions">
                    ${u.status!=="done"?`<button class="btn btn-sm btn-blue" data-action="toggle-task-focus" data-id="${u.id}" data-status="${a(u.status)}">${u.status==="in_progress"?"Pause":"Focus"}</button>`:""}
                    ${u.status!=="done"?`<button class="btn btn-sm btn-crimson" data-action="complete-task" data-id="${u.id}">${h("check",{size:12})} Done</button>`:""}
                  </div>
                </div>`).join("")}
          </div>
        </section>
      </div>
    `;else if(t.schoolSubTab==="results"){let u=["Analyseren","Adviseren","Ontwerpen","Realiseren","Manage & Control"];b=`
      <section class="mono-band">
        <div class="band-header">
          <span class="band-kicker">${h("award",{size:14})} 01.B // COMPETENCY RADAR &amp; KENNISMETING MATRIX</span>
          <div class="km-selector" role="group" aria-label="Select Kennismeting for radar">
            ${e.map(m=>`<button class="km-btn ${r?.code===m.code?"active":""}" data-action="select-km" data-code="${a(m.code)}">${a(m.code)}</button>`).join("")}
          </div>
        </div>

        <div class="radar-shell">
          <div class="radar-frame">
            ${Ie(r)}
            ${r?.notes?`<div class="band-meta" style="text-align:center;font-family:var(--font-sans);margin-top:6px;">${a(r.notes)}</div>`:""}
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Test</th>${u.map(m=>`<th>${a(m)}</th>`).join("")}</tr></thead>
              <tbody>
                ${e.length===0?'<tr><td colspan="6"><div class="empty-hairline">No Kennismeting records stored yet.</div></td></tr>':e.map(m=>`
                  <tr class="${r?.code===m.code?"is-selected":""}">
                    <td class="mono"><strong>${a(m.code)}</strong></td>
                    ${u.map(T=>{let C=m.scores[T];return C?`<td><span class="tag ${ne(C.level)}" title="${a(C.level)}">${a(C.score)}</span></td>`:'<td class="band-meta">\u2014</td>'}).join("")}
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section class="mono-band">
        <div class="band-header">
          <span class="band-kicker">${h("target",{size:14})} DATAPUNTEN ASSESSMENT LEDGER (${f.length})</span>
          <select id="results-block-filter" aria-label="Filter results by block">
            <option value="">All course blocks</option>
            ${$.map(m=>`<option value="${a(m)}" ${t.resultsBlockFilter===m?"selected":""}>${a(m)}</option>`).join("")}
          </select>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Code</th><th>Block</th><th>Status</th><th>Criteria Breakdown</th></tr></thead>
            <tbody>
              ${f.length===0?'<tr><td colspan="4"><div class="empty-hairline">No Datapunt results match this filter.</div></td></tr>':f.map(m=>`
                <tr>
                  <td><strong class="mono">${a(m.code)}</strong><div class="band-meta" style="font-family:var(--font-sans);">${a(m.title)}</div></td>
                  <td>${a(m.courseBlock)}</td>
                  <td><span class="tag ${ne(m.overallStatus)}">${a(m.overallStatus)}</span></td>
                  <td style="color:var(--silver);">${a(m.notes)}</td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </section>
    `}else b=`
      <section class="mono-band">
        <div class="band-header">
          <span class="band-kicker">${h("file",{size:14})} 01.C // SCHOOL DOCUMENT ARCHIVE (${t.schoolDocs.totalCount} FILES, READ-ONLY)</span>
          <button class="btn btn-sm" data-action="scan-school">${h("sync",{size:12})} Re-Scan Exports</button>
        </div>
        <div class="form-row">
          <input id="school-search-input" class="grow" type="text" placeholder="Search DP23, MQTT, ESP32, SQL, Reader..." value="${a(t.schoolFilter.query)}" />
          <select id="school-block-select" aria-label="Filter docs by block">
            <option value="">All course blocks</option>
            ${y}
          </select>
          <button class="btn btn-primary" data-action="filter-school">${h("search",{size:13})} Search</button>
        </div>
        ${(t.schoolDocs.blocks||[]).length>0?`<div class="chip-row" aria-label="Quick course block filters">
                <button class="filter-chip ${t.schoolFilter.courseBlock?"":"active"}" data-action="pick-school-block" data-block="">All (${t.schoolDocs.totalCount})</button>
                ${t.schoolDocs.blocks.slice(0,8).map(u=>`<button class="filter-chip ${t.schoolFilter.courseBlock===u.courseBlock?"active":""}" data-action="pick-school-block" data-block="${a(u.courseBlock)}">${a(u.courseBlock)} (${u.count})</button>`).join("")}
              </div>`:""}
        <div class="table-wrap">
          <table>
            <thead><tr><th>Document</th><th>Block &amp; Tags</th><th>Root</th>${s.canOpenFile||s.canMessageAlie?"<th>Actions</th>":""}</tr></thead>
            <tbody>
              ${(t.schoolDocs.documents||[]).length===0?'<tr><td colspan="4"><div class="empty-hairline">No matching documents found.</div></td></tr>':t.schoolDocs.documents.map(u=>`
                  <tr>
                    <td>
                      <div class="stream-title">
                        <span class="tag tag-info">${a((u.ext||"").replace(".","").toUpperCase()||"FILE")}</span>
                        <span>${a(u.tocTitle||u.filename)}</span>
                        ${u.isDuplicateContent?'<span class="tag">DUP</span>':""}
                      </div>
                      <div class="band-meta" style="margin-top:2px;">${a(u.relPath)}</div>
                    </td>
                    <td>${a(u.courseBlock)}${u.inferredTag?`<div class="band-meta">${a(u.inferredTag)}</div>`:""}</td>
                    <td class="band-meta">${a(u.rootName)}</td>
                    ${s.canOpenFile||s.canMessageAlie?`<td><div class="stream-actions">
                            ${s.canOpenFile?`<button class="btn btn-sm btn-blue" data-action="open-file" data-doc-id="${a(u.id)}" data-path="${a(u.absPath)}">Open</button>`:""}
                            ${s.canMessageAlie?`<button class="btn btn-sm btn-crimson" data-action="ask-dojo" data-topic="${a(u.tocTitle||u.filename)}">Dojo</button>`:""}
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
          <button class="sub-tab ${t.schoolSubTab==="results"?"active":""}" data-action="school-subtab" data-sub="results">B // Competency Radar (${t.schoolResults.length})</button>
          <button class="sub-tab ${t.schoolSubTab==="docs"?"active":""}" data-action="school-subtab" data-sub="docs">C // Archive (${t.schoolDocs.totalCount})</button>
        </div>
        <span class="band-meta">WINDESHEIM HBO-ICT // BC1 26-27</span>
      </div>
      <div class="workspace-summary-bar">
        <div class="summary-stats">
          <span class="summary-stat is-blue">CLASSES (60D): <strong>${t.schedule.length}</strong></span>
          <span class="summary-stat is-ok">DATAPUNTEN DONE: <strong>${n}/${l.length}</strong></span>
          ${g?`<span class="summary-stat">LATEST KM: <strong>${a(g.code)} (${a(g.overallStatus||"recorded")})</strong></span>`:""}
          <span class="summary-stat">INDEXED DOCS: <strong>${t.schoolDocs.totalCount}</strong></span>
        </div>
      </div>
      ${b}
    </div>
  `}function Le({state:t,bridge:s}){let l=t.syncStatus;if(!l)return'<div class="mono-band"><div class="empty-hairline">Loading system telemetry...</div></div>';let i=t.serverVitals,n=t.syncthingInfo?.syncthing||null,e=t.syncthingInfo?.drop||null,r=i&&i.memory.totalBytes>0?Math.round(i.memory.usedBytes/i.memory.totalBytes*100):0,g=i?.disk?.totalBytes?Math.round(i.disk.usedBytes/i.disk.totalBytes*100):0,f=$=>`<span class="tag ${$==="active"?"tag-ok":$==="n/a"?"":"tag-danger"}">${a($)}</span>`;return`
    <div class="monolith-page">
      <div class="mono-split even" style="border-bottom:1px solid var(--line);">
        <section class="mono-col">
          <div class="band-header">
            <span class="band-kicker">${h("shield",{size:14})} 04.A // SIGNAL &amp; TIMETABLE SECRET</span>
            <span class="tag ${l.timetableSecret?.configured?"tag-ok":"tag-warn"}">${l.timetableSecret?.configured?"Configured":"Unconfigured"}</span>
          </div>
          <canvas id="telemetryWaveform" class="waveform-canvas" aria-hidden="true"></canvas>
          <div class="band-meta" style="font-family:var(--font-sans);">
            Stored strictly in owner-only <code>secrets.json</code> (excluded from Git, backups, and LLM prompts).
            ${l.timetableSecret?.maskedUrl?`<div class="mono" style="margin-top:6px;color:var(--text);word-break:break-all;">${a(l.timetableSecret.maskedUrl)}</div>`:""}
          </div>
          <div class="form-row">
            <input id="secret-ical-url" class="grow" type="password" placeholder="Update Windesheim HTTPS iCal URL..." />
            <button class="btn btn-primary" data-action="save-ical-url">Save Secret</button>
          </div>
          <div class="form-row">
            <button class="btn btn-blue" data-action="sync-timetable" ${t.syncing?"disabled":""}>${h("sync",{size:12})} Sync Timetable</button>
            <button class="btn" data-action="scan-school">${h("file",{size:12})} Scan School Docs</button>
            ${s.canLogout?`<button class="btn btn-danger" data-action="logout">${h("logout",{size:12})} Sign Out</button>`:""}
          </div>
        </section>

        <section class="mono-col">
          <div class="band-header">
            <span class="band-kicker">${h("backup",{size:14})} 04.B // VERIFIED BACKUPS &amp; SNAPSHOTS</span>
            <span class="band-meta">${(l.backups||[]).length} RETAINED</span>
          </div>
          <div class="band-meta" style="font-family:var(--font-sans);">
            Online SQLite snapshots pass <code>PRAGMA integrity_check</code> and strictly exclude <code>secrets.json</code>.
          </div>
          <div class="form-row">
            <button class="btn btn-primary" data-action="create-backup">${h("backup",{size:12})} Create Backup</button>
            <button class="btn btn-blue" data-action="export-snapshot">${h("export",{size:12})} Export JSON + MD</button>
          </div>
          <div class="stream-list">
            ${(l.backups||[]).length===0?'<div class="empty-hairline">No backups created yet.</div>':l.backups.slice(0,5).map($=>`
                <div class="stream-row">
                  <div class="stream-main">
                    <div class="stream-title mono" style="font-size:11.5px;">${a($.filename)}</div>
                    <div class="stream-sub"><span>${($.sizeBytes/1024).toFixed(1)} KB</span><span class="mono">${a(M($.createdAt))}</span></div>
                  </div>
                  <span class="tag tag-ok">Verified</span>
                </div>`).join("")}
          </div>
        </section>
      </div>

      ${i?`
      <section class="mono-band">
        <div class="band-header">
          <span class="band-kicker">${h("server",{size:14})} 04.C // LIVE FLEET VITALS (${a(i.hostname)})</span>
          <div class="stream-actions">
            <span class="band-meta">${a(i.osName)} &middot; NODE ${a(i.nodeVersion)} &middot; UP ${a(xe(i.uptimeSeconds))}</span>
            <button class="btn btn-sm" data-action="refresh">${h("sync",{size:11})} Refresh</button>
          </div>
        </div>
        <div class="vitals-grid">
          <div class="vitals-card">
            <div class="hud-line" style="border-top:none;padding-top:0;">
              <span>Memory Allocation</span>
              <strong class="mono">${ie(i.memory.usedBytes)} / ${ie(i.memory.totalBytes)} GiB (${r}%)</strong>
            </div>
            ${me(r)}
            ${i.disk?`
            <div class="hud-line" style="margin-top:6px;">
              <span>Storage (Data Volume)</span>
              <strong class="mono">${ie(i.disk.freeBytes)} GiB free / ${ie(i.disk.totalBytes)} GiB (${g}%)</strong>
            </div>
            ${me(g)}`:""}
            <div class="hud-line" style="margin-top:6px;">
              <span>CPU Load (1m / 5m / 15m)</span>
              <strong class="mono">${i.loadAvg.join(" / ")} (${i.cpuCount} threads)</strong>
            </div>
          </div>

          <div class="vitals-card">
            <div class="band-meta">SYSTEMD SERVICE HEALTH</div>
            ${i.services?`
            <div class="hud-line"><span>polaris-web.service</span>${f(i.services.polarisWeb)}</div>
            <div class="hud-line"><span>polaris-matrix.service</span>${f(i.services.polarisMatrix||"n/a")}</div>
            <div class="hud-line"><span>syncthing.service</span>${f(i.services.syncthing)}</div>
            <div class="hud-line"><span>antigravity-cli-daemon</span>${f(i.services.alieDaemon)}</div>`:'<div class="hud-line"><span>Linux systemd unit checks</span><span class="band-meta">Reported when running on Debian server host</span></div>'}
            ${t.matrixStatus?`<div class="hud-line"><span>Matrix Homeserver</span><span class="tag ${t.matrixStatus.online?"tag-ok":"tag-danger"}">${t.matrixStatus.online?a(t.matrixStatus.serverSoftware||"ONLINE"):"OFFLINE"}</span></div>`:""}
            <div class="hud-line"><span>Captured</span><span class="mono">${a(M(i.capturedAt))}</span></div>
          </div>
        </div>

        <div class="role-split">
          <div class="role-badge-card">
            <div class="band-kicker" style="font-size:10px;">ALIE // PERSONAL INTELLIGENCE</div>
            <div class="band-meta" style="font-family:var(--font-sans);">Windesheim HBO-ICT, Study Dojo, Python self-study, project decisions &amp; Knowledge Vault (read/write POLARIS SQLite).</div>
          </div>
          <div class="role-badge-card is-jaha">
            <div class="band-kicker is-crimson" style="font-size:10px;">JAHA // INFRASTRUCTURE OPS (ISOLATED)</div>
            <div class="band-meta" style="font-family:var(--font-sans);">Debian host, Tailscale, SSH, Syncthing &amp; systemd administration in <code>~/jaha/</code>. Telemetry here is read-only.</div>
          </div>
        </div>
      </section>`:""}

      ${t.syncthingInfo?`
      <section class="mono-band">
        <div class="band-header">
          <span class="band-kicker">${h("export",{size:14})} 04.D // SYNCTHING DROP (${(e?.files||[]).length} FILES)</span>
          <span class="band-meta mono">${a(e?.dropDir||"POLARIS-Drop")}</span>
        </div>
        ${n?.configured&&n?.reachable?`<div class="form-row">${(n.peers||[]).map($=>`<span class="tag ${$.connected?"tag-ok":"tag-warn"}">${a($.name)}: ${$.connected?"ONLINE":"OFFLINE"}</span>`).join("")||'<span class="band-meta">No peers paired yet.</span>'}</div>`:'<div class="band-meta" style="font-family:var(--font-sans);">Use <code>polaris_transfer_file</code> on your desktop to safely copy documents into <code>POLARIS-Drop</code> for Syncthing transfer.</div>'}
        <div class="stream-list">
          ${(e?.files||[]).length===0?'<div class="empty-hairline">No files staged in POLARIS-Drop right now.</div>':e.files.map($=>`
                <div class="stream-row">
                  <div class="stream-main">
                    <div class="stream-title mono" style="font-size:11.5px;">${a($.relPath)}</div>
                    <div class="stream-sub"><span>${($.sizeBytes/1024).toFixed(1)} KB</span><span class="mono">${a(M($.modifiedAt))}</span></div>
                  </div>
                  <span class="tag tag-info">Staged</span>
                </div>`).join("")}
        </div>
      </section>`:""}

      <section class="mono-band">
        <div class="band-header">
          <span class="band-kicker">${h("sync",{size:14})} 04.E // SYNCHRONIZATION AUDIT LEDGER</span>
          <span class="band-meta">${(l.recentRuns||[]).length} RECORDED RUNS</span>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Source</th><th>Status</th><th>Delta (+ / ~ / -)</th><th>Finished</th><th>Detail</th></tr></thead>
            <tbody>
              ${(l.recentRuns||[]).length===0?'<tr><td colspan="5"><div class="empty-hairline">No synchronization runs logged yet.</div></td></tr>':l.recentRuns.map($=>`
                  <tr>
                    <td class="mono"><strong>${a($.source)}</strong></td>
                    <td><span class="tag ${ne($.status)}">${a($.status)}</span></td>
                    <td class="mono">+${$.addedCount} / ~${$.updatedCount} / -${$.removedCount}</td>
                    <td class="mono">${a(M($.finishedAt))}</td>
                    <td style="color:var(--silver);">${a($.errorMessage||($.httpStatus?`HTTP ${$.httpStatus}`:"OK"))}</td>
                  </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  `}function Me({state:t,bridge:s}){let l=[{key:"In Repair",label:"IN REPAIR // PRIORITY FOCUS",cls:"tag-warn"},{key:"Blind Spots",label:"BLIND SPOTS // QUEUED",cls:"tag-danger"},{key:"Verified",label:"VERIFIED MASTERY",cls:"tag-ok"}],i=t.mastery.filter(r=>r.state==="Verified").length,n=t.mastery.filter(r=>r.state==="In Repair").length,e=t.editingNoteId&&t.notes.find(r=>r.id===t.editingNoteId)||null;return`
    <div class="monolith-page">
      <div class="workspace-summary-bar">
        <div class="summary-stats">
          <span class="summary-stat is-blue">VAULT NOTES: <strong>${t.notes.length}</strong></span>
          <span class="summary-stat is-ok">VERIFIED MASTERY: <strong>${i}/${t.mastery.length}</strong></span>
          <span class="summary-stat ${n>0?"is-crimson":""}">IN REPAIR: <strong>${n}</strong></span>
          ${t.noteTag?`<span class="summary-stat is-blue">TAG FILTER: <strong>#${a(t.noteTag)}</strong> <button class="hud-link" data-action="clear-note-tag">[CLEAR]</button></span>`:""}
        </div>
      </div>

      <div class="mono-split even">
        <section class="mono-col">
          <div class="band-header">
            <span class="band-kicker">${h("vault",{size:14})} 03.A // KNOWLEDGE VAULT (${t.notes.length})</span>
            <div class="stream-actions">
              <button class="btn btn-sm btn-blue" data-action="sync-tine" title="Index local Tine POLARIS-Notes (.md)">${h("sync",{size:12})} Sync Tine</button>
              <button class="btn btn-sm btn-primary" data-action="toggle-note-composer">${t.showNoteComposer?"Close":"+ New Entry"}</button>
            </div>
          </div>
          <div class="form-row">
            <input id="vault-search" class="grow" type="text" placeholder="FTS5 full-text search across notes..." value="${a(t.noteQuery)}" />
            <button class="btn btn-blue" data-action="search-notes">${h("search",{size:13})} Search</button>
          </div>
          ${t.showNoteComposer?`<div class="track-block" style="border-left:2px solid var(--blue);">
                  <div class="band-meta">${e?`EDITING NOTE #${e.id}`:"NEW KNOWLEDGE ENTRY"}</div>
                  <div class="form-row">
                    <input id="note-title" class="grow" type="text" placeholder="Note title..." value="${a(e?.title||"")}" />
                    <input id="note-tags" type="text" placeholder="tags (comma-separated)" value="${a((e?.tags||[]).join(", "))}" />
                  </div>
                  <textarea id="note-body" placeholder="Markdown notes, troubleshooting discoveries, architecture summaries...">${a(e?.bodyMd||"")}</textarea>
                  <div class="form-row">
                    <button class="btn btn-sm btn-primary" data-action="add-note">${e?"Update Entry":"Save Entry"}</button>
                    ${e?'<button class="btn btn-sm btn-ghost" data-action="cancel-note-edit">Cancel</button>':""}
                  </div>
                </div>`:""}
          <div class="stream-list">
            ${t.notes.length===0?'<div class="empty-hairline">No knowledge entries match this query.</div>':t.notes.map(r=>{let g=t.expandedNoteIds.has(r.id),f=(r.bodyMd||"").length>320,$=g||!f?r.bodyMd:`${r.bodyMd.slice(0,320)}\u2026`;return`
                <div class="stream-row" style="flex-direction:column;">
                  <div class="band-header" style="width:100%;">
                    <div class="stream-title">${a(r.title)}</div>
                    <div class="stream-actions">
                      ${f?`<button class="btn btn-sm btn-ghost" data-action="toggle-note-expand" data-id="${r.id}">${g?"Collapse":"Read Full"}</button>`:""}
                      <button class="btn btn-sm btn-ghost" data-action="edit-note" data-id="${r.id}" aria-label="Edit note">${h("edit",{size:12})}</button>
                      ${s.canAttachContext?`<button class="btn btn-sm" data-action="attach-note" data-id="${r.id}" title="Attach to ALIE">${h("attach",{size:12})}</button>`:""}
                      <button class="btn btn-sm btn-ghost" data-action="confirm-delete-note" data-id="${r.id}" data-title="${a(r.title)}" aria-label="Delete note">${h("trash",{size:13})}</button>
                    </div>
                  </div>
                  <div class="stream-sub">
                    ${String(r.sourceRef||"").startsWith("tine:")?'<span class="tag tag-info">TINE</span>':""}
                    ${(r.tags||[]).map(y=>`<button class="tag tag-btn" data-action="filter-note-tag" data-tag="${a(y)}">#${a(y)}</button>`).join("")}
                    <span class="mono">${a(M(r.updatedAt))}</span>
                  </div>
                  <div class="note-body alie-md">${X($)}</div>
                </div>`}).join("")}
          </div>
        </section>

        <section class="mono-col">
          <div class="band-header">
            <span class="band-kicker is-crimson">${h("spark",{size:14})} 03.B // STUDY DOJO MASTERY (${i}/${t.mastery.length})</span>
            <button class="btn btn-sm btn-blue" data-action="toggle-mastery-form">${t.showMasteryForm?"Close":"+ Track Topic"}</button>
          </div>
          ${q(i,t.mastery.length,Math.min(t.mastery.length||9,12),{tone:"ok"})}
          ${t.showMasteryForm?`<div class="track-block" style="border-left:2px solid var(--crimson);">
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
          ${l.map(r=>{let g=t.mastery.filter(f=>f.state===r.key);return g.length===0?"":`
                <div style="display:flex;flex-direction:column;gap:4px;">
                  <div class="band-meta" style="margin-bottom:4px;">${a(r.label)} (${g.length})</div>
                  <div class="stream-list">
                    ${g.map(f=>`
                      <div class="stream-row">
                        <div class="stream-main">
                          <div class="stream-title"><span class="tag ${r.cls}">${a(f.state)}</span> ${a(f.topic)}</div>
                          <div class="stream-sub">
                            ${f.course?`<span>${a(f.course)}</span>`:""}
                            ${f.evidenceNotes?`<span>${a(f.evidenceNotes)}</span>`:""}
                          </div>
                        </div>
                        ${s.canMessageAlie?`<button class="btn btn-sm btn-crimson" data-action="ask-dojo" data-topic="${a(f.topic)}">Practice</button>`:""}
                      </div>`).join("")}
                  </div>
                </div>`}).join("")||'<div class="empty-hairline">No Study Dojo topics tracked yet.</div>'}
        </section>
      </div>
    </div>
  `}function De({root:t,bridge:s}){let l=()=>{},i=0,n=null,e={requiresAuth:!!s.requiresAuth,authenticated:!s.requiresAuth,checkingAuth:!!s.requiresAuth,loginError:"",showToken:!1,tab:"home",schoolSubTab:"schedule",selectedKmCode:"KM5",loading:!1,syncing:!1,toast:null,confirmModal:null,cmdInput:"",cmdResults:null,dashboard:null,schedule:[],showHolidays:!1,showCompletedDeadlines:!1,schoolResults:[],resultsBlockFilter:"",schoolDocs:{totalCount:0,blocks:[],documents:[]},schoolFilter:{query:"",courseBlock:""},projects:[],tasks:[],taskFilter:{includeDone:!1,projectId:""},editingProjectId:null,decisionProjectId:null,editingEventUid:null,notes:[],noteQuery:"",noteTag:"",editingNoteId:null,expandedNoteIds:new Set,showNoteComposer:!1,showMasteryForm:!1,mastery:[],syncStatus:null,serverVitals:null,syncthingInfo:null,alieSessions:[],alieActiveSession:null,alieMode:"general",alieStreaming:!1,alieStreamText:"",alieStreamTools:[],alieDraft:"",drivingSubTab:"overzicht",drivingDashboard:null,drivingLesson:null,drivingSearchQuery:"",drivingSearchResults:null,drivingPracticeTopic:"",drivingPracticeDiff:"",drivingPracticeMode:"practice",drivingPracticeQuestions:[],drivingPracticeIndex:0,drivingLastFeedback:null,drivingMistakes:[],drivingMistakeTopic:"",drivingMistakeOpenOnly:!1,drivingActiveExam:null,drivingExamIndex:0,drivingExamAnswers:{},drivingExamElapsedSec:0,drivingExamReview:null,messagesSubTab:"client",messagesExpanded:!1,messagesRoomId:"",matrixStatus:null,matrixUnreadCount:0,matrixBackingUp:!1};function r(){n&&(clearInterval(n),n=null)}function g(p){let d=Math.max(0,Math.floor(p||0));return`${String(Math.floor(d/60)).padStart(2,"0")}:${String(d%60).padStart(2,"0")}`}async function f(){if(!e.drivingActiveExam)return;r();let p=e.drivingActiveExam.id,d={...e.drivingExamAnswers},c=e.drivingExamElapsedSec||0;try{let o=await s.submitDrivingExam(p,{answers:d,elapsedSeconds:c});e.drivingActiveExam=null,e.drivingExamAnswers={},e.drivingExamIndex=0,e.drivingExamElapsedSec=0,e.drivingExamReview=o.exam,m(o.exam.passedStrict?`Foutloos! ${o.exam.score}/${o.exam.questionCount} (Strenge norm)`:o.exam.passedCbr?`CBR-norm gehaald: ${o.exam.score}/${o.exam.questionCount}`:`Uitslag: ${o.exam.score}/${o.exam.questionCount} \u2014 extra training nodig`,o.exam.passedStrict?"ok":o.exam.passedCbr?"info":"error"),await y()}catch(o){m(o.message,"error")}}function $(){r(),n=setInterval(()=>{let p=e.drivingActiveExam;if(!p||p.status!=="in_progress"){r();return}e.drivingExamElapsedSec=(e.drivingExamElapsedSec||0)+1;let d=Math.max(0,p.durationSeconds-e.drivingExamElapsedSec),c=document.getElementById("driving-exam-timer");c&&(c.textContent=g(d),c.classList.toggle("is-low",d<=300)),d<=0&&(m("Tijd is om \u2014 oefenexamen wordt automatisch nagekeken.","info"),f())},1e3)}async function y(){if(!s.getDrivingDashboard)return;let[p,d]=await Promise.all([s.getDrivingDashboard(),s.listDrivingMistakes({topicId:e.drivingMistakeTopic||"",unresolvedOnly:e.drivingMistakeOpenOnly?"true":"false",limit:80})]);e.drivingDashboard=p,e.drivingMistakes=d.mistakes||[],k()}async function b({topicId:p="",lessonId:d="",difficulty:c="",mode:o="practice",limit:v=10}={}){let E=await s.getDrivingPractice({topicId:p,lessonId:d,difficulty:c,mode:o,limit:v});e.drivingPracticeMode=o,e.drivingPracticeQuestions=E.questions||[],e.drivingPracticeIndex=0,e.drivingLastFeedback=null,e.drivingPracticeQuestions.length===0&&m("Geen oefenvragen gevonden voor dit filter.","info"),k()}function u(){let p=t.querySelector("#polaris-toast-slot");p&&(p.innerHTML=e.toast?`<div class="toast is-${e.toast.kind}" role="status">
          ${h(e.toast.kind==="error"?"alert":e.toast.kind==="ok"?"check":"spark",{size:14})}
          <span>${a(e.toast.message)}</span>
        </div>`:"")}function m(p,d="info"){e.toast={message:p,kind:d},u(),clearTimeout(m._t),m._t=setTimeout(()=>{e.toast=null,u()},3500)}function T({title:p,desc:d,confirmLabel:c="Confirm",danger:o=!0,onConfirm:v}){e.confirmModal={title:p,desc:d,confirmLabel:c,danger:o,onConfirm:v},k()}function C(){if(e.alieStreaming)return"thinking";if(e.syncing||e.loading)return"syncing";let p=e.dashboard?.syncHealth;return p?p.timetableLatest?.status==="error"?"error":!p.timetableConfigured||p.timetableStale?"attention":"nominal":"nominal"}async function j(){if(e.dashboard&&"latestKennismeting"in e.dashboard&&"inRepairMastery"in e.dashboard){e.dashboard.latestKennismeting?.code&&(e.selectedKmCode=e.dashboard.latestKennismeting.code);return}let[p,d]=await Promise.all([s.listMastery({}).catch(()=>({items:[]})),s.listResults({category:"kennismeting"}).catch(()=>({results:[]}))]);if(e.mastery=p.items||[],d.results?.length){e.schoolResults=d.results;let c=d.results[d.results.length-1];c&&(e.selectedKmCode=c.code)}k()}async function F(){let p=++i;try{let d=await s.getSchedule({days:60,includeAllDay:e.showHolidays,includeHolidays:e.showHolidays});if(p!==i)return;e.schedule=d.events||[],k()}catch(d){m(d.message,"error")}}async function P(){let p=++i;try{let d=await s.searchSchoolDocs({...e.schoolFilter,limit:60});if(p!==i)return;e.schoolDocs=d,k()}catch(d){m(d.message,"error")}}async function D(){let p=++i;try{let d=await s.listTasks({includeDone:e.taskFilter.includeDone,projectId:e.taskFilter.projectId||void 0,limit:150});if(p!==i)return;e.tasks=d.tasks||[],k()}catch(d){m(d.message,"error")}}async function N(){let p=++i;try{let d=await s.searchNotes({query:e.noteQuery||void 0,tag:e.noteTag||void 0,limit:60});if(p!==i)return;e.notes=d.notes||[],k()}catch(d){m(d.message,"error")}}async function S(p=e.tab){if(!e.authenticated)return;let d=++i;e.loading=!0,k();try{if(p==="home"){let c=await s.getDashboard("home");if(d!==i)return;e.dashboard=c.dashboard,e.dashboard?.latestKennismeting?.code?e.selectedKmCode=e.dashboard.latestKennismeting.code:e.dashboard&&!("latestKennismeting"in e.dashboard)&&await j()}else if(p==="school"){let[c,o,v,E]=await Promise.all([s.getSchedule({days:60,includeAllDay:e.showHolidays,includeHolidays:e.showHolidays}),s.searchSchoolDocs({...e.schoolFilter,limit:60}),s.listTasks({includeDone:!0,limit:150}),s.listResults({})]);if(d!==i)return;e.schedule=c.events||[],e.schoolDocs=o,e.tasks=v.tasks||[],e.schoolResults=E.results||[];let I=e.schoolResults.filter(B=>B.category==="kennismeting");I.length>0&&!I.some(B=>B.code===e.selectedKmCode)&&(e.selectedKmCode=I[I.length-1].code)}else if(p==="projects"){let[c,o]=await Promise.all([s.listProjects({}),s.listTasks({includeDone:e.taskFilter.includeDone,projectId:e.taskFilter.projectId||void 0,limit:150})]);if(d!==i)return;e.projects=c.projects||[],e.tasks=o.tasks||[]}else if(p==="vault"){let[c,o]=await Promise.all([s.searchNotes({query:e.noteQuery||void 0,tag:e.noteTag||void 0,limit:60}),s.listMastery({})]);if(d!==i)return;e.notes=c.notes||[],e.mastery=o.items||[]}else if(p==="sync"){let[c,o,v,E]=await Promise.all([s.getSyncStatus({historyLimit:20}),s.getServerVitals?s.getServerVitals().catch(()=>null):Promise.resolve(null),s.getSyncthingInfo?s.getSyncthingInfo().catch(()=>null):Promise.resolve(null),s.getMatrixStatus?s.getMatrixStatus().catch(()=>null):Promise.resolve(null)]);if(d!==i)return;e.syncStatus=c,e.serverVitals=o?.vitals||null,e.syncthingInfo=v||null,E?.matrix&&(e.matrixStatus=E.matrix)}else if(p==="messages"&&s.getMatrixStatus){let c=await s.getMatrixStatus().catch(()=>null);if(d!==i)return;e.matrixStatus=c?.matrix||null}else if(p==="driving"&&s.getDrivingDashboard){let[c,o]=await Promise.all([s.getDrivingDashboard(),s.listDrivingMistakes({topicId:e.drivingMistakeTopic||"",unresolvedOnly:e.drivingMistakeOpenOnly?"true":"false",limit:80})]);if(d!==i)return;if(e.drivingDashboard=c,e.drivingMistakes=o.mistakes||[],e.drivingSubTab==="cursus"&&!e.drivingLesson&&c?.currentLesson?.id){let v=await s.getDrivingLesson(c.currentLesson.id).catch(()=>null);d===i&&v?.lesson&&(e.drivingLesson=v.lesson)}}else if(p==="alie"&&s.hasEmbeddedAlie){let c=await s.listAlieSessions();if(d!==i)return;e.alieSessions=c.sessions||[];let o=e.alieActiveSession?.id||e.alieSessions[0]?.id||null;if(o){let v=await s.getAlieSession(o).catch(()=>null);if(d!==i)return;e.alieActiveSession=v?.session||null}}}catch(c){d===i&&m(c.message,"error")}finally{d===i&&(e.loading=!1,k(),p==="alie"&&L())}}function L(){let p=document.getElementById("alie-msg-scroll");p&&(p.scrollTop=p.scrollHeight)}function z(){let p=document.getElementById("alie-stream-body");p&&(p.innerHTML=e.alieStreamText?`${X(e.alieStreamText)}<span class="alie-cursor"></span>`:'<span class="band-meta">CHECKING POLARIS CONTEXT...</span><span class="alie-cursor"></span>');let d=document.getElementById("alie-stream-tools");d&&e.alieStreamTools.length>0&&(d.innerHTML=e.alieStreamTools.map(c=>`<span class="tag tag-info">${a(c)}</span>`).join("")),L()}async function A(p,{newSession:d=!1,mode:c=null}={}){let o=String(p||"").trim();if(!o||!s.hasEmbeddedAlie)return;if(e.alieStreaming){m("ALIE is already responding. Wait a moment or tap Stop.","info");return}let v=c||e.alieMode||"general";e.tab="alie",e.alieDraft="",d&&(e.alieActiveSession=null);let E=e.alieActiveSession?.id||null;e.alieActiveSession||(e.alieActiveSession={id:null,title:o.slice(0,72),mode:v,agyConversationId:"",messages:[]}),e.alieActiveSession.messages.push({id:Date.now(),role:"user",content:o,tools:[],createdAt:new Date().toISOString()}),e.alieStreaming=!0,e.alieStreamText="",e.alieStreamTools=[],k(),L();try{let I=await s.streamAlieChat({sessionId:E,prompt:o,mode:v,onEvent:(U,O)=>{U==="session"&&O?.sessionId?(E=O.sessionId,e.alieActiveSession&&(e.alieActiveSession.id=O.sessionId,e.alieActiveSession.title=O.title||e.alieActiveSession.title)):U==="tool"&&O?.toolName?e.alieStreamTools.includes(O.toolName)||(e.alieStreamTools.push(O.toolName),z()):U==="delta"&&O?.text&&(e.alieStreamText+=O.text,z())}});if(I?.message&&e.alieActiveSession)e.alieActiveSession.messages.push(I.message),I.conversationId&&(e.alieActiveSession.agyConversationId=I.conversationId);else if(E){let U=await s.getAlieSession(E).catch(()=>null);U?.session&&(e.alieActiveSession=U.session)}let B=await s.listAlieSessions().catch(()=>null);B?.sessions&&(e.alieSessions=B.sessions)}catch(I){let B=!1;if(E){let O=await s.getAlieSession(E).catch(()=>null);O?.session&&O.session.messages.length>e.alieActiveSession.messages.length&&(e.alieActiveSession=O.session,B=!0)}B||(m(I.message,"error"),e.alieActiveSession&&e.alieActiveSession.messages.push({id:Date.now()+2,role:"error",content:I.message,tools:[],createdAt:new Date().toISOString()}));let U=await s.listAlieSessions().catch(()=>null);U?.sessions&&(e.alieSessions=U.sessions)}finally{e.alieStreaming=!1,e.alieStreamText="",e.alieStreamTools=[],k(),L()}}async function w(p,{mode:d="general",newSession:c=!1,label:o=""}={}){if(s.hasMatrixBots&&s.dispatchMatrixAgent){let v=await s.dispatchMatrixAgent({agent:"alie",prompt:p,mode:d,label:o,newSession:c});if(v?.ok&&v.roomId)return e.messagesRoomId=v.roomId,e.tab="messages",e.messagesSubTab="client",m("Verstuurd naar \u2726 ALIE in Element!","ok"),await S("messages"),v}if(s.hasEmbeddedAlie)return A(p,{newSession:c,mode:d});if(s.askAlie)return s.askAlie(p,m);m("ALIE chat is not available on this surface.","info")}async function G(p){let d=String(p||"").trim();if(!d)return;e.cmdInput="";let c=d.toLowerCase();if(c==="/school"||c==="/schedule")return e.tab="school",e.schoolSubTab="schedule",e.cmdResults=null,S("school");if(c==="/results"||c==="/scores"||c==="/km")return e.tab="school",e.schoolSubTab="results",e.cmdResults=null,S("school");if(c==="/python")return e.tab="projects",e.taskFilter.projectId="python",e.cmdResults=null,S("projects");if(c==="/projects"||c==="/tasks")return e.tab="projects",e.cmdResults=null,S("projects");if(c==="/vault"||c==="/dojo")return e.tab="vault",e.cmdResults=null,S("vault");if(c==="/rijbewijs"||c==="/auto"||c==="/theorie"||c==="/driving")return e.tab="driving",e.cmdResults=null,S("driving");if(c==="/messages"||c==="/chat"||c==="/element"||c==="/matrix")return e.tab="messages",e.cmdResults=null,S("messages");if(c==="/sync"||c==="/telemetry"){e.syncing=!0,k();try{let o=await s.syncTimetable();m(o.ok?`Synced ${o.totalParsed} events.`:o.error||"Sync failed.",o.ok?"ok":"error")}finally{e.syncing=!1}return S(e.tab)}if(c.startsWith("/task ")){let o=d.slice(6).trim();if(o)return await s.upsertTask({title:o,priority:"P2"}),m(`Queued task: ${o}`,"ok"),S("home")}if(c==="/alie"&&s.hasEmbeddedAlie)return e.tab="alie",e.cmdResults=null,S("alie");if(c.startsWith("/search ")||!s.canMessageAlie){let o=c.startsWith("/search ")?d.slice(8).trim():d;if(!o)return;let[v,E]=await Promise.all([s.searchSchoolDocs({query:o,limit:6,includeBlocks:!1}).catch(()=>({documents:[]})),s.searchNotes({query:o,limit:4}).catch(()=>({notes:[]}))]);e.cmdResults={query:o,docs:v.documents||[],notes:E.notes||[]},k();return}await w(d,{newSession:!0,mode:"general"})}function J(){return`
      <div class="login-gate">
        <div class="login-panel">
          <canvas id="loginCoreCanvas" style="width:176px;height:176px;display:block;"></canvas>
          <h1>POLARIS</h1>
          <div class="band-meta">PERSONAL AI OPERATING SYSTEM // PRIVATE LINK</div>
          ${e.loginError?`<div class="alert-strip danger" style="width:100%;padding:8px 10px;border:1px solid var(--crimson-line);"><span>${a(e.loginError)}</span></div>`:""}
          <div style="width:100%;display:flex;flex-direction:column;gap:8px;margin-top:6px;text-align:left;">
            <label for="login-token" class="band-meta">SERVER ACCESS TOKEN</label>
            <div class="form-row">
              <input id="login-token" class="grow" type="${e.showToken?"text":"password"}" placeholder="Paste access token..." autocomplete="current-password" />
              <button class="btn" type="button" data-action="toggle-show-token" aria-label="Toggle visibility">${h("eye",{size:14})}</button>
            </div>
            <button class="btn btn-primary" style="width:100%;min-height:40px;" data-action="login">${h("shield",{size:14})} Authenticate Device</button>
            <div class="band-meta" style="text-align:center;font-family:var(--font-sans);">Paired once via 30-day HttpOnly session cookie.</div>
          </div>
        </div>
      </div>
    `}function Z(){if(!e.confirmModal)return"";let p=e.confirmModal;return`
      <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-heading">
        <div class="modal-box">
          <h3 id="modal-heading" class="modal-title">${h("alert",{size:16})} ${a(p.title)}</h3>
          <p class="modal-desc">${a(p.desc)}</p>
          <div class="modal-actions">
            <button class="btn btn-ghost" data-action="modal-cancel">Cancel</button>
            <button class="btn ${p.danger?"btn-danger":"btn-primary"}" data-action="modal-confirm">${a(p.confirmLabel)}</button>
          </div>
        </div>
      </div>
    `}function _(){l(),l=()=>{};let p=C(),d=document.getElementById("orbitCoreCanvas");if(d){l=pe(d,{status:p,interactive:!0,onPulse:()=>{let v=document.getElementById("home-cmd-input");v&&v.focus()}});return}let c=document.getElementById("loginCoreCanvas");if(c){l=pe(c,{status:"nominal",interactive:!1});return}let o=document.getElementById("telemetryWaveform");o&&(l=ye(o,{status:p}))}function k(){if(l(),l=()=>{},e.checkingAuth){t.innerHTML='<div class="login-gate"><div style="display:flex;flex-direction:column;align-items:center;gap:12px;"><canvas id="loginCoreCanvas" style="width:156px;height:156px;"></canvas><div class="band-meta">ESTABLISHING LINK TO POLARIS...</div></div></div>',_();return}if(e.requiresAuth&&!e.authenticated){t.innerHTML=J(),_();return}let p=[{id:"home",idx:"00",label:"Core",short:"Core",ico:"spark",badge:null},{id:"school",idx:"01",label:"School",short:"School",ico:"school",badge:null},{id:"projects",idx:"02",label:"Execution",short:"Exec",ico:"projects",badge:e.dashboard?.counts?.openTasks??null},{id:"vault",idx:"03",label:"Vault",short:"Vault",ico:"vault",badge:e.dashboard?.counts?.notes??null},{id:"sync",idx:"04",label:"Telemetry",short:"Sync",ico:"sync",badge:null},{id:"driving",idx:"05",label:"Rijbewijs",short:"Auto B",ico:"car",badge:null},{id:"messages",idx:"06",label:"Messages",short:"Msgs",ico:"message",badge:e.matrixUnreadCount>0?e.matrixUnreadCount:null}],d=C(),c=d==="error"?"":d==="thinking"?"thinking":d==="attention"?"warn":"ok",o=d==="error"?"is-error":d==="attention"?"is-warn":"is-active",v=d==="thinking"?"ALIE ACTIVE":d==="syncing"?"SYNCING":d==="error"?"ERROR":d==="attention"?"STALE":"NOMINAL",E="";e.tab==="home"?E=Te({state:e,bridge:s,coreStatus:d}):e.tab==="school"?E=Ne({state:e,bridge:s}):e.tab==="projects"?E=Re({state:e,bridge:s}):e.tab==="vault"?E=Me({state:e,bridge:s}):e.tab==="sync"?E=Le({state:e,bridge:s}):e.tab==="driving"?E=Ae({state:e}):e.tab==="messages"?E=Ce({state:e,bridge:s}):e.tab==="alie"&&(E=we({state:e})),t.innerHTML=`
      <div class="os-frame">
        <header class="top-strip">
          <button class="strip-brand" data-action="go-tab" data-tab="home" title="Return to 00 Core">
            <span class="pulse-dot ${c}"></span>
            <span>POLARIS</span>
            <span class="sep">// OS</span>
          </button>

          <nav class="top-nav" aria-label="Primary workspaces">
            ${p.map(I=>`
              <button class="top-nav-btn ${e.tab===I.id?"active":""}" data-action="go-tab" data-tab="${I.id}">
                <span class="idx">${I.idx}</span>
                <span>${I.label}</span>
                ${I.badge!==null&&I.badge!==void 0?`<span class="cnt">${I.badge}</span>`:""}
              </button>`).join("")}
          </nav>

          <div class="strip-right">
            <span class="live-clock-text" id="liveAmsterdamClock">${a(ue())}</span>
            <span class="live-status-pill ${o}"><span class="pulse-dot ${c}"></span>${v}</span>
            ${s.hasEmbeddedAlie?`<button class="alie-launch-btn ${e.tab==="alie"?"active":""}" data-action="go-tab" data-tab="alie" title="Open ALIE Neural Console">${h("spark",{size:12})} ALIE</button>`:""}
            <button class="btn btn-sm btn-ghost" data-action="refresh" ${e.loading?"disabled":""} title="Refresh workspace" aria-label="Refresh">${h("sync",{size:13})}</button>
          </div>
        </header>

        <main class="os-stage">${E}</main>
      </div>

      <nav class="mobile-dock" aria-label="Mobile navigation">
        ${p.map(I=>`
          <button class="dock-btn ${e.tab===I.id?"active":""}" data-action="go-tab" data-tab="${I.id}">
            ${h(I.ico,{size:17})}
            <span>${I.short}</span>
            ${I.id==="messages"&&I.badge?`<span class="dock-badge" id="mobile-msg-badge">${I.badge}</span>`:""}
          </button>`).join("")}
      </nav>

      ${Z()}
      <div id="polaris-toast-slot">${e.toast?`<div class="toast is-${e.toast.kind}" role="status">
              ${h(e.toast.kind==="error"?"alert":e.toast.kind==="ok"?"check":"spark",{size:14})}
              <span>${a(e.toast.message)}</span>
            </div>`:""}</div>
    `,_()}let de=setInterval(()=>{let p=document.getElementById("liveAmsterdamClock");p&&(p.textContent=ue())},3e4),ee=setInterval(()=>{if(e.tab!=="messages"||e.messagesSubTab!=="client")return;let p=document.getElementById("polaris-element-frame");if(p)try{let c=(p.contentDocument?.title||"").match(/[\[(](\d+)[\])]/),o=c?Number(c[1]):0;if(Number.isFinite(o)&&o!==e.matrixUnreadCount){e.matrixUnreadCount=o;let v=t.querySelector('.top-nav-btn[data-tab="messages"]');if(v){let E=v.querySelector(".cnt");o>0?(E||(E=document.createElement("span"),E.className="cnt",v.appendChild(E)),E.textContent=String(o)):E&&E.remove()}}}catch{}},3e3);async function H(){let p=document.getElementById("login-token")?.value?.trim();if(!p){e.loginError="Enter your server access token.",k();return}e.loginError="";try{await s.login(p),e.authenticated=!0,await S("home")}catch(d){e.loginError=d.message,k()}}t.addEventListener("click",async p=>{let d=p.target.closest("[data-action]");if(!d)return;let c=d.dataset.action;try{if(c==="toggle-show-token"){e.showToken=!e.showToken;let o=document.getElementById("login-token")?.value||"";k();let v=document.getElementById("login-token");v&&(v.value=o)}else if(c==="login")await H();else if(c==="logout")await s.logout(),e.authenticated=!1,k();else if(c==="modal-cancel")e.confirmModal=null,k();else if(c==="modal-confirm"){let o=e.confirmModal?.onConfirm;e.confirmModal=null,k(),o&&await o()}else if(c==="close-cmd-results")e.cmdResults=null,k();else if(c==="run-cmd"){let o=document.getElementById("home-cmd-input")?.value||"";await G(o)}else if(c==="go-tab")e.tab=d.dataset.tab,e.cmdResults=null,await S(e.tab);else if(c==="school-subtab")e.schoolSubTab=d.dataset.sub,k();else if(c==="select-km")e.selectedKmCode=d.dataset.code,k();else if(c==="go-school-results")e.tab="school",e.schoolSubTab="results",await S("school");else if(c==="open-python-course")e.tab="projects",e.taskFilter.projectId="python",await S("projects");else if(c==="refresh")await S(e.tab);else if(c==="sync-timetable"){e.syncing=!0,k();try{let o=await s.syncTimetable();m(o.ok?`Synced ${o.totalParsed} timetable events.`:o.error||"Timetable sync failed.",o.ok?"ok":"error")}finally{e.syncing=!1}await S(e.tab)}else if(c==="scan-school"){e.syncing=!0,k();try{let o=await s.scanSchoolDocs();m(`Indexed ${o.totalIndexed} school docs (${o.deadlinesImported} deadlines).`,"ok")}finally{e.syncing=!1}await S(e.tab)}else if(c==="filter-school")e.schoolFilter.query=document.getElementById("school-search-input")?.value||"",e.schoolFilter.courseBlock=document.getElementById("school-block-select")?.value||"",await P();else if(c==="pick-school-block")e.schoolFilter.courseBlock=d.dataset.block||"",await P();else if(c==="open-file")s.openFile&&await s.openFile(d.dataset.path,m,d.dataset.docId);else if(c==="edit-prep")e.editingEventUid=e.editingEventUid===d.dataset.uid?null:d.dataset.uid,k();else if(c==="save-prep"){let o=d.dataset.uid,v=document.getElementById("prep-note-input")?.value??"";await s.updateEventNotes(o,v),e.editingEventUid=null,m("Saved class prep note.","ok"),await F()}else if(c==="discover-projects"){let o=await s.discoverProjects();m(`Workspace scan complete (${o.discovered} checked, +${o.added} new).`,"ok"),await S("projects")}else if(c==="toggle-edit-project")e.editingProjectId=e.editingProjectId===d.dataset.id?null:d.dataset.id,e.decisionProjectId=null,k();else if(c==="toggle-decision-form")e.decisionProjectId=e.decisionProjectId===d.dataset.id?null:d.dataset.id,e.editingProjectId=null,k();else if(c==="save-decision"){let o=d.dataset.id,v=document.getElementById(`dec-title-${o}`)?.value?.trim(),E=document.getElementById(`dec-why-${o}`)?.value?.trim()||"";if(!v)return m("Enter a decision summary first.","error");await s.logDecision({projectId:o,decision:v,rationale:E}),e.decisionProjectId=null,m("Decision logged.","ok"),await S("projects")}else if(c==="save-project"){let o=d.dataset.id;await s.upsertProject({id:o,status:document.getElementById(`ep-status-${o}`)?.value,priority:document.getElementById(`ep-priority-${o}`)?.value,currentPhase:document.getElementById(`ep-phase-${o}`)?.value,nextStep:document.getElementById(`ep-next-${o}`)?.value,blocker:document.getElementById(`ep-blocker-${o}`)?.value}),e.editingProjectId=null,m("Project updated.","ok"),await S("projects")}else if(c==="confirm-delete-project"){let o=d.dataset.id,v=d.dataset.name;T({title:`Remove "${v}" from POLARIS`,desc:"Removes this project from POLARIS tracking and ignores it on future workspace discovery. Files on disk are untouched.",confirmLabel:"Remove",danger:!0,onConfirm:async()=>{await s.deleteProject(o),e.editingProjectId=null,m(`Removed "${v}".`,"ok"),await S("projects")}})}else if(c==="add-task"){let o=document.getElementById("new-task-title")?.value?.trim();if(!o)return m("Enter a task title first.","error");let v=document.getElementById("new-task-due")?.value||"";await s.upsertTask({title:o,priority:document.getElementById("new-task-priority")?.value||"P2",projectId:document.getElementById("new-task-project")?.value||null,dueIso:Ee(v,17,0),recurrenceRule:document.getElementById("new-task-recur")?.value||""}),m("Task queued.","ok"),await S("projects")}else if(c==="toggle-task-focus"){let o=Number(d.dataset.id),v=d.dataset.status==="in_progress"?"todo":"in_progress";await s.upsertTask({id:o,status:v}),m(v==="in_progress"?"Marked as Working On.":"Returned to queue.","ok"),await S(e.tab)}else if(c==="complete-task"){let o=await s.completeTask(Number(d.dataset.id));m(o.nextRecurringTask?"Done \u2014 next recurring task scheduled.":"Marked done.","ok"),await S(e.tab)}else if(c==="confirm-delete-task"){let o=Number(d.dataset.id),v=d.dataset.title;T({title:"Delete Task",desc:`Permanently delete "${v}"?`,confirmLabel:"Delete",danger:!0,onConfirm:async()=>{await s.deleteTask(o),m("Task deleted.","ok"),await S("projects")}})}else if(c==="toggle-note-composer")e.showNoteComposer=!e.showNoteComposer,e.showNoteComposer||(e.editingNoteId=null),k();else if(c==="edit-note")e.editingNoteId=Number(d.dataset.id),e.showNoteComposer=!0,k(),document.getElementById("note-title")?.focus();else if(c==="cancel-note-edit")e.editingNoteId=null,e.showNoteComposer=!1,k();else if(c==="filter-note-tag")e.noteTag=d.dataset.tag||"",await N();else if(c==="clear-note-tag")e.noteTag="",await N();else if(c==="toggle-mastery-form")e.showMasteryForm=!e.showMasteryForm,k();else if(c==="toggle-note-expand"){let o=Number(d.dataset.id);e.expandedNoteIds.has(o)?e.expandedNoteIds.delete(o):e.expandedNoteIds.add(o),k()}else if(c==="search-notes")e.noteQuery=document.getElementById("vault-search")?.value||"",await N();else if(c==="sync-tine"){let o=await s.syncTineNotes({});o.available?m(`Synced Tine: ${o.scannedCount} notes (+${o.addedCount} new, ${o.updatedCount} updated).`,"ok"):m("Tine folder not found on this host (cached notes preserved).","info"),await N()}else if(c==="add-note"){let o=document.getElementById("note-title")?.value?.trim(),v=document.getElementById("note-body")?.value||"",E=document.getElementById("note-tags")?.value||"";if(!o)return m("Enter a note title first.","error");let I=E.split(",").map(O=>O.trim()).filter(Boolean),B=e.editingNoteId?{id:e.editingNoteId,title:o,bodyMd:v,tags:I}:{title:o,bodyMd:v,tags:I};await s.upsertNote(B);let U=!!e.editingNoteId;e.editingNoteId=null,e.showNoteComposer=!1,m(U?"Knowledge note updated.":"Saved to Knowledge Vault.","ok"),await N()}else if(c==="confirm-delete-note"){let o=Number(d.dataset.id),v=d.dataset.title;T({title:"Delete Knowledge Note",desc:`Permanently delete "${v}"?`,confirmLabel:"Delete",danger:!0,onConfirm:async()=>{await s.deleteNote(o),e.editingNoteId===o&&(e.editingNoteId=null,e.showNoteComposer=!1),m("Note deleted.","ok"),await N()}})}else if(c==="save-mastery"){let o=document.getElementById("m-topic")?.value?.trim(),v=document.getElementById("m-course")?.value?.trim()||"",E=document.getElementById("m-state")?.value||"Blind Spots",I=document.getElementById("m-evidence")?.value?.trim()||"";if(!o)return m("Enter a topic first.","error");await s.upsertMastery({topic:o,course:v,state:E,evidenceNotes:I}),e.showMasteryForm=!1,m(`Saved mastery: ${o} (${E}).`,"ok"),await S("vault")}else if(c==="save-ical-url"){let o=document.getElementById("secret-ical-url")?.value?.trim();if(!o)return m("Paste your HTTPS Windesheim iCal URL first.","error");await s.setTimetableUrl(o),m("Saved timetable secret.","ok"),await S("sync")}else if(c==="create-backup"){let o=await s.createBackup();m(`Verified backup: ${o.filename}`,"ok"),await S("sync")}else if(c==="export-snapshot"){let o=await s.exportSnapshot();m(`Exported snapshot (${o.counts.tasks} tasks, ${o.counts.notes} notes).`,"ok"),await S("sync")}else if(c==="ask-briefing")await w("ALIE, geef me een korte POLARIS-briefing in het Nederlands: actieve Datapunt-focus, eerstvolgende lessen, Python-voortgang en de belangrijkste volgende stap.",{newSession:!0,mode:"briefing"});else if(c==="ask-next-prep"){let o=[...e.dashboard?.todayClasses||[],...e.dashboard?.upcomingClasses||[]][0],v=o?`les "${o.summary}" (${M(o.startIso)}${o.location?`, lokaal ${o.location}`:""})`:"mijn eerstvolgende Windesheim-les";await w(`ALIE, gebruik Voorbereidingsmodus voor ${v}. Check mijn Brightspace-documenten, resultaten en Study Dojo mastery in POLARIS en geef een korte sneak peek: waar gaat de les over, wat kan ik verwachten, welke documenten zijn handig en 1 snelle warm-up vraag.`,{newSession:!0,mode:"prep"})}else if(c==="ask-prep"){let o=d.dataset.topic||"deze les",v=d.dataset.when||"",E=d.dataset.loc||"",I=d.dataset.notes||"";await w(`ALIE, gebruik Voorbereidingsmodus voor les "${o}"${v?` (${v}${E?`, lokaal ${E}`:""})`:""}${I?`. Mijn eigen notities: ${I}`:""}. Check mijn Brightspace-documenten en Study Dojo mastery in POLARIS en geef een korte sneak peek: waar gaat de les over, wat kan ik verwachten, welke documenten zijn relevant en 1 snelle warm-up vraag.`,{newSession:!0,mode:"prep"})}else if(c==="ask-dojo")await w(`ALIE, start een AI Study Dojo sessie over "${d.dataset.topic}". Check eerst mijn POLARIS mastery status en relevante schooldocumenten.`,{newSession:!0,mode:"dojo"});else if(c==="alie-set-mode")e.alieMode=d.dataset.mode||"general",k();else if(c==="alie-new-session")e.alieActiveSession=null,e.alieDraft="",k(),document.getElementById("alie-chat-input")?.focus();else if(c==="alie-pick-session"){let o=await s.getAlieSession(d.dataset.id);e.alieActiveSession=o.session||null,k(),L()}else if(c==="alie-delete-session"){let o=d.dataset.id,v=d.dataset.title||"this thread";T({title:"Delete ALIE Thread",desc:`Remove "${v}" from POLARIS history?`,confirmLabel:"Delete",danger:!0,onConfirm:async()=>{await s.deleteAlieSession(o),e.alieActiveSession?.id===o&&(e.alieActiveSession=null),m("Deleted thread.","ok"),await S("alie")}})}else if(c==="alie-send"){let o=document.getElementById("alie-chat-input")?.value||e.alieDraft;await A(o,{newSession:!e.alieActiveSession?.id})}else if(c==="alie-stop")await s.cancelAlieTurn(),m("Stopping ALIE...","info");else if(c==="alie-quick-prompt")await A(d.dataset.prompt,{newSession:!0,mode:d.dataset.mode||"general"});else if(c==="driving-subtab"){if(e.drivingSubTab=d.dataset.sub||"overzicht",e.drivingSubTab==="cursus"&&!e.drivingLesson&&e.drivingDashboard?.currentLesson?.id){let o=await s.getDrivingLesson(e.drivingDashboard.currentLesson.id);e.drivingLesson=o.lesson||null}else if(e.drivingSubTab==="fouten"){let o=await s.listDrivingMistakes({topicId:e.drivingMistakeTopic||"",unresolvedOnly:e.drivingMistakeOpenOnly?"true":"false",limit:80});e.drivingMistakes=o.mistakes||[]}k()}else if(c==="driving-rec-go"){let o=d.dataset.recAction;if(o==="open_lesson"&&d.dataset.lessonId){e.drivingSubTab="cursus";let v=await s.getDrivingLesson(d.dataset.lessonId);e.drivingLesson=v.lesson||null,k()}else o==="practice_topic"||o==="review_topic"?(e.drivingSubTab="oefenen",e.drivingPracticeTopic=d.dataset.topicId||"",e.drivingPracticeDiff="",await b({topicId:e.drivingPracticeTopic,mode:o==="review_topic"?"review":"practice",limit:10})):o==="start_exam"&&(e.drivingSubTab="eind",k())}else if(c==="driving-search"){let o=document.getElementById("driving-search-input")?.value?.trim()||"";e.drivingSearchQuery=o,o?(e.drivingSearchResults=await s.searchDriving(o),k()):(e.drivingSearchResults=null,k())}else if(c==="driving-clear-search")e.drivingSearchQuery="",e.drivingSearchResults=null,k();else if(c==="driving-open-lesson"){let o=d.dataset.id;if(!o)return;e.drivingSubTab="cursus";let v=await s.getDrivingLesson(o);e.drivingLesson=v.lesson||null,k()}else if(c==="driving-save-lesson-notes"){let o=d.dataset.id,v=document.getElementById("driving-lesson-note")?.value??"";await s.saveDrivingLesson(o,{notes:v}),e.drivingLesson?.id===o&&(e.drivingLesson.userNotes=v),m("Lesnotitie opgeslagen.","ok"),await y()}else if(c==="driving-toggle-lesson-complete"){let o=d.dataset.id,v=d.dataset.completed!=="1",E=document.getElementById("driving-lesson-note")?.value??e.drivingLesson?.userNotes??"";await s.saveDrivingLesson(o,{completed:v,notes:E}),e.drivingLesson?.id===o&&(e.drivingLesson.completed=v,e.drivingLesson.userNotes=E),m(v?"Les afgerond! Start nu de korte lestoets.":"Les weer geopend.","ok"),await y()}else if(c==="driving-start-practice"){let o=d.dataset.topic||"",v=d.dataset.lesson||"",E=d.dataset.mode||"practice";e.drivingSubTab="oefenen",e.drivingPracticeTopic=o,e.drivingPracticeDiff="",await b({topicId:o,lessonId:v,mode:E,limit:10})}else if(c==="driving-load-practice"){let o=d.dataset.mode||"practice",v=o==="mixed"?"":document.getElementById("driving-practice-topic")?.value??e.drivingPracticeTopic,E=document.getElementById("driving-practice-diff")?.value??e.drivingPracticeDiff;e.drivingPracticeTopic=v,e.drivingPracticeDiff=E,await b({topicId:v,difficulty:E,mode:o,limit:o==="mixed"?15:10})}else if(c==="driving-answer"){let o=d.dataset.qid,v=Number(d.dataset.idx),E=await s.submitDrivingAnswer({questionId:o,selectedIndex:v,mode:e.drivingPracticeMode||"practice"});e.drivingLastFeedback=E,await y()}else if(c==="driving-load-followup"){let o=e.drivingLastFeedback?.followUpQuestion;if(o){let v=(e.drivingPracticeIndex||0)+1;e.drivingPracticeQuestions.splice(v,0,o),e.drivingPracticeIndex=v,e.drivingLastFeedback=null,k()}}else if(c==="driving-next-question")e.drivingPracticeIndex+1<e.drivingPracticeQuestions.length&&(e.drivingPracticeIndex+=1,e.drivingLastFeedback=null,k());else if(c==="driving-start-exam"){let o=Number(d.dataset.count||50),v=Number(d.dataset.duration||1800),E=await s.startDrivingExam({questionCount:o,durationSeconds:v});e.drivingSubTab="eind",e.drivingActiveExam=E.exam,e.drivingExamIndex=0,e.drivingExamAnswers={},e.drivingExamElapsedSec=0,e.drivingExamReview=null,$(),k()}else if(c==="driving-exam-jump")e.drivingExamIndex=Number(d.dataset.idx||0),k();else if(c==="driving-exam-pick"){let o=d.dataset.qid,v=Number(d.dataset.idx);e.drivingExamAnswers[o]=v,k()}else if(c==="driving-submit-exam"){let o=e.drivingActiveExam;if(!o)return;let v=o.questionCount-Object.keys(e.drivingExamAnswers).length;v>0?T({title:"Oefenexamen inleveren",desc:`Je hebt nog ${v} van de ${o.questionCount} vragen niet beantwoord. Onbeantwoorde vragen tellen als fout. Toch inleveren?`,confirmLabel:"Inleveren & Nakijken",danger:!1,onConfirm:()=>f()}):await f()}else if(c==="driving-view-exam"){let o=await s.getDrivingExam(Number(d.dataset.id));e.drivingExamReview=o.exam||null,e.drivingSubTab="eind",k()}else if(c==="driving-close-exam-review")e.drivingExamReview=null,k();else if(c==="messages-subtab")e.messagesSubTab=d.dataset.sub||"client",k();else if(c==="messages-toggle-expand"){e.messagesExpanded=!e.messagesExpanded;let o=t.querySelector(".messages-client-shell");o?(o.classList.toggle("is-expanded",e.messagesExpanded),d.textContent=e.messagesExpanded?"Compact View":"Focus Height"):k()}else if(c==="messages-reload-frame"){let o=document.getElementById("polaris-element-frame");if(o){let v=e.messagesRoomId?`#/room/${encodeURIComponent(e.messagesRoomId)}`:"";o.src=`/element/${v}`,m("Reloading Element client...","info")}}else if(c==="messages-open-room"){let o=d.dataset.room||"";if(!o)return;e.messagesRoomId=o;let v=document.getElementById("polaris-element-frame"),E=`#/room/${encodeURIComponent(o)}`;if(v)try{v.contentWindow?.location?v.contentWindow.location.hash=E:v.src=`/element/${E}`}catch{v.src=`/element/${E}`}else k()}else if(c==="matrix-backup"&&s.createMatrixBackup){e.matrixBackingUp=!0,k();try{let o=await s.createMatrixBackup();m(`Matrix backup saved: ${o.filename}`,"ok");let v=await s.getMatrixStatus().catch(()=>null);v?.matrix&&(e.matrixStatus=v.matrix)}finally{e.matrixBackingUp=!1,k()}}else if(c==="attach-project"&&s.attachContext){let o=await s.getProject(d.dataset.id);o.project&&await s.attachContext(`Project: ${o.project.name}`,JSON.stringify(o.project,null,2),m)}else if(c==="attach-note"&&s.attachContext){let o=e.notes.find(v=>v.id===Number(d.dataset.id));o&&await s.attachContext(`Note: ${o.title}`,`# ${o.title}

${o.bodyMd}`,m)}}catch(o){m(o.message,"error")}}),t.addEventListener("input",p=>{p.target.id==="home-cmd-input"?e.cmdInput=p.target.value:p.target.id==="alie-chat-input"?e.alieDraft=p.target.value:p.target.id==="driving-search-input"&&(e.drivingSearchQuery=p.target.value)}),t.addEventListener("change",async p=>{if(p.target.id==="toggle-done-tasks")e.taskFilter.includeDone=p.target.checked,await D();else if(p.target.id==="filter-task-project")e.taskFilter.projectId=p.target.value,await D();else if(p.target.id==="toggle-holidays")e.showHolidays=p.target.checked,await F();else if(p.target.id==="toggle-done-deadlines")e.showCompletedDeadlines=p.target.checked,k();else if(p.target.id==="results-block-filter")e.resultsBlockFilter=p.target.value,k();else if(p.target.id==="driving-practice-topic")e.drivingPracticeTopic=p.target.value;else if(p.target.id==="driving-practice-diff")e.drivingPracticeDiff=p.target.value;else if(p.target.id==="driving-mistake-topic")e.drivingMistakeTopic=p.target.value,await y();else if(p.target.id==="driving-mistake-open-only")e.drivingMistakeOpenOnly=p.target.checked,await y();else if(p.target.classList?.contains("driving-conf-select")){let d=p.target.dataset.topicId,c=p.target.value;try{await s.setDrivingConfidence({topicId:d,confidence:c}),m("Zekerheidsniveau bijgewerkt.","ok"),await y()}catch(o){m(o.message,"error")}}else if(p.target.id==="alie-mobile-select"){let d=p.target.value;if(!d)e.alieActiveSession=null,k();else{let c=await s.getAlieSession(d);e.alieActiveSession=c.session||null,k(),L()}}}),t.addEventListener("keydown",async p=>{if(p.key==="Escape"){e.confirmModal?(e.confirmModal=null,k()):e.cmdResults&&(e.cmdResults=null,k());return}p.key==="Enter"&&(p.target.id==="login-token"?(p.preventDefault(),await H()):p.target.id==="home-cmd-input"?(p.preventDefault(),await G(p.target.value)):p.target.id==="alie-chat-input"&&!p.shiftKey?(p.preventDefault(),await A(p.target.value,{newSession:!e.alieActiveSession?.id})):p.target.id==="school-search-input"?(p.preventDefault(),e.schoolFilter.query=p.target.value,e.schoolFilter.courseBlock=document.getElementById("school-block-select")?.value||"",await P()):p.target.id==="vault-search"?(p.preventDefault(),e.noteQuery=p.target.value,await N()):p.target.id==="new-task-title"?(p.preventDefault(),t.querySelector('[data-action="add-task"]')?.click()):p.target.id==="driving-search-input"&&(p.preventDefault(),t.querySelector('[data-action="driving-search"]')?.click()))});function te(p){if(p.key!=="/"||p.ctrlKey||p.metaKey||p.altKey)return;let d=document.activeElement?.tagName;if(d==="INPUT"||d==="TEXTAREA"||d==="SELECT")return;let c=document.getElementById("home-cmd-input");c&&(p.preventDefault(),c.focus())}return typeof window<"u"&&window.addEventListener("keydown",te),{state:e,render:k,loadTabData:S,setAuthState({authenticated:p,checkingAuth:d=!1}){e.authenticated=p,e.checkingAuth=d,k()},applyExternalDashboard(p,d){e.dashboard=p,d&&(e.tab=d),e.loading=!1,k(),e.tab==="home"?j():S(e.tab)},destroy(){clearInterval(de),clearInterval(ee),r(),clearTimeout(m._t),typeof window<"u"&&window.removeEventListener("keydown",te),l(),l=()=>{}}}}var Je=document.getElementById("root"),re=null;async function x(t,{method:s="GET",query:l=null,body:i=null}={}){let n=t;if(l){let f=new URLSearchParams;for(let[y,b]of Object.entries(l))b!=null&&b!==""&&f.set(y,String(b));let $=f.toString();$&&(n+=`?${$}`)}let e={method:s,credentials:"same-origin",headers:{}};i!==null&&(e.headers["Content-Type"]="application/json",e.body=JSON.stringify(i));let r=await fetch(n,e),g=await r.json().catch(()=>({}));if(r.status===401&&t!=="/api/auth/login")throw re&&re.setAuthState({authenticated:!1,checkingAuth:!1}),new Error(g.error||"Session expired. Sign in again.");if(!r.ok)throw new Error(g.error||`Request failed (HTTP ${r.status})`);return g}var W={requiresAuth:!0,canMessageAlie:!1,hasEmbeddedAlie:!1,hasMatrixBots:!1,canAttachContext:!1,canOpenFile:!0,canOpenLocalPath:!1,canEmbedElement:!0,canLogout:!0,modeLabel:"WEB // PWA",openFile(t,s,l){if(!l){s("Only indexed school documents can be opened on mobile.","info");return}let i=`/api/school/docs/${encodeURIComponent(l)}/file`;window.open(i,"_blank","noopener")||(window.location.href=i)},async login(t){let s=await x("/api/auth/login",{method:"POST",body:{token:t}}),l=!!s?.alieAvailable,i=!!s?.matrixBotsAvailable;return W.hasEmbeddedAlie=l,W.hasMatrixBots=i,W.canMessageAlie=l||i,s},async logout(){return W.hasEmbeddedAlie=!1,W.hasMatrixBots=!1,W.canMessageAlie=!1,x("/api/auth/logout",{method:"POST"})},getAlieStatus:()=>x("/api/alie/status"),listAlieSessions:()=>x("/api/alie/sessions"),getAlieSession:t=>x(`/api/alie/sessions/${encodeURIComponent(t)}`),deleteAlieSession:t=>x(`/api/alie/sessions/${encodeURIComponent(t)}`,{method:"DELETE"}),cancelAlieTurn:()=>x("/api/alie/cancel",{method:"POST"}),async streamAlieChat({sessionId:t=null,prompt:s,mode:l="general",onEvent:i=()=>{}}){let n=await fetch("/api/alie/chat",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json",Accept:"text/event-stream"},body:JSON.stringify({sessionId:t,prompt:s,mode:l})});if(n.status===401)throw re&&re.setAuthState({authenticated:!1,checkingAuth:!1}),new Error("Session expired. Sign in again.");if(!n.ok){let y=await n.json().catch(()=>({}));throw new Error(y.error||`ALIE request failed (HTTP ${n.status})`)}if(!n.body||typeof n.body.getReader!="function")throw new Error("Streaming is not supported by this browser.");let e=n.body.getReader(),r=new TextDecoder("utf-8"),g="",f=null,$=y=>{if(!y.trim()||y.trim().startsWith(":"))return;let b="message",u=[];for(let m of y.split(/\r?\n/))m.startsWith("event:")?b=m.slice(6).trim():m.startsWith("data:")&&u.push(m.slice(5).trim());if(u.length!==0)try{let m=JSON.parse(u.join(`
`));i(b,m),b==="done"&&(f=m)}catch{}};for(;;){let{value:y,done:b}=await e.read();if(b)break;g+=r.decode(y,{stream:!0});let u=g.split(/\r?\n\r?\n/);g=u.pop()||"";for(let m of u)$(m)}return g.trim()&&$(g),f},getDashboard:t=>x("/api/dashboard",{query:{tab:t}}),getSchedule:t=>x("/api/schedule",{query:t}),syncTimetable:()=>x("/api/sync/timetable",{method:"POST"}),updateEventNotes:(t,s)=>x(`/api/schedule/${encodeURIComponent(t)}/notes`,{method:"PATCH",body:{notes:s}}),scanSchoolDocs:()=>x("/api/sync/school-docs",{method:"POST"}),searchSchoolDocs:t=>x("/api/school/docs",{query:t}),listResults:t=>x("/api/school/results",{query:t}),listProjects:t=>x("/api/projects",{query:t}),getProject:t=>x(`/api/projects/${encodeURIComponent(t)}`),discoverProjects:()=>x("/api/projects/discover",{method:"POST"}),upsertProject:t=>x("/api/projects",{method:"POST",body:t}),deleteProject:t=>x(`/api/projects/${encodeURIComponent(t)}`,{method:"DELETE",query:{ignoreFutureDiscovery:"true"}}),logDecision:t=>x(`/api/projects/${encodeURIComponent(t.projectId)}/decisions`,{method:"POST",body:t}),listTasks:t=>x("/api/tasks",{query:t}),upsertTask:t=>x("/api/tasks",{method:"POST",body:t}),completeTask:t=>x(`/api/tasks/${t}/complete`,{method:"POST"}),deleteTask:t=>x(`/api/tasks/${t}`,{method:"DELETE"}),searchNotes:t=>x("/api/vault/notes",{query:t}),upsertNote:t=>x("/api/vault/notes",{method:"POST",body:t}),deleteNote:t=>x(`/api/vault/notes/${t}`,{method:"DELETE"}),listMastery:t=>x("/api/vault/mastery",{query:t}),upsertMastery:t=>x("/api/vault/mastery",{method:"POST",body:t}),syncTineNotes:(t={})=>x("/api/vault/sync-tine",{method:"POST",body:t}),getSyncStatus:t=>x("/api/sync/status",{query:t}),getServerVitals:()=>x("/api/system/vitals"),getSyncthingInfo:()=>x("/api/system/syncthing"),setTimetableUrl:t=>x("/api/system/timetable-url",{method:"POST",body:{url:t}}),createBackup:()=>x("/api/system/backup",{method:"POST",body:{}}),exportSnapshot:()=>x("/api/system/export",{method:"POST"}),getDrivingDashboard:()=>x("/api/driving/dashboard"),searchDriving:t=>x("/api/driving/search",{query:{query:t}}),getDrivingLesson:t=>x(`/api/driving/lessons/${encodeURIComponent(t)}`),saveDrivingLesson:(t,s)=>x(`/api/driving/lessons/${encodeURIComponent(t)}`,{method:"POST",body:s}),getDrivingPractice:t=>x("/api/driving/practice",{query:{...t,excludeIds:Array.isArray(t?.excludeIds)?t.excludeIds.join(","):""}}),submitDrivingAnswer:t=>x("/api/driving/answer",{method:"POST",body:t}),setDrivingConfidence:t=>x("/api/driving/confidence",{method:"POST",body:t}),listDrivingMistakes:t=>x("/api/driving/mistakes",{query:t}),startDrivingExam:(t={})=>x("/api/driving/exam/start",{method:"POST",body:t}),submitDrivingExam:(t,s)=>x(`/api/driving/exam/${t}/submit`,{method:"POST",body:s}),getDrivingExam:t=>x(`/api/driving/exam/${t}`),getMatrixStatus:()=>x("/api/matrix/status"),createMatrixBackup:()=>x("/api/matrix/backup",{method:"POST",body:{}}),dispatchMatrixAgent:t=>x("/api/matrix/dispatch",{method:"POST",body:t})},oe=De({root:Je,bridge:W});re=oe;async function Xe(){document.documentElement.dataset.theme="dark",oe.render();try{let s=await(await fetch("/api/ping",{credentials:"same-origin"})).json(),l=!!(s.authenticated&&s.alieAvailable),i=!!(s.authenticated&&s.matrixBotsAvailable);W.hasEmbeddedAlie=l,W.hasMatrixBots=i,W.canMessageAlie=l||i,oe.setAuthState({authenticated:!!s.authenticated,checkingAuth:!1}),s.authenticated&&await oe.loadTabData("home")}catch{oe.setAuthState({authenticated:!1,checkingAuth:!1})}}Xe();
