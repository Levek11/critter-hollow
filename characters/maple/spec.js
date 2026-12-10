window.CHARACTER={id:'maple',name:'Maple',title:'Maple the fox',subtitle:'Neighbor · Critter Hollow',pronoun:'her',line:"Darling, your house needs more lamps. Trust me.",
 colors:{fur:'#e0742e',leg:'#5a3424',foot:'#4a2a1c',paw:'#4a2a1c',earTip:'#5a3424',tailTip:'#fbf3e6',dark:'#2a1a12',pink:'#f2a5a8'},
 head:{scale:[1.1,.94,.97]},ears:'pointy',earH:.34,tail:'fluffy',arms:'paw',feet:'paw',
 eyes:{x:20,y:84,rx:28,ry:42,brow:'#7a3a1a',browY:67},
 face:{type:'muzzle',color:'#f8ead2',r:.2,y:-.13,z:.38,scale:[1.05,.72,1.5],nose:.065,noseY:-.1,noseZ:.68,teeth:'plain',mouthY:96,
  mask(g,map,M){const C='#f8ead2';const el=(p,t,rp,rt)=>{const[x,y]=map(p,t);g.fillStyle=C;g.beginPath();g.ellipse(x,y,rp*M.sx,rt*M.sy,0,0,7);g.fill()};el(0,112,40,26);
   for(const s of[-1,1]){g.fillStyle=C;g.beginPath();const a=map(s*18,94),b=map(s*62,104),c=map(s*50,114),d=map(s*68,120),e=map(s*30,130);g.moveTo(...a);g.lineTo(...b);g.lineTo(...c);g.lineTo(...d);g.lineTo(...e);g.closePath();g.fill()}}},
 poses:['fishing','netting','bugcatch'],
 outfits:[
 {n:'Moss jacket',type:'jacket',a:'#5b6e3a',shirt:'#f1e1b8',pants:'#5a3424'},
 {n:'Red fox, denim jacket',type:'jacket',a:'#466796',shirt:'#f1e1b8',fur:'#d4542e',pants:'#5a3424'},
 {n:'Snow fox, lilac jacket',type:'jacket',a:'#a58bc4',shirt:'#f6efe0',fur:'#f3ece2',pants:'#5a3424'},
 {n:'Golden fox, oat jacket',type:'jacket',a:'#efe3c8',shirt:'#f6efe0',button:'#8a5a3b',stitch:'#b08a5a',fur:'#e9b84a',pants:'#5a3424'},
 {n:'Silver fox, navy jacket',type:'jacket',a:'#2f4a6e',shirt:'#f1e1b8',fur:'#8d8c8a',pants:'#3a3433'},
 {n:'Brown fox, tan jacket',type:'jacket',a:'#c4a77a',shirt:'#f6efe0',fur:'#8a5a3a',pants:'#4a2a1c'},
 {n:'Lilac fox, plum jacket',type:'jacket',a:'#6b5a7a',shirt:'#f1e1b8',fur:'#c9b4dc',pants:'#4a3a56'}]};
