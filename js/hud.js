/* Maré Alta · hud.js */
// ---------- minimapa (liso, na mesma direção da tela: cima no minimapa = cima no jogo)
const mmc=$('#mmc'),mg=mmc.getContext('2d'),MMR=86,MMQ=4;let mmBase=null,mmW=0,mmH=0,mmA=Math.PI/2,mmX=0,mmY=0,mmV=84;
/* desenha a ilha (MMR tiles em volta do centro) com contorno suave: cada ponto mistura os tiles vizinhos */
function buildMM(){const S0=MMR*2*MMQ,im=mg.createImageData(S0,S0),d=im.data,C=[];for(let t=0;t<8;t++)C[t]=rgb(BASE[t]);
 const cls=(x,y)=>{const t=at(x,y);return t===T.DOCK?T.SHAL:t===T.ROAD?T.GRASS:t},w=new Float32Array(8);
 /* peso de cada vizinho conforme a posição dentro do tile */
 const E=[];for(let q=0;q<MMQ;q++)E.push([-1,0,1].map(i=>Math.exp(-((i+.5-(q+.5)/MMQ)**2)*1.6)));
 const n=new Uint8Array(9),x0=CX-MMR,y0=CY-MMR;
 for(let ty=0;ty<MMR*2;ty++)for(let tx=0;tx<MMR*2;tx++){let same=true;for(let k=0;k<9;k++){n[k]=cls(x0+tx+k%3-1,y0+ty+(k/3|0)-1);if(n[k]!==n[0])same=false}
  for(let qy=0;qy<MMQ;qy++)for(let qx=0;qx<MMQ;qx++){const k=((ty*MMQ+qy)*S0+tx*MMQ+qx)*4;d[k+3]=255;
   if(same){const A=C[n[0]];d[k]=A[0];d[k+1]=A[1];d[k+2]=A[2];continue}
   w.fill(0);for(let i=0;i<9;i++)w[n[i]]+=E[qx][i%3]*E[qy][i/3|0];
   let a=0,b=-1,sum=0;for(let t=0;t<8;t++){sum+=w[t];if(w[t]>w[a])a=t}for(let t=0;t<8;t++)if(t!==a&&w[t]>0&&(b<0||w[t]>w[b]))b=t;
   const m=Math.min(1,.5+(w[a]-w[b])/sum*2.5),A=C[a],B=C[b];for(let c=0;c<3;c++)d[k+c]=A[c]*m+B[c]*(1-m)}}
 mmBase=mk(S0,S0);const g=mmBase.getContext('2d');g.putImageData(im,0,0);g.setTransform(MMQ,0,0,MMQ,(MMR-CX)*MMQ,(MMR-CY)*MMQ);
 for(let y=CY-MMR;y<CY+MMR;y++)for(let x=CX-MMR;x<CX+MMR;x++){const t=at(x,y);if(t===T.ROAD||t===T.DOCK){g.fillStyle=t===T.DOCK?'#b07a40':BASE[t];g.fillRect(x-.02,y-.02,1.04,1.04)}}}
buildMM();
function sizeMM(){const r=Math.min(2,window.devicePixelRatio||1);mmW=mmc.clientWidth;mmH=mmc.clientHeight;mmc.width=Math.round(mmW*r);mmc.height=Math.round(mmH*r)}
new ResizeObserver(sizeMM).observe(mmc);sizeMM();
function mmDot(x,y,r,s,ok){mg.beginPath();mg.arc(x,y,r,0,6.284);
 if(!ok){mg.globalAlpha=.75;mg.lineWidth=3;mg.strokeStyle='#0c1420';mg.stroke();mg.lineWidth=1.6;mg.strokeStyle=SPOTC[s.tier];mg.stroke();mg.globalAlpha=1;return}
 mg.fillStyle=SPOTC[s.tier];mg.fill();mg.lineWidth=1.5;mg.strokeStyle='#0c1420';mg.stroke();mg.fillStyle='#10161e';mg.fillText(s.tier,x,y+.5)}
