/* Maré Alta · fishing.js */
// ---------- pesca
const F={st:'idle',pow:0,t:0,tx:0,ty:0,timer:0,spot:null,fish:null,zone:null,fl:.5,v:0,inp:-1,zc:.5,zt:.5,zw:.25,zs:.3,zj:0,prog:.3,gain:.3,loss:.2,hold:false};
let tip={x:0,y:0},pDown=false,downT=0,pendAct=null;

const EL={rfloat:$('#rfloat'),rprogf:$('#rprogf'),chargef:$('#chargef'),rstat:$('#rstat'),rbar:$('#rbar'),prompt:$('#prompt')};let prT='';
function cancelLine(msg){if(msg)toast(msg);F.st='idle';F.hold=false;pDown=false;F.spot=null;$('#reel').classList.add('hide');$('#charge').classList.add('hide')}
function luckFor(z){let L=rodStats(rod()).luck+cb('luck')+specLv(S.spec[z]||0)*.006+(boat()&&P.boat?boat().luck||0:0);if(z==='mar'||z==='abismo')L+=cb('luckSea');if(isNight())L+=.15;return L}
function rollFish(spot){
 if(Math.random()<.1)return SP[Math.random()<.08?'garrafa':spot.z==='lago'?'bota':(Math.random()<.6?'alga':'bota')];
 /* no Mar Aberto, cardume T4+ não dá os peixes miúdos dos cardumes T1–T3 */const dp=ZC.w[spot.z].deep,lo=dp&&spot.tier>=dp?Math.max(dp,spot.tier-2):spot.tier-2;
 const L=luckFor(spot.z),w=[60,25*(1+L*.5),10*(1+L),4*(1+L*1.5),1*(1+L*2)];
 let sum=w.reduce((a,b)=>a+b),r=Math.random()*sum,rar=0;for(;rar<4;rar++){r-=w[rar];if(r<0)break}
 for(let rr=rar;rr>=0;rr--){const c=FISH.filter(f=>f.bio===ZC.bio&&f.z===spot.z&&f.r===rr&&f.t<=spot.tier&&f.t>=lo);if(c.length)return pick(c)}
 // se a raridade sorteada não existe nesse tier, cai para o peixe MAIS COMUM disponível (nunca para um aleatório)
 let c=FISH.filter(f=>f.bio===ZC.bio&&f.z===spot.z&&f.t<=spot.tier&&f.t>=lo);if(!c.length)c=FISH.filter(f=>f.bio===ZC.bio&&f.z===spot.z&&f.t<=spot.tier);if(!c.length)c=FISH.filter(f=>f.bio===ZC.bio&&f.z===spot.z);if(!c.length)c=FISH.filter(f=>f.z===spot.z);
 const m=Math.min(...c.map(f=>f.r));return pick(c.filter(f=>f.r===m))}
const fullMsg=()=>(bagFull()==='kg'?'Bolsa no limite de peso! ':'Bolsa sem espaço! ')+(ZC.id==='anzol'?'Venda seus peixes no Mercado.':'No cais, aperte M e volte à Ilha do Anzol para vender.');
function startCharge(){if(F.st!=='idle')return;if(bagFull()){pDown=false;if(time-lastWarn>2){errSfx();toast(fullMsg());lastWarn=time}return}F.st='charge';F.pow=0;F.q=0;path=null;$('#charge').classList.remove('hide')}
function cast(){$('#charge').classList.add('hide');updMouseW();const st=rodStats(rod()),tg=lastInput==='kb'?kbAim():{x:mouse.wx,y:mouse.wy};let dx=tg.x-P.x,dy=tg.y-P.y;const L=Math.hypot(dx,dy)||1;
 const dist=clamp(F.pow*st.range,.8,st.range);F.tx=P.x+dx/L*dist;F.ty=P.y+dy/L*dist;const sdx=dx-dy;if(Math.abs(sdx)>.05)P.face=sdx>0?1:-1;P.up=(dx+dy)<0;
 F.st='fly';F.t=0;snd(300,.12,'triangle',.05)}
