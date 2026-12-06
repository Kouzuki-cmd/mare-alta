/* Maré Alta · render.js */
// ---------- desenho
/* mar fundo e abismo: só os tiles visíveis, com ondinhas tiradas do hash do tile. Fora do mapa o mar continua */
function drawSea(){const d0=Math.floor((-ox-16)/16)-1,d1=Math.ceil((-ox+VW+16)/16)+1,s0=Math.floor((-oy-16)/8)-1,s1=Math.ceil((-oy+VH+8)/8);
 const waveTime=S.opt.calm?0:time;
 let lc='';const off=ZC.w.abismo?T.ABYSS:T.DEEP,wc={0:sh(BASE[0],.3),7:sh(BASE[7],.2)},hq=hi();
 for(let s=s0;s<=s1;s++)for(let d=d0;d<=d1;d++){if((s+d)&1)continue;const i=(s+d)/2,j=(s-d)/2,t=(i<0||j<0||i>=N||j>=N)?off:map[j*N+i];if(t!==T.DEEP&&t!==T.ABYSS)continue;
  const h=hash(i,j),WX=d*16,WY=s*8;ctx.drawImage(tileSpr[t][h&3],WX-16+ox,WY+oy);
  if((h>>>4&3)&&(hq||(h&64))){const p=(h>>>8&255)/40.6,a=Math.sin(waveTime*(.6+(h>>>16&15)/14)+p);if(a>0){const u=(h>>>20&255)/127.5-1,v=((h>>>28&15)/7.5-1)*(1-Math.abs(u));ctx.globalAlpha=a*.85;if(lc!==wc[t])ctx.fillStyle=lc=wc[t];ctx.fillRect(Math.round(WX+u*11+Math.sin(waveTime*.7+p)*3)+ox,Math.round(WY+8+v*5+Math.sin(waveTime*.45+p*1.7)*.8)+oy,2+(h>>>6&1)+(h>>>7&1),1);ctx.globalAlpha=1}}}}
