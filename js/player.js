/* Maré Alta · player.js */
// ---------- jogador e câmera
const P={x:ZC.id==='anzol'?VX+3.5:dockX0+1.5,y:ZC.id==='anzol'?CY+.5:DY+.5,face:1,up:false,walk:0,boat:false};
const cam={x:0,y:0},CAM_LERP=7;let camLead=0;
const CAM_CAST_LEAD=.35,BITE_BUF=.15,HITSTOP=.06,BOAT_ACCEL=3;let shk=0,hitStop=0,mark=null;const MOTION=()=>S.opt.calm?0:S.opt.shake;function addShake(a){shk=Math.max(shk,a*MOTION())}
function camTarget(pi){if(F.st==='idle'||F.st==='charge')return pi;const b=iso(F.tx,F.ty);return{x:pi.x+(b.x-pi.x)*CAM_CAST_LEAD,y:pi.y+(b.y-pi.y)*CAM_CAST_LEAD}}const iso=(x,y)=>({x:(x-y)*16,y:(x+y)*8});
{const p=iso(P.x,P.y);cam.x=p.x;cam.y=p.y}
let ox=0,oy=0,time=0;
const keys=new Set();let path=null;
const mouse={cx:0,cy:0,wx:0,wy:0};let lastInput='mouse';
// mira do teclado: cardume pescável mais próximo no alcance; se não houver, para onde o boneco olha
function kbAim(){const R0=rodStats(rod()).range+1;let best=null,bd=1e9;for(const s of spots){if(s.tier>rod().t)continue;const d=Math.hypot(s.x-P.x,s.y-P.y);if(d<R0&&d<bd){bd=d;best=s}}
 if(best)return{x:best.x,y:best.y};const sx=P.face,sy=P.up?-1:1;return{x:P.x+(sx+sy)*2,y:P.y+(sy-sx)*2}}
function updMouseW(){const ix=mouse.cx/CSSK-ox,iy=mouse.cy/CSSK-oy;mouse.wx=(ix/16+iy/8)/2;mouse.wy=(iy/8-ix/16)/2;
 if(FOOT.has(at(Math.floor(mouse.wx),Math.floor(mouse.wy)))){const iy2=iy+TH;mouse.wx=(ix/16+iy2/8)/2;mouse.wy=(iy2/8-ix/16)/2}}/* a terra é desenhada TH px acima */
function canFoot0(x,y){const tx=Math.floor(x),ty=Math.floor(y);return FOOT.has(at(tx,ty))&&!solid.has(ty*N+tx)}
const okR=(f,x,y,r)=>f(x-r,y-r)&&f(x+r,y-r)&&f(x-r,y+r)&&f(x+r,y+r);
const FOOT_R=.2,BOAT_R=.3;
const canFoot=(x,y)=>okR(canFoot0,x,y,FOOT_R);
let lastWarn=0;
function boatTile(tx,ty){const t=at(tx,ty);return SEA.has(t)&&tx>0&&ty>0&&tx<N-1&&ty<N-1&&(t!==T.ABYSS||canAbyss(boat()))}
const canBoat=(x,y)=>okR(canBoat0,x,y,BOAT_R);
function canBoat0(x,y){const tx=Math.floor(x),ty=Math.floor(y),t=at(tx,ty);if(x<.5||y<.5||x>N-.5||y>N-.5)return false;if(!SEA.has(t))return false;
 if(t===T.ABYSS&&!canAbyss(boat())){if(time-lastWarn>3){toast(`Ondas bravas! Só um ${boatCls(ABYSS_CLS).n} ou melhor enfrenta o Abismo.`);lastWarn=time}return false}return true}
// fila de prioridade (heap binário) para o A*
class Heap{constructor(){this.a=[]}get size(){return this.a.length}
 push(v){const a=this.a;a.push(v);let i=a.length-1;while(i>0){const p=(i-1)>>1;if(a[p][3]<=a[i][3])break;[a[p],a[i]]=[a[i],a[p]];i=p}}
 pop(){const a=this.a,top=a[0],last=a.pop();if(a.length){a[0]=last;let i=0;for(;;){const l=2*i+1,r=l+1;let m=i;if(l<a.length&&a[l][3]<a[m][3])m=l;if(r<a.length&&a[r][3]<a[m][3])m=r;if(m===i)break;[a[m],a[i]]=[a[i],a[m]];i=m}}return top}}
// caminho inteligente (A*) para o clique-pra-andar
/* custo e origem de cada tile ficam em vetores reaproveitados; pfS diz em qual busca o valor foi escrito */
const DIR8=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];let pfC=new Float64Array(0),pfP,pfS,pfN=0;
function findPath(sx,sy,gx,gy){const ok=P.boat?boatTile:(x,y)=>FOOT.has(at(x,y))&&!solid.has(y*N+x);
 const s=[Math.floor(sx),Math.floor(sy)];let g=[Math.floor(gx),Math.floor(gy)];
 if(!ok(g[0],g[1])){let bd=1e9,bg=null;for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++){const X=g[0]+dx,Y=g[1]+dy;if(ok(X,Y)){const d=Math.hypot(dx,dy)+Math.hypot(X-s[0],Y-s[1])*.05;if(d<bd){bd=d;bg=[X,Y]}}}if(!bg)return null;g=bg}
 if(pfC.length!==N*N){pfC=new Float64Array(N*N);pfP=new Int32Array(N*N);pfS=new Int32Array(N*N);pfN=0}pfN++;
 const open=new Heap(),k0=s[1]*N+s[0];pfC[k0]=0;pfP[k0]=-1;pfS[k0]=pfN;let it=0;
 open.push([s[0],s[1],0,0]);
 while(open.size&&it++<20000){const[x,y,c0]=open.pop();const kk=y*N+x;if(c0>pfC[kk])continue;
  if(x===g[0]&&y===g[1]){const out=[];let k=kk;while(k!==-1){out.push({x:k%N+.5,y:(k/N|0)+.5});k=pfP[k]}out.pop();out.reverse();if(out.length){out[out.length-1]=ok(Math.floor(gx),Math.floor(gy))?{x:gx,y:gy}:out[out.length-1]}return out}
  for(const[dx,dy]of DIR8){const X=x+dx,Y=y+dy;if(!ok(X,Y))continue;if(dx&&dy&&(!ok(x+dx,y)||!ok(x,y+dy)))continue;
   const nc=c0+(dx&&dy?1.414:1),k=Y*N+X;if(pfS[k]===pfN&&pfC[k]<=nc)continue;pfC[k]=nc;pfP[k]=kk;pfS[k]=pfN;open.push([X,Y,nc,nc+Math.hypot(g[0]-X,g[1]-Y)])}}
 return null}

