/* Maré Alta · achievements.js */
/* ---------- conquistas: todas medem evolução. v() = valor atual, n = meta. Uma vez ganha, fica em S.ach pra sempre */
const fishTotal=()=>FISH.reduce((a,f)=>a+(S.dex[f.id]?S.dex[f.id].n:0),0);
const speciesN=()=>FISH.filter(f=>S.dex[f.id]).length,rarN=r=>FISH.filter(f=>f.r===r&&S.dex[f.id]).length;
const specMax=()=>Math.max(...Object.values(S.spec).map(specLv)),crewN=()=>Object.keys(S.chars).length,starMax=()=>Math.max(...Object.values(S.chars));
const rodMax=()=>Math.max(...S.rods.map(r=>r.t)),bagMax=()=>Math.max(...S.bags.map(r=>r.t)),qualMax=()=>Math.max(...S.rods.map(r=>r.q),...S.bags.map(r=>r.q)),yes=b=>b?1:0;
/* peixes do Mar Aberto: todos e só os miúdos (T1–T3), contados pelos dados */
const SEAF=AFISH.filter(f=>f.z==='mar'),SEAS=SEAF.filter(f=>f.t<ZINFO.mar.deep),gotN=L=>L.filter(f=>S.dex[f.id]).length;
const LEGN=FISH.filter(f=>f.r===4).length;
const ACHG=[
 ['🎖️ Fama',[2,3,4,5,6,7,8].map(t=>({id:'fama'+t,n:'Pescador '+TIERN[t],d:`Chegue ao tier T${t}`,v:()=>S.fame,m:FAME_REQ[t]}))],
 ['🎣 Varas',[[2,'Primeira forja'],[4,'Vara de respeito'],[6,'Pronta pro Abismo'],[8,'O ápice da forja']].map(([t,n])=>({id:'vara'+t,n,d:`Tenha uma vara T${t} ou melhor`,v:rodMax,m:t}))],
 ['🎒 Bolsas e qualidade',[[2,'Cabe mais um'],[4,'Alça reforçada'],[6,'Carga pesada'],[8,'Sem fundo']].map(([t,n])=>({id:'bolsa'+t,n,d:`Tenha uma bolsa T${t} ou melhor`,v:bagMax,m:t})).concat([
  {id:'excelente',n:'Olho clínico',d:'Tenha uma vara ou bolsa Excelente ou melhor',v:()=>yes(qualMax()>=3),m:1},
  {id:'obraprima',n:'Obra de uma vida',d:'Tenha uma vara ou bolsa Obra-prima',v:()=>yes(qualMax()>=4),m:1}])],
 ['🐟 Capturas',[[1,'O primeiro de muitos'],[50,'Mão firme'],[250,'Rede? Que rede?'],[750,'Terror dos cardumes'],[2000,'Mil histórias de pescador']].map(([m,n])=>({id:'peixe'+m,n,d:m>1?`Pesque ${fmt(m)} peixes`:'Pesque seu primeiro peixe',v:fishTotal,m}))],
 ['📖 Coleção',[[10,'Curioso'],[20,'Estudioso das águas'],[35,'Naturalista'],[FISH.length,'Enciclopédia viva']].map(([m,n],i)=>({id:'especie'+(i+1),n,d:m===FISH.length?`Descubra todas as ${m} espécies`:`Descubra ${m} espécies`,v:speciesN,m})).concat([
  {id:'marmiudo',n:'Miudezas do mar',d:`Descubra os ${SEAS.length} peixes T1 a T3 do Mar Aberto`,v:()=>gotN(SEAS),m:SEAS.length},
  {id:'martodo',n:'Senhor do Mar Aberto',d:`Descubra todas as ${SEAF.length} espécies do Mar Aberto`,v:()=>gotN(SEAF),m:SEAF.length}])],
 ['💎 Raridade',[
  {id:'raro',n:'Brilho na água',d:'Pesque um peixe Raro',v:()=>rarN(2),m:1},
  {id:'epico',n:'Digno de canção',d:'Pesque um peixe Épico',v:()=>rarN(3),m:1},
  {id:'lenda1',n:'A lenda é real',d:'Pesque um peixe Lendário',v:()=>rarN(4),m:1},
  {id:'lendas',n:'Caçador de lendas',d:'Pesque todas as espécies Lendárias',v:()=>rarN(4),m:LEGN}]],
 ['⛵ Navegação',[
  {id:'jangada',n:'Palavra de capitão',d:'Tenha a Jangada',v:()=>yes(S.boats.includes('jangada')),m:1},
  {id:'brasa',n:'Sangue quente',d:'Pesque um peixe do bioma Fogo',v:()=>yes(FISH.some(f=>f.bio==='fogo'&&S.dex[f.id])),m:1},
  {id:'mar',n:'Longe da praia',d:'Pesque no Mar Aberto',v:()=>yes(caught('mar')),m:1},
  {id:'bote',n:'Vento nas velas',d:'Tenha o Bote a Vela',v:()=>yes(S.boats.includes('bote')),m:1},
  {id:'abismo',n:'Olhando pro Abismo',d:'Pesque no Abismo Azul',v:()=>yes(caught('abismo')),m:1},
  {id:'traineira',n:'Realeza do mar',d:'Tenha a Traineira Real',v:()=>yes(S.boats.includes('traineira')),m:1}]],
 ['🌊 Especialização',[[10,'Conhece a maré'],[25,'Íntimo das águas'],[50,'Um com a correnteza'],[100,'Mestre das águas']].map(([m,n])=>({id:'spec'+m,n,d:`Chegue ao nível ${m} de especialização numa água`,v:specMax,m}))],
 ['🍻 Tripulação',[
  {id:'trip2',n:'Boa companhia',d:'Recrute um pescador',v:()=>crewN()-1,m:1},
  {id:'trip5',n:'Mesa cheia',d:'Tenha 5 pescadores',v:crewN,m:5},
  {id:'tripall',n:'Família do mar',d:`Tenha todos os ${CHARS.length} pescadores`,v:crewN,m:CHARS.length},
  {id:'star5',n:'Cinco estrelas',d:'Leve um pescador a 5 estrelas',v:starMax,m:5}]],
 ['💰 Comércio',[[1000,'Primeiro milhar'],[10000,'Freguês do Barnabé'],[100000,'Magnata do pescado'],[500000,'Dono do mercado']].map(([m,n])=>({id:'moeda'+m,n,d:`Ganhe ${fmt(m)} moedas vendendo peixes`,v:()=>S.earned,m}))]];
