window.CHARACTER={id:'ziggy',name:'Ziggy',title:'Ziggy the zebra',subtitle:'Neighbor · Critter Hollow',pronoun:'him',line:"Hey! Want to help me carry some boxes? I'm redecorating. Again.",
 colors:{fur:'#f6f1e8',mark:'#36302e',mane:'#36302e',ear:'#f6f1e8',paw:'#3a3433',foot:'#3a3433',tail:'#f6f1e8',tuftCol:'#36302e',dark:'#141111',pink:'#f2a5a8'},
 head:{scale:[1.02,1.0,.98]},ears:'zebra',mane:true,tail:'tuft',tailStripes:true,arms:'paw',feet:'hoof',
 eyes:{x:20,y:84,rx:29,ry:43,brow:'#36302e',browY:68},
 coat(g,W,H,fur,mark,uv){g.fillStyle=fur;g.fillRect(0,0,W,H);g.fillStyle=mark;const k=W/360;
  for(let i=0;i<9;i++){const t0=20+i*14.5,pts=[];for(let x=0;x<=W;x+=4){const d=((x/W*360-90+540)%360)-180,fr=Math.max(0,1-Math.abs(d)/70),y=(t0+5*Math.sin(x/W*Math.PI*8+i)-fr*fr*16)*H/180;pts.push([x,y])}
   g.beginPath();pts.forEach(([x,y],j)=>j?g.lineTo(x,y):g.moveTo(x,y));for(let j=pts.length-1;j>=0;j--){const[x,y]=pts[j];g.lineTo(x,y+(5.5+2*Math.sin(x*.03+i))*H/180)}g.closePath();g.fill()}
  g.fillStyle=fur;for(const s of[-1,1]){const[x,y]=uv(s*20,85);g.beginPath();g.ellipse(x,y,15*k,17*k,0,0,7);g.fill()}},
 face:{type:'muzzle',color:'#5e5755',r:.27,y:-.17,z:.34,scale:[1.3,.9,.95],nostrils:[17,88,12,9],nostrilCol:'#1e1a19',ink:'#141111',philtrum:false,teeth:'plain',mouthY:114},
 poses:['reading','drinking','box'],
 outfits:[
 {n:'Denim jacket',type:'jacket',a:'#466796',pants:'#5e4532'},
 {n:'Moss jacket',type:'jacket',a:'#5b7f3e',pants:'#5e4532'},
 {n:'Pumpkin jacket',type:'jacket',a:'#d17a2f',pants:'#5e4532'},
 {n:'Oat jacket',type:'jacket',a:'#e3d6bc',pants:'#5e4532',button:'#8a5a3b',stitch:'#b08a5a'},
 {n:'Olive jacket',type:'jacket',a:'#6b7438',pants:'#5e4532'},
 {n:'Navy jacket',type:'jacket',a:'#2f4a6e',pants:'#5e4532'},
 {n:'Mustard jacket',type:'jacket',a:'#c99a3f',pants:'#5e4532'},
 {n:'Lilac jacket',type:'jacket',a:'#8a72a8',pants:'#5e4532'}]};