function landBobber(){const t=at(Math.floor(F.tx),Math.floor(F.ty));
 if(!WATER.has(t)){cancelLine('A isca caiu em terra firme.');return}
 splash(F.tx,F.ty,8,'#d8f0ff');snd(180,.1,'sine',.06);
 F.zone=zoneAt(F.tx,F.ty);F.spot=spots.find(s=>Math.hypot(s.x-F.tx,s.y-F.ty)<1.4)||null;
 if(F.zone==='mar'&&!P.boat){cancelLine('O Mar Aberto só se pesca de barco! Consiga a Jangada com o Capitão Silas.');return}
 if(F.zone==='abismo'&&!(P.boat&&canAbyss(boat()))){cancelLine(`O Abismo Azul só se pesca a bordo de um ${boatCls(ABYSS_CLS).n} ou melhor.`);return}
 if(F.spot&&F.spot.tier>rod().t){cancelLine(`Cardume T${F.spot.tier}: sua vara T${rod().t} não aguenta. Compre uma vara melhor!`);return}
 F.st='wait';F.timer=rnd(1.6,4.4)*rodStats(rod()).bite*(1-cb('bite'))}
function bite(){F.st='bite';F.timer=(1.25+cb('bite')*.5)*(S.opt.easy?2.5:1);duck();if(AC){const t0=AC.currentTime;tone(880,t0,.08,'square',.06,gS,{pl:1});tone(1100,t0+.09,.08,'square',.06,gS,{pl:1})}splash(F.tx,F.ty,6,'#ffffff')}
/* dificuldade do cabo de guerra. k é o reforço: forte nos peixes comuns de tier baixo e menor nos raros e de tier alto, que já são difíceis.
   zw = faixa verde, yw = amarela, tug = força dos puxões, gain/loss = quanto a barra sobe e desce por segundo */
function reelStats(f,z,first){const k=first?0:Math.max(0,1-f.r*.3)*(1-(f.t-1)*.09);
 return{zw:clamp(.3+rodStats(rod()).zone+cb('zone')+specLv(S.spec[z]||0)*.0012-f.r*.026-f.t*.006-.04*k,.12,.56),yw:clamp(.2-f.r*.01,.1,.2),
  tug:(.55+f.t*.07+f.r*.18+.28*k)*(first?.6:1),gain:Math.max(f.r>=3?.2:.16,.34-f.t*.012-f.r*.014-.06*k),loss:.12+f.r*.02+.05*k}}
function startReel(){const s=F.spot;const f=rollFish(s);
 if(f.junk){F.st='idle';giveCatch(f,rnd(f.k0,f.k1),s.z);useSpot(s);return}
 F.fish=f;F.st='reel';F.fl=.5;F.v=0;F.inp=0;F.prog=.25;F.hold=false;F.red=0;F.tug=0;F.tugT=.6;F.zj=-1;$('#rbar').classList.remove('danger');
 // cabo de guerra mais calmo e menos sensível
 // faixa verde no centro (cresce com vara/pescador/especialização), amarela nas beiradas, vermelha nas pontas
 const q=reelStats(f,s.z,!FISH.some(x=>S.dex[x.id]));/* só o primeiro peixe da vida é mais fraco */F.zw=q.zw;F.yw=q.yw;F.tugMax=q.tug;F.gain=q.gain;F.loss=q.loss;
 const g0=50-F.zw*50,y0=Math.max(4,g0-F.yw*100);
 $('#rbar').style.background=`linear-gradient(90deg,#b8322a 0 ${y0}%,#d8a828 ${y0}% ${g0}%,#3f9a4a ${g0}% ${100-g0}%,#d8a828 ${100-g0}% ${100-y0}%,#b8322a ${100-y0}% 100%)`;
 $('#rzone').style.left=g0+'%';$('#rzone').style.width=(100-2*g0)+'%';$('#rredL').style.cssText=`left:0;width:${y0}%`;$('#rredR').style.cssText=`right:0;width:${y0}%`;EL.rfloat.dataset.z=0;
 $('#rtitle').textContent=f.r>=3?'Algo ENORME fisgou!':f.r>=2?'Sinto algo raro...':'Fisgou!';
 $('#rhint2').textContent='T'+f.t;$('#rhint2').style.color=TIERC[f.t];
 $('#reel').classList.remove('hide');snd(520,.1,'square',.06)}
