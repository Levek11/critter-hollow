window.CHARACTER={id:'juniper',name:'Juniper',title:'Juniper the cat',subtitle:'Neighbor · Critter Hollow',pronoun:'her',line:"Oh, hello. I was just reading by the pond.",
 colors:{fur:'#aeaba6',mark:'#5a5753',dark:'#2a1a12',nose:'#ef8f92',pink:'#f2a5a8',paw:'#ece7e0',foot:'#aeaba6'},
 head:{scale:[1.1,.94,.97]},ears:'pointy',earH:.32,tail:'stripe',arms:'paw',feet:'paw',
 eyes:{x:20,y:85,rx:29,ry:44,brow:'#4a4744',browY:68},
 coat(g,W,H,fur,mark,uv){g.fillStyle=fur;g.fillRect(0,0,W,H);g.fillStyle=mark;const k=W/360;
  for(const d of[-9,0,9]){const[x,y]=uv(d,22);g.beginPath();g.ellipse(x,y+24,4.5*k*(d?1:1.2),26,0,0,7);g.fill()}
  for(const s of[-1,1])for(const t of[74,90]){const[x,y]=uv(s*62,t);g.beginPath();g.ellipse(x,y,18*k,4.5*k,s*.15,0,7);g.fill()}
  for(const t of[34,54,74,94,114]){const[x,y]=uv(180,t);g.beginPath();g.ellipse(x,y,48*k,5*k,0,0,7);g.fill()}},
 legCoat(g,W,H,fur,mark){g.fillStyle=fur;g.fillRect(0,0,W,H);g.fillStyle=mark;for(let y=10;y<H;y+=30)g.fillRect(0,y,W,11)},
 face:{type:'muzzle',color:'#f6f1ea',r:.19,y:-.14,z:.36,scale:[1.3,.78,.72],nose:.042,noseY:-.07,noseZ:.52,teeth:'plain',mouthY:100,
  mask(g,map,M){const el=(p,t,rp,rt,c)=>{const[x,y]=map(p,t);g.fillStyle=c;g.beginPath();g.ellipse(x,y,rp*M.sx,rt*M.sy,0,0,7);g.fill()};el(0,110,40,25,'#f6f1ea');for(const s of[-1,1])el(s*32,100,8,5,'rgba(240,150,140,.7)')}},
 poses:['fishing','netting','bugcatch'],
 outfits:[
 {n:'Navy argyle sweater',type:'knit',k:'argyle',a:'#2f3f6e',b:'#25335a',c:'#d9c08a',sleeve:'#2f3f6e',len:'long',collar:'#25335a',cuff:'#25335a'},
 {n:'Ginger tabby, red sweater',type:'knit',k:'plain',a:'#c8402e',b:'#a83224',sleeve:'#c8402e',len:'long',collar:'#a83224',cuff:'#a83224',fur:'#e8913a',mark:'#b8601e'},
 {n:'Black cat, sunny tee',type:'knit',k:'plain',a:'#e8c23a',b:'#cfa823',sleeve:'#e8c23a',len:'short',collar:'#cfa823',cuff:'#cfa823',fur:'#3e3a3c',mark:'#2a2628'},
 {n:'Cream tabby, lilac stripes',type:'shirt',k:'stripe',a:'#efe8f6',b:'#8f78b4',tee:1,len:'short',collar:'#8f78b4',cuff:'#8f78b4',fur:'#e8dcc6',mark:'#b39a7a'},
 {n:'Calico, moss sweater',type:'knit',k:'plain',a:'#4f7f4a',b:'#3d6638',sleeve:'#4f7f4a',len:'long',collar:'#3d6638',cuff:'#3d6638',fur:'#f2ece2',mark:'#d9822e'},
 {n:'Blue cat, blossom cardigan',type:'cardigan',a:'#e7a6ae',b:'#cc8890',flower:'#fff6f0',fur:'#8e94a6',mark:'#6b7080'},
 {n:'Violet cat, buttercup cardigan',type:'cardigan',a:'#f2d36a',b:'#d6b448',flower:'#e98aa0',fur:'#a68ac9',mark:'#7d64a3'}]};
