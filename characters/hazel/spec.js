window.CHARACTER={id:'hazel',name:'Hazel',title:'Hazel the owl',subtitle:"Shopkeeper at Hazel's Goods",pronoun:'her',line:"Hoo! Fresh apples just came in. Have a look around, dear.",tag:'Hazel',
 colors:{fur:'#7a4a2a',tuft:'#6a3f22',wingTip:'#ead3a8',wingMid:'#93603a',foot:'#f2b632',leg:'#f2b632',belly:'#ecd9b4',tail:'#5e3820',dark:'#2a1a12'},
 head:{scale:[1.1,.95,1.0]},ears:'tufts',tail:'owl',arms:'wing',feet:'bird',
 eyes:{x:21,y:85,rx:32,ry:44,brow:'#5e3820',browY:67},
 face:{type:'beak',color:'#f4c23a',lower:'#e3a52a',y:-.07,z:.47,w:.82,
  mask(g,map,M){const el=(p,t,rp,rt,c)=>{const[x,y]=map(p,t);g.fillStyle=c;g.beginPath();g.ellipse(x,y,rp*M.sx,rt*M.sy,0,0,7);g.fill()};
   el(-22,85,27,28,'#b9895a');el(22,85,27,28,'#b9895a');el(-22,85,25,26,'#f6e6c4');el(22,85,25,26,'#f6e6c4');el(0,108,30,22,'#f6e6c4');
   g.fillStyle='#7a4a2a';g.beginPath();const a=map(-9,60),b=map(9,60),c=map(0,80);g.moveTo(...a);g.lineTo(...b);g.lineTo(...c);g.closePath();g.fill();
   for(const s of[-1,1])el(s*36,100,7,4.5,'rgba(240,150,140,.8)')}},
 logo:'leaf',poses:['reading','stocking','groceries'],startPose:'wave',
 outfits:[
 {n:'Garden apron',type:'apron',a:'#56713e',b:'#3f5730',shirt:'#f1e3c6'},
 {n:'Berry apron',type:'apron',a:'#7a2f2c',b:'#5a201e',shirt:'#f1e3c6'},
 {n:'Bluebell apron',type:'apron',a:'#3c5a86',b:'#2b4265',shirt:'#f1e3c6'},
 {n:'Wheat apron',type:'apron',a:'#cdb084',b:'#a88d62',shirt:'#f6ecd6',logoCol:'#5a7a3a'},
 {n:'Bark apron',type:'apron',a:'#4f3a2a',b:'#3a2a1e',shirt:'#f1e3c6'},
 {n:'Navy apron',type:'apron',a:'#2e3650',b:'#1f2538',shirt:'#f1e3c6'},
 {n:'Khaki apron',type:'apron',a:'#a68b55',b:'#866e40',shirt:'#f1e3c6'}]};
