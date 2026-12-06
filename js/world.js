/* Maré Alta · world.js */
/* ---------- mapa: cada zona (ilha) é gerada quando você chega nela */
const WATER=new Set([0,1,4,7]),FOOT=new Set([2,3,5,6]),SEA=new Set([0,1,7]);
let map=new Uint8Array(N*N);
const at=(x,y)=>(x<0||y<0||x>=N||y>=N)?T.ABYSS:map[y*N+x];
const set=(x,y,t)=>{if(x>=0&&y>=0&&x<N&&y<N)map[y*N+x]=t};
const solid=new Set(),objs=[],buildings=[],lamps=[],npcs=[];
let DY,dockX0,dockEnd,LH0={x:0,y:0},LX=CX-6,LY=CY-4.5;
let ZC=ZONES.anzol;

/* limpa tudo e prepara um mapa novo de n×n */
function resetWorld(n){N=n;CX=CY=n/2;map=new Uint8Array(N*N);solid.clear();objs.length=buildings.length=lamps.length=npcs.length=0;LH0={x:0,y:0}}

/* terra → água rasa perto da costa; longe do centro vira abismo (se a zona tiver abismo) */
function shoreAndDepth(abyssR){
 const dist=new Int16Array(N*N).fill(99),q=[];
 for(let i=0;i<N*N;i++)if(!WATER.has(map[i])){dist[i]=0;q.push(i)}
 for(let h=0;h<q.length;h++){const i=q[h],x=i%N,y=i/N|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=N||Y>=N)continue;const j=Y*N+X;if(dist[j]>dist[i]+1&&map[j]===T.DEEP){dist[j]=dist[i]+1;q.push(j)}}}
 for(let i=0;i<N*N;i++){if(map[i]!==T.DEEP)continue;const x=i%N,y=i/N|0;if(dist[i]<=3)map[i]=T.SHAL;else if(abyssR&&Math.hypot(x+.5-CX,y+.5-CY)>abyssR)map[i]=T.ABYSS}}

/* cais: estrada saindo de x0 para o leste até a água, e 5 tábuas por cima do mar */
function makeDock(x0){DY=CY+1;let x=x0;while(FOOT.has(at(x,DY))){set(x,DY,T.ROAD);x++}
 dockX0=x;for(let k=0;k<5;k++)set(x+k,DY,T.DOCK);dockEnd=x+4}

function genAnzol(){
 LX=CX-6;LY=CY-4.5;
 const o=(N-72)/2,A0=noise2(11),B0=noise2(23),nA=(x,y)=>A0(x-o,y-o),nB=(x,y)=>B0(x-o,y-o),R=mulberry(4242),RN=()=>(R()*72|0)+o;/* o: desloca tudo pro centro do mapa maior, a ilha fica igual */
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const d=Math.hypot(x+.5-CX,y+.5-CY),r=Math.max(9,13.5+(nA(x,y)-.5)*10);map[y*N+x]=d<r-2.2?T.GRASS:d<r?T.SAND:T.DEEP}
 for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(Math.hypot(x+.5-LX,(y+.5-LY)*1.1)<3.3+(nB(x,y)-.5)*2.4)map[y*N+x]=T.LAKE;
 shoreAndDepth(38);
 for(let y=CY-2;y<=CY+3;y++)for(let x=CX+1;x<=CX+5;x++)set(x,y,T.ROAD);
 makeDock(CX+6);
 const B=(id,n,bx,by,wall,roof,nx,ny)=>{if(!FOOT.has(at(bx,by)))set(bx,by,T.SAND);buildings.push({id,n,x:bx,y:by,spr:house(wall,roof,id,0),sprN:house(wall,roof,id,1)});solid.add(by*N+bx);
  /* se o lugar pedido fica atrás da casa (escondido), tenta um chão livre na frente */
  if(nx+ny<0)for(const[a,b2]of[[.1,1.15],[1.15,.1],[1.15,1.15]]){const X=Math.floor(bx+.5+a),Y=Math.floor(by+.5+b2);if(FOOT.has(at(X,Y))&&!solid.has(Y*N+X)){nx=a;ny=b2;break}}
  npcs.push({b:id,x:bx+.5+nx,y:by+.5+ny,face:1,ph:Math.random()*6})};
 B('mercado','Mercado de Peixes',CX+1,CY-2,'#e8dcc0','#3a6aa8',.1,1.15);
 B('varas','Ferreiro de Varas',CX+4,CY-2,'#dccfb0','#5a4a44',.1,1.15);
 B('taverna','Taverna da Sereia',CX+1,CY+3,'#e4d4b4','#a8452e',1.1,-.2);
 B('estaleiro','Estaleiro do Porto',dockX0-1,DY+1,'#d4c4a0','#6a4a2a',-.1,-.95);
 const nearVillage=(x,y)=>x>=CX-1&&x<=CX+7&&y>=CY-4&&y<=CY+5;
 /* farol: ponto de terra mais ao "norte" da tela, beirando a água */
 let best=null;for(let y=0;y<N;y++)for(let x=0;x<N;x++){if(!FOOT.has(at(x,y))||solid.has(y*N+x)||nearVillage(x,y))continue;if(![[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>SEA.has(at(x+a,y+b))))continue;const s=x+y+Math.abs(x-y)*.3;if(!best||s<best.s)best={x,y,s}}
 if(best){solid.add(best.y*N+best.x);LH0={x:best.x+.5,y:best.y+.5};objs.push({x:best.x,y:best.y,k:'farol'})}
 /* lampiões */
 for(const[lx,ly]of[[CX+5.5,CY-1.5],[CX+5.5,CY+3.5],[CX+2.6,CY-1.4],[CX+.6,CY+.6],[dockX0+1.5,DY+.15],[dockEnd+.5,DY+.15]])lamps.push({x:lx,y:ly});
 /* barris e caixotes */
 for(const[px,py,k]of[[CX,CY-2,'barrel'],[CX,CY-1,'crate'],[CX+6,CY-2,'barrel'],[CX+6,CY+3,'crate'],[CX,CY+3,'barrel'],[dockX0-2,DY+1,'crate'],[dockX0-2,DY-1,'barrel'],[dockX0-1,DY-1,'crate']]){if(FOOT.has(at(px,py))&&!solid.has(py*N+px)&&py!==DY){solid.add(py*N+px);objs.push({x:px,y:py,k})}}
 const free=(x,y)=>!solid.has(y*N+x)&&!nearVillage(x,y)&&Math.abs(y-DY)>1;
 let n=0;for(let k=0;k<1200&&n<70;k++){const x=RN(),y=RN();if(at(x,y)===T.GRASS&&free(x,y)&&at(x+1,y)!==T.LAKE&&at(x,y+1)!==T.LAKE){solid.add(y*N+x);const r=R();objs.push({x,y,k:r<.5?'pine':r<.9?'tree':'rock',v:R()*3|0});n++}}
 n=0;for(let k=0;k<900&&n<16;k++){const x=RN(),y=RN();if(at(x,y)===T.SAND&&free(x,y)){solid.add(y*N+x);objs.push({x,y,k:'palm',v:R()*2|0});n++}}
}