const ACH=ACHG.flatMap(g=>g[1]);
const achN=()=>ACH.filter(a=>S.ach[a.id]).length;
let achFirst=true;
/* chamado pelo HUD (~3x por segundo). Na primeira checagem, o que o save já merecia entra num aviso só */
function checkAch(){if(!started)return;const got=ACH.filter(a=>!S.ach[a.id]&&a.v()>=a.m);const first=achFirst;achFirst=false;if(!got.length)return;
 for(const a of got)S.ach[a.id]=Date.now();save();
 if(first&&got.length>1)achToast(`${got.length} conquistas liberadas pelo que você já fez! Aperte J para ver.`);
 else for(const a of got)achToast('Conquista: '+a.n+'!');
 setTimeout(jingle,600);if(curPanel==='conquistas')renderPanel()}
function achToast(m){toast('🏆 '+m);$('#toasts').lastChild.classList.add('ach')}
PANELS.conquistas=()=>{const k=achN();let h=`<div class="row"><b>${k} de ${ACH.length} conquistas</b><span>Tempo de jogo: ${playTxt()}</span></div><div class="meter"><i style="width:${k/ACH.length*100}%;background:linear-gradient(#ffe27a,#d89a20)"></i></div>`;
 for(const[t,L]of ACHG){h+=`<h3>${t} <small>${L.filter(a=>S.ach[a.id]).length}/${L.length}</small></h3><div class="achs">`;
  for(const a of L){const ok=S.ach[a.id],v=Math.min(a.v(),a.m);h+=`<div class="acv ${ok?'ok':''}"><i>${ok?'🏆':'🔒'}</i><div><b>${a.n}</b><small>${a.d}</small>${ok?`<small class="dt">Conquistada em ${new Date(ok).toLocaleDateString('pt-BR')}</small>`:a.m>1?`<div class="meter"><i style="width:${v/a.m*100}%;background:linear-gradient(90deg,#2a7ab0,#6fd0f0)"></i></div><small>${fmt(v)} / ${fmt(a.m)}</small>`:''}</div></div>`}
  h+='</div>'}
 return['Conquistas',h]};
