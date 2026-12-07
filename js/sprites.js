/* Maré Alta · sprites.js */
// ---------- sprites: paleta aconchegante
/* paleta de cada bioma: números = tiles; s2..s6 = cor da lateral do bloco de terra */
const PAL={anzol:{0:'#226878',1:'#57bcac',4:'#479984',7:'#173e59',2:'#ecc88b',3:'#78a54d',5:'#9f6942',6:'#ad9067',s2:'#b08a50',s3:'#6a4a30',s5:'#4a2e16',s6:'#6a6458'},
 fogo:{0:'#334254',1:'#586b72',4:'#66958a',7:'#232b41',2:'#65585b',3:'#8e7150',5:'#9e603e',6:'#7a5240',s2:'#3d3037',s3:'#524042',s5:'#432b2d',s6:'#4a2f28'}};
const BASE=Object.assign({},PAL.anzol);
const inDia=(x,y)=>Math.abs(x+.5-16)/16+Math.abs(y+.5-8)/8<=1;
const yb=x=>8+8*(1-Math.abs(x+.5-16)/16)-.5;
const tileSpr={};
// espuma por borda: 0=i-1 1=j-1 2=i+1 3=j+1
const foamE=[0,1,2,3].map(e=>[0,1].map(v=>{const s=mulberry(900+e*7+v*3);return sprite(32,16,(x,y)=>{if(!inDia(x,y))return null;
 const A=(x+.5-16)/16,B=(y+.5)/8,lx=(A+B)/2,ly=(B-A)/2,d=e===0?lx:e===1?ly:e===2?1-lx:1-ly;
 const along=e%2===0?ly:lx;
 const crest=(e<2?.25:.09)+Math.sin(along*8+v*1.7)*.055;
 const r=s(), delta=d-crest;
 if(Math.abs(delta)<.045 && r>.22)return v?'#e6f8df':'#b5e5d3';
 return delta>.04&&delta<.14&&r<.21?'#a2d9ce':null})}));
function buildTiles(bio){Object.assign(BASE,PAL[bio]||PAL.anzol);
for(const t of[0,1,4,7])tileSpr[t]=[0,1,2,3].map(f=>{const s=mulberry(t*31+f*7+1),b=BASE[t];return sprite(32,16,(x,y)=>{if(!inDia(x,y))return null;const r=s();const shallow=t===1||t===4;
 const ripple=Math.sin(x*.25+y*.72+f*2)+Math.sin(x*.38-y*.54-f);
 if(shallow&&ripple>1.62)return sh(b,.13);
 if(shallow&&r<.055)return sh(b,-.15);
 return ripple<-.96?sh(b,-.055):r<.09?sh(b,.07):b})});
for(const t of[2,3,5,6])tileSpr[t]=[0,1,2,3].map(v=>{const s=mulberry(t*91+v*13+5),b=BASE[t];
 const side=BASE['s'+t];
 return sprite(32,16+TH,(x,y)=>{
  if(inDia(x,y)){const r=s();
   if(t===3){if(r<.05)return sh(b,-.18);if(r<.09)return sh(b,.14);if(((x+v)%7===0)&&((y+x)%5===0))return sh(b,-.25);return((x>>2)+(y>>1)+v)%3===0?sh(b,-.05):b}
   if(t===2){if(r<.06)return sh(b,-.12);if(r<.1)return sh(b,.15);return((x+y*2)%9===0)?sh(b,-.05):b}
   if(t===5){
    const board=Math.floor((x+y*2)/8), seam=(x+y*2)%8, across=x-y*2;
    if(seam===0)return sh(b,-.46);
    if(seam===1)return sh(b,.27);
    if((across+32)%16===2&&seam===6)return '#483326';
    return sh(b,(board%3-1)*.09+((hash(x+v,y)&15)===3?.1:0));
   }
   if(t===6){const m=((x>>2)+(y>>1))%3===0||(x+y*2)%8===0;return m?sh(b,-.2):r<.15?sh(b,.1):b}}
  if(y>8&&y<=yb(x)+TH){const top=y<=yb(x)+1&&t===3;const c=top?sh(b,-.12):side;const strata=(y-Math.floor(yb(x)))===3;return x<16?(strata?sh(c,-.1):c):sh(strata?sh(c,-.1):c,-.24)}
  return null})})}
buildTiles('anzol');
const treeSpr=[0,1,2].map(v=>{
 const leaves=[['#285644','#427447','#68984c','#95b95e'],['#375837','#527b40','#80a652','#b6c366'],['#265348','#397759','#5a9963','#8cb86f']][v];
 const lobes=[[9,8,6],[15,10,5],[5,14,4],[11,15,6],[17,16,4],[8,19,4]];
 return sprite(24,32,(x,y)=>{
  const twig=Math.abs(x-11+(y>26?1:0));
  let depth=Infinity, light=0;
  for(const [a,b,r] of lobes){
   const dx=x-a,dy=y-b+(v===1?1:0);
   const d=Math.hypot(dx,dy*1.18)/r+(hash(x,y)&3)*.044;
   if(d<depth){depth=d;light=(dx*.6+dy)/r;}
  }
  if(depth>.98) return y>=15&&y<=29&&twig<=1+(y>26)?(x<11?'#9a6940':'#583923'):null;
  const grain=hash(x+v,y)&15;
  return leaves[light>.37||depth>.9?0:light<-.5&&grain>2?3:light<-.08||grain===2?2:1];
 },'#23372b');
});
const pineSpr=[0,1,2].map(v=>{const g1=['#2e6a3e','#2a6038','#34724a'][v];return sprite(18,34,(x,y)=>{
 if(x>=8&&x<=9&&y>=28&&y<=33)return x===8?'#5a3a20':'#3a2412';
 for(let k=2;k>=0;k--){const top=1+k*8,h=13;if(y>=top&&y<top+h){const hw=(y-top)*.6+1;if(Math.abs(x+.5-9)<=hw){if(y===top+h-1)return sh(g1,-.3);return x<9?(x<9-hw+2?sh(g1,.18):g1):sh(g1,-.2)}}}return null},'#122818')});
