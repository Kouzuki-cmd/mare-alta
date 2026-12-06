/* Maré Alta · layers.js */
// ---------- camadas pré-renderizadas do mapa (uma vez só)
let LX0,LY0,LW,LHh,L_WATER,L_FOAM_A,L_FOAM_B,L_LAND,L_WB,WAVES=[];
/* as camadas cobrem só o retângulo da ilha (terra, água rasa e lagos + margem). O mar fundo em volta é desenhado na hora (drawSea) */
function buildLayers(){let i0=N,i1=-1,j0=N,j1=-1;for(let j=0;j<N;j++)for(let i=0;i<N;i++){const t=map[j*N+i];if(t!==T.DEEP&&t!==T.ABYSS){if(i<i0)i0=i;if(i>i1)i1=i;if(j<j0)j0=j;if(j>j1)j1=j}}
 i0=Math.max(0,i0-2);j0=Math.max(0,j0-2);i1=Math.min(N-1,i1+2);j1=Math.min(N-1,j1+2);
 const minX=(i0-j1)*16-16,maxX=(i1-j0)*16+16,minY=(i0+j0)*8-TH-2,maxY=(i1+j1)*8+16+TH+2;
 LX0=-minX;LY0=-minY;LW=maxX-minX;LHh=maxY-minY;L_WATER=mk(LW,LHh);L_FOAM_A=mk(LW,LHh);L_FOAM_B=mk(LW,LHh);L_LAND=mk(LW,LHh);WAVES=[];
const AZ=ZC.bio==='anzol',TC=AZ?['#3e7a30','#6aac50','#7abc5a']:[sh(BASE[3],-.3),sh(BASE[3],.12),sh(BASE[3],.22)];
{const gw=L_WATER.getContext('2d'),ga=L_FOAM_A.getContext('2d'),gb=L_FOAM_B.getContext('2d'),gl=L_LAND.getContext('2d'),R=mulberry(777);
 const isoP=(x,y)=>[(x-y)*16+LX0,(x+y)*8+LY0];
 const dot=(g,x,y,col)=>{g.fillStyle=col;g.fillRect(Math.round(x),Math.round(y),1,1)};
 for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const t=map[j*N+i],px=(i-j)*16+LX0-16,py=(i+j)*8+LY0;
  if(WATER.has(t)){if(t===T.DEEP||t===T.ABYSS)continue;gw.drawImage(tileSpr[t][hash(i,j)&3],px,py);
   if(t===1||t===4)[[i-1,j],[i,j-1],[i+1,j],[i,j+1]].forEach(([a,b],e)=>{if(FOOT.has(at(a,b))){ga.drawImage(foamE[e][0],px,py);gb.drawImage(foamE[e][1],px,py)}});
   if(t===4&&AZ&&R()<.35){const[cx,cy]=isoP(i+.2+R()*.6,j+.2+R()*.6);gw.fillStyle='#3a7a3a';gw.fillRect(cx-3,cy-1,6,3);gw.fillRect(cx-2,cy-2,4,5);gw.fillStyle='#4e9a48';gw.fillRect(cx-2,cy-1,3,2);gw.fillStyle=BASE[4];gw.fillRect(cx+1,cy,2,1);if(R()<.4){gw.fillStyle='#ffb0d0';gw.fillRect(cx-1,cy-2,2,2);gw.fillStyle='#fff0f6';gw.fillRect(cx-1,cy-2,1,1)}}
   const n=t===7?1:2;for(let k=0;k<n;k++)if(R()<.75){const u=R()*2-1,v=(R()*2-1)*(1-Math.abs(u));WAVES.push({x:(i-j)*16+u*11,y:(i+j)*8+8+v*5,p:R()*6.283,s:.6+R()*1.1,l:2+(R()*3|0),c:sh(BASE[t],t===7?.2:.3)})}}
  else{gl.drawImage(tileSpr[t][hash(i,j)&3],px,py-TH);
   const decal=(n,fn)=>{for(let k=0;k<n;k++){const[cx,cy]=isoP(i+.15+R()*.7,j+.15+R()*.7);fn(cx,cy-TH)}};
   if(t===3){decal(R()<.6?2:0,(x,y)=>{dot(gl,x,y,TC[0]);dot(gl,x-1,y-1,TC[1]);dot(gl,x+1,y-1,TC[1]);dot(gl,x,y-2,TC[2])});
    if(AZ&&R()<.18)decal(1,(x,y)=>{const c=pick(['#ffe070','#ff9ac0','#ffffff','#c0a0ff']);dot(gl,x,y,c);dot(gl,x+2,y+1,c);dot(gl,x+1,y-1,c);dot(gl,x+1,y+2,'#3e7a30')});
    if(AZ&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>at(i+a,j+b)===T.LAKE))decal(3,(x,y)=>{for(let k=0;k<4;k++)dot(gl,x,y-k,k===3?'#6a4020':'#4a8a3a');dot(gl,x,y-4,'#7a4a24')})}
   if(t===2&&ZC.bio==='fogo'&&R()<.12)decal(1,(x,y)=>{dot(gl,x,y,'#ff7a30');dot(gl,x+1,y,'#ffc060')});else if(t===2&&R()<.35)decal(1,(x,y)=>{if(R()<.5){dot(gl,x,y,'#f8c8d0');dot(gl,x+1,y,'#ffe8ec');dot(gl,x,y+1,'#d89aa8')}else{dot(gl,x,y,'#9a948a');dot(gl,x+1,y,'#b8b2a6')}})}}
 // sombras dos objetos assadas no chão
 gl.fillStyle='rgba(10,20,10,.25)';
 const shadow=(x,y,w,h)=>{const[cx,cy]=isoP(x,y);for(let k=-h;k<=h;k++){const ww=Math.round(w*Math.sqrt(1-(k/(h+.5))**2));gl.fillRect(Math.round(cx-ww+3),Math.round(cy-TH+k+1),ww*2,1)}};
 for(const o of objs)shadow(o.x+.5,o.y+.5,o.k==='rock'||o.k==='lrock'||o.k==='barrel'||o.k==='crate'?6:o.k==='farol'?10:8,2);
 for(const b of buildings)shadow(b.x+.5,b.y+.5,16,4);
 for(const l of lamps)shadow(l.x,l.y,3,1);
 WAVES.sort((a,b)=>a.c<b.c?-1:1)}
// junta a espuma na água: 2 camadas em vez de 3 (menos memória e uma passada a menos por frame)
L_WB=mk(LW,LHh);{const g=L_WB.getContext('2d');g.drawImage(L_WATER,0,0);g.drawImage(L_FOAM_B,0,0);L_WATER.getContext('2d').drawImage(L_FOAM_A,0,0);L_FOAM_A.width=L_FOAM_B.width=1}}
buildLayers();
