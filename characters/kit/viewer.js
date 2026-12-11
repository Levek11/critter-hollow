/* Character test page for any critter built with critter-kit.js. Needs window.CHARACTER (the spec). */
(function(){
const spec=window.CHARACTER;
const css=`:root{color-scheme:light;--bg:#f8efdc;--paper:#fffaf0;--ink:#4a3424;--leaf:#5f9e4a;--leafd:#3f7a33;--line:#e6d6b5}
*{box-sizing:border-box;min-width:0}
html,body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 Nunito,system-ui,sans-serif;overflow-x:clip}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
header{padding:18px max(16px,4vw) 6px;display:flex;align-items:baseline;gap:14px;flex-wrap:wrap}
header a{color:var(--leafd);font:600 15px Fredoka,sans-serif}
h1{font:700 clamp(32px,5vw,46px)/1.05 Fredoka,sans-serif;margin:0;color:#6b3f22}
header p{margin:0;opacity:.75}
.wrap{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:18px;padding:8px max(16px,4vw) 28px;max-width:1300px;margin:0 auto}
.stage{position:relative;background:radial-gradient(120% 90% at 50% 30%,#fffdf6,#f3e5c6);border:2px solid var(--line);border-radius:26px;min-height:560px;overflow:hidden}
#c{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;cursor:grab}
.views{position:absolute;left:12px;right:12px;bottom:12px;display:flex;gap:6px;flex-wrap:wrap;justify-content:center}
.hint{position:absolute;top:12px;left:0;right:0;text-align:center;font-size:13px;opacity:.6;pointer-events:none}
.panel{background:var(--paper);border:2px solid var(--line);border-radius:22px;padding:14px 14px 12px;margin:26px 0 14px;position:relative}
.panel:first-child{margin-top:16px}
.tab{display:inline-flex;align-items:center;gap:6px;background:var(--leaf);color:#fff;font:600 16px Fredoka,sans-serif;padding:4px 14px 4px 10px;border-radius:999px;margin:-28px 0 8px -4px;box-shadow:0 2px 0 var(--leafd)}
.tab svg{width:16px;height:16px}
.chips{display:flex;flex-wrap:wrap;gap:7px}
.chip{border:0;border-radius:999px;padding:8px 13px;min-height:40px;background:#f2e5c8;color:var(--ink);font:600 15px Fredoka,sans-serif;cursor:pointer}
.chip:hover{background:#ead9b3}
.chip.on{background:var(--leaf);color:#fff}
.chip:focus-visible,.sw:focus-visible{outline:3px solid #3a7be0;outline-offset:2px}
.sw{width:44px;height:44px;border-radius:50%;border:3px solid var(--paper);box-shadow:0 0 0 2px var(--line);cursor:pointer;padding:0}
.sw.on{box-shadow:0 0 0 3px var(--ink)}
.row{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.say{flex:1 1 200px;font:600 15px Nunito,sans-serif;padding:9px 12px;border-radius:12px;border:2px solid var(--line);background:#fff;color:var(--ink);min-height:42px}
.bubble{position:absolute;left:50%;top:44px;transform:translateX(-50%);max-width:min(84%,380px);background:#fff;border-radius:30px;padding:12px 18px;font:600 17px/1.35 Fredoka,sans-serif;color:#3a4f8f;box-shadow:0 5px 0 rgba(58,79,143,.14);opacity:0;transition:opacity .2s;pointer-events:none}
.bubble.on{opacity:1}
.bubble b{position:absolute;top:-14px;left:18px;background:#d4f0f8;color:#2f5cb0;border:3px solid #fff;border-radius:999px;padding:1px 12px;font-size:14px}
.note{font-size:13px;opacity:.7;margin:10px 0 0}
@media(max-width:860px){.wrap{grid-template-columns:minmax(0,1fr)}.stage{min-height:min(118vw,520px)}}
body.shot header,body.shot .wrap>div:last-child,body.shot .views,body.shot .hint{display:none}
body.shot .wrap{display:block;padding:0;max-width:none}body.shot .stage{border:0;border-radius:0;height:100vh;min-height:0;background:transparent}body.shot{background:transparent}`;
const leaf='<svg viewBox="0 0 16 16"><path d="M3 13C3 6 7 3 13 3c0 6-3 10-10 10z" fill="#fff"/></svg>';
document.head.insertAdjacentHTML('beforeend',`<style>${css}</style>`);
document.body.insertAdjacentHTML('afterbegin',`<header><h1>${spec.title}</h1><p>${spec.subtitle} · drag to spin</p><a href="../">All characters</a></header>
<div class="wrap"><div class="stage" id="stage"><canvas id="c"></canvas><div class="hint">Drag to turn ${spec.pronoun||'them'} around</div><div class="bubble" id="bubble"><b>${spec.name}</b><span id="bt"></span></div><div class="views" id="views"></div></div>
<div><div class="panel"><span class="tab">${leaf}Poses &amp; actions</span><div class="chips" id="poses"></div></div>
<div class="panel"><span class="tab">${leaf}Expressions</span><div class="chips" id="exprs"></div></div>
<div class="panel"><span class="tab">${leaf}Talking</span><div class="row"><input class="say" id="say" type="text" maxlength="80" value="${spec.line||'Hi there!'}"><button class="chip on" id="talk">Talk</button></div><div class="chips" id="mouths" style="margin-top:10px"></div><p class="note">Talking cycles through mouth shapes and blinks, the way village games animate dialogue.</p></div>
<div class="panel"><span class="tab">${leaf}Outfits</span><div class="chips" id="outfits"></div></div></div></div>`);
const $=id=>document.getElementById(id);
const cv=$('c'),stage=$('stage');
const R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true,preserveDrawingBuffer:true});R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,1,.1,50);
scene.add(new THREE.HemisphereLight(0xfff6e4,0x9a8466,.78));
const sun=new THREE.DirectionalLight(0xffffff,.75);sun.position.set(2.5,5,4);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-2,right:2,top:3,bottom:-1});sun.shadow.radius=4;scene.add(sun);
const fill=new THREE.DirectionalLight(0xffe6c8,.3);fill.position.set(-3,2,-2);scene.add(fill);
function resize(){const w=stage.clientWidth,h=stage.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
new ResizeObserver(resize).observe(stage);
const disc=new THREE.Group();scene.add(disc);
{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');const gr=x.createRadialGradient(128,128,20,128,128,128);gr.addColorStop(0,'#8fcf63');gr.addColorStop(1,'#5aa543');x.fillStyle=gr;x.fillRect(0,0,256,256);for(let i=0;i<500;i++){x.fillStyle=i%2?'rgba(255,255,255,.12)':'rgba(30,80,20,.12)';x.beginPath();x.arc(Math.random()*256,Math.random()*256,1.5+Math.random()*2.5,0,7);x.fill()}
 const d=new THREE.Mesh(new THREE.CircleGeometry(1.35,64),new THREE.MeshStandardMaterial({map:new THREE.CanvasTexture(c),roughness:1}));d.rotation.x=-Math.PI/2;d.receiveShadow=true;disc.add(d);
 const e=new THREE.Mesh(new THREE.CylinderGeometry(1.35,1.3,.12,64,1,true),new THREE.MeshStandardMaterial({color:'#7a5236',roughness:.9}));e.position.y=-.06;disc.add(e)}
const ch=CritterKit.create(THREE,spec);scene.add(ch.root);
let pose=spec.startPose||'wave',expr='happy',mouth=null,talking=false,talkT=0,talkI=0,talkText='';
function setExpr(e){expr=e;mouth=null;ch.setExpr(e);render()}
function setPose(p){pose=p;ch.setPose(p);expr=ch.state.expr;render()}
function chips(el,list,cur,fn){el.innerHTML=list.map(([k,n])=>`<button class="chip${k===cur?' on':''}" data-k="${k}">${n}</button>`).join('');el.onclick=e=>{const b=e.target.closest('[data-k]');if(b)fn(b.dataset.k)}}
function render(){chips($('poses'),ch.POSES,pose,setPose);chips($('exprs'),Object.keys(ch.EXPR).map(k=>[k,ch.EXPRN[k]]),expr,setExpr);chips($('mouths'),ch.MOUTHS,mouth,k=>{mouth=k;stopTalk();ch.setMouth(k);render()});
 $('outfits').innerHTML=spec.outfits.map((o,i)=>`<button class="sw${i===ch.outfit?' on':''}" style="background:linear-gradient(135deg,${o.a} 50%,${o.swatch2||o.sleeve||o.shirt||o.b} 50%)" data-i="${i}" aria-label="${o.n}" title="${o.n}"></button>`).join('');
 $('outfits').onclick=e=>{const b=e.target.closest('[data-i]');if(b){ch.setOutfit(+b.dataset.i);render()}}}
const VIEWS=[['Front',0],['¾ left',-.75],['Side',-1.57],['¾ right',.75],['Back',3.14]];
$('views').innerHTML=VIEWS.map(([n,a])=>`<button class="chip" data-a="${a}">${n}</button>`).join('');
let yaw=-.35,yawT=-.35,drag=null;
$('views').onclick=e=>{const b=e.target.closest('[data-a]');if(b){yawT=+b.dataset.a;$('views').querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c===b))}};
cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:yawT};cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing'});
cv.addEventListener('pointermove',e=>{if(drag)yawT=drag.y+(e.clientX-drag.x)*.012});
cv.addEventListener('pointerup',()=>{drag=null;cv.style.cursor='grab'});
function stopTalk(){talking=false;ch.talk(false);$('talk').classList.remove('on')}
function say(text){talkText=text;talking=true;talkT=0;talkI=0;ch.talk(true);$('talk').classList.add('on');$('bt').textContent='';$('bubble').classList.add('on')}
$('talk').onclick=()=>{if(talking){stopTalk();$('bubble').classList.remove('on')}else say($('say').value.trim()||'Hi!')};
$('say').addEventListener('keydown',e=>{if(e.key==='Enter')say($('say').value.trim()||'Hi!')});
let frame='full',last=performance.now(),frozen=null;
function tick(now){requestAnimationFrame(tick);const dt=Math.min(.05,(now-last)/1000);last=now;const T=frozen!=null?frozen:now/1000;
 yaw=frozen!=null?yawT:yaw+(yawT-yaw)*Math.min(1,dt*8);ch.root.rotation.y=yaw;ch.update(frozen!=null?.2:dt,T);
 if(talking){talkT+=dt;const n=Math.floor(talkT*28);if(n>talkI){talkI=n;$('bt').textContent=talkText.slice(0,n)}if(talkI>=talkText.length){ch.talk(false)}if(talkI>=talkText.length+40){talking=false;$('talk').classList.remove('on');setTimeout(()=>{if(!talking)$('bubble').classList.remove('on')},900)}}
 const narrow=stage.clientWidth<520;
 if(frame==='face'){cam.position.set(0,1.42,2.6);cam.lookAt(0,1.3,0)}
 else if(frame==='chest'){cam.position.set(.35,1.05,2.7);cam.lookAt(0,.78,0)}
 else if(frame==='tall'){cam.position.set(0,1.25,6.1);cam.lookAt(0,1.0,0)}
 else{cam.position.set(0,narrow?1.4:1.3,narrow?5.4:4.9);cam.lookAt(0,narrow?.78:.82,0)}
 R.render(scene,cam)}
setPose(pose);render();resize();requestAnimationFrame(tick);
setTimeout(()=>say(spec.greet||$('say').value),700);
window.VIEW={ch,scene,disc,setPose,setExpr,
 shot(on){document.body.classList.toggle('shot',on);document.documentElement.style.background=on?'transparent':'';resize()},
 set(o){if('yaw'in o){yawT=yaw=o.yaw}if(o.frame)frame=o.frame;if('freeze'in o)frozen=o.freeze;if(o.pose)setPose(o.pose);if(o.expr)setExpr(o.expr);if(o.mouth){ch.setMouth(o.mouth)}if('outfit'in o){ch.setOutfit(o.outfit);render()}if('disc'in o)disc.visible=o.disc;if('emotes'in o)ch.state.emotes=o.emotes;$('bubble').classList.remove('on');talking=false;ch.talk(false)}};
})();
