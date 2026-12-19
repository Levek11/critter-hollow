/* Critter Hollow fish kit — every catchable fish as a little 3D model in the game's own style.
   Built head-up, side facing the camera (+Z), back (dorsal) to +X, belly to -X — the way a critter holds up a catch.
   Usage: const g = FishKit.build(THREE, 'trout'); g is about LOOK[k].size world units long (tail included). */
(function(){
const LOOK={
 minnow:{size:.55,R:.17,top:'#6b7a4a',bel:'#eef0e2',fin:'#d9dcc2',pat:[['stripe','#b9b26a',.05]]},
 perch:{size:.8,R:.23,top:'#6e7330',bel:'#ecdca0',fin:'#f09a3a',dor:'spiky',pat:[['scales','#4f5420',.18],['bars','#4c5220',6]]},
 dace:{size:.8,R:.19,top:'#5f80a8',bel:'#eef1f4',fin:'#e6c66a',pat:[['scales','#3e5a80',.12]]},
 crawfish:{size:.72,special:'craw',top:'#d8452a'},
 trout:{size:1,R:.2,top:'#8c9848',bel:'#f2ede0',fin:'#e88a6a',tailc:'#9c9a52',dfin:'#a8a058',pat:[['stripe','#ef8fb2',.1],['spots','#3a3424',90,.012]]},
 catfish:{size:1.1,R:.2,pk:.72,bl:.42,top:'#6e5c48',bel:'#bcab92',fin:'#8a7058',tail:'trunc',barbels:4,pat:[['spots','#4a3c2e',70,.014]]},
 sweetfish:{size:.85,R:.18,top:'#7f8f5c',bel:'#eef0e0',fin:'#ecd24a',pat:[['yspot','#f3d23a']]},
 goldfish:{size:.75,R:.3,L:.8,pk:.55,bl:.55,top:'#f2852a',bel:'#fbe2c8',fin:'#f4a050',tail:'fan',dor:'tall',finA:.88,pat:[['blotch','#fbf3ea',3,.12]]},
 koi:{size:1.1,R:.23,top:'#f4f4f6',bel:'#ffffff',fin:'#eef0f6',tail:'round',finA:.85,barbels:2,pat:[['blotch','#5a6ab0',4,.11],['scales','#c8ccd8',.15]]},
 kingsalmon:{size:1.25,R:.21,top:'#5a7092',mid:'#e9d6e0',bel:'#f3eff3',fin:'#6c7c8c',tail:'trunc',pat:[['spots','#2f3a4a',60,.013,.62]]},
 goldtrout:{size:1,R:.21,top:'#e6a92a',bel:'#f7dc78',fin:'#f0a030',pat:[['stripe','#f0875e',.07],['spots','#5a3e1e',80,.011]]},
 arowana:{size:1.3,R:.2,L:1.1,pk:.55,top:'#d2d9de',bel:'#eef1f3',fin:'#e6eaee',tail:'round',dor:'long',barbels:2,pat:[['scales','#9aa6b0',.3]]},
 bluegill:{size:.8,R:.31,pk:.55,top:'#4c6a72',mid:'#a9b84e',bel:'#efc24c',fin:'#7a9a80',dor:'spiky',tail:'trunc',pat:[['bars','#3a5866',6],['earspot','#16202c']]},
 carp:{size:1.1,R:.27,top:'#9c8040',bel:'#e8d496',fin:'#7a6a48',dor:'long2',barbels:2,pat:[['scales','#6f5a2a',.34]]},
 popeye:{size:.75,R:.3,L:.8,pk:.55,bl:.55,top:'#f2852a',bel:'#fbe2c8',fin:'#f6b070',tail:'fan',dor:'tall',finA:.88,popeye:1,pat:[['blotch','#fbf3ea',3,.12]]},
 anchovy:{size:.6,R:.14,top:'#4a68a8',bel:'#e6edf6',fin:'#c8ccd8',pat:[['stripe','#b4c2de',.04]]},
 mackerel:{size:.85,R:.18,top:'#3f7480',bel:'#eef0ec',fin:'#d6c862',pat:[['wavy','#244c56']]},
 bass:{size:1.1,R:.23,top:'#77746c',bel:'#e6e0d2',fin:'#9a948a',tailc:'#5e5a56',dor:'spiky',pat:[['scales','#55534c',.2]]},
 squid:{size:.85,special:'squid',top:'#efe2e6',spot:'#c89aa6'},
 puffer:{size:.8,R:.44,L:.82,pk:.5,bl:.45,ped:.12,fl:.85,mouthLow:.12,backK:1,bellyK:1,top:'#b48c42',bel:'#f3ead2',fin:'#f2c23a',tail:'round',dor:'nub',spikes:1,pat:[['spots','#76582a',26,.03,.55]]},
 octopus:{size:.7,special:'octo',top:'#e2603a'},
 clownfish:{size:.65,R:.28,pk:.55,bl:.5,top:'#f2861c',bel:'#f6942c',fin:'#f2861c',tipC:'#1d1a1a',mouthLow:.15,tail:'round',dor:'clown',pat:[['bands','#ffffff','#1d1a1a',[.8,.5,.17]]]},
 seahorse:{size:.9,special:'horse',top:'#f2a822'},
 snapper:{size:1.1,R:.27,top:'#e65a44',bel:'#f9d4c6',fin:'#f27a5e',dor:'spiky',pat:[['scales','#c2402e',.24]]},
 coelacanth:{size:1.3,R:.25,top:'#3c4c78',bel:'#56669a',fin:'#5c6e9c',tail:'lobed',lobes:1,pat:[['spots','#c6d0e2',40,.026,.3]]}
};
function rng(seed){let s=seed>>>0||1;return()=>(s=(s*1664525+1013904223)>>>0)/4294967296}
function hash(k){let h=7;for(const c of k)h=h*31+c.charCodeAt(0)>>>0;return h}
function mix(a,b,t){const A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16),f=(s)=>Math.round(((A>>s)&255)*(1-t)+((B>>s)&255)*t);return`rgb(${f(16)},${f(8)},${f(0)})`}
const sm=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};

