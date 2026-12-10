window.CHARACTER={id:'coco',name:'Coco',title:'Coco the monkey',subtitle:'Neighbor · Critter Hollow',pronoun:'him',line:"Ooh! Have you seen the big tree by the river? Best climbing in town!",
 colors:{fur:'#8a4f2c',paw:'#f3dcb0',foot:'#f3dcb0',dark:'#2a1a12',pink:'#f2a5a8',tuftHair:'#8a4f2c'},
 head:{scale:[1.05,.96,.97]},ears:'monkey',tuft:true,tail:'curl',arms:'paw',feet:'paw',
 eyes:{x:17,y:84,rx:28,ry:41,brow:'#6b3a22',browY:67},
 face:{type:'muzzle',color:'#f3dcb0',r:.2,y:-.16,z:.35,scale:[1.4,.8,.75],nostrils:[7,82,5,4],nostrilCol:'#6b3f26',philtrum:false,teeth:'plain',mouthY:102,
  mask(g,map,M){const el=(p,t,rp,rt,c)=>{const[x,y]=map(p,t);g.fillStyle=c;g.beginPath();g.ellipse(x,y,rp*M.sx,rt*M.sy,0,0,7);g.fill()};
   el(-17,84,20,22,'#f3dcb0');el(17,84,20,22,'#f3dcb0');el(0,106,32,24,'#f3dcb0');for(const s of[-1,1])el(s*31,100,7,4.5,'rgba(240,150,140,.75)')}},
 poses:['reading','drinking','box'],
 outfits:[
 {n:'Rust fair-isle sweater',type:'fairisle',a:'#a8432f',b:'#f1dcb4',c:'#d98c5a',rib:'#8a3424',pants:'#5d6338'},
 {n:'Blue fair-isle sweater',type:'fairisle',a:'#4f78a8',b:'#f1dcb4',c:'#9cc0e0',rib:'#3d6090',pants:'#5d6338'},
 {n:'Green fair-isle sweater',type:'fairisle',a:'#4f7f4a',b:'#f1dcb4',c:'#8fb879',rib:'#3d6638',pants:'#5d6338'},
 {n:'Mustard fair-isle sweater',type:'fairisle',a:'#d1a43a',b:'#fff3d6',c:'#a8742a',rib:'#b0862a',pants:'#5d6338'},
 {n:'Cream fair-isle sweater',type:'fairisle',a:'#e8dcc2',b:'#a8432f',c:'#c97a5a',rib:'#d2c4a6',pants:'#5d6338'},
 {n:'Plum fair-isle sweater',type:'fairisle',a:'#7a5f96',b:'#f1dcb4',c:'#b49ad0',rib:'#634a7e',pants:'#5d6338'}]};
