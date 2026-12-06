/* Maré Alta · hud.js */
// ---------- minimapa
const mmc=$('#mmc'),mg=mmc.getContext('2d');let mmBase;
function buildMM(){mmc.width=mmc.height=Math.min(96,N);mmBase=mg.createImageData(N,N);
 const d=mmBase.data,C={};for(const t in BASE)if(!isNaN(t))C[t]=rgb(BASE[t]);
 for(let i=0;i<N*N;i++){const c=C[map[i]],k=i*4;d[k]=c[0];d[k+1]=c[1];d[k+2]=c[2];d[k+3]=255}
 for(const b of buildings)d.set([220,90,50,255],(b.y*N+b.x)*4);
 for(let x=dockX0;x<=dockEnd;x++)d.set([240,200,90,255],(DY*N+x)*4)}
buildMM();
function drawMM(){const W=mmc.width,x0=clamp(Math.floor(P.x)-W/2,0,N-W),y0=clamp(Math.floor(P.y)-W/2,0,N-W);mg.putImageData(mmBase,-x0,-y0,x0,y0,W,W);mg.save();mg.translate(-x0,-y0);for(const s of spots){const X0=Math.floor(s.x),Y0=Math.floor(s.y);if(X0<x0-2||Y0<y0-2||X0>x0+W+2||Y0>y0+W+2)continue;const sc=s.tier>=8?'#ffffff':SPOTC[s.tier];if(s.tier<=rod().t){mg.fillStyle=sc;mg.fillRect(X0-1,Y0,3,1);mg.fillRect(X0,Y0-1,1,3)}else{mg.fillStyle=sc;mg.fillRect(X0-1,Y0-1,1,1);mg.fillRect(X0+1,Y0-1,1,1);mg.fillRect(X0,Y0,1,1);mg.fillRect(X0-1,Y0+1,1,1);mg.fillRect(X0+1,Y0+1,1,1)}}
 mg.fillStyle='#ffe040';mg.fillRect(Math.floor(P.x)-1,Math.floor(P.y)-1,3,3);mg.restore();
 /* cais fora da janela: setinha na borda apontando pra ele */
 const hx=(dockX0+dockEnd)/2-x0,hy=DY-y0;if(hx<0||hy<0||hx>=W||hy>=W){const cx=W/2,cy=W/2,dx=hx-cx,dy=hy-cy,k=(W/2-3)/Math.max(Math.abs(dx),Math.abs(dy)),ax=Math.round(cx+dx*k),ay=Math.round(cy+dy*k);mg.fillStyle='#f0c85a';mg.fillRect(ax-2,ay-2,5,5);mg.fillStyle='#3a2414';mg.fillRect(ax-1,ay-1,3,3)}}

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
function tutDone(){if(S.tut>=4)return;S.tut=4;save();$('#tut').classList.add('hide');toast('Tutorial concluído! Venda seus peixes no Mercado e ganhe fama para varas melhores.')}
$('#tutskip').onclick=e=>{e.stopPropagation();S.tut=4;save();$('#tut').classList.add('hide')};
function hud(){const c=chr(),f=S.fame,lv=level(f),tr=tierOf(f);
 $('#hport').src=portrait(c);const hn=$('#hname');hn.textContent=nick();hn.style.color='var(--cream)';const cs=document.createElement('small');cs.textContent='Pescador: '+c.n;cs.style.color=RAR[c.r].c;hn.appendChild(cs);
 $('#hlvl').textContent=`Nv ${lv} · Pescador ${TIERN[tr]} (T${tr})`;
 const a=6*(lv-1)**2,b=6*lv**2;$('#hfame').style.width=clamp((f-a)/(b-a),0,1)*100+'%';
 $('#hcoin').textContent=fmt(S.coins);$('#hbag').textContent=`Bolsa ${S.bag.length}/${bagCap()}`}
let zoneTxt='';
