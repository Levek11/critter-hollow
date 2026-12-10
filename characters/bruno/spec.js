window.CHARACTER={id:'bruno',name:'Bruno',title:'Bruno the dog',subtitle:'Neighbor · Critter Hollow',pronoun:'him',line:"Hey! I just ran fifty laps around the pond. Okay, five. Okay, one.",
 colors:{fur:'#f4e6cc',mark:'#9e5c2a',ear:'#7a4320',tail:'#9e5c2a',dark:'#2a1a12',pink:'#f2a5a8',paw:'#f4e6cc',foot:'#f4e6cc'},
 head:{scale:[1.08,.96,.97]},ears:'floppy',tail:'wag',arms:'paw',feet:'paw',
 eyes:{x:20,y:84,rx:29,ry:44,brow:'#6b4a2e',browY:68},
 coat(g,W,H,fur,mark,uv){g.fillStyle=fur;g.fillRect(0,0,W,H);g.fillStyle=mark;const k=W/360;const b=(d,t,rx,ry)=>{const[x,y]=uv(d,t);for(const o of[0,W,-W]){g.beginPath();g.ellipse(x+o,y,rx*k,ry*k,0,0,7);g.fill()}};
  b(26,72,19,20);b(34,56,16,14);b(185,55,34,28)},
 face:{type:'muzzle',color:'#faf1e2',r:.24,y:-.16,z:.35,scale:[1.3,.85,.95],nose:.085,noseY:-.06,noseZ:.58,teeth:'plain',mouthY:104},
 poses:['fishing','netting','bugcatch'],
 outfits:[
 {n:'Red plaid shirt',type:'shirt',k:'plaid',a:'#b33a2e',b:'#6e1c18',collar:'#b33a2e'},
 {n:'Sky striped tee',type:'shirt',k:'stripe',a:'#e9eef5',b:'#5f86b8',tee:1,len:'short',collar:'#5f86b8',cuff:'#5f86b8'},
 {n:'Silver pup, moss shirt',type:'shirt',k:'plain',a:'#5f8a4e',collar:'#4a7240',fur:'#c9c6c1',mark:'#7d7a76',ear:'#6a6764'},
 {n:'Golden pup, mustard plaid',type:'shirt',k:'plaid',a:'#d1a43a',b:'#8a6420',collar:'#d1a43a',fur:'#eabf78',mark:'#c48a3c',ear:'#a8692e'},
 {n:'Spotted pup, navy pine tee',type:'knit',k:'plain',a:'#2f4a6e',b:'#243a58',sleeve:'#2f4a6e',len:'short',collar:'#243a58',cuff:'#243a58',print:1,fur:'#f7f4ef',mark:'#3a3433',ear:'#3a3433'},
 {n:'Cocoa pup, cream cable knit',type:'knit',k:'cable',a:'#efe3c8',b:'#d6c39c',sleeve:'#ebdec2',len:'long',collar:'#e6d6b2',cuff:'#e6d6b2',fur:'#7a4b2c',mark:'#5a361f',ear:'#4a2c18'},
 {n:'Patch pup, navy plaid',type:'shirt',k:'plaid',a:'#344a72',b:'#1a2640',collar:'#344a72',fur:'#f5f2ec',mark:'#2e2a2a',ear:'#2e2a2a'}]};
