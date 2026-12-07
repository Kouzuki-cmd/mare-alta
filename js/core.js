/* Maré Alta · core.js */
'use strict';
const $=s=>document.querySelector(s);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nick=()=>S.nick||'Pescador';
/* as letras vêm da internet: entram por aqui pra não segurar a abertura do jogo se a rede estiver lenta ou fora */
{const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@400;600;700&family=Nunito:wght@500;700;800&display=swap';document.head.appendChild(l)}
const cv=$('#game'),ctx=cv.getContext('2d');
// O canvas é desenhado na resolução REAL da tela (pixels físicos). Cada pixel do jogo vira
// exatamente SCALE pixels físicos, mesmo com o Windows em 125%/150%. Assim a câmera pode
// andar de 1 em 1 pixel físico (rolagem suave) sem nunca borrar ou distorcer a pixel art.
let SCALE=3,CSSK=3,VW=480,VH=270,PXCAP=2560*1440;
const snap=v=>Math.round(v*SCALE)/SCALE;
function isFull(){return !!document.fullscreenElement||matchMedia('(display-mode: fullscreen)').matches||(outerWidth>=screen.width-1&&Math.abs(outerHeight/innerHeight-outerWidth/innerWidth)<.02)}/* F11: a página ocupa a janela inteira nas duas direções (vale com qualquer zoom) */
function resize(){const dpr0=window.devicePixelRatio||1,k=Math.min(1,Math.sqrt(PXCAP/(innerWidth*dpr0*innerHeight*dpr0))),dpr=dpr0*k,w=innerWidth*dpr,h=innerHeight*dpr;/* telas 4K/tablets: limita os pixels desenhados por frame *//* tela cheia: câmera mais distante (vê ~33% mais do mundo) */const fs=isFull(),bw=fs?560:440,bh=fs?340:270;SCALE=Math.max(2,Math.round(Math.min(w/bw,h/bh)));VW=Math.ceil(w/SCALE);VH=Math.ceil(h/SCALE);
 cv.width=VW*SCALE;cv.height=VH*SCALE;CSSK=SCALE/dpr;cv.style.width=VW*CSSK+'px';cv.style.height=VH*CSSK+'px';ctx.setTransform(SCALE,0,0,SCALE,0,0);ctx.imageSmoothingEnabled=false}
addEventListener('resize',resize);document.addEventListener('fullscreenchange',resize);resize();

// ---------- utilidades
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
const NF=new Intl.NumberFormat('pt-BR'),fmt=n=>NF.format(Math.floor(n));
const kgf=k=>k<1?(k*1000|0)+' g':k.toFixed(1).replace('.',',')+' kg';
function mulberry(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hash(i,j){let h=Math.imul(i,374761393)+Math.imul(j,668265263)|0;h=Math.imul(h^(h>>>13),1274126177);return(h^(h>>>16))>>>0}
const RGB={};function rgb(h){if(RGB[h])return RGB[h];const n=parseInt(h.slice(1),16);return RGB[h]=[n>>16,n>>8&255,n&255]}
function sh(h,a){const c=rgb(h).map(v=>clamp(Math.round(a<0?v*(1+a):v+(255-v)*a),0,255));return '#'+c.map(v=>v.toString(16).padStart(2,'0')).join('')}
/* rd=1: tela que vai ser lida de volta (ícones, contornos). Fica na memória comum, porque ler da placa de vídeo custa uns 6 ms */
function mk(w,h,rd){const c=document.createElement('canvas');c.width=w;c.height=h;if(rd)c.getContext('2d',{willReadFrequently:true});return c}
const DIR4=[[1,0],[-1,0],[0,1],[0,-1]];
function outlineIm(im,col){const w=im.width,h=im.height,d=im.data,o=new Uint8ClampedArray(d),[r,gg,b]=rgb(col);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(d[i+3])continue;for(const[dx,dy]of DIR4){const X=x+dx,Y=y+dy;if(X>=0&&Y>=0&&X<w&&Y<h&&d[(Y*w+X)*4+3]>128){o[i]=r;o[i+1]=gg;o[i+2]=b;o[i+3]=255;break}}}
 d.set(o);return im}
function outline(c,col){const g=c.getContext('2d');g.putImageData(outlineIm(g.getImageData(0,0,c.width,c.height),col),0,0);return c}
function sprite(w,h,fn,ol,rd){const c=mk(w,h,rd),g=c.getContext('2d'),im=g.createImageData(w,h);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const col=fn(x,y);if(col){const[r,gg,b]=rgb(col),i=(y*w+x)*4,D=im.data;D[i]=r;D[i+1]=gg;D[i+2]=b;D[i+3]=255}}
 g.putImageData(ol?outlineIm(im,ol):im,0,0);return c}
function glow(r,col){const c=mk(r*2,r*2),g=c.getContext('2d'),gr=g.createRadialGradient(r,r,0,r,r,r);gr.addColorStop(0,`rgba(${col},1)`);gr.addColorStop(.35,`rgba(${col},.45)`);gr.addColorStop(1,`rgba(${col},0)`);g.fillStyle=gr;g.fillRect(0,0,r*2,r*2);return c}
function noise2(seed,G=9,N=72){const s=mulberry(seed),g=[];for(let i=0;i<(G+1)*(G+1);i++)g.push(s());const sm=t=>t*t*(3-2*t);
 return(x,y)=>{x=x/N*G;y=y/N*G;const xi=Math.floor(x),yi=Math.floor(y),u=sm(x-xi),w=sm(y-yi),v=(i,j)=>g[clamp(j,0,G)*(G+1)+clamp(i,0,G)];const a=v(xi,yi),b=v(xi+1,yi),c=v(xi,yi+1),d=v(xi+1,yi+1);return a+(b-a)*u+(c-a)*w+(a-b-c+d)*u*w}}

// constantes do mapa (usadas pelos sprites e pelo mundo)
const ICONS={mercado:[['.xxx.x','xxxxxx','.xxx.x'],'#c8d8e0'],varas:[['....x.','..xx..','xx....'],'#e0c060'],taverna:[['wwww.','yyyyy','yyyy.y','yyyy.'],'#ffc940'],bolsas:[['.xxx.','x...x','xxxxx','xxwxx','xxxxx'],'#d08a4a'],estaleiro:[['..x..','.xxx.','..x..','x.x.x','.xxx.'],'#d0d4d8']};
let N=72,CX=36,CY=36;const TH=4;
const T={DEEP:0,SHAL:1,SAND:2,GRASS:3,LAKE:4,DOCK:5,ROAD:6,ABYSS:7};
