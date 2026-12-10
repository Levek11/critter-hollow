window.CHARACTER={id:'clover',name:'Clover',title:'Clover the rabbit',subtitle:'Neighbor · Critter Hollow',pronoun:'her',line:"Hi there! Isn't the sunshine just the best?",
 colors:{fur:'#f3e3c8',nose:'#e88a5a',dark:'#2a1a12',pink:'#f2a5a8',tail:'#f8efe0',paw:'#f3e3c8',foot:'#f3e3c8'},
 head:{scale:[1.08,.95,.97]},ears:'rabbit',tail:'puff',arms:'paw',feet:'paw',
 eyes:{x:20,y:85,rx:30,ry:46,brow:'#6b4a2e',browY:68},
 face:{type:'muzzle',color:'#f8eedc',r:.2,y:-.15,z:.35,scale:[1.3,.8,.76],nose:.05,noseY:-.08,noseZ:.52,teeth:'buck',
  paint(g,ep,s){const[x,y]=ep(s*35,101);g.fillStyle='rgba(240,140,130,.6)';g.beginPath();g.ellipse(x,y,20,12,0,0,7);g.fill()}},
 poses:['fishing','netting','bugcatch'],
 outfits:[
 {n:'Navy argyle vest',type:'knit',k:'argyle',a:'#4a6596',b:'#33497a',c:'#d9c9a0',sleeveless:1,collar:'#33497a'},
 {n:'Gray bunny, moss cardigan',type:'cardigan',a:'#5f8a4e',b:'#4a7240',fur:'#bdb8b2'},
 {n:'Ginger bunny, red hoodie',type:'knit',k:'plain',a:'#d6453a',b:'#b5362c',sleeve:'#d6453a',len:'long',collar:'#b5362c',cuff:'#b5362c',hood:1,fur:'#e8a96a'},
 {n:'Snow bunny, lilac tee',type:'knit',k:'plain',a:'#b9a3d6',b:'#9d86bd',sleeve:'#b9a3d6',len:'short',collar:'#9d86bd',cuff:'#9d86bd',fur:'#faf6f1'},
 {n:'Cocoa bunny, sunny tee',type:'knit',k:'plain',a:'#f2c43b',b:'#dfa923',sleeve:'#f2c43b',len:'short',collar:'#dfa923',cuff:'#dfa923',fur:'#8a5a3a'},
 {n:'Inky bunny, tweed vest and specs',type:'knit',k:'argyle',a:'#a07850',b:'#7a5a3a',c:'#d9c09a',sleeve:'#f7efd9',len:'long',collar:'#f7efd9',cuff:'#f7efd9',specs:1,fur:'#4f494b'}]};
