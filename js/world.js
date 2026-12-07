/* Maré Alta · world.js */
/* ---------- mapa: cada zona (ilha) é gerada quando você chega nela */
const WATER=new Set([0,1,4,7]),FOOT=new Set([2,3,5,6]),SEA=new Set([0,1,7]);
let map=new Uint8Array(N*N);
const at=(x,y)=>(x<0||y<0||x>=N||y>=N)?T.ABYSS:map[y*N+x];
const set=(x,y,t)=>{if(x>=0&&y>=0&&x<N&&y<N)map[y*N+x]=t};
const solid=new Set(),objs=[],buildings=[],lamps=[],npcs=[];
let DY,dockX0,dockEnd,LH0={x:0,y:0},LX=CX,LY=CY,LR=9,VX=CX;/* LX,LY,LR: lago principal · VX: canto da vila */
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

/* ---------- formas do terreno (usadas por todas as ilhas) */
/* ilha: raio médio R0, litoral irregular em duas escalas, faixa de areia de largura sand */
function landShape(seed,R0,amp,sand){const D=R0*3.4,o=(N-D)/2,A=noise2(seed,7,D),B=noise2(seed+31,22,D);
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const d=Math.hypot(x+.5-CX,y+.5-CY);if(d>R0*1.6){map[y*N+x]=T.DEEP;continue}const b=B(x-o,y-o),r=Math.max(R0*.65,R0+(A(x-o,y-o)-.5)*amp+(b-.5)*amp*.35);map[y*N+x]=d<r-sand*(.7+b*.6)?T.GRASS:d<r?T.SAND:T.DEEP}}
/* lago arredondado com borda irregular (só em cima de capim) */
function pond(seed,px,py,r){const B=noise2(seed,9,40);for(let y=Math.floor(py-r*1.5);y<=py+r*1.5;y++)for(let x=Math.floor(px-r*1.5);x<=px+r*1.5;x++)if(at(x,y)===T.GRASS&&Math.hypot(x+.5-px,(y+.5-py)*1.1)<r+(B(x-px+20,y-py+20)-.5)*r*.7)set(x,y,T.LAKE)}
/* trilha curva de a até b passando perto de c; só pinta onde dá pra andar */
function trail(a,c,b){for(let k=0;k<=400;k++){const t=k/400,u=1-t,x=u*u*a[0]+2*u*t*c[0]+t*t*b[0]+Math.sin(t*19)*.8,y=u*u*a[1]+2*u*t*c[1]+t*t*b[1]+Math.cos(t*15)*.8;for(const[i,j]of[[0,0],[1,0],[0,1]]){const X=Math.floor(x+i),Y=Math.floor(y+j);if(at(X,Y)===T.GRASS)set(X,Y,T.ROAD)}}}
/* mata por ruído: trechos fechados, trechos ralos e clareiras. kinds = [[tipo, chance acumulada]...] */
function scatter(R,seed,tile,kinds,lo,hi,free){const D=N,F=noise2(seed,Math.round(N/11),D);for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++){if(at(x,y)!==tile||!free(x,y))continue;const f=clamp((F(x,y)-.42)*3.2,0,1);if(R()>=lo+(hi-lo)*f)continue;const r=R(),k=kinds.find(e=>r<=e[1])[0];solid.add(y*N+x);objs.push({x,y,k,v:R()*(k==='tree'||k==='pine'?3:2)|0})}}
const nearT=(x,y,t)=>[[1,0],[0,1],[-1,0],[0,-1]].some(([a,b])=>at(x+a,y+b)===t);

