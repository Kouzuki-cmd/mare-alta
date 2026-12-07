/* Maré Alta · gear.js */
/* ---------- equipamentos com tier e qualidade: varas (Elara) e bolsas (Tião) seguem exatamente as mesmas regras */
const GEAR={
 rod:{L:'rods',E:'rodEq',P:RODP,name:rodName,icon:r=>`<img src="${rodIcon(r)}" alt="">`,big:r=>`<img class="wide" src="${rodIcon(r)}" alt="">`,
  stat:r=>{const s=rodStats(r);return`Alcance ${s.range.toFixed(1)} · sorte +${pct(s.luck)}% · faixa verde +${(s.zone*100).toFixed(1)}% · mordida ${Math.round((1-s.bite)*100)}% mais rápida`},
  one:'Vara',make:'Forjar',fresh:'uma vara nova',sum:t=>`Pesca cardumes até T${t} · alcance ${rodStats({t,q:0}).range.toFixed(1)}`,intro:'A <b>vara</b> define até qual tier de cardume você pesca.'},
 bag:{L:'bags',E:'bagEq',P:BAGP,name:bagName,icon:r=>`<img class="bagi" src="${bagIcon(r)}" alt="">`,big:r=>`<img src="${bagIcon(r)}" alt="">`,
  stat:r=>{const s=bagStats(r);return`${s.n} espaços · aguenta ${fmt(s.kg)} kg`},
  one:'Bolsa',make:'Costurar',fresh:'uma bolsa nova',sum:t=>GEAR.bag.stat({t,q:0}),intro:'A <b>bolsa</b> define quantos peixes e quantos quilos você carrega.'}};
const dmv=(k,r)=>Math.max(1,Math.round(GEAR[k].P[r.t]*.25));
const qTag=q=>`<span style="color:${QUAL[q].c}">${QUAL[q].n}</span>`;
const gName=(k,r)=>`<b style="color:${TIERC[r.t]}">${GEAR[k].name(r)} (T${r.t})</b>`;
const qOdds=()=>`<div class="odds">${QUAL.map((q,i)=>`<span style="color:${q.c}">${q.n} ${QW[i]}%</span>`).join('')}</div>`;
const payBtn=(a,v,cost,txt)=>`<button class="btn sm" data-a="${a}" data-v="${v}" ${S.coins>=cost?'':'disabled'}>${S.coins>=cost?txt:'Faltam '+fmt(cost-S.coins)}</button>`;

/* loja: a peça em uso e os 8 tiers à venda. A qualidade é da peça e não muda: pra ter outra, compra de novo */
function gearShop(k,title){const G=GEAR[k],tr=tierOf(S.fame),cur=S[G.L][S[G.E]];let h='';
 if(reveal&&reveal.k==='gear'&&reveal.g===k){const r=reveal.r;h+=`<div class="reveal" style="border-color:${QUAL[r.q].c}">${G.big(r)}<div>${gName(k,r)}<small>Qualidade ${qTag(r.q)}</small><small>${G.stat(r)}</small></div></div>`}
 h+=`<p class="sub">${G.intro} A cor mostra o tier e a qualidade sai na sorte. <button class="lnk" data-a="guide" data-v="qualidade">Como funciona?</button></p>${qOdds()}`;
 h+=`<h3>Em uso</h3><div class="list"><div class="item">${G.icon(cur)}<div>${gName(k,cur)}<small>Qualidade ${qTag(cur.q)}</small><small>${G.stat(cur)}</small></div><span></span><b>Em uso</b></div></div>`;
 h+=`<p class="sub" style="margin-top:6px">Quer uma qualidade melhor? Faça outra do mesmo tier e tente a sorte. A que sobrar pode ser desmontada na Bolsa (I) por 25% do preço.</p>`;
 h+=`<h3>${G.make} ${G.fresh}</h3><div class="list">`;
 for(let t=1;t<=8;t++){const ok=tr>=t;h+=`<div class="item">${G.icon({t})}<div>${gName(k,{t})}<small>${ok?G.sum(t):req(t)}</small></div><span class="price">${fmt(G.P[t])}</span>${ok?payBtn('forge',k+':'+t,G.P[t],G.make):'<button class="btn sm" disabled>Bloqueada</button>'}</div>`}
 return[title,h+'</div>']}