const palmSpr=[0,1].map(v=>sprite(22,32,(x,y)=>{const tx=11+Math.round(Math.sin(y*.18+v)*1.5)-((28-y)/9|0)*(v?1:-1);if(y>=10&&y<=30&&(x===tx||x===tx+1))return(y%3===0)?'#7a5028':'#a07038';
 const cx=11+(v?-2:2),cy=9;if(Math.abs(x-cx)<=1&&y>=10&&y<=11)return '#6a4a1a';for(const[dx,dy]of[[-1,0],[1,0],[-.7,.6],[.7,.6],[0,-1]]){for(let k=1;k<9;k++){const px=Math.round(cx+dx*k),py=Math.round(cy+dy*k*.6+(k*k)*.06);if(x===px&&(y===py||y===py+1))return k<3?'#a9b951':y===py?(dx<0?'#88ae52':'#5a934a'):(k%3===1?'#528249':'#336147')}}if(Math.hypot(x-cx,y-cy)<2)return '#5a3a18';return null},'#122818'));
/* bioma Fogo: árvore queimada com brasa na ponta e rocha de lava */
const deadSpr=[0,1].map(v=>sprite(18,28,(x,y)=>{const c=x<9?'#4a3a34':'#2e2420';if((x===8||x===9)&&y>=6&&y<=27)return c;
 for(const[sx,sy,d,L]of[[8,14,-1,7],[9,10,1,6],[8,8,-1,4],[9,18,1,5]])for(let k=1;k<=L;k++){const px=sx+d*k,py=sy-Math.round(k*(.6+v*.15));if(x===px&&y===py)return k===L&&(x+y+v)%3===0?'#ff7a30':c}return null},'#140e0c'));
const lrockSpr=sprite(16,11,(x,y)=>{
 if(y<2||y>9||x<2||x>13||Math.abs(x-8)+Math.abs(y-6)>8)return null;
 const crack=5+Math.floor(x/2)-(x%5===0?1:0);
 if(y===crack-1&&x>=4&&x<=11)return x%3===1?'#ffe197':'#ff9851';
 if(y===crack&&x>=4&&x<=11)return '#be503d';
 if(y<4||(x<5&&y<7))return '#9a7a70';
 return y>7||x>10?'#443641':'#644c51';
},'#2b2230');
const cinderSpr=[0,1,2].map(v=>sprite(19,11,(x,y)=>{
 const crack=5+Math.round(Math.sin((x+v*3)*.63)*2);
 if(x<2||x>16||Math.abs(y-crack)>1)return null;
 if(y===crack&&x>4&&x<13)return (x+v)%3===0?'#ffbc68':'#d36b4a';
 return '#574047';
}));

