/* ===== Second house: buy one of a few open lots for 100,000 bells, then it works just like your first home
   (own floor plan, furniture, storage, upgrades). Shared with your partner. Home 1's data stays in S.house etc.;
   home 2 lives in S.h2 and is swapped into those keys while you're inside it (or upgrading it at Town Hall). ===== */
var CURHOME=1,H2MAYOR=0,h2Idle=0;
const H2_PRICE=100000,H2K=['house','homeLv','homePlan','rdec','stash','sbeds'];
const H2LOTS=[{x:17.4,zf:26.2,n:'South Meadow'},{x:29.4,zf:-7.8,n:'East Hill'},{x:-34.6,zf:25.2,n:'West Grove'}];
let H1=null,H1OBJ=null,H1DOOR=null,H2OBJ=null,H2KEY='',EXTSW=false,h2In=0,h2OutT=0;const H2BOX=[],H2SIGNS=[];
const h2cl=v=>JSON.parse(JSON.stringify(v));
function h2Fresh(lot){return{lot,house:[],homeLv:0,homePlan:(LAYOUTS&&LAYOUTS[1]&&LAYOUTS[1][0])||'',rdec:{},stash:[],sbeds:[]}}
function h2Def(k,v){return v!=null?v:k==='homeLv'?0:k==='homePlan'?'':k==='rdec'?{}:[]}
function h2ResetInterior(){if(typeof setBedSize==='function')setBedSize(S.homeLv);if(PHS){scene.remove(PHS.g);if(LAB===PHS)LAB=null;PHS=null}}
function useHome(n){if(n===CURHOME||(n===2&&!S.h2))return;
 if(n===2){H1={};for(const k of H2K){H1[k]=S[k];S[k]=h2cl(h2Def(k,S.h2[k]))}}
 else{for(const k of H2K)S.h2[k]=S[k];for(const k of H2K)S[k]=H1[k];H1=null}
 CURHOME=n;h2ResetInterior()}
function h2Sync(){if(CURHOME===2&&S.h2)for(const k of H2K)S.h2[k]=S[k]}
// run fn with home 1 back in the main keys (what gets saved/sent), then put home 2 back
function h2Canon(fn){if(CURHOME!==2||h2In||!H1)return fn();h2In=1;h2Sync();const live={};for(const k of H2K){live[k]=S[k];S[k]=H1[k]}
 try{return fn()}finally{for(const k of H2K){H1[k]=S[k];S[k]=live[k]}h2In=0}}
save=(o=>function(){const a=arguments,r=h2Canon(()=>o.apply(this,a));try{localStorage.setItem(KEY+'_h2in',CURHOME===2&&loc==='home'?'1':'')}catch(e){}return r})(save);
netPush=(o=>function(){const a=arguments;return h2Canon(()=>o.apply(this,a))})(netPush);
applyShared=(o=>function(v){if(CURHOME!==2||!H1){const r=o.apply(this,arguments);h2AfterShared();return r}
 h2Sync();const before=JSON.stringify(S.h2),live={};for(const k of H2K){live[k]=S[k];S[k]=H1[k]}
 const sPHS=PHS,sLAB=LAB,sloc=loc;PHS=null;if(LAB===sPHS)LAB=null;loc='town';h2In=1;
 try{o.apply(this,arguments)}finally{h2In=0;loc=sloc;PHS=sPHS;if(sLAB)LAB=sLAB}
 for(const k of H2K)H1[k]=S[k];if(!S.h2){S.h2=h2Fresh(0);for(const k of H2K)S.h2[k]=live[k]}
 for(const k of H2K)S[k]=h2cl(h2Def(k,S.h2[k]));const lvCh=live.homeLv!==S.homeLv;
 if(JSON.stringify(S.h2)!==before&&loc==='home'){if(lvCh){h2ResetInterior();phApplyLoc();phDoor()}else if(typeof phAfterShared==='function')phAfterShared({})}
 h2AfterShared()})(applyShared);
// the exterior
function h2Build(){const h=S.h2;if(!h)return;const lot=H2LOTS[h.lot|0]||H2LOTS[0],lv=Math.min((CURHOME===2&&H1?S.homeLv:h.homeLv)|0,HSIZE.length-1);
 const wasMine=EXTSW&&myHouse===H2OBJ;if(H2OBJ)town.remove(H2OBJ);for(const b of H2BOX){const i=boxes.indexOf(b);if(i>=0)boxes.splice(i,1)}H2BOX.length=0;
 H2OBJ=makeHouse('p'+lv,lv,lot.x,lot.zf,{mailbox:true});H2OBJ.userData.occ=1;town.add(H2OBJ);setTimeout(()=>{if(H2OBJ)addRoofSnow(H2OBJ)},0);
 const bx=Object.assign({},H2OBJ.userData.box);boxes.push(bx);H2BOX.push(bx);for(const e of H2OBJ.userData.extra||[]){boxes.push(e);H2BOX.push(e)}
 if(wasMine){myHouse=H2OBJ;Object.assign(HOUSEDOOR,H2OBJ.userData.door)}H2KEY=(h.lot|0)+':'+lv;if(typeof NAV!=='undefined')NAV=null;bendAll()}
