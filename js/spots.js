/* Maré Alta · spots.js */
/* ---------- cardumes (cada zona tem suas águas, tiers e quantidade: ZC.w) */
const spots=[];
const MIN_FISHABLE=2;
const zt=z=>ZC.w[z]?ZC.w[z].t:[9,9];
function fishableIn(z){const t=rod().t;return spots.filter(s=>s.z===z&&s.tier<=t).length}
const zoneOpen=z=>!!ZC.w[z]&&zt(z)[0]<=rod().t;
function spawnSpot(z){if(!ZC.w[z])return false;const tt={lago:T.LAKE,costa:T.SHAL,mar:T.DEEP,abismo:T.ABYSS}[z];
 for(let k=0;k<400;k++){const x=Math.random()*N|0,y=Math.random()*N|0;if(at(x,y)!==tt)continue;if(x<2||y<2||x>N-3||y>N-3)continue;
  if(z==='lago'&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>at(x+a,y+b)!==T.LAKE)&&k<200)continue;
  if(Math.abs(y-DY)<2&&x>=dockX0-1&&x<=dockEnd+2)continue;
  const px=x+.5,py=y+.5;if(spots.some(s=>Math.hypot(s.x-px,s.y-py)<(z==='lago'?2.5:5)))continue;
  const[a,b]=zt(z);let tier=a+Math.floor(Math.random()**1.4*(b-a+1));
  if(tier>rod().t&&a<=rod().t&&fishableIn(z)<MIN_FISHABLE)tier=a+Math.floor(Math.random()*(Math.min(b,rod().t)-a+1));
  const m=3+(Math.random()*3|0);spots.push({x:px,y:py,z,tier,ch:m,max:m,ph:Math.random()});return true}return false}
const respawnQ=[];
function respawnAll(){spots.length=0;respawnQ.length=0;for(const z in ZC.w)for(let i=0;i<ZC.w[z].q;i++)spawnSpot(z)}
respawnAll();
