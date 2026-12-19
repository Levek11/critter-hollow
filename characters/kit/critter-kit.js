/* Critter Hollow character kit.
   One rig for every critter: smooth three.js shapes, painted face decals (eyes, mouth, face masks),
   3D beaks for birds, outfit textures (knit, suit, apron), poses and held props.
   Usage: const ch = CritterKit.create(THREE, spec); scene.add(ch.root); ch.update(dt, t) every frame. */
(function(){
const rad=d=>d*Math.PI/180;
const L=(a,b,t)=>a+(b-a)*t;

const EXPR={neutral:['normal',null,'closed'],happy:['happy',null,'grin'],excited:['excited',null,'talkB','spark'],surprised:['surprised',null,'open','!'],thinking:['side',null,'smirk','dots'],sad:['normal','sad','frown'],worried:['worried','worried','frown','sweat'],angry:['normal','angry','frown','anger'],sleepy:['sleepy',null,'closed','zzz'],laughing:['laugh',null,'talkB','spark']};
const EXPRN={neutral:'Neutral',happy:'Happy',excited:'Excited',surprised:'Surprised',thinking:'Thinking',sad:'Sad',worried:'Worried',angry:'Angry',sleepy:'Sleepy',laughing:'Laughing'};
const MOUTHS=[['closed','Closed'],['talkA','Talk A'],['talkB','Talk B'],['talkC','Talk C'],['smirk','Smirk'],['frown','Frown'],['open','Open'],['grin','Grin']];
const BASE_POSES=[['idle','Idle'],['walk','Walk'],['run','Run'],['wave','Wave'],['cheer','Cheer'],['sit','Sit']];
const EXTRA_POSES={fishing:'Fishing',netting:'Netting',bugcatch:'Bug catch',serving:'Serving',pouring:'Pouring',carrydrinks:'Carrying drinks',reading:'Reading',stocking:'Stocking',groceries:'Carrying groceries',drinking:'Drinking',basket:'Carrying basket',box:'Carrying box',clapping:'Clapping',nibbling:'Nibbling',eating:'Eating',watering:'Watering'};
const POSE_EXPR={showoff:'laughing',clapping:'laughing',nibbling:'happy',eating:'happy',watering:'neutral',drinking:'happy',siteat:'happy',pull:'happy',shake:'happy',pickup:'happy',sitdrink:'happy',basket:'happy',box:'neutral',wave:'happy',cheer:'laughing',react:'surprised',sit:'neutral',fishing:'neutral',netting:'excited',bugcatch:'excited',serving:'happy',pouring:'neutral',carrydrinks:'happy',reading:'thinking',stocking:'neutral',groceries:'happy'};

function create(THREE,spec,opt){opt=opt||{};
 const C=spec.colors;
 const ctex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');draw&&draw(g,w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=4;return{t,c,g}};
 const STD=(c,r=.88)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:0});
 const mk=(geo,mat,x=0,y=0,z=0,p)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;p&&p.add(m);return m};
 const S=(r,a=32,b=24)=>new THREE.SphereGeometry(r,a,b);
 function decal(r,ph,th,W,H,parent,order){const t=ctex(W,H);const m=new THREE.Mesh(new THREE.SphereGeometry(r,48,36,Math.PI/2-rad(ph),2*rad(ph),rad(th[0]),rad(th[1]-th[0])),new THREE.MeshStandardMaterial({map:t.t,transparent:true,roughness:.7,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2-order,polygonOffsetUnits:-2-order}));m.renderOrder=order;parent.add(m);
  return{m,g:t.g,t:t.t,W,H,map:(p,q)=>[(p+ph)/(2*ph)*W,(q-th[0])/(th[1]-th[0])*H],sx:W/(2*ph),sy:H/(th[1]-th[0])}}

 const furM=STD(C.fur),darkM=STD(C.nose||C.dark||'#2a1a12',.6),pinkM=STD(C.pink||'#f2a5a8');
 const footM=STD(C.foot||C.fur),legM=STD(C.leg||C.fur),bellyM=STD(C.belly||C.fur),tailM=STD(C.tail||C.fur);
 const bird=spec.face.type==='beak';

 /* ---------- body ---------- */
 const root=new THREE.Group();
 const hips=new THREE.Group();hips.position.y=.36;root.add(hips);
 const legT=spec.legCoat?ctex(64,128):null;if(legT){legT.t.wrapS=legT.t.wrapT=THREE.RepeatWrapping;legM.map=legT.t;legM.color.set('#ffffff')}
 const paintLegs=(fur,mark)=>{if(!legT)return;legT.g.clearRect(0,0,64,128);spec.legCoat(legT.g,64,128,fur||C.fur,mark||C.mark);legT.t.needsUpdate=true};paintLegs();
 const legs=[];for(const s of[-1,1]){const p=new THREE.Group();p.position.set(s*.14,0,0);hips.add(p);
  if(spec.feet==='bird'){mk(new THREE.CylinderGeometry(.062,.068,.27,14),legM,0,-.155,0,p);for(const a of[-.45,0,.45]){const t=mk(S(.055,14,10),footM,Math.sin(a)*.07,-.31,.05+Math.cos(a)*.07,p);t.scale.set(.75,.42,1.55);t.rotation.y=a}mk(S(.06,14,10),footM,0,-.3,0,p).scale.set(1.2,.5,1.2)}
  else if(spec.feet==='hoof'){const lg=mk(new THREE.CylinderGeometry(.085,.095,.24,16),legM,0,-.12,0,p);mk(new THREE.CylinderGeometry(.1,.11,.1,18),footM,0,-.29,.02,p);mk(S(.1,18,10),footM,0,-.24,.02,p).scale.set(1,.35,1);p.userData.leg=lg}
  else{const lg=mk(new THREE.CylinderGeometry(.09,.1,.24,16),legM,0,-.12,0,p);const f=mk(S(.115),footM,0,-.27,.05,p);f.scale.set(1,.55,1.35);p.userData.leg=lg}
  legs.push(p)}
 // tail
 let tail=new THREE.Group();tail.position.set(0,.02,-.3);hips.add(tail);
 if(spec.tail==='groundhog'){const t=mk(S(.16),tailM,0,0,0,tail);t.scale.set(1,.82,.75)}
 else if(spec.tail==='tuft'){tail.position.set(0,.08,-.3);const st=new THREE.Group();st.rotation.x=-2.45;tail.add(st);const sm=STD(C.mark||C.fur);for(let i=0;i<5;i++)mk(new THREE.CylinderGeometry(.022,.022,.065,8),i%2&&spec.tailStripes?sm:tailM,0,.035+i*.064,0,st);const tf=mk(S(.06,14,10),STD(C.tuftCol||C.mark||'#4a3424'),0,.36,0,st);tf.scale.set(1,1.5,1)}
 else if(spec.tail==='curl'){tail.position.set(0,.04,-.3);/* one continuous tube: out from the body, up and around into a spiral */
  const P=[[-.02,.03],[0,-.1],[.035,-.2],[.05,-.29],[.1,-.38],[.18,-.41],[.26,-.36],[.29,-.28],[.25,-.2],[.18,-.18],[.13,-.22],[.13,-.28],[.17,-.3]].map(([y,z])=>new THREE.Vector3(0,y,z));
  mk(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P),64,.03,10,false),tailM,0,0,0,tail);const e=P[P.length-1];mk(S(.03,10,8),tailM,e.x,e.y,e.z,tail)}
 else if(spec.tail==='wag'||spec.tail==='stripe'){const pts=spec.tail==='wag'?[[0,0,0],[0,.03,-.1],[0,.12,-.18],[0,.25,-.19],[0,.33,-.14]]:[[0,0,0],[0,-.04,-.14],[0,.04,-.3],[0,.2,-.36],[0,.34,-.3],[0,.4,-.2]];
   const cv=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p)));let m=tailM;
   if(spec.tail==='stripe'){const tt=ctex(128,16);m=new THREE.MeshStandardMaterial({map:tt.t,roughness:.88});tail.userData.paint=(f,k)=>{tt.g.fillStyle=f;tt.g.fillRect(0,0,128,16);tt.g.fillStyle=k;for(let x=10;x<128;x+=22)tt.g.fillRect(x,0,10,16);tt.t.needsUpdate=true};tail.userData.paint(C.tail||C.fur,C.mark||'#555')}
   tail.position.set(0,.04,-.3);mk(new THREE.TubeGeometry(cv,24,spec.tail==='wag'?.04:.038,10,false),m,0,0,0,tail);const e=pts[pts.length-1];mk(S(spec.tail==='wag'?.042:.04,12,8),spec.tail==='stripe'?STD(C.mark||C.fur):tailM,e[0],e[1],e[2],tail)}
 else if(spec.tail==='thin'){tail.position.set(0,.02,-.3);const cv=new THREE.CatmullRomCurve3([[0,0,0],[0,-.06,-.12],[0,-.08,-.26],[0,-.02,-.38],[0,.08,-.42],[0,.14,-.36]].map(p=>new THREE.Vector3(...p)));mk(new THREE.TubeGeometry(cv,30,.018,8,false),tailM,0,0,0,tail)}
 else if(spec.tail==='curly'){tail.position.set(0,.06,-.33);const pts=[];for(let i=0;i<=40;i++){const a=i/40*Math.PI*3.2,r=.045;pts.push(new THREE.Vector3(Math.sin(a)*r,Math.cos(a)*r-r,-i*.0035))}mk(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),48,.017,8,false),tailM,0,0,0,tail)}
 else if(spec.tail==='spiral'){tail.position.set(0,.0,-.3);const pts=[new THREE.Vector3(0,0,0),new THREE.Vector3(0,.03,-.07)];const cy=.42,cz=-.48,T=Math.PI*2*1.5,a0=-.9;for(let i=0;i<=80;i++){const t=i/80*T,r=.37*(1-t/T*.8),a=a0+t;pts.push(new THREE.Vector3(0,cy+Math.sin(a)*r,cz+Math.cos(a)*r))}
   const tt=ctex(256,16);tt.g.fillStyle=C.tail||C.fur;tt.g.fillRect(0,0,256,16);tt.g.fillStyle=C.tailStripe||'#f3dcb0';for(let x=0;x<256;x+=32)tt.g.fillRect(x,0,12,16);const tm=new THREE.MeshStandardMaterial({map:tt.t,roughness:.9});tail.userData.paint=(f)=>{tt.g.fillStyle=f;tt.g.fillRect(0,0,256,16);tt.g.fillStyle=C.tailStripe||'#f3dcb0';for(let x=0;x<256;x+=32)tt.g.fillRect(x,0,12,16);tt.t.needsUpdate=true};
   mk(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),120,.09,14,false),tm,0,0,0,tail);const e=pts[pts.length-1];mk(S(.09,14,10),tm,e.x,e.y,e.z,tail)}
 else if(spec.tail==='fluffy'){tail.position.set(0,.02,-.3);const g=new THREE.Group();g.rotation.x=.75;tail.add(g);const b=mk(S(.15,24,16),tailM,0,.06,-.2,g);b.scale.set(.8,.85,1.55);const w=mk(S(.11,20,14),STD(C.tailTip||'#fbf3e6'),0,.09,-.42,g);w.scale.set(.85,.9,1.1)}
 else if(spec.tail==='puff'){tail.position.set(0,.05,-.34);mk(S(.11,16,12),STD(C.tail||C.fur),0,0,0,tail)}
 else if(spec.tail==='bear'){tail.position.set(0,.02,-.34);mk(S(.09),tailM,0,0,0,tail)}
 else if(spec.tail==='penguin'){tail.position.set(0,.02,-.3);const t=mk(S(.1),tailM,0,0,0,tail);t.scale.set(1.1,.4,1.1);t.rotation.x=.5}
 else if(spec.tail==='owl'){tail.position.set(0,.04,-.3);for(const a of[-.35,0,.35]){const f=mk(S(.07,16,12),tailM,Math.sin(a)*.08,-.04,-.03,tail);f.scale.set(.6,.3,1.5);f.rotation.set(.75,a,0)}}
 // torso
 const prof=(spec.body&&spec.body.profile||[[0,.02],[.27,.02],[.315,.055],[.34,.12],[.35,.2],[.347,.27],[.33,.335],[.3,.385],[.258,.425],[.205,.455],[.14,.474],[.07,.481],[0,.482]]).map(p=>new THREE.Vector2(p[0]*(spec.body&&spec.body.girth||1),p[1]));
 const cloth=ctex(512,256);cloth.t.wrapS=THREE.RepeatWrapping;
 const clothM=new THREE.MeshStandardMaterial({map:cloth.t,roughness:.95});
 const torso=mk(new THREE.LatheGeometry(prof,48),clothM,0,0,0,hips);
 const belly=mk(S(.3),bellyM,0,.04,0,hips);belly.scale.set(1*(spec.body&&spec.body.girth||1),.55,.95*(spec.body&&spec.body.girth||1));
 const chest=new THREE.Group();chest.position.y=.3;hips.add(chest);
 const collarM=STD('#f7efd9',.95),sleeveM=STD('#f7efd9',.95),cuffM=STD('#f7efd9',.95);
 const collar=mk(new THREE.TorusGeometry(.17,.055,12,32),collarM,0,.15,0,chest);collar.rotation.x=Math.PI/2;
 // arms
 const arms=[];for(const s of[-1,1]){const p=new THREE.Group();p.position.set(s*.3*(spec.body&&spec.body.girth||1),.11,0);chest.add(p);
  const cap=mk(S(.088,20,14),sleeveM,0,-.015,0,p);cap.scale.set(1,1.05,1);
  const sl=mk(new THREE.CylinderGeometry(.085,.095,.26,16),sleeveM,0,-.12,0,p);
  const cuff=mk(new THREE.TorusGeometry(.078,.025,8,20),cuffM,0,-.25,0,p);cuff.rotation.x=Math.PI/2;
  let fore=null;
  if(spec.arms==='wing'){const w=new THREE.Group();w.position.y=-.06;p.add(w);const m=mk(S(.1),furM,0,-.14,0,w);m.scale.set(.5,1.75,1.1);const tipM=STD(C.wingTip||'#e9d2a6');
   for(const[x,z,y]of[[0,.05,-.3],[0,-.04,-.31],[0,0,-.24]]){const f=mk(S(.05,14,10),y>-.26?STD(C.wingMid||C.fur):tipM,s*.005,y,z,w);f.scale.set(.6,1.4,.9)}fore=w}
  else if(spec.arms==='flipper'){const w=new THREE.Group();w.position.y=-.06;p.add(w);const m=mk(S(.1),furM,0,-.16,.01,w);m.scale.set(.42,1.85,1.0);m.rotation.x=-.12;fore=w}
  else{fore=mk(new THREE.CylinderGeometry(.06,.07,.2,14),furM,0,-.18,0,p);const paw=mk(S(.085),STD(C.paw||C.fur),0,-.31,0,p);paw.scale.set(1,1.05,.9)}
  const hand=new THREE.Object3D();hand.position.set(0,-.32,.02);p.add(hand);
  p.userData={sl,cuff,fore,hand,cap};p.rotation.z=s*.32;arms.push(p)}
 // head
 const neck=new THREE.Group();neck.position.y=.17;chest.add(neck);
 const head=new THREE.Group();head.position.y=.4;neck.add(head);
 const coat=spec.coat?ctex(512,256):null;if(coat){coat.t.wrapS=THREE.RepeatWrapping}const skullM=coat?new THREE.MeshStandardMaterial({map:coat.t,roughness:.88}):furM;
 const paintCoat=(fur,mark)=>{if(!coat)return;coat.g.clearRect(0,0,512,256);spec.coat(coat.g,512,256,fur||C.fur,mark||C.mark,(dph,th)=>[(90+dph)/360*512,th/180*256]);coat.t.needsUpdate=true};paintCoat();
 const skull=mk(S(.5,48,36),skullM,0,0,0,head);skull.scale.set(...(spec.head&&spec.head.scale||[1.08,.94,.97]));
 const MASK=spec.face.mask?decal(.5012,85,[18,168],512,512,skull,1):null;
 const EYE=decal(.5025,54.4,[47,109],512,320,skull,2);
 const E=Object.assign({x:19,y:85,rx:34,ry:50,col:'#2a1a12',brow:'#6b3a22',browY:69},spec.eyes||{});
 const ep=EYE.map;
 if(MASK){const g=MASK.g;spec.face.mask(g,MASK.map,MASK);MASK.t.needsUpdate=true}
 // face
 const F=spec.face;let MOUTH=null,jaw=null,upper=null,mp=null;
 if(F.cheeks){const ck=mk(S(.36),STD(F.cheeks),0,-.19,.24,head);ck.scale.set(1.18,.6,.7)}
 let muzM=null;if(F.type==='muzzle'){muzM=STD(F.color);const r=F.r||.22,muz=mk(S(r),muzM,0,F.y||-.15,F.z||.35,head);muz.scale.set(...(F.scale||[1.3,.85,.8]));
  MOUTH=decal(r*1.006,52,[78,138],256,160,muz,2);mp=MOUTH.map;
  if(F.nostrils==null){const n=mk(S(F.nose||.07),darkM,0,F.noseY||-.07,F.noseZ||.52,head);n.scale.set(1.35,.85,.9);mk(S(.02,12,8),STD('#ffffff',.3),-.03,(F.noseY||-.07)+.025,(F.noseZ||.52)+.055,head).castShadow=false}}
 if(F.type==='beak'){const bk=new THREE.Group();bk.position.set(0,F.y||-.07,F.z||.47);head.add(bk);const bm=STD(F.color,.55),w=F.w||1;
  upper=new THREE.Group();bk.add(upper);const u=mk(S(.11,32,20),bm,0,.012,.03,upper);u.scale.set(1.25*w,.5,1.05);const ut=mk(new THREE.ConeGeometry(.07,.12,20),bm,0,.0,.11,upper);ut.rotation.x=Math.PI/2+.35;ut.scale.set(1.3*w,1,.55);
  jaw=new THREE.Group();jaw.position.set(0,-.01,-.03);bk.add(jaw);const lo=mk(S(.095,28,18),STD(F.lower||F.color,.6),0,-.03,.075,jaw);lo.scale.set(1.2*w,.45,1.1);
  const inn=mk(S(.075,20,14),STD('#9a3a33',.7),0,-.03,.06,bk);inn.scale.set(1.15*w,.75,.9);const tg=mk(S(.04,14,10),STD('#f08a8e',.7),0,-.03,.085,jaw);tg.scale.set(1.2,.4,1)}
 // ears
 const EA=spec.ears||'none';const earOut=STD(C.ear||C.fur);
 for(const s of[-1,1]){
  if(EA==='cow'){const e=new THREE.Group();e.position.set(s*.6,.2,-.04);e.rotation.z=-s*.28;head.add(e);mk(S(.12,20,14),earOut,0,0,0,e).scale.set(1.75,.72,.5);const i=mk(S(.09,16,12),pinkM,s*.03,-.005,.04,e);i.scale.set(1.6,.6,.25)}
  if(EA==='zebra'){const e=new THREE.Group();e.position.set(s*.3,.42,-.04);e.rotation.z=-s*.38;head.add(e);mk(S(.12,20,14),earOut,0,.06,0,e).scale.set(.75,1.35,.45);const i=mk(S(.08,16,12),pinkM,0,.06,.035,e);i.scale.set(.7,1.3,.25)}
  if(EA==='monkey'){const e=mk(S(.17,24,16),earOut,s*.53,.02,-.05,head);e.scale.set(1,1,.45);const i=mk(S(.115,20,14),pinkM,s*.55,.02,.0,head);i.scale.set(1,1,.3)}
  if(EA==='lamb'){const e=new THREE.Group();e.position.set(s*.5,-.02,.06);e.rotation.z=-s*1.05;head.add(e);mk(S(.12,20,14),earOut,s*.12,0,0,e).scale.set(1.7,.68,.5);const i=mk(S(.09,16,12),pinkM,s*.13,0,.04,e);i.scale.set(1.6,.55,.25)}
  if(EA==='rabbit'){const e=new THREE.Group();e.position.set(s*.17,.4,-.04);e.rotation.z=-s*.12;head.add(e);mk(S(.12,20,16),earOut,0,.3,0,e).scale.set(.78,2.5,.5);const i=mk(S(.085,16,12),pinkM,0,.3,.045,e);i.scale.set(.72,2.3,.25)}
  if(EA==='floppy'){const e=new THREE.Group();e.position.set(s*.44,.26,-.02);e.rotation.z=s*.2;head.add(e);mk(S(.15,20,16),earOut,0,-.19,0,e).scale.set(.78,1.75,.62)}
  if(EA==='pointy'){const e=new THREE.Group();e.position.set(s*.29,.4,-.04);e.rotation.z=-s*.34;head.add(e);const h=spec.earH||.3,hh=h+.2;mk(new THREE.ConeGeometry(.15*hh/h,hh,20),earOut,0,hh/2-.2,0,e).scale.set(1,1,.45);const i=mk(new THREE.ConeGeometry(.1,h*.75,16),pinkM,0,h/2-.06,.035,e);i.scale.set(1,1,.25);if(C.earTip){const t=mk(new THREE.ConeGeometry(.065,h*.36,16),STD(C.earTip),0,h-.08,.0,e);t.scale.set(1,1,.5)}}
  if(EA==='mouse'){const e=mk(S(.21,24,18),earOut,s*.4,.44,-.06,head);e.scale.set(1,1,.32);e.rotation.z=-s*.3;const i=mk(S(.16,20,14),pinkM,s*.405,.445,-.02,head);i.scale.set(1,1,.2);i.rotation.z=-s*.3}
  if(EA==='pig'){const e=new THREE.Group();e.position.set(s*.35,.42,-.02);e.rotation.set(1.3,0,-s*.8);head.add(e);mk(new THREE.ConeGeometry(.17,.42,18),earOut,0,.13,0,e).scale.set(1,1,.36);const i=mk(new THREE.ConeGeometry(.11,.28,14),pinkM,0,.13,.035,e);i.scale.set(1,1,.22)}
  if(EA==='deer'){const e=new THREE.Group();e.position.set(s*.46,.26,-.04);e.rotation.z=-s*(Math.PI/2-.5);head.add(e);mk(new THREE.ConeGeometry(.13,.42,18),earOut,0,.14,0,e).scale.set(1,1,.42);const i=mk(new THREE.ConeGeometry(.085,.28,14),pinkM,0,.15,.035,e);i.scale.set(1,1,.25)}
  if(spec.antlers){const am=STD(C.antler||'#f0d9a8',.7),g=new THREE.Group();g.position.set(s*.2,.4,-.04);g.rotation.z=-s*.32;head.add(g);const seg=(x0,y0,x1,y1,r)=>{const dx=x1-x0,dy=y1-y0,l=Math.hypot(dx,dy);const m=mk(new THREE.CylinderGeometry(r*.8,r,l,10),am,(x0+x1)/2,(y0+y1)/2,0,g);m.rotation.z=-Math.atan2(dx,dy);mk(S(r*.85,10,8),am,x1,y1,0,g)};
   seg(0,-.06,0,.26,.032);seg(0,.08,s*.12,.18,.024);seg(0,.17,-s*.08,.27,.022);seg(0,.22,s*.07,.33,.02)}
  if(spec.horns){const h=mk(new THREE.ConeGeometry(.072,.36,16),STD(C.horn||'#f0e3c6',.6),s*.22,.43,-.03,head);h.rotation.z=-s*.55}
  if(EA==='groundhog'){const ear=mk(S(.14),furM,s*.38,.33,-.06,head);ear.scale.set(1,1,.55);ear.rotation.z=-s*.4;const inn=mk(S(.085),pinkM,s*.385,.335,0,head);inn.scale.set(1,1,.32);inn.rotation.z=-s*.4}
  if(EA==='bear'){const ear=mk(S(.15),furM,s*.37,.37,-.06,head);ear.scale.set(1,1,.55);ear.rotation.z=-s*.35;const inn=mk(S(.095),pinkM,s*.375,.372,.0,head);inn.scale.set(1,1,.3);inn.rotation.z=-s*.35}
  if(EA==='tufts'){const tm=STD(C.tuft||C.fur);const a=mk(new THREE.ConeGeometry(.16,.42,18),tm,s*.4,.4,-.06,head);a.scale.set(1,1,.42);a.rotation.z=-s*1.05;const b=mk(new THREE.ConeGeometry(.1,.3,14),tm,s*.3,.46,-.03,head);b.scale.set(1,1,.42);b.rotation.z=-s*.62;const t=mk(S(.13,20,14),tm,s*.3,.34,-.06,head);t.scale.set(1.1,.7,.5)}
 }
 if(spec.mane){const mm=STD(C.mane||C.mark);for(let i=0;i<10;i++){const a=.62-i*.26,m=mk(S(.075,14,10),mm,0,.5*Math.cos(a)*.98+.02,.5*Math.sin(a)*.98,head);m.scale.set(.55,1.25,1.2);m.rotation.x=-a}for(const x of[-.05,.05]){const f=mk(S(.06,12,8),mm,x,.42,.27,head);f.scale.set(.7,1,1.2);f.rotation.set(.9,0,x*4)}}
 if(spec.tuft){const tm=STD(C.tuftHair||C.fur);const a=mk(new THREE.ConeGeometry(.06,.16,12),tm,0,.52,.02,head);a.rotation.set(-.2,0,.35);const b=mk(S(.05,12,8),tm,.04,.55,.0,head);b.scale.set(1,.7,1)}
 const woolM=STD(C.wool||C.fur,.95),woolM2=STD(C.wool2||C.wool||C.fur,.95);
 if(spec.wool){const N=150,ga=Math.PI*(3-Math.sqrt(5));for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=ga*i,x=Math.cos(a)*r,z=Math.sin(a)*r;
   if(y<-.25)continue;if(z>.35&&y<.52&&Math.abs(x)<.8)continue;if(z>.6&&y<.62)continue;const w=mk(S(.1+(i%3)*.012,12,9),i%2?woolM:woolM2,x*.5,y*.5,z*.5,skull);w.scale.set(1/skull.scale.x,1/skull.scale.y,1/skull.scale.z)}}
 if(spec.head&&spec.head.crest){for(const[x,z,r]of[[0,.28,.09],[-.08,.22,.07],[.08,.22,.07]]){const c=mk(S(r,16,12),furM,x,.47,z-.2,head);c.scale.set(1,.6,1.3)}}

 /* ---------- outfit pieces ---------- */
 const apronM=STD('#5a7a3a',.95),apronD=STD('#3f5730',.95);
 const skirtT=ctex(256,128);const skirt=mk(new THREE.CylinderGeometry(.36*(spec.body&&spec.body.girth||1),.4*(spec.body&&spec.body.girth||1),.25,40,1,true,-1.45,2.9),new THREE.MeshStandardMaterial({map:skirtT.t,roughness:.95,side:THREE.DoubleSide}),0,-.035,0,hips);
 const G=spec.body&&spec.body.girth||1;const bow=new THREE.Group();bow.position.set(0,.12,-.34*(spec.body&&spec.body.girth||1));hips.add(bow);for(const s of[-1,1]){const l=mk(S(.055,16,12),apronM,s*.065,0,-.01,bow);l.scale.set(1.4,.85,.5);const tl=mk(new THREE.BoxGeometry(.04,.16,.015),apronM,s*.035,-.09,-.01,bow);tl.rotation.z=s*.25}mk(S(.03,12,8),apronD,0,0,-.03,bow);
 const tag=new THREE.Group();chest.add(tag);{const tt=ctex(128,64,(g,w,h)=>{g.fillStyle='#d9b27a';g.fillRect(0,0,w,h);g.strokeStyle='#8a5a3b';g.lineWidth=6;g.strokeRect(3,3,w-6,h-6);g.fillStyle='#6b4226';g.font='700 30px Fredoka, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(spec.tag||spec.name,w/2,h/2+2)});
  const m=new THREE.Mesh(new THREE.BoxGeometry(.13,.065,.015),[STD('#c99a63'),STD('#c99a63'),STD('#c99a63'),STD('#c99a63'),new THREE.MeshStandardMaterial({map:tt.t,roughness:.8}),STD('#c99a63')]);m.position.set(.18,.02,.29);m.rotation.y=.5;m.rotation.x=-.2;m.castShadow=true;tag.add(m);tag.scale.set(G,1,G)}
 const towel=mk(new THREE.BoxGeometry(.11,.15,.02),STD('#e8d2a2'),.2*G,-.08,.37*G,hips);towel.rotation.set(-.1,.5,0);
 const pens=new THREE.Group();chest.add(pens);pens.scale.set(G,1,G);for(const[i,c]of[['#c0453a'],['#3a7be0'],['#4a3a2a']].entries()){mk(new THREE.CylinderGeometry(.009,.009,.09,6),STD(c[0]),.1+i*.022,-.1,.32,pens).rotation.x=-.25}
 // Gus extras
 const hood=new THREE.Group();chest.add(hood);{const h=mk(S(.2),sleeveM,0,.19,-.19,hood);h.scale.set(1.45,.7,.85);for(const s of[-1,1]){mk(new THREE.CylinderGeometry(.01,.01,.16,6),STD('#ffffff'),s*.06,.04,.3,hood);mk(S(.018,8,6),STD('#ffffff'),s*.06,-.04,.3,hood)}}
 const pocket=new THREE.Mesh(new THREE.PlaneGeometry(.3,.11),STD('#dfa923',.95));pocket.position.set(0,.13,.345);pocket.rotation.x=-.12;hips.add(pocket);
 const printT=ctex(128,128,(g)=>{g.fillStyle='#f4f8ff';g.beginPath();g.arc(64,64,58,0,7);g.fill();g.fillStyle='#3f8a52';for(const[y,w]of[[30,26],[52,36],[74,46]]){g.beginPath();g.moveTo(64,y-14);g.lineTo(64+w,y+18);g.lineTo(64-w,y+18);g.closePath();g.fill()}g.fillStyle='#8a5a3b';g.fillRect(58,92,12,18)}).t;
 const print=new THREE.Mesh(new THREE.CircleGeometry(.075,24),new THREE.MeshStandardMaterial({map:printT,transparent:true,roughness:.9}));print.position.set(0,.25,.352);print.rotation.x=-.18;hips.add(print);
 const specs=new THREE.Group();head.add(specs);{const fm=STD('#3a2a20',.4);for(const s of[-1,1]){const r=mk(new THREE.TorusGeometry(.095,.013,8,28),fm,s*.168,.04,.49,specs);r.rotation.y=s*.32;const gl=new THREE.Mesh(new THREE.CircleGeometry(.09,24),new THREE.MeshStandardMaterial({color:'#dff3ff',transparent:true,opacity:.22,roughness:.1}));gl.position.copy(r.position);gl.rotation.y=r.rotation.y;specs.add(gl);const A=new THREE.Vector3(s*.255,.05,.45),B=new THREE.Vector3(s*.47,.09,.1),d=B.clone().sub(A),m=mk(new THREE.BoxGeometry(.014,.014,d.length()),fm,0,0,0,specs);m.position.copy(A).add(B).multiplyScalar(.5);m.rotation.set(-Math.asin(d.y/d.length()),Math.atan2(d.x,d.z),0,'YXZ')}mk(new THREE.CylinderGeometry(.009,.009,.11,6),fm,0,.06,.52,specs).rotation.z=Math.PI/2}
 // tie knot (suits)
 const skirtFT=ctex(512,64);skirtFT.t.wrapS=THREE.RepeatWrapping;const skirtF=mk(new THREE.CylinderGeometry(.35*G,.45*G,.25,48,1,true),new THREE.MeshStandardMaterial({map:skirtFT.t,roughness:.95,side:THREE.DoubleSide}),0,-.05,0,hips);
 const knot=mk(S(.03,12,8),STD('#a8262a'),0,.13,.18,chest);knot.scale.set(1.1,.9,.6);

 /* ---------- outfit textures ---------- */
 function logo(g,x,y,r,kind,col){g.save();g.translate(x,y);g.strokeStyle=col;g.fillStyle=col;g.lineWidth=r*.12;g.lineCap='round';g.lineJoin='round';g.beginPath();g.arc(0,0,r,0,7);g.stroke();
  if(kind==='cup'){g.beginPath();g.moveTo(-r*.45,-r*.05);g.lineTo(r*.35,-r*.05);g.lineTo(r*.25,r*.45);g.lineTo(-r*.35,r*.45);g.closePath();g.fill();g.beginPath();g.arc(r*.42,r*.15,r*.16,-1.4,1.4);g.stroke();for(const dx of[-.2,.08]){g.beginPath();g.moveTo(r*dx,-r*.25);g.quadraticCurveTo(r*(dx+.12),-r*.42,r*dx,-r*.6);g.stroke()}g.fillRect(-r*.55,r*.5,r*1.05,r*.08)}
  if(kind==='leaf'){g.beginPath();g.moveTo(-r*.45,r*.45);g.quadraticCurveTo(-r*.5,-r*.4,r*.5,-r*.5);g.quadraticCurveTo(r*.45,r*.45,-r*.45,r*.45);g.fill();g.strokeStyle='rgba(0,0,0,.0)';g.save();g.strokeStyle=col==='#f3ead4'?'#5a7a3a':'#fff';g.globalCompositeOperation='destination-out';g.lineWidth=r*.08;g.beginPath();g.moveTo(-r*.4,r*.4);g.lineTo(r*.35,-r*.35);g.stroke();g.restore()}
  g.restore()}
 const twill=(g,W,H,a)=>{g.strokeStyle=`rgba(0,0,0,${a})`;g.lineWidth=1;for(let x=-H;x<W;x+=5){g.beginPath();g.moveTo(x,0);g.lineTo(x+H,H);g.stroke()}};
 function drawCloth(o){const g=cloth.g,W=512,H=256;g.clearRect(0,0,W,H);
  if(o.type==='fairisle'){cloth.t.repeat.set(1,1);cloth.t.offset.set(0,0);g.fillStyle=o.a;g.fillRect(0,0,W,H);g.fillStyle='rgba(0,0,0,.06)';for(let x=0;x<W;x+=6)g.fillRect(x,0,2,H);
   g.strokeStyle=o.b;g.lineWidth=5;g.lineJoin='round';for(const y of[44,108]){g.beginPath();for(let x=0;x<=W;x+=16)g.lineTo(x,y+((x/16)%2?-8:8));g.stroke()}
   for(let x=8;x<W;x+=32){g.fillStyle=o.c||o.b;g.beginPath();g.moveTo(x+8,62);g.lineTo(x+18,76);g.lineTo(x+8,90);g.lineTo(x-2,76);g.closePath();g.fill();g.fillStyle=o.b;g.beginPath();g.arc(x+24,76,3,0,7);g.fill()}
   g.fillStyle=o.b;for(let x=0;x<W;x+=12)g.fillRect(x,126,6,4);
   for(let y=H-22;y<H;y+=6){g.fillStyle=y%12?o.rib||o.a:'rgba(0,0,0,.15)';g.fillRect(0,y,W,4)}}
  else if(o.type==='knit'){cloth.t.repeat.set(1,1);cloth.t.offset.set(0,0);const T=256;for(const ox of[0,256]){g.save();g.translate(ox,0);
   g.fillStyle=o.a;g.fillRect(0,0,T,H);
   if(o.k==='argyle'){for(let i=0;i<8;i++)for(let r=0;r<3;r++){const x=i*32+(r%2?16:0),y=(r*48+8)*2;g.fillStyle=(i+r)%2?o.b:o.c;g.beginPath();g.moveTo(x,y-44);g.lineTo(x+16,y);g.lineTo(x,y+44);g.lineTo(x-16,y);g.closePath();g.fill()}
    g.strokeStyle='rgba(255,250,235,.55)';g.lineWidth=1.5;for(let x=-256;x<T+256;x+=32){g.beginPath();g.moveTo(x,0);g.lineTo(x+256,H);g.stroke();g.beginPath();g.moveTo(x+256,0);g.lineTo(x,H);g.stroke()}}
   if(o.k==='cable'){for(let x=8;x<T;x+=32){g.strokeStyle=o.b;g.lineWidth=5;for(let y=-16;y<H;y+=32){g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+12,y+8,x+12,y+24,x,y+32);g.stroke();g.beginPath();g.moveTo(x+12,y);g.bezierCurveTo(x,y+8,x,y+24,x+12,y+32);g.stroke()}g.fillStyle=o.b;g.globalAlpha=.5;g.fillRect(x+20,0,3,H);g.globalAlpha=1}}
   if(o.k==='plain'){g.fillStyle=o.b;g.globalAlpha=.25;for(let y=0;y<H;y+=12)g.fillRect(0,y,T,2);g.globalAlpha=1}
   for(let y=H-24;y<H;y+=8){g.fillStyle=y%16?o.b:o.a;g.fillRect(0,y,T,6)}g.restore()}}
  else{cloth.t.repeat.set(1,1);cloth.t.offset.set(.5,0);const cx=W/2;
   if(o.type==='suit'){g.fillStyle=o.a;g.fillRect(0,0,W,H);twill(g,W,H,.07);
    g.fillStyle=o.shirt||'#f4efe2';g.beginPath();g.moveTo(cx-46,0);g.lineTo(cx+46,0);g.lineTo(cx,150);g.closePath();g.fill();
    g.fillStyle=o.tie||'#a8262a';g.beginPath();g.moveTo(cx-9,6);g.lineTo(cx+9,6);g.lineTo(cx+13,112);g.lineTo(cx,128);g.lineTo(cx-13,112);g.closePath();g.fill();g.fillStyle='rgba(0,0,0,.18)';for(let y=20;y<120;y+=16){g.fillRect(cx-12,y,24,4)}
    g.strokeStyle=o.b||'rgba(0,0,0,.35)';g.lineWidth=8;for(const s of[-1,1]){g.beginPath();g.moveTo(cx+s*46,0);g.lineTo(cx,150);g.stroke();g.beginPath();g.moveTo(cx+s*30,58);g.lineTo(cx+s*58,46);g.stroke()}
    g.fillStyle='#e0b84a';for(const y of[170,212]){g.beginPath();g.arc(cx+4,y,8,0,7);g.fill()}
    g.fillStyle='rgba(0,0,0,.22)';g.fillRect(cx+52,78,44,6);g.fillStyle=o.pocket||'#fbf7ef';g.beginPath();g.moveTo(cx+58,78);g.lineTo(cx+66,62);g.lineTo(cx+76,78);g.closePath();g.fill();
    g.fillStyle='rgba(0,0,0,.25)';g.fillRect(cx-100,170,44,6);g.fillRect(cx+60,170,44,6);
    g.fillRect(0,150,3,H);g.fillRect(W-3,150,3,H);g.fillStyle='#e0b84a';for(const x of[10,W-10]){g.beginPath();g.arc(x,140,6,0,7);g.fill()}}
   if(o.type==='cardigan'){g.fillStyle=o.a;g.fillRect(0,0,W,H);
    for(let x=6;x<W;x+=28){g.strokeStyle=o.b;g.lineWidth=4;for(let y=-14;y<H;y+=28){g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+10,y+7,x+10,y+21,x,y+28);g.stroke();g.beginPath();g.moveTo(x+10,y);g.bezierCurveTo(x,y+7,x,y+21,x+10,y+28);g.stroke()}g.fillStyle='rgba(0,0,0,.08)';g.fillRect(x+16,0,3,H)}
    if(o.flower){for(let i=0;i<14;i++){const x=(i*73)%W,y=30+((i*53)%190);g.fillStyle=o.flower;for(let k=0;k<5;k++){const a=k/5*Math.PI*2;g.beginPath();g.arc(x+Math.cos(a)*6,y+Math.sin(a)*6,5,0,7);g.fill()}g.fillStyle='#f6e7b0';g.beginPath();g.arc(x,y,4,0,7);g.fill()}}
    g.fillStyle=o.shirt||'#f6efe0';g.beginPath();g.moveTo(cx-40,0);g.lineTo(cx+40,0);g.lineTo(cx,96);g.closePath();g.fill();
    g.fillStyle=o.b;g.fillRect(cx-9,90,18,H);for(const s of[-1,1]){g.save();g.strokeStyle=o.b;g.lineWidth=14;g.beginPath();g.moveTo(cx+s*44,0);g.lineTo(cx+s*2,98);g.stroke();g.restore()}
    for(const y of[112,148,184,220]){g.fillStyle='#7a4b2e';g.beginPath();g.arc(cx,y,7,0,7);g.fill();g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.arc(cx-2,y-2,2.5,0,7);g.fill()}
    for(let y=H-18;y<H;y+=6){g.fillStyle=y%12?o.b:o.a;g.fillRect(0,y,W,4)}}
   if(o.type==='jacket'){g.fillStyle=o.a;g.fillRect(0,0,W,H);twill(g,W,H,.1);
    g.fillStyle=o.shirt||'#f3ead8';g.beginPath();g.moveTo(cx-30,0);g.lineTo(cx+30,0);g.lineTo(cx,60);g.closePath();g.fill();
    g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=3;g.beginPath();g.moveTo(cx+3,58);g.lineTo(cx+3,H);g.stroke();
    g.strokeStyle=o.stitch||'#e0b06a';g.setLineDash([5,4]);g.lineWidth=2;g.beginPath();g.moveTo(cx-6,60);g.lineTo(cx-6,H);g.stroke();g.setLineDash([]);
    for(const y of[86,130,174,214]){g.fillStyle=o.button||'#e8dcc2';g.beginPath();g.arc(cx+12,y,6,0,7);g.fill()}
    for(const s of[-1,1]){const px=cx+s*64;g.fillStyle='rgba(0,0,0,.14)';g.fillRect(px-26,74,52,46);g.fillStyle=o.a;g.fillRect(px-28,66,56,18);g.strokeStyle=o.stitch||'#e0b06a';g.setLineDash([4,4]);g.lineWidth=2;g.strokeRect(px-24,78,48,38);g.setLineDash([]);g.fillStyle=o.button||'#e8dcc2';g.beginPath();g.arc(px,78,5,0,7);g.fill()}
    g.fillStyle='rgba(0,0,0,.18)';g.fillRect(0,H-22,W,4);g.fillRect(2,0,3,H)}
   if(o.type==='shirt'){g.fillStyle=o.a;g.fillRect(0,0,W,H);
    if(o.k==='plaid'){g.globalAlpha=.45;g.fillStyle=o.b;for(let x=0;x<W;x+=32)g.fillRect(x,0,12,H);for(let y=0;y<H;y+=32)g.fillRect(0,y,W,12);g.globalAlpha=.25;g.fillStyle='#fff';for(let x=20;x<W;x+=32)g.fillRect(x,0,2,H);for(let y=20;y<H;y+=32)g.fillRect(0,y,W,2);g.globalAlpha=1}
    if(o.k==='stripe'){g.fillStyle=o.b;for(let y=8;y<H;y+=26)g.fillRect(0,y,W,11)}
    if(!o.tee){g.fillStyle='rgba(0,0,0,.25)';g.fillRect(cx-1,40,3,H);for(const y of[70,118,166,214]){g.fillStyle=o.button||'#f3ead8';g.beginPath();g.arc(cx+9,y,6,0,7);g.fill()}
     g.fillStyle='rgba(0,0,0,.15)';g.fillRect(cx+40,62,46,4);g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=2;g.strokeRect(cx+40,62,46,44)}
    g.fillStyle='rgba(0,0,0,.18)';for(let y=H-14;y<H;y+=6)g.fillRect(0,y,W,2)}
   if(o.type==='apron'){g.fillStyle=o.shirt||'#f3e6cc';g.fillRect(0,0,W,H);g.fillStyle='rgba(0,0,0,.05)';for(let x=0;x<W;x+=6)g.fillRect(x,0,1,H);
    g.fillStyle=o.a;const bt=62;g.beginPath();g.moveTo(cx-66,H);g.lineTo(cx-66,bt+14);g.quadraticCurveTo(cx-66,bt,cx-52,bt);g.lineTo(cx+52,bt);g.quadraticCurveTo(cx+66,bt,cx+66,bt+14);g.lineTo(cx+66,H);g.fill();
    for(const s of[-1,1]){g.fillRect(cx+s*54-9,0,18,bt+4)}
    for(const off of[0,W])for(const s of[-1,1]){g.strokeStyle=o.a;g.lineWidth=18;g.beginPath();g.moveTo(off+s*52,0);g.lineTo(off-s*40,H*.75);g.stroke()}
    g.strokeStyle=o.b;g.setLineDash([6,5]);g.lineWidth=3;g.beginPath();g.moveTo(cx-58,H);g.lineTo(cx-58,bt+12);g.quadraticCurveTo(cx-58,bt+8,cx-48,bt+8);g.lineTo(cx+48,bt+8);g.quadraticCurveTo(cx+58,bt+8,cx+58,bt+12);g.lineTo(cx+58,H);g.stroke();g.setLineDash([]);
    g.fillStyle=o.b;g.fillRect(cx+6,170,48,50);g.strokeStyle='rgba(255,255,255,.35)';g.setLineDash([4,4]);g.lineWidth=2;g.strokeRect(cx+9,173,42,44);g.setLineDash([]);
    logo(g,cx-22,128,24,spec.logo||'cup',o.logoCol||'#f3ead4');
    g.fillStyle=o.b;g.fillRect(cx-66,H-10,132,10)}}
  cloth.t.needsUpdate=true;
  const sg=skirtT.g;sg.clearRect(0,0,256,128);if(o.type==='apron'){sg.fillStyle=o.a;sg.fillRect(0,0,256,128);sg.fillStyle='rgba(0,0,0,.06)';for(let x=0;x<256;x+=4)sg.fillRect(x,0,1,128);
   sg.fillStyle=o.b;sg.fillRect(0,0,256,12);for(const x of[58,150]){sg.fillStyle=o.b;sg.fillRect(x,24,48,52);sg.strokeStyle='rgba(255,255,255,.35)';sg.setLineDash([4,4]);sg.lineWidth=2;sg.strokeRect(x+3,27,42,46);sg.setLineDash([])}
   sg.strokeStyle=o.b;sg.setLineDash([6,5]);sg.lineWidth=3;sg.strokeRect(6,8,244,112);sg.setLineDash([]);skirtT.t.needsUpdate=true}}

 let outfit=0;
 /* wear any outfit object (store clothing); fur and markings come from the critter's own outfit */
 function setOutfitObj(o){outfit=-1;applyOutfit(o)}
 function setOutfit(i){outfit=i;applyOutfit(spec.outfits[i])}
 function applyOutfit(o){drawCloth(o);
  furM.color.set(o.fur||C.fur);tailM.color.set(C.tail&&!o.fur?C.tail:o.fur||C.tail||C.fur);if(spec.coat)paintCoat(o.fur,o.mark);woolM.color.set(o.wool||C.wool||C.fur);woolM2.color.set(o.wool2||o.wool||C.wool2||C.wool||C.fur);earOut.color.set(o.ear||C.ear||o.fur||C.fur);paintLegs(o.fur,o.mark);if(tail.userData.paint)tail.userData.paint(o.fur||C.tail||C.fur,o.mark||C.mark);
  if(muzM&&F.followFur)muzM.color.set(o.fur||F.color);skirtF.visible=!!o.skirt;if(o.skirt){const sg=skirtFT.g;sg.fillStyle=o.skirt;sg.fillRect(0,0,512,64);for(let x=0;x<512;x+=16){sg.fillStyle='rgba(0,0,0,.16)';sg.fillRect(x,0,4,64);sg.fillStyle='rgba(255,255,255,.08)';sg.fillRect(x+4,0,4,64)}sg.fillStyle='rgba(0,0,0,.2)';sg.fillRect(0,0,512,6);skirtFT.t.needsUpdate=true}
  const ap=o.type==='apron',su=o.type==='suit';
  sleeveM.color.set(su||['cardigan','jacket','fairisle','shirt'].includes(o.type)?o.sleeve||o.a:o.sleeve||o.shirt||'#f3e6cc');cuffM.color.set(o.cuff||(['cardigan','fairisle'].includes(o.type)?o.b:o.type==='jacket'||o.type==='shirt'?o.a:o.shirt)||'#f4efe2');collarM.color.set(o.collar||o.shirt||'#f4efe2');
  for(const a of arms){const u=a.userData,sh=o.len==='short'||ap;u.sl.scale.y=sh?.42:1;u.sl.position.y=sh?-.055:-.12;u.cuff.position.y=sh?-.11:-.25;u.cuff.visible=!sh||o.type==='knit'&&!sh;if(sh)u.cuff.visible=false;if(spec.arms==='paw'){u.fore.visible=sh||!!o.sleeveless;u.fore.scale.y=o.sleeveless?1.5:1;u.fore.position.y=o.sleeveless?-.15:-.18}u.sl.visible=!o.sleeveless;u.cap.material=o.sleeveless?furM:sleeveM;if(o.sleeveless)u.cuff.visible=false}
  collar.scale.set(1,1,o.turtle?2.6:1);collar.position.y=o.turtle?.18:.15;
  hood.visible=!!o.hood;pocket.visible=!!o.hood;pocket.material.color.set(o.collar||'#dfa923');print.visible=!!o.print;specs.visible=!!o.specs;
  skirt.visible=bow.visible=ap;apronM.color.set(o.a);apronD.color.set(o.b||o.a);tag.visible=ap&&spec.nameTag!==false;towel.visible=ap&&!!spec.towel;pens.visible=ap;
  knot.visible=su;knot.material.color.set(o.tie||'#a8262a');
  if(legT){legM.map=su||o.pants?null:legT.t;legM.needsUpdate=true}
  if(su||o.pants){legM.color.set(o.pants||o.a);bellyM.color.set(o.pants||o.a);for(const l of legs)if(l.userData.leg)l.userData.leg.scale.set(1.12,1,1.12)}else{legM.color.set(legT?'#ffffff':C.leg||o.fur||C.fur);bellyM.color.set(o.skirt||C.belly||o.fur||C.fur);for(const l of legs)if(l.userData.leg)l.userData.leg.scale.set(1,1,1)}}

 /* ---------- face painting ---------- */
 function drawEyes(type,brow,blink){const g=EYE.g;g.clearRect(0,0,EYE.W,EYE.H);g.lineCap='round';g.lineJoin='round';const ink=E.col,k=E.k||1;
  for(const s of[-1,1]){const[x,y]=ep(s*E.x,E.y);g.save();g.translate(x,y);g.scale(k,k);const t=blink?'shut':type;g.fillStyle=ink;g.strokeStyle=ink;
   if(t==='normal'||t==='worried'){g.beginPath();g.ellipse(0,0,E.rx,E.ry,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.ellipse(-E.rx*.27,-E.ry*.4,E.rx*.32,E.ry*.3,0,0,7);g.fill();g.beginPath();g.arc(E.rx*.32,E.ry*.4,E.rx*.15,0,7);g.fill()}
   if(t==='excited'||t==='surprised'){g.fillStyle='#fff';g.lineWidth=7;g.beginPath();g.ellipse(0,0,E.rx+2,E.ry,0,0,7);g.fill();g.stroke();g.fillStyle=ink;g.beginPath();g.ellipse(0,6,t==='surprised'?E.rx*.35:E.rx*.68,t==='surprised'?E.ry*.32:E.ry*.64,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(-8,-6,7,0,7);g.fill()}
   if(t==='side'){g.fillStyle='#fff';g.lineWidth=6;g.beginPath();g.ellipse(0,0,E.rx-2,E.ry-4,0,0,7);g.fill();g.stroke();g.fillStyle=ink;g.beginPath();g.ellipse(E.rx*.4,6,E.rx*.5,E.ry*.6,0,0,7);g.fill()}
   if(t==='happy'){g.lineWidth=13;g.beginPath();g.arc(0,14,E.rx*.9,Math.PI*1.1,Math.PI*1.9);g.stroke()}
   if(t==='laugh'){g.lineWidth=13;g.beginPath();g.moveTo(-24*s,-22);g.lineTo(20*s,0);g.lineTo(-24*s,22);g.stroke()}
   if(t==='sleepy'){g.lineWidth=13;g.beginPath();g.arc(0,-18,E.rx*.95,Math.PI*.2,Math.PI*.8);g.stroke()}
   if(t==='shut'){g.lineWidth=12;g.beginPath();g.moveTo(-E.rx*.82,6);g.quadraticCurveTo(0,20,E.rx*.82,6);g.stroke()}
   g.restore();
   if(brow){const[bx,by]=ep(s*(E.x+1),E.browY);g.save();g.translate(bx,by);g.strokeStyle=E.brow;g.lineWidth=9;g.beginPath();
    if(brow==='angry'){g.moveTo(-22*s,-10);g.lineTo(18*s,8)}if(brow==='worried'||brow==='sad'){g.moveTo(-22*s,8);g.lineTo(18*s,-10)}g.stroke();g.restore()}
   if(spec.face.paint)spec.face.paint(g,ep,s)}
  EYE.t.needsUpdate=true}
 function teeth(g,x,y,w,h){g.fillStyle='#fffdf6';g.strokeStyle='#2a1a12';g.lineWidth=3.5;for(const s of[-1,1]){g.beginPath();g.roundRect?g.roundRect(x+(s<0?-w:0),y,w,h,[0,0,5,5]):g.rect(x+(s<0?-w:0),y,w,h);g.fill();g.stroke()}}
 const JAW={closed:0,talkA:.32,talkB:.6,talkC:.42,smirk:.12,frown:-.04,open:.78,grin:.46};
 let jawT=0,jawZ=0;
 function drawMouth(type){
  if(jaw){jawT=JAW[type]||0;jawZ=type==='smirk'?.18:0;return}
  if(!MOUTH)return;const g=MOUTH.g;g.clearRect(0,0,256,160);g.lineCap='round';g.lineJoin='round';g.strokeStyle='#2a1a12';g.lineWidth=5;
  const[cx,cy]=mp(0,F.mouthY||100),buck=F.teeth==='buck';
  if(F.ink)g.strokeStyle=F.ink;
  if(F.nostrils){for(const s of[-1,1]){const[nx,ny]=mp(s*F.nostrils[0],F.nostrils[1]);g.fillStyle=F.nostrilCol||'#5a2a24';g.beginPath();g.ellipse(nx,ny,F.nostrils[2]||12,F.nostrils[3]||9,s*.3,0,7);g.fill()}}
  if(!buck&&F.philtrum!==false){g.beginPath();g.moveTo(cx,cy-30);g.lineTo(cx,cy-6);g.stroke()}
  if(type==='closed'||type==='smirk'){g.beginPath();if(type==='smirk'){g.moveTo(cx-30,cy-2);g.quadraticCurveTo(cx,cy+8,cx+32,cy-10)}else if(buck){g.moveTo(cx-34,cy-6);g.quadraticCurveTo(cx-16,cy+8,cx,cy-2);g.quadraticCurveTo(cx+16,cy+8,cx+34,cy-6)}else{g.moveTo(cx-34,cy-12);g.quadraticCurveTo(cx-17,cy+6,cx,cy-6);g.quadraticCurveTo(cx+17,cy+6,cx+34,cy-12)}g.stroke();if(buck)teeth(g,cx,cy+2,17,26)}
  if(type==='frown'){g.beginPath();g.moveTo(cx-28,cy+8);g.quadraticCurveTo(cx,cy-8,cx+28,cy+8);g.stroke();if(buck)teeth(g,cx,cy+2,15,20)}
  const open=(w,h,round,top)=>{g.fillStyle='#5a2418';g.beginPath();if(round){g.ellipse(cx,cy+h*.5,w,h,0,0,7)}else{g.moveTo(cx-w,cy-4);g.quadraticCurveTo(cx,cy-10,cx+w,cy-4);g.quadraticCurveTo(cx+w*.7,cy+h*1.5,cx,cy+h*1.6);g.quadraticCurveTo(cx-w*.7,cy+h*1.5,cx-w,cy-4)}g.fill();g.stroke();
   g.save();g.clip();g.fillStyle='#f08a8e';g.beginPath();g.ellipse(cx,cy+h*1.5,w*.6,h*.6,0,0,7);g.fill();if(top&&!buck){g.fillStyle='#fffdf6';g.fillRect(cx-w,cy-10,w*2,h*.45)}g.restore();if(top&&!buck){g.lineWidth=2.5;for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(cx+i*w*.33,cy-8);g.lineTo(cx+i*w*.33,cy-8+h*.45);g.stroke()}g.lineWidth=5}if(buck)teeth(g,cx,cy-4,16,22)};
  if(type==='talkA')open(22,12);if(type==='talkB')open(30,20);if(type==='talkC')open(36,14,false,1);if(type==='grin')open(40,18,false,1);if(type==='open')open(16,18,true);
  MOUTH.t.needsUpdate=true}

 /* ---------- props ---------- */
 const PR={};const wood=STD('#a0703f');
 PR.rod=new THREE.Group();{mk(new THREE.CylinderGeometry(.014,.02,1.5,8),wood,0,.75,0,PR.rod);mk(new THREE.CylinderGeometry(.03,.03,.16,8),STD('#4b2a1a'),0,.12,0,PR.rod);mk(S(.04),STD('#c0c0c0',.3),.045,.2,0,PR.rod)}
 arms[1].userData.hand.add(PR.rod);PR.rod.rotation.x=2.2;
 const bob=new THREE.Group();mk(S(.05),STD('#e5493d'),0,.02,0,bob);mk(S(.05),STD('#fff'),0,-.02,0,bob).scale.y=.6;root.add(bob);
 const lineG=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(),new THREE.Vector3()]),line=new THREE.Line(lineG,new THREE.LineBasicMaterial({color:0xffffff}));line.frustumCulled=false;root.add(line);
 PR.net=new THREE.Group();{mk(new THREE.CylinderGeometry(.015,.018,1.1,8),wood,0,.55,0,PR.net);mk(new THREE.TorusGeometry(.16,.012,8,24),STD('#d0d0d0',.4),0,1.2,0,PR.net);const bag=new THREE.Mesh(new THREE.ConeGeometry(.16,.3,16,1,true),new THREE.MeshStandardMaterial({color:'#ffffff',transparent:true,opacity:.55,side:THREE.DoubleSide}));bag.position.set(0,1.2,-.14);bag.rotation.x=-Math.PI/2;PR.net.add(bag)}
 arms[1].userData.hand.add(PR.net);PR.net.rotation.x=1.7;
 const flyT=ctex(64,64,(g)=>{g.fillStyle='#f2c040';for(const s of[-1,1]){g.beginPath();g.ellipse(32+s*14,24,13,15,s*.3,0,7);g.fill();g.beginPath();g.ellipse(32+s*11,46,9,10,-s*.3,0,7);g.fill()}g.fillStyle='#4a3424';g.fillRect(30,16,4,36);g.strokeStyle='#4a3424';g.lineWidth=4;for(const s of[-1,1])for(const y of[24,46]){g.beginPath();g.arc(32+s*14,y,4,0,7);g.stroke()}});
 PR.fly=new THREE.Sprite(new THREE.SpriteMaterial({map:flyT.t,transparent:true}));PR.fly.scale.set(.22,.22,1);root.add(PR.fly);
 const front=(o,x,y,z)=>{o.position.set(x,y,z);chest.add(o);return o};
 const cupM=STD('#fbf7ef',.5);
 const cup=(p,x,z,col)=>{const c=new THREE.Group();mk(new THREE.CylinderGeometry(.045,.035,.08,16),cupM,0,.04,0,c);if(col)mk(new THREE.CylinderGeometry(.043,.043,.01,16),STD(col),0,.08,0,c);c.position.set(x,0,z);p.add(c);return c};
 PR.tray=front(new THREE.Group(),.24,.02,.38);{mk(new THREE.CylinderGeometry(.2,.2,.02,28),STD('#8a5a3b',.6),0,0,0,PR.tray);cup(PR.tray,-.05,.02,'#6b3f26');cup(PR.tray,.08,-.04,'#b0703f');const sc=mk(new THREE.CylinderGeometry(.06,.06,.012,16),cupM,0,.016,.1,PR.tray)}
 PR.pot=front(new THREE.Group(),.18,-.03,.42);{mk(new THREE.CylinderGeometry(.07,.09,.16,18),STD('#d8d2c6',.35),0,0,0,PR.pot);mk(new THREE.CylinderGeometry(.03,.07,.05,18),STD('#d8d2c6',.35),0,.1,0,PR.pot);const sp=mk(new THREE.CylinderGeometry(.012,.02,.13,8),STD('#d8d2c6',.35),-.1,.05,0,PR.pot);sp.rotation.z=1.0;const h=mk(new THREE.TorusGeometry(.05,.012,8,16,Math.PI),STD('#3a2a20'),.09,.02,0,PR.pot);h.rotation.z=-Math.PI/2;
  const cp=cup(PR.pot,0,0);PR.potCup=cp;cp.position.set(-.26,-.12,.0)}
 PR.carrier=front(new THREE.Group(),0,-.1,.42);{mk(new THREE.BoxGeometry(.32,.05,.2),STD('#c89a62'),0,0,0,PR.carrier);mk(new THREE.BoxGeometry(.02,.1,.2),STD('#b98a52'),0,.05,0,PR.carrier);for(const[x,z]of[[-.09,-.05],[.09,-.05],[-.09,.05],[.09,.05]]){const c=cup(PR.carrier,x,z,'#6b3f26');c.position.y=.025;c.scale.set(.9,1.3,.9)}}
 PR.book=front(new THREE.Group(),0,.03,.4);{const b=new THREE.Group();b.rotation.x=-.75;PR.book.add(b);for(const s of[-1,1]){const cv=mk(new THREE.BoxGeometry(.17,.012,.22),STD('#5e8a3e'),s*.085,0,0,b);cv.rotation.z=-s*.12;const pg=mk(new THREE.BoxGeometry(.155,.016,.2),STD('#fbf7ef',.9),s*.08,.01,0,b);pg.rotation.z=-s*.12}}
 PR.crate=front(new THREE.Group(),0,-.12,.44);{const cw=STD('#c89a62');mk(new THREE.BoxGeometry(.38,.03,.26),cw,0,0,0,PR.crate);for(const s of[-1,1]){mk(new THREE.BoxGeometry(.38,.09,.02),cw,0,.05,s*.12,PR.crate);mk(new THREE.BoxGeometry(.02,.09,.26),cw,s*.18,.05,0,PR.crate)}for(let i=0;i<6;i++)mk(S(.05,14,10),STD(i%3?'#d8382f':'#e5493d',.6),-.11+(i%3)*.11,.09,i<3?-.05:.05,PR.crate)}
 PR.bag=front(new THREE.Group(),0,-.1,.42);{mk(new THREE.BoxGeometry(.26,.28,.16),STD('#d9b27a',.95),0,.04,0,PR.bag);const lf=mk(new THREE.ConeGeometry(.03,.22,6),STD('#6aa84f'),-.06,.24,0,PR.bag);lf.rotation.z=.3;mk(new THREE.CylinderGeometry(.03,.012,.2,8),STD('#f08a24'),.05,.2,.02,PR.bag).rotation.z=-.4;mk(S(.05,12,8),STD('#e5493d'),.0,.2,-.04,PR.bag);
  const lb=new THREE.Mesh(new THREE.PlaneGeometry(.1,.1),new THREE.MeshStandardMaterial({map:ctex(64,64,(g)=>logo(g,32,32,24,'leaf','#5a7a3a')).t,transparent:true}));lb.position.set(0,.04,.081);PR.bag.add(lb)}
 PR.mug=new THREE.Group();{mk(new THREE.CylinderGeometry(.055,.05,.11,16),STD('#e86a5a',.5),0,0,0,PR.mug);mk(new THREE.CylinderGeometry(.05,.05,.01,16),STD('#6b3f26'),0,.052,0,PR.mug);mk(new THREE.TorusGeometry(.03,.011,8,14),STD('#e86a5a',.5),.06,0,0,PR.mug)}
 arms[1].userData.hand.add(PR.mug);PR.mug.position.set(-.02,-.02,.06);PR.mug.rotation.x=Math.PI*.95;
 PR.basket=front(new THREE.Group(),0,-.12,.44);{mk(new THREE.CylinderGeometry(.18,.14,.13,20,1,true),new THREE.MeshStandardMaterial({color:'#b98a52',roughness:.9,side:THREE.DoubleSide}),0,.05,0,PR.basket);mk(new THREE.CylinderGeometry(.14,.14,.02,20),STD('#b98a52',.9),0,-.01,0,PR.basket);mk(new THREE.TorusGeometry(.18,.014,8,24),STD('#a0703f'),0,.115,0,PR.basket).rotation.x=Math.PI/2;mk(new THREE.TorusGeometry(.15,.013,8,20,Math.PI),STD('#a0703f'),0,.11,0,PR.basket);for(let i=0;i<6;i++){const a=i/6*Math.PI*2;mk(S(.05,12,8),STD(i%2?'#d8382f':'#e5493d',.6),Math.cos(a)*.08,.12,Math.sin(a)*.08,PR.basket)}mk(S(.05,12,8),STD('#e5493d',.6),0,.15,0,PR.basket)}
 PR.box=front(new THREE.Group(),0,-.08,.46);{mk(new THREE.BoxGeometry(.4,.28,.3),STD('#c99a5e',.9),0,0,0,PR.box);mk(new THREE.BoxGeometry(.405,.04,.06),STD('#e0c088',.9),0,.13,0,PR.box);mk(new THREE.BoxGeometry(.06,.285,.305),STD('#b88a50',.9),0,0,0,PR.box)}
 PR.acorn=front(new THREE.Group(),0,.33,.42);{const a=mk(S(.05,14,10),STD('#a86a32',.6),0,-.01,0,PR.acorn);a.scale.set(1,1.15,1);const c=mk(S(.054,14,10,0,Math.PI*2,0,Math.PI/2),STD('#6b4226',.9),0,.02,0,PR.acorn);mk(new THREE.CylinderGeometry(.008,.008,.04,6),STD('#4a2c18'),0,.07,0,PR.acorn)}
 PR.apple=new THREE.Group();{mk(S(.065,16,12),STD('#d8382f',.5),0,0,0,PR.apple);mk(new THREE.CylinderGeometry(.007,.007,.04,6),STD('#4a2c18'),0,.065,0,PR.apple);const lf=mk(S(.025,8,6),STD('#5aa04a'),.02,.07,0,PR.apple);lf.scale.set(1.4,.4,.8)}
 arms[1].userData.hand.add(PR.apple);PR.apple.position.set(0,-.05,.04);
 PR.can=new THREE.Group();{const cm=STD('#9fb7b0',.4);mk(new THREE.CylinderGeometry(.09,.1,.16,18),cm,0,0,0,PR.can);const sp=mk(new THREE.CylinderGeometry(.012,.022,.22,8),cm,0,.03,.14,PR.can);sp.rotation.x=1.05;mk(new THREE.CylinderGeometry(.03,.012,.03,10),cm,0,.09,.24,PR.can).rotation.x=1.05;const h=mk(new THREE.TorusGeometry(.07,.012,8,18,Math.PI),cm,0,.08,-.02,PR.can);h.rotation.y=Math.PI/2;
  PR.drops=[];for(let i=0;i<4;i++){const d=mk(S(.016,8,6),new THREE.MeshStandardMaterial({color:'#7cc8ef',roughness:.2}),0,.06,.27,PR.can);PR.drops.push(d)}}
 arms[1].userData.hand.add(PR.can);PR.can.position.set(0,-.08,.06);PR.can.rotation.x=Math.PI/2;
 /* held-up catch: built on demand by setFish({c,b,sh,s,st,m,wh}) — head up, side facing out */
 PR.fish=front(new THREE.Group(),.2,.26,.36);PR.fish.scale.setScalar(1.9);
 function setFish(o){const G=PR.fish,tk=G.userData.tok=(G.userData.tok||0)+1;while(G.children.length)G.remove(G.children[0]);if(!o)return;
  if(o.k&&window.FishKit){const m=window.FishKit.build(THREE,o.k);m.scale.setScalar(.95);m.position.set(0,-.08,.05);m.traverse(q=>{if(q.isMesh)q.castShadow=true});G.add(m);G.rotation.z=-.08;return}
  if(o.img){const k=o.s||1;new THREE.TextureLoader().load(o.img,t=>{if(G.userData.tok!==tk)return;const h=.66*k,w=h*t.image.width/t.image.height,m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:t,transparent:true,alphaTest:.35,side:THREE.DoubleSide,roughness:.85,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.35}));m.position.set(0,o.sh&&o.sh!=='fish'&&o.sh!=='puffer'?0:-.06*k,.12);G.add(m)});G.rotation.z=-.08;return}
  const met=o.m?new THREE.MeshStandardMaterial({color:o.c,roughness:.3,metalness:.25,emissive:o.c,emissiveIntensity:.12}):STD(o.c,.55),bel=STD(o.b||'#f4efe4',.6),wh=STD('#ffffff',.4),bk=STD('#1d1a1a',.3),sh=o.sh||'fish',k=o.s||1,g=new THREE.Group();g.scale.setScalar(k);G.add(g);
  const eye=(x,y,r=.028)=>{for(const z of[-1,1]){mk(S(r,12,10),wh,x,y,z*.055,g);mk(S(r*.55,10,8),bk,x+.004,y,z*(.055+r*.6),g)}};
  if(sh==='fish'){const b=mk(S(.1,20,16),met,0,0,0,g);b.scale.set(1.25,3,.65);const be=mk(S(.1,18,14),bel,.03,-.02,0,g);be.scale.set(1,2.6,.6);
   const tl=mk(new THREE.ConeGeometry(.13,.17,4),met,0,-.36,0,g);tl.scale.z=.25;const df=mk(new THREE.ConeGeometry(.06,.16,3),met,-.11,.02,0,g);df.rotation.z=Math.PI/2;df.scale.z=.3;
   for(const z of[-1,1]){const pf=mk(new THREE.ConeGeometry(.035,.09,3),met,.05,.08,z*.06,g);pf.rotation.z=-Math.PI/2.4;pf.scale.z=.3}
   if(o.st)for(const y of[.12,-.04,-.2]){const r=mk(new THREE.TorusGeometry(.1,.016,6,20),STD(o.st,.5),0,y,0,g);r.rotation.x=Math.PI/2;r.scale.set(1.2,.62,1)}
   if(o.sp)for(const z of[-1,1])for(const[x,y]of[[-.04,.08],[.03,-.06],[-.03,-.18],[.0,.0],[.04,.1]]){const d=mk(S(.022,10,8),STD(o.sp,.6),x,y,z*.062,g);d.scale.z=.3}
   if(o.wh)for(const z of[-1,1])for(const a of[.4,.75]){const w=mk(new THREE.CylinderGeometry(.006,.004,.18,5),bk,.12,.22,z*.04,g);w.rotation.z=-(1.1+a);w.rotation.x=z*.4}
   eye(.04,.2)}
  else if(sh==='puffer'){const b=mk(S(.15,20,16),met,0,0,0,g);const be=mk(S(.13,18,14),bel,.04,-.02,0,g);be.scale.set(1,1,.9);for(let i=0;i<14;i++){const a=i/14*Math.PI*2,sp=mk(new THREE.ConeGeometry(.014,.06,5),STD(o.b||'#e8d27a'),Math.cos(a)*.15,Math.sin(a)*.15,(i%2?.06:-.06),g);sp.rotation.z=a-Math.PI/2}
   const tl=mk(new THREE.ConeGeometry(.06,.09,4),met,0,-.19,0,g);tl.scale.z=.3;eye(.05,.06,.032)}
  else if(sh==='squid'){const b=mk(new THREE.ConeGeometry(.1,.34,16),met,0,.12,0,g);b.scale.z=.7;const fn=mk(new THREE.ConeGeometry(.12,.1,4),met,0,.26,0,g);fn.scale.z=.2;const hd=mk(S(.085,14,12),met,0,-.07,0,g);hd.scale.z=.75;
   for(let i=0;i<8;i++){const x=(i/7-.5)*.13,t=mk(new THREE.CylinderGeometry(.012,.006,.2+(i%3)*.04,6),met,x,-.21,(i%2?.02:-.02),g);t.rotation.z=x*1.5}eye(0,-.06,.026)}
  else if(sh==='octo'){const hd=mk(S(.13,18,14),met,0,.07,0,g);hd.scale.set(1,1.2,.9);for(let i=0;i<8;i++){const a=(i/7-.5)*2.2,t=mk(new THREE.TorusGeometry(.07,.018,6,12,Math.PI*1.1),met,Math.sin(a)*.12,-.12,Math.cos(a)*.03,g);t.rotation.z=a*.6-Math.PI/2;t.rotation.y=i%2?.4:-.4}eye(0,.04,.034)}
  else if(sh==='craw'){for(let i=0;i<5;i++){const sg=mk(S(.06-i*.005,12,10),met,0,.1-i*.075,0,g);sg.scale.set(1.15,.85,.7)}const tl=mk(new THREE.ConeGeometry(.08,.08,5),met,0,-.29,0,g);tl.rotation.z=Math.PI;tl.scale.z=.35;
   for(const s2 of[-1,1]){const ar=mk(new THREE.CylinderGeometry(.014,.014,.14,6),met,s2*.07,.2,0,g);ar.rotation.z=-s2*.5;const cl=mk(S(.045,12,10),met,s2*.11,.28,0,g);cl.scale.set(.8,1.4,.6)}
   for(const s2 of[-1,1])mk(new THREE.CylinderGeometry(.004,.004,.22,4),bk,s2*.03,.23,.03,g).rotation.z=-s2*.3;eye(.0,.15,.018)}
  else if(sh==='horse'){const hd=mk(S(.06,14,12),met,0,.24,0,g);hd.scale.z=.8;const sn=mk(new THREE.CylinderGeometry(.02,.026,.09,8),met,.07,.22,0,g);sn.rotation.z=Math.PI/2;
   const bd=mk(S(.08,16,12),met,-.01,.08,0,g);bd.scale.set(1,1.5,.75);const be=mk(S(.07,14,10),bel,.025,.07,0,g);be.scale.set(.8,1.35,.7);
   const tl=mk(new THREE.TorusGeometry(.06,.022,8,16,Math.PI*1.4),met,-.01,-.08,0,g);tl.rotation.z=Math.PI*.2;const cr=mk(new THREE.ConeGeometry(.025,.06,4),met,-.03,.31,0,g);eye(.02,.25,.022)}
  G.rotation.z=-.12}
 const ALLP=['rod','net','fly','tray','pot','carrier','book','crate','bag','mug','basket','box','acorn','apple','can','fish'];
 const POSEPROPS={nibbling:['acorn'],eating:['apple'],watering:['can'],drinking:['mug'],sitdrink:['mug'],basket:['basket'],box:['box'],fishing:['rod'],netting:['net'],bugcatch:['net','fly'],serving:['tray'],pouring:['pot'],carrydrinks:['carrier'],reading:['book'],stocking:['crate'],groceries:['bag'],showoff:['fish']};

 /* ---------- emotes ---------- */
 function emoteTex(kind){return ctex(128,128,(g)=>{g.lineCap='round';
  if(kind==='!'){g.fillStyle='#3a7be0';g.font='900 110px Fredoka, sans-serif';g.textAlign='center';g.fillText('!',64,108)}
  if(kind==='spark'){g.strokeStyle='#f2c040';g.lineWidth=12;for(const[a,b,c,d]of[[30,60,10,30],[64,44,64,10],[98,60,118,30]]){g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()}}
  if(kind==='dots'){g.fillStyle='#fff';g.strokeStyle='#a8b6c8';g.lineWidth=5;g.beginPath();g.ellipse(64,60,54,38,0,0,7);g.fill();g.stroke();g.fillStyle='#6b7a90';for(const x of[40,64,88]){g.beginPath();g.arc(x,60,7,0,7);g.fill()}}
  if(kind==='sweat'){g.fillStyle='#7cc8ef';g.beginPath();g.moveTo(64,14);g.quadraticCurveTo(100,70,64,104);g.quadraticCurveTo(28,70,64,14);g.fill()}
  if(kind==='anger'){g.strokeStyle='#e5493d';g.lineWidth=12;for(const[a,b]of[[34,34],[94,34],[34,94],[94,94]]){g.beginPath();g.arc(a,b,26,0,Math.PI/2);g.stroke()}}
  if(kind==='zzz'){g.fillStyle='#8fa4d8';g.font='800 46px Fredoka, sans-serif';g.fillText('z',20,110);g.fillText('z',58,74);g.fillText('Z',88,40)}}).t}
 const emote=new THREE.Sprite(new THREE.SpriteMaterial({transparent:true,depthTest:false}));emote.scale.set(.42,.42,1);emote.visible=false;emote.renderOrder=10;head.add(emote);
 const ETEX={};function setEmote(k){if(!k){emote.visible=false;return}ETEX[k]=ETEX[k]||emoteTex(k);emote.material.map=ETEX[k];emote.material.needsUpdate=true;emote.position.set(.55,.55,.1);emote.visible=true}

 /* ---------- state ---------- */
 const st={pose:'idle',expr:'neutral',mouth:null,talking:false,talkT:0,blinkT:2,blinking:0,poseT:0,lastF:-1,emotes:true};
 function setExpr(e){st.expr=e;const[eye,brow,m,emo]=EXPR[e];st.mouth=null;drawEyes(eye,brow,false);drawMouth(m);setEmote(st.emotes?emo:null)}
 function setMouth(m){st.mouth=m;st.talking=false;drawMouth(m)}
 function setPose(p){st.pose=p;st.poseT=0;setExpr(POSE_EXPR[p]||'neutral');const on=POSEPROPS[p]||[];for(const k of ALLP)PR[k].visible=on.includes(k);bob.visible=line.visible=p==='fishing'&&!opt.noLine}
 function talk(on){st.talking=on;st.talkT=0;if(!on)drawMouth(st.mouth||EXPR[st.expr][2])}
 const tip=new THREE.Vector3(),CASTD=1.15;
 /* bobber flight progress during a cast: -1 = not thrown yet, 0..1 = in the air, 1 = landed */
 function castU(){if(st.pose!=='fishing')return 1;const t=st.poseT;return t<.58?-1:Math.min(1,(t-.58)/.5)}
 function update(dt,T){st.poseT+=dt;const pose=st.pose,pt=st.poseT;
  let hy=.36,lean=0,lL=0,lR=0,aLx=0,aRx=0,aLz=-.32,aRz=.32,hx=0,hz=0,jump=0;
  const br=Math.sin(T*2.2)*.012;
  if(pose==='idle'){hz=Math.sin(T*.9)*.05;aLz=-.32-Math.sin(T*2.2)*.03;aRz=-aLz}
  if(pose==='walk'||pose==='run'){const f=pose==='run'?13:7.5,amp=pose==='run'?.9:.55,w=Math.sin(T*f);lL=w*amp;lR=-w*amp;aLx=-w*amp*.9;aRx=w*amp*.9;jump=Math.abs(Math.sin(T*f))*(pose==='run'?.07:.035);lean=pose==='run'?.22:.05;if(pose==='run'){aLz=-.5;aRz=.5}}
  if(pose==='wave'){aRz=2.55+Math.sin(T*9)*.32;aRx=-.2;hz=-.12;hx=.05}
  if(pose==='showoff'){const b=Math.sin(T*3);aRx=-2.5+b*.06;aRz=.38;aLx=-1.35+b*.05;aLz=-.12;hx=-.06;hz=-.06+b*.03;jump=Math.max(0,1-st.poseT*4)*.12;PR.fish.position.y=.26+b*.012}
  if(pose==='cheer'){const j=Math.abs(Math.sin(T*5.5));jump=j*.16;aLz=-2.7+j*.2;aRz=2.7-j*.2;hx=-.15;lL=-j*.3;lR=-j*.3}
  if(pose==='sit'){hy=.13;lL=-1.45;lR=-1.45;aLx=-.5;aRx=-.5;aLz=-.15;aRz=.15;hz=Math.sin(T*.8)*.06}
  if(pose==='pickup'){hy=.25;lean=.45;lL=-.75;lR=-.75;aLx=-1.1;aRx=-1.1;aLz=-.12;aRz=.12;hx=.25}
  if(pose==='shake'){const w=Math.sin(T*28);aLx=-1.35+w*.25;aRx=-1.35-w*.25;aLz=-.3;aRz=.3;hx=.08+w*.04;hz=w*.05}
  if(pose==='pull'){aLx=-1.45;aLz=-.25;hx=-.05}
  if(pose==='siteat'||pose==='sitdrink'){hy=.13;lL=-1.45;lR=-1.45;aLx=-.55;aLz=-.15;hz=0;if(pose==='siteat'){const b=Math.max(0,Math.sin(T*2.4));aRx=-1.25-b*.6;aRz=-.05;hx=.1-b*.1}else{const sip=Math.max(0,Math.sin(T*1.3));aRx=-1.75-sip*.35;aRz=-.15;hx=-.08-sip*.12}}
  if(pose==='fishing'){aRx=-1.15;aRz=.05;aLx=-1.0;aLz=-.25;hx=.12;lean=-.03;
   /* cast: wind up behind the head (0-.5s), whip forward (.5-.66s), settle (.66-1.15s) */
   if(pt<CASTD){const sm=u=>u*u*(3-2*u);
    if(pt<.5){const u=sm(pt/.5);aRx=-1.15-u*1.95;aRz=.05+u*.1;lean=-.03-u*.13;hx=.12-u*.3;hz=u*.05;aLx=-1.0+u*.4}
    else if(pt<.66){const u=(pt-.5)/.16,e=1-(1-u)*(1-u);aRx=-3.1+e*2.45;aRz=.15-e*.1;lean=-.16+e*.3;hx=-.18+e*.4;aLx=-.6-e*.5}
    else{const u=sm((pt-.66)/(CASTD-.66));aRx=-.65-u*.5;lean=.14-u*.17;hx=.22-u*.1;aLx=-1.1+u*.1}}}
  if(pose==='netting'){const c=(pt%2.4)/2.4,sw=c<.35?c/.35:c<.55?1-(c-.35)/.2*1.7:-.7+(c-.55)/.45*.7;aRx=-2.6+sw*2.0;aRz=.15;aLz=-.4;hx=.1-sw*.15}
  if(pose==='bugcatch'){const j=Math.abs(Math.sin(T*4));aRz=2.75;aRx=-.15;aLz=-.6-j*.3;hx=-.15;jump=j*.05;hz=-.08}
  if(pose==='react'){const c=Math.min(1,pt/.35);jump=Math.sin(Math.min(Math.PI,pt*7))*.18*(pt<.45?1:0);aLz=-.32-c*.5;aRz=.32+c*.5;aLx=aRx=-.3*c;hx=-.18*c;if(pt>2.5)st.poseT=0}
  if(pose==='serving'){aRx=-1.45;aRz=.55;aLz=-.25;hx=-.05;hz=-.06}
  if(pose==='pouring'){aRx=-1.2;aRz=.3;aLx=-1.1;aLz=-.35;hx=.15;PR.pot.rotation.z=.25+Math.max(0,Math.sin(T*1.6))*.45}
  if(pose==='carrydrinks'||pose==='stocking'||pose==='groceries'){aRx=aLx=-1.0;aRz=.12;aLz=-.12;hx=pose==='stocking'?.12:-.02;lean=pose==='stocking'?.06:0}
  if(pose==='drinking'){const sip=Math.max(0,Math.sin(T*1.3));aRx=-1.75-sip*.35;aRz=-.15;aLz=-.3;hx=-.08-sip*.12;hz=-.04}
  if(pose==='basket'||pose==='box'){aRx=aLx=-1.0;aRz=.14;aLz=-.14;hx=pose==='box'?.06:-.04}
  if(pose==='clapping'){const c=.5+.5*Math.sin(T*11);aRx=aLx=-1.25;aRz=-.2-c*.32;aLz=.2+c*.32;hx=-.1;jump=Math.abs(Math.sin(T*5.5))*.03}
  if(pose==='nibbling'){const n=Math.sin(T*14)*.02;aRx=aLx=-1.95;aRz=-.38;aLz=.38;hx=.08;PR.acorn.position.y=.31+n}
  if(pose==='eating'){const b=Math.max(0,Math.sin(T*1.4));aRx=-1.8-b*.3;aRz=-.15;aLz=-.3;hx=.02-b*.08}
  if(pose==='watering'){aRx=-.95;aRz=.12;aLz=-.3;hx=.18;PR.can.rotation.z=0;for(let i=0;i<PR.drops.length;i++){const f=(T*1.6+i/PR.drops.length)%1;PR.drops[i].position.set(0,.09-f*.05,.27+f*.12);PR.drops[i].position.y=.06-f*.02;PR.drops[i].position.z=.27+f*.06;PR.drops[i].scale.setScalar(1-f*.4)}}
  if(pose==='reading'){aRx=aLx=-1.25;aRz=.1;aLz=-.1;hx=.22;hz=Math.sin(T*.6)*.04}
  const casting=pose==='fishing'&&pt<CASTD,k=casting?1:Math.min(1,dt*10),snap=casting||['react','cheer','walk','run','bugcatch'].includes(pose);
  hips.position.y=L(hips.position.y,hy+jump+br,snap?1:k);hips.rotation.x=L(hips.rotation.x,lean,k);
  const k2=casting?1:Math.min(1,k*1.4);legs[0].rotation.x=L(legs[0].rotation.x,lL,k2);legs[1].rotation.x=L(legs[1].rotation.x,lR,k2);
  arms[0].rotation.x=L(arms[0].rotation.x,aLx,k2);arms[1].rotation.x=L(arms[1].rotation.x,aRx,k2);
  arms[0].rotation.z=L(arms[0].rotation.z,aLz,k2);arms[1].rotation.z=L(arms[1].rotation.z,aRz,k2);
  head.rotation.x=L(head.rotation.x,hx,k);head.rotation.z=L(head.rotation.z,hz,k);
  tail.rotation.y=spec.tail==='wag'?Math.sin(T*9)*.4:Math.sin(T*3)*(spec.tail==='groundhog'?.25:spec.tail==='fluffy'||spec.tail==='stripe'?.2:.12);
  if(spec.arms==='flipper'||spec.arms==='wing'){for(const a of arms){const f=a.userData.fore;f.rotation.x=pose==='walk'||pose==='run'?0:Math.sin(T*2.2)*.04}}
  if(pose==='fishing'){const cu=castU();bob.visible=line.visible=!opt.noLine&&cu>=0;bob.position.set(.1,.03+Math.sin(T*3)*.015,1.05);if(cu>=0&&cu<1){root.updateMatrixWorld();tip.set(0,1.5,0);PR.rod.localToWorld(tip);root.worldToLocal(tip);bob.position.lerp(tip,1-cu);bob.position.y+=Math.sin(cu*Math.PI)*.5}root.updateMatrixWorld();tip.set(0,1.5,0);PR.rod.localToWorld(tip);root.worldToLocal(tip);const pa=lineG.attributes.position;pa.setXYZ(0,tip.x,tip.y,tip.z);pa.setXYZ(1,bob.position.x,bob.position.y+.04,bob.position.z);pa.needsUpdate=true}
  if(pose==='bugcatch'){PR.fly.position.set(.42+Math.sin(T*3)*.08,1.95+Math.sin(T*5)*.06,.15);PR.fly.scale.set(.22*(.6+.4*Math.abs(Math.sin(T*14))),.22,1)}
  if(jaw){jaw.rotation.x=L(jaw.rotation.x,jawT,Math.min(1,dt*22));jaw.rotation.z=L(jaw.rotation.z,jawZ,Math.min(1,dt*12))}
  const[eye,brow]=EXPR[st.expr];
  if(['normal','excited','worried','side','surprised'].includes(eye)){st.blinkT-=dt;if(st.blinkT<=0&&!st.blinking){st.blinking=.13;drawEyes(eye,brow,true)}if(st.blinking){st.blinking-=dt;if(st.blinking<=0){st.blinking=0;st.blinkT=2+Math.random()*3;drawEyes(eye,brow,false)}}}
  if(st.talking){st.talkT+=dt;const seq=['talkA','talkB','closed','talkC','talkA','closed'],fr=Math.floor(st.talkT/.11);if(fr!==st.lastF){st.lastF=fr;drawMouth(seq[fr%seq.length])}}}
 if(spec.scale)root.scale.setScalar(spec.scale);
 setOutfit(0);setPose('idle');
 return{root,hips,head,arms,legs,chest,spec,props:PR,update,castU,setExpr,setMouth,setPose,setOutfit,setOutfitObj,setFish,talk,setEmote,state:st,
  get outfit(){return outfit},EXPR,EXPRN,MOUTHS,POSES:BASE_POSES.concat((spec.poses||[]).map(k=>[k,EXTRA_POSES[k]])).concat([['react','React']])}}
window.CritterKit={create,EXPR,EXPRN,MOUTHS,POSE_EXPR};
})();