PANELS.varas=()=>gearShop('rod','Ferreiro de Varas');
PANELS.bolsas=()=>gearShop('bag','Ateliê do Bolseiro');

/* aba do inventário: o que você tem, do melhor pro pior */
function gearList(k){const G=GEAR[k];return'<div class="list">'+S[G.L].map((r,i)=>({r,i})).sort((a,b)=>b.r.t-a.r.t||b.r.q-a.r.q).map(({r,i})=>`<div class="item">${G.icon(r)}<div>${gName(k,r)}<small>Qualidade ${qTag(r.q)}</small><small>${G.stat(r)}</small></div><span></span>${S[G.E]===i?'<b>Em uso</b>':`<span class="seg"><button class="btn sm" data-a="eqgear" data-v="${k}:${i}">Usar</button><button class="btn sm" data-a="dismantle" data-v="${k}:${i}" title="Devolve 25% do preço">Desmontar +${fmt(dmv(k,r))}</button></span>`}</div>`).join('')+'</div>'}
/* medidores de espaços e quilos */
function meters(){const M=(n,v,m,u)=>`<div class="bm"><span>${n}</span><div class="meter"><i style="width:${clamp(v/m,0,1)*100}%;background:${v>=m?'#c8402e':v>=m*.8?'#d8982a':'#4a9a5a'}"></i></div><b>${fmt(v)} / ${fmt(m)}${u}</b></div>`;return M('Espaços',S.bag.length,bagCap(),'')+M('Peso',bagKg(),bagCapKg(),' kg')}
/* e de onde vem cada parte */
function bagMeters(){const b=bagStats(bagOn()),bt=boat(),cx=Math.round(cb('bag'));
 return`${meters()}<p class="sub">${bagName(bagOn())}: ${b.n} espaços e ${fmt(b.kg)} kg${bt?` · ${bt.n}: +${bt.bag} espaços e +${fmt(bt.kg)} kg`:''}${cx?` · ${chr().n}: +${cx} espaços`:''}. Enche quando acaba um dos dois. <button class="lnk" data-a="guide" data-v="bolsa">Saiba mais</button></p>`}

/* ações: v = "rod:3" (tier ao fabricar, posição na lista nas outras) */
function gearArg(a,v){if(!['forge','eqgear','dismantle'].includes(a))return null;const[k,n]=v.split(':');return a==='forge'?{t:+n,q:0}:S[GEAR[k].L][+n]||null}
/* devolve true quando nada mudou e o clique deve parar aqui */
function gearAct(a,v){if(!['forge','eqgear','dismantle'].includes(a))return false;
 const[k,ns]=v.split(':'),n=+ns,G=GEAR[k],L=S[G.L],ding=q=>q>=3?jingle():snd(700,.15,'square',.06);
 if(a==='forge'){if(!(n>=1&&n<=8)||tierOf(S.fame)<n||S.coins<G.P[n])return true;S.coins-=G.P[n];const r={t:n,q:wroll(QW)},cur=L[S[G.E]],up=r.t>cur.t||(r.t===cur.t&&r.q>cur.q);L.push(r);
  if(up&&(k!=='bag'||bagFits(S.charEq,S.boatEq,L.length-1)))S[G.E]=L.length-1;else toast(up?'Bolsa guardada: venda alguns peixes antes de trocar.':`${G.one} guardada no inventário (I): a que você está usando é melhor.`);
  reveal={k:'gear',g:k,r};ding(r.q);return false}
 const r=L[n];if(!r)return true;
 if(a==='eqgear'){if(k==='bag'&&!bagFits(S.charEq,S.boatEq,n)){toast('Seus peixes não cabem nessa bolsa. Venda alguns antes.');return true}S[G.E]=n;return false}
 if(n===S[G.E]||L.length<2)return true;const g=dmv(k,r);S.coins+=g;L.splice(n,1);if(S[G.E]>n)S[G.E]--;toast(`${G.name(r)} desmontada: +${fmt(g)} moedas.`);snd(500,.08,'square',.04);return false}