function draw(){
 // câmera em sub-pixel (múltiplos de 1/SCALE = 1 pixel físico): rolagem suave e nítida
 {const sh=shk?rnd(-shk,shk):0,sv=shk?rnd(-shk,shk)*.6:0;ox=snap(VW/2-cam.x+sh);oy=snap(VH/2-cam.y+sv)}
 ctx.setTransform(SCALE,0,0,SCALE,0,0);ctx.imageSmoothingEnabled=false;ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
 const night=isNight(),dk=darkness();
 const waterTime=S.opt.calm?0:time;
 const vis=(px,py)=>px+ox>-40&&px+ox<VW+40&&py+oy>-80&&py+oy<VH+75;
 drawSea();
 const sx0=Math.floor(LX0-ox),sy0=Math.floor(LY0-oy),fx=sx0-(LX0-ox),fy=sy0-(LY0-oy);
 const blit=c=>{let sx=sx0,sy=sy0,w=VW+2,h=VH+2,dx=fx,dy=fy;if(sx<0){dx-=sx;w+=sx;sx=0}if(sy<0){dy-=sy;h+=sy;sy=0}w=Math.min(w,LW-sx);h=Math.min(h,LHh-sy);if(w>0&&h>0)ctx.drawImage(c,sx,sy,w,h,dx,dy,w,h)};
 blit(L_WATER);
 if(hi()&&!S.opt.calm){ctx.globalAlpha=.5-.5*Math.sin(time*1.3);blit(L_WB);ctx.globalAlpha=1}
 // daqui em diante desenho em coordenadas do mundo (presas à grade de pixels do mapa)
 ctx.save();ctx.translate(ox,oy);
 let lc='';const x0=-ox-8,x1=-ox+VW+8,y0=-oy-4,y1=-oy+VH+4,stp=hi()?1:2;
 for(let i=0;i<WAVES.length;i+=stp){const w=WAVES[i];if(w.x<x0||w.x>x1||w.y<y0||w.y>y1)continue;const a=Math.sin((S.opt.calm?0:time)*w.s+w.p);if(a<=0)continue;
  if(w.c!==lc){ctx.fillStyle=lc=w.c}ctx.globalAlpha=a*.85;ctx.fillRect(Math.round(w.x+Math.sin(waterTime*.7+w.p)*3),Math.round(w.y+Math.sin(waterTime*.45+w.p*1.7)*.8),w.l,1)}
 ctx.globalAlpha=1;
 for(const s of spots)drawSpot(s);
 ctx.restore();
 blit(L_LAND);
 const L=[];
 for(const o of objs){const p=iso(o.x+.5,o.y+.5);if(!vis(p.x,p.y))continue;L.push({d:o.x+o.y+1,f:()=>{const X=p.x+ox,Y=p.y+oy-TH;
  const phase=(o.x*.6+o.y*.32);
  if(o.k==='tree')drawPlant(ctx,treeSpr[o.v],X-11,Y-29,phase);else if(o.k==='pine')drawPlant(ctx,pineSpr[o.v],X-9,Y-32,phase);else if(o.k==='palm')drawPlant(ctx,palmSpr[o.v],X-11,Y-30,phase);
  else if(o.k==='barrel')ctx.drawImage(barrelSpr,X-5,Y-12);else if(o.k==='crate')ctx.drawImage(crateSpr,X-5,Y-10);else if(o.k==='farol')ctx.drawImage(night?lhNight:lhDay,X-12,Y-63);else if(o.k==='dead')ctx.drawImage(deadSpr[o.v],X-9,Y-26);else if(o.k==='lrock')ctx.drawImage(lrockSpr,X-8,Y-9);else ctx.drawImage((ZC.bio==='fogo'?ashRockSpr:rockSpr)[hash(o.x,o.y)%3],X-7,Y-8)}})}
 for(const b of buildings){const p=iso(b.x+.5,b.y+.5);if(!vis(p.x,p.y))continue;L.push({d:b.x+b.y+1,f:()=>ctx.drawImage(night?b.sprN:b.spr,p.x+ox-22,p.y+oy-TH-49)})}
 for(const l of lamps){const p=iso(l.x,l.y);if(!vis(p.x,p.y))continue;L.push({d:l.x+l.y,f:()=>ctx.drawImage(night?lampOn:lampOff,p.x+ox-4,p.y+oy-TH-25)})}
 const gift=npcs.length&&giftReady();
 for(const n of npcs){const p=iso(n.x,n.y);if(!vis(p.x,p.y))continue;L.push({d:n.x+n.y,f:()=>{const br=Math.sin(time*2+n.ph)>.6?1:0;blitChar(ctx,charFrame({id:'npc_'+n.b,c:NPCS[n.b].c},false,0,false),p.x+ox,p.y+oy-TH-br,n.face);if(gift&&n.b==='estaleiro'){const X=Math.round(p.x+ox),Y=Math.round(p.y+oy-TH-39-(S.opt.calm?0:Math.abs(Math.sin(time*3))*3));ctx.fillStyle='#2a160a';ctx.fillRect(X-2,Y-1,5,11);ctx.fillStyle='#ffcc4a';ctx.fillRect(X-1,Y,3,6);ctx.fillRect(X-1,Y+7,3,2)}}})}
 L.push({d:P.x+P.y,f:drawPlayer});bob=null;L.push({d:P.x+P.y+.01,f:drawLine});
 L.sort((a,b)=>a.d-b.d).forEach(o=>o.f());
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
const SPOTC=['','#b4b4b4','#c89a6a','#5ad83e','#4aa0ff','#ff4a4a','#ff9a2a','#ffe040','#ffffff'];
function drawSpot(s){const p=iso(s.x,s.y),cx=Math.round(p.x),cy=Math.round(p.y);if(cx+ox<-30||cx+ox>VW+30||cy+oy<-30||cy+oy>VH+30)return;
 for(const k of[0,.5]){const ph=(time*.55+k+s.ph)%1,r=2+ph*9;ctx.globalAlpha=(1-ph)*.75;ctx.fillStyle=s.tier===8?'#ffffff':'#e8f8ff';for(let a=0;a<28;a++){const an=a/28*6.283;ctx.fillRect(Math.round(cx+Math.cos(an)*r*2),Math.round(cy+Math.sin(an)*r),1,1)}}
 ctx.globalAlpha=.5;ctx.fillStyle=s.tier===8?'#ffffff':'#0a2a40';for(let i=0;i<3;i++){const an=time*(1.2+i*.3)+i*2.1+s.ph*6;ctx.fillRect(Math.round(cx+Math.cos(an)*7)-1,Math.round(cy+Math.sin(an)*3),3,1)}
 ctx.globalAlpha=1;ctx.fillStyle='#ffffff';for(let i=0;i<3;i++){const tt=time*.9+i*.37+s.ph,ph=tt%1,b=hash(i,Math.floor(tt))%13-6;ctx.globalAlpha=1-ph;ctx.fillRect(cx+b,Math.round(cy-ph*5),1,1)}ctx.globalAlpha=1;
}
function drawPlayer(){const p=iso(P.x,P.y);const X=snap(p.x)+ox,fishing=F.st!=='idle';
 if(P.boat){const Y=snap(p.y)+oy+(S.opt.calm?0:snap(Math.sin(time*2.2)));const t=drawBoat(ctx,X,Y,boat(),P.face,chr(),BASE[at(Math.floor(P.x),Math.floor(P.y))]);tip=t||{x:X,y:Y-14}}
 else{const Y=snap(p.y)+oy-TH;const fr=fishing?(F.st==='reel'?5:4):P.walk?1+Math.floor(P.walk*11)%3:0;
 const lift=!S.opt.calm&&(fr===1||fr===3)?1:0;
 blitChar(ctx,charFrame(chr(),P.up&&!fishing,fr,false),X,Y-lift,P.face);tip=fishing?drawRod(ctx,X,Y,P.face):{x:X,y:Y-14}}}
