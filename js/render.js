/* Maré Alta · render.js */
// ---------- desenho
/* mar fundo e abismo: os tiles em volta da câmera ficam prontos numa tela guardada, refeita só quando a câmera
   anda SEAQ tiles. As ondinhas (tiradas do hash do tile) se mexem, então são desenhadas a cada quadro. Fora do mapa o mar continua */
const SEAQ=8,SEA0={c:null,map:null,d:0,s:0,w:0,h:0,n:0,W:[]};
function buildSea(d0,s0,nd,ns){const C=SEA0,w=nd*16+32,h=ns*8+16;if(!C.c)C.c=mk(w,h);else if(C.c.width!==w||C.c.height!==h){C.c.width=w;C.c.height=h}
 const g=C.c.getContext('2d');g.clearRect(0,0,w,h);C.map=map;C.d=d0;C.s=s0;C.w=nd;C.h=ns;C.n=0;C.W.length=0;
 const off=ZC.w.abismo?T.ABYSS:T.DEEP,wc={0:sh(BASE[0],.3),7:sh(BASE[7],.2)};
 for(let s=s0;s<=s0+ns;s++)for(let d=d0;d<=d0+nd;d++){if((s+d)&1)continue;const i=(s+d)/2,j=(s-d)/2,t=(i<0||j<0||i>=N||j>=N)?off:map[j*N+i];if(t!==T.DEEP&&t!==T.ABYSS)continue;
  const h=hash(i,j);C.n++;g.drawImage(tileSpr[t][h&3],(d-d0)*16,(s-s0)*8);
  if(h>>>4&3){const u=(h>>>20&255)/127.5-1,v=((h>>>28&15)/7.5-1)*(1-Math.abs(u));C.W.push({x:d*16+u*11,y:s*8+8+v*5,p:(h>>>8&255)/40.6,s:.6+(h>>>16&15)/14,l:2+(h>>>6&1)+(h>>>7&1),c:wc[t],lo:h&64})}}
 C.W.sort((a,b)=>a.c<b.c?-1:a.c>b.c?1:0)}
function drawSea(){const q=v=>Math.floor(v/SEAQ)*SEAQ,d0=q(Math.floor((-ox-16)/16)-1),s0=q(Math.floor((-oy-16)/8)-1),nd=Math.ceil(VW/16)+4+SEAQ,ns=Math.ceil(VH/8)+5+SEAQ,C=SEA0;
 if(C.map!==map||C.d!==d0||C.s!==s0||C.w!==nd||C.h!==ns)buildSea(d0,s0,nd,ns);
 if(!C.n)return;/* no meio da ilha não aparece mar fundo */
 ctx.drawImage(C.c,d0*16-16+ox,s0*8+oy);
 drawWaves(C.W,hi()?0:1)}
/* ondinhas visíveis de uma lista {x,y,p,s,l,c}. low=1 pula as que o modo Baixo não mostra */
function drawWaves(W,low){const wt=S.opt.calm?0:time,x0=-ox-8,x1=-ox+VW+8,y0=-oy-4,y1=-oy+VH+4;let lc='';
 for(let i=0;i<W.length;i++){const w=W[i];if(w.x<x0||w.x>x1||w.y<y0||w.y>y1||low&&!(w.lo===undefined?!(i&1):w.lo))continue;const a=Math.sin(wt*w.s+w.p);if(a<=0)continue;
  if(w.c!==lc)ctx.fillStyle=lc=w.c;ctx.globalAlpha=a*.85;ctx.fillRect(Math.round(w.x+Math.sin(wt*.7+w.p)*3)+ox,Math.round(w.y+Math.sin(wt*.45+w.p*1.7)*.8)+oy,w.l,1)}
 ctx.globalAlpha=1}
/* tudo que fica parado na ilha (mata, casas, lampiões), montado uma vez por ilha e já em ordem de profundidade */
let SCN=[],scnMap=null;
function buildScene(){scnMap=map;SCN=[];const add=(d,x,y,f)=>{const p=iso(x,y);SCN.push({d,x:p.x,y:p.y,f})},img=(c,dx,dy)=>(X,Y)=>ctx.drawImage(c,X-dx,Y-dy),two=(a,b,dx,dy)=>(X,Y)=>ctx.drawImage(isNight()?b:a,X-dx,Y-dy),
  K={barrel:()=>img(barrelSpr,5,12),crate:()=>img(crateSpr,5,10),farol:()=>two(lhDay,lhNight,12,63),dead:o=>img(deadSpr[o.v],9,26),lrock:()=>img(lrockSpr,8,9),rock:o=>img((ZC.bio==='fogo'?ashRockSpr:rockSpr)[hash(o.x,o.y)%3],7,8)},
  PL={tree:[treeSpr,11,29],pine:[pineSpr,9,32],palm:[palmSpr,11,30]};
 for(const o of objs){const q=PL[o.k],ph=o.x*.6+o.y*.32;add(o.x+o.y+1,o.x+.5,o.y+.5,q?(X,Y)=>drawPlant(ctx,q[0][o.v],X-q[1],Y-q[2],ph):(K[o.k]||K.rock)(o))}
 for(const b of buildings)add(b.x+b.y+1,b.x+.5,b.y+.5,two(b.spr,b.sprN,22,49));
 for(const l of lamps)add(l.x+l.y,l.x,l.y,two(lampOff,lampOn,4,25));
 SCN.sort((a,b)=>a.d-b.d)}
