/* Maré Alta · travel.js */
/* ---------- mapa-múndi e viagem de barco entre as zonas */
let traveling=false;
const maxBoatCls=()=>Math.max(0,...S.boats.map(id=>BT[id]?BT[id].t:0));
const canTravel=Z=>!Z.soon&&maxBoatCls()>=Z.cls;
/* perto do cais: em pé nas tábuas, ou de barco encostado nele */
function atDock(){const tx=Math.floor(P.x),ty=Math.floor(P.y);if(!P.boat)return at(tx,ty)===T.DOCK;return Math.abs(P.y-(DY+.5))<2.2&&P.x>dockX0-1&&P.x<dockEnd+2.5}
function openWorld(){if(traveling||DL.on)return;if(!atDock()){toast('Vá até o cais para abrir o mapa-múndi ⛵');return}openPanel('mundo')}
function loadZone(id){genZone(id);buildLayers();buildMM();respawnAll();parts.length=0;hitStop=0;curAct=null;prT='';EL.prompt.classList.add('hide');
 P.x=dockX0+1.5;P.y=DY+.5;P.boat=false;P.bv=0;path=null;pendAct=null;mark=null;
 const p=iso(P.x,P.y);cam.x=p.x;cam.y=p.y;S.zone=id;save();zoneTxt='';hudSlow()}
function travelTo(id){const Z=ZONES[id];if(traveling||!Z||id===ZC.id)return;
 if(!canTravel(Z)){errSfx();toast(Z.soon?'Essa ilha ainda está sendo construída 🔨':boatCls(Z.cls).gift?'Precisa da Jangada, presente do Capitão Silas ao completar as missões iniciais.':`Precisa de: ${boatCls(Z.cls).n} ou um barco melhor (Estaleiro).`);return}
 closePanel();cancelLine();keys.clear();traveling=true;
 const t=$('#travel');$('#trT').textContent=Z.n;t.classList.remove('hide');requestAnimationFrame(()=>t.classList.add('on'));snd(330,.2,'sine',.05);
 setTimeout(()=>{guard(loadZone,id,()=>location.reload());/* se a ilha falhar, volta pro último save em vez de travar */setTimeout(()=>{t.classList.remove('on');setTimeout(()=>{t.classList.add('hide');traveling=false;toast(`Você chegou em ${Z.n}!`)},450)},900)},500)}
const zRange=Z=>Z.w?[Math.min(...Object.values(Z.w).map(w=>w.t[0])),Math.max(...Object.values(Z.w).map(w=>w.t[1]))]:Z.ft;
function zoneRow(Z){const here=Z.id===ZC.id,[a,b]=zRange(Z);let right;
 if(here)right='<span class="here">Você está aqui</span>';
 else if(Z.soon)right='<span class="soon">Em breve</span>';
 else if(!canTravel(Z))right=`<button class="btn sm" disabled>Precisa: ${boatCls(Z.cls).n}</button>`;
 else right=`<button class="btn sm" data-a="travel" data-v="${Z.id}">Viajar</button>`;
 const w=Z.w?Object.values(Z.w).map(x=>x.n).join(' · '):'Ainda não explorada';
 return`<div class="item zrow ${Z.soon?'lock':''}"><span class="zt">${Z.tier?'T'+Z.tier:'⚓'}</span><div><b>${Z.n}</b><small>Peixes T${a}–T${b} · ${w}</small></div>${right}</div>`}
PANELS.mundo=()=>{let h=`<p class="sub">Escolha o destino. Ilhas de tier mais alto pedem um barco melhor (veja no Estaleiro).</p><div class="list">${zoneRow(ZONES.anzol)}</div>`;
 for(const bio of['fogo','gelo','floresta','pantano']){h+=`<h3>${BIOMES[bio].ic} ${BIOMES[bio].n}</h3><div class="list">`;for(let t=1;t<=3;t++)h+=zoneRow(ZONES[bio+t]);h+='</div>'}
 return['Mapa-múndi',h]};