const rockSpr=[0,1,2].map(v=>sprite(14,10,(x,y)=>{
 const u=x-6, h=3+(v===2);
 if(y<2||y>8||Math.abs(u)>5||Math.abs(u)+Math.abs(y-5)>7)return null;
 if(y<4+(u>0?1:0))return ['#c4b9a0','#b3b7a4','#aaa5a0'][v];
 if(y>=h+3||x>8)return '#626964';
 return (x*3+y+v)%7===0?'#a5a18a':y>=7&&x<6?'#68824e':'#858a7f';
},'#3d4940'));
/* pedra de cinza da ilha de fogo, sem musgo */
const ashRockSpr=[0,1,2].map(v=>sprite(14,10,(x,y)=>{
 const u=x-6;
 if(y<2||y>8||Math.abs(u)>5||Math.abs(u)+Math.abs(y-5)>7)return null;
 if(y<4+(u>0?1:0))return ['#9c8378','#8f786f','#a08a7a'][v];
 if(y>=6+(v===2)||x>8)return '#4a3a38';
 return (x*3+y+v)%7===0?'#85695e':'#6b5550';
},'#2b2230'));
const scrubSpr=[0,1,2].map(v=>sprite(13,8,(x,y)=>{
 const d=Math.min(Math.hypot(x-4,(y-5)*1.4),Math.hypot(x-8,(y-4)*1.3));
 if(d>3.7)return null;
 if(y<5&&(hash(x+v,y)&7)===2)return ['#f7cc75','#eda0a1','#e5dbc7'][v];
 return y<4?'#8fa84c':y<6?'#577d42':'#3b5837';
},'#354c31'));
function drawPlant(g,img,x,y,phase){
 /* brisa leve: cada planta fica parada a maior parte do tempo (um desenho só) e balança 1 pixel de vez em quando */
 const sway=hi()&&!S.opt.calm&&Math.sin(time*.8+phase)>.75?1:0;
 if(!sway){g.drawImage(img,x,y);return}
 const split=img.height-8;
 g.drawImage(img,0,split,img.width,8,x,y+split,img.width,8);
 g.drawImage(img,0,0,img.width,split,x+sway,y,img.width,split);
}
const barrelSpr=sprite(10,13,(x,y)=>{if(y<=1&&x>=2&&x<=7)return y===0?'#b07a48':'#8a5a30';if(x>=1&&x<=8&&y>=1&&y<=12){if(y===3||y===10)return x<4?'#8f8c72':'#4d514b';if(y===4||y===11)return '#48382d';return x===2?'#ca975d':x>=6?'#66412f':x%2?'#a47149':'#95613e'}return null},'#1e120a');
const crateSpr=sprite(11,11,(x,y)=>{if(y===0)return '#e4b780';if(y===1)return '#b88958';if(x===0||x===10||y===2||y===10)return '#60412d';if(x===y-1||x===11-y)return '#c89660';return y===5||y===8?'#805339':x<5?'#ac7950':'#976543'},'#1e120a');
function lampSpr(on){return sprite(9,27,(x,y)=>{if(x>=4&&x<=4&&y>=9&&y<=25)return '#2a2a30';if(y>=24&&x>=2&&x<=6)return '#1e1e24';if(y>=1&&y<=8&&x>=1&&x<=7){if(x===1||x===7||y===1||y===8)return '#24242a';return on?(y<5?'#fff0b0':'#ffc860'):'#a8b0a8'}if(y===0&&x>=3&&x<=5)return '#24242a';return null},'#0e0e12')}
const lampOn=lampSpr(1),lampOff=lampSpr(0);
function lighthouse(on){return sprite(24,66,(x,y)=>{const cx=12;
 if(y>=58){const hw=7.5;if(Math.abs(x+.5-cx)<=hw)return((x+(y>>1)*3)%5===0||y===61)?'#6a665c':'#8a8478';return null}
 if(y>=22){const hw=3.5+(y-22)/36*2.8;const dx=x+.5-cx;if(Math.abs(dx)<=hw){if((y===34||y===47)&&Math.abs(dx)<1.2)return on?'#ffd981':'#45575e';
  if((y===35||y===48)&&Math.abs(dx)<2)return dx<0?'#d5c1a0':'#806c61';const red=Math.floor((y-22)/7)%2===0;const c=red?'#c0483a':'#ece2d0';return dx>hw-2?sh(c,-.25):dx<-hw+1.5?sh(c,.15):(x+y*2)%11===2?sh(c,-.09):c}return null}
 if(y>=19){if(x>=4&&x<=19)return y===20?'#ab8860':y===19&&x%3?'#73665c':'#3a302a';return null}
 if(y>=11){if(x>=8&&x<=15){if(x===8||x===15||y===11)return '#2a2420';return on?(x<12?'#fff4c0':'#ffd870'):(x<11?'#d0e4ec':'#90b4c4')}return null}
 if(y>=5){const hw=(y-4)*.95;if(Math.abs(x+.5-cx)<=Math.min(hw,5.5))return x<cx?'#c04434':'#8a2a22';return null}
 if(y>=3&&x>=11&&x<=12)return '#2a2420';return null},'#1a1210')}
