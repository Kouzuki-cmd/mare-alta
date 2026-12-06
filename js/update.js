/* Maré Alta · update.js */
// ---------- atualização
function update(dt){
 time+=dt;S.day=(S.day+dt/420)%1;
 if((time%5)<dt)ensureFishable();
 for(let i=respawnQ.length-1;i>=0;i--)if(time>respawnQ[i].t){if(spawnSpot(respawnQ[i].z))respawnQ.splice(i,1);else respawnQ[i].t=time+5}
 let mx=0,my=0;
 if(keys.has('w')||keys.has('arrowup')){mx-=1;my-=1}if(keys.has('s')||keys.has('arrowdown')){mx+=1;my+=1}
 if(keys.has('a')||keys.has('arrowleft')){mx-=1;my+=1}if(keys.has('d')||keys.has('arrowright')){mx+=1;my-=1}
 const busy=F.st==='charge'||F.st==='reel';
 if(mx||my){path=null;pendAct=null;if(F.st==='wait'||F.st==='fly'||F.st==='bite')cancelLine()}
 else if(path&&path.length&&!busy){const tg=path[0],dx=tg.x-P.x,dy=tg.y-P.y,d=Math.hypot(dx,dy);if(d<.08){path.shift();if(!path.length)path=null}else{mx=dx;my=dy;if(F.st!=='idle')cancelLine()}}
 if((mx||my)&&!busy){const L=Math.hypot(mx,my),sp=P.boat?boat().v*(1+cb('boat')):2.8;if(P.boat)P.bv=Math.min(sp,(P.bv||0)+sp*BOAT_ACCEL*dt);let step=(P.boat?P.bv:sp)*dt;if(path)step=Math.min(step,L);const vx=mx/L*step,vy=my/L*step;
  const ok=P.boat?canBoat:canFoot;let moved=false;
  if(ok(P.x+vx,P.y+vy)){P.x+=vx;P.y+=vy;moved=true}else{if(ok(P.x+vx,P.y)){P.x+=vx;moved=true}if(ok(P.x,P.y+vy)){P.y+=vy;moved=true}}
  if(!moved)path=null;{const w0=P.walk;P.walk+=dt;if(!P.boat&&AC&&Math.floor(w0*3.5)!==Math.floor(P.walk*3.5))try{noise(AC.currentTime,.04,.02,gS,1800,'bandpass')}catch(e){}}const sdx=vx-vy;if(Math.abs(sdx)>1e-4)P.face=sdx>0?1:-1;P.up=(vx+vy)<-1e-4;
  if(P.boat&&Math.random()<dt*8){const p=iso(P.x,P.y);parts.push({x:p.x-P.face*14,y:p.y,vx:-P.face*8,vy:-5,g:10,l:.5,c:'#cfeaff',s:1})}}
 else{P.walk=0;P.bv=0}
 if(pDown&&F.st==='idle'&&!noCharge&&performance.now()-downT>180){startCharge();if(F.st==='charge')F.pow=.18/1.4}
 if(F.st==='charge'){F.pow=Math.min(1,F.pow+dt/1.4);{const q=Math.floor(F.pow*4+1e-9);if(q>F.q){F.q=q;if(q>=4)snd(1320,.08,'square',.04);else snd(330+q*110,.05,'triangle',.035)}}EL.chargef.style.width=F.pow*100+'%';updMouseW();const tg=lastInput==='kb'?kbAim():{x:mouse.wx,y:mouse.wy},sdx=(tg.x-P.x)-(tg.y-P.y);if(Math.abs(sdx)>.05)P.face=sdx>0?1:-1}
 else if(F.st==='fly'){F.t+=dt/.45;if(F.t>=1)landBobber()}
 else if(F.st==='wait'){F.timer-=dt;if(F.timer<=0){if(F.spot)bite();else{if(Math.random()<.4){F.st='idle';giveCatch(SP[F.zone==='lago'?'bota':Math.random()<.65?'alga':'bota'],.4,F.zone)}else cancelLine('Nada beliscou... procure os cardumes borbulhando na água.')}}}
 else if(F.st==='bite'){F.timer-=dt;if(F.timer<=0)cancelLine('O peixe soltou a isca! Clique mais rápido no "!".')}
 else if(F.st==='reel'){
  // entrada suavizada: a boia ganha embalo aos poucos e tem velocidade máxima
  // o peixe dá puxões aleatórios; segurar puxa a boia pra direita, soltar deixa ela voltar
  F.tugT-=dt;if(F.tugT<=0){F.tug=rnd(-1,1)*F.tugMax;if(F.fish.r>=3&&Math.random()<.3)F.tug*=1.5;F.tug=clamp(F.tug,-1.6,1.6);F.tugT=Math.max(.35,rnd(.5,1.6)-F.fish.r*.12)}
  F.inp=lerp(F.inp,F.hold?1:-1,1-Math.exp(-dt*12));F.v+=(F.inp*2.3+F.tug)*dt;F.v*=Math.pow(.25,dt);F.v=clamp(F.v,-.85,.85);F.fl+=F.v*dt;
  if(F.fl<0){F.fl=0;F.v=Math.max(0,F.v)}if(F.fl>1){F.fl=1;F.v=Math.min(0,F.v)}
  const off=Math.abs(F.fl-.5),zone=off<=F.zw/2?0:off<=Math.min(.46,F.zw/2+F.yw)?1:2;
  if(zone===0){F.prog+=F.gain*dt;F.red=Math.max(0,F.red-dt*2)}else if(zone===1){F.prog-=F.loss*.6*dt;F.red=Math.max(0,F.red-dt)}else{F.prog-=F.loss*dt;F.red+=dt;addShake(.8)}
  if(zone!==F.zj){const pz=F.zj;F.zj=zone;const st=EL.rstat;st.textContent=['No verde! Puxando...','Cuidado! Volte pro verde','VERMELHO! A linha vai arrebentar!'][zone];st.style.color=['#7fe07f','#ffd84a','#ff6a5a'][zone];EL.rbar.classList.toggle('danger',zone===2);EL.rfloat.dataset.z=zone;if(zone===2)snd(160,.08,'square',.05);else if(zone===1)snd(260,.05,'triangle',.035);else if(pz>0)snd(620,.05,'sine',.03)}
  EL.rfloat.style.left=F.fl*100+'%';EL.rprogf.style.width=clamp(F.prog,0,1)*100+'%';
  if(Math.random()<dt*6)splash(F.tx+rnd(-.2,.2),F.ty+rnd(-.2,.2),1,'#ffffff');
  if(F.prog>=1){hitStop=HITSTOP;$('#reel').classList.add('hide');const f=F.fish,s=F.spot;F.st='idle';F.hold=false;pDown=false;giveCatch(f,f.k0+(f.k1-f.k0)*Math.random()**2,s.z);if(spots.includes(s))useSpot(s);F.spot=null}
  else if(F.prog<=0||F.red>.6){cancelLine(F.fish.r>=2?`A linha arrebentou... era um peixe ${RAR[F.fish.r].n.toLowerCase()}!`:'A linha arrebentou e o peixe escapou!');snd(120,.25,'sawtooth',.05);addShake(3);hitStop=HITSTOP;whip()}}
 // fumaça das chaminés
 if(hi())for(const b of buildings){if(b.id==='mercado')continue;if(Math.random()<dt*2){const p=iso(b.x+.5,b.y+.5);parts.push({x:p.x+8+rnd(-1,1),y:p.y-TH-39,vx:rnd(2,6),vy:rnd(-9,-5),g:-1,l:rnd(1.5,2.6),c:'#b8b0a6',s:2,a:.45})}}
 for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.l-=dt;if(p.l<=0){parts.splice(i,1);continue}p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}
 if(parts.length>180)parts.splice(0,parts.length-180);
 // NPCs olham para o jogador
 for(const n of npcs){const dx=(P.x-n.x)-(P.y-n.y);if(Math.abs(dx)>.2)n.face=dx>0?1:-1}
 const pi=iso(P.x,P.y);{const kc=1-Math.exp(-dt*CAM_LERP),ct=camTarget(pi);cam.x=lerp(cam.x,ct.x,kc);cam.y=lerp(cam.y,ct.y,kc)}
 if(pendAct&&F.st==='idle'&&!P.boat&&!DL.on){const n=npcs.find(q=>q.b===pendAct),b=buildings.find(q=>q.id===pendAct);if(n&&(Math.hypot(n.x-P.x,n.y-P.y)<1.6||(b&&Math.hypot(b.x+.5-P.x,b.y+.5-P.y)<1.9))){pendAct=null;path=null;openDialog(n.b)}else if(!path)pendAct=null}
 const a=F.st==='idle'?findAct():null;curAct=a;const pr=EL.prompt;
 if(a){if(a.t!==prT){prT=a.t;pr.innerHTML=COARSE?a.t.replace('<b>E</b> ·','<b>Toque</b> ·'):a.t;pr.classList.toggle('noact',!a.act)}pr.classList.remove('hide');pr.style.left=(snap(pi.x)+ox)*CSSK+'px';pr.style.top=(snap(pi.y)+oy-34)*CSSK+'px'}else pr.classList.add('hide')}

