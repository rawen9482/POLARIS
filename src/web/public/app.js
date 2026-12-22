var te=()=>typeof window<"u"&&window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;function de(t,{status:a="nominal",interactive:l=!0,onPulse:i=null}={}){if(!t)return()=>{};let n=t.getContext("2d");if(!n)return()=>{};let e=0,o=0,v=0,$=0,f=0,y=0,b=!1,u=()=>document.documentElement.dataset.theme==="light";function m(){let L=t.getBoundingClientRect(),E=Math.max(Math.min(L.width||292,L.height||292),140),N=Math.min(window.devicePixelRatio||1,2);return t.width=Math.round(E*N),t.height=Math.round(E*N),n.setTransform(N,0,0,N,0,0),E}let I=m();function R(){b||(I=m(),te()&&D(performance.now()))}function j(L){if(!l)return;let E=t.getBoundingClientRect();if(!E.width||!E.height)return;let N=((L.clientX-E.left)/E.width-.5)*2,z=((L.clientY-E.top)/E.height-.5)*2;v=Math.max(-1,Math.min(1,N))*6,$=Math.max(-1,Math.min(1,z))*6}function F(){v=0,$=0}function O(){o=1,i&&i(),te()&&D(performance.now())}l&&(t.addEventListener("pointermove",j),t.addEventListener("pointerleave",F),t.addEventListener("click",O)),window.addEventListener("resize",R);function D(L){if(b)return;let E=u(),N=I/2,z=I/2,A=I*.455;f+=(v-f)*.08,y+=($-y)*.08,o*=.91,n.clearRect(0,0,I,I);let x=E?"#0284c7":"#42C8FF",U=E?"2, 132, 199":"66, 200, 255",Y="20, 125, 206",ee=E?"#C51F3A":"#FF405C",W=E?"197, 31, 58":"255, 64, 92",k="#F59E0B",ce="245, 158, 11",J=E?"15, 23, 42":"234, 242, 255",q=a==="error",p=a==="attention",c=a==="thinking",d=a==="syncing",r=q?ee:p?k:x,g=q?W:p?ce:U,w=ee,T=W,V=d?3.8:c?3:q?1.8:1,B=n.createRadialGradient(N+f*.45,z+y*.45,A*.04,N,z,A*1.06);if(B.addColorStop(0,`rgba(${q?W:U}, ${(E?.16:.24)+o*.2})`),B.addColorStop(.42,`rgba(${Y}, ${E?.06:.11})`),B.addColorStop(1,`rgba(${Y}, 0)`),n.fillStyle=B,n.beginPath(),n.arc(N,z,A*1.06,0,Math.PI*2),n.fill(),o>.03){let C=A*(.24+(1-o)*.74);n.strokeStyle=`rgba(${W}, ${o*.65})`,n.lineWidth=1.4,n.beginPath(),n.arc(N,z,C,0,Math.PI*2),n.stroke()}n.save(),n.translate(N+f*.2,z+y*.2),n.strokeStyle=`rgba(${g}, ${E?.22:.18})`,n.lineWidth=1,n.beginPath(),n.arc(0,0,A*.99,0,Math.PI*2),n.stroke(),n.rotate(L*11e-5*V);let P=72;for(let C=0;C<P;C+=1){let G=C/P*Math.PI*2,_=C%18===0,K=C%6===0,Q=A*(_?.87:K?.9:.935),$e=A*.975;n.strokeStyle=_?`rgba(${g}, 0.72)`:K?`rgba(${J}, 0.28)`:`rgba(${J}, 0.1)`,n.lineWidth=_?1.5:K?1.1:.75,n.beginPath(),n.moveTo(Math.cos(G)*Q,Math.sin(G)*Q),n.lineTo(Math.cos(G)*$e,Math.sin(G)*$e),n.stroke()}n.strokeStyle=r,n.lineWidth=2.1,n.lineCap="butt",n.beginPath(),n.arc(0,0,A*.84,-.75,.95),n.stroke(),n.strokeStyle=`rgba(${T}, ${c||q?.92:.68})`,n.lineWidth=1.75,n.beginPath(),n.arc(0,0,A*.84,Math.PI-.45,Math.PI+.55),n.stroke(),n.restore(),n.save(),n.translate(N+f*.42,z+y*.42),n.rotate(-L*22e-5*V);let ge=12,he=.085,be=Math.PI*2/ge;for(let C=0;C<ge;C+=1){let G=C*be+he,_=(C+1)*be-he,K=C===0||c&&C===6||q&&C%3===0,Q=C%3===1||C%4===2;n.strokeStyle=K?`rgba(${T}, 0.72)`:Q?`rgba(${g}, 0.48)`:`rgba(${J}, 0.12)`,n.lineWidth=K||Q?3.4:2,n.beginPath(),n.arc(0,0,A*.72,G,_),n.stroke()}n.setLineDash([2.5,5.5]),n.strokeStyle=`rgba(${g}, 0.3)`,n.lineWidth=1,n.beginPath(),n.arc(0,0,A*.58,0,Math.PI*2),n.stroke(),n.setLineDash([]),n.strokeStyle=`rgba(${g}, 0.82)`,n.lineWidth=1.5,n.beginPath(),n.arc(0,0,A*.58,.35,1.85),n.stroke();let De=Math.cos(1.85)*(A*.58),Pe=Math.sin(1.85)*(A*.58);n.fillStyle=r,n.beginPath(),n.arc(De,Pe,2.8,0,Math.PI*2),n.fill();let Oe=Math.cos(Math.PI+1.85)*(A*.58),je=Math.sin(Math.PI+1.85)*(A*.58);n.fillStyle=w,n.beginPath(),n.arc(Oe,je,2.3,0,Math.PI*2),n.fill(),n.restore();let fe=1+Math.sin(L*.0018)*.028+o*.09;n.save(),n.translate(N+f*.72,z+y*.72),n.scale(fe,fe),n.strokeStyle=`rgba(${g}, 0.38)`,n.lineWidth=1.1,n.beginPath(),n.arc(0,0,A*.43,0,Math.PI*2),n.stroke(),n.save(),n.rotate(L*28e-5*V),n.strokeStyle=`rgba(${J}, 0.14)`,n.lineWidth=.8;for(let C=0;C<4;C+=1){let G=C*Math.PI/2+Math.PI/4;n.beginPath(),n.moveTo(Math.cos(G)*(A*.22),Math.sin(G)*(A*.22)),n.lineTo(Math.cos(G)*(A*.43),Math.sin(G)*(A*.43)),n.stroke()}n.restore(),n.fillStyle=`rgba(${g}, ${E?.12:.14})`,n.strokeStyle=r,n.lineWidth=1.35,n.beginPath();for(let C=0;C<8;C+=1){let G=-Math.PI/2+C/8*Math.PI*2,_=C%2===0?A*.4:A*.125,K=Math.cos(G)*_,Q=Math.sin(G)*_;C===0?n.moveTo(K,Q):n.lineTo(K,Q)}n.closePath(),n.fill(),n.stroke(),n.restore(),n.save(),n.translate(N+f*.9,z+y*.9),n.fillStyle=E?"#ffffff":"#080B12",n.strokeStyle=r,n.lineWidth=1.75,n.beginPath(),n.arc(0,0,A*.125,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle=w,n.beginPath(),n.arc(0,0,A*.05+o*2.5,0,Math.PI*2),n.fill(),n.restore(),te()||(e=requestAnimationFrame(D))}return D(performance.now()),()=>{b=!0,cancelAnimationFrame(e),window.removeEventListener("resize",R),l&&(t.removeEventListener("pointermove",j),t.removeEventListener("pointerleave",F),t.removeEventListener("click",O))}}function ye(t,{status:a="nominal"}={}){if(!t)return()=>{};let l=t.getContext("2d");if(!l)return()=>{};let i=0,n=!1,e=()=>document.documentElement.dataset.theme==="light";function o(){let y=t.getBoundingClientRect(),b=Math.max(y.width||360,200),u=Math.max(y.height||82,66),m=Math.min(window.devicePixelRatio||1,2);return t.width=Math.round(b*m),t.height=Math.round(u*m),l.setTransform(m,0,0,m,0,0),{w:b,h:u}}let v=o();function $(){n||(v=o(),te()&&f(performance.now()))}window.addEventListener("resize",$);function f(y){if(n)return;let{w:b,h:u}=v,m=u/2,I=e();l.clearRect(0,0,b,u);let R=a==="error"?"rgba(255, 64, 92, 0.92)":a==="attention"?"rgba(245, 158, 11, 0.9)":"rgba(66, 200, 255, 0.92)",j=a==="attention"?"rgba(245, 158, 11, 0.42)":"rgba(255, 64, 92, 0.52)";l.strokeStyle=I?"rgba(15, 23, 42, 0.12)":"rgba(66, 200, 255, 0.12)",l.lineWidth=1,l.beginPath(),l.moveTo(0,m),l.lineTo(b,m),l.stroke();let F=[{amp:u*.32,freq:.017,speed:.0013,color:R,lw:1.75},{amp:u*.2,freq:.028,speed:-.0019,color:j,lw:1.25},{amp:u*.11,freq:.043,speed:.0024,color:I?"rgba(15, 23, 42, 0.18)":"rgba(234, 242, 255, 0.2)",lw:.85}];for(let O of F){l.strokeStyle=O.color,l.lineWidth=O.lw,l.beginPath();for(let D=0;D<=b;D+=3){let L=Math.sin(D/b*Math.PI),E=m+Math.sin(D*O.freq+y*O.speed)*O.amp*L*(.74+.26*Math.cos(D*.009-y*.001));D===0?l.moveTo(D,E):l.lineTo(D,E)}l.stroke()}te()||(i=requestAnimationFrame(f))}return f(performance.now()),()=>{n=!0,cancelAnimationFrame(i),window.removeEventListener("resize",$)}}function s(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function re(t){return t.replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/\*([^*\n]+)\*/g,"<em>$1</em>")}function Z(t){let a=String(t||"").replace(/\r\n/g,`
`);if(!a.trim())return"";let l=a.split(/(```[\s\S]*?```)/g),i=[];for(let n of l){if(n.startsWith("```")&&n.endsWith("```")){let y=n.slice(3,-3).replace(/^[a-zA-Z0-9_+-]*\n/,"");i.push(`<pre><code>${s(y)}</code></pre>`);continue}let e=n.split(`
`),o=null,v=[],$=()=>{v.length>0&&(i.push(`<p>${v.join("<br/>")}</p>`),v=[])},f=()=>{o&&(i.push(`</${o}>`),o=null)};for(let y of e){let b=y.trim();if(!b){$(),f();continue}let u=b.match(/^(#{1,4})\s+(.+)$/);if(u){$(),f();let R=u[1].length<=2?"h3":"h4";i.push(`<${R}>${re(s(u[2]))}</${R}>`);continue}let m=b.match(/^[-*•]\s+(.+)$/);if(m){$(),o!=="ul"&&(f(),o="ul",i.push("<ul>")),i.push(`<li>${re(s(m[1]))}</li>`);continue}let I=b.match(/^\d+\.\s+(.+)$/);if(I){$(),o!=="ol"&&(f(),o="ol",i.push("<ol>")),i.push(`<li>${re(s(I[1]))}</li>`);continue}f(),v.push(re(s(b)))}$(),f()}return i.join("")}function ke(t=new Date){let a=Number(new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Amsterdam",hour:"2-digit",hour12:!1}).format(t));return a>=5&&a<12?"Good morning":a>=12&&a<18?"Good afternoon":"Good evening"}function pe(t=new Date){return new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Amsterdam",weekday:"short",day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit",hour12:!1}).format(t)}function Ee(t,a=17,l=0){if(!t||!/^\d{4}-\d{2}-\d{2}$/.test(t))return null;let[i,n,e]=t.split("-").map(Number),o=String(a).padStart(2,"0"),v=String(l).padStart(2,"0");try{let $=new Date(Date.UTC(i,n-1,e,a,l,0)),b=(new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Amsterdam",timeZoneName:"longOffset",hour:"2-digit",minute:"2-digit"}).formatToParts($).find(m=>m.type==="timeZoneName")?.value||"GMT+01:00").match(/GMT([+-]\d{2}:\d{2})/),u=b?b[1]:"+01:00";return`${t}T${o}:${v}:00${u}`}catch{return`${t}T${o}:${v}:00+01:00`}}function M(t){if(!t)return"\u2014";if(/^\d{4}-\d{2}-\d{2}$/.test(t))return`${t} (All day)`;let a=new Date(t);return Number.isNaN(a.getTime())?t:new Intl.DateTimeFormat("nl-NL",{timeZone:"Europe/Amsterdam",weekday:"short",day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}).format(a)}function se(t,a,l){if(l||/^\d{4}-\d{2}-\d{2}$/.test(t||""))return{day:t||"\u2014",time:"All day"};let i=new Date(t),n=a?new Date(a):null;if(Number.isNaN(i.getTime()))return{day:t,time:""};let e=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Amsterdam",weekday:"short",day:"2-digit",month:"short"}).format(i),o=v=>new Intl.DateTimeFormat("nl-NL",{timeZone:"Europe/Amsterdam",hour:"2-digit",minute:"2-digit"}).format(v);return{day:e,time:n&&!Number.isNaN(n.getTime())?`${o(i)}\u2013${o(n)}`:o(i)}}function Se(t,a){if(!t||!a)return"";let l=Date.parse(`${t.slice(0,10)}T00:00:00Z`)-Date.parse(`${a}T00:00:00Z`);if(Number.isNaN(l))return"";let i=Math.round(l/864e5);return i<0?`${Math.abs(i)}d overdue`:i===0?"Today":i===1?"Tomorrow":`in ${i}d`}function ae(t){let a=String(t||"").toLowerCase();return a.includes("boven")?"tag-boven":a.includes("op niveau")||a==="done"||a==="verified"||a==="ok"||a==="active"?"tag-ok":a.includes("deels")||a.includes("ontwikkeling")||a.includes("progress")||a.includes("repair")||a==="partial"?"tag-warn":a.includes("blind")||a.includes("error")||a.includes("blocked")||a==="inactive"||a==="failed"?"tag-danger":a.includes("niet gepubliceerd")?"":"tag-info"}function H(t,a,l=11,{tone:i="blue"}={}){let n=Math.max(1,Math.min(a||l,l)),e=a>0?Math.round(t/a*n):0,o=[];for(let v=0;v<n;v+=1){let $=v<e?`done tone-${i}`:v===e&&t<a?"active":"";o.push(`<div class="step-seg ${$}"></div>`)}return`<div class="step-bar" style="--steps:${n}">${o.join("")}</div>`}function ue(t,a=16){let l=Math.max(0,Math.min(100,Math.round(t||0))),i=Math.round(l/100*a),n=l>=90?"danger":l>=75?"warn":"blue",e=[];for(let o=0;o<a;o+=1)e.push(`<div class="step-seg ${o<i?`done tone-${n}`:""}"></div>`);return`<div class="step-bar meter" style="--steps:${a}">${e.join("")}</div>`}function ne(t){return(Number(t||0)/1024**3).toFixed(1)}function we(t){let a=Math.max(0,Math.floor(Number(t||0))),l=Math.floor(a/86400),i=Math.floor(a%86400/3600),n=Math.floor(a%3600/60);return l>0?`${l}d ${i}h ${n}m`:`${i}h ${n}m`}var Be={home:'<path d="M3 10.5L12 3l9 7.5"/><path d="M5.5 9.5V20h13V9.5"/><path d="M9.5 20v-5.5h5V20"/>',school:'<path d="M2.5 9.5L12 4.5l9.5 5L12 14.5 2.5 9.5z"/><path d="M6 11.5v5c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-5"/><path d="M21.5 9.5v6"/>',projects:'<rect x="3.5" y="4" width="7" height="7" rx="1.5"/><rect x="13.5" y="4" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="6.5" rx="1.5"/><path d="M13.5 16.75h7M17 13.5v6.5"/>',vault:'<path d="M5 4.5h11a2 2 0 0 1 2 2v13l-6-3-6 3v-13a2 2 0 0 1 2-2z"/><path d="M9 9h6"/>',sync:'<path d="M20 12a8 8 0 0 0-13.7-5.6L4 8.5"/><path d="M4 4.5v4h4"/><path d="M4 12a8 8 0 0 0 13.7 5.6L20 15.5"/><path d="M20 19.5v-4h-4"/>',calendar:'<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 9.5h17M8 3.5v3M16 3.5v3"/>',clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',pin:'<path d="M12 20.5s6.5-5.2 6.5-10a6.5 6.5 0 1 0-13 0c0 4.8 6.5 10 6.5 10z"/><circle cx="12" cy="10.5" r="2.2"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',trash:'<path d="M4.5 7h15M9.5 7V4.5h5V7M7 7l1 12.5h8L17 7"/><path d="M10.5 11v5M13.5 11v5"/>',edit:'<path d="M15.5 4.5l4 4L9 19H5v-4L15.5 4.5z"/>',spark:'<path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3z"/>',attach:'<path d="M20.5 11.5l-8.4 8.4a5 5 0 0 1-7.1-7.1l9.2-9.2a3.3 3.3 0 0 1 4.7 4.7l-9.2 9.2a1.6 1.6 0 0 1-2.3-2.3l8.1-8.1"/>',file:'<path d="M6.5 3.5h7.5l4.5 4.5v12.5h-12V3.5z"/><path d="M14 3.5V8h4.5"/>',search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20"/>',shield:'<path d="M12 3l7.5 3v6c0 4.6-3.2 7.8-7.5 9-4.3-1.2-7.5-4.4-7.5-9V6L12 3z"/><path d="M9 12.2l2 2 4-4.2"/>',backup:'<ellipse cx="12" cy="6.5" rx="7.5" ry="3"/><path d="M4.5 6.5v5c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-5"/><path d="M4.5 11.5v5c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-5"/>',export:'<path d="M12 4v11"/><path d="M8 8l4-4 4 4"/><path d="M4.5 15.5v3a1.5 1.5 0 0 0 1.5 1.5h12a1.5 1.5 0 0 0 1.5-1.5v-3"/>',logout:'<path d="M9.5 4.5H5.5a1.5 1.5 0 0 0-1.5 1.5v12a1.5 1.5 0 0 0 1.5 1.5h4"/><path d="M15 8.5l4 3.5-4 3.5"/><path d="M19 12H9.5"/>',alert:'<path d="M12 4L3.5 19h17L12 4z"/><path d="M12 9.5v4.5"/><circle cx="12" cy="16.5" r="0.6" fill="currentColor"/>',award:'<circle cx="12" cy="9" r="5"/><path d="M9 13.5L7.5 21 12 18.8 16.5 21 15 13.5"/>',target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',book:'<path d="M4.5 5.5A2.5 2.5 0 0 1 7 3h12.5v16.5H7a2.5 2.5 0 0 0-2.5 2.5V5.5z"/><path d="M4.5 19.5A2.5 2.5 0 0 1 7 17h12.5"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',eye:'<path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z"/><circle cx="12" cy="12" r="2.5"/>',arrowRight:'<path d="M5 12h14M13 6l6 6-6 6"/>',decision:'<circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="6.5" r="2.5"/><circle cx="12" cy="17.5" r="2.5"/><path d="M8.5 8.2L11 15.2M15.5 8.2L13 15.2"/>',play:'<polygon points="7 5 19 12 7 19 7 5"/>',server:'<rect x="3.5" y="4.5" width="17" height="6" rx="1"/><rect x="3.5" y="13.5" width="17" height="6" rx="1"/><circle cx="7" cy="7.5" r="0.8" fill="currentColor"/><circle cx="7" cy="16.5" r="0.8" fill="currentColor"/>',car:'<path d="M5 13l1.6-4.6A2 2 0 0 1 8.5 7h7a2 2 0 0 1 1.9 1.4L19 13"/><rect x="3.5" y="13" width="17" height="5" rx="1.5"/><circle cx="7.5" cy="18" r="1.5"/><circle cx="16.5" cy="18" r="1.5"/>'};function h(t,{size:a=16,className:l=""}={}){let i=Be[t]||"";return`<svg class="p-ico ${l}" width="${a}" height="${a}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${i}</svg>`}function xe({state:t}){let a=t.alieActiveSession,l=a?.messages||[],i=t.dashboard?.counts?.schoolDocuments,n=typeof i=="number"?`${i} school docs`:"indexed school docs",e=t.alieMode||"general",o=[{id:"general",label:"Algemeen"},{id:"prep",label:"Voorbereiden"},{id:"dojo",label:"Study Dojo"}];return`
    <div class="alie-shell">
      <aside class="alie-rail">
        <div class="band-header">
          <span class="band-kicker">${h("spark",{size:13})} ALIE THREADS</span>
          <button class="btn btn-sm btn-primary" data-action="alie-new-session" ${t.alieStreaming?"disabled":""}>${h("plus",{size:12})} New</button>
        </div>
        <div class="alie-session-list">
          ${t.alieSessions.length===0?'<div class="band-meta" style="padding:10px 4px;">No saved conversations yet.</div>':t.alieSessions.map(v=>`
              <div class="alie-session-row ${a?.id===v.id?"active":""}">
                <button class="alie-session-pick" data-action="alie-pick-session" data-id="${s(v.id)}">
                  <span class="alie-session-title">${s(v.title)}</span>
                  <span class="alie-session-meta">${v.messageCount} msgs &middot; ${s(M(v.updatedAt))}</span>
                </button>
                <button class="btn btn-sm btn-ghost" data-action="alie-delete-session" data-id="${s(v.id)}" data-title="${s(v.title)}" aria-label="Delete thread">${h("trash",{size:12})}</button>
              </div>`).join("")}
        </div>
      </aside>

      <section class="alie-main">
        <div class="alie-header">
          <div>
            <div class="band-kicker">${h("spark",{size:13})} ALIE // NEURAL LINK</div>
            <div class="band-meta">${s(a?.title||"Linked to live POLARIS database \xB7 Dutch responses")}</div>
          </div>
          <div class="stream-actions">
            <div class="km-selector" role="group" aria-label="ALIE mode">
              ${o.map(v=>`<button class="km-btn ${e===v.id?"active":""}" data-action="alie-set-mode" data-mode="${v.id}" ${t.alieStreaming?"disabled":""}>${s(v.label)}</button>`).join("")}
            </div>
            <button class="btn btn-sm" data-action="alie-new-session" ${t.alieStreaming?"disabled":""}>${h("plus",{size:12})} New</button>
          </div>
        </div>

        <div class="alie-mobile-sessions">
          <select id="alie-mobile-select" class="grow" aria-label="Switch ALIE thread" ${t.alieStreaming?"disabled":""}>
            <option value="">+ New Thread</option>
            ${t.alieSessions.map(v=>`<option value="${s(v.id)}" ${a?.id===v.id?"selected":""}>${s(v.title.slice(0,42))} (${v.messageCount})</option>`).join("")}
          </select>
          ${a?.id?`<button class="btn btn-sm btn-ghost" data-action="alie-delete-session" data-id="${s(a.id)}" data-title="${s(a.title)}" aria-label="Delete thread">${h("trash",{size:13})}</button>`:""}
        </div>

        <div id="alie-msg-scroll" class="alie-messages">
          ${l.length===0&&!t.alieStreaming?`
            <div class="alie-empty">
              <h2>ALIE ONLINE // POLARIS</h2>
              <p>Connected directly to your live Windesheim timetable, KM1\u2013KM5 scores, ${s(n)}, Python curriculum, and Study Dojo mastery tracker.</p>
              <div class="cmd-chips">
                <button class="cmd-chip is-emphasis" data-action="alie-quick-prompt" data-mode="prep" data-prompt="Geef me een korte voorbereiding (sneak peek) op mijn eerstvolgende Windesheim-les in POLARIS. Check mijn rooster, Brightspace-documenten en Study Dojo mastery: waar gaat de les over, wat kan ik verwachten, welke bestanden zijn relevant en stel 1 snelle warm-up vraag.">${h("target",{size:11})} Volgende Les Voorbereiden</button>
                <button class="cmd-chip is-emphasis" data-action="alie-quick-prompt" data-mode="briefing" data-prompt="ALIE, geef me een korte POLARIS-briefing in het Nederlands: actieve Datapunt-focus, eerstvolgende lessen, Python-voortgang en de belangrijkste volgende stap.">${h("spark",{size:11})} Dagelijkse Briefing</button>
                <button class="cmd-chip" data-action="alie-quick-prompt" data-mode="dojo" data-prompt="ALIE, start een AI Study Dojo sessie over DP23 (TO & Testplan). Check eerst mijn POLARIS mastery en relevante schooldocumenten.">${h("target",{size:11})} Study Dojo: DP23</button>
                <button class="cmd-chip" data-action="alie-quick-prompt" data-mode="dojo" data-prompt="ALIE, start een korte Study Dojo diagnose over Python M1\u2013M2 (Variabelen, Strings, Lists & Loops) uit Python Crash Course.">${h("book",{size:11})} Python M1\u2013M2</button>
              </div>
            </div>`:`
            ${l.map(v=>`
              <article class="alie-msg is-${s(v.role)}">
                <div class="alie-msg-head">
                  <strong>${v.role==="user"?"YOU":v.role==="error"?"SYSTEM":"ALIE"}</strong>
                  <span>${v.durationSeconds?`${v.durationSeconds.toFixed(1)}s &middot; `:""}${s(M(v.createdAt))}</span>
                </div>
                ${v.tools&&v.tools.length>0?`<div class="alie-tools-row">${v.tools.map($=>`<span class="tag tag-info">${s($)}</span>`).join("")}</div>`:""}
                <div class="alie-md">${v.role==="user"?`<p>${s(v.content).replace(/\n/g,"<br/>")}</p>`:Z(v.content)}</div>
              </article>`).join("")}
            ${t.alieStreaming?`
              <article class="alie-msg is-assistant">
                <div class="alie-msg-head">
                  <strong>ALIE // STREAMING</strong>
                  <span>LIVE</span>
                </div>
                <div id="alie-stream-tools" class="alie-tools-row">
                  ${t.alieStreamTools.map(v=>`<span class="tag tag-info">${s(v)}</span>`).join("")}
                </div>
                <div id="alie-stream-body" class="alie-md">
                  ${t.alieStreamText?`${Z(t.alieStreamText)}<span class="alie-cursor"></span>`:'<span class="band-meta">CHECKING POLARIS CONTEXT...</span><span class="alie-cursor"></span>'}
                </div>
              </article>`:""}`}
        </div>

        <div class="alie-composer">
          <div class="alie-composer-row">
            <textarea id="alie-chat-input" placeholder="Stuur een bericht naar ALIE (Voorbereiden, Study Dojo, Python, rooster, taken)..." ${t.alieStreaming?"disabled":""}>${s(t.alieDraft)}</textarea>
            ${t.alieStreaming?`<button class="btn btn-danger" style="min-height:44px;" data-action="alie-stop">${h("close",{size:13})} Stop</button>`:`<button class="btn btn-primary" style="min-height:44px;" data-action="alie-send">${h("arrowRight",{size:14})} Send</button>`}
          </div>
        </div>
      </section>
    </div>
  `}var le=[{key:"Analyseren",short:"ANALYSEREN"},{key:"Adviseren",short:"ADVISEREN"},{key:"Ontwerpen",short:"ONTWERPEN"},{key:"Realiseren",short:"REALISEREN"},{key:"Manage & Control",short:"MANAGE & CTRL"}];function me(t){let a=String(t||""),l=a.match(/(\d+(?:\.\d+)?)\s*\(\s*(\d+(?:\.\d+)?)\s*\)/)||a.match(/(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/);if(!l)return{got:0,max:0,ratio:0};let i=Number(l[1]),n=Number(l[2]);return{got:i,max:n,ratio:n>0?Math.min(1,Math.max(0,i/n)):0}}function Fe(t){let a=String(t||"").toLowerCase();return a.includes("boven")?"var(--ok, #34d399)":a.includes("op niveau")?"var(--blue, #42C8FF)":a.includes("ontwikkeling")?"var(--crimson, #FF405C)":"var(--silver, #8996AA)"}function Ie(t){if(!t||!t.scores)return'<div class="empty-hairline">No Kennismeting data available for radar projection.</div>';let a=175,l=122,i=70,n=(b,u)=>{let m=-Math.PI/2+b*2*Math.PI/le.length;return[a+Math.cos(m)*i*u,l+Math.sin(m)*i*u]},e=[1,.66,.33].map(b=>`<polygon points="${le.map((m,I)=>n(I,b).map(R=>R.toFixed(1)).join(",")).join(" ")}" fill="none" stroke="${b===1?"var(--blue-line, rgba(66,200,255,0.34))":"var(--line, rgba(234,242,255,0.1))"}" stroke-width="${b===1?"1.15":"0.9"}" ${b===.66?'stroke-dasharray="3 3"':""}/>`).join(""),o=le.map((b,u)=>{let[m,I]=n(u,1);return`<line x1="${a}" y1="${l}" x2="${m.toFixed(1)}" y2="${I.toFixed(1)}" stroke="var(--line, rgba(234,242,255,0.1))" stroke-width="1"/>`}).join(""),v=le.map((b,u)=>{let m=t.scores[b.key]||{score:"0 (0)",level:""},I=me(m.score),[R,j]=n(u,Math.max(.08,I.ratio)),[F,O]=n(u,1.22);return{...b,cell:m,...I,x:R,y:j,lx:F,ly:O,color:Fe(m.level)}}),$=v.map(b=>`${b.x.toFixed(1)},${b.y.toFixed(1)}`).join(" "),f=v.map(b=>`<circle cx="${b.x.toFixed(1)}" cy="${b.y.toFixed(1)}" r="3.8" fill="${b.color}" stroke="var(--void, #080B12)" stroke-width="1.5"/>`).join(""),y=v.map((b,u)=>{let m=u===0?"middle":u===1||u===2?"start":"end",I=u===0?0:u===1||u===2?5:-5,R=u===0?-12:u===2||u===3?10:3,j=b.max>0?`${b.got}/${b.max}`:"\u2014";return`
        <text x="${(b.lx+I).toFixed(1)}" y="${(b.ly+R).toFixed(1)}" fill="${b.color}" font-size="9.5" font-weight="600" font-family="monospace" text-anchor="${m}">${b.short}</text>
        <text x="${(b.lx+I).toFixed(1)}" y="${(b.ly+R+11).toFixed(1)}" fill="var(--silver, #8996AA)" font-size="9" font-family="monospace" text-anchor="${m}">${j}</text>
      `}).join("");return`
    <svg class="competency-radar-svg" viewBox="0 0 350 248" role="img" aria-label="${t.code} competency radar">
      <defs>
        <radialGradient id="radarFillGrad" cx="50%" cy="50%" r="58%">
          <stop offset="0%" stop-color="#42C8FF" stop-opacity="0.34"/>
          <stop offset="72%" stop-color="#147DCE" stop-opacity="0.18"/>
          <stop offset="100%" stop-color="#FF405C" stop-opacity="0.14"/>
        </radialGradient>
      </defs>
      <path d="M${a} ${l-3.5} L${a+3.5} ${l} L${a} ${l+3.5} L${a-3.5} ${l} Z" fill="#FF405C" opacity="0.85"/>
      ${e}
      ${o}
      <polygon points="${$}" fill="url(#radarFillGrad)" stroke="#42C8FF" stroke-width="1.75" stroke-linejoin="round"/>
      ${f}
      ${y}
    </svg>
  `}function Te({state:t,bridge:a,coreStatus:l}){let i=t.dashboard;if(!i)return`
      <div class="orbit-home" style="justify-content:center;align-items:center;">
        <canvas id="orbitCoreCanvas" class="orbit-canvas"></canvas>
        <div class="core-kicker">INITIALIZING POLARIS CORE</div>
      </div>`;let n=i.syncHealth,e=[...i.todayClasses,...i.upcomingClasses].slice(0,4),o=i.urgentTasks.find(x=>x.status==="in_progress")||i.urgentTasks[0]||null,v=i.urgentTasks.filter(x=>x!==o).slice(0,2),$=i.activeProjects.find(x=>x.id==="python")||i.activeProjects[0]||null,f=i.activeProjects.find(x=>x.id==="polaris")||null,y=i.latestKennismeting||t.schoolResults.filter(x=>x.category==="kennismeting").slice(-1)[0]||null,b=y?.scores?Object.entries(y.scores).map(([x,U])=>({comp:x,...U,ratio:me(U.score).ratio})).sort((x,U)=>U.ratio-x.ratio):[],u=b[0]||null,m=b.length>1?b[b.length-1]:null,I=Array.isArray(i.inRepairMastery)?i.inRepairMastery.slice(0,2):t.mastery.filter(x=>x.state==="In Repair").slice(0,2),R=i.studySnapshot?.inRepair??I.length,j=o?Se(o.dueIso,i.todayDate):"",F=e[0]||null,O=F?se(F.startIso,F.endIso,F.isAllDay):null,D="";n.timetableConfigured?n.timetableLatest?.status==="error"?D=`<div class="alert-strip danger"><span>Last timetable sync failed (cached classes preserved): ${s(n.timetableLatest.errorMessage)}</span><button class="btn btn-sm btn-primary" data-action="sync-timetable">Retry</button></div>`:n.timetableStale&&(D=`<div class="alert-strip info"><span>Timetable cache is over 6h old (last sync: ${s(M(n.timetableLastSuccess?.finishedAt))}).</span><button class="btn btn-sm btn-blue" data-action="sync-timetable">Refresh</button></div>`):D='<div class="alert-strip warn"><span>Windesheim timetable feed is not configured. Add it safely in Telemetry.</span><button class="btn btn-sm" data-action="go-tab" data-tab="sync">Configure</button></div>';let L=i.counts.schoolDocuments??0,E=a.canMessageAlie?"Prompt ALIE directly, or run /search, /task, /sync, /python, /results...":`Search ${L} school docs & vault notes, or run /task <title>, /sync, /python, /results...`,N=n.timetableConfigured?n.timetableLatest?.status==="error"?"SYNC ERROR":n.timetableStale?"STALE (>6H)":"SYNCED":"UNCONFIGURED",z=!n.timetableConfigured||n.timetableStale?"is-warn":n.timetableLatest?.status==="error"?"is-crimson":"is-ok",A=l==="error"||l==="thinking"?"is-crimson":l==="attention"?"is-warn":"";return`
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
          <span class="core-metric-val ${z}">${N}</span>
        </div>
      </div>

      <div class="orbit-grid">
        <!-- UPPER LEFT: 01 // ACTIVE DELIVERABLE LOCK (Crimson Command Accent) -->
        <section class="hud-bracket is-command">
          <div class="hud-head">
            <span>01 // DELIVERABLE LOCK</span>
            <button class="hud-link" data-action="go-tab" data-tab="school">OPEN &rarr;</button>
          </div>
          ${o?`
            <div class="hud-title">${s(o.title)}</div>
            <div class="hud-line">
              <span>Status</span>
              <strong class="mono" style="color:${o.status==="in_progress"?"var(--warn)":"var(--crimson)"};">${o.status==="in_progress"?"WORKING ON":s(o.priority)}${j?` &middot; ${s(j.toUpperCase())}`:""}</strong>
            </div>
            <div class="hud-line">
              <span>Deadline</span>
              <strong class="mono">${s(o.dueIso?M(o.dueIso):o.deadlineLabel||"In class")}</strong>
            </div>
            ${v.map(x=>`<div class="hud-line"><span>${s(x.title)}</span><span class="mono">${s(x.dueIso?x.dueIso.slice(5,10):x.deadlineLabel)}</span></div>`).join("")}
            <div class="form-row" style="margin-top:4px;">
              <button class="btn btn-sm btn-primary" data-action="complete-task" data-id="${o.id}">${h("check",{size:12})} Mark Done</button>
              ${a.canMessageAlie?`<button class="btn btn-sm btn-blue" data-action="ask-dojo" data-topic="${s(o.title)}">Ask ALIE</button>`:""}
            </div>`:`<div class="hud-title">No urgent deadlines</div><div class="hud-line"><span>All active deliverables clear</span><span class="mono">${i.counts.openTasks} open</span></div>`}
        </section>

        <!-- CENTERPIECE: POLARIS DUAL-COLOR AI CORE -->
        <div class="orbit-core-column">
          <canvas id="orbitCoreCanvas" class="orbit-canvas" title="Click to focus POLARIS command bar"></canvas>
          <div class="core-kicker ${A}">POLARIS CORE // ${s(l.toUpperCase())}</div>
          <h2 class="core-greeting">${s(ke())}.</h2>
          <p class="core-readout">
            ${o?`Focus on <strong>${s(o.title)}</strong>${j?` (${s(j)})`:""}. `:""}${O?`Next session: <strong>${s(F.summary)}</strong> on ${s(O.day)}.`:`${L} indexed school docs &middot; ${i.counts.openTasks} open items.`}
          </p>
        </div>

        <!-- UPPER RIGHT: 02 // NEXT SCHEDULE VECTOR -->
        <section class="hud-bracket align-right">
          <div class="hud-head">
            <span>02 // SCHEDULE VECTOR</span>
            <button class="hud-link" data-action="go-tab" data-tab="school">TIMETABLE &rarr;</button>
          </div>
          ${e.length>0?`
            <div class="hud-title">${s(e[0].summary)}</div>
            ${e.map((x,U)=>{let Y=se(x.startIso,x.endIso,x.isAllDay);return`<div class="hud-line">
                  <strong class="mono" style="color:${/kennismeting|datapunt/i.test(x.summary)?"var(--crimson)":U===0?"var(--blue)":"var(--silver)"};">${s(Y.day)} ${s(Y.time.split("\u2013")[0])}</strong>
                  <span>${s(x.summary)}${x.location?` [${s(x.location)}]`:""}</span>
                </div>`}).join("")}`:'<div class="hud-title">No cached sessions</div><div class="hud-line"><span>Run timetable sync</span><button class="hud-link" data-action="sync-timetable">SYNC NOW</button></div>'}
        </section>

        <!-- LOWER LEFT: 03 // EXECUTION TRACKS -->
        <section class="hud-bracket">
          <div class="hud-head">
            <span>03 // EXECUTION TRACKS</span>
            <button class="hud-link" data-action="open-python-course">PYTHON &rarr;</button>
          </div>
          ${$?`
            <div class="hud-title">${s($.name)}</div>
            <div class="hud-line"><span>Phase</span><strong>${s($.currentPhase||"Active")}</strong></div>
            <div class="hud-line"><span>Progress</span><span class="mono">${$.doneTasks}/${$.openTasks+$.doneTasks} completed &middot; Self-paced</span></div>
            ${H($.doneTasks,$.openTasks+$.doneTasks,11,{tone:"blue"})}
            ${f?`<div class="hud-line" style="margin-top:4px;"><span>POLARIS OS</span><span class="mono">${s(f.currentPhase||f.status)}</span></div>`:""}`:'<div class="hud-title">No active tracks</div>'}
        </section>

        <!-- LOWER RIGHT: 04 // COMPETENCY & MEMORY -->
        <section class="hud-bracket align-right">
          <div class="hud-head">
            <span>04 // COMPETENCY &amp; MEMORY</span>
            <button class="hud-link" data-action="go-school-results">RADAR &rarr;</button>
          </div>
          <div class="hud-title">${y?`${s(y.code)} Signal`:"Study Dojo"}</div>
          ${u?`<div class="hud-line"><strong style="color:var(--ok);">${s(u.comp)} ${s(u.score)}</strong><span>${s(u.level)}</span></div>`:""}
          ${m?`<div class="hud-line"><strong style="color:var(--crimson);">${s(m.comp)} ${s(m.score)}</strong><span>${s(m.level)}</span></div>`:""}
          ${I.length>0?`<div class="hud-line"><strong style="color:var(--warn);">In Repair (${R})</strong><span>${s(I[0].topic.slice(0,34))}${I[0].topic.length>34?"\u2026":""}</span></div>`:`<div class="hud-line"><strong class="mono">${i.studySnapshot.verified}/${i.studySnapshot.total}</strong><span>Study Dojo Verified</span></div>`}
          <div class="hud-line">
            <span class="mono">${L} docs &middot; ${i.counts.notes} notes</span>
            <span class="mono">${s(a.modeLabel||"LOCAL")}</span>
          </div>
        </section>
      </div>

      <!-- POLARIS COMMAND INTERFACE -->
      <div class="cmd-dock-wrap">
        ${t.cmdResults?`<div class="cmd-results-tray">
                <div class="band-header">
                  <span class="band-kicker">SEARCH // "${s(t.cmdResults.query)}"</span>
                  <button class="hud-link" data-action="close-cmd-results">CLOSE [ESC]</button>
                </div>
                ${t.cmdResults.docs.length===0&&t.cmdResults.notes.length===0?'<div class="band-meta">No matching school documents or Knowledge Vault notes.</div>':`
                  ${t.cmdResults.notes.map(x=>`<div class="hud-line"><strong>[NOTE] ${s(x.title)}</strong><button class="hud-link" data-action="go-tab" data-tab="vault">OPEN VAULT</button></div>`).join("")}
                  ${t.cmdResults.docs.map(x=>`<div class="hud-line">
                        <span><strong>[${s(x.courseBlock)}]</strong> ${s(x.tocTitle||x.filename)}</span>
                        ${a.canOpenFile?`<button class="hud-link" data-action="open-file" data-doc-id="${s(x.id)}" data-path="${s(x.absPath)}">OPEN</button>`:`<span class="mono">${s(x.rootName)}</span>`}
                      </div>`).join("")}`}
              </div>`:""}
        <div class="cmd-bar">
          <span class="cmd-prefix">${a.canMessageAlie?"ALIE>":"CMD>"}</span>
          <input id="home-cmd-input" type="text" placeholder="${s(E)}" value="${s(t.cmdInput)}" />
          <span class="cmd-kbd" title="Press / to focus">/</span>
          <button class="btn btn-sm btn-primary" data-action="run-cmd">Execute</button>
        </div>
        <div class="cmd-chips">
          ${a.canMessageAlie?`<button class="cmd-chip is-emphasis" data-action="ask-next-prep">${h("target",{size:11})} Volgende Les Voorbereiden</button>`:""}
          ${a.canMessageAlie?`<button class="cmd-chip is-emphasis" data-action="ask-briefing">${h("spark",{size:11})} Dagelijkse Briefing</button>`:""}
          <button class="cmd-chip" data-action="sync-timetable">${h("sync",{size:11})} Sync Timetable</button>
          <button class="cmd-chip" data-action="go-school-results">${h("award",{size:11})} KM1\u2013KM5 Radar</button>
          <button class="cmd-chip" data-action="open-python-course">${h("book",{size:11})} Python M0\u2013M10</button>
          <button class="cmd-chip" data-action="go-tab" data-tab="vault">${h("vault",{size:11})} Study Dojo</button>
        </div>
      </div>
    </div>
  `}var ze={wettelijke_verplichting:{label:"Wettelijke plicht",cls:"tag-crimson"},exameneis:{label:"CBR Exameneis",cls:"tag-info"},veiligheidsadvies:{label:"Veiligheidsadvies",cls:"tag-ok"},ezelsbruggetje:{label:"Ezelsbruggetje",cls:"tag-warn"}};function ve(t){let a=Math.max(0,Math.floor(t||0)),l=String(Math.floor(a/60)).padStart(2,"0"),i=String(a%60).padStart(2,"0");return`${l}:${i}`}function Ve(t){let a=t.progress,l=t.recommendation;return`
    <div class="mono-split">
      <section class="mono-col">
        <div class="band-header">
          <span class="band-kicker">${h("target",{size:14})} AANBEVOLEN VOLGENDE STAP</span>
          <span class="tag ${t.readiness.ready?"tag-boven":"tag-info"}">${s(t.readiness.statusLabel)}</span>
        </div>

        <div class="track-block" style="border-left:2px solid var(--crimson);">
          <div class="stream-title">${s(l.title)}</div>
          <div class="band-meta" style="font-family:var(--font-sans);color:var(--silver);">${s(l.reason)}</div>
          <div class="form-row" style="margin-top:4px;">
            <button class="btn btn-primary" data-action="driving-rec-go" data-rec-action="${s(l.action)}" data-lesson-id="${s(l.lessonId||"")}" data-topic-id="${s(l.topicId||"")}">${h("play",{size:12})} ${s(l.ctaLabel)}</button>
            <button class="btn btn-blue" data-action="driving-subtab" data-sub="cursus">${h("book",{size:12})} Open Cursus</button>
            <button class="btn" data-action="driving-subtab" data-sub="eind">${h("award",{size:12})} Oefenexamen (50)</button>
          </div>
        </div>

        <div class="band-header" style="margin-top:4px;">
          <span class="band-kicker">${h("car",{size:14})} BEHEERSING PER MODULE (${a.masteredTopics}/${a.totalTopics})</span>
          <span class="band-meta">${a.totalQuestionsInBank} ORIGINELE VRAGEN</span>
        </div>
        ${H(a.masteredTopics,a.totalTopics,10,{tone:"blue"})}

        <div class="stream-list">
          ${t.topics.map(i=>`
            <div class="stream-row ${i.masteryLevel==="extra_oefening"?"is-focus":""}">
              <div class="stream-main">
                <div class="stream-title">
                  <span class="mono" style="color:var(--blue);">${s(i.code)}</span>
                  <span>${s(i.title)}</span>
                  <span class="tag ${i.masteryTagCls}">${s(i.masteryLabel)}</span>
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
                <button class="btn btn-sm btn-blue" data-action="driving-start-practice" data-topic="${s(i.topicId)}" data-mode="practice">Oefen</button>
              </div>
            </div>`).join("")}
        </div>
      </section>

      <section class="mono-col">
        <div class="band-header">
          <span class="band-kicker is-crimson">${h("shield",{size:14})} EXAMENFORMAT &amp; GEREEDHEID</span>
          <span class="band-meta">GEVERIFIEERD ${s(t.lastVerified)}</span>
        </div>

        <div class="track-block">
          <div class="band-meta">OFFICIEEL CBR RIJBEWIJS B (SINDS ${s(t.examSpec.effectiveSince)})</div>
          <div class="hud-line"><span>Examenvragen</span><strong class="mono">${t.examSpec.scoredQuestions} regulier (+ ${t.examSpec.unscoredTestQuestions} test)</strong></div>
          <div class="hud-line"><span>Tijdsduur</span><strong class="mono">${t.examSpec.standardDurationMinutes} min (extra tijd: ${t.examSpec.extendedDurationMinutes} min)</strong></div>
          <div class="hud-line"><span>Offici\xEBle CBR-slaaggrens</span><strong class="mono" style="color:var(--ok);">\u2265 ${t.examSpec.cbrPassScore}/${t.examSpec.scoredQuestions} (max ${t.examSpec.cbrMaxMistakes} fout)</strong></div>
          <div class="hud-line"><span>Strenge POLARIS-norm</span><strong class="mono" style="color:var(--crimson);">${t.examStats.consecutiveStrictStreak}/${t.examStats.strictTarget} \xD7 50/50</strong></div>
          <div class="band-meta" style="font-family:var(--font-sans);color:var(--silver);margin-top:4px;">${s(t.examSpec.formatSummary)}</div>
        </div>

        <div class="band-header">
          <span class="band-kicker">${h("alert",{size:14})} RECENTE FOUTEN (${a.unresolvedMistakes} OPEN)</span>
          <button class="hud-link" data-action="driving-subtab" data-sub="fouten">LOGBOEK &rarr;</button>
        </div>
        ${t.recentMistakes.length===0?'<div class="empty-hairline">Nog geen fouten vastgelegd. Begin met Les 1.1 of start een oefensessie.</div>':`<div class="stream-list">
                ${t.recentMistakes.slice(0,5).map(i=>`
                  <div class="stream-row ${i.resolved?"":"is-focus"}">
                    <div class="stream-main">
                      <div class="stream-title">
                        <span class="tag ${i.resolved?"tag-ok":"tag-danger"}">${i.resolved?"Opgelost":"Open"}</span>
                        <span class="mono">${s(i.topicCode)}</span>
                        <span>${s(i.prompt.slice(0,74))}${i.prompt.length>74?"\u2026":""}</span>
                      </div>
                      <div class="band-meta" style="font-family:var(--font-sans);margin-top:3px;">Denkfout: ${s(i.probableCause)}</div>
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
                      <div class="stream-sub"><span class="mono">${ve(i.elapsedSeconds)}</span><span>${s(M(i.completedAt))}</span></div>
                    </div>
                    <button class="btn btn-sm" data-action="driving-view-exam" data-id="${i.id}">Bekijk</button>
                  </div>`).join("")}
              </div>`}
      </section>
    </div>
  `}function Ge({state:t,d:a}){let l=t.drivingLesson,i=t.drivingSearchResults;return`
    <div class="mono-split left-narrow">
      <section class="mono-col">
        <div class="band-header">
          <span class="band-kicker">${h("book",{size:14})} CURRICULUM (10 MODULES \xB7 20 LESSEN)</span>
        </div>

        <div class="form-row">
          <input id="driving-search-input" class="grow" type="text" placeholder="Zoek op regel, bord, artikel (bijv. mistlicht, art. 15, 750 kg)..." value="${s(t.drivingSearchQuery)}" />
          <button class="btn btn-blue" data-action="driving-search">${h("search",{size:13})} Zoek</button>
        </div>

        ${i?`<div class="track-block" style="border-left:2px solid var(--blue);">
                <div class="band-header">
                  <span class="band-meta">ZOEKRESULTAAT "${s(i.query)}" (${i.lessons.length} lessen, ${i.questions.length} vragen)</span>
                  <button class="hud-link" data-action="driving-clear-search">SLUIT</button>
                </div>
                ${i.lessons.length===0&&i.questions.length===0?'<div class="band-meta">Geen overeenkomsten gevonden.</div>':`
                  ${i.lessons.map(n=>`<div class="hud-line"><span><strong>Les ${s(n.code)}</strong> ${s(n.title)}</span><button class="hud-link" data-action="driving-open-lesson" data-id="${s(n.id)}">OPEN</button></div>`).join("")}
                  ${i.questions.slice(0,5).map(n=>`<div class="hud-line"><span>[VRAAG] ${s(n.prompt.slice(0,62))}\u2026</span><button class="hud-link" data-action="driving-start-practice" data-topic="${s(n.topicId)}" data-mode="practice">OEFEN</button></div>`).join("")}`}
              </div>`:""}

        <div style="display:flex;flex-direction:column;gap:10px;">
          ${a.curriculumSummary.map(n=>{let e=a.topics.find(o=>o.topicId===n.id);return`
              <div class="track-block" style="padding:12px 13px;gap:6px;">
                <div class="band-header">
                  <span class="mono" style="color:var(--blue);font-size:11px;font-weight:700;">${s(n.code)} // ${s(n.title)}</span>
                  ${e?`<span class="tag ${e.masteryTagCls}">${s(e.masteryShort)}</span>`:""}
                </div>
                <div class="stream-list">
                  ${n.lessons.map(o=>`
                    <div class="stream-row ${l?.id===o.id?"is-focus":""}" style="padding:8px 8px 8px 10px;">
                      <div class="stream-main">
                        <div class="stream-title" style="font-size:12.5px;">
                          <span class="tag ${o.completed?"tag-ok":""}">${o.completed?"\u2713":s(o.code)}</span>
                          <span>${s(o.title)}</span>
                          ${o.isManualExtra?'<span class="tag tag-warn">Schakelauto</span>':""}
                        </div>
                        <div class="stream-sub"><span>~${o.estimatedMinutes} min</span><span>${o.questionCount} oefenvragen</span></div>
                      </div>
                      <button class="btn btn-sm ${l?.id===o.id?"btn-primary":"btn-blue"}" data-action="driving-open-lesson" data-id="${s(o.id)}">Open</button>
                    </div>`).join("")}
                </div>
              </div>`}).join("")}
        </div>
      </section>

      <section class="mono-col">
        ${l?`
          <div class="band-header">
            <span class="band-kicker">${h("book",{size:14})} LES ${s(l.code)} // ${s(l.moduleTitle)}</span>
            <div class="stream-actions">
              <span class="tag ${l.completed?"tag-ok":"tag-info"}">${l.completed?"Afgerond":"Bezig"}</span>
              ${l.isManualExtra?'<span class="tag tag-warn">Schakelauto + Theorie</span>':""}
            </div>
          </div>

          <h2 style="margin:0;font-size:19px;font-weight:600;color:var(--text);">${s(l.title)}</h2>
          <p style="margin:0;color:var(--silver);line-height:1.6;">${s(l.intro)}</p>

          ${l.diagramSvg||""}

          <!-- 1. BEGRIPPENLIJST -->
          <div class="track-block">
            <div class="band-kicker" style="font-size:10.5px;">BEGRIPPEN &amp; VERKEERSTERMEN</div>
            ${l.glossary.map(n=>`<div class="hud-line" style="flex-direction:column;align-items:flex-start;gap:2px;"><strong>${s(n.term)}</strong><span>${s(n.def)}</span></div>`).join("")}
          </div>

          <!-- 2. EXACTE REGELS, UITZONDERINGEN & BRONNEN -->
          <div style="display:flex;flex-direction:column;gap:10px;">
            <div class="band-kicker" style="font-size:10.5px;">EXACTE REGELS, UITZONDERINGEN &amp; OFFICIELE BRON</div>
            ${l.rules.map(n=>{let e=ze[n.type]||{label:n.type,cls:""};return`
              <div class="driving-rule-card">
                <div class="band-header">
                  <strong style="color:var(--text);">${s(n.title)}</strong>
                  <span class="tag ${e.cls}">${s(e.label)}</span>
                </div>
                <p style="margin:6px 0;color:var(--text);">${s(n.rule)}</p>
                <div class="band-meta" style="font-family:var(--font-sans);color:var(--silver);"><strong>Wanneer:</strong> ${s(n.when)}</div>
                <div class="band-meta" style="font-family:var(--font-sans);color:var(--warn);margin-top:3px;"><strong>Uitzonderingen:</strong> ${s(n.exceptions)}</div>
                <div class="band-meta" style="font-family:var(--font-sans);color:var(--silver);margin-top:3px;"><strong>Waarom:</strong> ${s(n.why)}</div>
                <div class="stream-sub" style="margin-top:6px;">
                  <span class="tag tag-info">${s(n.articleRef)}</span>
                  <span class="mono">Gecontroleerd: ${s(n.verifiedAt)}</span>
                </div>
              </div>`}).join("")}
          </div>

          <!-- 3. PRAKTIJKVOORBEELDEN & EXAMENVALLEN -->
          <div class="vitals-grid">
            <div class="vitals-card">
              <div class="band-kicker" style="font-size:10.5px;">PRAKTIJKVOORBEELDEN</div>
              <ul style="margin:0;padding-left:18px;color:var(--silver);display:flex;flex-direction:column;gap:6px;">
                ${l.examples.map(n=>`<li>${s(n)}</li>`).join("")}
              </ul>
            </div>
            <div class="vitals-card" style="border-left:2px solid var(--crimson);">
              <div class="band-kicker is-crimson" style="font-size:10.5px;">VEELGEMAAKTE FOUTEN &amp; EXAMENVALLEN</div>
              <ul style="margin:0;padding-left:18px;color:var(--silver);display:flex;flex-direction:column;gap:6px;">
                ${l.pitfalls.map(n=>`<li>${s(n)}</li>`).join("")}
              </ul>
            </div>
          </div>

          <!-- 4. VERGELIJKINGEN -->
          <div class="table-wrap">
            <table>
              <thead><tr><th>Regel / Situatie A</th><th>Niet verwarren met B</th></tr></thead>
              <tbody>
                ${l.comparisons.map(n=>`<tr><td>${s(n.left)}</td><td style="color:var(--blue);">${s(n.right)}</td></tr>`).join("")}
              </tbody>
            </table>
          </div>

          <!-- 5. PERSOONLIJKE NOTITIES & LES AFRONDEN -->
          <div class="track-block">
            <div class="band-header">
              <span class="band-kicker" style="font-size:10.5px;">PERSOONLIJKE LESNOTITIES</span>
              <div class="stream-actions">
                <button class="btn btn-sm btn-blue" data-action="driving-save-lesson-notes" data-id="${s(l.id)}">Bewaar notitie</button>
                <button class="btn btn-sm ${l.completed?"":"btn-primary"}" data-action="driving-toggle-lesson-complete" data-id="${s(l.id)}" data-completed="${l.completed?"1":"0"}">${h("check",{size:12})} ${l.completed?"Gemarkeerd als afgerond":"Markeer les afgerond"}</button>
              </div>
            </div>
            <textarea id="driving-lesson-note" placeholder="Schrijf hier je eigen ezelsbruggetje of lastige punten voor deze les...">${s(l.userNotes||"")}</textarea>
            <div class="form-row" style="justify-content:space-between;">
              <div>
                ${l.prevLessonId?`<button class="btn btn-sm" data-action="driving-open-lesson" data-id="${s(l.prevLessonId)}">&larr; Vorige les</button>`:""}
                ${l.nextLessonId?`<button class="btn btn-sm btn-blue" data-action="driving-open-lesson" data-id="${s(l.nextLessonId)}">Volgende les &rarr;</button>`:""}
              </div>
              <button class="btn btn-sm btn-primary" data-action="driving-start-practice" data-lesson="${s(l.id)}" data-topic="${s(l.moduleId)}" data-mode="lesson">${h("play",{size:12})} Start korte lestoets (${l.questions.length} vragen)</button>
            </div>
          </div>`:'<div class="empty-hairline">Kies een les links (start bij Les 1.1 als je vanaf nul begint) om de volledige uitleg, voorbeelden, examenvallen en korte oefentoets te openen.</div>'}
      </section>
    </div>
  `}function Ue({state:t,d:a}){let l=t.drivingPracticeQuestions||[],i=t.drivingPracticeIndex||0,n=l[i]||null,e=t.drivingLastFeedback;return`
    <section class="mono-band">
      <div class="band-header">
        <span class="band-kicker">${h("target",{size:14})} ADAPTIEF OEFENEN &amp; TOETSEN</span>
        <span class="band-meta">ANTWOORDEN BLIJVEN VERBORGEN TOT JE KIEST</span>
      </div>

      <div class="form-row">
        <select id="driving-practice-topic" aria-label="Kies onderwerp">
          <option value="">Alle onderwerpen (gemengd)</option>
          ${a.topics.map(o=>`<option value="${s(o.topicId)}" ${t.drivingPracticeTopic===o.topicId?"selected":""}>${s(o.code)} \u2014 ${s(o.title)} (${s(o.masteryShort)})</option>`).join("")}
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
              <span class="tag">${s(n.type)}</span>
              <span class="tag ${n.difficulty==="moeilijk"?"tag-crimson":n.difficulty==="gemiddeld"?"tag-warn":"tag-ok"}">${s(n.difficulty)}</span>
            </div>
            <span class="band-meta mono">${s(n.articleRef)}</span>
          </div>

          ${n.diagramSvg||""}

          <div style="font-size:15.5px;font-weight:600;color:var(--text);line-height:1.5;">${s(n.prompt)}</div>

          <div class="driving-options">
            ${n.options.map((o,v)=>{let $="";e&&e.questionId===n.id&&(v===e.correctIndex?$="is-correct":v===e.selectedIndex&&!e.isCorrect&&($="is-wrong"));let f=String.fromCharCode(65+v);return`
              <button class="driving-option-btn ${$}" data-action="driving-answer" data-qid="${s(n.id)}" data-idx="${v}" ${e&&e.questionId===n.id?"disabled":""}>
                <span class="driving-opt-key">${f}</span>
                <span>${s(o)}</span>
              </button>`}).join("")}
          </div>

          ${e&&e.questionId===n.id?`
            <div class="driving-feedback ${e.isCorrect?"is-ok":"is-wrong"}">
              <div class="band-header">
                <strong style="color:${e.isCorrect?"var(--ok)":"var(--crimson)"};">${e.isCorrect?"\u2713 GOED BEANTWOORD":"\u2715 FOUT BEANTWOORD \u2014 DENKFOUT GEVONDEN"}</strong>
                <span class="tag ${e.topicProgress.masteryTagCls}">${s(e.topicProgress.masteryLabel)} (${e.topicProgress.accuracyPct}%)</span>
              </div>
              ${!e.isCorrect&&e.probableCause?`<div style="margin-top:6px;color:var(--warn);"><strong>Vermoedelijke denkfout:</strong> ${s(e.probableCause)}</div>`:""}
              <p style="margin:8px 0 4px;color:var(--text);line-height:1.55;">${s(e.explanation)}</p>
              <div class="stream-sub">
                <span class="tag tag-info">${s(e.articleRef)}</span>
                <span class="mono">Bron gecontroleerd: ${s(e.verifiedAt)}</span>
              </div>
              <div class="form-row" style="margin-top:10px;">
                ${!e.isCorrect&&e.followUpQuestion?'<button class="btn btn-primary" data-action="driving-load-followup">Nieuwe vraag over dit onderwerp &rarr;</button>':""}
                ${i+1<l.length?'<button class="btn btn-blue" data-action="driving-next-question">Volgende vraag &rarr;</button>':'<button class="btn btn-blue" data-action="driving-load-practice" data-mode="practice">Nieuwe oefenset laden</button>'}
              </div>
            </div>`:""}
        </div>`:'<div class="empty-hairline">Kies een onderwerp of klik op <strong>Start oefenset</strong> om met originele CBR-oefenvragen te trainen.</div>'}
    </section>
  `}function qe({state:t,d:a}){let l=t.drivingMistakes||[],i=l.filter(n=>!n.resolved).length;return`
    <section class="mono-band">
      <div class="band-header">
        <span class="band-kicker is-crimson">${h("alert",{size:14})} PERSOONLIJK FOUTENLOGBOEK (${i} OPEN / ${l.length} TOTAAL)</span>
        <div class="stream-actions">
          <select id="driving-mistake-topic" aria-label="Filter fouten op onderwerp">
            <option value="">Alle onderwerpen</option>
            ${a.topics.map(n=>`<option value="${s(n.topicId)}" ${t.drivingMistakeTopic===n.topicId?"selected":""}>${s(n.code)} \u2014 ${s(n.title)}</option>`).join("")}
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
                      <span class="mono" style="color:var(--blue);">${s(n.topicCode)}</span>
                      <span>${s(n.prompt)}</span>
                    </div>
                    <div class="stream-sub">
                      <span style="color:var(--crimson);">Jouw keuze: ${s(n.selectedOption)}</span>
                      <span style="color:var(--ok);">Juist: ${s(n.correctOption)}</span>
                    </div>
                    <div class="band-meta" style="font-family:var(--font-sans);color:var(--warn);margin-top:4px;"><strong>Denkfout:</strong> ${s(n.probableCause)}</div>
                    <div class="band-meta" style="font-family:var(--font-sans);margin-top:3px;">${s(n.explanation)} <span class="mono">(${s(n.articleRef)})</span></div>
                  </div>
                  <div class="stream-actions">
                    <button class="btn btn-sm btn-blue" data-action="driving-start-practice" data-topic="${s(n.topicId)}" data-mode="review">Herstel</button>
                  </div>
                </div>`).join("")}
            </div>`}
    </section>
  `}function Ke(t){return`
    <section class="mono-band">
      <div class="band-header">
        <span class="band-kicker">${h("award",{size:14})} VOORTGANG, BEHEERSING &amp; GESPREIDE HERHALING</span>
        <span class="band-meta">CURSUS v${s(t.version)} \xB7 GECONTROLEERD ${s(t.lastVerified)}</span>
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
            ${t.topics.map(a=>`
              <tr>
                <td><strong class="mono" style="color:var(--blue);">${s(a.code)}</strong> ${s(a.title)}</td>
                <td><span class="tag ${a.masteryTagCls}">${s(a.masteryLabel)}</span></td>
                <td class="mono">${a.lessonsCompleted}/${a.totalLessons}</td>
                <td class="mono">${a.attempts>0?`${a.accuracyPct}% (${a.correct}/${a.attempts})`:"\u2014"} \xB7 ${a.uniqueCorrectCount}/${a.totalQuestions}</td>
                <td class="mono">${a.hardCorrect}/${a.hardAttempts}</td>
                <td>
                  <select id="driving-conf-${s(a.topicId)}" name="driving-conf-${s(a.topicId)}" class="driving-conf-select" data-topic-id="${s(a.topicId)}" aria-label="Zekerheid ${s(a.code)}">
                    <option value="onzeker" ${a.confidence==="onzeker"?"selected":""}>Onzeker</option>
                    <option value="gemiddeld" ${a.confidence==="gemiddeld"?"selected":""}>Gemiddeld</option>
                    <option value="zeker" ${a.confidence==="zeker"?"selected":""}>Zeker</option>
                  </select>
                </td>
                <td class="mono">${a.nextReviewAt?`${a.dueForReview?'<span class="tag tag-warn">Nu</span> ':""}${s(M(a.nextReviewAt))}`:"\u2014"}</td>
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
            ${t.sources.map(a=>`
              <tr>
                <td><strong>${s(a.name)}</strong></td>
                <td style="color:var(--silver);">${s(a.scope)}</td>
                <td class="mono" style="font-size:11px;color:var(--blue);">${s(a.url)}</td>
                <td class="mono">${s(a.verifiedAt)}</td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </section>
  `}function He({state:t,d:a}){let l=t.drivingActiveExam,i=t.drivingExamReview;if(l&&l.status==="in_progress"){let n=t.drivingExamIndex||0,e=l.questions[n],o=t.drivingExamAnswers||{},v=Object.keys(o).length,$=Math.max(0,l.durationSeconds-(t.drivingExamElapsedSec||0));return`
      <section class="mono-band">
        <div class="band-header">
          <span class="band-kicker is-crimson">${h("clock",{size:14})} CBR-OEFENEXAMEN #${l.id} \u2014 EXAMENOMSTANDIGHEDEN</span>
          <div class="stream-actions">
            <span class="driving-timer ${$<=300?"is-low":""}" id="driving-exam-timer">${ve($)}</span>
            <span class="tag tag-info">${v}/${l.questionCount} BEANTWOORD</span>
            <button class="btn btn-sm btn-primary" data-action="driving-submit-exam">Inleveren &amp; Nakijken</button>
          </div>
        </div>

        <div class="driving-exam-grid" aria-label="Vraagnavigatie">
          ${l.questions.map((f,y)=>{let b=o[f.id]!==void 0;return`<button class="exam-cell ${y===n?"is-current":""} ${b?"is-answered":""}" data-action="driving-exam-jump" data-idx="${y}">${y+1}</button>`}).join("")}
        </div>

        ${e?`
          <div class="track-block" style="max-width:860px;">
            <div class="band-header">
              <span class="tag tag-info">VRAAG ${n+1} VAN ${l.questionCount}</span>
              <span class="tag">${s(e.type)}</span>
            </div>
            ${e.diagramSvg||""}
            <div style="font-size:15.5px;font-weight:600;color:var(--text);line-height:1.5;">${s(e.prompt)}</div>
            <div class="driving-options">
              ${e.options.map((f,y)=>{let b=o[e.id]===y,u=String.fromCharCode(65+y);return`
                <button class="driving-option-btn ${b?"is-selected":""}" data-action="driving-exam-pick" data-qid="${s(e.id)}" data-idx="${y}">
                  <span class="driving-opt-key">${u}</span>
                  <span>${s(f)}</span>
                </button>`}).join("")}
            </div>
            <div class="form-row" style="justify-content:space-between;margin-top:8px;">
              <button class="btn" data-action="driving-exam-jump" data-idx="${Math.max(0,n-1)}" ${n===0?"disabled":""}>&larr; Vorige</button>
              ${n+1<l.questionCount?`<button class="btn btn-blue" data-action="driving-exam-jump" data-idx="${n+1}">Volgende &rarr;</button>`:`<button class="btn btn-primary" data-action="driving-submit-exam">Examen inleveren (${v}/${l.questionCount})</button>`}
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
        <span>${s(a.readiness.disclaimer)}</span>
      </div>

      <div class="vitals-grid">
        <div class="vitals-card">
          <div class="band-kicker" style="font-size:10.5px;">GEREEDHEIDSCHECKLIST</div>
          ${a.readiness.checks.map(n=>`
            <div class="hud-line">
              <span>${n.done?"\u2713":"\u25CB"} ${s(n.label)}</span>
              <span class="tag ${n.done?"tag-ok":"tag-warn"}">${s(n.detail)}</span>
            </div>`).join("")}
        </div>

        <div class="vitals-card">
          <div class="band-kicker" style="font-size:10.5px;">OPEENVOLGENDE 50/50 REEKS</div>
          <div class="hud-line"><span>Huidige foutloze reeks</span><strong class="mono" style="color:var(--crimson);">${a.examStats.consecutiveStrictStreak} / ${a.examStats.strictTarget}</strong></div>
          ${H(a.examStats.consecutiveStrictStreak,a.examStats.strictTarget,5,{tone:"ok"})}
          <div class="hud-line"><span>Gemaakte volledige examens</span><strong class="mono">${a.examStats.fullExamCount}</strong></div>
          <div class="hud-line"><span>Beste score</span><strong class="mono">${a.examStats.bestScore}/50</strong></div>
          <div class="hud-line"><span>Gemiddelde score</span><strong class="mono">${a.examStats.avgScore!==null?`${a.examStats.avgScore}/50`:"\u2014"}</strong></div>
        </div>
      </div>

      ${i?`
        <div class="track-block" style="border-left:2px solid ${i.passedStrict?"var(--ok)":i.passedCbr?"var(--blue)":"var(--crimson)"};">
          <div class="band-header">
            <span class="band-kicker">UITSLAG OEFENEXAMEN #${i.id}: ${i.score}/${i.questionCount} (${ve(i.elapsedSeconds)})</span>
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
                    <td><strong class="mono">${s(n.code)}</strong> ${s(n.title)}</td>
                    <td class="mono">${n.correct}/${n.total} (${n.pct}%)</td>
                    <td><span class="tag ${n.pct===100?"tag-ok":n.pct>=80?"tag-warn":"tag-danger"}">${n.pct===100?"Foutloos":"Herhaling nodig"}</span></td>
                    <td>${n.pct<100?`<button class="btn btn-sm btn-blue" data-action="driving-start-practice" data-topic="${s(n.topicId)}" data-mode="review">Train zwak punt</button>`:"\u2014"}</td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>

          <div class="band-meta">FOUT BEANTWOORDE VRAGEN (${(i.reviewItems||[]).filter(n=>!n.isCorrect).length})</div>
          <div class="stream-list">
            ${(i.reviewItems||[]).filter(n=>!n.isCorrect).map(n=>`
              <div class="stream-row is-focus">
                <div class="stream-main">
                  <div class="stream-title">${s(n.prompt)}</div>
                  <div class="stream-sub">
                    <span style="color:var(--crimson);">Jouw antwoord: ${n.selectedIndex>=0?s(n.options[n.selectedIndex]):"Niet beantwoord"}</span>
                    <span style="color:var(--ok);">Juist: ${s(n.options[n.correctIndex])}</span>
                  </div>
                  <div class="band-meta" style="font-family:var(--font-sans);margin-top:4px;">${s(n.explanation)} <span class="mono">(${s(n.articleRef)})</span></div>
                </div>
              </div>`).join("")||`<div class="empty-hairline" style="color:var(--ok);">Foutloos examen! Alle ${i.questionCount} vragen juist beantwoord.</div>`}
          </div>
        </div>`:""}
    </section>
  `}function Ae({state:t}){let a=t.drivingDashboard;if(!a)return'<div class="mono-band"><div class="empty-hairline">POLARIS // RIJBEWIJSACADEMIE wordt geladen...</div></div>';let l=t.drivingSubTab||"overzicht",i=[{id:"overzicht",label:"A // Overzicht"},{id:"cursus",label:`B // Cursus (${a.progress.completedLessons}/${a.progress.totalLessons})`},{id:"oefenen",label:"C // Oefenen"},{id:"fouten",label:`D // Foutenlogboek (${a.progress.unresolvedMistakes})`},{id:"voortgang",label:"E // Voortgang & Bronnen"},{id:"eind",label:`F // Eindvoorbereiding (${a.examStats.consecutiveStrictStreak}/${a.examStats.strictTarget})`}],n="";return l==="overzicht"?n=Ve(a):l==="cursus"?n=Ge({state:t,d:a}):l==="oefenen"?n=Ue({state:t,d:a}):l==="fouten"?n=qe({state:t,d:a}):l==="voortgang"?n=Ke(a):l==="eind"&&(n=He({state:t,d:a})),`
    <div class="monolith-page">
      <div class="sub-strip">
        <div class="sub-tabs" role="tablist">
          ${i.map(e=>`<button class="sub-tab ${l===e.id?"active":""}" data-action="driving-subtab" data-sub="${e.id}">${s(e.label)}</button>`).join("")}
        </div>
        <span class="band-meta">POLARIS // RIJBEWIJSACADEMIE (B \xB7 SCHAKELAUTO)</span>
      </div>

      <div class="workspace-summary-bar">
        <div class="summary-stats">
          <span class="summary-stat is-blue">VOORTGANG: <strong>${a.progress.coursePct}%</strong></span>
          <span class="summary-stat">LESSEN: <strong>${a.progress.completedLessons}/${a.progress.totalLessons}</strong></span>
          <span class="summary-stat is-ok">BEHEERST: <strong>${a.progress.masteredTopics}/${a.progress.totalTopics}</strong></span>
          <span class="summary-stat ${a.progress.unresolvedMistakes>0?"is-crimson":""}">OPEN FOUTEN: <strong>${a.progress.unresolvedMistakes}</strong></span>
          <span class="summary-stat">50/50 REEKS: <strong>${a.examStats.consecutiveStrictStreak}/${a.examStats.strictTarget}</strong></span>
        </div>
      </div>

      ${n}
    </div>
  `}function Ce({state:t,bridge:a}){let l=t.projects.map(o=>`<option value="${s(o.id)}">${s(o.name)}</option>`).join(""),i=t.tasks.filter(o=>o.status!=="done").length,n=t.tasks.filter(o=>o.status==="in_progress").length,e=t.projects.filter(o=>!!o.blocker).length;return`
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

          ${t.projects.length===0?'<div class="empty-hairline">No projects tracked yet. Click Discover to scan workspace folders.</div>':t.projects.map(o=>{let v=o.openTasks+o.doneTasks,$=t.editingProjectId===o.id,f=t.decisionProjectId===o.id;return`
              <div class="track-block ${o.blocker?"has-blocker":""}">
                <div class="band-header">
                  <div class="stream-title">
                    <span>${s(o.name)}</span>
                    <span class="tag ${o.priority==="P1"?"tag-crimson":"tag-info"}">${s(o.priority)}</span>
                    <span class="tag">${s(o.status)}</span>
                  </div>
                  <div class="stream-actions">
                    <button class="btn btn-sm" data-action="toggle-edit-project" data-id="${s(o.id)}">${$?"Close":"Edit"}</button>
                    <button class="btn btn-sm btn-blue" data-action="toggle-decision-form" data-id="${s(o.id)}">+ Decision</button>
                    ${a.canAttachContext?`<button class="btn btn-sm" data-action="attach-project" data-id="${s(o.id)}" title="Attach to ALIE">${h("attach",{size:12})}</button>`:""}
                  </div>
                </div>
                <div class="stream-sub">
                  ${o.currentPhase?`<span>${s(o.currentPhase)}</span>`:""}
                  <span class="mono">${o.doneTasks}/${v} DONE</span>
                  <span class="mono">${o.decisions.length} DECISIONS</span>
                </div>
                ${v>0?H(o.doneTasks,v,11,{tone:"blue"}):""}
                ${o.nextStep?`<div class="next-callout"><strong>Next:</strong> ${s(o.nextStep)}</div>`:""}
                ${o.blocker?`<div class="alert-strip danger" style="padding:7px 10px;border:1px solid var(--crimson-line);"><span><strong>Blocker:</strong> ${s(o.blocker)}</span></div>`:""}
                ${o.docs.length>0&&(a.canOpenLocalPath??a.canOpenFile)?`<div class="form-row">
                        <span class="band-meta">DOCS:</span>
                        ${o.docs.slice(0,4).map(y=>`<button class="btn btn-sm btn-ghost" data-action="open-file" data-path="${s(y)}">${h("file",{size:11})} ${s(y.split(/[\\/]/).pop())}</button>`).join("")}
                      </div>`:""}
                ${o.decisions.length>0?`<div class="band-meta" style="font-family:var(--font-sans);color:var(--silver);"><strong style="color:var(--text);">Decision:</strong> ${s(o.decisions[0].decision)}</div>`:""}
                ${f?`<div class="form-row" style="flex-direction:column;align-items:stretch;padding-top:6px;">
                        <input id="dec-title-${s(o.id)}" type="text" placeholder="Decision made..." />
                        <input id="dec-why-${s(o.id)}" type="text" placeholder="Rationale..." />
                        <div class="form-row">
                          <button class="btn btn-sm btn-primary" data-action="save-decision" data-id="${s(o.id)}">Record Decision</button>
                        </div>
                      </div>`:""}
                ${$?`<div style="display:flex;flex-direction:column;gap:8px;padding-top:8px;border-top:1px solid var(--line-faint);">
                        <div class="form-row">
                          <select id="ep-status-${s(o.id)}">
                            ${["active","planned","paused","completed","archived"].map(y=>`<option value="${y}" ${o.status===y?"selected":""}>${y}</option>`).join("")}
                          </select>
                          <select id="ep-priority-${s(o.id)}">
                            ${["P1","P2","P3"].map(y=>`<option value="${y}" ${o.priority===y?"selected":""}>${y}</option>`).join("")}
                          </select>
                          <input id="ep-phase-${s(o.id)}" class="grow" type="text" placeholder="Phase" value="${s(o.currentPhase)}" />
                        </div>
                        <input id="ep-next-${s(o.id)}" type="text" placeholder="Next concrete step" value="${s(o.nextStep)}" />
                        <input id="ep-blocker-${s(o.id)}" type="text" placeholder="Blocker (empty if none)" value="${s(o.blocker)}" />
                        <div class="form-row" style="justify-content:space-between;">
                          <button class="btn btn-sm btn-primary" data-action="save-project" data-id="${s(o.id)}">Save</button>
                          <button class="btn btn-sm btn-danger" data-action="confirm-delete-project" data-id="${s(o.id)}" data-name="${s(o.name)}">Remove</button>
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
                ${t.projects.map(o=>`<option value="${s(o.id)}" ${t.taskFilter.projectId===o.id?"selected":""}>${s(o.name)}</option>`).join("")}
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
            ${t.tasks.length===0?'<div class="empty-hairline">No tasks in this filter.</div>':t.tasks.map(o=>`
                <div class="stream-row ${o.status==="in_progress"?"is-focus":""}">
                  <div class="stream-main">
                    <div class="stream-title" style="${o.status==="done"?"text-decoration:line-through;opacity:0.55;":""}">
                      <span class="tag ${o.priority==="P1"?"tag-crimson":o.priority==="P2"?"tag-info":""}">${s(o.priority)}</span>
                      ${o.status==="in_progress"?'<span class="tag tag-warn">Working On</span>':""}
                      ${o.status==="blocked"?'<span class="tag tag-danger">Blocked</span>':""}
                      <span>${s(o.title)}</span>
                    </div>
                    <div class="stream-sub">
                      <span class="mono">${s(o.dueIso?M(o.dueIso):o.deadlineLabel||"Self-paced")}</span>
                      ${o.projectId?`<span class="tag">${s(o.projectId)}</span>`:""}
                      ${o.recurrenceRule?`<span class="tag">Recurs: ${s(o.recurrenceRule)}</span>`:""}
                    </div>
                    ${o.notes?`<div class="band-meta" style="margin-top:4px;font-family:var(--font-sans);">${s(o.notes.slice(0,150))}${o.notes.length>150?"\u2026":""}</div>`:""}
                  </div>
                  <div class="stream-actions">
                    ${o.status!=="done"?`<button class="btn btn-sm btn-blue" data-action="toggle-task-focus" data-id="${o.id}" data-status="${s(o.status)}" title="${o.status==="in_progress"?"Return to todo":"Mark as working on"}">${h("play",{size:11})} ${o.status==="in_progress"?"Pause":"Focus"}</button>`:""}
                    ${o.status!=="done"?`<button class="btn btn-sm btn-crimson" data-action="complete-task" data-id="${o.id}">${h("check",{size:12})} Done</button>`:""}
                    <button class="btn btn-sm btn-ghost" data-action="confirm-delete-task" data-id="${o.id}" data-title="${s(o.title)}" aria-label="Delete task">${h("trash",{size:13})}</button>
                  </div>
                </div>`).join("")}
          </div>
        </section>
      </div>
    </div>
  `}function Re({state:t,bridge:a}){let l=t.tasks.filter(u=>u.source==="brightspace_html"||u.source==="windesheim_results"),i=t.showCompletedDeadlines?l:l.filter(u=>u.status!=="done"),n=l.filter(u=>u.status==="done").length,e=t.schoolResults.filter(u=>u.category==="kennismeting"),o=e.find(u=>u.code===t.selectedKmCode)||e[e.length-1]||null,v=e[e.length-1]||null,$=t.schoolResults.filter(u=>u.category==="datapunt"&&(!t.resultsBlockFilter||u.courseBlock===t.resultsBlockFilter)),f=[...new Set(t.schoolResults.filter(u=>u.category==="datapunt").map(u=>u.courseBlock))],y=(t.schoolDocs.blocks||[]).map(u=>`<option value="${s(u.courseBlock)}" ${t.schoolFilter.courseBlock===u.courseBlock?"selected":""}>${s(u.courseBlock)} (${u.count})</option>`).join(""),b="";if(t.schoolSubTab==="schedule")b=`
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
            ${t.schedule.length===0?'<div class="empty-hairline">No upcoming sessions cached. Click Sync to fetch your latest Windesheim schedule.</div>':t.schedule.map(u=>{let m=se(u.startIso,u.endIso,u.isAllDay),I=/kennismeting|datapunt/i.test(u.summary);return`
                <div class="stream-row ${I?"is-focus":""}" style="flex-direction:column;">
                  <div class="sched-row">
                    <div class="sched-time">
                      <div class="sched-day">${s(m.day)}</div>
                      <div>${s(m.time)}</div>
                    </div>
                    <div class="stream-main">
                      <div class="stream-title">
                        ${I?'<span class="tag tag-crimson">ASSESSMENT</span>':""}
                        <span>${s(u.summary)}</span>
                      </div>
                      <div class="stream-sub">
                        ${u.location?`<span class="mono">${h("pin",{size:11})} ${s(u.location)}</span>`:""}
                        ${u.teacher?`<span>${s(u.teacher)}</span>`:""}
                      </div>
                      ${u.userPrepNotes?`<div class="next-callout" style="margin-top:6px;"><strong>Prep:</strong> ${s(u.userPrepNotes)}</div>`:""}
                    </div>
                    <div class="stream-actions">
                      <button class="btn btn-sm" data-action="edit-prep" data-uid="${s(u.uid)}">${t.editingEventUid===u.uid?"Close":"Note"}</button>
                      ${a.canMessageAlie?`<button class="btn btn-sm btn-blue" data-action="ask-prep" data-topic="${s(u.summary)}" data-when="${s(`${m.day} ${m.time}`)}" data-loc="${s(u.location||"")}" data-notes="${s(u.userPrepNotes||"")}">Voorbereiden</button>`:""}
                      ${a.canMessageAlie?`<button class="btn btn-sm btn-crimson" data-action="ask-dojo" data-topic="${s(u.summary)}">Dojo</button>`:""}
                    </div>
                  </div>
                  ${t.editingEventUid===u.uid?`<div class="form-row" style="width:100%;margin-top:8px;">
                          <input id="prep-note-input" class="grow" type="text" placeholder="Class preparation notes..." value="${s(u.userPrepNotes)}" />
                          <button class="btn btn-sm btn-primary" data-action="save-prep" data-uid="${s(u.uid)}">Save</button>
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
                      <span class="tag ${u.status==="done"?"tag-ok":u.status==="in_progress"?"tag-warn":"tag-info"}">${s(u.status==="in_progress"?"Working On":u.status)}</span>
                      <span>${s(u.title)}</span>
                    </div>
                    <div class="stream-sub">
                      <span>${s(u.courseBlock)}</span>
                      <span class="mono">${s(u.dueIso?M(u.dueIso):u.deadlineLabel||"In class")}</span>
                    </div>
                    ${u.notes?`<div class="band-meta" style="margin-top:4px;font-family:var(--font-sans);">${s(u.notes.slice(0,160))}${u.notes.length>160?"\u2026":""}</div>`:""}
                  </div>
                  <div class="stream-actions">
                    ${u.status!=="done"?`<button class="btn btn-sm btn-blue" data-action="toggle-task-focus" data-id="${u.id}" data-status="${s(u.status)}">${u.status==="in_progress"?"Pause":"Focus"}</button>`:""}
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
            ${e.map(m=>`<button class="km-btn ${o?.code===m.code?"active":""}" data-action="select-km" data-code="${s(m.code)}">${s(m.code)}</button>`).join("")}
          </div>
        </div>

        <div class="radar-shell">
          <div class="radar-frame">
            ${Ie(o)}
            ${o?.notes?`<div class="band-meta" style="text-align:center;font-family:var(--font-sans);margin-top:6px;">${s(o.notes)}</div>`:""}
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Test</th>${u.map(m=>`<th>${s(m)}</th>`).join("")}</tr></thead>
              <tbody>
                ${e.length===0?'<tr><td colspan="6"><div class="empty-hairline">No Kennismeting records stored yet.</div></td></tr>':e.map(m=>`
                  <tr class="${o?.code===m.code?"is-selected":""}">
                    <td class="mono"><strong>${s(m.code)}</strong></td>
                    ${u.map(I=>{let R=m.scores[I];return R?`<td><span class="tag ${ae(R.level)}" title="${s(R.level)}">${s(R.score)}</span></td>`:'<td class="band-meta">\u2014</td>'}).join("")}
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section class="mono-band">
        <div class="band-header">
          <span class="band-kicker">${h("target",{size:14})} DATAPUNTEN ASSESSMENT LEDGER (${$.length})</span>
          <select id="results-block-filter" aria-label="Filter results by block">
            <option value="">All course blocks</option>
            ${f.map(m=>`<option value="${s(m)}" ${t.resultsBlockFilter===m?"selected":""}>${s(m)}</option>`).join("")}
          </select>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Code</th><th>Block</th><th>Status</th><th>Criteria Breakdown</th></tr></thead>
            <tbody>
              ${$.length===0?'<tr><td colspan="4"><div class="empty-hairline">No Datapunt results match this filter.</div></td></tr>':$.map(m=>`
                <tr>
                  <td><strong class="mono">${s(m.code)}</strong><div class="band-meta" style="font-family:var(--font-sans);">${s(m.title)}</div></td>
                  <td>${s(m.courseBlock)}</td>
                  <td><span class="tag ${ae(m.overallStatus)}">${s(m.overallStatus)}</span></td>
                  <td style="color:var(--silver);">${s(m.notes)}</td>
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
          <input id="school-search-input" class="grow" type="text" placeholder="Search DP23, MQTT, ESP32, SQL, Reader..." value="${s(t.schoolFilter.query)}" />
          <select id="school-block-select" aria-label="Filter docs by block">
            <option value="">All course blocks</option>
            ${y}
          </select>
          <button class="btn btn-primary" data-action="filter-school">${h("search",{size:13})} Search</button>
        </div>
        ${(t.schoolDocs.blocks||[]).length>0?`<div class="chip-row" aria-label="Quick course block filters">
                <button class="filter-chip ${t.schoolFilter.courseBlock?"":"active"}" data-action="pick-school-block" data-block="">All (${t.schoolDocs.totalCount})</button>
                ${t.schoolDocs.blocks.slice(0,8).map(u=>`<button class="filter-chip ${t.schoolFilter.courseBlock===u.courseBlock?"active":""}" data-action="pick-school-block" data-block="${s(u.courseBlock)}">${s(u.courseBlock)} (${u.count})</button>`).join("")}
              </div>`:""}
        <div class="table-wrap">
          <table>
            <thead><tr><th>Document</th><th>Block &amp; Tags</th><th>Root</th>${a.canOpenFile||a.canMessageAlie?"<th>Actions</th>":""}</tr></thead>
            <tbody>
              ${(t.schoolDocs.documents||[]).length===0?'<tr><td colspan="4"><div class="empty-hairline">No matching documents found.</div></td></tr>':t.schoolDocs.documents.map(u=>`
                  <tr>
                    <td>
                      <div class="stream-title">
                        <span class="tag tag-info">${s((u.ext||"").replace(".","").toUpperCase()||"FILE")}</span>
                        <span>${s(u.tocTitle||u.filename)}</span>
                        ${u.isDuplicateContent?'<span class="tag">DUP</span>':""}
                      </div>
                      <div class="band-meta" style="margin-top:2px;">${s(u.relPath)}</div>
                    </td>
                    <td>${s(u.courseBlock)}${u.inferredTag?`<div class="band-meta">${s(u.inferredTag)}</div>`:""}</td>
                    <td class="band-meta">${s(u.rootName)}</td>
                    ${a.canOpenFile||a.canMessageAlie?`<td><div class="stream-actions">
                            ${a.canOpenFile?`<button class="btn btn-sm btn-blue" data-action="open-file" data-doc-id="${s(u.id)}" data-path="${s(u.absPath)}">Open</button>`:""}
                            ${a.canMessageAlie?`<button class="btn btn-sm btn-crimson" data-action="ask-dojo" data-topic="${s(u.tocTitle||u.filename)}">Dojo</button>`:""}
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
          ${v?`<span class="summary-stat">LATEST KM: <strong>${s(v.code)} (${s(v.overallStatus||"recorded")})</strong></span>`:""}
          <span class="summary-stat">INDEXED DOCS: <strong>${t.schoolDocs.totalCount}</strong></span>
        </div>
      </div>
      ${b}
    </div>
  `}function Le({state:t,bridge:a}){let l=t.syncStatus;if(!l)return'<div class="mono-band"><div class="empty-hairline">Loading system telemetry...</div></div>';let i=t.serverVitals,n=t.syncthingInfo?.syncthing||null,e=t.syncthingInfo?.drop||null,o=i&&i.memory.totalBytes>0?Math.round(i.memory.usedBytes/i.memory.totalBytes*100):0,v=i?.disk?.totalBytes?Math.round(i.disk.usedBytes/i.disk.totalBytes*100):0,$=f=>`<span class="tag ${f==="active"?"tag-ok":f==="n/a"?"":"tag-danger"}">${s(f)}</span>`;return`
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
            ${l.timetableSecret?.maskedUrl?`<div class="mono" style="margin-top:6px;color:var(--text);word-break:break-all;">${s(l.timetableSecret.maskedUrl)}</div>`:""}
          </div>
          <div class="form-row">
            <input id="secret-ical-url" class="grow" type="password" placeholder="Update Windesheim HTTPS iCal URL..." />
            <button class="btn btn-primary" data-action="save-ical-url">Save Secret</button>
          </div>
          <div class="form-row">
            <button class="btn btn-blue" data-action="sync-timetable" ${t.syncing?"disabled":""}>${h("sync",{size:12})} Sync Timetable</button>
            <button class="btn" data-action="scan-school">${h("file",{size:12})} Scan School Docs</button>
            ${a.canLogout?`<button class="btn btn-danger" data-action="logout">${h("logout",{size:12})} Sign Out</button>`:""}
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
            ${(l.backups||[]).length===0?'<div class="empty-hairline">No backups created yet.</div>':l.backups.slice(0,5).map(f=>`
                <div class="stream-row">
                  <div class="stream-main">
                    <div class="stream-title mono" style="font-size:11.5px;">${s(f.filename)}</div>
                    <div class="stream-sub"><span>${(f.sizeBytes/1024).toFixed(1)} KB</span><span class="mono">${s(M(f.createdAt))}</span></div>
                  </div>
                  <span class="tag tag-ok">Verified</span>
                </div>`).join("")}
          </div>
        </section>
      </div>

      ${i?`
      <section class="mono-band">
        <div class="band-header">
          <span class="band-kicker">${h("server",{size:14})} 04.C // LIVE FLEET VITALS (${s(i.hostname)})</span>
          <div class="stream-actions">
            <span class="band-meta">${s(i.osName)} &middot; NODE ${s(i.nodeVersion)} &middot; UP ${s(we(i.uptimeSeconds))}</span>
            <button class="btn btn-sm" data-action="refresh">${h("sync",{size:11})} Refresh</button>
          </div>
        </div>
        <div class="vitals-grid">
          <div class="vitals-card">
            <div class="hud-line" style="border-top:none;padding-top:0;">
              <span>Memory Allocation</span>
              <strong class="mono">${ne(i.memory.usedBytes)} / ${ne(i.memory.totalBytes)} GiB (${o}%)</strong>
            </div>
            ${ue(o)}
            ${i.disk?`
            <div class="hud-line" style="margin-top:6px;">
              <span>Storage (Data Volume)</span>
              <strong class="mono">${ne(i.disk.freeBytes)} GiB free / ${ne(i.disk.totalBytes)} GiB (${v}%)</strong>
            </div>
            ${ue(v)}`:""}
            <div class="hud-line" style="margin-top:6px;">
              <span>CPU Load (1m / 5m / 15m)</span>
              <strong class="mono">${i.loadAvg.join(" / ")} (${i.cpuCount} threads)</strong>
            </div>
          </div>

          <div class="vitals-card">
            <div class="band-meta">SYSTEMD SERVICE HEALTH</div>
            ${i.services?`
            <div class="hud-line"><span>polaris-web.service</span>${$(i.services.polarisWeb)}</div>
            <div class="hud-line"><span>syncthing.service</span>${$(i.services.syncthing)}</div>
            <div class="hud-line"><span>antigravity-cli-daemon</span>${$(i.services.alieDaemon)}</div>`:'<div class="hud-line"><span>Linux systemd unit checks</span><span class="band-meta">Reported when running on Debian server host</span></div>'}
            <div class="hud-line"><span>Captured</span><span class="mono">${s(M(i.capturedAt))}</span></div>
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
          <span class="band-meta mono">${s(e?.dropDir||"POLARIS-Drop")}</span>
        </div>
        ${n?.configured&&n?.reachable?`<div class="form-row">${(n.peers||[]).map(f=>`<span class="tag ${f.connected?"tag-ok":"tag-warn"}">${s(f.name)}: ${f.connected?"ONLINE":"OFFLINE"}</span>`).join("")||'<span class="band-meta">No peers paired yet.</span>'}</div>`:'<div class="band-meta" style="font-family:var(--font-sans);">Use <code>polaris_transfer_file</code> on your desktop to safely copy documents into <code>POLARIS-Drop</code> for Syncthing transfer.</div>'}
        <div class="stream-list">
          ${(e?.files||[]).length===0?'<div class="empty-hairline">No files staged in POLARIS-Drop right now.</div>':e.files.map(f=>`
                <div class="stream-row">
                  <div class="stream-main">
                    <div class="stream-title mono" style="font-size:11.5px;">${s(f.relPath)}</div>
                    <div class="stream-sub"><span>${(f.sizeBytes/1024).toFixed(1)} KB</span><span class="mono">${s(M(f.modifiedAt))}</span></div>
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
              ${(l.recentRuns||[]).length===0?'<tr><td colspan="5"><div class="empty-hairline">No synchronization runs logged yet.</div></td></tr>':l.recentRuns.map(f=>`
                  <tr>
                    <td class="mono"><strong>${s(f.source)}</strong></td>
                    <td><span class="tag ${ae(f.status)}">${s(f.status)}</span></td>
                    <td class="mono">+${f.addedCount} / ~${f.updatedCount} / -${f.removedCount}</td>
                    <td class="mono">${s(M(f.finishedAt))}</td>
                    <td style="color:var(--silver);">${s(f.errorMessage||(f.httpStatus?`HTTP ${f.httpStatus}`:"OK"))}</td>
                  </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  `}function Ne({state:t,bridge:a}){let l=[{key:"In Repair",label:"IN REPAIR // PRIORITY FOCUS",cls:"tag-warn"},{key:"Blind Spots",label:"BLIND SPOTS // QUEUED",cls:"tag-danger"},{key:"Verified",label:"VERIFIED MASTERY",cls:"tag-ok"}],i=t.mastery.filter(o=>o.state==="Verified").length,n=t.mastery.filter(o=>o.state==="In Repair").length,e=t.editingNoteId&&t.notes.find(o=>o.id===t.editingNoteId)||null;return`
    <div class="monolith-page">
      <div class="workspace-summary-bar">
        <div class="summary-stats">
          <span class="summary-stat is-blue">VAULT NOTES: <strong>${t.notes.length}</strong></span>
          <span class="summary-stat is-ok">VERIFIED MASTERY: <strong>${i}/${t.mastery.length}</strong></span>
          <span class="summary-stat ${n>0?"is-crimson":""}">IN REPAIR: <strong>${n}</strong></span>
          ${t.noteTag?`<span class="summary-stat is-blue">TAG FILTER: <strong>#${s(t.noteTag)}</strong> <button class="hud-link" data-action="clear-note-tag">[CLEAR]</button></span>`:""}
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
            <input id="vault-search" class="grow" type="text" placeholder="FTS5 full-text search across notes..." value="${s(t.noteQuery)}" />
            <button class="btn btn-blue" data-action="search-notes">${h("search",{size:13})} Search</button>
          </div>
          ${t.showNoteComposer?`<div class="track-block" style="border-left:2px solid var(--blue);">
                  <div class="band-meta">${e?`EDITING NOTE #${e.id}`:"NEW KNOWLEDGE ENTRY"}</div>
                  <div class="form-row">
                    <input id="note-title" class="grow" type="text" placeholder="Note title..." value="${s(e?.title||"")}" />
                    <input id="note-tags" type="text" placeholder="tags (comma-separated)" value="${s((e?.tags||[]).join(", "))}" />
                  </div>
                  <textarea id="note-body" placeholder="Markdown notes, troubleshooting discoveries, architecture summaries...">${s(e?.bodyMd||"")}</textarea>
                  <div class="form-row">
                    <button class="btn btn-sm btn-primary" data-action="add-note">${e?"Update Entry":"Save Entry"}</button>
                    ${e?'<button class="btn btn-sm btn-ghost" data-action="cancel-note-edit">Cancel</button>':""}
                  </div>
                </div>`:""}
          <div class="stream-list">
            ${t.notes.length===0?'<div class="empty-hairline">No knowledge entries match this query.</div>':t.notes.map(o=>{let v=t.expandedNoteIds.has(o.id),$=(o.bodyMd||"").length>320,f=v||!$?o.bodyMd:`${o.bodyMd.slice(0,320)}\u2026`;return`
                <div class="stream-row" style="flex-direction:column;">
                  <div class="band-header" style="width:100%;">
                    <div class="stream-title">${s(o.title)}</div>
                    <div class="stream-actions">
                      ${$?`<button class="btn btn-sm btn-ghost" data-action="toggle-note-expand" data-id="${o.id}">${v?"Collapse":"Read Full"}</button>`:""}
                      <button class="btn btn-sm btn-ghost" data-action="edit-note" data-id="${o.id}" aria-label="Edit note">${h("edit",{size:12})}</button>
                      ${a.canAttachContext?`<button class="btn btn-sm" data-action="attach-note" data-id="${o.id}" title="Attach to ALIE">${h("attach",{size:12})}</button>`:""}
                      <button class="btn btn-sm btn-ghost" data-action="confirm-delete-note" data-id="${o.id}" data-title="${s(o.title)}" aria-label="Delete note">${h("trash",{size:13})}</button>
                    </div>
                  </div>
                  <div class="stream-sub">
                    ${String(o.sourceRef||"").startsWith("tine:")?'<span class="tag tag-info">TINE</span>':""}
                    ${(o.tags||[]).map(y=>`<button class="tag tag-btn" data-action="filter-note-tag" data-tag="${s(y)}">#${s(y)}</button>`).join("")}
                    <span class="mono">${s(M(o.updatedAt))}</span>
                  </div>
                  <div class="note-body alie-md">${Z(f)}</div>
                </div>`}).join("")}
          </div>
        </section>

        <section class="mono-col">
          <div class="band-header">
            <span class="band-kicker is-crimson">${h("spark",{size:14})} 03.B // STUDY DOJO MASTERY (${i}/${t.mastery.length})</span>
            <button class="btn btn-sm btn-blue" data-action="toggle-mastery-form">${t.showMasteryForm?"Close":"+ Track Topic"}</button>
          </div>
          ${H(i,t.mastery.length,Math.min(t.mastery.length||9,12),{tone:"ok"})}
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
          ${l.map(o=>{let v=t.mastery.filter($=>$.state===o.key);return v.length===0?"":`
                <div style="display:flex;flex-direction:column;gap:4px;">
                  <div class="band-meta" style="margin-bottom:4px;">${s(o.label)} (${v.length})</div>
                  <div class="stream-list">
                    ${v.map($=>`
                      <div class="stream-row">
                        <div class="stream-main">
                          <div class="stream-title"><span class="tag ${o.cls}">${s($.state)}</span> ${s($.topic)}</div>
                          <div class="stream-sub">
                            ${$.course?`<span>${s($.course)}</span>`:""}
                            ${$.evidenceNotes?`<span>${s($.evidenceNotes)}</span>`:""}
                          </div>
                        </div>
                        ${a.canMessageAlie?`<button class="btn btn-sm btn-crimson" data-action="ask-dojo" data-topic="${s($.topic)}">Practice</button>`:""}
                      </div>`).join("")}
                  </div>
                </div>`}).join("")||'<div class="empty-hairline">No Study Dojo topics tracked yet.</div>'}
        </section>
      </div>
    </div>
  `}function Me({root:t,bridge:a}){let l=()=>{},i=0,n=null,e={requiresAuth:!!a.requiresAuth,authenticated:!a.requiresAuth,checkingAuth:!!a.requiresAuth,loginError:"",showToken:!1,tab:"home",schoolSubTab:"schedule",selectedKmCode:"KM5",loading:!1,syncing:!1,toast:null,confirmModal:null,cmdInput:"",cmdResults:null,dashboard:null,schedule:[],showHolidays:!1,showCompletedDeadlines:!1,schoolResults:[],resultsBlockFilter:"",schoolDocs:{totalCount:0,blocks:[],documents:[]},schoolFilter:{query:"",courseBlock:""},projects:[],tasks:[],taskFilter:{includeDone:!1,projectId:""},editingProjectId:null,decisionProjectId:null,editingEventUid:null,notes:[],noteQuery:"",noteTag:"",editingNoteId:null,expandedNoteIds:new Set,showNoteComposer:!1,showMasteryForm:!1,mastery:[],syncStatus:null,serverVitals:null,syncthingInfo:null,alieSessions:[],alieActiveSession:null,alieMode:"general",alieStreaming:!1,alieStreamText:"",alieStreamTools:[],alieDraft:"",drivingSubTab:"overzicht",drivingDashboard:null,drivingLesson:null,drivingSearchQuery:"",drivingSearchResults:null,drivingPracticeTopic:"",drivingPracticeDiff:"",drivingPracticeMode:"practice",drivingPracticeQuestions:[],drivingPracticeIndex:0,drivingLastFeedback:null,drivingMistakes:[],drivingMistakeTopic:"",drivingMistakeOpenOnly:!1,drivingActiveExam:null,drivingExamIndex:0,drivingExamAnswers:{},drivingExamElapsedSec:0,drivingExamReview:null};function o(){n&&(clearInterval(n),n=null)}function v(p){let c=Math.max(0,Math.floor(p||0));return`${String(Math.floor(c/60)).padStart(2,"0")}:${String(c%60).padStart(2,"0")}`}async function $(){if(!e.drivingActiveExam)return;o();let p=e.drivingActiveExam.id,c={...e.drivingExamAnswers},d=e.drivingExamElapsedSec||0;try{let r=await a.submitDrivingExam(p,{answers:c,elapsedSeconds:d});e.drivingActiveExam=null,e.drivingExamAnswers={},e.drivingExamIndex=0,e.drivingExamElapsedSec=0,e.drivingExamReview=r.exam,m(r.exam.passedStrict?`Foutloos! ${r.exam.score}/${r.exam.questionCount} (Strenge norm)`:r.exam.passedCbr?`CBR-norm gehaald: ${r.exam.score}/${r.exam.questionCount}`:`Uitslag: ${r.exam.score}/${r.exam.questionCount} \u2014 extra training nodig`,r.exam.passedStrict?"ok":r.exam.passedCbr?"info":"error"),await y()}catch(r){m(r.message,"error")}}function f(){o(),n=setInterval(()=>{let p=e.drivingActiveExam;if(!p||p.status!=="in_progress"){o();return}e.drivingExamElapsedSec=(e.drivingExamElapsedSec||0)+1;let c=Math.max(0,p.durationSeconds-e.drivingExamElapsedSec),d=document.getElementById("driving-exam-timer");d&&(d.textContent=v(c),d.classList.toggle("is-low",c<=300)),c<=0&&(m("Tijd is om \u2014 oefenexamen wordt automatisch nagekeken.","info"),$())},1e3)}async function y(){if(!a.getDrivingDashboard)return;let[p,c]=await Promise.all([a.getDrivingDashboard(),a.listDrivingMistakes({topicId:e.drivingMistakeTopic||"",unresolvedOnly:e.drivingMistakeOpenOnly?"true":"false",limit:80})]);e.drivingDashboard=p,e.drivingMistakes=c.mistakes||[],k()}async function b({topicId:p="",lessonId:c="",difficulty:d="",mode:r="practice",limit:g=10}={}){let w=await a.getDrivingPractice({topicId:p,lessonId:c,difficulty:d,mode:r,limit:g});e.drivingPracticeMode=r,e.drivingPracticeQuestions=w.questions||[],e.drivingPracticeIndex=0,e.drivingLastFeedback=null,e.drivingPracticeQuestions.length===0&&m("Geen oefenvragen gevonden voor dit filter.","info"),k()}function u(){let p=t.querySelector("#polaris-toast-slot");p&&(p.innerHTML=e.toast?`<div class="toast is-${e.toast.kind}" role="status">
          ${h(e.toast.kind==="error"?"alert":e.toast.kind==="ok"?"check":"spark",{size:14})}
          <span>${s(e.toast.message)}</span>
        </div>`:"")}function m(p,c="info"){e.toast={message:p,kind:c},u(),clearTimeout(m._t),m._t=setTimeout(()=>{e.toast=null,u()},3500)}function I({title:p,desc:c,confirmLabel:d="Confirm",danger:r=!0,onConfirm:g}){e.confirmModal={title:p,desc:c,confirmLabel:d,danger:r,onConfirm:g},k()}function R(){if(e.alieStreaming)return"thinking";if(e.syncing||e.loading)return"syncing";let p=e.dashboard?.syncHealth;return p?p.timetableLatest?.status==="error"?"error":!p.timetableConfigured||p.timetableStale?"attention":"nominal":"nominal"}async function j(){if(e.dashboard&&"latestKennismeting"in e.dashboard&&"inRepairMastery"in e.dashboard){e.dashboard.latestKennismeting?.code&&(e.selectedKmCode=e.dashboard.latestKennismeting.code);return}let[p,c]=await Promise.all([a.listMastery({}).catch(()=>({items:[]})),a.listResults({category:"kennismeting"}).catch(()=>({results:[]}))]);if(e.mastery=p.items||[],c.results?.length){e.schoolResults=c.results;let d=c.results[c.results.length-1];d&&(e.selectedKmCode=d.code)}k()}async function F(){let p=++i;try{let c=await a.getSchedule({days:60,includeAllDay:e.showHolidays,includeHolidays:e.showHolidays});if(p!==i)return;e.schedule=c.events||[],k()}catch(c){m(c.message,"error")}}async function O(){let p=++i;try{let c=await a.searchSchoolDocs({...e.schoolFilter,limit:60});if(p!==i)return;e.schoolDocs=c,k()}catch(c){m(c.message,"error")}}async function D(){let p=++i;try{let c=await a.listTasks({includeDone:e.taskFilter.includeDone,projectId:e.taskFilter.projectId||void 0,limit:150});if(p!==i)return;e.tasks=c.tasks||[],k()}catch(c){m(c.message,"error")}}async function L(){let p=++i;try{let c=await a.searchNotes({query:e.noteQuery||void 0,tag:e.noteTag||void 0,limit:60});if(p!==i)return;e.notes=c.notes||[],k()}catch(c){m(c.message,"error")}}async function E(p=e.tab){if(!e.authenticated)return;let c=++i;e.loading=!0,k();try{if(p==="home"){let d=await a.getDashboard("home");if(c!==i)return;e.dashboard=d.dashboard,e.dashboard?.latestKennismeting?.code?e.selectedKmCode=e.dashboard.latestKennismeting.code:e.dashboard&&!("latestKennismeting"in e.dashboard)&&await j()}else if(p==="school"){let[d,r,g,w]=await Promise.all([a.getSchedule({days:60,includeAllDay:e.showHolidays,includeHolidays:e.showHolidays}),a.searchSchoolDocs({...e.schoolFilter,limit:60}),a.listTasks({includeDone:!0,limit:150}),a.listResults({})]);if(c!==i)return;e.schedule=d.events||[],e.schoolDocs=r,e.tasks=g.tasks||[],e.schoolResults=w.results||[];let T=e.schoolResults.filter(V=>V.category==="kennismeting");T.length>0&&!T.some(V=>V.code===e.selectedKmCode)&&(e.selectedKmCode=T[T.length-1].code)}else if(p==="projects"){let[d,r]=await Promise.all([a.listProjects({}),a.listTasks({includeDone:e.taskFilter.includeDone,projectId:e.taskFilter.projectId||void 0,limit:150})]);if(c!==i)return;e.projects=d.projects||[],e.tasks=r.tasks||[]}else if(p==="vault"){let[d,r]=await Promise.all([a.searchNotes({query:e.noteQuery||void 0,tag:e.noteTag||void 0,limit:60}),a.listMastery({})]);if(c!==i)return;e.notes=d.notes||[],e.mastery=r.items||[]}else if(p==="sync"){let[d,r,g]=await Promise.all([a.getSyncStatus({historyLimit:20}),a.getServerVitals?a.getServerVitals().catch(()=>null):Promise.resolve(null),a.getSyncthingInfo?a.getSyncthingInfo().catch(()=>null):Promise.resolve(null)]);if(c!==i)return;e.syncStatus=d,e.serverVitals=r?.vitals||null,e.syncthingInfo=g||null}else if(p==="driving"&&a.getDrivingDashboard){let[d,r]=await Promise.all([a.getDrivingDashboard(),a.listDrivingMistakes({topicId:e.drivingMistakeTopic||"",unresolvedOnly:e.drivingMistakeOpenOnly?"true":"false",limit:80})]);if(c!==i)return;if(e.drivingDashboard=d,e.drivingMistakes=r.mistakes||[],e.drivingSubTab==="cursus"&&!e.drivingLesson&&d?.currentLesson?.id){let g=await a.getDrivingLesson(d.currentLesson.id).catch(()=>null);c===i&&g?.lesson&&(e.drivingLesson=g.lesson)}}else if(p==="alie"&&a.hasEmbeddedAlie){let d=await a.listAlieSessions();if(c!==i)return;e.alieSessions=d.sessions||[];let r=e.alieActiveSession?.id||e.alieSessions[0]?.id||null;if(r){let g=await a.getAlieSession(r).catch(()=>null);if(c!==i)return;e.alieActiveSession=g?.session||null}}}catch(d){c===i&&m(d.message,"error")}finally{c===i&&(e.loading=!1,k(),p==="alie"&&N())}}function N(){let p=document.getElementById("alie-msg-scroll");p&&(p.scrollTop=p.scrollHeight)}function z(){let p=document.getElementById("alie-stream-body");p&&(p.innerHTML=e.alieStreamText?`${Z(e.alieStreamText)}<span class="alie-cursor"></span>`:'<span class="band-meta">CHECKING POLARIS CONTEXT...</span><span class="alie-cursor"></span>');let c=document.getElementById("alie-stream-tools");c&&e.alieStreamTools.length>0&&(c.innerHTML=e.alieStreamTools.map(d=>`<span class="tag tag-info">${s(d)}</span>`).join("")),N()}async function A(p,{newSession:c=!1,mode:d=null}={}){let r=String(p||"").trim();if(!r||!a.hasEmbeddedAlie)return;if(e.alieStreaming){m("ALIE is already responding. Wait a moment or tap Stop.","info");return}let g=d||e.alieMode||"general";e.tab="alie",e.alieDraft="",c&&(e.alieActiveSession=null);let w=e.alieActiveSession?.id||null;e.alieActiveSession||(e.alieActiveSession={id:null,title:r.slice(0,72),mode:g,agyConversationId:"",messages:[]}),e.alieActiveSession.messages.push({id:Date.now(),role:"user",content:r,tools:[],createdAt:new Date().toISOString()}),e.alieStreaming=!0,e.alieStreamText="",e.alieStreamTools=[],k(),N();try{let T=await a.streamAlieChat({sessionId:w,prompt:r,mode:g,onEvent:(B,P)=>{B==="session"&&P?.sessionId?(w=P.sessionId,e.alieActiveSession&&(e.alieActiveSession.id=P.sessionId,e.alieActiveSession.title=P.title||e.alieActiveSession.title)):B==="tool"&&P?.toolName?e.alieStreamTools.includes(P.toolName)||(e.alieStreamTools.push(P.toolName),z()):B==="delta"&&P?.text&&(e.alieStreamText+=P.text,z())}});if(T?.message&&e.alieActiveSession)e.alieActiveSession.messages.push(T.message),T.conversationId&&(e.alieActiveSession.agyConversationId=T.conversationId);else if(w){let B=await a.getAlieSession(w).catch(()=>null);B?.session&&(e.alieActiveSession=B.session)}let V=await a.listAlieSessions().catch(()=>null);V?.sessions&&(e.alieSessions=V.sessions)}catch(T){let V=!1;if(w){let P=await a.getAlieSession(w).catch(()=>null);P?.session&&P.session.messages.length>e.alieActiveSession.messages.length&&(e.alieActiveSession=P.session,V=!0)}V||(m(T.message,"error"),e.alieActiveSession&&e.alieActiveSession.messages.push({id:Date.now()+2,role:"error",content:T.message,tools:[],createdAt:new Date().toISOString()}));let B=await a.listAlieSessions().catch(()=>null);B?.sessions&&(e.alieSessions=B.sessions)}finally{e.alieStreaming=!1,e.alieStreamText="",e.alieStreamTools=[],k(),N()}}async function x(p,{mode:c="general",newSession:d=!1}={}){if(a.hasEmbeddedAlie)return A(p,{newSession:d,mode:c});if(a.askAlie)return a.askAlie(p,m);m("ALIE chat is not available on this surface.","info")}async function U(p){let c=String(p||"").trim();if(!c)return;e.cmdInput="";let d=c.toLowerCase();if(d==="/school"||d==="/schedule")return e.tab="school",e.schoolSubTab="schedule",e.cmdResults=null,E("school");if(d==="/results"||d==="/scores"||d==="/km")return e.tab="school",e.schoolSubTab="results",e.cmdResults=null,E("school");if(d==="/python")return e.tab="projects",e.taskFilter.projectId="python",e.cmdResults=null,E("projects");if(d==="/projects"||d==="/tasks")return e.tab="projects",e.cmdResults=null,E("projects");if(d==="/vault"||d==="/dojo")return e.tab="vault",e.cmdResults=null,E("vault");if(d==="/rijbewijs"||d==="/auto"||d==="/theorie"||d==="/driving")return e.tab="driving",e.cmdResults=null,E("driving");if(d==="/sync"||d==="/telemetry"){e.syncing=!0,k();try{let r=await a.syncTimetable();m(r.ok?`Synced ${r.totalParsed} events.`:r.error||"Sync failed.",r.ok?"ok":"error")}finally{e.syncing=!1}return E(e.tab)}if(d.startsWith("/task ")){let r=c.slice(6).trim();if(r)return await a.upsertTask({title:r,priority:"P2"}),m(`Queued task: ${r}`,"ok"),E("home")}if(d==="/alie"&&a.hasEmbeddedAlie)return e.tab="alie",e.cmdResults=null,E("alie");if(d.startsWith("/search ")||!a.canMessageAlie){let r=d.startsWith("/search ")?c.slice(8).trim():c;if(!r)return;let[g,w]=await Promise.all([a.searchSchoolDocs({query:r,limit:6,includeBlocks:!1}).catch(()=>({documents:[]})),a.searchNotes({query:r,limit:4}).catch(()=>({notes:[]}))]);e.cmdResults={query:r,docs:g.documents||[],notes:w.notes||[]},k();return}await x(c,{newSession:!0,mode:"general"})}function Y(){return`
      <div class="login-gate">
        <div class="login-panel">
          <canvas id="loginCoreCanvas" style="width:176px;height:176px;display:block;"></canvas>
          <h1>POLARIS</h1>
          <div class="band-meta">PERSONAL AI OPERATING SYSTEM // PRIVATE LINK</div>
          ${e.loginError?`<div class="alert-strip danger" style="width:100%;padding:8px 10px;border:1px solid var(--crimson-line);"><span>${s(e.loginError)}</span></div>`:""}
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
    `}function ee(){if(!e.confirmModal)return"";let p=e.confirmModal;return`
      <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-heading">
        <div class="modal-box">
          <h3 id="modal-heading" class="modal-title">${h("alert",{size:16})} ${s(p.title)}</h3>
          <p class="modal-desc">${s(p.desc)}</p>
          <div class="modal-actions">
            <button class="btn btn-ghost" data-action="modal-cancel">Cancel</button>
            <button class="btn ${p.danger?"btn-danger":"btn-primary"}" data-action="modal-confirm">${s(p.confirmLabel)}</button>
          </div>
        </div>
      </div>
    `}function W(){l(),l=()=>{};let p=R(),c=document.getElementById("orbitCoreCanvas");if(c){l=de(c,{status:p,interactive:!0,onPulse:()=>{let g=document.getElementById("home-cmd-input");g&&g.focus()}});return}let d=document.getElementById("loginCoreCanvas");if(d){l=de(d,{status:"nominal",interactive:!1});return}let r=document.getElementById("telemetryWaveform");r&&(l=ye(r,{status:p}))}function k(){if(l(),l=()=>{},e.checkingAuth){t.innerHTML='<div class="login-gate"><div style="display:flex;flex-direction:column;align-items:center;gap:12px;"><canvas id="loginCoreCanvas" style="width:156px;height:156px;"></canvas><div class="band-meta">ESTABLISHING LINK TO POLARIS...</div></div></div>',W();return}if(e.requiresAuth&&!e.authenticated){t.innerHTML=Y(),W();return}let p=[{id:"home",idx:"00",label:"Core",short:"Core",ico:"spark",badge:null},{id:"school",idx:"01",label:"School",short:"School",ico:"school",badge:null},{id:"projects",idx:"02",label:"Execution",short:"Exec",ico:"projects",badge:e.dashboard?.counts?.openTasks??null},{id:"vault",idx:"03",label:"Vault",short:"Vault",ico:"vault",badge:e.dashboard?.counts?.notes??null},{id:"sync",idx:"04",label:"Telemetry",short:"Sync",ico:"sync",badge:null},{id:"driving",idx:"05",label:"Rijbewijs",short:"Auto B",ico:"car",badge:null}],c=R(),d=c==="error"?"":c==="thinking"?"thinking":c==="attention"?"warn":"ok",r=c==="error"?"is-error":c==="attention"?"is-warn":"is-active",g=c==="thinking"?"ALIE ACTIVE":c==="syncing"?"SYNCING":c==="error"?"ERROR":c==="attention"?"STALE":"NOMINAL",w="";e.tab==="home"?w=Te({state:e,bridge:a,coreStatus:c}):e.tab==="school"?w=Re({state:e,bridge:a}):e.tab==="projects"?w=Ce({state:e,bridge:a}):e.tab==="vault"?w=Ne({state:e,bridge:a}):e.tab==="sync"?w=Le({state:e,bridge:a}):e.tab==="driving"?w=Ae({state:e}):e.tab==="alie"&&(w=xe({state:e})),t.innerHTML=`
      <div class="os-frame">
        <header class="top-strip">
          <button class="strip-brand" data-action="go-tab" data-tab="home" title="Return to 00 Core">
            <span class="pulse-dot ${d}"></span>
            <span>POLARIS</span>
            <span class="sep">// OS</span>
          </button>

          <nav class="top-nav" aria-label="Primary workspaces">
            ${p.map(T=>`
              <button class="top-nav-btn ${e.tab===T.id?"active":""}" data-action="go-tab" data-tab="${T.id}">
                <span class="idx">${T.idx}</span>
                <span>${T.label}</span>
                ${T.badge!==null&&T.badge!==void 0?`<span class="cnt">${T.badge}</span>`:""}
              </button>`).join("")}
          </nav>

          <div class="strip-right">
            <span class="live-clock-text" id="liveAmsterdamClock">${s(pe())}</span>
            <span class="live-status-pill ${r}"><span class="pulse-dot ${d}"></span>${g}</span>
            ${a.hasEmbeddedAlie?`<button class="alie-launch-btn ${e.tab==="alie"?"active":""}" data-action="go-tab" data-tab="alie" title="Open ALIE Neural Console">${h("spark",{size:12})} ALIE</button>`:""}
            <button class="btn btn-sm btn-ghost" data-action="refresh" ${e.loading?"disabled":""} title="Refresh workspace" aria-label="Refresh">${h("sync",{size:13})}</button>
          </div>
        </header>

        <main class="os-stage">${w}</main>
      </div>

      <nav class="mobile-dock" aria-label="Mobile navigation">
        ${p.map(T=>`
          <button class="dock-btn ${e.tab===T.id?"active":""}" data-action="go-tab" data-tab="${T.id}">
            ${h(T.ico,{size:17})}
            <span>${T.short}</span>
          </button>`).join("")}
      </nav>

      ${ee()}
      <div id="polaris-toast-slot">${e.toast?`<div class="toast is-${e.toast.kind}" role="status">
              ${h(e.toast.kind==="error"?"alert":e.toast.kind==="ok"?"check":"spark",{size:14})}
              <span>${s(e.toast.message)}</span>
            </div>`:""}</div>
    `,W()}let ce=setInterval(()=>{let p=document.getElementById("liveAmsterdamClock");p&&(p.textContent=pe())},3e4);async function J(){let p=document.getElementById("login-token")?.value?.trim();if(!p){e.loginError="Enter your server access token.",k();return}e.loginError="";try{await a.login(p),e.authenticated=!0,await E("home")}catch(c){e.loginError=c.message,k()}}t.addEventListener("click",async p=>{let c=p.target.closest("[data-action]");if(!c)return;let d=c.dataset.action;try{if(d==="toggle-show-token"){e.showToken=!e.showToken;let r=document.getElementById("login-token")?.value||"";k();let g=document.getElementById("login-token");g&&(g.value=r)}else if(d==="login")await J();else if(d==="logout")await a.logout(),e.authenticated=!1,k();else if(d==="modal-cancel")e.confirmModal=null,k();else if(d==="modal-confirm"){let r=e.confirmModal?.onConfirm;e.confirmModal=null,k(),r&&await r()}else if(d==="close-cmd-results")e.cmdResults=null,k();else if(d==="run-cmd"){let r=document.getElementById("home-cmd-input")?.value||"";await U(r)}else if(d==="go-tab")e.tab=c.dataset.tab,e.cmdResults=null,await E(e.tab);else if(d==="school-subtab")e.schoolSubTab=c.dataset.sub,k();else if(d==="select-km")e.selectedKmCode=c.dataset.code,k();else if(d==="go-school-results")e.tab="school",e.schoolSubTab="results",await E("school");else if(d==="open-python-course")e.tab="projects",e.taskFilter.projectId="python",await E("projects");else if(d==="refresh")await E(e.tab);else if(d==="sync-timetable"){e.syncing=!0,k();try{let r=await a.syncTimetable();m(r.ok?`Synced ${r.totalParsed} timetable events.`:r.error||"Timetable sync failed.",r.ok?"ok":"error")}finally{e.syncing=!1}await E(e.tab)}else if(d==="scan-school"){e.syncing=!0,k();try{let r=await a.scanSchoolDocs();m(`Indexed ${r.totalIndexed} school docs (${r.deadlinesImported} deadlines).`,"ok")}finally{e.syncing=!1}await E(e.tab)}else if(d==="filter-school")e.schoolFilter.query=document.getElementById("school-search-input")?.value||"",e.schoolFilter.courseBlock=document.getElementById("school-block-select")?.value||"",await O();else if(d==="pick-school-block")e.schoolFilter.courseBlock=c.dataset.block||"",await O();else if(d==="open-file")a.openFile&&await a.openFile(c.dataset.path,m,c.dataset.docId);else if(d==="edit-prep")e.editingEventUid=e.editingEventUid===c.dataset.uid?null:c.dataset.uid,k();else if(d==="save-prep"){let r=c.dataset.uid,g=document.getElementById("prep-note-input")?.value??"";await a.updateEventNotes(r,g),e.editingEventUid=null,m("Saved class prep note.","ok"),await F()}else if(d==="discover-projects"){let r=await a.discoverProjects();m(`Workspace scan complete (${r.discovered} checked, +${r.added} new).`,"ok"),await E("projects")}else if(d==="toggle-edit-project")e.editingProjectId=e.editingProjectId===c.dataset.id?null:c.dataset.id,e.decisionProjectId=null,k();else if(d==="toggle-decision-form")e.decisionProjectId=e.decisionProjectId===c.dataset.id?null:c.dataset.id,e.editingProjectId=null,k();else if(d==="save-decision"){let r=c.dataset.id,g=document.getElementById(`dec-title-${r}`)?.value?.trim(),w=document.getElementById(`dec-why-${r}`)?.value?.trim()||"";if(!g)return m("Enter a decision summary first.","error");await a.logDecision({projectId:r,decision:g,rationale:w}),e.decisionProjectId=null,m("Decision logged.","ok"),await E("projects")}else if(d==="save-project"){let r=c.dataset.id;await a.upsertProject({id:r,status:document.getElementById(`ep-status-${r}`)?.value,priority:document.getElementById(`ep-priority-${r}`)?.value,currentPhase:document.getElementById(`ep-phase-${r}`)?.value,nextStep:document.getElementById(`ep-next-${r}`)?.value,blocker:document.getElementById(`ep-blocker-${r}`)?.value}),e.editingProjectId=null,m("Project updated.","ok"),await E("projects")}else if(d==="confirm-delete-project"){let r=c.dataset.id,g=c.dataset.name;I({title:`Remove "${g}" from POLARIS`,desc:"Removes this project from POLARIS tracking and ignores it on future workspace discovery. Files on disk are untouched.",confirmLabel:"Remove",danger:!0,onConfirm:async()=>{await a.deleteProject(r),e.editingProjectId=null,m(`Removed "${g}".`,"ok"),await E("projects")}})}else if(d==="add-task"){let r=document.getElementById("new-task-title")?.value?.trim();if(!r)return m("Enter a task title first.","error");let g=document.getElementById("new-task-due")?.value||"";await a.upsertTask({title:r,priority:document.getElementById("new-task-priority")?.value||"P2",projectId:document.getElementById("new-task-project")?.value||null,dueIso:Ee(g,17,0),recurrenceRule:document.getElementById("new-task-recur")?.value||""}),m("Task queued.","ok"),await E("projects")}else if(d==="toggle-task-focus"){let r=Number(c.dataset.id),g=c.dataset.status==="in_progress"?"todo":"in_progress";await a.upsertTask({id:r,status:g}),m(g==="in_progress"?"Marked as Working On.":"Returned to queue.","ok"),await E(e.tab)}else if(d==="complete-task"){let r=await a.completeTask(Number(c.dataset.id));m(r.nextRecurringTask?"Done \u2014 next recurring task scheduled.":"Marked done.","ok"),await E(e.tab)}else if(d==="confirm-delete-task"){let r=Number(c.dataset.id),g=c.dataset.title;I({title:"Delete Task",desc:`Permanently delete "${g}"?`,confirmLabel:"Delete",danger:!0,onConfirm:async()=>{await a.deleteTask(r),m("Task deleted.","ok"),await E("projects")}})}else if(d==="toggle-note-composer")e.showNoteComposer=!e.showNoteComposer,e.showNoteComposer||(e.editingNoteId=null),k();else if(d==="edit-note")e.editingNoteId=Number(c.dataset.id),e.showNoteComposer=!0,k(),document.getElementById("note-title")?.focus();else if(d==="cancel-note-edit")e.editingNoteId=null,e.showNoteComposer=!1,k();else if(d==="filter-note-tag")e.noteTag=c.dataset.tag||"",await L();else if(d==="clear-note-tag")e.noteTag="",await L();else if(d==="toggle-mastery-form")e.showMasteryForm=!e.showMasteryForm,k();else if(d==="toggle-note-expand"){let r=Number(c.dataset.id);e.expandedNoteIds.has(r)?e.expandedNoteIds.delete(r):e.expandedNoteIds.add(r),k()}else if(d==="search-notes")e.noteQuery=document.getElementById("vault-search")?.value||"",await L();else if(d==="sync-tine"){let r=await a.syncTineNotes({});r.available?m(`Synced Tine: ${r.scannedCount} notes (+${r.addedCount} new, ${r.updatedCount} updated).`,"ok"):m("Tine folder not found on this host (cached notes preserved).","info"),await L()}else if(d==="add-note"){let r=document.getElementById("note-title")?.value?.trim(),g=document.getElementById("note-body")?.value||"",w=document.getElementById("note-tags")?.value||"";if(!r)return m("Enter a note title first.","error");let T=w.split(",").map(P=>P.trim()).filter(Boolean),V=e.editingNoteId?{id:e.editingNoteId,title:r,bodyMd:g,tags:T}:{title:r,bodyMd:g,tags:T};await a.upsertNote(V);let B=!!e.editingNoteId;e.editingNoteId=null,e.showNoteComposer=!1,m(B?"Knowledge note updated.":"Saved to Knowledge Vault.","ok"),await L()}else if(d==="confirm-delete-note"){let r=Number(c.dataset.id),g=c.dataset.title;I({title:"Delete Knowledge Note",desc:`Permanently delete "${g}"?`,confirmLabel:"Delete",danger:!0,onConfirm:async()=>{await a.deleteNote(r),e.editingNoteId===r&&(e.editingNoteId=null,e.showNoteComposer=!1),m("Note deleted.","ok"),await L()}})}else if(d==="save-mastery"){let r=document.getElementById("m-topic")?.value?.trim(),g=document.getElementById("m-course")?.value?.trim()||"",w=document.getElementById("m-state")?.value||"Blind Spots",T=document.getElementById("m-evidence")?.value?.trim()||"";if(!r)return m("Enter a topic first.","error");await a.upsertMastery({topic:r,course:g,state:w,evidenceNotes:T}),e.showMasteryForm=!1,m(`Saved mastery: ${r} (${w}).`,"ok"),await E("vault")}else if(d==="save-ical-url"){let r=document.getElementById("secret-ical-url")?.value?.trim();if(!r)return m("Paste your HTTPS Windesheim iCal URL first.","error");await a.setTimetableUrl(r),m("Saved timetable secret.","ok"),await E("sync")}else if(d==="create-backup"){let r=await a.createBackup();m(`Verified backup: ${r.filename}`,"ok"),await E("sync")}else if(d==="export-snapshot"){let r=await a.exportSnapshot();m(`Exported snapshot (${r.counts.tasks} tasks, ${r.counts.notes} notes).`,"ok"),await E("sync")}else if(d==="ask-briefing")await x("ALIE, geef me een korte POLARIS-briefing in het Nederlands: actieve Datapunt-focus, eerstvolgende lessen, Python-voortgang en de belangrijkste volgende stap.",{newSession:!0,mode:"briefing"});else if(d==="ask-next-prep"){let r=[...e.dashboard?.todayClasses||[],...e.dashboard?.upcomingClasses||[]][0],g=r?`les "${r.summary}" (${M(r.startIso)}${r.location?`, lokaal ${r.location}`:""})`:"mijn eerstvolgende Windesheim-les";await x(`ALIE, gebruik Voorbereidingsmodus voor ${g}. Check mijn Brightspace-documenten, resultaten en Study Dojo mastery in POLARIS en geef een korte sneak peek: waar gaat de les over, wat kan ik verwachten, welke documenten zijn handig en 1 snelle warm-up vraag.`,{newSession:!0,mode:"prep"})}else if(d==="ask-prep"){let r=c.dataset.topic||"deze les",g=c.dataset.when||"",w=c.dataset.loc||"",T=c.dataset.notes||"";await x(`ALIE, gebruik Voorbereidingsmodus voor les "${r}"${g?` (${g}${w?`, lokaal ${w}`:""})`:""}${T?`. Mijn eigen notities: ${T}`:""}. Check mijn Brightspace-documenten en Study Dojo mastery in POLARIS en geef een korte sneak peek: waar gaat de les over, wat kan ik verwachten, welke documenten zijn relevant en 1 snelle warm-up vraag.`,{newSession:!0,mode:"prep"})}else if(d==="ask-dojo")await x(`ALIE, start een AI Study Dojo sessie over "${c.dataset.topic}". Check eerst mijn POLARIS mastery status en relevante schooldocumenten.`,{newSession:!0,mode:"dojo"});else if(d==="alie-set-mode")e.alieMode=c.dataset.mode||"general",k();else if(d==="alie-new-session")e.alieActiveSession=null,e.alieDraft="",k(),document.getElementById("alie-chat-input")?.focus();else if(d==="alie-pick-session"){let r=await a.getAlieSession(c.dataset.id);e.alieActiveSession=r.session||null,k(),N()}else if(d==="alie-delete-session"){let r=c.dataset.id,g=c.dataset.title||"this thread";I({title:"Delete ALIE Thread",desc:`Remove "${g}" from POLARIS history?`,confirmLabel:"Delete",danger:!0,onConfirm:async()=>{await a.deleteAlieSession(r),e.alieActiveSession?.id===r&&(e.alieActiveSession=null),m("Deleted thread.","ok"),await E("alie")}})}else if(d==="alie-send"){let r=document.getElementById("alie-chat-input")?.value||e.alieDraft;await A(r,{newSession:!e.alieActiveSession?.id})}else if(d==="alie-stop")await a.cancelAlieTurn(),m("Stopping ALIE...","info");else if(d==="alie-quick-prompt")await A(c.dataset.prompt,{newSession:!0,mode:c.dataset.mode||"general"});else if(d==="driving-subtab"){if(e.drivingSubTab=c.dataset.sub||"overzicht",e.drivingSubTab==="cursus"&&!e.drivingLesson&&e.drivingDashboard?.currentLesson?.id){let r=await a.getDrivingLesson(e.drivingDashboard.currentLesson.id);e.drivingLesson=r.lesson||null}else if(e.drivingSubTab==="fouten"){let r=await a.listDrivingMistakes({topicId:e.drivingMistakeTopic||"",unresolvedOnly:e.drivingMistakeOpenOnly?"true":"false",limit:80});e.drivingMistakes=r.mistakes||[]}k()}else if(d==="driving-rec-go"){let r=c.dataset.recAction;if(r==="open_lesson"&&c.dataset.lessonId){e.drivingSubTab="cursus";let g=await a.getDrivingLesson(c.dataset.lessonId);e.drivingLesson=g.lesson||null,k()}else r==="practice_topic"||r==="review_topic"?(e.drivingSubTab="oefenen",e.drivingPracticeTopic=c.dataset.topicId||"",e.drivingPracticeDiff="",await b({topicId:e.drivingPracticeTopic,mode:r==="review_topic"?"review":"practice",limit:10})):r==="start_exam"&&(e.drivingSubTab="eind",k())}else if(d==="driving-search"){let r=document.getElementById("driving-search-input")?.value?.trim()||"";e.drivingSearchQuery=r,r?(e.drivingSearchResults=await a.searchDriving(r),k()):(e.drivingSearchResults=null,k())}else if(d==="driving-clear-search")e.drivingSearchQuery="",e.drivingSearchResults=null,k();else if(d==="driving-open-lesson"){let r=c.dataset.id;if(!r)return;e.drivingSubTab="cursus";let g=await a.getDrivingLesson(r);e.drivingLesson=g.lesson||null,k()}else if(d==="driving-save-lesson-notes"){let r=c.dataset.id,g=document.getElementById("driving-lesson-note")?.value??"";await a.saveDrivingLesson(r,{notes:g}),e.drivingLesson?.id===r&&(e.drivingLesson.userNotes=g),m("Lesnotitie opgeslagen.","ok"),await y()}else if(d==="driving-toggle-lesson-complete"){let r=c.dataset.id,g=c.dataset.completed!=="1",w=document.getElementById("driving-lesson-note")?.value??e.drivingLesson?.userNotes??"";await a.saveDrivingLesson(r,{completed:g,notes:w}),e.drivingLesson?.id===r&&(e.drivingLesson.completed=g,e.drivingLesson.userNotes=w),m(g?"Les afgerond! Start nu de korte lestoets.":"Les weer geopend.","ok"),await y()}else if(d==="driving-start-practice"){let r=c.dataset.topic||"",g=c.dataset.lesson||"",w=c.dataset.mode||"practice";e.drivingSubTab="oefenen",e.drivingPracticeTopic=r,e.drivingPracticeDiff="",await b({topicId:r,lessonId:g,mode:w,limit:10})}else if(d==="driving-load-practice"){let r=c.dataset.mode||"practice",g=r==="mixed"?"":document.getElementById("driving-practice-topic")?.value??e.drivingPracticeTopic,w=document.getElementById("driving-practice-diff")?.value??e.drivingPracticeDiff;e.drivingPracticeTopic=g,e.drivingPracticeDiff=w,await b({topicId:g,difficulty:w,mode:r,limit:r==="mixed"?15:10})}else if(d==="driving-answer"){let r=c.dataset.qid,g=Number(c.dataset.idx),w=await a.submitDrivingAnswer({questionId:r,selectedIndex:g,mode:e.drivingPracticeMode||"practice"});e.drivingLastFeedback=w,await y()}else if(d==="driving-load-followup"){let r=e.drivingLastFeedback?.followUpQuestion;if(r){let g=(e.drivingPracticeIndex||0)+1;e.drivingPracticeQuestions.splice(g,0,r),e.drivingPracticeIndex=g,e.drivingLastFeedback=null,k()}}else if(d==="driving-next-question")e.drivingPracticeIndex+1<e.drivingPracticeQuestions.length&&(e.drivingPracticeIndex+=1,e.drivingLastFeedback=null,k());else if(d==="driving-start-exam"){let r=Number(c.dataset.count||50),g=Number(c.dataset.duration||1800),w=await a.startDrivingExam({questionCount:r,durationSeconds:g});e.drivingSubTab="eind",e.drivingActiveExam=w.exam,e.drivingExamIndex=0,e.drivingExamAnswers={},e.drivingExamElapsedSec=0,e.drivingExamReview=null,f(),k()}else if(d==="driving-exam-jump")e.drivingExamIndex=Number(c.dataset.idx||0),k();else if(d==="driving-exam-pick"){let r=c.dataset.qid,g=Number(c.dataset.idx);e.drivingExamAnswers[r]=g,k()}else if(d==="driving-submit-exam"){let r=e.drivingActiveExam;if(!r)return;let g=r.questionCount-Object.keys(e.drivingExamAnswers).length;g>0?I({title:"Oefenexamen inleveren",desc:`Je hebt nog ${g} van de ${r.questionCount} vragen niet beantwoord. Onbeantwoorde vragen tellen als fout. Toch inleveren?`,confirmLabel:"Inleveren & Nakijken",danger:!1,onConfirm:()=>$()}):await $()}else if(d==="driving-view-exam"){let r=await a.getDrivingExam(Number(c.dataset.id));e.drivingExamReview=r.exam||null,e.drivingSubTab="eind",k()}else if(d==="driving-close-exam-review")e.drivingExamReview=null,k();else if(d==="attach-project"&&a.attachContext){let r=await a.getProject(c.dataset.id);r.project&&await a.attachContext(`Project: ${r.project.name}`,JSON.stringify(r.project,null,2),m)}else if(d==="attach-note"&&a.attachContext){let r=e.notes.find(g=>g.id===Number(c.dataset.id));r&&await a.attachContext(`Note: ${r.title}`,`# ${r.title}

${r.bodyMd}`,m)}}catch(r){m(r.message,"error")}}),t.addEventListener("input",p=>{p.target.id==="home-cmd-input"?e.cmdInput=p.target.value:p.target.id==="alie-chat-input"?e.alieDraft=p.target.value:p.target.id==="driving-search-input"&&(e.drivingSearchQuery=p.target.value)}),t.addEventListener("change",async p=>{if(p.target.id==="toggle-done-tasks")e.taskFilter.includeDone=p.target.checked,await D();else if(p.target.id==="filter-task-project")e.taskFilter.projectId=p.target.value,await D();else if(p.target.id==="toggle-holidays")e.showHolidays=p.target.checked,await F();else if(p.target.id==="toggle-done-deadlines")e.showCompletedDeadlines=p.target.checked,k();else if(p.target.id==="results-block-filter")e.resultsBlockFilter=p.target.value,k();else if(p.target.id==="driving-practice-topic")e.drivingPracticeTopic=p.target.value;else if(p.target.id==="driving-practice-diff")e.drivingPracticeDiff=p.target.value;else if(p.target.id==="driving-mistake-topic")e.drivingMistakeTopic=p.target.value,await y();else if(p.target.id==="driving-mistake-open-only")e.drivingMistakeOpenOnly=p.target.checked,await y();else if(p.target.classList?.contains("driving-conf-select")){let c=p.target.dataset.topicId,d=p.target.value;try{await a.setDrivingConfidence({topicId:c,confidence:d}),m("Zekerheidsniveau bijgewerkt.","ok"),await y()}catch(r){m(r.message,"error")}}else if(p.target.id==="alie-mobile-select"){let c=p.target.value;if(!c)e.alieActiveSession=null,k();else{let d=await a.getAlieSession(c);e.alieActiveSession=d.session||null,k(),N()}}}),t.addEventListener("keydown",async p=>{if(p.key==="Escape"){e.confirmModal?(e.confirmModal=null,k()):e.cmdResults&&(e.cmdResults=null,k());return}p.key==="Enter"&&(p.target.id==="login-token"?(p.preventDefault(),await J()):p.target.id==="home-cmd-input"?(p.preventDefault(),await U(p.target.value)):p.target.id==="alie-chat-input"&&!p.shiftKey?(p.preventDefault(),await A(p.target.value,{newSession:!e.alieActiveSession?.id})):p.target.id==="school-search-input"?(p.preventDefault(),e.schoolFilter.query=p.target.value,e.schoolFilter.courseBlock=document.getElementById("school-block-select")?.value||"",await O()):p.target.id==="vault-search"?(p.preventDefault(),e.noteQuery=p.target.value,await L()):p.target.id==="new-task-title"?(p.preventDefault(),t.querySelector('[data-action="add-task"]')?.click()):p.target.id==="driving-search-input"&&(p.preventDefault(),t.querySelector('[data-action="driving-search"]')?.click()))});function q(p){if(p.key!=="/"||p.ctrlKey||p.metaKey||p.altKey)return;let c=document.activeElement?.tagName;if(c==="INPUT"||c==="TEXTAREA"||c==="SELECT")return;let d=document.getElementById("home-cmd-input");d&&(p.preventDefault(),d.focus())}return typeof window<"u"&&window.addEventListener("keydown",q),{state:e,render:k,loadTabData:E,setAuthState({authenticated:p,checkingAuth:c=!1}){e.authenticated=p,e.checkingAuth=c,k()},applyExternalDashboard(p,c){e.dashboard=p,c&&(e.tab=c),e.loading=!1,k(),e.tab==="home"?j():E(e.tab)},destroy(){clearInterval(ce),o(),clearTimeout(m._t),typeof window<"u"&&window.removeEventListener("keydown",q),l(),l=()=>{}}}}var We=document.getElementById("root"),oe=null;async function S(t,{method:a="GET",query:l=null,body:i=null}={}){let n=t;if(l){let $=new URLSearchParams;for(let[y,b]of Object.entries(l))b!=null&&b!==""&&$.set(y,String(b));let f=$.toString();f&&(n+=`?${f}`)}let e={method:a,credentials:"same-origin",headers:{}};i!==null&&(e.headers["Content-Type"]="application/json",e.body=JSON.stringify(i));let o=await fetch(n,e),v=await o.json().catch(()=>({}));if(o.status===401&&t!=="/api/auth/login")throw oe&&oe.setAuthState({authenticated:!1,checkingAuth:!1}),new Error(v.error||"Session expired. Sign in again.");if(!o.ok)throw new Error(v.error||`Request failed (HTTP ${o.status})`);return v}var X={requiresAuth:!0,canMessageAlie:!1,hasEmbeddedAlie:!1,canAttachContext:!1,canOpenFile:!0,canOpenLocalPath:!1,canLogout:!0,modeLabel:"WEB // PWA",openFile(t,a,l){if(!l){a("Only indexed school documents can be opened on mobile.","info");return}let i=`/api/school/docs/${encodeURIComponent(l)}/file`;window.open(i,"_blank","noopener")||(window.location.href=i)},async login(t){let a=await S("/api/auth/login",{method:"POST",body:{token:t}}),l=!!a?.alieAvailable;return X.hasEmbeddedAlie=l,X.canMessageAlie=l,a},async logout(){return X.hasEmbeddedAlie=!1,X.canMessageAlie=!1,S("/api/auth/logout",{method:"POST"})},getAlieStatus:()=>S("/api/alie/status"),listAlieSessions:()=>S("/api/alie/sessions"),getAlieSession:t=>S(`/api/alie/sessions/${encodeURIComponent(t)}`),deleteAlieSession:t=>S(`/api/alie/sessions/${encodeURIComponent(t)}`,{method:"DELETE"}),cancelAlieTurn:()=>S("/api/alie/cancel",{method:"POST"}),async streamAlieChat({sessionId:t=null,prompt:a,mode:l="general",onEvent:i=()=>{}}){let n=await fetch("/api/alie/chat",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json",Accept:"text/event-stream"},body:JSON.stringify({sessionId:t,prompt:a,mode:l})});if(n.status===401)throw oe&&oe.setAuthState({authenticated:!1,checkingAuth:!1}),new Error("Session expired. Sign in again.");if(!n.ok){let y=await n.json().catch(()=>({}));throw new Error(y.error||`ALIE request failed (HTTP ${n.status})`)}if(!n.body||typeof n.body.getReader!="function")throw new Error("Streaming is not supported by this browser.");let e=n.body.getReader(),o=new TextDecoder("utf-8"),v="",$=null,f=y=>{if(!y.trim()||y.trim().startsWith(":"))return;let b="message",u=[];for(let m of y.split(/\r?\n/))m.startsWith("event:")?b=m.slice(6).trim():m.startsWith("data:")&&u.push(m.slice(5).trim());if(u.length!==0)try{let m=JSON.parse(u.join(`
`));i(b,m),b==="done"&&($=m)}catch{}};for(;;){let{value:y,done:b}=await e.read();if(b)break;v+=o.decode(y,{stream:!0});let u=v.split(/\r?\n\r?\n/);v=u.pop()||"";for(let m of u)f(m)}return v.trim()&&f(v),$},getDashboard:t=>S("/api/dashboard",{query:{tab:t}}),getSchedule:t=>S("/api/schedule",{query:t}),syncTimetable:()=>S("/api/sync/timetable",{method:"POST"}),updateEventNotes:(t,a)=>S(`/api/schedule/${encodeURIComponent(t)}/notes`,{method:"PATCH",body:{notes:a}}),scanSchoolDocs:()=>S("/api/sync/school-docs",{method:"POST"}),searchSchoolDocs:t=>S("/api/school/docs",{query:t}),listResults:t=>S("/api/school/results",{query:t}),listProjects:t=>S("/api/projects",{query:t}),getProject:t=>S(`/api/projects/${encodeURIComponent(t)}`),discoverProjects:()=>S("/api/projects/discover",{method:"POST"}),upsertProject:t=>S("/api/projects",{method:"POST",body:t}),deleteProject:t=>S(`/api/projects/${encodeURIComponent(t)}`,{method:"DELETE",query:{ignoreFutureDiscovery:"true"}}),logDecision:t=>S(`/api/projects/${encodeURIComponent(t.projectId)}/decisions`,{method:"POST",body:t}),listTasks:t=>S("/api/tasks",{query:t}),upsertTask:t=>S("/api/tasks",{method:"POST",body:t}),completeTask:t=>S(`/api/tasks/${t}/complete`,{method:"POST"}),deleteTask:t=>S(`/api/tasks/${t}`,{method:"DELETE"}),searchNotes:t=>S("/api/vault/notes",{query:t}),upsertNote:t=>S("/api/vault/notes",{method:"POST",body:t}),deleteNote:t=>S(`/api/vault/notes/${t}`,{method:"DELETE"}),listMastery:t=>S("/api/vault/mastery",{query:t}),upsertMastery:t=>S("/api/vault/mastery",{method:"POST",body:t}),syncTineNotes:(t={})=>S("/api/vault/sync-tine",{method:"POST",body:t}),getSyncStatus:t=>S("/api/sync/status",{query:t}),getServerVitals:()=>S("/api/system/vitals"),getSyncthingInfo:()=>S("/api/system/syncthing"),setTimetableUrl:t=>S("/api/system/timetable-url",{method:"POST",body:{url:t}}),createBackup:()=>S("/api/system/backup",{method:"POST",body:{}}),exportSnapshot:()=>S("/api/system/export",{method:"POST"}),getDrivingDashboard:()=>S("/api/driving/dashboard"),searchDriving:t=>S("/api/driving/search",{query:{query:t}}),getDrivingLesson:t=>S(`/api/driving/lessons/${encodeURIComponent(t)}`),saveDrivingLesson:(t,a)=>S(`/api/driving/lessons/${encodeURIComponent(t)}`,{method:"POST",body:a}),getDrivingPractice:t=>S("/api/driving/practice",{query:{...t,excludeIds:Array.isArray(t?.excludeIds)?t.excludeIds.join(","):""}}),submitDrivingAnswer:t=>S("/api/driving/answer",{method:"POST",body:t}),setDrivingConfidence:t=>S("/api/driving/confidence",{method:"POST",body:t}),listDrivingMistakes:t=>S("/api/driving/mistakes",{query:t}),startDrivingExam:(t={})=>S("/api/driving/exam/start",{method:"POST",body:t}),submitDrivingExam:(t,a)=>S(`/api/driving/exam/${t}/submit`,{method:"POST",body:a}),getDrivingExam:t=>S(`/api/driving/exam/${t}`)},ie=Me({root:We,bridge:X});oe=ie;async function _e(){document.documentElement.dataset.theme="dark",ie.render();try{let a=await(await fetch("/api/ping",{credentials:"same-origin"})).json(),l=!!(a.authenticated&&a.alieAvailable);X.hasEmbeddedAlie=l,X.canMessageAlie=l,ie.setAuthState({authenticated:!!a.authenticated,checkingAuth:!1}),a.authenticated&&await ie.loadTabData("home")}catch{ie.setAuthState({authenticated:!1,checkingAuth:!1})}}_e();