const lhDay=lighthouse(0),lhNight=lighthouse(1);
// casas em enxaimel
const HOUSES={};/* cada casa é desenhada uma vez só, mesmo indo e voltando de viagem */
function house(wall,roof,id,night){const k=id+night;return HOUSES[k]||(HOUSES[k]=house0(wall,roof,id,night))}
function house0(wall,roof,id,night){const W=44,H=58;
 const wl=sh(wall,.05),wr=sh(wall,-.19),beam='#543723';
 const lit=night?'#ffbd59':'#4c747c',lit2=night?'#fff2ae':'#a4d3ce';
 const plaster=(c,x,y)=>((hash(x,y)&15)===2)?sh(c,-.1):c;
 return sprite(W,H,(x,y)=>{const px=x+.5,py=y+.5;
  const L=[4,33],Bm=[22,42],R=[40,33],apex=[22,11];
  const inT=(p,a,b,c)=>{const s=(p1,p2,p3)=>(p1[0]-p3[0])*(p2[1]-p3[1])-(p2[0]-p3[0])*(p1[1]-p3[1]);const d1=s(p,a,b),d2=s(p,b,c),d3=s(p,c,a);return!((d1<0||d2<0||d3<0)&&(d1>0||d2>0||d3>0))};
  // chaminé
  if(x>=28&&x<=31&&y>=12&&y<=26&&id!=='mercado'){if(y<=13)return '#3a3430';return(y+(x>29?1:0))%3===0?'#6a625a':x>29?'#7a7268':'#948a7e'}
  const p=[px,py];
  if(inT(p,apex,L,Bm)){const row=Math.floor((py-11)/2.2);const c=id==='mercado'?(Math.floor((px+py)/4)%2?'#e8e4dc':roof):roof;const base=row%2?sh(c,.17):sh(c,.04);if(((px*1.3+row*3)|0)%6===0)return sh(base,-.18);return Math.abs((px-22)-(py-11)*-.6)<.8?sh(base,.25):base}
  if(inT(p,apex,Bm,R)){const row=Math.floor((py-11)/2.2);const c=id==='mercado'?(Math.floor((px-py)/4)%2?'#c8c4bc':sh(roof,-.1)):sh(roof,-.22);const base=row%2?sh(c,.1):c;if(((px*1.3+row*3)|0)%6===0)return sh(base,-.2);return base}
  const wl=sh(wall,-.02),wr=sh(wall,-.2),beam='#4a2c18',lit=night?'#ffcf6a':'#4a6a82',lit2=night?'#fff0b0':'#9ac0d8';
  if(x>=6&&x<22){const yB=46+(x-6)/2,top=yB-17;if(y<=yB&&y>top){
    if(y>yB-3)return((x+(y*3))%4===0)?'#5a564e':'#7a766c';
    if(x>=10&&x<=13&&y>yB-11){if(x===10||x===13||y<=yB-10)return beam;return x===12&&y===Math.floor(yB-6)?'#ffd27a':'#5a3418'}
    if(id==='mercado'&&x>=8&&x<=15&&y>yB-14&&y<=yB-11)return(x>>1)%2?'#3a6aa8':'#f0ece4';
    const ic=ICONS[id];if(ic&&x>=15&&x<=21&&y>=Math.floor(yB-15)&&y<=Math.floor(yB-15)+ic[0].length+1){const ry=y-Math.floor(yB-15)-1,rx=x-16;if(ry<0||ry>=ic[0].length||rx<0||rx>=ic[0][0].length||x===21)return '#5a3820';const ch=ic[0][ry][rx];return ch==='x'?ic[1]:ch==='y'?'#ffc940':ch==='w'?'#ffffff':'#6b4528'}
    if(x===6||x===14||x===21||y<=top+1||Math.abs(y-(yB-9))<.6)return beam;
    return plaster(wl,x,y)}}
  if(x>=22&&x<=38){const yB=54-(x-22)/2,top=yB-17;if(y<=yB&&y>top){
    if(y>yB-3)return((x+(y*3))%4===1)?'#4a463e':'#625e56';
    if(x>=26&&x<=32&&y>yB-13&&y<yB-6){if(x===26||x===32||y<=yB-12||y>=yB-7)return beam;if(x===29||Math.abs(y-(yB-9.5))<.6)return beam;return(x===27&&y<=yB-10)?lit2:lit}
    if(x===22||x===30&&y>yB-6||x===38||y<=top+1||Math.abs(y-(yB-9))<.6&&(x<26||x>32))return sh(beam,-.15);
    return plaster(wr,x,y)}}
  return null},'#1a0f08')}
