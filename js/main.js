/* Maré Alta · main.js */
// ---------- loop
let started=false,last=performance.now(),slow=0,drawAcc=0,mmAcc=0,startT=0;
/* um erro num pedaço do quadro não pode congelar o jogo: registra uma vez e segue no próximo quadro */
const errSeen=new Set();
function guard(fn,arg,fix){try{fn(arg)}catch(e){const k=String(e&&e.stack||e);if(!errSeen.has(k)&&errSeen.size<50){errSeen.add(k);console.error('[Maré Alta]',e)}if(fix)try{fix()}catch(_){}}}
function loop(now){requestAnimationFrame(loop);const el=(now-last)/1000,dt=Math.min(.05,el);last=now;if(started&&focused)S.play+=Math.min(el,2);shk*=Math.exp(-dt*12);if(shk<.05)shk=0;
 if(hitStop>0)hitStop-=dt;else if(started&&!curPanel&&!DL.on&&!traveling&&(focused||F.st==='idle'))guard(update,dt,cancelLine);else{time+=dt;if(!started){const pi=iso(P.x,P.y);cam.x=pi.x;cam.y=pi.y}}
 guard(dlgTick,dt,closeDialog);if(!curPanel||(drawAcc+=dt)>=.1){drawAcc=0;guard(draw)}if((mmAcc+=dt)>=.04){mmAcc=0;guard(drawMM)}slow-=dt;if(slow<=0){slow=.3;guard(hudSlow);guard(tutShow)}}
if(matchMedia('(pointer:coarse)').matches&&!matchMedia('(any-pointer:fine)').matches)$('#pcnote').classList.remove('hide');
$('#nick').value=S.nick||'';$('#nick').addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter')$('#play').click()});
$('#play').onclick=()=>{if(started)return;startT=performance.now();const nv=$('#nick').value.trim().slice(0,16);if(nv)S.nick=nv;save();hud();$('#play').blur();started=true;$('#start').classList.add('hide');audioInit();setTrack(pickTrack());
 if(loadFailed)toast('Seu save estava danificado. Guardamos uma cópia de segurança e começamos um jogo novo.');
 if(S.newBag){delete S.newBag;save();toast(`Novidade: bolsas agora têm tier e peso! Você ganhou uma ${bagName(bagOn())} (T${bagOn().t}).`);toast('Um bolseiro chegou à vila. Aperte H e veja no Guia como funciona.')}
 if(!Object.keys(S.dex).length)toast('Siga o tutorial: pesque seu primeiro peixe num cardume T1!')};
if(!hi()){PXCAP=1600*900;resize()}
document.body.classList.toggle('calm',!!S.opt.calm);document.body.classList.toggle('cleanfont',S.opt.font!=='pixel');hud();requestAnimationFrame(loop);
setInterval(()=>{if(started&&focused)save()},5000);/* aba parada em segundo plano não salva por cima da que está em uso */
addEventListener('pagehide',()=>{if(started)save()});
// C6: outra aba salvou por cima: recarrega com o progresso mais novo em vez de apagar
// (só recarrega quando a pessoa volta pra esta aba, senão ela ficaria recarregando a cada salvamento da outra)
let stale=false;
addEventListener('storage',e=>{if(e.key!==KEY||!e.newValue||stale)return;stale=noSave=true;if(document.hasFocus())location.reload()});
addEventListener('focus',()=>{if(stale)location.reload()});
