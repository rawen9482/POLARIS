var Q=()=>typeof window<"u"&&window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;function le(t,{status:a="nominal",interactive:u=!0,onPulse:n=null}={}){if(!t)return()=>{};let e=t.getContext("2d");if(!e)return()=>{};let y=0,s=0,p=0,b=0,g=0,k=0,h=!1,i=()=>document.documentElement.dataset.theme==="light";function m(){let N=t.getBoundingClientRect(),T=Math.max(Math.min(N.width||292,N.height||292),140),L=Math.min(window.devicePixelRatio||1,2);return t.width=Math.round(T*L),t.height=Math.round(T*L),e.setTransform(L,0,0,L,0,0),T}let f=m();function C(){h||(f=m(),Q()&&R(performance.now()))}function B(N){if(!u)return;let T=t.getBoundingClientRect();if(!T.width||!T.height)return;let L=((N.clientX-T.left)/T.width-.5)*2,$=((N.clientY-T.top)/T.height-.5)*2;p=Math.max(-1,Math.min(1,L))*6,b=Math.max(-1,Math.min(1,$))*6}function j(){p=0,b=0}function P(){s=1,n&&n(),Q()&&R(performance.now())}u&&(t.addEventListener("pointermove",B),t.addEventListener("pointerleave",j),t.addEventListener("click",P)),window.addEventListener("resize",C);function R(N){if(h)return;let T=i(),L=f/2,$=f/2,x=f*.455;g+=(p-g)*.08,k+=(b-k)*.08,s*=.91,e.clearRect(0,0,f,f);let w=T?"#0284c7":"#42C8FF",V=T?"2, 132, 199":"66, 200, 255",c="20, 125, 206",r=T?"#C51F3A":"#FF405C",d=T?"197, 31, 58":"255, 64, 92",l="#F59E0B",S="245, 158, 11",I=T?"15, 23, 42":"234, 242, 255",E=a==="error",z=a==="attention",F=a==="thinking",O=a==="syncing",se=E?r:z?l:w,G=E?d:z?S:V,ue=r,pe=d,ie=O?3.8:F?3:E?1.8:1,ae=e.createRadialGradient(L+g*.45,$+k*.45,x*.04,L,$,x*1.06);if(ae.addColorStop(0,`rgba(${E?d:V}, ${(T?.16:.24)+s*.2})`),ae.addColorStop(.42,`rgba(${c}, ${T?.06:.11})`),ae.addColorStop(1,`rgba(${c}, 0)`),e.fillStyle=ae,e.beginPath(),e.arc(L,$,x*1.06,0,Math.PI*2),e.fill(),s>.03){let M=x*(.24+(1-s)*.74);e.strokeStyle=`rgba(${d}, ${s*.65})`,e.lineWidth=1.4,e.beginPath(),e.arc(L,$,M,0,Math.PI*2),e.stroke()}e.save(),e.translate(L+g*.2,$+k*.2),e.strokeStyle=`rgba(${G}, ${T?.22:.18})`,e.lineWidth=1,e.beginPath(),e.arc(0,0,x*.99,0,Math.PI*2),e.stroke(),e.rotate(N*11e-5*ie);let me=72;for(let M=0;M<me;M+=1){let U=M/me*Math.PI*2,H=M%18===0,W=M%6===0,K=x*(H?.87:W?.9:.935),fe=x*.975;e.strokeStyle=H?`rgba(${G}, 0.72)`:W?`rgba(${I}, 0.28)`:`rgba(${I}, 0.1)`,e.lineWidth=H?1.5:W?1.1:.75,e.beginPath(),e.moveTo(Math.cos(U)*K,Math.sin(U)*K),e.lineTo(Math.cos(U)*fe,Math.sin(U)*fe),e.stroke()}e.strokeStyle=se,e.lineWidth=2.1,e.lineCap="butt",e.beginPath(),e.arc(0,0,x*.84,-.75,.95),e.stroke(),e.strokeStyle=`rgba(${pe}, ${F||E?.92:.68})`,e.lineWidth=1.75,e.beginPath(),e.arc(0,0,x*.84,Math.PI-.45,Math.PI+.55),e.stroke(),e.restore(),e.save(),e.translate(L+g*.42,$+k*.42),e.rotate(-N*22e-5*ie);let he=12,ve=.085,ge=Math.PI*2/he;for(let M=0;M<he;M+=1){let U=M*ge+ve,H=(M+1)*ge-ve,W=M===0||F&&M===6||E&&M%3===0,K=M%3===1||M%4===2;e.strokeStyle=W?`rgba(${pe}, 0.72)`:K?`rgba(${G}, 0.48)`:`rgba(${I}, 0.12)`,e.lineWidth=W||K?3.4:2,e.beginPath(),e.arc(0,0,x*.72,U,H),e.stroke()}e.setLineDash([2.5,5.5]),e.strokeStyle=`rgba(${G}, 0.3)`,e.lineWidth=1,e.beginPath(),e.arc(0,0,x*.58,0,Math.PI*2),e.stroke(),e.setLineDash([]),e.strokeStyle=`rgba(${G}, 0.82)`,e.lineWidth=1.5,e.beginPath(),e.arc(0,0,x*.58,.35,1.85),e.stroke();let Le=Math.cos(1.85)*(x*.58),Pe=Math.sin(1.85)*(x*.58);e.fillStyle=se,e.beginPath(),e.arc(Le,Pe,2.8,0,Math.PI*2),e.fill();let De=Math.cos(Math.PI+1.85)*(x*.58),Ne=Math.sin(Math.PI+1.85)*(x*.58);e.fillStyle=ue,e.beginPath(),e.arc(De,Ne,2.3,0,Math.PI*2),e.fill(),e.restore();let be=1+Math.sin(N*.0018)*.028+s*.09;e.save(),e.translate(L+g*.72,$+k*.72),e.scale(be,be),e.strokeStyle=`rgba(${G}, 0.38)`,e.lineWidth=1.1,e.beginPath(),e.arc(0,0,x*.43,0,Math.PI*2),e.stroke(),e.save(),e.rotate(N*28e-5*ie),e.strokeStyle=`rgba(${I}, 0.14)`,e.lineWidth=.8;for(let M=0;M<4;M+=1){let U=M*Math.PI/2+Math.PI/4;e.beginPath(),e.moveTo(Math.cos(U)*(x*.22),Math.sin(U)*(x*.22)),e.lineTo(Math.cos(U)*(x*.43),Math.sin(U)*(x*.43)),e.stroke()}e.restore(),e.fillStyle=`rgba(${G}, ${T?.12:.14})`,e.strokeStyle=se,e.lineWidth=1.35,e.beginPath();for(let M=0;M<8;M+=1){let U=-Math.PI/2+M/8*Math.PI*2,H=M%2===0?x*.4:x*.125,W=Math.cos(U)*H,K=Math.sin(U)*H;M===0?e.moveTo(W,K):e.lineTo(W,K)}e.closePath(),e.fill(),e.stroke(),e.restore(),e.save(),e.translate(L+g*.9,$+k*.9),e.fillStyle=T?"#ffffff":"#080B12",e.strokeStyle=se,e.lineWidth=1.75,e.beginPath(),e.arc(0,0,x*.125,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=ue,e.beginPath(),e.arc(0,0,x*.05+s*2.5,0,Math.PI*2),e.fill(),e.restore(),Q()||(y=requestAnimationFrame(R))}return R(performance.now()),()=>{h=!0,cancelAnimationFrame(y),window.removeEventListener("resize",C),u&&(t.removeEventListener("pointermove",B),t.removeEventListener("pointerleave",j),t.removeEventListener("click",P))}}function ye(t,{status:a="nominal"}={}){if(!t)return()=>{};let u=t.getContext("2d");if(!u)return()=>{};let n=0,e=!1,y=()=>document.documentElement.dataset.theme==="light";function s(){let k=t.getBoundingClientRect(),h=Math.max(k.width||360,200),i=Math.max(k.height||82,66),m=Math.min(window.devicePixelRatio||1,2);return t.width=Math.round(h*m),t.height=Math.round(i*m),u.setTransform(m,0,0,m,0,0),{w:h,h:i}}let p=s();function b(){e||(p=s(),Q()&&g(performance.now()))}window.addEventListener("resize",b);function g(k){if(e)return;let{w:h,h:i}=p,m=i/2,f=y();u.clearRect(0,0,h,i);let C=a==="error"?"rgba(255, 64, 92, 0.92)":a==="attention"?"rgba(245, 158, 11, 0.9)":"rgba(66, 200, 255, 0.92)",B=a==="attention"?"rgba(245, 158, 11, 0.42)":"rgba(255, 64, 92, 0.52)";u.strokeStyle=f?"rgba(15, 23, 42, 0.12)":"rgba(66, 200, 255, 0.12)",u.lineWidth=1,u.beginPath(),u.moveTo(0,m),u.lineTo(h,m),u.stroke();let j=[{amp:i*.32,freq:.017,speed:.0013,color:C,lw:1.75},{amp:i*.2,freq:.028,speed:-.0019,color:B,lw:1.25},{amp:i*.11,freq:.043,speed:.0024,color:f?"rgba(15, 23, 42, 0.18)":"rgba(234, 242, 255, 0.2)",lw:.85}];for(let P of j){u.strokeStyle=P.color,u.lineWidth=P.lw,u.beginPath();for(let R=0;R<=h;R+=3){let N=Math.sin(R/h*Math.PI),T=m+Math.sin(R*P.freq+k*P.speed)*P.amp*N*(.74+.26*Math.cos(R*.009-k*.001));R===0?u.moveTo(R,T):u.lineTo(R,T)}u.stroke()}Q()||(n=requestAnimationFrame(g))}return g(performance.now()),()=>{e=!0,cancelAnimationFrame(n),window.removeEventListener("resize",b)}}function o(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function oe(t){return t.replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/\*([^*\n]+)\*/g,"<em>$1</em>")}function q(t){let a=String(t||"").replace(/\r\n/g,`
`);if(!a.trim())return"";let u=a.split(/(```[\s\S]*?```)/g),n=[];for(let e of u){if(e.startsWith("```")&&e.endsWith("```")){let k=e.slice(3,-3).replace(/^[a-zA-Z0-9_+-]*\n/,"");n.push(`<pre><code>${o(k)}</code></pre>`);continue}let y=e.split(`
`),s=null,p=[],b=()=>{p.length>0&&(n.push(`<p>${p.join("<br/>")}</p>`),p=[])},g=()=>{s&&(n.push(`</${s}>`),s=null)};for(let k of y){let h=k.trim();if(!h){b(),g();continue}let i=h.match(/^(#{1,4})\s+(.+)$/);if(i){b(),g();let C=i[1].length<=2?"h3":"h4";n.push(`<${C}>${oe(o(i[2]))}</${C}>`);continue}let m=h.match(/^[-*•]\s+(.+)$/);if(m){b(),s!=="ul"&&(g(),s="ul",n.push("<ul>")),n.push(`<li>${oe(o(m[1]))}</li>`);continue}let f=h.match(/^\d+\.\s+(.+)$/);if(f){b(),s!=="ol"&&(g(),s="ol",n.push("<ol>")),n.push(`<li>${oe(o(f[1]))}</li>`);continue}g(),p.push(oe(o(h)))}b(),g()}return n.join("")}function $e(t=new Date){let a=Number(new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Amsterdam",hour:"2-digit",hour12:!1}).format(t));return a>=5&&a<12?"Good morning":a>=12&&a<18?"Good afternoon":"Good evening"}function re(t=new Date){return new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Amsterdam",weekday:"short",day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit",hour12:!1}).format(t)}function ke(t,a=17,u=0){if(!t||!/^\d{4}-\d{2}-\d{2}$/.test(t))return null;let[n,e,y]=t.split("-").map(Number),s=String(a).padStart(2,"0"),p=String(u).padStart(2,"0");try{let b=new Date(Date.UTC(n,e-1,y,a,u,0)),h=(new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Amsterdam",timeZoneName:"longOffset",hour:"2-digit",minute:"2-digit"}).formatToParts(b).find(m=>m.type==="timeZoneName")?.value||"GMT+01:00").match(/GMT([+-]\d{2}:\d{2})/),i=h?h[1]:"+01:00";return`${t}T${s}:${p}:00${i}`}catch{return`${t}T${s}:${p}:00+01:00`}}function D(t){if(!t)return"\u2014";if(/^\d{4}-\d{2}-\d{2}$/.test(t))return`${t} (All day)`;let a=new Date(t);return Number.isNaN(a.getTime())?t:new Intl.DateTimeFormat("nl-NL",{timeZone:"Europe/Amsterdam",weekday:"short",day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}).format(a)}function Z(t,a,u){if(u||/^\d{4}-\d{2}-\d{2}$/.test(t||""))return{day:t||"\u2014",time:"All day"};let n=new Date(t),e=a?new Date(a):null;if(Number.isNaN(n.getTime()))return{day:t,time:""};let y=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Amsterdam",weekday:"short",day:"2-digit",month:"short"}).format(n),s=p=>new Intl.DateTimeFormat("nl-NL",{timeZone:"Europe/Amsterdam",hour:"2-digit",minute:"2-digit"}).format(p);return{day:y,time:e&&!Number.isNaN(e.getTime())?`${s(n)}\u2013${s(e)}`:s(n)}}function Se(t,a){if(!t||!a)return"";let u=Date.parse(`${t.slice(0,10)}T00:00:00Z`)-Date.parse(`${a}T00:00:00Z`);if(Number.isNaN(u))return"";let n=Math.round(u/864e5);return n<0?`${Math.abs(n)}d overdue`:n===0?"Today":n===1?"Tomorrow":`in ${n}d`}function X(t){let a=String(t||"").toLowerCase();return a.includes("boven")?"tag-boven":a.includes("op niveau")||a==="done"||a==="verified"||a==="ok"||a==="active"?"tag-ok":a.includes("deels")||a.includes("ontwikkeling")||a.includes("progress")||a.includes("repair")||a==="partial"?"tag-warn":a.includes("blind")||a.includes("error")||a.includes("blocked")||a==="inactive"||a==="failed"?"tag-danger":a.includes("niet gepubliceerd")?"":"tag-info"}function _(t,a,u=11,{tone:n="blue"}={}){let e=Math.max(1,Math.min(a||u,u)),y=a>0?Math.round(t/a*e):0,s=[];for(let p=0;p<e;p+=1){let b=p<y?`done tone-${n}`:p===y&&t<a?"active":"";s.push(`<div class="step-seg ${b}"></div>`)}return`<div class="step-bar" style="--steps:${e}">${s.join("")}</div>`}function ce(t,a=16){let u=Math.max(0,Math.min(100,Math.round(t||0))),n=Math.round(u/100*a),e=u>=90?"danger":u>=75?"warn":"blue",y=[];for(let s=0;s<a;s+=1)y.push(`<div class="step-seg ${s<n?`done tone-${e}`:""}"></div>`);return`<div class="step-bar meter" style="--steps:${a}">${y.join("")}</div>`}function J(t){return(Number(t||0)/1024**3).toFixed(1)}function we(t){let a=Math.max(0,Math.floor(Number(t||0))),u=Math.floor(a/86400),n=Math.floor(a%86400/3600),e=Math.floor(a%3600/60);return u>0?`${u}d ${n}h ${e}m`:`${n}h ${e}m`}var je={home:'<path d="M3 10.5L12 3l9 7.5"/><path d="M5.5 9.5V20h13V9.5"/><path d="M9.5 20v-5.5h5V20"/>',school:'<path d="M2.5 9.5L12 4.5l9.5 5L12 14.5 2.5 9.5z"/><path d="M6 11.5v5c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-5"/><path d="M21.5 9.5v6"/>',projects:'<rect x="3.5" y="4" width="7" height="7" rx="1.5"/><rect x="13.5" y="4" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="6.5" rx="1.5"/><path d="M13.5 16.75h7M17 13.5v6.5"/>',vault:'<path d="M5 4.5h11a2 2 0 0 1 2 2v13l-6-3-6 3v-13a2 2 0 0 1 2-2z"/><path d="M9 9h6"/>',sync:'<path d="M20 12a8 8 0 0 0-13.7-5.6L4 8.5"/><path d="M4 4.5v4h4"/><path d="M4 12a8 8 0 0 0 13.7 5.6L20 15.5"/><path d="M20 19.5v-4h-4"/>',calendar:'<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 9.5h17M8 3.5v3M16 3.5v3"/>',clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',pin:'<path d="M12 20.5s6.5-5.2 6.5-10a6.5 6.5 0 1 0-13 0c0 4.8 6.5 10 6.5 10z"/><circle cx="12" cy="10.5" r="2.2"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',trash:'<path d="M4.5 7h15M9.5 7V4.5h5V7M7 7l1 12.5h8L17 7"/><path d="M10.5 11v5M13.5 11v5"/>',edit:'<path d="M15.5 4.5l4 4L9 19H5v-4L15.5 4.5z"/>',spark:'<path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3z"/>',attach:'<path d="M20.5 11.5l-8.4 8.4a5 5 0 0 1-7.1-7.1l9.2-9.2a3.3 3.3 0 0 1 4.7 4.7l-9.2 9.2a1.6 1.6 0 0 1-2.3-2.3l8.1-8.1"/>',file:'<path d="M6.5 3.5h7.5l4.5 4.5v12.5h-12V3.5z"/><path d="M14 3.5V8h4.5"/>',search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20"/>',shield:'<path d="M12 3l7.5 3v6c0 4.6-3.2 7.8-7.5 9-4.3-1.2-7.5-4.4-7.5-9V6L12 3z"/><path d="M9 12.2l2 2 4-4.2"/>',backup:'<ellipse cx="12" cy="6.5" rx="7.5" ry="3"/><path d="M4.5 6.5v5c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-5"/><path d="M4.5 11.5v5c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-5"/>',export:'<path d="M12 4v11"/><path d="M8 8l4-4 4 4"/><path d="M4.5 15.5v3a1.5 1.5 0 0 0 1.5 1.5h12a1.5 1.5 0 0 0 1.5-1.5v-3"/>',logout:'<path d="M9.5 4.5H5.5a1.5 1.5 0 0 0-1.5 1.5v12a1.5 1.5 0 0 0 1.5 1.5h4"/><path d="M15 8.5l4 3.5-4 3.5"/><path d="M19 12H9.5"/>',alert:'<path d="M12 4L3.5 19h17L12 4z"/><path d="M12 9.5v4.5"/><circle cx="12" cy="16.5" r="0.6" fill="currentColor"/>',award:'<circle cx="12" cy="9" r="5"/><path d="M9 13.5L7.5 21 12 18.8 16.5 21 15 13.5"/>',target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',book:'<path d="M4.5 5.5A2.5 2.5 0 0 1 7 3h12.5v16.5H7a2.5 2.5 0 0 0-2.5 2.5V5.5z"/><path d="M4.5 19.5A2.5 2.5 0 0 1 7 17h12.5"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',eye:'<path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z"/><circle cx="12" cy="12" r="2.5"/>',arrowRight:'<path d="M5 12h14M13 6l6 6-6 6"/>',decision:'<circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="6.5" r="2.5"/><circle cx="12" cy="17.5" r="2.5"/><path d="M8.5 8.2L11 15.2M15.5 8.2L13 15.2"/>',play:'<polygon points="7 5 19 12 7 19 7 5"/>',server:'<rect x="3.5" y="4.5" width="17" height="6" rx="1"/><rect x="3.5" y="13.5" width="17" height="6" rx="1"/><circle cx="7" cy="7.5" r="0.8" fill="currentColor"/><circle cx="7" cy="16.5" r="0.8" fill="currentColor"/>'};function v(t,{size:a=16,className:u=""}={}){let n=je[t]||"";return`<svg class="p-ico ${u}" width="${a}" height="${a}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${n}</svg>`}function Ee({state:t}){let a=t.alieActiveSession,u=a?.messages||[],n=t.dashboard?.counts?.schoolDocuments,e=typeof n=="number"?`${n} school docs`:"indexed school docs",y=t.alieMode||"general",s=[{id:"general",label:"Algemeen"},{id:"prep",label:"Voorbereiden"},{id:"dojo",label:"Study Dojo"}];return`
    <div class="alie-shell">
      <aside class="alie-rail">
        <div class="band-header">
          <span class="band-kicker">${v("spark",{size:13})} ALIE THREADS</span>
          <button class="btn btn-sm btn-primary" data-action="alie-new-session" ${t.alieStreaming?"disabled":""}>${v("plus",{size:12})} New</button>
        </div>
        <div class="alie-session-list">
          ${t.alieSessions.length===0?'<div class="band-meta" style="padding:10px 4px;">No saved conversations yet.</div>':t.alieSessions.map(p=>`
              <div class="alie-session-row ${a?.id===p.id?"active":""}">
                <button class="alie-session-pick" data-action="alie-pick-session" data-id="${o(p.id)}">
                  <span class="alie-session-title">${o(p.title)}</span>
                  <span class="alie-session-meta">${p.messageCount} msgs &middot; ${o(D(p.updatedAt))}</span>
                </button>
                <button class="btn btn-sm btn-ghost" data-action="alie-delete-session" data-id="${o(p.id)}" data-title="${o(p.title)}" aria-label="Delete thread">${v("trash",{size:12})}</button>
              </div>`).join("")}
        </div>
      </aside>

      <section class="alie-main">
        <div class="alie-header">
          <div>
            <div class="band-kicker">${v("spark",{size:13})} ALIE // NEURAL LINK</div>
            <div class="band-meta">${o(a?.title||"Linked to live POLARIS database \xB7 Dutch responses")}</div>
          </div>
          <div class="stream-actions">
            <div class="km-selector" role="group" aria-label="ALIE mode">
              ${s.map(p=>`<button class="km-btn ${y===p.id?"active":""}" data-action="alie-set-mode" data-mode="${p.id}" ${t.alieStreaming?"disabled":""}>${o(p.label)}</button>`).join("")}
            </div>
            <button class="btn btn-sm" data-action="alie-new-session" ${t.alieStreaming?"disabled":""}>${v("plus",{size:12})} New</button>
          </div>
        </div>

        <div class="alie-mobile-sessions">
          <select id="alie-mobile-select" class="grow" aria-label="Switch ALIE thread" ${t.alieStreaming?"disabled":""}>
            <option value="">+ New Thread</option>
            ${t.alieSessions.map(p=>`<option value="${o(p.id)}" ${a?.id===p.id?"selected":""}>${o(p.title.slice(0,42))} (${p.messageCount})</option>`).join("")}
          </select>
          ${a?.id?`<button class="btn btn-sm btn-ghost" data-action="alie-delete-session" data-id="${o(a.id)}" data-title="${o(a.title)}" aria-label="Delete thread">${v("trash",{size:13})}</button>`:""}
        </div>

        <div id="alie-msg-scroll" class="alie-messages">
          ${u.length===0&&!t.alieStreaming?`
            <div class="alie-empty">
              <h2>ALIE ONLINE // POLARIS</h2>
              <p>Connected directly to your live Windesheim timetable, KM1\u2013KM5 scores, ${o(e)}, Python curriculum, and Study Dojo mastery tracker.</p>
              <div class="cmd-chips">
                <button class="cmd-chip is-emphasis" data-action="alie-quick-prompt" data-mode="prep" data-prompt="Geef me een korte voorbereiding (sneak peek) op mijn eerstvolgende Windesheim-les in POLARIS. Check mijn rooster, Brightspace-documenten en Study Dojo mastery: waar gaat de les over, wat kan ik verwachten, welke bestanden zijn relevant en stel 1 snelle warm-up vraag.">${v("target",{size:11})} Volgende Les Voorbereiden</button>
                <button class="cmd-chip is-emphasis" data-action="alie-quick-prompt" data-mode="briefing" data-prompt="ALIE, geef me een korte POLARIS-briefing in het Nederlands: actieve Datapunt-focus, eerstvolgende lessen, Python-voortgang en de belangrijkste volgende stap.">${v("spark",{size:11})} Dagelijkse Briefing</button>
                <button class="cmd-chip" data-action="alie-quick-prompt" data-mode="dojo" data-prompt="ALIE, start een AI Study Dojo sessie over DP23 (TO & Testplan). Check eerst mijn POLARIS mastery en relevante schooldocumenten.">${v("target",{size:11})} Study Dojo: DP23</button>
                <button class="cmd-chip" data-action="alie-quick-prompt" data-mode="dojo" data-prompt="ALIE, start een korte Study Dojo diagnose over Python M1\u2013M2 (Variabelen, Strings, Lists & Loops) uit Python Crash Course.">${v("book",{size:11})} Python M1\u2013M2</button>
              </div>
            </div>`:`
            ${u.map(p=>`
              <article class="alie-msg is-${o(p.role)}">
                <div class="alie-msg-head">
                  <strong>${p.role==="user"?"YOU":p.role==="error"?"SYSTEM":"ALIE"}</strong>
                  <span>${p.durationSeconds?`${p.durationSeconds.toFixed(1)}s &middot; `:""}${o(D(p.createdAt))}</span>
                </div>
                ${p.tools&&p.tools.length>0?`<div class="alie-tools-row">${p.tools.map(b=>`<span class="tag tag-info">${o(b)}</span>`).join("")}</div>`:""}
                <div class="alie-md">${p.role==="user"?`<p>${o(p.content).replace(/\n/g,"<br/>")}</p>`:q(p.content)}</div>
              </article>`).join("")}
            ${t.alieStreaming?`
              <article class="alie-msg is-assistant">
                <div class="alie-msg-head">
                  <strong>ALIE // STREAMING</strong>
                  <span>LIVE</span>
                </div>
                <div id="alie-stream-tools" class="alie-tools-row">
                  ${t.alieStreamTools.map(p=>`<span class="tag tag-info">${o(p)}</span>`).join("")}
                </div>
                <div id="alie-stream-body" class="alie-md">
                  ${t.alieStreamText?`${q(t.alieStreamText)}<span class="alie-cursor"></span>`:'<span class="band-meta">CHECKING POLARIS CONTEXT...</span><span class="alie-cursor"></span>'}
                </div>
              </article>`:""}`}
        </div>

        <div class="alie-composer">
          <div class="alie-composer-row">
            <textarea id="alie-chat-input" placeholder="Stuur een bericht naar ALIE (Voorbereiden, Study Dojo, Python, rooster, taken)..." ${t.alieStreaming?"disabled":""}>${o(t.alieDraft)}</textarea>
            ${t.alieStreaming?`<button class="btn btn-danger" style="min-height:44px;" data-action="alie-stop">${v("close",{size:13})} Stop</button>`:`<button class="btn btn-primary" style="min-height:44px;" data-action="alie-send">${v("arrowRight",{size:14})} Send</button>`}
          </div>
        </div>
      </section>
    </div>
  `}var ne=[{key:"Analyseren",short:"ANALYSEREN"},{key:"Adviseren",short:"ADVISEREN"},{key:"Ontwerpen",short:"ONTWERPEN"},{key:"Realiseren",short:"REALISEREN"},{key:"Manage & Control",short:"MANAGE & CTRL"}];function de(t){let a=String(t||""),u=a.match(/(\d+(?:\.\d+)?)\s*\(\s*(\d+(?:\.\d+)?)\s*\)/)||a.match(/(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/);if(!u)return{got:0,max:0,ratio:0};let n=Number(u[1]),e=Number(u[2]);return{got:n,max:e,ratio:e>0?Math.min(1,Math.max(0,n/e)):0}}function Oe(t){let a=String(t||"").toLowerCase();return a.includes("boven")?"var(--ok, #34d399)":a.includes("op niveau")?"var(--blue, #42C8FF)":a.includes("ontwikkeling")?"var(--crimson, #FF405C)":"var(--silver, #8996AA)"}function Ae(t){if(!t||!t.scores)return'<div class="empty-hairline">No Kennismeting data available for radar projection.</div>';let a=175,u=122,n=70,e=(h,i)=>{let m=-Math.PI/2+h*2*Math.PI/ne.length;return[a+Math.cos(m)*n*i,u+Math.sin(m)*n*i]},y=[1,.66,.33].map(h=>`<polygon points="${ne.map((m,f)=>e(f,h).map(C=>C.toFixed(1)).join(",")).join(" ")}" fill="none" stroke="${h===1?"var(--blue-line, rgba(66,200,255,0.34))":"var(--line, rgba(234,242,255,0.1))"}" stroke-width="${h===1?"1.15":"0.9"}" ${h===.66?'stroke-dasharray="3 3"':""}/>`).join(""),s=ne.map((h,i)=>{let[m,f]=e(i,1);return`<line x1="${a}" y1="${u}" x2="${m.toFixed(1)}" y2="${f.toFixed(1)}" stroke="var(--line, rgba(234,242,255,0.1))" stroke-width="1"/>`}).join(""),p=ne.map((h,i)=>{let m=t.scores[h.key]||{score:"0 (0)",level:""},f=de(m.score),[C,B]=e(i,Math.max(.08,f.ratio)),[j,P]=e(i,1.22);return{...h,cell:m,...f,x:C,y:B,lx:j,ly:P,color:Oe(m.level)}}),b=p.map(h=>`${h.x.toFixed(1)},${h.y.toFixed(1)}`).join(" "),g=p.map(h=>`<circle cx="${h.x.toFixed(1)}" cy="${h.y.toFixed(1)}" r="3.8" fill="${h.color}" stroke="var(--void, #080B12)" stroke-width="1.5"/>`).join(""),k=p.map((h,i)=>{let m=i===0?"middle":i===1||i===2?"start":"end",f=i===0?0:i===1||i===2?5:-5,C=i===0?-12:i===2||i===3?10:3,B=h.max>0?`${h.got}/${h.max}`:"\u2014";return`
        <text x="${(h.lx+f).toFixed(1)}" y="${(h.ly+C).toFixed(1)}" fill="${h.color}" font-size="9.5" font-weight="600" font-family="monospace" text-anchor="${m}">${h.short}</text>
        <text x="${(h.lx+f).toFixed(1)}" y="${(h.ly+C+11).toFixed(1)}" fill="var(--silver, #8996AA)" font-size="9" font-family="monospace" text-anchor="${m}">${B}</text>
      `}).join("");return`
    <svg class="competency-radar-svg" viewBox="0 0 350 248" role="img" aria-label="${t.code} competency radar">
      <defs>
        <radialGradient id="radarFillGrad" cx="50%" cy="50%" r="58%">
          <stop offset="0%" stop-color="#42C8FF" stop-opacity="0.34"/>
          <stop offset="72%" stop-color="#147DCE" stop-opacity="0.18"/>
          <stop offset="100%" stop-color="#FF405C" stop-opacity="0.14"/>
        </radialGradient>
      </defs>
      <path d="M${a} ${u-3.5} L${a+3.5} ${u} L${a} ${u+3.5} L${a-3.5} ${u} Z" fill="#FF405C" opacity="0.85"/>
      ${y}
      ${s}
      <polygon points="${b}" fill="url(#radarFillGrad)" stroke="#42C8FF" stroke-width="1.75" stroke-linejoin="round"/>
      ${g}
      ${k}
    </svg>
  `}function Ie({state:t,bridge:a,coreStatus:u}){let n=t.dashboard;if(!n)return`
      <div class="orbit-home" style="justify-content:center;align-items:center;">
        <canvas id="orbitCoreCanvas" class="orbit-canvas"></canvas>
        <div class="core-kicker">INITIALIZING POLARIS CORE</div>
      </div>`;let e=n.syncHealth,y=[...n.todayClasses,...n.upcomingClasses].slice(0,4),s=n.urgentTasks.find(w=>w.status==="in_progress")||n.urgentTasks[0]||null,p=n.urgentTasks.filter(w=>w!==s).slice(0,2),b=n.activeProjects.find(w=>w.id==="python")||n.activeProjects[0]||null,g=n.activeProjects.find(w=>w.id==="polaris")||null,k=n.latestKennismeting||t.schoolResults.filter(w=>w.category==="kennismeting").slice(-1)[0]||null,h=k?.scores?Object.entries(k.scores).map(([w,V])=>({comp:w,...V,ratio:de(V.score).ratio})).sort((w,V)=>V.ratio-w.ratio):[],i=h[0]||null,m=h.length>1?h[h.length-1]:null,f=Array.isArray(n.inRepairMastery)?n.inRepairMastery.slice(0,2):t.mastery.filter(w=>w.state==="In Repair").slice(0,2),C=n.studySnapshot?.inRepair??f.length,B=s?Se(s.dueIso,n.todayDate):"",j=y[0]||null,P=j?Z(j.startIso,j.endIso,j.isAllDay):null,R="";e.timetableConfigured?e.timetableLatest?.status==="error"?R=`<div class="alert-strip danger"><span>Last timetable sync failed (cached classes preserved): ${o(e.timetableLatest.errorMessage)}</span><button class="btn btn-sm btn-primary" data-action="sync-timetable">Retry</button></div>`:e.timetableStale&&(R=`<div class="alert-strip info"><span>Timetable cache is over 6h old (last sync: ${o(D(e.timetableLastSuccess?.finishedAt))}).</span><button class="btn btn-sm btn-blue" data-action="sync-timetable">Refresh</button></div>`):R='<div class="alert-strip warn"><span>Windesheim timetable feed is not configured. Add it safely in Telemetry.</span><button class="btn btn-sm" data-action="go-tab" data-tab="sync">Configure</button></div>';let N=n.counts.schoolDocuments??0,T=a.canMessageAlie?"Prompt ALIE directly, or run /search, /task, /sync, /python, /results...":`Search ${N} school docs & vault notes, or run /task <title>, /sync, /python, /results...`,L=e.timetableConfigured?e.timetableLatest?.status==="error"?"SYNC ERROR":e.timetableStale?"STALE (>6H)":"SYNCED":"UNCONFIGURED",$=!e.timetableConfigured||e.timetableStale?"is-warn":e.timetableLatest?.status==="error"?"is-crimson":"is-ok",x=u==="error"||u==="thinking"?"is-crimson":u==="attention"?"is-warn":"";return`
    ${R}
    <div class="orbit-home">
      <!-- COMPACT REAL-DATA SYSTEM SUMMARY STRIP -->
      <div class="core-telemetry-strip" aria-label="Live POLARIS overview">
        <div class="core-metric">
          <span class="core-metric-label">Upcoming Classes</span>
          <span class="core-metric-val is-blue">${n.todayClasses.length+n.upcomingClasses.length}</span>
        </div>
        <div class="core-metric">
          <span class="core-metric-label">Open Tasks</span>
          <span class="core-metric-val ${n.urgentTasks.length>0?"is-crimson":""}">${n.counts.openTasks}</span>
        </div>
        <div class="core-metric">
          <span class="core-metric-label">Study Dojo Verified</span>
          <span class="core-metric-val is-ok">${n.studySnapshot.verified}/${n.studySnapshot.total}</span>
        </div>
        <div class="core-metric">
          <span class="core-metric-label">Timetable Feed</span>
          <span class="core-metric-val ${$}">${L}</span>
        </div>
      </div>

      <div class="orbit-grid">
        <!-- UPPER LEFT: 01 // ACTIVE DELIVERABLE LOCK (Crimson Command Accent) -->
        <section class="hud-bracket is-command">
          <div class="hud-head">
            <span>01 // DELIVERABLE LOCK</span>
            <button class="hud-link" data-action="go-tab" data-tab="school">OPEN &rarr;</button>
          </div>
          ${s?`
            <div class="hud-title">${o(s.title)}</div>
            <div class="hud-line">
              <span>Status</span>
              <strong class="mono" style="color:${s.status==="in_progress"?"var(--warn)":"var(--crimson)"};">${s.status==="in_progress"?"WORKING ON":o(s.priority)}${B?` &middot; ${o(B.toUpperCase())}`:""}</strong>
            </div>
            <div class="hud-line">
              <span>Deadline</span>
              <strong class="mono">${o(s.dueIso?D(s.dueIso):s.deadlineLabel||"In class")}</strong>
            </div>
            ${p.map(w=>`<div class="hud-line"><span>${o(w.title)}</span><span class="mono">${o(w.dueIso?w.dueIso.slice(5,10):w.deadlineLabel)}</span></div>`).join("")}
            <div class="form-row" style="margin-top:4px;">
              <button class="btn btn-sm btn-primary" data-action="complete-task" data-id="${s.id}">${v("check",{size:12})} Mark Done</button>
              ${a.canMessageAlie?`<button class="btn btn-sm btn-blue" data-action="ask-dojo" data-topic="${o(s.title)}">Ask ALIE</button>`:""}
            </div>`:`<div class="hud-title">No urgent deadlines</div><div class="hud-line"><span>All active deliverables clear</span><span class="mono">${n.counts.openTasks} open</span></div>`}
        </section>

        <!-- CENTERPIECE: POLARIS DUAL-COLOR AI CORE -->
        <div class="orbit-core-column">
          <canvas id="orbitCoreCanvas" class="orbit-canvas" title="Click to focus POLARIS command bar"></canvas>
          <div class="core-kicker ${x}">POLARIS CORE // ${o(u.toUpperCase())}</div>
          <h2 class="core-greeting">${o($e())}.</h2>
          <p class="core-readout">
            ${s?`Focus on <strong>${o(s.title)}</strong>${B?` (${o(B)})`:""}. `:""}${P?`Next session: <strong>${o(j.summary)}</strong> on ${o(P.day)}.`:`${N} indexed school docs &middot; ${n.counts.openTasks} open items.`}
          </p>
        </div>

        <!-- UPPER RIGHT: 02 // NEXT SCHEDULE VECTOR -->
        <section class="hud-bracket align-right">
          <div class="hud-head">
            <span>02 // SCHEDULE VECTOR</span>
            <button class="hud-link" data-action="go-tab" data-tab="school">TIMETABLE &rarr;</button>
          </div>
          ${y.length>0?`
            <div class="hud-title">${o(y[0].summary)}</div>
            ${y.map((w,V)=>{let c=Z(w.startIso,w.endIso,w.isAllDay);return`<div class="hud-line">
                  <strong class="mono" style="color:${/kennismeting|datapunt/i.test(w.summary)?"var(--crimson)":V===0?"var(--blue)":"var(--silver)"};">${o(c.day)} ${o(c.time.split("\u2013")[0])}</strong>
                  <span>${o(w.summary)}${w.location?` [${o(w.location)}]`:""}</span>
                </div>`}).join("")}`:'<div class="hud-title">No cached sessions</div><div class="hud-line"><span>Run timetable sync</span><button class="hud-link" data-action="sync-timetable">SYNC NOW</button></div>'}
        </section>

        <!-- LOWER LEFT: 03 // EXECUTION TRACKS -->
        <section class="hud-bracket">
          <div class="hud-head">
            <span>03 // EXECUTION TRACKS</span>
            <button class="hud-link" data-action="open-python-course">PYTHON &rarr;</button>
          </div>
          ${b?`
            <div class="hud-title">${o(b.name)}</div>
            <div class="hud-line"><span>Phase</span><strong>${o(b.currentPhase||"Active")}</strong></div>
            <div class="hud-line"><span>Progress</span><span class="mono">${b.doneTasks}/${b.openTasks+b.doneTasks} completed &middot; Self-paced</span></div>
            ${_(b.doneTasks,b.openTasks+b.doneTasks,11,{tone:"blue"})}
            ${g?`<div class="hud-line" style="margin-top:4px;"><span>POLARIS OS</span><span class="mono">${o(g.currentPhase||g.status)}</span></div>`:""}`:'<div class="hud-title">No active tracks</div>'}
        </section>

        <!-- LOWER RIGHT: 04 // COMPETENCY & MEMORY -->
        <section class="hud-bracket align-right">
          <div class="hud-head">
            <span>04 // COMPETENCY &amp; MEMORY</span>
            <button class="hud-link" data-action="go-school-results">RADAR &rarr;</button>
          </div>
          <div class="hud-title">${k?`${o(k.code)} Signal`:"Study Dojo"}</div>
          ${i?`<div class="hud-line"><strong style="color:var(--ok);">${o(i.comp)} ${o(i.score)}</strong><span>${o(i.level)}</span></div>`:""}
          ${m?`<div class="hud-line"><strong style="color:var(--crimson);">${o(m.comp)} ${o(m.score)}</strong><span>${o(m.level)}</span></div>`:""}
          ${f.length>0?`<div class="hud-line"><strong style="color:var(--warn);">In Repair (${C})</strong><span>${o(f[0].topic.slice(0,34))}${f[0].topic.length>34?"\u2026":""}</span></div>`:`<div class="hud-line"><strong class="mono">${n.studySnapshot.verified}/${n.studySnapshot.total}</strong><span>Study Dojo Verified</span></div>`}
          <div class="hud-line">
            <span class="mono">${N} docs &middot; ${n.counts.notes} notes</span>
            <span class="mono">${o(a.modeLabel||"LOCAL")}</span>
          </div>
        </section>
      </div>

      <!-- POLARIS COMMAND INTERFACE -->
      <div class="cmd-dock-wrap">
        ${t.cmdResults?`<div class="cmd-results-tray">
                <div class="band-header">
                  <span class="band-kicker">SEARCH // "${o(t.cmdResults.query)}"</span>
                  <button class="hud-link" data-action="close-cmd-results">CLOSE [ESC]</button>
                </div>
                ${t.cmdResults.docs.length===0&&t.cmdResults.notes.length===0?'<div class="band-meta">No matching school documents or Knowledge Vault notes.</div>':`
                  ${t.cmdResults.notes.map(w=>`<div class="hud-line"><strong>[NOTE] ${o(w.title)}</strong><button class="hud-link" data-action="go-tab" data-tab="vault">OPEN VAULT</button></div>`).join("")}
                  ${t.cmdResults.docs.map(w=>`<div class="hud-line">
                        <span><strong>[${o(w.courseBlock)}]</strong> ${o(w.tocTitle||w.filename)}</span>
                        ${a.canOpenFile?`<button class="hud-link" data-action="open-file" data-doc-id="${o(w.id)}" data-path="${o(w.absPath)}">OPEN</button>`:`<span class="mono">${o(w.rootName)}</span>`}
                      </div>`).join("")}`}
              </div>`:""}
        <div class="cmd-bar">
          <span class="cmd-prefix">${a.canMessageAlie?"ALIE>":"CMD>"}</span>
          <input id="home-cmd-input" type="text" placeholder="${o(T)}" value="${o(t.cmdInput)}" />
          <span class="cmd-kbd" title="Press / to focus">/</span>
          <button class="btn btn-sm btn-primary" data-action="run-cmd">Execute</button>
        </div>
        <div class="cmd-chips">
          ${a.canMessageAlie?`<button class="cmd-chip is-emphasis" data-action="ask-next-prep">${v("target",{size:11})} Volgende Les Voorbereiden</button>`:""}
          ${a.canMessageAlie?`<button class="cmd-chip is-emphasis" data-action="ask-briefing">${v("spark",{size:11})} Dagelijkse Briefing</button>`:""}
          <button class="cmd-chip" data-action="sync-timetable">${v("sync",{size:11})} Sync Timetable</button>
          <button class="cmd-chip" data-action="go-school-results">${v("award",{size:11})} KM1\u2013KM5 Radar</button>
          <button class="cmd-chip" data-action="open-python-course">${v("book",{size:11})} Python M0\u2013M10</button>
          <button class="cmd-chip" data-action="go-tab" data-tab="vault">${v("vault",{size:11})} Study Dojo</button>
        </div>
      </div>
    </div>
  `}function Te({state:t,bridge:a}){let u=t.projects.map(s=>`<option value="${o(s.id)}">${o(s.name)}</option>`).join(""),n=t.tasks.filter(s=>s.status!=="done").length,e=t.tasks.filter(s=>s.status==="in_progress").length,y=t.projects.filter(s=>!!s.blocker).length;return`
    <div class="monolith-page">
      <div class="workspace-summary-bar">
        <div class="summary-stats">
          <span class="summary-stat is-blue">ACTIVE TRACKS: <strong>${t.projects.length}</strong></span>
          <span class="summary-stat">QUEUED TASKS: <strong>${n}</strong></span>
          <span class="summary-stat ${e>0?"is-ok":""}">IN FOCUS: <strong>${e}</strong></span>
          <span class="summary-stat ${y>0?"is-crimson":""}">BLOCKERS: <strong>${y}</strong></span>
        </div>
      </div>

      <div class="mono-split left-narrow">
        <section class="mono-col">
          <div class="band-header">
            <span class="band-kicker">${v("projects",{size:14})} 02.A // ACTIVE TRACKS (${t.projects.length})</span>
            <button class="btn btn-sm" data-action="discover-projects">Discover</button>
          </div>

          ${t.projects.length===0?'<div class="empty-hairline">No projects tracked yet. Click Discover to scan workspace folders.</div>':t.projects.map(s=>{let p=s.openTasks+s.doneTasks,b=t.editingProjectId===s.id,g=t.decisionProjectId===s.id;return`
              <div class="track-block ${s.blocker?"has-blocker":""}">
                <div class="band-header">
                  <div class="stream-title">
                    <span>${o(s.name)}</span>
                    <span class="tag ${s.priority==="P1"?"tag-crimson":"tag-info"}">${o(s.priority)}</span>
                    <span class="tag">${o(s.status)}</span>
                  </div>
                  <div class="stream-actions">
                    <button class="btn btn-sm" data-action="toggle-edit-project" data-id="${o(s.id)}">${b?"Close":"Edit"}</button>
                    <button class="btn btn-sm btn-blue" data-action="toggle-decision-form" data-id="${o(s.id)}">+ Decision</button>
                    ${a.canAttachContext?`<button class="btn btn-sm" data-action="attach-project" data-id="${o(s.id)}" title="Attach to ALIE">${v("attach",{size:12})}</button>`:""}
                  </div>
                </div>
                <div class="stream-sub">
                  ${s.currentPhase?`<span>${o(s.currentPhase)}</span>`:""}
                  <span class="mono">${s.doneTasks}/${p} DONE</span>
                  <span class="mono">${s.decisions.length} DECISIONS</span>
                </div>
                ${p>0?_(s.doneTasks,p,11,{tone:"blue"}):""}
                ${s.nextStep?`<div class="next-callout"><strong>Next:</strong> ${o(s.nextStep)}</div>`:""}
                ${s.blocker?`<div class="alert-strip danger" style="padding:7px 10px;border:1px solid var(--crimson-line);"><span><strong>Blocker:</strong> ${o(s.blocker)}</span></div>`:""}
                ${s.docs.length>0&&(a.canOpenLocalPath??a.canOpenFile)?`<div class="form-row">
                        <span class="band-meta">DOCS:</span>
                        ${s.docs.slice(0,4).map(k=>`<button class="btn btn-sm btn-ghost" data-action="open-file" data-path="${o(k)}">${v("file",{size:11})} ${o(k.split(/[\\/]/).pop())}</button>`).join("")}
                      </div>`:""}
                ${s.decisions.length>0?`<div class="band-meta" style="font-family:var(--font-sans);color:var(--silver);"><strong style="color:var(--text);">Decision:</strong> ${o(s.decisions[0].decision)}</div>`:""}
                ${g?`<div class="form-row" style="flex-direction:column;align-items:stretch;padding-top:6px;">
                        <input id="dec-title-${o(s.id)}" type="text" placeholder="Decision made..." />
                        <input id="dec-why-${o(s.id)}" type="text" placeholder="Rationale..." />
                        <div class="form-row">
                          <button class="btn btn-sm btn-primary" data-action="save-decision" data-id="${o(s.id)}">Record Decision</button>
                        </div>
                      </div>`:""}
                ${b?`<div style="display:flex;flex-direction:column;gap:8px;padding-top:8px;border-top:1px solid var(--line-faint);">
                        <div class="form-row">
                          <select id="ep-status-${o(s.id)}">
                            ${["active","planned","paused","completed","archived"].map(k=>`<option value="${k}" ${s.status===k?"selected":""}>${k}</option>`).join("")}
                          </select>
                          <select id="ep-priority-${o(s.id)}">
                            ${["P1","P2","P3"].map(k=>`<option value="${k}" ${s.priority===k?"selected":""}>${k}</option>`).join("")}
                          </select>
                          <input id="ep-phase-${o(s.id)}" class="grow" type="text" placeholder="Phase" value="${o(s.currentPhase)}" />
                        </div>
                        <input id="ep-next-${o(s.id)}" type="text" placeholder="Next concrete step" value="${o(s.nextStep)}" />
                        <input id="ep-blocker-${o(s.id)}" type="text" placeholder="Blocker (empty if none)" value="${o(s.blocker)}" />
                        <div class="form-row" style="justify-content:space-between;">
                          <button class="btn btn-sm btn-primary" data-action="save-project" data-id="${o(s.id)}">Save</button>
                          <button class="btn btn-sm btn-danger" data-action="confirm-delete-project" data-id="${o(s.id)}" data-name="${o(s.name)}">Remove</button>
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
                ${t.projects.map(s=>`<option value="${o(s.id)}" ${t.taskFilter.projectId===s.id?"selected":""}>${o(s.name)}</option>`).join("")}
              </select>
              <label class="band-meta" style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;">
                <input id="toggle-done-tasks" type="checkbox" ${t.taskFilter.includeDone?"checked":""} /> DONE
              </label>
            </div>
          </div>

          <div class="form-row">
            <input id="new-task-title" class="grow" type="text" placeholder="Add a concrete task or study milestone..." />
            <select id="new-task-priority" aria-label="Priority"><option value="P1">P1</option><option value="P2" selected>P2</option><option value="P3">P3</option></select>
            <select id="new-task-project" aria-label="Project"><option value="">No project</option>${u}</select>
          </div>
          <div class="form-row">
            <input id="new-task-due" type="date" aria-label="Optional due date" />
            <select id="new-task-recur" aria-label="Recurrence"><option value="">One-off</option><option value="daily">Daily</option><option value="weekdays">Weekdays</option><option value="weekly">Weekly</option></select>
            <button class="btn btn-primary" data-action="add-task">${v("plus",{size:13})} Queue Task</button>
          </div>

          <div class="stream-list">
            ${t.tasks.length===0?'<div class="empty-hairline">No tasks in this filter.</div>':t.tasks.map(s=>`
                <div class="stream-row ${s.status==="in_progress"?"is-focus":""}">
                  <div class="stream-main">
                    <div class="stream-title" style="${s.status==="done"?"text-decoration:line-through;opacity:0.55;":""}">
                      <span class="tag ${s.priority==="P1"?"tag-crimson":s.priority==="P2"?"tag-info":""}">${o(s.priority)}</span>
                      ${s.status==="in_progress"?'<span class="tag tag-warn">Working On</span>':""}
                      ${s.status==="blocked"?'<span class="tag tag-danger">Blocked</span>':""}
                      <span>${o(s.title)}</span>
                    </div>
                    <div class="stream-sub">
                      <span class="mono">${o(s.dueIso?D(s.dueIso):s.deadlineLabel||"Self-paced")}</span>
                      ${s.projectId?`<span class="tag">${o(s.projectId)}</span>`:""}
                      ${s.recurrenceRule?`<span class="tag">Recurs: ${o(s.recurrenceRule)}</span>`:""}
                    </div>
                    ${s.notes?`<div class="band-meta" style="margin-top:4px;font-family:var(--font-sans);">${o(s.notes.slice(0,150))}${s.notes.length>150?"\u2026":""}</div>`:""}
                  </div>
                  <div class="stream-actions">
                    ${s.status!=="done"?`<button class="btn btn-sm btn-blue" data-action="toggle-task-focus" data-id="${s.id}" data-status="${o(s.status)}" title="${s.status==="in_progress"?"Return to todo":"Mark as working on"}">${v("play",{size:11})} ${s.status==="in_progress"?"Pause":"Focus"}</button>`:""}
                    ${s.status!=="done"?`<button class="btn btn-sm btn-crimson" data-action="complete-task" data-id="${s.id}">${v("check",{size:12})} Done</button>`:""}
                    <button class="btn btn-sm btn-ghost" data-action="confirm-delete-task" data-id="${s.id}" data-title="${o(s.title)}" aria-label="Delete task">${v("trash",{size:13})}</button>
                  </div>
                </div>`).join("")}
          </div>
        </section>
      </div>
    </div>
  `}function xe({state:t,bridge:a}){let u=t.tasks.filter(i=>i.source==="brightspace_html"||i.source==="windesheim_results"),n=t.showCompletedDeadlines?u:u.filter(i=>i.status!=="done"),e=u.filter(i=>i.status==="done").length,y=t.schoolResults.filter(i=>i.category==="kennismeting"),s=y.find(i=>i.code===t.selectedKmCode)||y[y.length-1]||null,p=y[y.length-1]||null,b=t.schoolResults.filter(i=>i.category==="datapunt"&&(!t.resultsBlockFilter||i.courseBlock===t.resultsBlockFilter)),g=[...new Set(t.schoolResults.filter(i=>i.category==="datapunt").map(i=>i.courseBlock))],k=(t.schoolDocs.blocks||[]).map(i=>`<option value="${o(i.courseBlock)}" ${t.schoolFilter.courseBlock===i.courseBlock?"selected":""}>${o(i.courseBlock)} (${i.count})</option>`).join(""),h="";if(t.schoolSubTab==="schedule")h=`
      <div class="mono-split">
        <section class="mono-col">
          <div class="band-header">
            <span class="band-kicker">${v("calendar",{size:14})} 01.A // SCHEDULE VECTOR (60D)</span>
            <div class="stream-actions">
              <label class="band-meta" style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;">
                <input id="toggle-holidays" type="checkbox" ${t.showHolidays?"checked":""} /> HOLIDAYS
              </label>
              <button class="btn btn-sm btn-primary" data-action="sync-timetable" ${t.syncing?"disabled":""}>${v("sync",{size:12})} Sync</button>
            </div>
          </div>
          <div class="stream-list">
            ${t.schedule.length===0?'<div class="empty-hairline">No upcoming sessions cached. Click Sync to fetch your latest Windesheim schedule.</div>':t.schedule.map(i=>{let m=Z(i.startIso,i.endIso,i.isAllDay),f=/kennismeting|datapunt/i.test(i.summary);return`
                <div class="stream-row ${f?"is-focus":""}" style="flex-direction:column;">
                  <div class="sched-row">
                    <div class="sched-time">
                      <div class="sched-day">${o(m.day)}</div>
                      <div>${o(m.time)}</div>
                    </div>
                    <div class="stream-main">
                      <div class="stream-title">
                        ${f?'<span class="tag tag-crimson">ASSESSMENT</span>':""}
                        <span>${o(i.summary)}</span>
                      </div>
                      <div class="stream-sub">
                        ${i.location?`<span class="mono">${v("pin",{size:11})} ${o(i.location)}</span>`:""}
                        ${i.teacher?`<span>${o(i.teacher)}</span>`:""}
                      </div>
                      ${i.userPrepNotes?`<div class="next-callout" style="margin-top:6px;"><strong>Prep:</strong> ${o(i.userPrepNotes)}</div>`:""}
                    </div>
                    <div class="stream-actions">
                      <button class="btn btn-sm" data-action="edit-prep" data-uid="${o(i.uid)}">${t.editingEventUid===i.uid?"Close":"Note"}</button>
                      ${a.canMessageAlie?`<button class="btn btn-sm btn-blue" data-action="ask-prep" data-topic="${o(i.summary)}" data-when="${o(`${m.day} ${m.time}`)}" data-loc="${o(i.location||"")}" data-notes="${o(i.userPrepNotes||"")}">Voorbereiden</button>`:""}
                      ${a.canMessageAlie?`<button class="btn btn-sm btn-crimson" data-action="ask-dojo" data-topic="${o(i.summary)}">Dojo</button>`:""}
                    </div>
                  </div>
                  ${t.editingEventUid===i.uid?`<div class="form-row" style="width:100%;margin-top:8px;">
                          <input id="prep-note-input" class="grow" type="text" placeholder="Class preparation notes..." value="${o(i.userPrepNotes)}" />
                          <button class="btn btn-sm btn-primary" data-action="save-prep" data-uid="${o(i.uid)}">Save</button>
                        </div>`:""}
                </div>`}).join("")}
          </div>
        </section>

        <section class="mono-col">
          <div class="band-header">
            <span class="band-kicker is-crimson">${v("target",{size:14})} 01.B // DATAPUNTEN (${n.length} SHOWN &middot; ${e} DONE)</span>
            <div class="stream-actions">
              <label class="band-meta" style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;">
                <input id="toggle-done-deadlines" type="checkbox" ${t.showCompletedDeadlines?"checked":""} /> DONE
              </label>
              <button class="btn btn-sm" data-action="scan-school">Re-Scan</button>
            </div>
          </div>
          <div class="stream-list">
            ${n.length===0?'<div class="empty-hairline">No active Datapunten queued. Toggle DONE to view completed deliverables.</div>':n.map(i=>`
                <div class="stream-row ${i.status==="in_progress"?"is-focus":""}">
                  <div class="stream-main">
                    <div class="stream-title">
                      <span class="tag ${i.status==="done"?"tag-ok":i.status==="in_progress"?"tag-warn":"tag-info"}">${o(i.status==="in_progress"?"Working On":i.status)}</span>
                      <span>${o(i.title)}</span>
                    </div>
                    <div class="stream-sub">
                      <span>${o(i.courseBlock)}</span>
                      <span class="mono">${o(i.dueIso?D(i.dueIso):i.deadlineLabel||"In class")}</span>
                    </div>
                    ${i.notes?`<div class="band-meta" style="margin-top:4px;font-family:var(--font-sans);">${o(i.notes.slice(0,160))}${i.notes.length>160?"\u2026":""}</div>`:""}
                  </div>
                  <div class="stream-actions">
                    ${i.status!=="done"?`<button class="btn btn-sm btn-blue" data-action="toggle-task-focus" data-id="${i.id}" data-status="${o(i.status)}">${i.status==="in_progress"?"Pause":"Focus"}</button>`:""}
                    ${i.status!=="done"?`<button class="btn btn-sm btn-crimson" data-action="complete-task" data-id="${i.id}">${v("check",{size:12})} Done</button>`:""}
                  </div>
                </div>`).join("")}
          </div>
        </section>
      </div>
    `;else if(t.schoolSubTab==="results"){let i=["Analyseren","Adviseren","Ontwerpen","Realiseren","Manage & Control"];h=`
      <section class="mono-band">
        <div class="band-header">
          <span class="band-kicker">${v("award",{size:14})} 01.B // COMPETENCY RADAR &amp; KENNISMETING MATRIX</span>
          <div class="km-selector" role="group" aria-label="Select Kennismeting for radar">
            ${y.map(m=>`<button class="km-btn ${s?.code===m.code?"active":""}" data-action="select-km" data-code="${o(m.code)}">${o(m.code)}</button>`).join("")}
          </div>
        </div>

        <div class="radar-shell">
          <div class="radar-frame">
            ${Ae(s)}
            ${s?.notes?`<div class="band-meta" style="text-align:center;font-family:var(--font-sans);margin-top:6px;">${o(s.notes)}</div>`:""}
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Test</th>${i.map(m=>`<th>${o(m)}</th>`).join("")}</tr></thead>
              <tbody>
                ${y.length===0?'<tr><td colspan="6"><div class="empty-hairline">No Kennismeting records stored yet.</div></td></tr>':y.map(m=>`
                  <tr class="${s?.code===m.code?"is-selected":""}">
                    <td class="mono"><strong>${o(m.code)}</strong></td>
                    ${i.map(f=>{let C=m.scores[f];return C?`<td><span class="tag ${X(C.level)}" title="${o(C.level)}">${o(C.score)}</span></td>`:'<td class="band-meta">\u2014</td>'}).join("")}
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section class="mono-band">
        <div class="band-header">
          <span class="band-kicker">${v("target",{size:14})} DATAPUNTEN ASSESSMENT LEDGER (${b.length})</span>
          <select id="results-block-filter" aria-label="Filter results by block">
            <option value="">All course blocks</option>
            ${g.map(m=>`<option value="${o(m)}" ${t.resultsBlockFilter===m?"selected":""}>${o(m)}</option>`).join("")}
          </select>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Code</th><th>Block</th><th>Status</th><th>Criteria Breakdown</th></tr></thead>
            <tbody>
              ${b.length===0?'<tr><td colspan="4"><div class="empty-hairline">No Datapunt results match this filter.</div></td></tr>':b.map(m=>`
                <tr>
                  <td><strong class="mono">${o(m.code)}</strong><div class="band-meta" style="font-family:var(--font-sans);">${o(m.title)}</div></td>
                  <td>${o(m.courseBlock)}</td>
                  <td><span class="tag ${X(m.overallStatus)}">${o(m.overallStatus)}</span></td>
                  <td style="color:var(--silver);">${o(m.notes)}</td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </section>
    `}else h=`
      <section class="mono-band">
        <div class="band-header">
          <span class="band-kicker">${v("file",{size:14})} 01.C // SCHOOL DOCUMENT ARCHIVE (${t.schoolDocs.totalCount} FILES, READ-ONLY)</span>
          <button class="btn btn-sm" data-action="scan-school">${v("sync",{size:12})} Re-Scan Exports</button>
        </div>
        <div class="form-row">
          <input id="school-search-input" class="grow" type="text" placeholder="Search DP23, MQTT, ESP32, SQL, Reader..." value="${o(t.schoolFilter.query)}" />
          <select id="school-block-select" aria-label="Filter docs by block">
            <option value="">All course blocks</option>
            ${k}
          </select>
          <button class="btn btn-primary" data-action="filter-school">${v("search",{size:13})} Search</button>
        </div>
        ${(t.schoolDocs.blocks||[]).length>0?`<div class="chip-row" aria-label="Quick course block filters">
                <button class="filter-chip ${t.schoolFilter.courseBlock?"":"active"}" data-action="pick-school-block" data-block="">All (${t.schoolDocs.totalCount})</button>
                ${t.schoolDocs.blocks.slice(0,8).map(i=>`<button class="filter-chip ${t.schoolFilter.courseBlock===i.courseBlock?"active":""}" data-action="pick-school-block" data-block="${o(i.courseBlock)}">${o(i.courseBlock)} (${i.count})</button>`).join("")}
              </div>`:""}
        <div class="table-wrap">
          <table>
            <thead><tr><th>Document</th><th>Block &amp; Tags</th><th>Root</th>${a.canOpenFile||a.canMessageAlie?"<th>Actions</th>":""}</tr></thead>
            <tbody>
              ${(t.schoolDocs.documents||[]).length===0?'<tr><td colspan="4"><div class="empty-hairline">No matching documents found.</div></td></tr>':t.schoolDocs.documents.map(i=>`
                  <tr>
                    <td>
                      <div class="stream-title">
                        <span class="tag tag-info">${o((i.ext||"").replace(".","").toUpperCase()||"FILE")}</span>
                        <span>${o(i.tocTitle||i.filename)}</span>
                        ${i.isDuplicateContent?'<span class="tag">DUP</span>':""}
                      </div>
                      <div class="band-meta" style="margin-top:2px;">${o(i.relPath)}</div>
                    </td>
                    <td>${o(i.courseBlock)}${i.inferredTag?`<div class="band-meta">${o(i.inferredTag)}</div>`:""}</td>
                    <td class="band-meta">${o(i.rootName)}</td>
                    ${a.canOpenFile||a.canMessageAlie?`<td><div class="stream-actions">
                            ${a.canOpenFile?`<button class="btn btn-sm btn-blue" data-action="open-file" data-doc-id="${o(i.id)}" data-path="${o(i.absPath)}">Open</button>`:""}
                            ${a.canMessageAlie?`<button class="btn btn-sm btn-crimson" data-action="ask-dojo" data-topic="${o(i.tocTitle||i.filename)}">Dojo</button>`:""}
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
          <span class="summary-stat is-ok">DATAPUNTEN DONE: <strong>${e}/${u.length}</strong></span>
          ${p?`<span class="summary-stat">LATEST KM: <strong>${o(p.code)} (${o(p.overallStatus||"recorded")})</strong></span>`:""}
          <span class="summary-stat">INDEXED DOCS: <strong>${t.schoolDocs.totalCount}</strong></span>
        </div>
      </div>
      ${h}
    </div>
  `}function Ce({state:t,bridge:a}){let u=t.syncStatus;if(!u)return'<div class="mono-band"><div class="empty-hairline">Loading system telemetry...</div></div>';let n=t.serverVitals,e=t.syncthingInfo?.syncthing||null,y=t.syncthingInfo?.drop||null,s=n&&n.memory.totalBytes>0?Math.round(n.memory.usedBytes/n.memory.totalBytes*100):0,p=n?.disk?.totalBytes?Math.round(n.disk.usedBytes/n.disk.totalBytes*100):0,b=g=>`<span class="tag ${g==="active"?"tag-ok":g==="n/a"?"":"tag-danger"}">${o(g)}</span>`;return`
    <div class="monolith-page">
      <div class="mono-split even" style="border-bottom:1px solid var(--line);">
        <section class="mono-col">
          <div class="band-header">
            <span class="band-kicker">${v("shield",{size:14})} 04.A // SIGNAL &amp; TIMETABLE SECRET</span>
            <span class="tag ${u.timetableSecret?.configured?"tag-ok":"tag-warn"}">${u.timetableSecret?.configured?"Configured":"Unconfigured"}</span>
          </div>
          <canvas id="telemetryWaveform" class="waveform-canvas" aria-hidden="true"></canvas>
          <div class="band-meta" style="font-family:var(--font-sans);">
            Stored strictly in owner-only <code>secrets.json</code> (excluded from Git, backups, and LLM prompts).
            ${u.timetableSecret?.maskedUrl?`<div class="mono" style="margin-top:6px;color:var(--text);word-break:break-all;">${o(u.timetableSecret.maskedUrl)}</div>`:""}
          </div>
          <div class="form-row">
            <input id="secret-ical-url" class="grow" type="password" placeholder="Update Windesheim HTTPS iCal URL..." />
            <button class="btn btn-primary" data-action="save-ical-url">Save Secret</button>
          </div>
          <div class="form-row">
            <button class="btn btn-blue" data-action="sync-timetable" ${t.syncing?"disabled":""}>${v("sync",{size:12})} Sync Timetable</button>
            <button class="btn" data-action="scan-school">${v("file",{size:12})} Scan School Docs</button>
            ${a.canLogout?`<button class="btn btn-danger" data-action="logout">${v("logout",{size:12})} Sign Out</button>`:""}
          </div>
        </section>

        <section class="mono-col">
          <div class="band-header">
            <span class="band-kicker">${v("backup",{size:14})} 04.B // VERIFIED BACKUPS &amp; SNAPSHOTS</span>
            <span class="band-meta">${(u.backups||[]).length} RETAINED</span>
          </div>
          <div class="band-meta" style="font-family:var(--font-sans);">
            Online SQLite snapshots pass <code>PRAGMA integrity_check</code> and strictly exclude <code>secrets.json</code>.
          </div>
          <div class="form-row">
            <button class="btn btn-primary" data-action="create-backup">${v("backup",{size:12})} Create Backup</button>
            <button class="btn btn-blue" data-action="export-snapshot">${v("export",{size:12})} Export JSON + MD</button>
          </div>
          <div class="stream-list">
            ${(u.backups||[]).length===0?'<div class="empty-hairline">No backups created yet.</div>':u.backups.slice(0,5).map(g=>`
                <div class="stream-row">
                  <div class="stream-main">
                    <div class="stream-title mono" style="font-size:11.5px;">${o(g.filename)}</div>
                    <div class="stream-sub"><span>${(g.sizeBytes/1024).toFixed(1)} KB</span><span class="mono">${o(D(g.createdAt))}</span></div>
                  </div>
                  <span class="tag tag-ok">Verified</span>
                </div>`).join("")}
          </div>
        </section>
      </div>

      ${n?`
      <section class="mono-band">
        <div class="band-header">
          <span class="band-kicker">${v("server",{size:14})} 04.C // LIVE FLEET VITALS (${o(n.hostname)})</span>
          <div class="stream-actions">
            <span class="band-meta">${o(n.osName)} &middot; NODE ${o(n.nodeVersion)} &middot; UP ${o(we(n.uptimeSeconds))}</span>
            <button class="btn btn-sm" data-action="refresh">${v("sync",{size:11})} Refresh</button>
          </div>
        </div>
        <div class="vitals-grid">
          <div class="vitals-card">
            <div class="hud-line" style="border-top:none;padding-top:0;">
              <span>Memory Allocation</span>
              <strong class="mono">${J(n.memory.usedBytes)} / ${J(n.memory.totalBytes)} GiB (${s}%)</strong>
            </div>
            ${ce(s)}
            ${n.disk?`
            <div class="hud-line" style="margin-top:6px;">
              <span>Storage (Data Volume)</span>
              <strong class="mono">${J(n.disk.freeBytes)} GiB free / ${J(n.disk.totalBytes)} GiB (${p}%)</strong>
            </div>
            ${ce(p)}`:""}
            <div class="hud-line" style="margin-top:6px;">
              <span>CPU Load (1m / 5m / 15m)</span>
              <strong class="mono">${n.loadAvg.join(" / ")} (${n.cpuCount} threads)</strong>
            </div>
          </div>

          <div class="vitals-card">
            <div class="band-meta">SYSTEMD SERVICE HEALTH</div>
            ${n.services?`
            <div class="hud-line"><span>polaris-web.service</span>${b(n.services.polarisWeb)}</div>
            <div class="hud-line"><span>syncthing.service</span>${b(n.services.syncthing)}</div>
            <div class="hud-line"><span>antigravity-cli-daemon</span>${b(n.services.alieDaemon)}</div>`:'<div class="hud-line"><span>Linux systemd unit checks</span><span class="band-meta">Reported when running on Debian server host</span></div>'}
            <div class="hud-line"><span>Captured</span><span class="mono">${o(D(n.capturedAt))}</span></div>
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
          <span class="band-kicker">${v("export",{size:14})} 04.D // SYNCTHING DROP (${(y?.files||[]).length} FILES)</span>
          <span class="band-meta mono">${o(y?.dropDir||"POLARIS-Drop")}</span>
        </div>
        ${e?.configured&&e?.reachable?`<div class="form-row">${(e.peers||[]).map(g=>`<span class="tag ${g.connected?"tag-ok":"tag-warn"}">${o(g.name)}: ${g.connected?"ONLINE":"OFFLINE"}</span>`).join("")||'<span class="band-meta">No peers paired yet.</span>'}</div>`:'<div class="band-meta" style="font-family:var(--font-sans);">Use <code>polaris_transfer_file</code> on your desktop to safely copy documents into <code>POLARIS-Drop</code> for Syncthing transfer.</div>'}
        <div class="stream-list">
          ${(y?.files||[]).length===0?'<div class="empty-hairline">No files staged in POLARIS-Drop right now.</div>':y.files.map(g=>`
                <div class="stream-row">
                  <div class="stream-main">
                    <div class="stream-title mono" style="font-size:11.5px;">${o(g.relPath)}</div>
                    <div class="stream-sub"><span>${(g.sizeBytes/1024).toFixed(1)} KB</span><span class="mono">${o(D(g.modifiedAt))}</span></div>
                  </div>
                  <span class="tag tag-info">Staged</span>
                </div>`).join("")}
        </div>
      </section>`:""}

      <section class="mono-band">
        <div class="band-header">
          <span class="band-kicker">${v("sync",{size:14})} 04.E // SYNCHRONIZATION AUDIT LEDGER</span>
          <span class="band-meta">${(u.recentRuns||[]).length} RECORDED RUNS</span>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Source</th><th>Status</th><th>Delta (+ / ~ / -)</th><th>Finished</th><th>Detail</th></tr></thead>
            <tbody>
              ${(u.recentRuns||[]).length===0?'<tr><td colspan="5"><div class="empty-hairline">No synchronization runs logged yet.</div></td></tr>':u.recentRuns.map(g=>`
                  <tr>
                    <td class="mono"><strong>${o(g.source)}</strong></td>
                    <td><span class="tag ${X(g.status)}">${o(g.status)}</span></td>
                    <td class="mono">+${g.addedCount} / ~${g.updatedCount} / -${g.removedCount}</td>
                    <td class="mono">${o(D(g.finishedAt))}</td>
                    <td style="color:var(--silver);">${o(g.errorMessage||(g.httpStatus?`HTTP ${g.httpStatus}`:"OK"))}</td>
                  </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  `}function Me({state:t,bridge:a}){let u=[{key:"In Repair",label:"IN REPAIR // PRIORITY FOCUS",cls:"tag-warn"},{key:"Blind Spots",label:"BLIND SPOTS // QUEUED",cls:"tag-danger"},{key:"Verified",label:"VERIFIED MASTERY",cls:"tag-ok"}],n=t.mastery.filter(s=>s.state==="Verified").length,e=t.mastery.filter(s=>s.state==="In Repair").length,y=t.editingNoteId&&t.notes.find(s=>s.id===t.editingNoteId)||null;return`
    <div class="monolith-page">
      <div class="workspace-summary-bar">
        <div class="summary-stats">
          <span class="summary-stat is-blue">VAULT NOTES: <strong>${t.notes.length}</strong></span>
          <span class="summary-stat is-ok">VERIFIED MASTERY: <strong>${n}/${t.mastery.length}</strong></span>
          <span class="summary-stat ${e>0?"is-crimson":""}">IN REPAIR: <strong>${e}</strong></span>
          ${t.noteTag?`<span class="summary-stat is-blue">TAG FILTER: <strong>#${o(t.noteTag)}</strong> <button class="hud-link" data-action="clear-note-tag">[CLEAR]</button></span>`:""}
        </div>
      </div>

      <div class="mono-split even">
        <section class="mono-col">
          <div class="band-header">
            <span class="band-kicker">${v("vault",{size:14})} 03.A // KNOWLEDGE VAULT (${t.notes.length})</span>
            <button class="btn btn-sm btn-primary" data-action="toggle-note-composer">${t.showNoteComposer?"Close":"+ New Entry"}</button>
          </div>
          <div class="form-row">
            <input id="vault-search" class="grow" type="text" placeholder="FTS5 full-text search across notes..." value="${o(t.noteQuery)}" />
            <button class="btn btn-blue" data-action="search-notes">${v("search",{size:13})} Search</button>
          </div>
          ${t.showNoteComposer?`<div class="track-block" style="border-left:2px solid var(--blue);">
                  <div class="band-meta">${y?`EDITING NOTE #${y.id}`:"NEW KNOWLEDGE ENTRY"}</div>
                  <div class="form-row">
                    <input id="note-title" class="grow" type="text" placeholder="Note title..." value="${o(y?.title||"")}" />
                    <input id="note-tags" type="text" placeholder="tags (comma-separated)" value="${o((y?.tags||[]).join(", "))}" />
                  </div>
                  <textarea id="note-body" placeholder="Markdown notes, troubleshooting discoveries, architecture summaries...">${o(y?.bodyMd||"")}</textarea>
                  <div class="form-row">
                    <button class="btn btn-sm btn-primary" data-action="add-note">${y?"Update Entry":"Save Entry"}</button>
                    ${y?'<button class="btn btn-sm btn-ghost" data-action="cancel-note-edit">Cancel</button>':""}
                  </div>
                </div>`:""}
          <div class="stream-list">
            ${t.notes.length===0?'<div class="empty-hairline">No knowledge entries match this query.</div>':t.notes.map(s=>{let p=t.expandedNoteIds.has(s.id),b=(s.bodyMd||"").length>320,g=p||!b?s.bodyMd:`${s.bodyMd.slice(0,320)}\u2026`;return`
                <div class="stream-row" style="flex-direction:column;">
                  <div class="band-header" style="width:100%;">
                    <div class="stream-title">${o(s.title)}</div>
                    <div class="stream-actions">
                      ${b?`<button class="btn btn-sm btn-ghost" data-action="toggle-note-expand" data-id="${s.id}">${p?"Collapse":"Read Full"}</button>`:""}
                      <button class="btn btn-sm btn-ghost" data-action="edit-note" data-id="${s.id}" aria-label="Edit note">${v("edit",{size:12})}</button>
                      ${a.canAttachContext?`<button class="btn btn-sm" data-action="attach-note" data-id="${s.id}" title="Attach to ALIE">${v("attach",{size:12})}</button>`:""}
                      <button class="btn btn-sm btn-ghost" data-action="confirm-delete-note" data-id="${s.id}" data-title="${o(s.title)}" aria-label="Delete note">${v("trash",{size:13})}</button>
                    </div>
                  </div>
                  <div class="stream-sub">
                    ${(s.tags||[]).map(k=>`<button class="tag tag-btn" data-action="filter-note-tag" data-tag="${o(k)}">#${o(k)}</button>`).join("")}
                    <span class="mono">${o(D(s.updatedAt))}</span>
                  </div>
                  <div class="note-body alie-md">${q(g)}</div>
                </div>`}).join("")}
          </div>
        </section>

        <section class="mono-col">
          <div class="band-header">
            <span class="band-kicker is-crimson">${v("spark",{size:14})} 03.B // STUDY DOJO MASTERY (${n}/${t.mastery.length})</span>
            <button class="btn btn-sm btn-blue" data-action="toggle-mastery-form">${t.showMasteryForm?"Close":"+ Track Topic"}</button>
          </div>
          ${_(n,t.mastery.length,Math.min(t.mastery.length||9,12),{tone:"ok"})}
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
          ${u.map(s=>{let p=t.mastery.filter(b=>b.state===s.key);return p.length===0?"":`
                <div style="display:flex;flex-direction:column;gap:4px;">
                  <div class="band-meta" style="margin-bottom:4px;">${o(s.label)} (${p.length})</div>
                  <div class="stream-list">
                    ${p.map(b=>`
                      <div class="stream-row">
                        <div class="stream-main">
                          <div class="stream-title"><span class="tag ${s.cls}">${o(b.state)}</span> ${o(b.topic)}</div>
                          <div class="stream-sub">
                            ${b.course?`<span>${o(b.course)}</span>`:""}
                            ${b.evidenceNotes?`<span>${o(b.evidenceNotes)}</span>`:""}
                          </div>
                        </div>
                        ${a.canMessageAlie?`<button class="btn btn-sm btn-crimson" data-action="ask-dojo" data-topic="${o(b.topic)}">Practice</button>`:""}
                      </div>`).join("")}
                  </div>
                </div>`}).join("")||'<div class="empty-hairline">No Study Dojo topics tracked yet.</div>'}
        </section>
      </div>
    </div>
  `}function Re({root:t,bridge:a}){let u=()=>{},n=0,e={requiresAuth:!!a.requiresAuth,authenticated:!a.requiresAuth,checkingAuth:!!a.requiresAuth,loginError:"",showToken:!1,tab:"home",schoolSubTab:"schedule",selectedKmCode:"KM5",loading:!1,syncing:!1,toast:null,confirmModal:null,cmdInput:"",cmdResults:null,dashboard:null,schedule:[],showHolidays:!1,showCompletedDeadlines:!1,schoolResults:[],resultsBlockFilter:"",schoolDocs:{totalCount:0,blocks:[],documents:[]},schoolFilter:{query:"",courseBlock:""},projects:[],tasks:[],taskFilter:{includeDone:!1,projectId:""},editingProjectId:null,decisionProjectId:null,editingEventUid:null,notes:[],noteQuery:"",noteTag:"",editingNoteId:null,expandedNoteIds:new Set,showNoteComposer:!1,showMasteryForm:!1,mastery:[],syncStatus:null,serverVitals:null,syncthingInfo:null,alieSessions:[],alieActiveSession:null,alieMode:"general",alieStreaming:!1,alieStreamText:"",alieStreamTools:[],alieDraft:""};function y(){let c=t.querySelector("#polaris-toast-slot");c&&(c.innerHTML=e.toast?`<div class="toast is-${e.toast.kind}" role="status">
          ${v(e.toast.kind==="error"?"alert":e.toast.kind==="ok"?"check":"spark",{size:14})}
          <span>${o(e.toast.message)}</span>
        </div>`:"")}function s(c,r="info"){e.toast={message:c,kind:r},y(),clearTimeout(s._t),s._t=setTimeout(()=>{e.toast=null,y()},3500)}function p({title:c,desc:r,confirmLabel:d="Confirm",danger:l=!0,onConfirm:S}){e.confirmModal={title:c,desc:r,confirmLabel:d,danger:l,onConfirm:S},$()}function b(){if(e.alieStreaming)return"thinking";if(e.syncing||e.loading)return"syncing";let c=e.dashboard?.syncHealth;return c?c.timetableLatest?.status==="error"?"error":!c.timetableConfigured||c.timetableStale?"attention":"nominal":"nominal"}async function g(){if(e.dashboard&&"latestKennismeting"in e.dashboard&&"inRepairMastery"in e.dashboard){e.dashboard.latestKennismeting?.code&&(e.selectedKmCode=e.dashboard.latestKennismeting.code);return}let[c,r]=await Promise.all([a.listMastery({}).catch(()=>({items:[]})),a.listResults({category:"kennismeting"}).catch(()=>({results:[]}))]);if(e.mastery=c.items||[],r.results?.length){e.schoolResults=r.results;let d=r.results[r.results.length-1];d&&(e.selectedKmCode=d.code)}$()}async function k(){let c=++n;try{let r=await a.getSchedule({days:60,includeAllDay:e.showHolidays,includeHolidays:e.showHolidays});if(c!==n)return;e.schedule=r.events||[],$()}catch(r){s(r.message,"error")}}async function h(){let c=++n;try{let r=await a.searchSchoolDocs({...e.schoolFilter,limit:60});if(c!==n)return;e.schoolDocs=r,$()}catch(r){s(r.message,"error")}}async function i(){let c=++n;try{let r=await a.listTasks({includeDone:e.taskFilter.includeDone,projectId:e.taskFilter.projectId||void 0,limit:150});if(c!==n)return;e.tasks=r.tasks||[],$()}catch(r){s(r.message,"error")}}async function m(){let c=++n;try{let r=await a.searchNotes({query:e.noteQuery||void 0,tag:e.noteTag||void 0,limit:60});if(c!==n)return;e.notes=r.notes||[],$()}catch(r){s(r.message,"error")}}async function f(c=e.tab){if(!e.authenticated)return;let r=++n;e.loading=!0,$();try{if(c==="home"){let d=await a.getDashboard("home");if(r!==n)return;e.dashboard=d.dashboard,e.dashboard?.latestKennismeting?.code?e.selectedKmCode=e.dashboard.latestKennismeting.code:e.dashboard&&!("latestKennismeting"in e.dashboard)&&await g()}else if(c==="school"){let[d,l,S,I]=await Promise.all([a.getSchedule({days:60,includeAllDay:e.showHolidays,includeHolidays:e.showHolidays}),a.searchSchoolDocs({...e.schoolFilter,limit:60}),a.listTasks({includeDone:!0,limit:150}),a.listResults({})]);if(r!==n)return;e.schedule=d.events||[],e.schoolDocs=l,e.tasks=S.tasks||[],e.schoolResults=I.results||[];let E=e.schoolResults.filter(z=>z.category==="kennismeting");E.length>0&&!E.some(z=>z.code===e.selectedKmCode)&&(e.selectedKmCode=E[E.length-1].code)}else if(c==="projects"){let[d,l]=await Promise.all([a.listProjects({}),a.listTasks({includeDone:e.taskFilter.includeDone,projectId:e.taskFilter.projectId||void 0,limit:150})]);if(r!==n)return;e.projects=d.projects||[],e.tasks=l.tasks||[]}else if(c==="vault"){let[d,l]=await Promise.all([a.searchNotes({query:e.noteQuery||void 0,tag:e.noteTag||void 0,limit:60}),a.listMastery({})]);if(r!==n)return;e.notes=d.notes||[],e.mastery=l.items||[]}else if(c==="sync"){let[d,l,S]=await Promise.all([a.getSyncStatus({historyLimit:20}),a.getServerVitals?a.getServerVitals().catch(()=>null):Promise.resolve(null),a.getSyncthingInfo?a.getSyncthingInfo().catch(()=>null):Promise.resolve(null)]);if(r!==n)return;e.syncStatus=d,e.serverVitals=l?.vitals||null,e.syncthingInfo=S||null}else if(c==="alie"&&a.hasEmbeddedAlie){let d=await a.listAlieSessions();if(r!==n)return;e.alieSessions=d.sessions||[];let l=e.alieActiveSession?.id||e.alieSessions[0]?.id||null;if(l){let S=await a.getAlieSession(l).catch(()=>null);if(r!==n)return;e.alieActiveSession=S?.session||null}}}catch(d){r===n&&s(d.message,"error")}finally{r===n&&(e.loading=!1,$(),c==="alie"&&C())}}function C(){let c=document.getElementById("alie-msg-scroll");c&&(c.scrollTop=c.scrollHeight)}function B(){let c=document.getElementById("alie-stream-body");c&&(c.innerHTML=e.alieStreamText?`${q(e.alieStreamText)}<span class="alie-cursor"></span>`:'<span class="band-meta">CHECKING POLARIS CONTEXT...</span><span class="alie-cursor"></span>');let r=document.getElementById("alie-stream-tools");r&&e.alieStreamTools.length>0&&(r.innerHTML=e.alieStreamTools.map(d=>`<span class="tag tag-info">${o(d)}</span>`).join("")),C()}async function j(c,{newSession:r=!1,mode:d=null}={}){let l=String(c||"").trim();if(!l||!a.hasEmbeddedAlie)return;if(e.alieStreaming){s("ALIE is already responding. Wait a moment or tap Stop.","info");return}let S=d||e.alieMode||"general";e.tab="alie",e.alieDraft="",r&&(e.alieActiveSession=null);let I=e.alieActiveSession?.id||null;e.alieActiveSession||(e.alieActiveSession={id:null,title:l.slice(0,72),mode:S,agyConversationId:"",messages:[]}),e.alieActiveSession.messages.push({id:Date.now(),role:"user",content:l,tools:[],createdAt:new Date().toISOString()}),e.alieStreaming=!0,e.alieStreamText="",e.alieStreamTools=[],$(),C();try{let E=await a.streamAlieChat({sessionId:I,prompt:l,mode:S,onEvent:(F,O)=>{F==="session"&&O?.sessionId?(I=O.sessionId,e.alieActiveSession&&(e.alieActiveSession.id=O.sessionId,e.alieActiveSession.title=O.title||e.alieActiveSession.title)):F==="tool"&&O?.toolName?e.alieStreamTools.includes(O.toolName)||(e.alieStreamTools.push(O.toolName),B()):F==="delta"&&O?.text&&(e.alieStreamText+=O.text,B())}});if(E?.message&&e.alieActiveSession)e.alieActiveSession.messages.push(E.message),E.conversationId&&(e.alieActiveSession.agyConversationId=E.conversationId);else if(I){let F=await a.getAlieSession(I).catch(()=>null);F?.session&&(e.alieActiveSession=F.session)}let z=await a.listAlieSessions().catch(()=>null);z?.sessions&&(e.alieSessions=z.sessions)}catch(E){let z=!1;if(I){let O=await a.getAlieSession(I).catch(()=>null);O?.session&&O.session.messages.length>e.alieActiveSession.messages.length&&(e.alieActiveSession=O.session,z=!0)}z||(s(E.message,"error"),e.alieActiveSession&&e.alieActiveSession.messages.push({id:Date.now()+2,role:"error",content:E.message,tools:[],createdAt:new Date().toISOString()}));let F=await a.listAlieSessions().catch(()=>null);F?.sessions&&(e.alieSessions=F.sessions)}finally{e.alieStreaming=!1,e.alieStreamText="",e.alieStreamTools=[],$(),C()}}async function P(c,{mode:r="general",newSession:d=!1}={}){if(a.hasEmbeddedAlie)return j(c,{newSession:d,mode:r});if(a.askAlie)return a.askAlie(c,s);s("ALIE chat is not available on this surface.","info")}async function R(c){let r=String(c||"").trim();if(!r)return;e.cmdInput="";let d=r.toLowerCase();if(d==="/school"||d==="/schedule")return e.tab="school",e.schoolSubTab="schedule",e.cmdResults=null,f("school");if(d==="/results"||d==="/scores"||d==="/km")return e.tab="school",e.schoolSubTab="results",e.cmdResults=null,f("school");if(d==="/python")return e.tab="projects",e.taskFilter.projectId="python",e.cmdResults=null,f("projects");if(d==="/projects"||d==="/tasks")return e.tab="projects",e.cmdResults=null,f("projects");if(d==="/vault"||d==="/dojo")return e.tab="vault",e.cmdResults=null,f("vault");if(d==="/sync"||d==="/telemetry"){e.syncing=!0,$();try{let l=await a.syncTimetable();s(l.ok?`Synced ${l.totalParsed} events.`:l.error||"Sync failed.",l.ok?"ok":"error")}finally{e.syncing=!1}return f(e.tab)}if(d.startsWith("/task ")){let l=r.slice(6).trim();if(l)return await a.upsertTask({title:l,priority:"P2"}),s(`Queued task: ${l}`,"ok"),f("home")}if(d==="/alie"&&a.hasEmbeddedAlie)return e.tab="alie",e.cmdResults=null,f("alie");if(d.startsWith("/search ")||!a.canMessageAlie){let l=d.startsWith("/search ")?r.slice(8).trim():r;if(!l)return;let[S,I]=await Promise.all([a.searchSchoolDocs({query:l,limit:6,includeBlocks:!1}).catch(()=>({documents:[]})),a.searchNotes({query:l,limit:4}).catch(()=>({notes:[]}))]);e.cmdResults={query:l,docs:S.documents||[],notes:I.notes||[]},$();return}await P(r,{newSession:!0,mode:"general"})}function N(){return`
      <div class="login-gate">
        <div class="login-panel">
          <canvas id="loginCoreCanvas" style="width:176px;height:176px;display:block;"></canvas>
          <h1>POLARIS</h1>
          <div class="band-meta">PERSONAL AI OPERATING SYSTEM // PRIVATE LINK</div>
          ${e.loginError?`<div class="alert-strip danger" style="width:100%;padding:8px 10px;border:1px solid var(--crimson-line);"><span>${o(e.loginError)}</span></div>`:""}
          <div style="width:100%;display:flex;flex-direction:column;gap:8px;margin-top:6px;text-align:left;">
            <label for="login-token" class="band-meta">SERVER ACCESS TOKEN</label>
            <div class="form-row">
              <input id="login-token" class="grow" type="${e.showToken?"text":"password"}" placeholder="Paste access token..." autocomplete="current-password" />
              <button class="btn" type="button" data-action="toggle-show-token" aria-label="Toggle visibility">${v("eye",{size:14})}</button>
            </div>
            <button class="btn btn-primary" style="width:100%;min-height:40px;" data-action="login">${v("shield",{size:14})} Authenticate Device</button>
            <div class="band-meta" style="text-align:center;font-family:var(--font-sans);">Paired once via 30-day HttpOnly session cookie.</div>
          </div>
        </div>
      </div>
    `}function T(){if(!e.confirmModal)return"";let c=e.confirmModal;return`
      <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-heading">
        <div class="modal-box">
          <h3 id="modal-heading" class="modal-title">${v("alert",{size:16})} ${o(c.title)}</h3>
          <p class="modal-desc">${o(c.desc)}</p>
          <div class="modal-actions">
            <button class="btn btn-ghost" data-action="modal-cancel">Cancel</button>
            <button class="btn ${c.danger?"btn-danger":"btn-primary"}" data-action="modal-confirm">${o(c.confirmLabel)}</button>
          </div>
        </div>
      </div>
    `}function L(){u(),u=()=>{};let c=b(),r=document.getElementById("orbitCoreCanvas");if(r){u=le(r,{status:c,interactive:!0,onPulse:()=>{let S=document.getElementById("home-cmd-input");S&&S.focus()}});return}let d=document.getElementById("loginCoreCanvas");if(d){u=le(d,{status:"nominal",interactive:!1});return}let l=document.getElementById("telemetryWaveform");l&&(u=ye(l,{status:c}))}function $(){if(u(),u=()=>{},e.checkingAuth){t.innerHTML='<div class="login-gate"><div style="display:flex;flex-direction:column;align-items:center;gap:12px;"><canvas id="loginCoreCanvas" style="width:156px;height:156px;"></canvas><div class="band-meta">ESTABLISHING LINK TO POLARIS...</div></div></div>',L();return}if(e.requiresAuth&&!e.authenticated){t.innerHTML=N(),L();return}let c=[{id:"home",idx:"00",label:"Core",short:"Core",ico:"spark",badge:null},{id:"school",idx:"01",label:"School",short:"School",ico:"school",badge:null},{id:"projects",idx:"02",label:"Execution",short:"Exec",ico:"projects",badge:e.dashboard?.counts?.openTasks??null},{id:"vault",idx:"03",label:"Vault",short:"Vault",ico:"vault",badge:e.dashboard?.counts?.notes??null},{id:"sync",idx:"04",label:"Telemetry",short:"Sync",ico:"sync",badge:null}],r=b(),d=r==="error"?"":r==="thinking"?"thinking":r==="attention"?"warn":"ok",l=r==="error"?"is-error":r==="attention"?"is-warn":"is-active",S=r==="thinking"?"ALIE ACTIVE":r==="syncing"?"SYNCING":r==="error"?"ERROR":r==="attention"?"STALE":"NOMINAL",I="";e.tab==="home"?I=Ie({state:e,bridge:a,coreStatus:r}):e.tab==="school"?I=xe({state:e,bridge:a}):e.tab==="projects"?I=Te({state:e,bridge:a}):e.tab==="vault"?I=Me({state:e,bridge:a}):e.tab==="sync"?I=Ce({state:e,bridge:a}):e.tab==="alie"&&(I=Ee({state:e})),t.innerHTML=`
      <div class="os-frame">
        <header class="top-strip">
          <button class="strip-brand" data-action="go-tab" data-tab="home" title="Return to 00 Core">
            <span class="pulse-dot ${d}"></span>
            <span>POLARIS</span>
            <span class="sep">// OS</span>
          </button>

          <nav class="top-nav" aria-label="Primary workspaces">
            ${c.map(E=>`
              <button class="top-nav-btn ${e.tab===E.id?"active":""}" data-action="go-tab" data-tab="${E.id}">
                <span class="idx">${E.idx}</span>
                <span>${E.label}</span>
                ${E.badge!==null&&E.badge!==void 0?`<span class="cnt">${E.badge}</span>`:""}
              </button>`).join("")}
          </nav>

          <div class="strip-right">
            <span class="live-clock-text" id="liveAmsterdamClock">${o(re())}</span>
            <span class="live-status-pill ${l}"><span class="pulse-dot ${d}"></span>${S}</span>
            ${a.hasEmbeddedAlie?`<button class="alie-launch-btn ${e.tab==="alie"?"active":""}" data-action="go-tab" data-tab="alie" title="Open ALIE Neural Console">${v("spark",{size:12})} ALIE</button>`:""}
            <button class="btn btn-sm btn-ghost" data-action="refresh" ${e.loading?"disabled":""} title="Refresh workspace" aria-label="Refresh">${v("sync",{size:13})}</button>
          </div>
        </header>

        <main class="os-stage">${I}</main>
      </div>

      <nav class="mobile-dock" aria-label="Mobile navigation">
        ${c.map(E=>`
          <button class="dock-btn ${e.tab===E.id?"active":""}" data-action="go-tab" data-tab="${E.id}">
            ${v(E.ico,{size:17})}
            <span>${E.short}</span>
          </button>`).join("")}
      </nav>

      ${T()}
      <div id="polaris-toast-slot">${e.toast?`<div class="toast is-${e.toast.kind}" role="status">
              ${v(e.toast.kind==="error"?"alert":e.toast.kind==="ok"?"check":"spark",{size:14})}
              <span>${o(e.toast.message)}</span>
            </div>`:""}</div>
    `,L()}let x=setInterval(()=>{let c=document.getElementById("liveAmsterdamClock");c&&(c.textContent=re())},3e4);async function w(){let c=document.getElementById("login-token")?.value?.trim();if(!c){e.loginError="Enter your server access token.",$();return}e.loginError="";try{await a.login(c),e.authenticated=!0,await f("home")}catch(r){e.loginError=r.message,$()}}t.addEventListener("click",async c=>{let r=c.target.closest("[data-action]");if(!r)return;let d=r.dataset.action;try{if(d==="toggle-show-token"){e.showToken=!e.showToken;let l=document.getElementById("login-token")?.value||"";$();let S=document.getElementById("login-token");S&&(S.value=l)}else if(d==="login")await w();else if(d==="logout")await a.logout(),e.authenticated=!1,$();else if(d==="modal-cancel")e.confirmModal=null,$();else if(d==="modal-confirm"){let l=e.confirmModal?.onConfirm;e.confirmModal=null,$(),l&&await l()}else if(d==="close-cmd-results")e.cmdResults=null,$();else if(d==="run-cmd"){let l=document.getElementById("home-cmd-input")?.value||"";await R(l)}else if(d==="go-tab")e.tab=r.dataset.tab,e.cmdResults=null,await f(e.tab);else if(d==="school-subtab")e.schoolSubTab=r.dataset.sub,$();else if(d==="select-km")e.selectedKmCode=r.dataset.code,$();else if(d==="go-school-results")e.tab="school",e.schoolSubTab="results",await f("school");else if(d==="open-python-course")e.tab="projects",e.taskFilter.projectId="python",await f("projects");else if(d==="refresh")await f(e.tab);else if(d==="sync-timetable"){e.syncing=!0,$();try{let l=await a.syncTimetable();s(l.ok?`Synced ${l.totalParsed} timetable events.`:l.error||"Timetable sync failed.",l.ok?"ok":"error")}finally{e.syncing=!1}await f(e.tab)}else if(d==="scan-school"){e.syncing=!0,$();try{let l=await a.scanSchoolDocs();s(`Indexed ${l.totalIndexed} school docs (${l.deadlinesImported} deadlines).`,"ok")}finally{e.syncing=!1}await f(e.tab)}else if(d==="filter-school")e.schoolFilter.query=document.getElementById("school-search-input")?.value||"",e.schoolFilter.courseBlock=document.getElementById("school-block-select")?.value||"",await h();else if(d==="pick-school-block")e.schoolFilter.courseBlock=r.dataset.block||"",await h();else if(d==="open-file")a.openFile&&await a.openFile(r.dataset.path,s,r.dataset.docId);else if(d==="edit-prep")e.editingEventUid=e.editingEventUid===r.dataset.uid?null:r.dataset.uid,$();else if(d==="save-prep"){let l=r.dataset.uid,S=document.getElementById("prep-note-input")?.value??"";await a.updateEventNotes(l,S),e.editingEventUid=null,s("Saved class prep note.","ok"),await k()}else if(d==="discover-projects"){let l=await a.discoverProjects();s(`Workspace scan complete (${l.discovered} checked, +${l.added} new).`,"ok"),await f("projects")}else if(d==="toggle-edit-project")e.editingProjectId=e.editingProjectId===r.dataset.id?null:r.dataset.id,e.decisionProjectId=null,$();else if(d==="toggle-decision-form")e.decisionProjectId=e.decisionProjectId===r.dataset.id?null:r.dataset.id,e.editingProjectId=null,$();else if(d==="save-decision"){let l=r.dataset.id,S=document.getElementById(`dec-title-${l}`)?.value?.trim(),I=document.getElementById(`dec-why-${l}`)?.value?.trim()||"";if(!S)return s("Enter a decision summary first.","error");await a.logDecision({projectId:l,decision:S,rationale:I}),e.decisionProjectId=null,s("Decision logged.","ok"),await f("projects")}else if(d==="save-project"){let l=r.dataset.id;await a.upsertProject({id:l,status:document.getElementById(`ep-status-${l}`)?.value,priority:document.getElementById(`ep-priority-${l}`)?.value,currentPhase:document.getElementById(`ep-phase-${l}`)?.value,nextStep:document.getElementById(`ep-next-${l}`)?.value,blocker:document.getElementById(`ep-blocker-${l}`)?.value}),e.editingProjectId=null,s("Project updated.","ok"),await f("projects")}else if(d==="confirm-delete-project"){let l=r.dataset.id,S=r.dataset.name;p({title:`Remove "${S}" from POLARIS`,desc:"Removes this project from POLARIS tracking and ignores it on future workspace discovery. Files on disk are untouched.",confirmLabel:"Remove",danger:!0,onConfirm:async()=>{await a.deleteProject(l),e.editingProjectId=null,s(`Removed "${S}".`,"ok"),await f("projects")}})}else if(d==="add-task"){let l=document.getElementById("new-task-title")?.value?.trim();if(!l)return s("Enter a task title first.","error");let S=document.getElementById("new-task-due")?.value||"";await a.upsertTask({title:l,priority:document.getElementById("new-task-priority")?.value||"P2",projectId:document.getElementById("new-task-project")?.value||null,dueIso:ke(S,17,0),recurrenceRule:document.getElementById("new-task-recur")?.value||""}),s("Task queued.","ok"),await f("projects")}else if(d==="toggle-task-focus"){let l=Number(r.dataset.id),S=r.dataset.status==="in_progress"?"todo":"in_progress";await a.upsertTask({id:l,status:S}),s(S==="in_progress"?"Marked as Working On.":"Returned to queue.","ok"),await f(e.tab)}else if(d==="complete-task"){let l=await a.completeTask(Number(r.dataset.id));s(l.nextRecurringTask?"Done \u2014 next recurring task scheduled.":"Marked done.","ok"),await f(e.tab)}else if(d==="confirm-delete-task"){let l=Number(r.dataset.id),S=r.dataset.title;p({title:"Delete Task",desc:`Permanently delete "${S}"?`,confirmLabel:"Delete",danger:!0,onConfirm:async()=>{await a.deleteTask(l),s("Task deleted.","ok"),await f("projects")}})}else if(d==="toggle-note-composer")e.showNoteComposer=!e.showNoteComposer,e.showNoteComposer||(e.editingNoteId=null),$();else if(d==="edit-note")e.editingNoteId=Number(r.dataset.id),e.showNoteComposer=!0,$(),document.getElementById("note-title")?.focus();else if(d==="cancel-note-edit")e.editingNoteId=null,e.showNoteComposer=!1,$();else if(d==="filter-note-tag")e.noteTag=r.dataset.tag||"",await m();else if(d==="clear-note-tag")e.noteTag="",await m();else if(d==="toggle-mastery-form")e.showMasteryForm=!e.showMasteryForm,$();else if(d==="toggle-note-expand"){let l=Number(r.dataset.id);e.expandedNoteIds.has(l)?e.expandedNoteIds.delete(l):e.expandedNoteIds.add(l),$()}else if(d==="search-notes")e.noteQuery=document.getElementById("vault-search")?.value||"",await m();else if(d==="add-note"){let l=document.getElementById("note-title")?.value?.trim(),S=document.getElementById("note-body")?.value||"",I=document.getElementById("note-tags")?.value||"";if(!l)return s("Enter a note title first.","error");let E=I.split(",").map(O=>O.trim()).filter(Boolean),z=e.editingNoteId?{id:e.editingNoteId,title:l,bodyMd:S,tags:E}:{title:l,bodyMd:S,tags:E};await a.upsertNote(z);let F=!!e.editingNoteId;e.editingNoteId=null,e.showNoteComposer=!1,s(F?"Knowledge note updated.":"Saved to Knowledge Vault.","ok"),await m()}else if(d==="confirm-delete-note"){let l=Number(r.dataset.id),S=r.dataset.title;p({title:"Delete Knowledge Note",desc:`Permanently delete "${S}"?`,confirmLabel:"Delete",danger:!0,onConfirm:async()=>{await a.deleteNote(l),e.editingNoteId===l&&(e.editingNoteId=null,e.showNoteComposer=!1),s("Note deleted.","ok"),await m()}})}else if(d==="save-mastery"){let l=document.getElementById("m-topic")?.value?.trim(),S=document.getElementById("m-course")?.value?.trim()||"",I=document.getElementById("m-state")?.value||"Blind Spots",E=document.getElementById("m-evidence")?.value?.trim()||"";if(!l)return s("Enter a topic first.","error");await a.upsertMastery({topic:l,course:S,state:I,evidenceNotes:E}),e.showMasteryForm=!1,s(`Saved mastery: ${l} (${I}).`,"ok"),await f("vault")}else if(d==="save-ical-url"){let l=document.getElementById("secret-ical-url")?.value?.trim();if(!l)return s("Paste your HTTPS Windesheim iCal URL first.","error");await a.setTimetableUrl(l),s("Saved timetable secret.","ok"),await f("sync")}else if(d==="create-backup"){let l=await a.createBackup();s(`Verified backup: ${l.filename}`,"ok"),await f("sync")}else if(d==="export-snapshot"){let l=await a.exportSnapshot();s(`Exported snapshot (${l.counts.tasks} tasks, ${l.counts.notes} notes).`,"ok"),await f("sync")}else if(d==="ask-briefing")await P("ALIE, geef me een korte POLARIS-briefing in het Nederlands: actieve Datapunt-focus, eerstvolgende lessen, Python-voortgang en de belangrijkste volgende stap.",{newSession:!0,mode:"briefing"});else if(d==="ask-next-prep"){let l=[...e.dashboard?.todayClasses||[],...e.dashboard?.upcomingClasses||[]][0],S=l?`les "${l.summary}" (${D(l.startIso)}${l.location?`, lokaal ${l.location}`:""})`:"mijn eerstvolgende Windesheim-les";await P(`ALIE, gebruik Voorbereidingsmodus voor ${S}. Check mijn Brightspace-documenten, resultaten en Study Dojo mastery in POLARIS en geef een korte sneak peek: waar gaat de les over, wat kan ik verwachten, welke documenten zijn handig en 1 snelle warm-up vraag.`,{newSession:!0,mode:"prep"})}else if(d==="ask-prep"){let l=r.dataset.topic||"deze les",S=r.dataset.when||"",I=r.dataset.loc||"",E=r.dataset.notes||"";await P(`ALIE, gebruik Voorbereidingsmodus voor les "${l}"${S?` (${S}${I?`, lokaal ${I}`:""})`:""}${E?`. Mijn eigen notities: ${E}`:""}. Check mijn Brightspace-documenten en Study Dojo mastery in POLARIS en geef een korte sneak peek: waar gaat de les over, wat kan ik verwachten, welke documenten zijn relevant en 1 snelle warm-up vraag.`,{newSession:!0,mode:"prep"})}else if(d==="ask-dojo")await P(`ALIE, start een AI Study Dojo sessie over "${r.dataset.topic}". Check eerst mijn POLARIS mastery status en relevante schooldocumenten.`,{newSession:!0,mode:"dojo"});else if(d==="alie-set-mode")e.alieMode=r.dataset.mode||"general",$();else if(d==="alie-new-session")e.alieActiveSession=null,e.alieDraft="",$(),document.getElementById("alie-chat-input")?.focus();else if(d==="alie-pick-session"){let l=await a.getAlieSession(r.dataset.id);e.alieActiveSession=l.session||null,$(),C()}else if(d==="alie-delete-session"){let l=r.dataset.id,S=r.dataset.title||"this thread";p({title:"Delete ALIE Thread",desc:`Remove "${S}" from POLARIS history?`,confirmLabel:"Delete",danger:!0,onConfirm:async()=>{await a.deleteAlieSession(l),e.alieActiveSession?.id===l&&(e.alieActiveSession=null),s("Deleted thread.","ok"),await f("alie")}})}else if(d==="alie-send"){let l=document.getElementById("alie-chat-input")?.value||e.alieDraft;await j(l,{newSession:!e.alieActiveSession?.id})}else if(d==="alie-stop")await a.cancelAlieTurn(),s("Stopping ALIE...","info");else if(d==="alie-quick-prompt")await j(r.dataset.prompt,{newSession:!0,mode:r.dataset.mode||"general"});else if(d==="attach-project"&&a.attachContext){let l=await a.getProject(r.dataset.id);l.project&&await a.attachContext(`Project: ${l.project.name}`,JSON.stringify(l.project,null,2),s)}else if(d==="attach-note"&&a.attachContext){let l=e.notes.find(S=>S.id===Number(r.dataset.id));l&&await a.attachContext(`Note: ${l.title}`,`# ${l.title}

${l.bodyMd}`,s)}}catch(l){s(l.message,"error")}}),t.addEventListener("input",c=>{c.target.id==="home-cmd-input"?e.cmdInput=c.target.value:c.target.id==="alie-chat-input"&&(e.alieDraft=c.target.value)}),t.addEventListener("change",async c=>{if(c.target.id==="toggle-done-tasks")e.taskFilter.includeDone=c.target.checked,await i();else if(c.target.id==="filter-task-project")e.taskFilter.projectId=c.target.value,await i();else if(c.target.id==="toggle-holidays")e.showHolidays=c.target.checked,await k();else if(c.target.id==="toggle-done-deadlines")e.showCompletedDeadlines=c.target.checked,$();else if(c.target.id==="results-block-filter")e.resultsBlockFilter=c.target.value,$();else if(c.target.id==="alie-mobile-select"){let r=c.target.value;if(!r)e.alieActiveSession=null,$();else{let d=await a.getAlieSession(r);e.alieActiveSession=d.session||null,$(),C()}}}),t.addEventListener("keydown",async c=>{if(c.key==="Escape"){e.confirmModal?(e.confirmModal=null,$()):e.cmdResults&&(e.cmdResults=null,$());return}c.key==="Enter"&&(c.target.id==="login-token"?(c.preventDefault(),await w()):c.target.id==="home-cmd-input"?(c.preventDefault(),await R(c.target.value)):c.target.id==="alie-chat-input"&&!c.shiftKey?(c.preventDefault(),await j(c.target.value,{newSession:!e.alieActiveSession?.id})):c.target.id==="school-search-input"?(c.preventDefault(),e.schoolFilter.query=c.target.value,e.schoolFilter.courseBlock=document.getElementById("school-block-select")?.value||"",await h()):c.target.id==="vault-search"?(c.preventDefault(),e.noteQuery=c.target.value,await m()):c.target.id==="new-task-title"&&(c.preventDefault(),t.querySelector('[data-action="add-task"]')?.click()))});function V(c){if(c.key!=="/"||c.ctrlKey||c.metaKey||c.altKey)return;let r=document.activeElement?.tagName;if(r==="INPUT"||r==="TEXTAREA"||r==="SELECT")return;let d=document.getElementById("home-cmd-input");d&&(c.preventDefault(),d.focus())}return typeof window<"u"&&window.addEventListener("keydown",V),{state:e,render:$,loadTabData:f,setAuthState({authenticated:c,checkingAuth:r=!1}){e.authenticated=c,e.checkingAuth=r,$()},applyExternalDashboard(c,r){e.dashboard=c,r&&(e.tab=r),e.loading=!1,$(),e.tab==="home"?g():f(e.tab)},destroy(){clearInterval(x),clearTimeout(s._t),typeof window<"u"&&window.removeEventListener("keydown",V),u(),u=()=>{}}}}var Be=document.getElementById("root"),te=null;async function A(t,{method:a="GET",query:u=null,body:n=null}={}){let e=t;if(u){let b=new URLSearchParams;for(let[k,h]of Object.entries(u))h!=null&&h!==""&&b.set(k,String(h));let g=b.toString();g&&(e+=`?${g}`)}let y={method:a,credentials:"same-origin",headers:{}};n!==null&&(y.headers["Content-Type"]="application/json",y.body=JSON.stringify(n));let s=await fetch(e,y),p=await s.json().catch(()=>({}));if(s.status===401&&t!=="/api/auth/login")throw te&&te.setAuthState({authenticated:!1,checkingAuth:!1}),new Error(p.error||"Session expired. Sign in again.");if(!s.ok)throw new Error(p.error||`Request failed (HTTP ${s.status})`);return p}var Y={requiresAuth:!0,canMessageAlie:!1,hasEmbeddedAlie:!1,canAttachContext:!1,canOpenFile:!0,canOpenLocalPath:!1,canLogout:!0,modeLabel:"WEB // PWA",openFile(t,a,u){if(!u){a("Only indexed school documents can be opened on mobile.","info");return}let n=`/api/school/docs/${encodeURIComponent(u)}/file`;window.open(n,"_blank","noopener")||(window.location.href=n)},async login(t){let a=await A("/api/auth/login",{method:"POST",body:{token:t}}),u=!!a?.alieAvailable;return Y.hasEmbeddedAlie=u,Y.canMessageAlie=u,a},async logout(){return Y.hasEmbeddedAlie=!1,Y.canMessageAlie=!1,A("/api/auth/logout",{method:"POST"})},getAlieStatus:()=>A("/api/alie/status"),listAlieSessions:()=>A("/api/alie/sessions"),getAlieSession:t=>A(`/api/alie/sessions/${encodeURIComponent(t)}`),deleteAlieSession:t=>A(`/api/alie/sessions/${encodeURIComponent(t)}`,{method:"DELETE"}),cancelAlieTurn:()=>A("/api/alie/cancel",{method:"POST"}),async streamAlieChat({sessionId:t=null,prompt:a,mode:u="general",onEvent:n=()=>{}}){let e=await fetch("/api/alie/chat",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json",Accept:"text/event-stream"},body:JSON.stringify({sessionId:t,prompt:a,mode:u})});if(e.status===401)throw te&&te.setAuthState({authenticated:!1,checkingAuth:!1}),new Error("Session expired. Sign in again.");if(!e.ok){let k=await e.json().catch(()=>({}));throw new Error(k.error||`ALIE request failed (HTTP ${e.status})`)}if(!e.body||typeof e.body.getReader!="function")throw new Error("Streaming is not supported by this browser.");let y=e.body.getReader(),s=new TextDecoder("utf-8"),p="",b=null,g=k=>{if(!k.trim()||k.trim().startsWith(":"))return;let h="message",i=[];for(let m of k.split(/\r?\n/))m.startsWith("event:")?h=m.slice(6).trim():m.startsWith("data:")&&i.push(m.slice(5).trim());if(i.length!==0)try{let m=JSON.parse(i.join(`
`));n(h,m),h==="done"&&(b=m)}catch{}};for(;;){let{value:k,done:h}=await y.read();if(h)break;p+=s.decode(k,{stream:!0});let i=p.split(/\r?\n\r?\n/);p=i.pop()||"";for(let m of i)g(m)}return p.trim()&&g(p),b},getDashboard:t=>A("/api/dashboard",{query:{tab:t}}),getSchedule:t=>A("/api/schedule",{query:t}),syncTimetable:()=>A("/api/sync/timetable",{method:"POST"}),updateEventNotes:(t,a)=>A(`/api/schedule/${encodeURIComponent(t)}/notes`,{method:"PATCH",body:{notes:a}}),scanSchoolDocs:()=>A("/api/sync/school-docs",{method:"POST"}),searchSchoolDocs:t=>A("/api/school/docs",{query:t}),listResults:t=>A("/api/school/results",{query:t}),listProjects:t=>A("/api/projects",{query:t}),getProject:t=>A(`/api/projects/${encodeURIComponent(t)}`),discoverProjects:()=>A("/api/projects/discover",{method:"POST"}),upsertProject:t=>A("/api/projects",{method:"POST",body:t}),deleteProject:t=>A(`/api/projects/${encodeURIComponent(t)}`,{method:"DELETE",query:{ignoreFutureDiscovery:"true"}}),logDecision:t=>A(`/api/projects/${encodeURIComponent(t.projectId)}/decisions`,{method:"POST",body:t}),listTasks:t=>A("/api/tasks",{query:t}),upsertTask:t=>A("/api/tasks",{method:"POST",body:t}),completeTask:t=>A(`/api/tasks/${t}/complete`,{method:"POST"}),deleteTask:t=>A(`/api/tasks/${t}`,{method:"DELETE"}),searchNotes:t=>A("/api/vault/notes",{query:t}),upsertNote:t=>A("/api/vault/notes",{method:"POST",body:t}),deleteNote:t=>A(`/api/vault/notes/${t}`,{method:"DELETE"}),listMastery:t=>A("/api/vault/mastery",{query:t}),upsertMastery:t=>A("/api/vault/mastery",{method:"POST",body:t}),getSyncStatus:t=>A("/api/sync/status",{query:t}),getServerVitals:()=>A("/api/system/vitals"),getSyncthingInfo:()=>A("/api/system/syncthing"),setTimetableUrl:t=>A("/api/system/timetable-url",{method:"POST",body:{url:t}}),createBackup:()=>A("/api/system/backup",{method:"POST",body:{}}),exportSnapshot:()=>A("/api/system/export",{method:"POST"})},ee=Re({root:Be,bridge:Y});te=ee;async function Fe(){document.documentElement.dataset.theme="dark",ee.render();try{let a=await(await fetch("/api/ping",{credentials:"same-origin"})).json(),u=!!(a.authenticated&&a.alieAvailable);Y.hasEmbeddedAlie=u,Y.canMessageAlie=u,ee.setAuthState({authenticated:!!a.authenticated,checkingAuth:!1}),a.authenticated&&await ee.loadTabData("home")}catch{ee.setAuthState({authenticated:!1,checkingAuth:!1})}}Fe();