// ícones de peixes
const iconCache={};
/* traço que só algumas espécies têm: bico, antena de luz, asas, espinhos, crista ou barbilhão */
const FEAT={espada:'bill',marlim:'bill',espadarte_lava:'bill',lanterna:'lure',diabo:'lure',voador:'wing',fenix:'wing',baiacu:'spike',baiacu_lava:'spike',sereia:'crest',dragao_lagoa:'crest',tucunare:'crest',celacanto:'crest',olhoboi:'crest',pirarucu:'long',dourado:'long',dourado_brasa:'long',robalo:'long',barracuda:'long',corvina:'beard',carpa:'beard',koi:'beard',carpa_cinza:'beard'};
function fishCanvas(f){const ft=FEAT[f.id];const W=24,H=12,sh2=f.shape;
 /* tralha (bota, alga, garrafa) tem cores próprias e não usa as do peixe */
 const shade=(c,a)=>f.junk?null:sh(c,a);
 /* todo peixe leva a cor do tier nas costas, nadadeiras e cauda. O corpo, a barriga e o desenho da pele (pat) são de cada espécie */
 const tc=TIERC[f.t],gill=shade(f.b,-.33),pat=f.junk?0:[...f.id].reduce((a,c)=>a*31+c.charCodeAt(0)>>>0,7)%5;
 const fin=(x,y,lit)=>f.t===8?((x+y)%3===0?TGOLD:lit?'#ffffff':'#dfe3ea'):lit?sh(tc,.15):sh(tc,-.16);
 const skin=(x,y,cx,cy)=>pat===0?(x%4===0?f.f:f.b):pat===1?((x*3+y*5)%7===0?f.f:f.b):pat===2?(y===cy?f.f:f.b):pat===3?(x<cx-2?sh(f.b,-.22):(x+y*2)%5===0?sh(f.b,.23):f.b):((x+y)%4===0?f.f:(x+y)%4===1?sh(f.b,.18):f.b);
 const fn=(x,y)=>{
  if(f.junk){if(sh2==='weed'){const c=6+Math.round(Math.sin(y*.7)*1.5);return(Math.abs(x-c)<=1||Math.abs(x-c-8)<=1&&y>3||Math.abs(x-c+5)<=0&&y>5)?(x%2?'#3a8a3a':'#5ab04a'):null}
   if(sh2==='boot'){if(x>=9&&x<=14&&y>=1&&y<=10)return x===9?'#5a3a1e':'#7a5030';if(x>=9&&x<=20&&y>=7&&y<=10)return y===10?'#3a2412':'#7a5030';return null}
   if(sh2==='bottle'){if(x>=4&&x<=18&&y>=3&&y<=9)return(x>8&&x<14&&y>4&&y<8)?'#f0e0b0':y===4?'#a0e0a0':'#4a9a6a';if(x>18&&x<=22&&y>=5&&y<=7)return x===22?'#8a5a2a':'#4a9a6a';return null}}
  let cx=13,cy=6,rx=8,ry=3.6;
  if(sh2==='round'){rx=6.5;ry=4.6}else if(sh2==='long'){rx=10;ry=2.5}else if(sh2==='shark'){rx=9;ry=3}if(ft==='bill'){cx=11;rx=7.5;ry=2.8}
  if(sh2==='eel'){const c=6+Math.sin(x*.6)*1.6;if(x>=2&&x<=22&&Math.abs(y-c)<1.7)return x===20&&y===Math.round(c)-1?'#111':x<=4||y<c-.7?fin(x,y,1):y>c?f.be:x%4===pat%4?f.f:f.b;if(x>=7&&x<=17&&y===Math.round(c-2)&&x%2)return fin(x,y);return null}
  if(sh2==='ray'){if(Math.abs(x-12)/9+Math.abs(y-6)/5.4<=1)return(x===15&&y===5)?'#111':Math.abs(x-12)/9+Math.abs(y-6)/5.4>.74?fin(x,y,y<6):(Math.abs(y-6)<1&&x>6)?sh(f.b,.15):((x*7+y*3)%9===0?f.f:f.b);if(y===6&&x<4)return fin(x,y);return null}
  if(sh2==='squid'){cx=16;rx=6;ry=3.2;const d=((x-cx)/rx)**2+((y-cy)/ry)**2;if(d<=1)return(x===14&&y===5)?'#111':y<cy-1||x>=21?fin(x,y,1):y>cy?f.be:((x+y)%4===0?f.f:f.b);if(x>=1&&x<=10)for(const ty of[4,6,8])if(y===Math.round(ty+Math.sin(x*.8+ty)*.8))return fin(x,y,x>6);return null}
  const d=((x-cx)/rx)**2+((y-cy)/ry)**2,top=cy-ry;
  if(ft==='wing'&&y>=cy&&y<=cy+4&&x<=14-(y-cy)&&x>=12-(y-cy)*2)return fin(x,y,(x+y)%2);
  if(d<=1){
   const eye=Math.round(cx+rx-2.5), ey=Math.round(cy-1);
   if(y===ey&&x===eye)return '#17212a';
   if(y===ey-1&&x===eye)return '#fff2cf';
   if(x===eye-2&&y>=cy&&y<cy+2)return gill;
   if(y>cy+.65)return y>=cy+ry-1?sh(f.be,-.18):f.be;
   if(y<cy-ry*.4)return fin(x,y,x<cx-1);
   return x<eye-2?skin(x,y,cx,cy):f.b;
  }
  if(ft==='bill'&&y===cy&&x>cx+rx-1)return sh(f.b,-.3);
  if(ft==='lure'){if(x===21&&y===2||x===22&&y===2)return f.f;if((x===17||x===18)&&y===1||(x===19||x===20)&&y===0||x===21&&y===1)return gill}
  if(ft==='spike'&&x>cx-rx&&d<=1.55&&(x*2+y)%3===0)return fin(x,y,1);
  if(ft==='crest'&&x>cx-6&&x<cx+5&&y<top+1.2&&y>=top-(x%2?2:.4))return fin(x,y,x%2);
  if(ft==='long'&&x>cx-7&&x<cx+4&&y<top+1.4&&y>=top-.8)return fin(x,y,1);
  if(ft==='beard'&&(x===Math.round(cx+rx-1)||x===Math.round(cx+rx))&&y===cy+3)return gill;
  const tx0=cx-rx-4;if(pat%2&&x<=tx0+1.5&&Math.abs(y-cy)<1)return null;/* cauda em garfo */
  if(x>=tx0&&x<=cx-rx+1&&Math.abs(y-cy)<=(cx-rx+1-x)*.8+.6)return fin(x,y,y<cy);
  if(y<cy-ry+.6&&y>=cy-ry-(sh2==='shark'?3:1.5)&&x>cx-3&&x<cx+2-(cy-ry-y)*(sh2==='shark'?.4:.2)*3)return fin(x,y,1);
  if(sh2==='shark'&&x>=cx+rx-1&&x<=cx+rx&&y>=cy-3&&y<=cy+3)return f.b;
  return null};
 return sprite(W,H,fn,f.junk?'#2a2a2a':sh(f.b,-.6),1)}
function fishIcon(f){return iconCache[f.id]||(iconCache[f.id]=fishCanvas(f).toDataURL())}
/* varas e bolsas: a cor é sempre a do tier (T8 branco com detalhes dourados); a qualidade aparece no texto */
function rodIcon(r){const k='rod'+r.t;if(iconCache[k])return iconCache[k];const w=TIERC[r.t],tr=tierTrim(r.t);
 const c=sprite(24,12,(x,y)=>{const ly=11-Math.round(x*.42);if(x<23&&(y===ly||y===ly-1&&x>6&&x<15))return x<6?(x%2?'#4a3023':'#815638'):x%5===0?tr:y<ly?sh(w,.35):w;if(x>=4&&x<=6&&y>=8&&y<=10)return x===5&&y===9?'#f7f0dc':tr;if(x===23&&y>=1&&y<=8)return '#d5e5df';if(x===22&&y===8)return '#f7ca72';return null},'#1a0c04',1);return iconCache[k]=c.toDataURL()}
