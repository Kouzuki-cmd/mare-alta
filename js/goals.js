/* Maré Alta · goals.js */
// ---------- jornada: objetivos em ordem
const legOf=z=>AFISH.find(f=>f.z===z&&f.r===4);
const hasRod=t=>S.rods.some(r=>r.t>=t),caught=z=>AFISH.some(f=>f.z===z&&S.dex[f.id]);
const famePr=t=>[Math.min(S.fame,FAME_REQ[t]),FAME_REQ[t]];
const tr=z=>`T${ZINFO[z].t[0]}–T${ZINFO[z].t[1]}`,minRod=z=>ZINFO[z].t[0];
/* objetivo "chegue ao tier n e forje a vara n": barra de fama até liberar, depois barra de moedas */
const rodGoal=(n,name,d)=>({t:`Chegue a ${name} (T${n}) e forje uma vara T${n}`,d:`${d} Precisa de ${fmt(FAME_REQ[n])} de fama. Vara: ${fmt(RODP[n])} moedas.`,ok:()=>hasRod(n),pr:()=>S.fame<FAME_REQ[n]?famePr(n):[Math.min(S.coins,RODP[n]),RODP[n]],u:()=>S.fame<FAME_REQ[n]?'fama':'moedas'});
const GOALS=[
 {t:'Pesque seu primeiro peixe',d:'Vá até a beira d’água, mire num cardume T1 e segure o clique.',ok:()=>FISH.some(f=>S.dex[f.id])},
 {t:'Venda peixes no Mercado',d:'Fale com o Seu Barnabé (Mercado, na vila) e venda o que pescou. Moedas compram varas, bolsas, pescadores e barcos.',ok:()=>S.sold||S.rods.length>1||S.boats.length>0},
 {t:'Chegue a Pescador Aprendiz (T2)',d:'Cada peixe dá fama. Peixes raros e de tier alto dão muito mais.',ok:()=>S.fame>=FAME_REQ[2],pr:()=>famePr(2)},
 {t:'Forje uma vara T2',d:'Com a Elara Brasa (Ferreiro de Varas). Custa '+fmt(RODP[2])+' moedas e pesca cardumes até T2.',ok:()=>hasRod(2),pr:()=>[Math.min(S.coins,RODP[2]),RODP[2]],u:'moedas'},
 rodGoal(3,'Iniciante','Com vara T3 você pesca tudo do Lago Sereno, inclusive a lenda dele.'),
 {t:'Fale com o Capitão Silas no Estaleiro',d:'Você completou as missões iniciais! O Capitão Silas (Estaleiro, perto do cais) tem uma surpresa pra você. Com ela você já pode viajar até a Ilha Brasa (aperte M no cais), que tem cardumes T1–T3 e peixes que valem mais.',ok:()=>S.boats.length>0},
 {t:'Costure uma bolsa T2 ou melhor',u:'moedas',d:'Com o Tião Retalho (Ateliê do Bolseiro, na vila), a partir de '+fmt(BAGP[2])+' moedas. A bolsa tem limite de espaços e de quilos, e peixe de mar pesa bastante.',ok:()=>S.bags.some(b=>b.t>=2),pr:()=>[Math.min(S.coins,BAGP[2]),BAGP[2]]},
 {t:'Recrute um pescador na Taverna',u:'moedas',d:'Dona Mel recruta por '+fmt(RECRUIT)+' moedas. Cada pescador tem um bônus (sorte, fama, faixa verde...).',ok:()=>Object.keys(S.chars).length>1,pr:()=>[Math.min(S.coins,RECRUIT),RECRUIT]},
 rodGoal(4,'Adepto','A Costa Dourada tem cardumes até T4. No Mar Aberto, ela já pega os peixes graúdos.'),
 {t:'Pesque no Mar Aberto',d:'De jangada, navegue pra longe da ilha (água azul escura). Cardumes '+tr('mar')+'.',ok:()=>caught('mar')},
 rodGoal(6,'Mestre','A vara T6 é obrigatória pro Abismo Azul.'),
 {t:'Compre o '+boatCls(ABYSS_CLS).n,u:'moedas',d:fmt(boatCls(ABYSS_CLS).p)+' moedas no Estaleiro. Só ele aguenta as ondas bravas do Abismo.',ok:()=>S.boats.some(b=>canAbyss(BT[b])),pr:()=>[Math.min(S.coins,boatCls(ABYSS_CLS).p),boatCls(ABYSS_CLS).p]},
 {t:'Pesque no Abismo Azul',d:'A água quase preta, bem longe da ilha. Cardumes '+tr('abismo')+'.',ok:()=>caught('abismo')},
 {t:'Pesque as 4 lendas',d:'Cada água guarda um peixe Lendário. Pesque à noite (+sorte) e use pescadores de sorte.',ok:()=>Object.keys(ZINFO).every(z=>S.dex[legOf(z).id]),pr:()=>[Object.keys(ZINFO).filter(z=>S.dex[legOf(z).id]).length,4],u:'lendas'},
 {t:'Torne-se Pescador Ancião (T8)',d:'O topo do Livro do Destino.',ok:()=>S.fame>=FAME_REQ[8],pr:()=>famePr(8)},
 {t:'Complete a Coleção do Anzol',d:'Todas as espécies das 4 águas da Ilha do Anzol.',ok:()=>AFISH.every(f=>S.dex[f.id]),pr:()=>[AFISH.filter(f=>S.dex[f.id]).length,AFISH.length],u:'espécies'}];
