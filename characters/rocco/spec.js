window.CHARACTER={id:'rocco',name:'Rocco',title:'Rocco the raccoon',subtitle:'Bank teller · Critter Hollow',pronoun:'him',line:"Every bell counts, friend. Shall I tuck some away for you?",
 colors:{fur:'#8f8079',mark:'#4a3a32',tail:'#8f8079',ear:'#6e5f58',leg:'#3e302a',foot:'#3e302a',paw:'#3e302a',dark:'#1e1614',pink:'#f2a5a8'},
 head:{scale:[1.14,.95,.98]},ears:'bear',tail:'stripe',arms:'paw',feet:'paw',
 eyes:{x:24,y:88,rx:25,ry:33,brow:'#2e2420',browY:66},
 face:{type:'muzzle',color:'#f4ead8',r:.2,y:-.15,z:.38,scale:[1.08,.72,1.25],nose:.075,noseY:-.09,noseZ:.64,teeth:'plain',mouthY:100,
  mask(g,map,M){const el=(p,t,rp,rt,c,rot=0)=>{const[x,y]=map(p,t);g.fillStyle=c;g.beginPath();g.ellipse(x,y,rp*M.sx,rt*M.sy,rot,0,7);g.fill()};
   for(const s of[-1,1])el(s*30,60,30,8,'#f4ead8',s*.25);            // cream brow band above the mask
   for(const s of[-1,1])el(s*28,88,30,21,'#4a3a32',s*.15);            // dark mask around each eye
   el(0,94,12,9,'#4a3a32');                                           // mask bridge over the nose
   for(const s of[-1,1])el(s*24,88,13,17,'#fbf6ee');                  // eye whites
   el(0,124,46,28,'#f4ead8')}},                                         // cream muzzle
 poses:[],
 outfits:[
 {n:'Bank green vest',type:'suit',a:'#2f4f38',tie:'#24402d',shirt:'#f6f1e6',sleeve:'#f6f1e6',cuff:'#f6f1e6',pocket:'#d9a441',pants:'#3e2c24'},
 {n:'Navy vest',type:'suit',a:'#2c3a5c',tie:'#1f2a44',shirt:'#f6f1e6',sleeve:'#f6f1e6',cuff:'#f6f1e6',pocket:'#d9a441',pants:'#3e2c24'},
 {n:'Maroon vest',type:'suit',a:'#6a2a2a',tie:'#4a1e1e',shirt:'#f6f1e6',sleeve:'#f6f1e6',cuff:'#f6f1e6',pocket:'#d9a441',pants:'#3e2c24'},
 {n:'Tan vest',type:'suit',a:'#c8b48c',tie:'#8a6a44',shirt:'#f6f1e6',sleeve:'#f6f1e6',cuff:'#f6f1e6',pocket:'#d9a441',pants:'#3e2c24'},
 {n:'Gray vest',type:'suit',a:'#5f6a70',tie:'#3a4246',shirt:'#f6f1e6',sleeve:'#f6f1e6',cuff:'#f6f1e6',pocket:'#d9a441',pants:'#3e2c24'}]};
