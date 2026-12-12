window.CHARACTER={id:'penny',name:'Penny',title:'Penny the raccoon',subtitle:'Banker · Critter Hollow',pronoun:'her',line:"Every bell counts, dear. Shall I tuck some away for you?",
 colors:{fur:'#8f8c94',leg:'#4a464d',foot:'#3a363d',paw:'#3a363d',earTip:'#3a363d',tailTip:'#3a363d',dark:'#1e1a1e',pink:'#f2a5a8'},
 head:{scale:[1.12,.94,.98]},ears:'pointy',earH:.26,tail:'fluffy',arms:'paw',feet:'paw',
 eyes:{x:21,y:84,rx:27,ry:40,brow:'#2e2a2e',browY:66},
 face:{type:'muzzle',color:'#f3efe8',r:.2,y:-.14,z:.38,scale:[1.1,.74,1.3],nose:.07,noseY:-.09,noseZ:.64,teeth:'plain',mouthY:98,
  mask(g,map,M){const el=(p,t,rp,rt,c)=>{const[x,y]=map(p,t);g.fillStyle=c;g.beginPath();g.ellipse(x,y,rp*M.sx,rt*M.sy,0,0,7);g.fill()};
   el(0,60,16,22,'#f3efe8');for(const s of[-1,1]){el(s*40,62,22,10,'#f3efe8');el(s*24,86,36,27,'#3a363d')}el(0,112,42,26,'#f3efe8')}},
 poses:[],
 outfits:[
 {n:'Bank green suit',type:'suit',a:'#2f5a45',tie:'#d9a441',shirt:'#f4efe2'},
 {n:'Charcoal suit',type:'suit',a:'#3a3a40',tie:'#2f5a45',shirt:'#f4efe2'}]};