function h2Door(){return H2OBJ&&H2OBJ.userData.door}
function extSwap(on){if(on===EXTSW||!H2OBJ)return;if(on){H1OBJ=myHouse;H1DOOR=Object.assign({},HOUSEDOOR);myHouse=H2OBJ;Object.assign(HOUSEDOOR,H2OBJ.userData.door)}
 else{myHouse=H1OBJ;Object.assign(HOUSEDOOR,H1DOOR)}EXTSW=on}
buildMyHouse=(o=>function(){if(EXTSW&&CURHOME===2&&!h2In){h2Build();return}
 if(!EXTSW)return o.apply(this,arguments);myHouse=H1OBJ;o.apply(this,arguments);H1OBJ=myHouse;H1DOOR=Object.assign({},HOUSEDOOR);myHouse=H2OBJ;Object.assign(HOUSEDOOR,H2OBJ.userData.door)})(buildMyHouse);
// "for sale" lots
function h2SignTex(){return canvasTex(256,160,(g,w,h)=>{g.fillStyle='#fff6e2';g.fillRect(0,0,w,h);g.strokeStyle='#c0392b';g.lineWidth=10;g.strokeRect(8,8,w-16,h-16);
 g.fillStyle='#c0392b';g.font='bold 50px sans-serif';g.textAlign='center';g.fillText('FOR SALE',w/2,72);g.fillStyle='#5b3a1e';g.font='bold 30px sans-serif';g.fillText('100,000 bells',w/2,122)})}
function h2Signs(){for(const s of H2SIGNS){town.remove(s.g);const i=boxes.indexOf(s.b);if(i>=0)boxes.splice(i,1)}H2SIGNS.length=0;if(S.h2)return;
 const tex=h2SignTex(),wood=M('#8a5a32');H2LOTS.forEach((lot,i)=>{const g=new THREE.Group(),sx=lot.x+2.2,sz=lot.zf-1;
  for(const dx of[-.42,.42]){const p=new THREE.Mesh(new THREE.BoxGeometry(.09,1.25,.09),wood);p.position.set(dx,.62,0);g.add(p)}
  const bd=new THREE.Mesh(new THREE.BoxGeometry(1.08,.68,.06),[wood,wood,wood,wood,new THREE.MeshLambertMaterial({map:tex}),wood]);bd.position.y=1.02;g.add(bd);
  const dirt=new THREE.Mesh(new THREE.PlaneGeometry(8,6),new THREE.MeshLambertMaterial({color:'#c9a06b',transparent:true,opacity:.35,depthWrite:false}));dirt.rotation.x=-Math.PI/2;dirt.position.set(-2.2,.03,-2);g.add(dirt);
  g.position.set(sx,0,sz);town.add(g);const b={x0:sx-.55,x1:sx+.55,z0:sz-.12,z1:sz+.12};boxes.push(b);H2SIGNS.push({g,b,i,x:sx,z:sz})});bendAll()}
function h2LotOpen(i){const lot=H2LOTS[i],bank=bankVal();
 openModal('h2lot',`<h2>Lot for sale</h2><p class="sub">${esc(lot.n)}</p><p class="note">Buy this lot and get a brand new Level 1 house here. It's a whole second home: its own floor plan, furniture and storage, and you can upgrade it at Town Hall all the way to Level 5. It's shared, just like your first home.</p>
 <p class="note">${H2_PRICE.toLocaleString()} bells, paid from your town savings at the bank (${bank.toLocaleString()} saved).</p>
 ${bank>=H2_PRICE?`<button class="b big" data-a="h2buy" data-v="${i}">Buy for ${H2_PRICE.toLocaleString()}</button>`:`<button class="b big" disabled>Not enough savings</button>`}<button class="b big alt" data-a="close">Not now</button>`)}
function h2Buy(i){if(S.h2||bankVal()<H2_PRICE)return;closeModal();bankAdd(-H2_PRICE).then(ok=>{if(!ok){toast('Not enough in savings.');return}
 S.h2=h2Fresh(i|0);h2Signs();h2Build();save();if(Net.on)netPush();const lot=H2LOTS[i|0],bx=H2OBJ.userData.box,fin=()=>{hud();toast('Your second house is ready! Walk up to the door to go inside.')};
 if(typeof bizCutscene==='function')bizCutscene({p:{x:(bx.x0+bx.x1)/2,z:(bx.z0+bx.z1)/2,w:Math.max(6,bx.x1-bx.x0),d:Math.max(5,bx.z1-bx.z0),cd:1.45},nw:H2OBJ},null,[],['You bought a second house!',lot.n],fin);else{sfx('yay');fin()}})}
