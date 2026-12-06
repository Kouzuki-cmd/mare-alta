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
function spawnSpot(z){if(!ZC.w[z]||!TL[z]||!TL[z].length)return false;const L=Math.random()<.85?TL[z]:TF[z];
 for(let k=0;k<400;k++){const id=L[Math.random()*L.length|0],x=id%N,y=id/N|0;if(x<2||y<2||x>N-3||y>N-3)continue;
  if(z==='lago'&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>at(x+a,y+b)!==T.LAKE)&&k<200)continue;
  if(Math.abs(y-DY)<2&&x>=dockX0-1&&x<=dockEnd+2)continue;
  const px=x+.5,py=y+.5;if(spots.some(s=>Math.hypot(s.x-px,s.y-py)<(z==='lago'?2.5:5)))continue;
  const[a,b]=zt(z);let tier=rollTier(a,b,ZC.w[z].rar||.5,ZC.w[z].tw);
  if(tier>rod().t&&a<=rod().t&&fishableIn(z)<MIN_FISHABLE)tier=a+Math.floor(Math.random()*(Math.min(b,rod().t)-a+1));
  const m=3+(Math.random()*3|0);spots.push({x:px,y:py,z,tier,ch:m,max:m,ph:Math.random()});return true}return false}
/* tier do cardume por raridade: o tier mais baixo é o comum, cada tier acima é rar vezes mais raro */
function rollTier(a,b,rar,tw){let tot=0;const w=[];for(let t=a;t<=b;t++){const x=tw?tw[t-a]:rar**(t-a);w.push(x);tot+=x}let r=Math.random()*tot;for(let i=0;i<w.length;i++){r-=w[i];if(r<0)return a+i}return b}
const respawnQ=[];
function respawnAll(){listTiles();spots.length=0;respawnQ.length=0;for(const z in ZC.w)for(let i=0;i<ZC.w[z].q;i++)spawnSpot(z)}
respawnAll();