function bagIcon(b){const k='bag'+b.t;if(iconCache[k])return iconCache[k];const w=TIERC[b.t],tr=tierTrim(b.t);
 const c=sprite(20,20,(x,y)=>{const s=Math.hypot(x-9.5,(y-8)*1.05);if(y<7&&s>=5&&s<6.3)return tr;if(x<2||x>17||y<7||y>17||((x===2||x===17)&&(y===7||y===17)))return null;
  if(x>=8&&x<=11&&y>=11&&y<=13)return x===8||x===11||y!==12?'#f2cf6a':'#6a4a1a';const flap=12-Math.abs(x-9.5)*.25;if(y===Math.round(flap))return tr;if(y<flap)return y===7?sh(w,.45):x>14?sh(w,-.1):sh(w,.12);
  if(y===17||x===2||x===17)return tr;return x>13?sh(w,-.28):sh(w,-.14)},'#1a0c04',1);return iconCache[k]=c.toDataURL()}
function boatIcon(b){const k='boat'+b.id;if(iconCache[k])return iconCache[k];const c=mk(44,38,1),g=c.getContext('2d');drawBoat(g,22,34,b,1,null);return iconCache[k]=c.toDataURL()}
// personagens: quadros pré-renderizados com contorno
function paintChar(g,c,up,fr,sit){const ox=10,oy=27,P=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(ox+x,oy+y,w,h)};
 if(!sit){const l=fr===1?-1:fr===3?1:0,r=fr===3?-1:fr===1?1:0;P(-4,-6+l,3,4,c.pants);P(1,-6+r,3,4,sh(c.pants,-.2));P(-4,-2+l,3,2,'#2a1a10');P(1,-2+r,3,2,'#1e120a')}
 P(-5,-13,10,7,c.shirt);P(3,-13,2,7,sh(c.shirt,-.2));P(-5,-13,1,7,sh(c.shirt,.12));
 if(c.tang){P(-3,-13,6,1,sh(c.tang,-.1));P(0,-12,1,6,sh(c.shirt,-.35));P(-1,-11,3,1,c.tang);P(-1,-9,3,1,c.tang)}if(c.apron)P(-3,-12,6,6,c.apron);const bg=c.bag&&TIERC[c.bag],bt=c.bag&&tierTrim(c.bag);
 P(-5,-7,10,1,sh(c.pants,-.35));
 P(-6,-12,1,5,sh(c.shirt,-.08));P(5,-12,1,5,sh(c.shirt,-.28));P(-6,-7,1,1,c.skin);P(5,-7,1,1,sh(c.skin,-.1));
 P(-1,-14,3,1,sh(c.skin,-.15));
 /* bolsa do jogador na cor do tier: mochila de costas, tiracolo de frente */
 if(bg){if(up){P(-4,-13,8,7,sh(bg,-.1));P(-4,-13,8,2,sh(bg,.2));P(-4,-11,8,1,bt);P(-1,-10,2,2,'#f2cf6a')}else{for(let i=0;i<7;i++)P(3-i,-13+Math.floor(i*.8),1,1,bt);P(-8,-10,5,5,bg);P(-8,-10,5,1,sh(bg,.3));P(-8,-8,5,1,bt);P(-6,-8,1,1,'#f2cf6a')}}
 if(!up){P(-4,-12,1,4,sh(c.shirt,.28));P(2,-8,2,1,sh(c.shirt,-.27));}
 if(fr>=4){P(4,-11,3,2,sh(c.shirt,-.13));P(6,-11,2,1,c.skin);if(fr===5)P(-7,-10,2,2,c.skin);}
 P(-4,-22,8,8,c.skin);P(3,-22,1,8,sh(c.skin,-.12));P(-4,-15,8,1,sh(c.skin,-.15));
 if(c.long)P(-5,-21,2,up?11:10,sh(c.hair,-.1));
 if(up){P(-4,-23,8,8,c.hair);P(-4,-23,8,1,sh(c.hair,.15))}
 else{P(-4,-23,8,3,c.hair);P(-4,-21,2,4,c.hair);P(0,-21,4,1,c.hair);P(-3,-23,4,1,sh(c.hair,.18));
  P(0,-18,1,2,'#1a100a');P(3,-18,1,2,'#1a100a');P(0,-18,1,1,'#ffffff');P(-1,-16,1,1,'#e8907a');P(3,-16,1,1,'#e8907a');
  if(c.beard){P(-1,-17,5,4,c.beard);P(0,-16,3,1,sh(c.beard,-.2))}
  if(c.mus)P(0,-17,4,1,c.mus);
  if(c.musL){P(0,-15,3,1,c.musL);P(-1,-14,1,2,c.musL);P(3,-14,1,2,c.musL)}/* bigode longo, de pontas caídas */
  if(c.ear)P(-2,-16,1,1,'#ffd040');
  if(c.goggles){P(-4,-22,8,1,'#5a5a60');P(0,-23,2,2,'#a8c8d8');P(3,-23,1,2,'#a8c8d8')}}
 const h=c.hat,t=c.hatT;
 if(t==='straw'){P(-7,-21,14,1,h);P(-4,-25,8,4,h);P(-4,-22,8,1,sh(h,-.35));P(-4,-25,3,1,sh(h,.25))}
 if(t==='cap'){P(-4,-25,8,3,h);P(-4,-25,3,1,sh(h,.2));if(!up)P(3,-22,5,1,sh(h,-.3))}
 if(t==='gorro'){P(-4,-25,8,4,h);P(-3,-26,6,1,h);P(-4,-22,8,1,'#b8343a');P(-3,-25,3,1,sh(h,.25));P(-1,-27,2,1,'#e04848')}
 if(t==='bandana'){P(-4,-24,8,2,h);P(-6,-22,2,3,h);P(-1,-24,1,1,sh(h,.3))}
 if(t==='captain'){P(-5,-26,10,4,h);P(-5,-23,10,1,'#ffd040');if(!up){P(2,-22,6,1,'#14141a');P(0,-25,1,1,'#ffd040')}}
 if(t==='scarf'){P(-5,-25,10,4,h);P(-3,-24,1,1,sh(h,.45));P(1,-23,1,1,sh(h,.45));P(-7,-22,2,5,sh(h,-.15))}
 if(c.flower)P(-3,-24,2,2,'#ff70b0')}
