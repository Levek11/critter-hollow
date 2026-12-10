window.CHARACTER={id:'gus',name:'Gus',title:'Gus the groundhog',subtitle:'Character test for Critter Hollow',pronoun:'him',greet:"Hi! I'm Gus. Nice to meet you!",line:'Hey there! Want to go fishing at the pond later?',
 colors:{fur:'#97553a',foot:'#8e4f2e',dark:'#4b2a1a',pink:'#f2a5a8'},
 head:{scale:[1.08,.94,.97]},ears:'groundhog',tail:'groundhog',arms:'paw',feet:'paw',
 face:{type:'muzzle',color:'#f1bd84',cheeks:'#f1bd84',teeth:'buck',
  paint(g,ep,s){for(const[a,b]of[[35,98],[39,102],[32,103]]){const[x,y]=ep(s*a,b);g.fillStyle='rgba(150,78,40,.75)';g.beginPath();g.arc(x,y,4.2,0,7);g.fill()}}},
 poses:['fishing','netting'],
 outfits:[
 {n:'Green argyle vest',type:'knit',k:'argyle',a:'#6aa84f',b:'#3f7f35',c:'#a6d97f',sleeve:'#f7efd9',len:'long',collar:'#f7efd9',cuff:'#f7efd9'},
 {n:'Blue pine tee',type:'knit',k:'plain',a:'#5c84c8',b:'#4a6fb0',sleeve:'#5c84c8',len:'short',collar:'#456aa8',cuff:'#456aa8',print:1},
 {n:'Red argyle sweater',type:'knit',k:'argyle',a:'#c24b39',b:'#8f3326',c:'#ea8f72',sleeve:'#c24b39',len:'long',collar:'#8f3326',cuff:'#8f3326'},
 {n:'Cream cable knit',type:'knit',k:'cable',a:'#efe3c8',b:'#d6c39c',sleeve:'#ebdec2',len:'long',collar:'#e6d6b2',cuff:'#e6d6b2',turtle:1},
 {n:'Sunny hoodie',type:'knit',k:'plain',a:'#f2c43b',b:'#dfa923',sleeve:'#f2c43b',len:'long',collar:'#dfa923',cuff:'#dfa923',hood:1},
 {n:'Cocoa vest and specs',type:'knit',k:'argyle',a:'#8a5a3a',b:'#5f3a23',c:'#c9925e',sleeve:'#f7efd9',len:'long',collar:'#f7efd9',cuff:'#f7efd9',specs:1}]};