function build(THREE,k){const D=Object.assign({L:1,R:.2,ped:.2,pk:.62,bl:.6,fl:.48,tail:'fork',T:.3,dor:'smooth',finA:1},LOOK[k]||LOOK.bass);
 const G=new THREE.Group(),body=new THREE.Group();G.add(body);body.scale.setScalar(.5*D.size);
 const STD=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.62,metalness:0},o||{}));
 const mk=(geo,mat,x=0,y=0,z=0,p=body)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);p.add(m);return m};
 const tube=(pts,r,mat,p=body,tr)=>{const c=new THREE.CatmullRomCurve3(pts.map(q=>new THREE.Vector3(...q)));return mk(new THREE.TubeGeometry(c,24,r,8,false),mat,0,0,0,p)};
 const eye=(x,y,z,r,p=body,big)=>{const e=new THREE.Group();e.position.set(x,y,z);p.add(e);
  mk(new THREE.SphereGeometry(r,20,16),STD('#ffffff',{roughness:.3}),0,0,0,e).scale.z=big?1:.55;
  mk(new THREE.SphereGeometry(r*.6,16,12),STD('#16120f',{roughness:.25}),r*.06,0,r*(big?.55:.3),e).scale.z=.6;
  mk(new THREE.SphereGeometry(r*.2,10,8),STD('#ffffff',{roughness:.2,emissive:'#ffffff',emissiveIntensity:.4}),-r*.12,r*.2,r*(big?.82:.5),e);return e};
 const R=D.R,L=D.L,rnd=rng(hash(k));
 if(D.special)return special(THREE,D,k,G,body,{STD,mk,tube,eye,rnd});
 // ---------- body: a lathe, tail (t=0) to head (t=1) ----------
 const shf=t=>-R*(D.mouthLow!=null?D.mouthLow:.3)*sm(.7,1,t)+R*.05*sm(.3,0,t),pk=Math.log(.5)/Math.log(D.pk),rad=t=>t>=1?0:R*Math.max(Math.pow(Math.sin(Math.PI*Math.pow(t,pk)),D.bl),D.ped*Math.sqrt(1-t)),yAt=t=>-L/2+t*L;
 const N=30,pts=[];for(let i=0;i<=N;i++){const t=i/N;pts.push(new THREE.Vector2(Math.max(.0005,rad(t)),yAt(t)))}
 // ---------- painted skin ----------
 const W=512,H=512,cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');
 for(let x=0;x<W;x++){const u=(x+.5)/W,d=Math.cos(2*Math.PI*(u-.75));let c;
  if(D.mid){c=d>.1?mix(D.mid,D.top,sm(.1,.6,d)):mix(D.bel,D.mid,sm(-.6,.1,d))}else c=mix(D.bel,D.top,sm(-.4,.5,d));g.fillStyle=c;g.fillRect(x,0,1,H)}
 const P=(u,t)=>[u*W,(1-t)*H],both=(f)=>{f(u=>u);f(u=>((1.5-u)%1+1)%1)};
 const dot=(u,t,ru,rt,c,a=0)=>{both(M=>{const[x,y]=P(M(u),t);g.fillStyle=c;g.beginPath();g.ellipse(x,y,ru*W,rt*H,a,0,7);g.fill()})};
 for(const p of D.pat||[]){const ty=p[0];
  if(ty==='stripe'){const w=p[2];g.fillStyle=p[1];for(const uc of[.5,0,1]){g.beginPath();g.ellipse(uc*W,(1-.5)*H,w*W,.36*H,0,0,7);g.fill()}}
  if(ty==='spots'){const n=p[2],r=p[3],lo=p[4]!=null?p[4]:.48;for(let i=0;i<n;i++){const u=lo+rnd()*(1-lo)+(rnd()<.5?0:0),t=.08+rnd()*.78;const uu=u>1?u-1:u;dot(Math.min(uu,.999),t,r*(.7+rnd()*.6),r*(.7+rnd()*.6)*.9,p[1])}}
  if(ty==='bars'){const n=p[2];g.fillStyle=p[1];g.globalAlpha=.85;for(let i=0;i<n;i++){const t=.18+i*(.6/(n-1));g.beginPath();g.ellipse(.75*W,(1-t)*H,.2*W,.032*H,0,0,7);g.fill()}g.globalAlpha=1}
  if(ty==='blotch'){const n=p[2],r=p[3];for(let i=0;i<n;i++){const u=.5+rnd()*.32,t=.2+rnd()*.6;dot(u,t,r*(.8+rnd()*.6),r*(.7+rnd()*.7),p[1],rnd()*3)}}
  if(ty==='scales'){g.strokeStyle=p[1];g.globalAlpha=p[2];g.lineWidth=2;const s=26;for(let y=60;y<H-30;y+=s*.55)for(let x=((y/(s*.55))%2)*s/2;x<W;x+=s){g.beginPath();g.arc(x,y,s/2,.15*Math.PI,.85*Math.PI);g.stroke()}g.globalAlpha=1}
  if(ty==='wavy'){g.strokeStyle=p[1];g.lineWidth=3;for(const side of[0,1])for(let i=0;i<12;i++){const t=.15+i*.055;g.beginPath();for(let j=0;j<=10;j++){let u=.6+j*.015;if(side)u=1.5-u;const[x,y]=P(u%1,t+Math.sin(j*1.3+i)*.012);j?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}}
  if(ty==='yspot'){dot(.6,.66,.05,.03,p[1]);dot(.62,.6,.04,.025,p[1])}
  if(ty==='earspot'){dot(.6,.75,.045,.03,p[1])}
  if(ty==='bands'){for(const t of p[3]){const y=(1-t)*H;g.fillStyle=p[2];g.fillRect(0,y-.065*H,W,.13*H);g.fillStyle=p[1];g.fillRect(0,y-.045*H,W,.09*H)}}}
 // gill line + mouth
 g.strokeStyle='rgba(40,30,20,.22)';g.lineWidth=3;both(M=>{g.beginPath();for(let j=0;j<=12;j++){const u=.28+j*.04,[x,y]=P(M(u),.75-Math.sin(j/12*Math.PI)*.035);j?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()});
 
 const tex=new THREE.CanvasTexture(cv);tex.anisotropy=4;
 const lathe=new THREE.LatheGeometry(pts,44,-Math.PI);{const pa=lathe.attributes.position;for(let i=0;i<pa.count;i++){let x=pa.getX(i);const t=(pa.getY(i)+L/2)/L;x*=x>0?(D.backK||1.12):(D.bellyK||.84);x+=shf(t);pa.setX(i,x)}lathe.computeVertexNormals()}const bm=mk(lathe,STD('#ffffff',{map:tex,roughness:.5}));bm.scale.z=D.fl;
 // ---------- fins (flat, in the fish's own plane, facing the camera) ----------
 const finM=c=>STD(c,{side:THREE.DoubleSide,roughness:.6,transparent:D.finA<1,opacity:D.finA});
 const edgeM=null;
 const shapeMesh=(ptsXY,c,z=0,shape,fF)=>{const s=shape||new THREE.Shape();if(!shape)ptsXY.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));const m=mk(new THREE.ShapeGeometry(s,16),finM(c),0,0,z);if(fF){const pos=m.geometry.attributes.position,col=[],A=new THREE.Color(c),B=new THREE.Color(D.tipC||'#fffaf0');for(let i=0;i<pos.count;i++){const f=Math.min(1,Math.max(0,fF(pos.getX(i),pos.getY(i))));const c2=A.clone().lerp(B,D.tipC?(f>.72?1:0):f*f*.55);col.push(c2.r,c2.g,c2.b)}m.geometry.setAttribute('color',new THREE.Float32BufferAttribute(col,3));m.material.vertexColors=true;m.material.color.set('#ffffff')}
  if(edgeM){const e=mk(new THREE.ShapeGeometry(s),edgeM,0,0,z-.004);const cx=ptsXY.reduce((a,p)=>a+p[0],0)/ptsXY.length,cy=ptsXY.reduce((a,p)=>a+p[1],0)/ptsXY.length;e.scale.set(1.1,1.1,1);e.position.x=cx*-.1;e.position.y=cy*-.1}return m};
 const side=(t0,t1,h,sgn,kind,c)=>{h*=1.6;const K=sgn>0?(D.backK||1.12):(D.bellyK||.84),n=24,a=[];for(let i=0;i<=n;i++){const t=t0+(t1-t0)*i/n;a.push([sgn*rad(t)*K*.86+shf(t),yAt(t)])}
  const o=[];for(let i=n;i>=0;i--){const f=i/n,t=t0+(t1-t0)*f;let hh;
   if(kind==='spiky')hh=h*(.35+.65*Math.sin(Math.PI*Math.min(1,f*1.2)))*(i%4===0?1:.72);
   else if(kind==='long'||kind==='long2')hh=h*(.4+.6*Math.pow(1-f,.5))*Math.sin(Math.PI*Math.min(1,f*1.05+.05));
   else if(kind==='tall')hh=h*Math.sin(Math.PI*f)*(1.2-f*.4);
   else hh=h*Math.pow(Math.sin(Math.PI*f),.8);
   o.push([sgn*(rad(t)*K*.86+hh)+shf(t),yAt(t)+(kind==='spiky'?0:-hh*.35*f)])}
  return shapeMesh(a.concat(o),c||D.fin,0,null,(x,y)=>{const t=(y+L/2)/L;return(Math.abs(x-shf(t))-rad(Math.min(.999,Math.max(0,t)))*K*.86)/h})};
 const dfin=D.dfin||D.fin;
 if(D.dor==='spiky'){side(.38,.72,R*.95,1,'spiky',dfin);side(.2,.38,R*.6,1,'smooth',dfin)}
 else if(D.dor==='long')side(.1,.32,R*.85,1,'long',dfin);
 else if(D.dor==='long2')side(.3,.68,R*.75,1,'long2',dfin);
 else if(D.dor==='tall')side(.45,.7,R*.6,1,'tall',dfin);
 else if(D.dor==='clown'){side(.5,.75,R*.55,1,'smooth');side(.24,.5,R*.7,1,'smooth')}
 else if(D.dor==='nub')side(.18,.3,R*.4,1,'smooth');
 else side(.4,.62,R*.8,1,'smooth',dfin);
 // belly fins: anal + pelvic
 if(D.dor==='long')side(.1,.3,R*.85,-1,'long');else side(.18,.32,R*.55,-1,'smooth');
 if(!D.spikes)side(.5,.58,R*.55,-1,'smooth');
 // pectoral fins lying on each side
 for(const z of[1,-1]){const s=new THREE.Shape(),pl=R*(D.dor==='tall'?1.35:1.15);s.moveTo(0,0);s.quadraticCurveTo(-pl*.55,-pl*.2,-pl*.5,-pl*.95);s.quadraticCurveTo(-pl*.1,-pl*.7,pl*.12,-pl*.1);s.lineTo(0,0);
  const t=.7,m=mk(new THREE.ShapeGeometry(s),finM(D.fin),-R*.18+shf(t),yAt(t),z*rad(t)*D.fl*.97);m.scale.z=z;if(edgeM){const e=mk(new THREE.ShapeGeometry(s),edgeM,-R*.12,yAt(t)+.006,z*(rad(t)*D.fl*.97-.003));e.scale.set(1.12,1.12,z)}}
 // tail
 const T=D.T*(D.tail==='fan'?1.7:1)*(D.spikes?.55:1),tw=Math.min(R,.24)*(D.tail==='fan'?1.6:1.05),y0=yAt(0)+.04,tc=D.tailc||D.fin,tp=[];
 if(D.tail==='fork'){tp.push([-R*.2,y0],[-tw,y0-T],[-tw*.55,y0-T*.92],[0,y0-T*.55],[tw*.55,y0-T*.92],[tw,y0-T],[R*.2,y0])}
 else if(D.tail==='trunc'){tp.push([-R*.2,y0],[-tw*.9,y0-T*.9],[-tw*.3,y0-T*.82],[tw*.3,y0-T*.82],[tw*.9,y0-T*.9],[R*.2,y0])}
 else if(D.tail==='round'){tp.push([-R*.2,y0]);for(let i=0;i<=12;i++){const a=Math.PI*(1+i/12);tp.push([Math.cos(a)*tw*.85,y0-T*.4+Math.sin(a)*T*.6])}tp.push([R*.2,y0])}
 else if(D.tail==='fan'){const sh=new THREE.Shape();sh.moveTo(-R*.15,y0);sh.bezierCurveTo(-tw*.9,y0-T*.15,-tw*1.15,y0-T*.75,-tw*.75,y0-T);sh.quadraticCurveTo(-tw*.45,y0-T*.82,-tw*.3,y0-T*.95);sh.quadraticCurveTo(-tw*.1,y0-T*.7,0,y0-T*.5);sh.quadraticCurveTo(tw*.1,y0-T*.7,tw*.3,y0-T*.95);sh.quadraticCurveTo(tw*.45,y0-T*.82,tw*.75,y0-T);sh.bezierCurveTo(tw*1.15,y0-T*.75,tw*.9,y0-T*.15,R*.15,y0);const fm=shapeMesh(null,tc,0,sh);const pos=fm.geometry.attributes.position,col=[];const A=new THREE.Color(tc),B=new THREE.Color('#fff6ee');for(let i=0;i<pos.count;i++){const f=Math.min(1,Math.max(0,(y0-pos.getY(i))/T));const c2=A.clone().lerp(B,f*f*.8);col.push(c2.r,c2.g,c2.b)}fm.geometry.setAttribute('color',new THREE.Float32BufferAttribute(col,3));fm.material.vertexColors=true;fm.material.color.set('#ffffff')}
 else if(D.tail==='lobed'){tp.push([-R*.2,y0],[-tw*.9,y0-T*.75],[-tw*.25,y0-T*.6],[-R*.12,y0-T*1.05],[R*.12,y0-T*1.05],[tw*.25,y0-T*.6],[tw*.9,y0-T*.75],[R*.2,y0])}
 if(tp.length)shapeMesh(tp,tc,0,null,(x,y)=>(y0-y)/T).renderOrder=1;
 // lobe fins (coelacanth)
 if(D.lobes)for(const[t,sg]of[[.62,-1],[.3,-1],[.28,1]]){const lb=mk(new THREE.SphereGeometry(R*.22,14,10),STD(D.top),sg*rad(t)*.95,yAt(t)-.03,0);lb.scale.set(1.3,.6,.5);lb.rotation.z=sg*.6}
 // eyes
 const et=.85,er=R*(D.popeye?.42:.24)*Math.min(1.3,.2/R*1.15+.15);
 for(const z of[1,-1]){const e=eye(R*.12+shf(et),yAt(et),z*rad(et)*D.fl*(D.popeye?1.25:.9),D.popeye?R*.38:Math.max(.06,R*.32),body,!!D.popeye);if(z<0)e.rotation.y=Math.PI}
 // whiskers
 if(D.barbels){const bm2=STD('#4a3e34',{roughness:.6});const n=D.barbels;for(let i=0;i<n;i++){const s=i%2?1:-1,long=i<2,yb=yAt(.95);tube([[-R*.1+shf(.95),yb,s*.03],[-R*.45+shf(.95),yb+(long?.05:-.02),s*.12],[-R*(long?.95:.6),yb-(long?.12:.08),s*.2]],.009,bm2)}}
 // puffer spikes
 if(D.spikes){const sp=STD('#efe6cc');for(let i=0;i<30;i++){const t=.15+rnd()*.7,a=(rnd()*2)*Math.PI,r=rad(t),c=mk(new THREE.ConeGeometry(.016,.06,6),sp,Math.cos(a)*r*.98+shf(t),yAt(t),Math.sin(a)*r*D.fl*.98);c.lookAt(c.position.x*3,c.position.y,c.position.z*3);c.rotateX(Math.PI/2)}
  const mo=mk(new THREE.TorusGeometry(.04,.018,8,16),STD('#d8a050'),shf(.97),yAt(.97),0);mo.rotation.x=Math.PI/2}
 G.userData.len=(L+T)*.5*D.size;return G}

