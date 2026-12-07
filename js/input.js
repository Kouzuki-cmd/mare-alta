/* Maré Alta · input.js */
// ---------- entrada
cv.addEventListener('contextmenu',e=>e.preventDefault());
let pid=null,downWater=false;
/* o mouse está mirando na água? (segurar o clique em terra não usa a vara: ao soltar, o pescador anda até lá) */
const aimWater=()=>{updMouseW();return WATER.has(at(Math.floor(mouse.wx),Math.floor(mouse.wy)))};
cv.addEventListener('pointerdown',e=>{if(!started||traveling||e.button>0||performance.now()-startT<300)return;if(DL.on)closeDialog();if(pid!==null&&pid!==e.pointerId)return;pid=e.pointerId;lastInput='mouse';try{cv.setPointerCapture(e.pointerId)}catch(_){}mouse.cx=e.clientX;mouse.cy=e.clientY;updMouseW();
 if(F.st==='bite'){startReel();if(F.st==='reel'){F.hold=true;pDown=true}return}if(F.st==='reel'){F.hold=true;pDown=true;return}
 if(F.st==='wait'&&F.spot&&F.timer<=BITE_BUF){bite();startReel();if(F.st==='reel'){F.hold=true;pDown=true}return}
 if(F.st==='wait'||F.st==='fly'){cancelLine('Você recolheu a linha.');return}
 if(F.st==='idle'){pDown=true;downT=performance.now();downWater=aimWater()}});
addEventListener('pointermove',e=>{mouse.cx=e.clientX;mouse.cy=e.clientY;if(F.st!=='charge'||e.pointerType!=='mouse'||Math.abs(e.movementX)+Math.abs(e.movementY)>2)lastInput='mouse'});
addEventListener('pointerup',e=>{if(pid!==null&&e.pointerId!==pid)return;pid=null;if(F.st==='reel'){F.hold=false;pDown=false;return}
 if(F.st==='charge'){if(lastInput==='mouse'&&!aimWater())cancelLine('Mire na água para arremessar.');else cast()}else if(pDown&&F.st==='idle'){updMouseW();path=findPath(P.x,P.y,mouse.wx,mouse.wy);pendAct=null;
  if(!P.boat){const id=npcAtScreen(mouse.cx/CSSK,mouse.cy/CSSK);if(id){const n=npcs.find(q=>q.b===id);pendAct=id;path=pathToNpc(n);if(path&&!path.length)path=null}}
  mark=pendAct?null:{x:mouse.wx,y:mouse.wy,t:time,ok:!!path}}pDown=false});
const CODEK={KeyW:'w',KeyA:'a',KeyS:'s',KeyD:'d',Space:' ',KeyE:'e'},keyOf=e=>CODEK[e.code]||(e.key||'').toLowerCase();/* o preenchimento automático manda tecla sem nome */
addEventListener('keydown',e=>{if(!started||traveling||e.ctrlKey||e.metaKey||e.altKey)return;/* atalhos do navegador (Ctrl+C...) não são do jogo */const k=keyOf(e);if(k===' '||'wasd'.includes(k)&&k.length===1||k.startsWith('arrow'))lastInput='kb';
 if((k===' '||k==='e')&&!curPanel)e.preventDefault();
 if(DL.on&&((k.length===1&&'wasd'.includes(k))||k.startsWith('arrow')))closeDialog();
 if(DL.on){const dc=DL.choices&&dlgOpts()[+k-1];if(dc)dlgChoice(dc[0]);else if(k==='escape')closeDialog();else if((k===' '||k==='e'||k==='enter')&&!e.repeat)dlgAdvance();return}
 if(k==='escape'){if(curPanel)closePanel();else if(F.st!=='idle')cancelLine();return}
 if(curPanel)return;
 if(k==='m'&&!e.repeat){openWorld();return}
 if(k===' '){if(e.repeat)return;if(F.st==='bite'){startReel();if(F.st==='reel')F.hold=true}else if(F.st==='reel')F.hold=true;else if(F.st==='idle')startCharge();else if(F.st==='wait'){if(F.spot&&F.timer<=BITE_BUF){bite();startReel();if(F.st==='reel')F.hold=true}else cancelLine('Você recolheu a linha.')}return}
 if(k==='e'){if(!e.repeat)interact();return}if(k==='i')openPanel('bolsa');if(k==='k')openPanel('destino');if(k==='c')openPanel('colecao');if(k==='j')openPanel('conquistas');if(k==='o')openPanel('ajustes');if(k==='h')openPanel('guia');
 if(k==='n'){S.opt.muted=!S.opt.muted;applyVol();save();toast(S.opt.muted?'Música desligada':'Música ligada')}
 keys.add(k)});
