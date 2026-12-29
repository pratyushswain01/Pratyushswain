document.querySelectorAll('.filters button').forEach((b,i)=>{if(!i)b.className='on';b.onclick=()=>{document.querySelectorAll('.filters button').forEach(x=>x.className=x===b?'on':'');document.querySelectorAll('.card').forEach(c=>c.hidden=b.dataset.f!=='All'&&c.dataset.g!==b.dataset.f)}});
const c=document.getElementById('copy');if(c)c.onclick=()=>navigator.clipboard.writeText(c.dataset.v).then(()=>c.textContent='Email address copied').catch(()=>c.textContent=c.dataset.v);
(()=>{const D=document,R=D.documentElement,calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},ok=()=>get('consent')==='yes';
let still=calm||(ok()&&get('motion')==='off');
const add=(t,p)=>Object.assign(D.body.appendChild(D.createElement(t)),p);
const cv=add('canvas',{id:'dots'}),x=cv.getContext('2d'),bar=add('div',{id:'bar'});let W,H,pts=[],mx=-999,my=-999;
function size(){const r=devicePixelRatio||1;W=innerWidth;H=innerHeight;cv.width=W*r;cv.height=H*r;x.setTransform(r,0,0,r,0,0);pts=[];const g=W<700?24:22;
for(let i=0;i<W;i+=g)for(let j=0;j<H;j+=g){const n=(Math.sin(i*.011)+Math.cos(j*.014)+Math.sin((i+j)*.006)+3)/6;pts.push({hx:i,hy:j,x:i,y:j,vx:0,vy:0,a:.06+n*n*.75,r:.5+n*1.3})}draw(0)}
function draw(t){x.clearRect(0,0,W,H);for(const p of pts){let a=p.a,r=p.r;if(!still){const dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy);
if(d<130&&d>0){const f=(130-d)/130;p.vx+=dx/d*f*1.3;p.vy+=dy/d*f*1.3;a=Math.min(1,a+f*.6);r+=f}
p.vx=(p.vx+(p.hx-p.x)*.03)*.86;p.vy=(p.vy+(p.hy+Math.sin(t/1400+p.hx*.02)*3-p.y)*.03)*.86;p.x+=p.vx;p.y+=p.vy}
x.fillStyle='rgba(150,116,66,'+a+')';x.beginPath();x.arc(p.x,p.y,r,0,7);x.fill()}}
let raf;const loop=t=>{draw(t);raf=requestAnimationFrame(loop)};const run=()=>{cancelAnimationFrame(raf);R.classList.toggle('still',still);still?draw(0):raf=requestAnimationFrame(loop)};
addEventListener('resize',size);addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY});D.addEventListener('pointerleave',()=>mx=my=-999);
addEventListener('scroll',()=>bar.style.width=100*scrollY/Math.max(1,R.scrollHeight-innerHeight)+'%');size();run();
const tools=add('div',{className:'tools'}),btn=(t,f)=>{const b=D.createElement('button');b.textContent=t;b.onclick=()=>f(b);tools.appendChild(b);return b};
btn('↑ Top',()=>scrollTo(0,0));btn(still?'▷ Motion':'Ⅱ Motion',b=>{still=!still;if(ok())set('motion',still?'off':'on');b.textContent=still?'▷ Motion':'Ⅱ Motion';run()});
function ask(){if(D.getElementById('consent'))return;const c=add('div',{id:'consent'});c.innerHTML='<p>May this site remember your motion setting in this browser? It uses no advertising or analytics cookies. <a href="/privacy/">Privacy policy</a></p><button class="btn" data-v="yes">Allow</button><button class="btn line" data-v="no">Decline</button>';
c.querySelectorAll('button').forEach(b=>b.onclick=()=>{set('consent',b.dataset.v);if(b.dataset.v==='no'){try{localStorage.removeItem('motion')}catch(e){}}c.remove()})}
if(!get('consent'))ask();D.querySelectorAll('[data-consent]').forEach(a=>a.onclick=e=>{e.preventDefault();ask()});
const grid=D.querySelector('.grid');if(grid){const s=D.createElement('input');s.id='search';s.type='search';s.placeholder='Search projects or tools';s.setAttribute('aria-label',s.placeholder);grid.before(s);
s.oninput=()=>{D.querySelector('.filters button').click();const q=s.value.toLowerCase();grid.querySelectorAll('.card').forEach(c=>c.hidden=!c.textContent.toLowerCase().includes(q))}}})();
(()=>{const API_URL='';/* later: your server endpoint. It gets {question} and returns {answer}. Never put an API key in this file. */
const $=i=>document.getElementById(i),chat=$('chat'),log=$('log');if(!chat)return;
const A=[[/project|built|work|sentinel|vessel/i,'My projects include UPSCgurukul, Sentinel5G, VesselCare and a JAM Physics Planner. See the Work section on the home page.'],
[/gurukul|upsc/i,'UPSCgurukul is my learning platform for UPSC aspirants: upscgurukul.online'],
[/skill|tech|stack|code/i,'I work with HTML, CSS, JavaScript, TypeScript, React, Next.js, Python, Flask, Firebase and Supabase.'],
[/study|physics|education|intern/i,'B.Sc. Physics at Berhampur University (SDVM), with a theoretical physics internship on meson mass spectra.'],
[/contact|email|hire|collab/i,'Email me at pratyushkumarswain01@gmail.com']];
const say=(t,me)=>{const p=document.createElement('p');p.textContent=t;if(me)p.className='me';log.appendChild(p);log.scrollTop=log.scrollHeight;return p};
async function ask(q){say(q,true);const p=say('…');if(API_URL){try{const r=await fetch(API_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:q})});if(!r.ok)throw 0;p.textContent=(await r.json()).answer;return}catch(e){}}
const hit=A.find(a=>a[0].test(q));p.textContent=hit?hit[1]:'I do not have a ready answer for that. Email pratyushkumarswain01@gmail.com'}
['My projects','Skills','Education','UPSCgurukul','Contact'].forEach(t=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>ask(t);$('chips').appendChild(b)});
say('Hello. These are ready-made answers about my work. Pick a topic or type a question.');
const show=o=>{chat.hidden=!o;$('askbtn').setAttribute('aria-expanded',o);if(o)$('q').focus()};
$('askbtn').onclick=()=>show(chat.hidden);$('shut').onclick=()=>show(false);addEventListener('keydown',e=>{if(e.key==='Escape')show(false)});
$('af').onsubmit=e=>{e.preventDefault();const v=$('q').value.trim();if(v){$('q').value='';ask(v)}}})();