function draw(){
 // câmera em sub-pixel (múltiplos de 1/SCALE = 1 pixel físico): rolagem suave e nítida
 {const sh=shk?rnd(-shk,shk):0,sv=shk?rnd(-shk,shk)*.6:0;ox=snap(VW/2-cam.x+sh);oy=snap(VH/2-cam.y+sv)}
 ctx.setTransform(SCALE,0,0,SCALE,0,0);ctx.imageSmoothingEnabled=false;ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
 const dk=darkness();
 const vis=(px,py)=>px+ox>-40&&px+ox<VW+40&&py+oy>-80&&py+oy<VH+75;
 drawSea();
 const sx0=Math.floor(LX0-ox),sy0=Math.floor(LY0-oy),fx=sx0-(LX0-ox),fy=sy0-(LY0-oy);
 const blit=c=>{let sx=sx0,sy=sy0,w=VW+2,h=VH+2,dx=fx,dy=fy;if(sx<0){dx-=sx;w+=sx;sx=0}if(sy<0){dy-=sy;h+=sy;sy=0}w=Math.min(w,LW-sx);h=Math.min(h,LHh-sy);if(w>0&&h>0)ctx.drawImage(c,sx,sy,w,h,dx,dy,w,h)};
 blit(L_WATER);
 if(hi()&&!S.opt.calm){ctx.globalAlpha=.5-.5*Math.sin(time*1.3);blit(L_WB);ctx.globalAlpha=1}
 drawWaves(WAVES,hi()?0:1);
 // cardumes em coordenadas do mundo (presas à grade de pixels do mapa)
 ctx.save();ctx.translate(ox,oy);
 for(const s of spots)drawSpot(s);
 ctx.restore();
 blit(L_LAND);
 const L=[];if(scnMap!==map)buildScene();
 const gift=npcs.length&&giftReady();
 for(const n of npcs){const p=iso(n.x,n.y);if(!vis(p.x,p.y))continue;L.push({d:n.x+n.y,f:()=>{const br=Math.sin(time*2+n.ph)>.6?1:0;blitChar(ctx,charFrame({id:'npc_'+n.b,c:NPCS[n.b].c},false,0,false),p.x+ox,p.y+oy-TH-br,n.face);if(gift&&n.b==='estaleiro'){const X=Math.round(p.x+ox),Y=Math.round(p.y+oy-TH-39-(S.opt.calm?0:Math.abs(Math.sin(time*3))*3));ctx.fillStyle='#2a160a';ctx.fillRect(X-2,Y-1,5,11);ctx.fillStyle='#ffcc4a';ctx.fillRect(X-1,Y,3,6);ctx.fillRect(X-1,Y+7,3,2)}}})}
 L.push({d:P.x+P.y,f:drawPlayer});bob=null;L.push({d:P.x+P.y+.01,f:drawLine});
 L.sort((a,b)=>a.d-b.d);
 /* intercala quem se mexe com o cenário, que já está em ordem */
 let li=0;for(const o of SCN){if(!vis(o.x,o.y))continue;while(li<L.length&&L[li].d<o.d)L[li++].f();o.f(o.x+ox,o.y+oy-TH)}while(li<L.length)L[li++].f();
 for(const p of parts){ctx.globalAlpha=clamp(p.l*2,0,1)*(p.a||1);ctx.fillStyle=p.c;ctx.fillRect(Math.round(p.x)+ox,Math.round(p.y)+oy,p.s,p.s)}ctx.globalAlpha=1;drawMark();
 // Luz quente do fim de tarde, no alto à esquerda.
 const h=hour(),dusk=Math.max(0,1-Math.abs(h-18.05)/1.75);
 if(hi()&&dusk>0){
  const sunset=ctx.createLinearGradient(0,0,VW,VH);
  const sky=ZC.bio==='fogo'?'255,129,94':'255,182,99';
  sunset.addColorStop(0,'rgba('+sky+','+(dusk*.27)+')');
  sunset.addColorStop(.67,'rgba(231,112,65,'+(dusk*.075)+')');
  sunset.addColorStop(1,'rgba(137,79,109,0)');
  ctx.fillStyle=sunset;ctx.fillRect(0,0,VW,VH);
 }
 if(dk>0){
  ctx.globalCompositeOperation='multiply';const nk=(dk*200|0)+','+(dusk*100|0);if(nk!==nightKey){nightKey=nk;nightCol=`rgb(${255-dk*203+dusk*23|0},${255-dk*169-dusk*16|0},${255-dk*92-dusk*48|0})`}ctx.fillStyle=nightCol;ctx.fillRect(0,0,VW,VH);
  ctx.globalCompositeOperation='lighter';
  const G=(img,x,y,a)=>{if(x<-60||x>VW+60||y<-60||y>VH+60)return;ctx.globalAlpha=a;ctx.drawImage(img,snap(x-img.width/2),snap(y-img.height/2))};
  const pp=iso(P.x,P.y);G(GW,pp.x+ox,pp.y+oy-10,dk*.55);
  for(const l of lamps){const p=iso(l.x,l.y);G(GW,p.x+ox,p.y+oy-TH-20,dk*.9);G(GS,p.x+ox,p.y+oy-TH-20,dk)}
  for(const b of buildings){const p=iso(b.x+.5,b.y+.5);G(GS,p.x+ox+7,p.y+oy-TH-14,dk*.9);G(GW,p.x+ox+4,p.y+oy-TH-8,dk*.35)}
  if(LH0.x){const p=iso(LH0.x,LH0.y),X=p.x+ox,Y=p.y+oy-TH-49;G(GW,X,Y,dk*.9);
   const a=S.opt.calm?.6:time*.7;ctx.globalAlpha=dk*.16;ctx.fillStyle='#ffe0a0';for(const s of[0,Math.PI]){const dx=Math.cos(a+s),dy=Math.sin(a+s)*.5,nx=-dy,ny=dx;ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(X+dx*170+nx*22,Y+dy*170+ny*22);ctx.lineTo(X+dx*170-nx*22,Y+dy*170-ny*22);ctx.closePath();ctx.fill()}}
  for(const s of spots){const q=iso(s.x,s.y);G(GC,q.x+ox,q.y+oy,dk*.55)}
  if(ZC.bio==='fogo'&&hi())for(const o of objs){
   if(o.k!=='lrock')continue;
   const p=iso(o.x+.5,o.y+.5);
   if(vis(p.x,p.y))G(GS,p.x+ox,p.y+oy-TH-3,dk*.24);
  }
  if(hi()&&!S.opt.calm){const lc2=iso(LX,LY);for(const f of flies){const fx=lc2.x+ox+Math.cos(f.a+time*f.s)*f.r*16+Math.sin(time*1.3+f.p)*6,fy=lc2.y+oy+Math.sin(f.a+time*f.s)*f.r*8-6+Math.cos(time*.9+f.p)*4,b=.5+.5*Math.sin(time*3+f.p);G(GF,fx,fy,dk*b*1.2)}}
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}
 // por cima da noite: rótulos dos cardumes, boia e "!" sempre legíveis
 ctx.save();ctx.translate(ox,oy);for(const s of spots)spotLabel(s);ctx.restore();
 if(bob){ctx.fillStyle='#ff4030';ctx.fillRect(bob.x-1,bob.y-2,3,2);ctx.fillStyle='#fff';ctx.fillRect(bob.x-1,bob.y,3,1)}
 if(F.st==='bite'){const p=iso(P.x,P.y),bx=snap(p.x)+ox,by=snap(p.y)+oy-(P.boat?40:38)-(S.opt.calm?0:Math.floor(time*8)%2);if(CSSK<2){ctx.save();ctx.translate(bx,by+5);ctx.scale(2,2);mtext('!',-1,-5,'#ffe040');ctx.restore()}else mtext('!',bx-1,by,'#ffe040')}}
