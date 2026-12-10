window.CHARACTER={id:'daisy',name:'Daisy',title:'Daisy the cow',subtitle:'Neighbor · Critter Hollow',pronoun:'her',line:"Morning! I baked too many apple muffins again. Want one?",
 colors:{fur:'#f6ecda',mark:'#6b4430',ear:'#6b4430',paw:'#5a3a2a',foot:'#5a3a2a',tail:'#f6ecda',tuftCol:'#6b4430',horn:'#efe1c2',dark:'#2a1a12',pink:'#f2a5a8'},
 head:{scale:[1.12,.95,.97]},ears:'cow',horns:true,tail:'tuft',arms:'paw',feet:'hoof',
 eyes:{x:20,y:84,rx:30,ry:44,brow:'#5a3a2a',browY:68},
 coat(g,W,H,fur,mark,uv){g.fillStyle=fur;g.fillRect(0,0,W,H);g.fillStyle=mark;const k=W/360;
  const blob=(d,t,rx,ry)=>{const[x,y]=uv(d,t);for(const o of[0,W,-W]){g.beginPath();g.ellipse(x+o,y,rx*k,(ry||rx)*k,0,0,7);g.fill()}};
  blob(30,48,24,22);blob(48,66,18,16);blob(60,44,20,18);blob(20,34,14,12);blob(175,62,30,26);blob(205,96,22,18);blob(150,100,16,14);blob(-42,30,13,11);blob(-120,80,16,12)},
 face:{type:'muzzle',color:'#f2b8a8',r:.26,y:-.17,z:.33,scale:[1.42,.86,.85],nostrils:[17,88,13,10],nostrilCol:'#7a3a36',philtrum:false,teeth:'plain',mouthY:112,
  paint(g,ep,s){const[x,y]=ep(s*34,100);g.fillStyle='rgba(246,160,150,.6)';g.beginPath();g.ellipse(x,y,18,10,0,0,7);g.fill()}},
 poses:['reading','drinking','basket'],
 outfits:[
 {n:'Mustard cardigan',type:'cardigan',a:'#c99a3e',b:'#a87c2a',skirt:'#5e5a36'},
 {n:'Bluebell cardigan',type:'cardigan',a:'#6384ab',b:'#4b6a91',skirt:'#6b6358'},
 {n:'Rose floral cardigan',type:'cardigan',a:'#c4573f',b:'#a2412d',flower:'#f3c9a0',skirt:'#5e5a36'},
 {n:'Sage cardigan',type:'cardigan',a:'#86a07a',b:'#6b8560',skirt:'#5e5a36'},
 {n:'Gray cow, cream cardigan',type:'cardigan',a:'#ece2cc',b:'#d2c4a6',skirt:'#7a6e60',fur:'#cfc9c3',mark:'#6e6660'},
 {n:'Pumpkin floral cardigan',type:'cardigan',a:'#cf7a3a',b:'#ad5f26',flower:'#f7d9a0',skirt:'#5e5a36'},
 {n:'Lavender cardigan',type:'cardigan',a:'#9078ae',b:'#755d92',skirt:'#5e5a36'},
 {n:'Cocoa cow, oat cardigan',type:'cardigan',a:'#e4d3ad',b:'#c8b48a',skirt:'#5e5a36',fur:'#5a3e30',mark:'#2f2019'}]};