const frameCache={};
function charFrame(ch,up,fr,sit){const k=ch.id+'|'+(up?1:0)+fr+(sit?1:0);if(frameCache[k])return frameCache[k];const c=mk(20,30,1),o=mk(20,30);paintChar(c.getContext('2d'),ch.c,up,fr,sit);o.getContext('2d').drawImage(outline(c,'#160d08'),0,0);return frameCache[k]=o}
const bagChr={};/* pescador com a bolsa em uso */
function chrBag(){const c=chr(),t=bagOn().t,k=c.id+'@'+t;return bagChr[k]||(bagChr[k]={id:k,c:{...c.c,bag:t}})}
function blitChar(g,img,sx,sy,face){if(face<0){g.save();g.translate(sx,0);g.scale(-1,1);g.drawImage(img,-10,sy-27);g.restore()}else g.drawImage(img,sx-10,sy-27)}
function drawRod(g,sx,sy,face){const rt=rod().t,w=TIERC[rt],tr=tierTrim(rt);for(let i=0;i<=14;i++){g.fillStyle=i<2?'#815638':i%4===0?tr:w;const x=5+Math.round(i*.72),y=-8-i;g.fillRect(sx+(face<0?-x-1:x),sy+y,1,1)}g.fillStyle='#2a2a30';g.fillRect(sx+(face<0?-7:6),sy-10,1,2);return{x:sx+(face<0?-16:15),y:sy-23}}
// retratos 24x24
function paintPortrait(g,c){const P=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
 if(c.long){P(4,8,3,13,sh(c.hair,-.12));P(17,8,3,13,sh(c.hair,-.12))}
 P(3,19,18,5,c.shirt);P(3,19,2,5,sh(c.shirt,.12));P(18,19,3,5,sh(c.shirt,-.2));if(c.apron)P(8,20,8,4,c.apron);if(c.tang){P(8,19,8,1,c.tang);P(11,20,1,4,sh(c.shirt,-.35));P(10,21,3,1,c.tang);P(10,23,3,1,c.tang)}else P(10,19,4,1,sh(c.shirt,-.3));
 P(10,16,4,3,sh(c.skin,-.15));
 P(6,6,12,11,c.skin);P(7,5,10,1,c.skin);P(7,17,10,1,sh(c.skin,-.12));P(16,6,2,11,sh(c.skin,-.1));P(5,10,1,3,sh(c.skin,-.08));P(18,10,1,3,sh(c.skin,-.18));
 P(5,3,14,4,c.hair);P(6,2,12,1,c.hair);P(5,6,2,4,c.hair);P(17,6,2,4,c.hair);P(7,3,5,1,sh(c.hair,.2));P(9,7,6,1,c.hair);
 P(8,9,3,1,sh(c.hair,-.2));P(13,9,3,1,sh(c.hair,-.2));
 P(9,10,2,2,'#1a100a');P(13,10,2,2,'#1a100a');P(9,10,1,1,'#ffffff');P(13,10,1,1,'#ffffff');
 P(7,13,2,1,'#e8907a');P(15,13,2,1,'#e8907a');P(11,12,2,1,sh(c.skin,-.2));
 if(c.beard){P(7,13,10,5,c.beard);P(8,18,8,1,c.beard);P(10,15,4,1,sh(c.beard,-.35));P(7,13,2,2,sh(c.beard,.1))}else P(10,15,4,1,'#a0503a');
 if(c.musL){P(9,14,2,1,c.musL);P(13,14,2,1,c.musL);P(8,15,1,4,c.musL);P(15,15,1,4,c.musL)}
 if(c.mus){P(8,14,8,1,c.mus);P(7,15,2,1,c.mus);P(15,15,2,1,c.mus)}
 if(c.ear){P(5,13,1,2,'#ffd040');P(18,13,1,2,'#ffd040')}
 if(c.goggles){P(5,4,14,2,'#5a5a60');P(7,3,4,3,'#a8c8d8');P(13,3,4,3,'#a8c8d8');P(8,3,1,1,'#ffffff')}
 const h=c.hat,t=c.hatT;
 if(t==='straw'){P(2,5,20,2,h);P(6,0,12,5,h);P(6,4,12,1,sh(h,-.35));P(7,1,4,1,sh(h,.25))}
 if(t==='cap'){P(5,1,14,5,h);P(6,1,5,1,sh(h,.2));P(4,5,16,1,sh(h,-.3))}
 if(t==='gorro'){P(5,2,14,4,h);P(7,1,10,1,h);P(5,5,14,1,'#b8343a');P(7,2,4,1,sh(h,.25));P(11,0,2,1,'#e04848')}
 if(t==='bandana'){P(5,2,14,4,h);P(18,4,3,4,h);P(8,3,2,1,sh(h,.3))}
 if(t==='captain'){P(4,0,16,5,h);P(4,4,16,1,'#ffd040');P(5,5,14,1,'#14141a');P(11,1,2,2,'#ffd040')}
 if(t==='scarf'){P(4,1,16,6,h);P(6,2,1,1,sh(h,.45));P(10,3,1,1,sh(h,.45));P(14,2,1,1,sh(h,.45));P(17,4,1,1,sh(h,.45))}
 if(c.flower)P(15,2,3,3,'#ff70b0')}