function drawMark(){if(!mark)return;const a=time-mark.t;if(a>.7||a<0){mark=null;return}const p=iso(mark.x,mark.y),land=!WATER.has(at(Math.floor(mark.x),Math.floor(mark.y))),X=snap(p.x)+ox,Y=snap(p.y)+oy-(land?TH:0);
 if(mark.ok){const r=2+a*6;ctx.globalAlpha=1-a/.7;ctx.fillStyle='#fff6c0';for(let k=0;k<16;k++){const an=k/16*6.283;ctx.fillRect(Math.round(X+Math.cos(an)*r*2),Math.round(Y+Math.sin(an)*r),1,1)}ctx.globalAlpha=1}else mtext('X',X-1,Y-3,'#ff6a5a')}
function whip(){const b=iso(F.tx,F.ty);for(let i=0;i<14;i++){const u=Math.random();parts.push({x:lerp(tip.x-ox,b.x,u),y:lerp(tip.y-oy,b.y,u),vx:rnd(-25,25),vy:rnd(-35,-5),g:80,l:rnd(.3,.6),c:'#ffffff',s:1})}}
function flash(){if(S.opt.calm)return;const d=$('#flash');d.classList.remove('go');void d.offsetWidth;d.classList.add('go')}
let bob=null,nightKey='',nightCol='';
function drawLine(){if(F.st==='idle'||F.st==='charge')return;const t=F.st==='fly'?F.t:1;const s0=tip,e=iso(F.tx,F.ty);let ex=e.x+ox,ey=e.y+oy;
 if(F.st==='fly'){ex=lerp(s0.x,ex,t);ey=lerp(s0.y,ey,t)-Math.sin(t*Math.PI)*24}
 let dip=0;if(F.st==='bite')dip=2+Math.round(Math.sin(time*30));if(F.st==='reel')dip=Math.round(Math.sin(time*14)*1.5);if(F.st==='wait')dip=Math.round(Math.sin(time*3)*.6);
 ctx.fillStyle='rgba(255,255,255,.75)';const sag=F.st==='reel'||F.st==='fly'?0:8;
 for(let k=0;k<=40;k++){const u=k/40,x=lerp(s0.x,ex,u),y=lerp(s0.y,ey+dip,u)+Math.sin(u*Math.PI)*sag;ctx.fillRect(snap(x),snap(y),1,1)}
 bob={x:snap(ex),y:snap(ey)+dip}}