function genAnzol(){
 const R=mulberry(4242);landShape(11,ZC.isle,24,4);DY=CY+1;
 /* a vila fica perto do litoral leste, a poucos passos do cais */
 let sx=CX;while(FOOT.has(at(sx,DY)))sx++;VX=sx-14;LX=VX-15;LY=CY-8;LR=9;
 pond(23,LX,LY,LR);pond(37,CX-21,CY-7,5.5);pond(41,CX-7,CY+27,4.5);
 shoreAndDepth(ZC.abyss);
 for(let y=CY-2;y<=CY+3;y++)for(let x=VX+1;x<=VX+5;x++)set(x,y,T.ROAD);
 makeDock(VX+6);
 const B=(id,n,bx,by,wall,roof,nx,ny)=>{if(!FOOT.has(at(bx,by)))set(bx,by,T.SAND);buildings.push({id,n,x:bx,y:by,spr:house(wall,roof,id,0),sprN:house(wall,roof,id,1)});solid.add(by*N+bx);
  /* se o lugar pedido fica atrás da casa (escondido), tenta um chão livre na frente */
  if(nx+ny<0)for(const[a,b2]of[[.1,1.15],[1.15,.1],[1.15,1.15]]){const X=Math.floor(bx+.5+a),Y=Math.floor(by+.5+b2);if(FOOT.has(at(X,Y))&&!solid.has(Y*N+X)){nx=a;ny=b2;break}}
  npcs.push({b:id,x:bx+.5+nx,y:by+.5+ny,face:1,ph:Math.random()*6})};
 B('mercado','Mercado de Peixes',VX+1,CY-2,'#e8dcc0','#3a6aa8',.1,1.15);
 B('varas','Ferreiro de Varas',VX+4,CY-2,'#dccfb0','#5a4a44',.1,1.15);
 B('taverna','Taverna da Sereia',VX+1,CY+3,'#e4d4b4','#a8452e',1.1,-.2);
 B('estaleiro','Estaleiro do Porto',dockX0-1,DY+1,'#d4c4a0','#6a4a2a',-.1,-.95);
 const nearVillage=(x,y)=>x>=VX-1&&x<=VX+7&&y>=CY-4&&y<=CY+5;
 /* farol: ponto de terra mais ao "norte" da tela, beirando a água */
 let best=null;for(let y=0;y<N;y++)for(let x=0;x<N;x++){if(!FOOT.has(at(x,y))||solid.has(y*N+x)||nearVillage(x,y))continue;if(![[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>SEA.has(at(x+a,y+b))))continue;const s=x+y+Math.abs(x-y)*.3;if(!best||s<best.s)best={x,y,s}}
 if(best){solid.add(best.y*N+best.x);LH0={x:best.x+.5,y:best.y+.5};objs.push({x:best.x,y:best.y,k:'farol'})}
 /* trilhas: da vila até o farol e até a praia do oeste */
 trail([VX+2,CY-2],[VX-2,CY-34],[LH0.x+2,LH0.y+2]);trail([VX+1,CY+2],[CX,CY+20],[CX-ZC.isle,CY+4]);
 /* lampiões */
 for(const[lx,ly]of[[VX+5.5,CY-1.5],[VX+5.5,CY+3.5],[VX+2.6,CY-1.4],[VX+.6,CY+.6],[dockX0+1.5,DY+.15],[dockEnd+.5,DY+.15]])lamps.push({x:lx,y:ly});
 /* barris e caixotes */
 for(const[px,py,k]of[[VX,CY-2,'barrel'],[VX,CY-1,'crate'],[VX+6,CY-2,'barrel'],[VX+6,CY+3,'crate'],[VX,CY+3,'barrel'],[dockX0-2,DY+1,'crate'],[dockX0-2,DY-1,'barrel'],[dockX0-1,DY-1,'crate']]){if(FOOT.has(at(px,py))&&!solid.has(py*N+px)&&py!==DY){solid.add(py*N+px);objs.push({x:px,y:py,k})}}
 const free=(x,y)=>!solid.has(y*N+x)&&!nearVillage(x,y)&&!(Math.abs(y-DY)<2&&x>VX)&&!nearT(x,y,T.LAKE)&&!nearT(x,y,T.ROAD);
 scatter(R,77,T.GRASS,[['pine',.5],['tree',.92],['rock',1]],.03,.3,free);
 scatter(R,91,T.SAND,[['palm',.9],['rock',1]],.03,.09,(x,y)=>free(x,y)&&!nearT(x,y,T.SHAL));
 /* casa do bolseiro: entra depois da mata, limpando o terreno, pra não mudar as árvores do resto da ilha */
 const hx=VX+5,hy=CY+5;for(let i=objs.length-1;i>=0;i--){const o=objs[i];if(o.x>=hx-2&&o.x<=hx+3&&o.y>=hy-1&&o.y<=hy+3){solid.delete(o.y*N+o.x);objs.splice(i,1)}}
 for(const[x,y]of[[-1,-1],[0,-1],[1,-1],[1,0]])set(hx+x,hy+y,T.ROAD);
 B('bolsas','Ateliê do Bolseiro',hx,hy,'#e0cca4','#5a7a48',1.1,-.2);
}

/* objetos de cada bioma: [no capim, na areia] */
const BIO_OBJ={fogo:{grass:[['dead',.55],['lrock',.85],['rock',1]],sand:[['lrock',.7],['rock',1]]}};

/* ilha grande genérica: litoral por ruído, lagos, cais a leste e uma estrada do centro até ele */
function genIsle(Z){
 const R=mulberry(Z.seed*13);landShape(Z.seed,Z.isle,Z.isle*.5,4.5);DY=CY+1;VX=CX;LX=CX+29;LY=CY-14;LR=10;
 if(Z.w.lago){pond(Z.seed+7,LX,LY,LR);pond(Z.seed+8,CX-16,CY-12,7);pond(Z.seed+9,CX+4,CY+25,6)}
 shoreAndDepth(Z.abyss||0);
 makeDock(CX+2);trail([CX+2,DY],[CX-12,CY+16],[CX-Z.isle,CY+6]);
 lamps.push({x:dockX0+1.5,y:DY+.15},{x:dockEnd+.5,y:DY+.15});
 const O=BIO_OBJ[Z.bio]||BIO_OBJ.fogo,free=(x,y)=>!solid.has(y*N+x)&&!(Math.abs(y-DY)<2&&x>CX)&&!nearT(x,y,T.LAKE)&&!nearT(x,y,T.ROAD);
 scatter(R,Z.seed+3,T.GRASS,O.grass,.02,.2,free);scatter(R,Z.seed+4,T.SAND,O.sand,.02,.08,(x,y)=>free(x,y)&&!nearT(x,y,T.SHAL));
}

/* gera a zona id (só o mapa; quem chama depois refaz camadas, minimapa e cardumes) */
function genZone(id){ZC=ZONES[id];resetWorld(ZC.N);buildTiles(ZC.bio);if(id==='anzol')genAnzol();else genIsle(ZC)}
genZone(S.zone);
const zoneAt=(x,y)=>{const t=at(Math.floor(x),Math.floor(y));return t===T.LAKE?'lago':t===T.SHAL?'costa':t===T.DEEP?'mar':t===T.ABYSS?'abismo':null};