/* objetos de cada bioma: [no capim, na areia] */
const BIO_OBJ={fogo:{grass:[['dead',.55],['lrock',.85],['rock',1]],sand:[['lrock',.7],['rock',1]],nG:120,nS:30}};

/* ilha grande genérica: forma por ruído, um lago, cais a leste */
function genIsle(Z){
 const o=(N-88)/2,A0=noise2(Z.seed,9,88),B0=noise2(Z.seed+7,9,88),nA=(x,y)=>A0(x-o,y-o),nB=(x,y)=>B0(x-o,y-o),R=mulberry(Z.seed*13),R0=Z.isle||24;
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const d=Math.hypot(x+.5-CX,y+.5-CY),r=Math.max(12,R0+(nA(x,y)-.5)*14);map[y*N+x]=d<r-2.5?T.GRASS:d<r?T.SAND:T.DEEP}
 LX=CX-8;LY=CY-5;
 if(Z.w.lago)for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(Math.hypot(x+.5-LX,(y+.5-LY)*1.1)<4.2+(nB(x,y)-.5)*3)map[y*N+x]=T.LAKE;
 shoreAndDepth(Z.w.abismo?(Z.isle||24)+14:0);
 makeDock(CX+2);
 lamps.push({x:dockX0+1.5,y:DY+.15},{x:dockEnd+.5,y:DY+.15});
 const O=BIO_OBJ[Z.bio]||BIO_OBJ.fogo,free=(x,y)=>!solid.has(y*N+x)&&Math.abs(y-DY)>1&&at(x+1,y)!==T.LAKE&&at(x,y+1)!==T.LAKE;
 const pickK=(L,r)=>L.find(e=>r<=e[1])[0];
 let n=0;for(let k=0;k<5000&&n<O.nG;k++){const x=(R()*88|0)+o,y=(R()*88|0)+o;if(at(x,y)===T.GRASS&&free(x,y)){solid.add(y*N+x);objs.push({x,y,k:pickK(O.grass,R()),v:R()*2|0});n++}}
 n=0;for(let k=0;k<4000&&n<O.nS;k++){const x=(R()*88|0)+o,y=(R()*88|0)+o;if(at(x,y)===T.SAND&&free(x,y)){solid.add(y*N+x);objs.push({x,y,k:pickK(O.sand,R()),v:R()*2|0});n++}}
}

/* gera a zona id (só o mapa; quem chama depois refaz camadas, minimapa e cardumes) */
function genZone(id){ZC=ZONES[id];resetWorld(ZC.N);buildTiles(ZC.bio);if(id==='anzol')genAnzol();else genIsle(ZC)}
genZone(S.zone);
const zoneAt=(x,y)=>{const t=at(Math.floor(x),Math.floor(y));return t===T.LAKE?'lago':t===T.SHAL?'costa':t===T.DEEP?'mar':t===T.ABYSS?'abismo':null};
