/* Maré Alta · spots.js */
/* ---------- cardumes (cada zona tem suas águas, tiers e quantidade: ZC.w) */
const spots=[];
const MIN_FISHABLE=2;
const zt=z=>ZC.w[z]?ZC.w[z].t:[9,9];
function fishableIn(z){const t=rod().t;return spots.filter(s=>s.z===z&&s.tier<=t).length}
const zoneOpen=z=>!!ZC.w[z]&&zt(z)[0]<=rod().t;
const TL={},TF={};/* tiles de cada água onde pode nascer cardume: TL perto da ilha (raio r), TF no mapa todo */
/* tem chão livre a até 3 tiles? (a vara T1 alcança 3,8) */
function nearShore(x,y){for(let b=-3;b<=3;b++)for(let a=-3;a<=3;a++)if(a*a+b*b<=9&&FOOT.has(at(x+a,y+b))&&!solid.has((y+b)*N+x+a))return true;return false}
function listTiles(){for(const z in TL)delete TL[z];for(const z in TF)delete TF[z];const TT={lago:T.LAKE,costa:T.SHAL,mar:T.DEEP,abismo:T.ABYSS};for(const z in ZC.w){const r=ZC.w[z].r||1e9,L=TL[z]=[],A=TF[z]=[];for(let i=0;i<N*N;i++)if(map[i]===TT[z]&&(z!=='lago'||nearShore(i%N,i/N|0))){A.push(i);if(Math.hypot(i%N+.5-CX,(i/N|0)+.5-CY)<=r)L.push(i)}}}
/* tier do próximo cardume: primeiro repõe o que estiver abaixo do mínimo da água (min em ZONES), senão sorteia.
   Sem isso, quem pesca sempre o mesmo tier acabava com ele: cada um que sumia voltava como outro tier */
function nextTier(z){const w=ZC.w[z],[a,b]=w.t,t=rod().t;let best=0,bl=0;
 if(w.min)for(const k in w.min){const lack=1-spots.filter(s=>s.z===z&&s.tier===+k).length/w.min[k];if(lack>bl){bl=lack;best=+k}}
 const tier=best||rollTier(a,b,w.rar||.5,w.tw);
 return tier>t&&a<=t&&fishableIn(z)<MIN_FISHABLE?a+Math.floor(Math.random()*(Math.min(b,t)-a+1)):tier}
/* lugares onde cardumes acabaram há pouco: o próximo nasce longe deles */
const gone=[],GONE_D={lago:6,costa:14},HOME_R=32;
/* sorteia alguns lugares possíveis e fica com o mais afastado dos cardumes do mesmo tier, pra espalhar pela ilha.
   old = cardume que acabou (renascimento): evita o lugar antigo e não brota em cima do jogador */
function spawnSpot(z,old,t0){if(!ZC.w[z]||!TL[z]||!TL[z].length)return false;
 const L=Math.random()<.85?TL[z]:TF[z],tier=t0||nextTier(z),sep={lago:2.5,costa:3.5}[z]||5,far=GONE_D[z]||14,same=spots.filter(s=>s.z===z&&s.tier===tier);
 /* metade dos T2 da ilha inicial fica a uma caminhada curta da vila */
 const home=ZC.id==='anzol'&&z!=='mar'&&tier===2&&Math.random()<.5,dp=ZC.w[z].deep,coast=dp&&tier<dp;/* tiers baixos do mar ficam perto da ilha */let best=null,bs=-1,n=0;
 for(let k=0;k<400&&n<6;k++){if(best&&(k===130||k===250||k===360))break;/* só afrouxa as regras se ainda não achou lugar */
  const id=L[Math.random()*L.length|0],x=id%N,y=id/N|0;if(x<2||y<2||x>N-3||y>N-3)continue;
  if(z==='lago'&&k<250&&DIR4.some(([a,b])=>at(x+a,y+b)!==T.LAKE))continue;
  if(Math.abs(y-DY)<2&&x>=dockX0-1&&x<=dockEnd+2)continue;
  const px=x+.5,py=y+.5;if(coast&&k<250&&Math.hypot(px-CX,py-CY)>ZC.isle+20)continue;if(home&&k<130&&Math.hypot(px-VX-3,py-CY)>HOME_R)continue;
  if(old&&k<360&&(Math.hypot(px-P.x,py-P.y)<5||gone.some(g=>Math.hypot(g.x-px,g.y-py)<far)))continue;
  if(spots.some(s=>Math.hypot(s.x-px,s.y-py)<sep))continue;
  n++;let d=24;for(const s of same)d=Math.min(d,Math.hypot(s.x-px,s.y-py));d+=Math.random()*5;if(d>bs){bs=d;best={x:px,y:py}}}
 if(!best)return false;const m=3+(Math.random()*3|0);spots.push({...best,z,tier,ch:m,max:m,ph:Math.random()});return true}
/* tier do cardume por raridade: o tier mais baixo é o comum, cada tier acima é rar vezes mais raro */
function rollTier(a,b,rar,tw){let tot=0;const w=[];for(let t=a;t<=b;t++){const x=tw?tw[t-a]:rar**(t-a);w.push(x);tot+=x}let r=Math.random()*tot;for(let i=0;i<w.length;i++){r-=w[i];if(r<0)return a+i}return b}
const respawnQ=[];
/* ao chegar na ilha, as águas com mínimo garantido já nascem na proporção exata dos pesos (tw): i-ésimo cardume de q */
function evenTier(w,i){if(!w.min)return 0;let r=(i+.5)/w.q*w.tw.reduce((a,b)=>a+b),t=0;while(r>w.tw[t]&&t<w.tw.length-1)r-=w.tw[t++];return w.t[0]+t}
function respawnAll(){listTiles();spots.length=0;respawnQ.length=0;gone.length=0;for(const z in ZC.w)for(let i=0;i<ZC.w[z].q;i++)spawnSpot(z,false,evenTier(ZC.w[z],i))}
respawnAll();