function h2AfterShared(){if(S.h2){const lv=Math.min(S.h2.homeLv|0,HSIZE.length-1);if(H2KEY!==(S.h2.lot|0)+':'+lv&&!(EXTSW&&CURHOME===2&&H2MAYOR))h2Build();if(H2SIGNS.length)h2Signs()}else if(!H2SIGNS.length)h2Signs()}
// going in and out
function h2Enter(){if(cine)return;if(!EXTSW){useHome(2);extSwap(true)}doorEnter('home')}
getAct=(o=>function(){if(S.me&&loc==='town'&&!F.on){const d=h2Door();if(S.h2&&d&&Math.hypot(me.x-d.x,me.z-d.z)<1.5)return{l:'Go inside',f:h2Enter};
  if(!S.h2)for(const s of H2SIGNS)if(Math.hypot(me.x-s.x,me.z-(s.z+.4))<1.6)return{l:'Look at lot',f:()=>h2LotOpen(s.i)}}
 return o.apply(this,arguments)})(getAct);
goOut=(o=>function(){const was=CURHOME===2&&loc==='home';const r=o.apply(this,arguments);if(was){useHome(1);h2OutT=2.2}return r})(goOut);
goIn=(o=>function(){if(EXTSW&&CURHOME===1){extSwap(false)}return o.apply(this,arguments)})(goIn);
netUpdate=(o=>function(dt,T){const r=o.apply(this,arguments);try{
 if(H2MAYOR&&modalKind!=='mhouse'&&!cine&&!CUTS&&!document.body.classList.contains('cutscene')){h2Idle+=dt;if(h2Idle>1.2){H2MAYOR=0;h2Idle=0;useHome(1);extSwap(false)}}else h2Idle=0;
 if(!H2MAYOR&&CURHOME===2&&loc!=='home'&&!cine&&!CUTS){useHome(1);h2OutT=Math.max(h2OutT,.5)}
 if(h2OutT>0){h2OutT-=dt;if(h2OutT<=0&&EXTSW&&CURHOME===1&&!cine&&!doorFx)extSwap(false);else if(h2OutT<=0)h2OutT=.3}
}catch(e){console.error(e)}return r})(netUpdate);
// Town Hall: pick which house to improve
function h2Which(){openModal('talk',`<h2>Which house?</h2><p class="sub">Home improvements through Town Hall</p><button class="b big" data-a="h2up" data-v="1">Your home (Level ${(CURHOME===2&&H1?H1.homeLv:S.homeLv|0)+1})</button><button class="b big" data-a="h2up" data-v="2">Second house · ${esc((H2LOTS[S.h2.lot|0]||H2LOTS[0]).n)} (Level ${((CURHOME===2?S.homeLv:S.h2.homeLv)|0)+1})</button><button class="b big alt" data-a="mhback">Back</button>`)}
{const _mh=H.mhouse;Object.assign(H,{mhouse:()=>{if(!S.h2)return _mh();h2Which()},h2buy:v=>h2Buy(+v),
 h2up:v=>{if(+v===2){useHome(2);extSwap(true);H2MAYOR=1}openHouseUp()}})}
openHouseUp=(o=>function(){o.apply(this,arguments);if(CURHOME===2){const h=document.querySelector('#sheet h2');if(h&&h.textContent==='Your House')h.textContent='Second House'}})(openHouseUp);
// map
mapItems=(o=>function(){const L=o.apply(this,arguments),hd=EXTSW&&H1DOOR?H1DOOR:HOUSEDOOR;for(const it of L)if(it.k==='home'){it.x=hd.x;it.z=hd.z-1.2}
 if(loc==='home'&&CURHOME===2){const me_=L.find(x=>x.k==='me'),d=h2Door();if(me_&&d){me_.x=d.x;me_.z=d.z}}
 const d=h2Door();if(S.h2&&d)L.push({k:'home2',n:'Second house',ic:'house',col:'#3fae5a',x:d.x,z:d.z-1.2});
 if(!S.h2)for(const s of H2SIGNS)L.push({k:'lot'+s.i,n:'Lot for sale',ic:'house',col:'#c0392b',x:s.x,z:s.z});return L})(mapItems);
// start-up
h2AfterShared();
{const H2BOOT=(()=>{try{return localStorage.getItem(KEY+'_h2in')==='1'}catch(e){return false}})();
 if(H2BOOT)setTimeout(function h2Boot(){if(!S.me){setTimeout(h2Boot,700);return}if(loc!=='home'||!S.h2||CURHOME===2)return;
  useHome(2);extSwap(true);phApplyLoc();if(LAB&&LAB.home)phDoor()},1200)}