function spotLabel(s){const p=iso(s.x,s.y),cx=Math.round(p.x),cy=Math.round(p.y);if(cx+ox<-30||cx+ox>VW+30||cy+oy<-30||cy+oy>VH+30)return;const ok=s.tier<=rod().t;
 const txt='T'+s.tier+(ok?'':'X'),x=cx-(ok?3:5),y=cy-14;
 mtext(txt,x,y,SPOTC[s.tier])}
/* cor do aviso de tier dos cardumes (o X indica que sua vara ainda não alcança) */
const SPOTC=TIERC;
/* anel que se abre na água: RINGN tamanhos prontos no lugar de 28 pontos por anel a cada quadro */
const RINGN=72,RINGS={};
function ring(i,col){const L=RINGS[col]||(RINGS[col]=[]);if(L[i])return L[i];const c=L[i]=mk(47,25),g=c.getContext('2d'),r=2+(i+.5)/RINGN*9;g.fillStyle=col;for(let a=0;a<28;a++){const an=a/28*6.283;g.fillRect(Math.round(23+Math.cos(an)*r*2),Math.round(12+Math.sin(an)*r),1,1)}return c}
function drawSpot(s){const p=iso(s.x,s.y),cx=Math.round(p.x),cy=Math.round(p.y);if(cx+ox<-30||cx+ox>VW+30||cy+oy<-30||cy+oy>VH+30)return;
 for(const k of[0,.5]){const ph=(time*.55+k+s.ph)%1;ctx.globalAlpha=(1-ph)*.75;ctx.drawImage(ring(ph*RINGN|0,s.tier===8?'#ffffff':'#e8f8ff'),cx-23,cy-12)}
 ctx.globalAlpha=.5;ctx.fillStyle=s.tier===8?'#ffffff':'#0a2a40';for(let i=0;i<3;i++){const an=time*(1.2+i*.3)+i*2.1+s.ph*6;ctx.fillRect(Math.round(cx+Math.cos(an)*7)-1,Math.round(cy+Math.sin(an)*3),3,1)}
 ctx.globalAlpha=1;ctx.fillStyle='#ffffff';for(let i=0;i<3;i++){const tt=time*.9+i*.37+s.ph,ph=tt%1,b=hash(i,Math.floor(tt))%13-6;ctx.globalAlpha=1-ph;ctx.fillRect(cx+b,Math.round(cy-ph*5),1,1)}ctx.globalAlpha=1;
}
function drawPlayer(){const p=iso(P.x,P.y);const X=snap(p.x)+ox,fishing=F.st!=='idle';
 if(P.boat){const Y=snap(p.y)+oy+(S.opt.calm?0:snap(Math.sin(time*2.2)));const t=drawBoat(ctx,X,Y,boat(),P.face,chrBag(),BASE[at(Math.floor(P.x),Math.floor(P.y))]);tip=t||{x:X,y:Y-14}}
 else{const Y=snap(p.y)+oy-TH;const fr=fishing?(F.st==='reel'?5:4):P.walk?1+Math.floor(P.walk*11)%3:0;
 const lift=!S.opt.calm&&(fr===1||fr===3)?1:0;
 blitChar(ctx,charFrame(chrBag(),P.up&&!fishing,fr,false),X,Y-lift,P.face);tip=fishing?drawRod(ctx,X,Y,P.face):{x:X,y:Y-14}}}