function portraitOf(key,c){const k='pt'+key;if(iconCache[k])return iconCache[k];const cv2=mk(24,24,1);paintPortrait(cv2.getContext('2d'),c);return iconCache[k]=outline(cv2,'#160d08').toDataURL()}
const portrait=ch=>portraitOf(ch.id,ch.c);
function drawBoat(g,sx,sy,b,face,ch,wcol){if(wcol)sy+=6;/* na água o casco afunda */const P=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(face<0?sx-x-w:sx+x,sy+y,w,h)};
 if(!wcol){g.fillStyle='rgba(6,20,36,.35)';g.fillRect(sx-16,sy+1,32,2)}
 P(-14,-8,28,2,sh(b.hull,-.45));
 P(-11,-9,22,2,sh(b.hull,.23));
 if(b.t===1){for(let x=-12;x<13;x+=4){P(x,-9,1,2,'#634633');P(x,-6,1,4,'#634633');}}
 else {P(-12,-10,2,3,'#473328');P(10,-10,2,3,'#473328');}
 let tip=null;if(ch){blitChar(g,charFrame(ch,false,F.st==='reel'?5:F.st!=='idle'?4:0,true),sx+(face<0?6:-6),sy+3,face);if(F.st!=='idle')tip=drawRod(g,sx+(face<0?6:-6),sy+3,face)}
 P(-15,-7,30,1,sh(b.hull,.4));
 for(let k=0;k<6;k++){const l=-15+k,r=15-k*2;P(l,-6+k,r-l,1,k===1?b.stripe:k===3?sh(b.hull,-.15):sh(b.hull,-k*.06))}
 P(-14,-6,1,4,sh(b.hull,.15));
 for(let x=-10;x<11;x+=5)P(x,-5,1,1,sh(b.stripe,.28));
 if(b.cabin){P(3,-14,8,7,'#e8e0d0');P(3,-15,8,1,'#6a2a2a');P(4,-13,5,3,'#435d63');P(4,-13,2,1,'#a8ced0');P(6,-13,1,3,'#745140');P(10,-14,1,7,'#b8b0a0')}
 if(b.sail){P(0,-30,1,23,'#4a2e16');for(let r=0;r<19;r++)P(1,-29+r,Math.floor(r*.7)+1,1,r%6===5?sh(b.sail,-.18):r<5?sh(b.sail,.18):b.sail)}
 if(b.id==='traineira')P(1,-32,5,2,'#ffc940');
 /* linha d'água: a parte de baixo do casco fica coberta pela água, com espuma nas pontas */
 if(wcol){const f=Math.floor(time*3)%2;g.globalAlpha=.9;P(-17,-4,34,5,wcol);g.globalAlpha=.55;P(-16,-4,32,1,sh(wcol,.35));P(-14,-2,28,1,sh(wcol,-.2));g.globalAlpha=1;
  P(-18-f,-4,4,1,'#ffffff');P(14+f,-4,4,1,'#ffffff');P(-21-f,-3,3,1,'#d6f0ff');P(18+f,-3,3,1,'#d6f0ff');P(-23,-2+f,2,1,'#b8e4f8');P(21,-1-f,2,1,'#b8e4f8');P(-6+f*2,-3,3,1,'#d6f0ff')}
 return tip}
// mini fonte 3x5
const MF={T:'111010010010010','0':'111101101101111','1':'010110010010111','2':'111001111100111','3':'111001111001111','4':'101101111001001','5':'111100111001111','6':'111100111101111','7':'111001001001001','8':'111101111101111','9':'111101111001111','!':'010010010000010','?':'111001011000010',X:'101101010101101'};
function mtext(s,x,y,col,ol){for(const pass of[0,1]){ctx.fillStyle=pass?col:(ol||'#0a1420');[...s].forEach((ch,i)=>{const m=MF[ch];if(!m)return;for(let k=0;k<15;k++)if(m[k]==='1'){const px=x+i*4+k%3,py=y+(k/3|0);if(pass)ctx.fillRect(px,py,1,1);else{ctx.fillRect(px+1,py,1,1);ctx.fillRect(px,py+1,1,1);ctx.fillRect(px+1,py+1,1,1)}}})}}
const GW=glow(40,'255,190,100'),GS=glow(10,'255,210,120'),GC=glow(18,'90,240,220'),GF=glow(4,'210,255,120');