/* a Jangada é o prêmio das missões iniciais (as 5 primeiras, até a vara T3) */
const START_GOALS=5,startDone=()=>GOALS.slice(0,START_GOALS).every(g=>g.ok()),giftReady=()=>!S.boats.includes('jangada')&&startDone();
function curGoal(){return GOALS.findIndex(g=>!g.ok())}
let goalTxt='',lastGoal=null;
function updGoal(){const el=$('#goal');if(!started){el.classList.add('hide');return}const i=curGoal();{const gi=i<0?GOALS.length:i;if(lastGoal!==null&&gi>lastGoal){toast('Objetivo concluído: '+GOALS[gi-1].t+'!');fanfare()}lastGoal=lastGoal===null?gi:Math.max(lastGoal,gi)}
 let h;if(i<0)h='<b>Lenda dos mares!</b>Você completou toda a jornada.';else{const g=GOALS[i],p=g.pr&&g.pr();h=`<b>Objetivo: ${g.t}</b>${p?`${fmt(p[0])} / ${fmt(p[1])} ${typeof g.u==='function'?g.u():g.u||'fama'}<div class="fbar"><i style="width:${p[0]/p[1]*100}%"></i></div>`:'<small>Clique para ver como fazer</small>'}`}
 if(h!==goalTxt){goalTxt=h;el.innerHTML=h}el.classList.toggle('hide',S.tut<4&&F.st!=='idle')}
function hudSlow(){updGoal();checkAch();$('#hplay').textContent='⏱ '+playTxt();const h=hour(),hh=Math.floor(h),mm=Math.floor((h-hh)*60/10)*10;$('#hclock').textContent=`${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')}${isNight()?' · noite +sorte':''}`;
 const z=zoneAt(P.x,P.y);let t;
 if(P.boat&&z&&ZC.w[z])t=`${ZC.w[z].n} · cardumes T${zt(z)[0]}–T${zt(z)[1]}`;
 else if(ZC.id!=='anzol')t=atDock()?`Cais · ${ZC.n}`:ZC.w.lago&&Math.hypot(P.x-LX,P.y-LY)<LR+4?`Margem da ${ZC.w.lago.n}`:ZC.n;
 else{const lake=Math.hypot(P.x-LX,P.y-LY)<LR+4;t=Math.hypot(P.x-VX-3,P.y-CY)<6?'Vila do Anzol':lake?'Margem do Lago Sereno':Math.hypot(P.x-LH0.x,P.y-LH0.y)<5?'Farol do Anzol':'Ilha do Anzol · Costa Dourada à vista'}
 if(t!==zoneTxt){zoneTxt=t;$('#zone').textContent=t}if(started){const w=pickTrack();if(w!==mus.cand){mus.cand=w;mus.candT=time}if(time-mus.candT>=2)setTrack(w)}}// só troca a trilha se a zona ficar estável por 2s
function toast(m){const d=document.createElement('div');d.className='toast dark';d.textContent=m;$('#toasts').appendChild(d);while($('#toasts').children.length>3)$('#toasts').firstChild.remove();/* texto comprido fica mais tempo na tela */const ms=clamp(1400+m.length*55,3050,8000);setTimeout(()=>d.classList.add('out'),ms);setTimeout(()=>d.remove(),ms+350)}