addEventListener('keyup',e=>{const k=keyOf(e);keys.delete(k);if(k===' '){if(F.st==='reel')F.hold=false;else if(F.st==='charge')cast()}});
let focused=true;
const wakeAudio=()=>{if(AC&&AC.state!=='running'&&!document.hidden)AC.resume().catch(()=>{})};addEventListener('pointerdown',wakeAudio);addEventListener('keydown',wakeAudio);
addEventListener('blur',()=>{if(started)save();focused=false;keys.clear();F.hold=false;pDown=false;if(F.st==='charge')cancelLine()});
addEventListener('focus',()=>{focused=true});
/* clicou ou digitou no jogo = está em foco, mesmo se o navegador não avisar */
for(const ev of['pointerdown','keydown'])addEventListener(ev,()=>{focused=true},true);
let customWasPlaying=false;
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(started)save();if(customAudio){customWasPlaying=!customAudio.paused;customAudio.pause()}if(AC)AC.suspend().catch(()=>{})}
 else{if(customAudio&&customWasPlaying)customAudio.play().catch(()=>{});if(AC)AC.resume().then(()=>{mus.next=AC.currentTime+.05}).catch(()=>{})}});
addEventListener('pointercancel',e=>{if(pid!==null&&e.pointerId!==pid)return;pid=null;if(F.st==='reel')F.hold=false;pDown=false;if(F.st==='charge')cancelLine()});

// ---------- interação
let curAct=null;
function pathToNpc(n){if(Math.hypot(n.x-P.x,n.y-P.y)<1.4)return[];const fx=Math.floor(n.x),fy=Math.floor(n.y);let best=null;
 for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const X=fx+dx,Y=fy+dy;if(!FOOT.has(at(X,Y))||solid.has(Y*N+X))continue;if(Math.hypot(X+.5-n.x,Y+.5-n.y)>1.45)continue;const p=findPath(P.x,P.y,X+.5,Y+.5);if(!p)continue;const e=p.length?p[p.length-1]:{x:P.x,y:P.y};if(Math.hypot(e.x-n.x,e.y-n.y)>1.5)continue;if(!best||p.length<best.length)best=p}
 return best||findPath(P.x,P.y,n.x,n.y)}
function npcAtScreen(ix,iy){let best=null,bd=1e9;
 for(const n of npcs){const p=iso(n.x,n.y),X=p.x+ox,Y=p.y+oy-TH;if(ix>=X-11&&ix<=X+11&&iy>=Y-28&&iy<=Y+4){const d=Math.hypot(ix-X,iy-(Y-12));if(d<bd){bd=d;best=n.b}}}
 if(best)return best;
 for(const b of buildings){if(!npcs.some(q=>q.b===b.id))continue;const p=iso(b.x+.5,b.y+.5),X=p.x+ox,Y=p.y+oy-TH;if(ix>=X-22&&ix<=X+22&&iy>=Y-50&&iy<=Y+6){const d=Math.hypot(ix-X,iy-(Y-22));if(d<bd){bd=d;best=b.id}}}
 return best}
function findAct(){const r=findAct0();if(!atDock())return r;const m='<span class="pk" data-k="m"><b>M</b> · Viajar</span>';if(!r)return{t:m,act:1,f:openWorld};return{...r,t:r.t+' · '+m}}
function findAct0(){
 if(!P.boat)for(const b of buildings){const n=npcs.find(q=>q.b===b.id);if(Math.hypot(n.x-P.x,n.y-P.y)<1.4||Math.hypot(b.x+.5-P.x,b.y+.5-P.y)<1.7)return{t:`<b>E</b> · Falar com ${NPCS[b.id].n}`,act:1,f:()=>openDialog(b.id)}}
 const tx=Math.floor(P.x),ty=Math.floor(P.y);let best=null,bd=9;
 for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const X=tx+dx,Y=ty+dy,d=Math.hypot(X+.5-P.x,Y+.5-P.y);if(d>1.6||d>=bd)continue;
  if(!P.boat&&SEA.has(at(X,Y))&&at(X,Y)!==T.ABYSS){best={X,Y};bd=d}else if(P.boat&&canFoot(X+.5,Y+.5)){best={X,Y};bd=d}}
 if(best&&!P.boat&&boat())return{t:`<b>E</b> · Embarcar (${boat().n})`,act:1,f:()=>{P.x=best.X+.5;P.y=best.Y+.5;P.boat=true;path=null;cancelLine();snd(220,.15,'sine',.06);splash(P.x,P.y,10,'#d8f0ff')}};
 if(best&&!P.boat&&!S.boats.length&&at(tx,ty)===T.DOCK)return{t:'Sem barco · fale com o <b>Capitão Silas</b>',f:()=>{}};
 if(best&&P.boat)return{t:'<b>E</b> · Desembarcar',act:1,f:()=>{P.x=best.X+.5;P.y=best.Y+.5;P.boat=false;P.bv=0;path=null;cancelLine();snd(200,.12,'sine',.05)}};
 return null}
function interact(){if(traveling)return;if(curAct&&F.st==='idle'&&!DL.on&&!curPanel)curAct.f()}
$('#prompt').addEventListener('click',e=>{if(e.target.closest('[data-k="m"]'))openWorld();else interact()});

