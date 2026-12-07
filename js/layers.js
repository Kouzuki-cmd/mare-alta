/* Maré Alta · layers.js */
// ---------- camadas pré-renderizadas do mapa (uma vez só)
const terrainTones = {};
const smoothTerrain = a => {const t=clamp(a,0,1);return t*t*(3-2*t)};
let LX0,LY0,LW,LHh,L_WATER,L_FOAM_A,L_FOAM_B,L_LAND,L_WB,WAVES=[];
/* as camadas cobrem só o retângulo da ilha (terra, água rasa e lagos + margem). O mar fundo em volta é desenhado na hora (drawSea) */
function buildLayers(){let i0=N,i1=-1,j0=N,j1=-1;for(let j=0;j<N;j++)for(let i=0;i<N;i++){const t=map[j*N+i];if(t!==T.DEEP&&t!==T.ABYSS){if(i<i0)i0=i;if(i>i1)i1=i;if(j<j0)j0=j;if(j>j1)j1=j}}
 i0=Math.max(0,i0-2);j0=Math.max(0,j0-2);i1=Math.min(N-1,i1+2);j1=Math.min(N-1,j1+2);
 const minX=(i0-j1)*16-16,maxX=(i1-j0)*16+16,minY=(i0+j0)*8-TH-2,maxY=(i1+j1)*8+16+TH+2;
 LX0=-minX;LY0=-minY;LW=maxX-minX;LHh=maxY-minY;for(const c of[L_WATER,L_LAND,L_WB])if(c)c.width=1;/* libera a ilha anterior */L_WATER=mk(LW,LHh);L_FOAM_A=mk(LW,LHh);L_FOAM_B=mk(LW,LHh);L_LAND=mk(LW,LHh);WAVES=[];
for(const t of [2,3,6]) terrainTones[t]=[-.13,-.065,0,.06,.12].map(light=>rgb(sh(BASE[t],light)));
const tops=mk(LW,LHh), gt=tops.getContext('2d');
const topPixels=gt.createImageData(LW,LHh), pixels=topPixels.data;
/* sen(x*a + y*b + c) sai de duas tabelas (uma por coluna, uma por linha): o mesmo valor sem chamar Math.sin por pixel */
const wav=(a,b,c=0)=>{const T=(n,o,k,z)=>{const s=new Float64Array(n),q=new Float64Array(n);for(let i=0;i<n;i++){const v=(i-o)*k+z;s[i]=Math.sin(v);q[i]=Math.cos(v)}return[s,q]},[sx,cx]=T(LW,LX0,a,c),[sy,cy]=T(LHh,LY0,b,0);return(X,Y)=>sx[X]*cy[Y]+cx[X]*sy[Y]};
const wu=wav(.09,.12),wv=wav(.12,-.11),w1=wav(.031,.05),w2=wav(.023,-.061,1.7),w3=wav(.047,-.019,4);
const AZ=ZC.bio==='anzol',TC=AZ?['#3e7a30','#6aac50','#7abc5a']:[sh(BASE[3],-.3),sh(BASE[3],.12),sh(BASE[3],.22)];
{const gw=L_WATER.getContext('2d'),ga=L_FOAM_A.getContext('2d'),gb=L_FOAM_B.getContext('2d'),gl=L_LAND.getContext('2d'),R=mulberry(777);
 const isoP=(x,y)=>[(x-y)*16+LX0,(x+y)*8+LY0];
 const details=mk(LW,LHh), gd=details.getContext('2d');
 const dot=(g,x,y,col)=>{g.fillStyle=col;g.fillRect(Math.round(x),Math.round(y),1,1)};
 for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const t=map[j*N+i],px=(i-j)*16+LX0-16,py=(i+j)*8+LY0;
  if(WATER.has(t)){if(t===T.DEEP||t===T.ABYSS)continue;gw.drawImage(tileSpr[t][hash(i,j)&3],px,py);
   if(t===1||t===4)[[i-1,j],[i,j-1],[i+1,j],[i,j+1]].forEach(([a,b],e)=>{if(FOOT.has(at(a,b))){ga.drawImage(foamE[e][0],px,py);gb.drawImage(foamE[e][1],px,py)}});
   if(t===4&&AZ&&R()<.35){const[cx,cy]=isoP(i+.2+R()*.6,j+.2+R()*.6);gw.fillStyle='#3a7a3a';gw.fillRect(cx-3,cy-1,6,3);gw.fillRect(cx-2,cy-2,4,5);gw.fillStyle='#4e9a48';gw.fillRect(cx-2,cy-1,3,2);gw.fillStyle=BASE[4];gw.fillRect(cx+1,cy,2,1);if(R()<.4){gw.fillStyle='#ffb0d0';gw.fillRect(cx-1,cy-2,2,2);gw.fillStyle='#fff0f6';gw.fillRect(cx-1,cy-2,1,1)}}
   const n=t===7?1:2;for(let k=0;k<n;k++)if(R()<.75){const u=R()*2-1,v=(R()*2-1)*(1-Math.abs(u));WAVES.push({x:(i-j)*16+u*11,y:(i+j)*8+8+v*5,p:R()*6.283,s:.6+R()*1.1,l:2+(R()*3|0),c:sh(BASE[t],t===7?.2:.3)})}}
  else{gl.drawImage(tileSpr[t][hash(i,j)&3],px,py-TH);
   if(t!==T.DOCK) {
    const corners=[at(i-1,j-1),at(i+1,j-1),at(i-1,j+1),at(i+1,j+1)];
    const sides=[at(i-1,j),at(i+1,j),at(i,j-1),at(i,j+1)];
    const TT=terrainTones[t],same=[...corners,...sides].every(s=>(terrainTones[s]||TT)===TT);
    for(let y=0;y<16;y++)for(let x=0;x<32;x++){
     if(!inDia(x,y))continue;
     const wx=px+x-LX0,wy=py+y-LY0;
     const h=hash(wx,wy), grain=(h&255)/256;
     const X=px+x,Y=py+y,tone=grain<.035?0:grain<.13?4:w1(X,Y)+w2(X,Y)+w3(X,Y)+grain*.7-.35>0?3:2;
     const own=TT[tone], p=((Y-TH)*LW+X)*4;
     pixels[p+3]=255;
     if(same){pixels[p]=own[0];pixels[p+1]=own[1];pixels[p+2]=own[2];continue}/* sem vizinho diferente não há o que misturar */
     const A=(x+.5-16)/16,B=(y+.5)/8;
     const du=(A+B)/2-.5+wu(X,Y)*.15, dv=(B-A)/2-.5+wv(X,Y)*.15;
     const iu=du<0?0:1, iv=dv<0?0:1;
     const a=smoothTerrain(Math.abs(du)/.89), b=smoothTerrain(Math.abs(dv)/.89);
     const nearX=(terrainTones[sides[iu]]||terrainTones[t])[tone];
     const nearY=(terrainTones[sides[2+iv]]||terrainTones[t])[tone];
     const diagonal=(terrainTones[corners[iu+iv*2]]||terrainTones[t])[tone];
     for(let c=0;c<3;c++)pixels[p+c]=lerp(lerp(own[c],nearX[c],a),lerp(nearY[c],diagonal[c],a),b);
    }
   }
   const decal=(n,fn)=>{for(let k=0;k<n;k++){const[cx,cy]=isoP(i+.15+R()*.7,j+.15+R()*.7);fn(cx,cy-TH)}};
   if(t===3){
    if(AZ&&hash(i,j)%43===2)decal(1,(x,y)=>gd.drawImage(scrubSpr[hash(j,i)%3],Math.round(x)-6,Math.round(y)-7));
    decal(R()<.6?2:0,(x,y)=>{dot(gd,x,y,TC[0]);dot(gd,x-1,y-1,TC[1]);dot(gd,x+1,y-1,TC[1]);dot(gd,x,y-2,TC[2])});
    if(AZ&&R()<.18)decal(1,(x,y)=>{const c=['#ffe070','#ff9ac0','#ffffff','#c0a0ff'][hash(i,j)&3];dot(gd,x,y,c);dot(gd,x+2,y+1,c);dot(gd,x+1,y-1,c);dot(gd,x+1,y+2,'#3e7a30')});
    if(AZ&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>at(i+a,j+b)===T.LAKE))decal(3,(x,y)=>{for(let k=0;k<4;k++)dot(gd,x,y-k,k===3?'#6a4020':'#4a8a3a');dot(gd,x,y-4,'#7a4a24')})}
   if(!AZ&&(t===2||t===6)&&hash(i,j)%23===3)decal(1,(x,y)=>gd.drawImage(cinderSpr[hash(j,i)%3],Math.round(x)-9,Math.round(y)-5));
   if(AZ&&t===2&&R()<.35)decal(1,(x,y)=>{if(R()<.5){dot(gd,x,y,'#f8c8d0');dot(gd,x+1,y,'#ffe8ec');dot(gd,x,y+1,'#d89aa8')}else{dot(gd,x,y,'#9a948a');dot(gd,x+1,y,'#b8b2a6')}})}}
 gt.putImageData(topPixels,0,0);
 gl.drawImage(tops,0,0);
 gl.drawImage(details,0,0);
 tops.width=details.width=1;/* libera a memória das telas temporárias */
 // sombras dos objetos assadas no chão
 gl.fillStyle='rgba(41,39,28,.26)';
 const shadow=(x,y,w,h)=>{const[cx,cy]=isoP(x,y);for(let k=-h;k<=h;k++){const ww=Math.round(w*Math.sqrt(1-(k/(h+.5))**2));gl.fillRect(Math.round(cx-ww+4+k),Math.round(cy-TH+k+2),ww*2,1)}};
 for(const o of objs)shadow(o.x+.5,o.y+.5,o.k==='rock'||o.k==='lrock'||o.k==='barrel'||o.k==='crate'?6:o.k==='farol'?10:8,2);
 for(const b of buildings)shadow(b.x+.5,b.y+.5,16,4);
 for(const l of lamps)shadow(l.x,l.y,3,1);
 WAVES.sort((a,b)=>a.c<b.c?-1:1)}
// junta a espuma na água: 2 camadas em vez de 3 (menos memória e uma passada a menos por frame)
L_WB=mk(LW,LHh);{const g=L_WB.getContext('2d');g.drawImage(L_WATER,0,0);g.drawImage(L_FOAM_B,0,0);L_WATER.getContext('2d').drawImage(L_FOAM_A,0,0);L_FOAM_A.width=L_FOAM_B.width=1}}
buildLayers();