function useSpot(s){s.ch--;if(s.ch<=0){spots.splice(spots.indexOf(s),1);gone.push({x:s.x,y:s.y});if(gone.length>4)gone.shift();const shore=s.z==='lago'||s.z==='costa';respawnQ.push({z:s.z,t:time+(zoneOpen(s.z)&&fishableIn(s.z)<MIN_FISHABLE?6+Math.random()*4:shore?12+Math.random()*10:20+Math.random()*15)})}}
function ensureFishable(){const t=rod().t;for(const z in ZC.w){if(!zoneOpen(z)||fishableIn(z)>=MIN_FISHABLE)continue;const[a,b]=zt(z);const c=spots.filter(s=>s.z===z&&s.tier>t&&s!==F.spot).sort((p,q)=>Math.hypot(p.x-P.x,p.y-P.y)-Math.hypot(q.x-P.x,q.y-P.y));const sp=c.find(s=>Math.hypot(s.x-P.x,s.y-P.y)>=20)||c[c.length-1];if(sp)sp.tier=a+Math.floor(Math.random()*(Math.min(b,t)-a+1))}}
let catchTimer=null,tutT=0;
function giveCatch(f,kg,z){
 if(bagFull()){toast(fullMsg());return}
 kg=Math.round(kg*100)/100;{const it={s:f.id,kg};it.v=fishValue(it);S.bag.push(it)}if(!f.junk&&S.tut<4)tutT=setTimeout(tutDone,1200);
 const d=S.dex[f.id]||(S.dex[f.id]={n:0,best:0});const isNew=d.n===0,rec=d.n>0&&kg>d.best;d.n++;d.best=Math.max(d.best,kg);
 let fame=0;
 if(!f.junk){const prevT=tierOf(S.fame),prevL=level(S.fame);fame=Math.round(TIERF[f.t]*Math.pow(RARM[f.r],.8)*(1+cb('fame')));S.fame+=fame;
  const sx=fame*(1+(z==='lago'?cb('specLago'):0));const pl=specLv(S.spec[z]);S.spec[z]+=sx;
  if(specLv(S.spec[z])>pl)toast(`Especialização ${(ZC.w[z]||ZINFO[z]).n} subiu para Nv ${specLv(S.spec[z])}!`);
  if(level(S.fame)>prevL){toast(`Nível de Pescador ${level(S.fame)}!`);setTimeout(fanfare,450)}
  if(tierOf(S.fame)>prevT)toast(`Destino desbloqueado: Pescador ${TIERN[tierOf(S.fame)]} (T${tierOf(S.fame)})! Novas varas na Elara e bolsas no Tião.`)}
 if(f.id==='garrafa')toast('Há um mapa rabiscado dentro... vale uma boa grana no Mercado!');
 const c=$('#catch');const col=f.junk?'#bbb':RAR[f.r].c;
 c.innerHTML=`<img src="${fishIcon(f)}" alt="${f.n}" style="filter:drop-shadow(0 0 4px ${col})"><div><b style="color:${col}">${f.n}</b><small>${f.junk?'Tralha':RAR[f.r].n+' · T'+f.t} · ${kgf(kg)}${rec&&!f.junk?' · recorde!':''}</small><small>${fame?'+'+fmt(fame)+' fama':''}${isNew&&!f.junk?' · Novo na coleção!':''}</small></div>`;
 c.classList.remove('hide');c.style.animation='none';void c.offsetWidth;c.style.animation='';clearTimeout(catchTimer);catchTimer=setTimeout(()=>c.classList.add('hide'),3200);
 if(!f.junk&&f.r>=3){sparkle(P.x,P.y,30,RAR[f.r].c);addShake(2);if(f.r>=4)flash()}catchSfx(f,isNew);
 if(!bagFull()&&(S.bag.length>=bagCap()*.8||bagKg()>=bagCapKg()*.8))tipOnce('bolsa','Sua bolsa está quase cheia! Ela tem limite de espaços e de quilos. Venda no Mercado ou compre uma maior com o Tião.');
 hud();save()}

