window.CHARACTER={id:'waddle',name:'Waddle',title:'Waddle the penguin',subtitle:'Café owner · Critter Hollow',pronoun:'Waddle',line:"Welcome in! The pancakes are extra fluffy today.",tag:'Waddle',
 colors:{fur:'#3d4359',foot:'#f2b52f',leg:'#f2b52f',belly:'#f6ecd6',tail:'#3d4359',dark:'#2a1a12'},
 head:{scale:[1.08,.96,1.0]},body:{girth:1.06},ears:'none',tail:'penguin',arms:'flipper',feet:'bird',
 eyes:{x:19,y:84,rx:30,ry:44,brow:'#2e3344',browY:68},
 face:{type:'beak',color:'#f5c233',lower:'#e9a82a',y:-.1,z:.47,w:1.15,
  mask(g,map,M){const el=(p,t,rp,rt,c)=>{const[x,y]=map(p,t);g.fillStyle=c;g.beginPath();g.ellipse(x,y,rp*M.sx,rt*M.sy,0,0,7);g.fill()};
   el(-21,86,24,26,'#fbf1dc');el(21,86,24,26,'#fbf1dc');el(0,112,44,32,'#fbf1dc');
   for(const s of[-1,1])el(s*35,101,8,5,'rgba(246,160,150,.85)')}},
 logo:'cup',towel:true,poses:['serving','pouring','carrydrinks'],startPose:'wave',
 outfits:[
 {n:'Forest apron',type:'apron',a:'#566f3c',b:'#3f5430',shirt:'#f3e6cc'},
 {n:'Coffee apron',type:'apron',a:'#6b4a2e',b:'#4f3520',shirt:'#f3e6cc'},
 {n:'Berry apron',type:'apron',a:'#6e2f2b',b:'#52211e',shirt:'#f3e6cc'},
 {n:'Latte apron',type:'apron',a:'#c9ad7d',b:'#a88d5e',shirt:'#f3e6cc',logoCol:'#6b4a2e'},
 {n:'Night apron',type:'apron',a:'#2f3a52',b:'#20283b',shirt:'#f3e6cc'},
 {n:'Cream apron',type:'apron',a:'#e8dcc0',b:'#cdbb98',shirt:'#f6efe0',logoCol:'#6b4a2e'},
 {n:'Cocoa apron',type:'apron',a:'#5a3a26',b:'#40281a',shirt:'#f3e6cc'}]};