function special(THREE,D,k,G,body,H){const{STD,mk,tube,eye,rnd}=H,c=D.top;
 if(D.special==='octo'){const m=STD(c,{roughness:.55}),light=STD('#f6b49a');
  const hd=mk(new THREE.SphereGeometry(.36,28,22),m,0,.32,0);hd.scale.set(1,1.15,.95);
  for(let i=0;i<8;i++){const a=(i/7-.5)*2.6,dir=Math.sin(a),pts=[];const zz=(i%2?.12:-.05);for(let j=0;j<=14;j++){const f=j/14,curl=f>.55?(f-.55)/.45:0,x=dir*(.12+f*.55)+Math.sign(dir||1)*Math.sin(curl*4)*.08*curl,y=.05-f*.45+(curl*curl)*.22;pts.push([x,y,zz+Math.cos(curl*4)*.05*curl])}
   const cu=new THREE.CatmullRomCurve3(pts.map(q=>new THREE.Vector3(...q)));const tg=new THREE.TubeGeometry(cu,40,.06,10,false);const pa=tg.attributes.position,v=new THREE.Vector3();
   // taper the arm
   for(let q=0;q<pa.count;q++){const ring=Math.floor(q/11),f=ring/40,p=cu.getPointAt(Math.min(1,f));v.fromBufferAttribute(pa,q).sub(p).multiplyScalar(1-f*.75).add(p);pa.setXYZ(q,v.x,v.y,v.z)}tg.computeVertexNormals();mk(tg,m);
   for(let j=2;j<9;j++){const p=cu.getPointAt(j/10);mk(new THREE.SphereGeometry(.024*(1-j/12),8,6),light,p.x,p.y-.02,p.z+.05)}}
  for(const x of[-.13,.13])eye(x,.3,.3,.1,body,true);
  const mo=mk(new THREE.CylinderGeometry(.045,.05,.08,14),STD('#c84a2c'),0,.13,.33);mo.rotation.x=Math.PI/2;mk(new THREE.CircleGeometry(.03,12),STD('#5a1a10'),0,.13,.372);
  for(const x of[-.22,.22])mk(new THREE.SphereGeometry(.05,10,8),STD('#f39a8a'),x,.2,.3).scale.z=.3}
 else if(D.special==='squid'){const m=STD(c,{roughness:.5}),sp=STD(D.spot);
  const pts=[];for(let i=0;i<=20;i++){const t=i/20;pts.push(new THREE.Vector2(.17*Math.pow(Math.sin(Math.PI*(.5+t*.5)),.6)+.03*(1-t),.05+t*.6))}pts.push(new THREE.Vector2(0,.66));
  mk(new THREE.LatheGeometry(pts,28),m).scale.z=.8;
  for(const s of[-1,1]){const sh=new THREE.Shape();sh.moveTo(0,.42);sh.lineTo(s*.26,.66);sh.lineTo(0,.74);sh.lineTo(0,.42);mk(new THREE.ShapeGeometry(sh),STD(c,{side:THREE.DoubleSide}))}
  for(let i=0;i<28;i++){const a=(rnd()-.5)*2.2,y=.12+rnd()*.5,r=.17*Math.pow(Math.sin(Math.PI*(.5+(y-.05)/.6*.5)),.6)+.02;mk(new THREE.SphereGeometry(.014+rnd()*.012,8,6),sp,Math.sin(a)*r,y,Math.cos(a)*r*.8).scale.z=.4}
  const hd=mk(new THREE.SphereGeometry(.13,20,16),m,0,-.02,0);hd.scale.set(1,.9,.85);
  for(const z of[1,-1]){const e=eye(.0,-.0,z*.1,.055,body,true);if(z<0)e.rotation.y=Math.PI}
  for(let i=0;i<10;i++){const x=(i/9-.5)*.26,long=i===2||i===7,len=long?.62:.42,sw=(i%3-1)*.06;const pts2=[];for(let j=0;j<=6;j++){const f=j/6;pts2.push([x*(1+f*.9)+Math.sin(f*3+i)*sw,-.1-f*len,(i%2?.03:-.03)+Math.sin(f*4+i)*.03])}tube(pts2,long?.016:.022,m)}}
 else if(D.special==='horse'){const m=STD(c,{roughness:.5}),bl=STD('#f8cf68'),cr=STD('#e8841e');
  const path=[[0,.46],[.05,.36],[.02,.26],[-.06,.14],[-.08,.0],[-.04,-.13],[.03,-.24],[.05,-.34],[.0,-.42],[-.07,-.4],[-.08,-.33],[-.03,-.31]];
  const cu=new THREE.CatmullRomCurve3(path.map(([x,y])=>new THREE.Vector3(x,y,0)));const rA=f=>f<.1?.085:f<.45?.085+.03*Math.sin((f-.1)/.35*Math.PI):Math.max(.018,.11*(1-(f-.45)/.55)*.9);
  for(let i=0;i<=60;i++){const f=i/60,p=cu.getPointAt(f),r=rA(f);mk(new THREE.SphereGeometry(r,16,12),i%6<1&&f>.15&&f<.6?bl:m,p.x,p.y,0).scale.z=.85}
  const sn=mk(new THREE.CylinderGeometry(.03,.04,.17,12),m,-.12,.44,0);sn.rotation.z=Math.PI/2.3;mk(new THREE.SphereGeometry(.034,10,8),m,-.2,.415,0);
  for(let i=0;i<14;i++){const f=.02+i*.04,p=cu.getPointAt(f),t=cu.getTangentAt(f),nx=t.y,ny=-t.x;const cn=mk(new THREE.ConeGeometry(.024,.07,6),cr,p.x+nx*rA(f)*.9,p.y+ny*rA(f)*.9,0);cn.rotation.z=Math.atan2(ny,nx)-Math.PI/2}
  const df=new THREE.Shape();df.moveTo(0,0);df.quadraticCurveTo(.12,.03,.1,-.12);df.lineTo(0,-.1);mk(new THREE.ShapeGeometry(df),STD('#fbe0a0',{side:THREE.DoubleSide,transparent:true,opacity:.9}),.09,.05,0);
  for(const z of[1,-1]){const e=eye(-.01,.47,z*.07,.035,body,true);if(z<0)e.rotation.y=Math.PI}}
 else if(D.special==='craw'){const m=STD(c,{roughness:.5}),dk=STD('#a8301c');
  const cp=mk(new THREE.SphereGeometry(.14,22,16),m,0,.18,0);cp.scale.set(.85,1.25,.7);
  for(let i=0;i<5;i++){const s=mk(new THREE.SphereGeometry(.11-i*.012,18,12),m,0,-.02-i*.075,0);s.scale.set(1.05,.62,.62)}
  for(const[x,r]of[[0,0],[-.07,.4],[.07,-.4]]){const f=mk(new THREE.SphereGeometry(.06,12,10),m,x,-.4,0);f.scale.set(.8,1.4,.3);f.rotation.z=r}
  for(const s of[-1,1]){tube([[s*.05,.36,.02],[s*.12,.48,.03]],.012,m);const e=eye(s*.12,.49,.04,.03,body,true);
   tube([[s*.03,.38,.04],[s*.22,.58,.03],[s*.34,.66,-.02],[s*.42,.6,-.04]],.007,dk);
   tube([[s*.1,.22,0],[s*.24,.26,.02],[s*.3,.38,.04]],.028,m);
   const cl=new THREE.Group();cl.position.set(s*.32,.44,.04);cl.rotation.z=-s*.35;body.add(cl);const a=mk(new THREE.SphereGeometry(.075,16,12),m,0,0,0,cl);a.scale.set(.8,1.3,.6);
   const j1=mk(new THREE.SphereGeometry(.05,14,10),m,-s*.03,.12,0,cl);j1.scale.set(.6,1.5,.55);j1.rotation.z=s*.35;const j2=mk(new THREE.SphereGeometry(.045,14,10),m,s*.04,.11,0,cl);j2.scale.set(.55,1.4,.5);j2.rotation.z=-s*.35;
   for(let i=0;i<3;i++){const y=.14-i*.06;tube([[s*.08,y,0],[s*.2,y-.02,.02],[s*.26,y-.12,0]],.011,m)}}}
 G.userData.len=D.size*.5;return G}

window.FishKit={build,LOOK};
})();