/* placa do cais: disco dourado com uma âncora */
function mmDock(x,y,r){mg.beginPath();mg.arc(x,y,r,0,6.284);mg.fillStyle='#f2c35b';mg.fill();mg.lineWidth=1.5;mg.strokeStyle='#2a160a';mg.stroke();const q=r*.58;mg.beginPath();mg.moveTo(x,y-q);mg.lineTo(x,y+q);mg.moveTo(x-q*.6,y-q*.4);mg.lineTo(x+q*.6,y-q*.4);mg.moveTo(x+q,y+q*.1);mg.arc(x,y+q*.1,q,0,Math.PI);mg.stroke()}
function drawMM(){if(!mmW||!mmBase)return;/* a pé mostra a ilha de perto; de barco abre a visão do mar */
 mmV+=((P.boat?140:84)-mmV)*.12;const r=mmc.width/mmW,k=mmW/mmV,X=(x,y)=>mmW/2+((x-P.x)-(y-P.y))*k,Y=(x,y)=>mmH/2+((x-P.x)+(y-P.y))*k/2;
 mg.setTransform(r,0,0,r,0,0);mg.fillStyle='#0b1522';mg.fillRect(0,0,mmW,mmH);
 mg.setTransform(r*k,r*k/2,-r*k,r*k/2,r*X(0,0),r*Y(0,0));mg.imageSmoothingEnabled=true;mg.imageSmoothingQuality='high';
 mg.fillStyle=BASE[ZC.w.abismo?T.ABYSS:T.DEEP];mg.fillRect(0,0,N,N);mg.drawImage(mmBase,CX-MMR,CY-MMR,MMR*2,MMR*2);mg.setTransform(r,0,0,r,0,0);
 for(const b of buildings){const x=X(b.x+.5,b.y+.5),y=Y(b.x+.5,b.y+.5),q=clamp(k*1.5,3,6);mg.fillStyle='#f0e0c0';mg.fillRect(x-q*.7,y-q*.3,q*1.4,q);mg.beginPath();mg.moveTo(x-q,y-q*.2);mg.lineTo(x,y-q*1.2);mg.lineTo(x+q,y-q*.2);mg.closePath();mg.fillStyle='#c84a30';mg.fill()}
 /* cardumes: cheio com o número = sua vara pesca; só o anel = precisa de vara melhor */
 const R=clamp(mmW/46,4.5,7),t=rod().t;mg.font=`800 ${Math.round(R*1.6)}px Nunito,system-ui,sans-serif`;mg.textAlign='center';mg.textBaseline='middle';
 for(const ok of[false,true])for(const s of spots){if((s.tier<=t)!==ok)continue;const x=X(s.x,s.y),y=Y(s.x,s.y);if(x<-R||y<-R||x>mmW+R||y>mmH+R)continue;mmDot(x,y,ok?R:R*.6,s,ok)}
 /* cais: no lugar dele, ou na borda apontando a direção */
 const D=R*1.25,e=D+4,dx=X(dockEnd+.5,DY+.5)-mmW/2,dy=Y(dockEnd+.5,DY+.5)-mmH/2,f=Math.min(1,(mmW/2-e)/Math.abs(dx||1e-6),(mmH/2-e)/Math.abs(dy||1e-6));mmDock(mmW/2+dx*f,mmH/2+dy*f,D);
 /* jogador: seta na direção em que anda */
 const ux=(P.x-mmX)-(P.y-mmY),uy=((P.x-mmX)+(P.y-mmY))/2,mv=Math.hypot(ux,uy);if(mv>.01){if(mv<3)mmA=Math.atan2(uy,ux);mmX=P.x;mmY=P.y}
 mg.save();mg.translate(mmW/2,mmH/2);mg.rotate(mmA);const q=R*1.25;mg.beginPath();mg.moveTo(q*1.2,0);mg.lineTo(-q*.8,q*.85);mg.lineTo(-q*.35,0);mg.lineTo(-q*.8,-q*.85);mg.closePath();mg.lineJoin='round';mg.lineWidth=3.5;mg.strokeStyle='#10161e';mg.stroke();mg.fillStyle='#fff6d8';mg.fill();mg.restore()}

// ---------- HUD
const TUT=[
 ['1/4 · Ache um cardume','Os <b>círculos brancos borbulhando</b> na água são cardumes. O número em cima (T1, T2...) é o tier: sua vara pesca cardumes até o tier dela. Vá até a beira d\'água perto de um <b>T1</b>.'],
 ['2/4 · Arremesse','Mire no cardume e <b>SEGURE o clique</b> (ou Espaço) para carregar a força. <b>Solte</b> para lançar a isca bem em cima dos círculos.'],
 ['3/4 · Fisgue','Agora espere a boia... Quando aparecer um <b>!</b> amarelo sobre sua cabeça, <b>clique rápido</b> (ou aperte Espaço) para fisgar!'],
 ['4/4 · Cabo de guerra','<b>Segure</b> para puxar a boia → e <b>solte</b> para ela voltar ←. O peixe dá puxões! Fique no <span class="g">VERDE</span> para encher a barra dourada. <span class="y">Amarelo</span> = perigo, perde progresso. <span class="r">Vermelho</span> = a linha arrebenta!']];
function tutShow(){const t=$('#tut');if(S.tut>=4||!started||curPanel||DL.on){t.classList.add('hide');return}
 const i=F.st==='reel'?3:F.st==='wait'||F.st==='bite'||F.st==='fly'?2:F.st==='charge'||nearSpot()?1:0;
 if(t.dataset.i!==String(i)){t.dataset.i=i;$('#tutn').textContent='Tutorial de pesca · '+TUT[i][0];$('#tutt').innerHTML=TUT[i][1]}t.classList.remove('hide')}
function nearSpot(){return spots.some(s=>s.tier<=rod().t&&Math.hypot(s.x-P.x,s.y-P.y)<rodStats(rod()).range+.5)}
function tutDone(){if(S.tut>=4)return;S.tut=4;save();$('#tut').classList.add('hide');toast('Tutorial concluído! Venda seus peixes no Mercado e ganhe fama. Dúvidas? Aperte H para abrir o Guia.')}
$('#tutskip').onclick=e=>{e.stopPropagation();S.tut=4;save();$('#tut').classList.add('hide')};
function hud(){const c=chr(),f=S.fame,lv=level(f),tr=tierOf(f);
 $('#hport').src=portrait(c);const hn=$('#hname');hn.textContent=nick();hn.style.color='var(--cream)';const cs=document.createElement('small');cs.textContent='Pescador: '+c.n;cs.style.color=RAR[c.r].c;hn.appendChild(cs);
 $('#hlvl').textContent=`Nv ${lv} · Pescador ${TIERN[tr]} (T${tr})`;
 const a=6*(lv-1)**2,b=6*lv**2;$('#hfame').style.width=clamp((f-a)/(b-a),0,1)*100+'%';
 $('#hcoin').textContent=fmt(S.coins);const hb=$('#hbag');hb.textContent=`Bolsa ${S.bag.length}/${bagCap()} · ${fmt(bagKg())}/${fmt(bagCapKg())} kg`;hb.classList.toggle('full',!!bagFull())}
/* dica que aparece uma vez só por save */
function tipOnce(id,m){if(S.tips[id])return;S.tips[id]=1;toast('💡 '+m)}
let zoneTxt='';
