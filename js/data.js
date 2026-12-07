/* Maré Alta · data.js */
// ---------- dados do jogo
const RAR=[{n:'Comum',c:'#e6e1d6'},{n:'Incomum',c:'#7fe07f'},{n:'Raro',c:'#6cbcff'},{n:'Épico',c:'#d08cff'},{n:'Lendário',c:'#ffcc4a'}];
const TIERN=['','Novato','Aprendiz','Iniciante','Adepto','Perito','Mestre','Grão-Mestre','Ancião'];
/* cor de cada tier, a mesma em cardumes, varas, bolsas e peixes: cinza, bronze, verde, azul, vermelho, laranja, amarelo e branco com dourado */
const TIERC=['','#b4b4b4','#d08a4a','#5ad83e','#4aa0ff','#ff4a4a','#ff9a2a','#ffe040','#ffffff'],TGOLD='#e8b030';
const tierTrim=t=>t===8?TGOLD:sh(TIERC[t],-.4);
const FAME_REQ=[0,0,80,400,2500,9000,27000,80000,200000];
const TIERV=[0,8,16,35,70,140,280,560,1100],TIERF=[0,10,20,45,90,180,350,700,1400],RARM=[1,1.8,3.5,7,15];
const BIOMES={anzol:{n:'Anzol',ic:'⚓'},fogo:{n:'Fogo',ic:'🔥'},gelo:{n:'Gelo',ic:'❄️'},floresta:{n:'Floresta',ic:'🌲'},pantano:{n:'Pântano',ic:'🐊'}};
/* zonas (mapas). w = águas da zona: nome, tiers dos cardumes, quantos cardumes (q) e raridade (rar: cada tier acima aparece rar vezes menos; padrão .5; ou tw: peso de cada tier). r = raio onde nasce a maioria dos cardumes (alguns ainda nascem no mar todo). isle = raio da ilha, abyss = distância do centro onde começa o abismo. cls = classe de barco pra chegar. soon = ainda não construída */
const ZONES={
 anzol:{n:'Ilha do Anzol',bio:'anzol',tier:0,N:420,isle:45,abyss:82,cls:0,w:{lago:{n:'Lago Sereno',t:[1,3],q:18,tw:[42,42,16],min:{1:6,2:7,3:2}},costa:{n:'Costa Dourada',t:[1,4],q:42,tw:[38,41,15,6],min:{1:12,2:16,3:5}},mar:{n:'Mar Aberto',t:[1,6],q:172,tw:[15,25,22,77,25,8],min:{1:10,2:18,3:15},deep:4},abismo:{n:'Abismo Azul',t:[6,8],q:205,tw:[80,16,4]}}},
 fogo1:{n:'Ilha Brasa',bio:'fogo',tier:1,N:420,isle:58,cls:1,seed:101,w:{lago:{n:'Lagoa Termal',t:[1,3],q:16},costa:{n:'Costa de Cinzas',t:[1,3],q:34},mar:{n:'Mar Fumegante',t:[2,3],q:200,rar:.32}}},
 fogo2:{n:'Caldeira Rubra',bio:'fogo',tier:2,cls:2,ft:[3,6],soon:1},fogo3:{n:'Coração do Vulcão',bio:'fogo',tier:3,cls:3,ft:[6,8],soon:1},
 gelo1:{n:'Ilha Geada',bio:'gelo',tier:1,cls:1,ft:[1,3],soon:1},gelo2:{n:'Fiorde Cristal',bio:'gelo',tier:2,cls:2,ft:[3,6],soon:1},gelo3:{n:'Trono Glacial',bio:'gelo',tier:3,cls:3,ft:[6,8],soon:1},
 floresta1:{n:'Bosque Ribeirinho',bio:'floresta',tier:1,cls:1,ft:[1,3],soon:1},floresta2:{n:'Mata Profunda',bio:'floresta',tier:2,cls:2,ft:[3,6],soon:1},floresta3:{n:'Selva Ancestral',bio:'floresta',tier:3,cls:3,ft:[6,8],soon:1},
 pantano1:{n:'Brejo Manso',bio:'pantano',tier:1,cls:1,ft:[1,3],soon:1},pantano2:{n:'Charco Sombrio',bio:'pantano',tier:2,cls:2,ft:[3,6],soon:1},pantano3:{n:'Pântano Abissal',bio:'pantano',tier:3,cls:3,ft:[6,8],soon:1}};
for(const k in ZONES)ZONES[k].id=k;
const ZINFO=ZONES.anzol.w;
const HAB={lago:'Lago',costa:'Costa',mar:'Alto mar',abismo:'Abismo'};
const FISH=[
['lambari','Lambari','lago',1,0,'normal','#b9c4c9','#eef3f5','#e0a040',.05,.2],
['tilapia','Tilápia','lago',1,0,'round','#7c8f8a','#c9d6cf','#56665f',.4,2],
['carpa','Carpa','lago',2,0,'round','#b88a3c','#e8cc8a','#8a5a20',1,6],
['traira','Traíra','lago',2,1,'long','#6b6a3c','#b6b07a','#4a4a26',.8,4],
['tucunare','Tucunaré','lago',3,2,'normal','#c9b23a','#efe08a','#d05030',1.5,8],
['pirarucu','Pirarucu','lago',3,3,'long','#5a5a4a','#d06040','#b03a2a',20,120],
['koi','Koi Celestial','lago',3,4,'round','#f4f4f4','#ffffff','#e8462e',2,9],
['sardinha','Sardinha','costa',1,0,'long','#7aa6c8','#e4eef6','#4f7aa0',.05,.15],
['tainha','Tainha','costa',1,0,'normal','#8d9aa6','#dfe5ea','#5f6c78',.5,3],
['xareu','Xaréu','costa',2,0,'normal','#5f7f9a','#d4e0ea','#e0b040',.5,4],
['corvina','Corvina','costa',2,1,'normal','#a89a78','#ece4cc','#7a6a48',.5,5],
['robalo','Robalo','costa',3,1,'normal','#9fb3a8','#eef2ee','#4f6b5c',1,9],
['pargo','Pargo-Rosa','costa',3,1,'normal','#e07a7a','#f8c9c0','#c04a4a',1,6],
['baiacu','Baiacu Espinhoso','costa',3,2,'round','#d9c070','#f6ecc0','#8a7030',.3,2],
['linguado','Linguado','costa',4,2,'ray','#9b8460','#d8c8a8','#6b5430',1,7],
['arraia','Arraia Pintada','costa',4,3,'ray','#5c6b80','#c8d0dc','#3a4558',10,60],
['sereia','Peixe-Sereia','costa',4,4,'long','#5ad0c0','#f0c0d0','#e070b0',3,12],
['manjuba','Manjubinha','mar',1,0,'long','#a8c4d0','#f2f6f4','#6f93a8',.03,.12],
['xixarro','Xixarro','mar',2,0,'normal','#6f9a8c','#e6efe4','#d8b048',.2,1.2],
['voador','Peixe-Voador','mar',2,1,'long','#4a7ac0','#dfeaf8','#8fd0f0',.2,.9],
['bonito','Bonito','mar',3,0,'normal','#35608c','#d6dfe8','#1f3f60',2,9],
['olhoboi','Olho-de-Boi','mar',3,2,'normal','#8a9a70','#f0ead0','#e0b83a',5,35],
['cavala','Cavala','mar',4,0,'long','#3c6e9a','#d8e4ee','#244a6e',.5,2],
['barracuda','Barracuda','mar',4,2,'long','#6f8496','#e2e8ee','#2e3e4e',3,15],
['atum','Atum','mar',5,0,'normal','#2a4a7a','#c8d4e4','#e0c040',20,200],
['dourado','Dourado-do-Mar','mar',4,1,'normal','#e0c030','#f6e690','#40a060',5,25],
['espada','Peixe-Espada','mar',5,2,'long','#4a5e8a','#cfd8e8','#2a3a60',50,300],
['martelo','Tubarão-Martelo','mar',6,2,'shark','#7a8a98','#e6eaee','#5a6a78',100,500],
['marlim','Marlim-Azul','mar',6,3,'long','#2050a0','#d0dcf0','#3070d0',80,600],
['leviata','Leviatã Jovem','mar',6,4,'eel','#3a7a8a','#a0e0d0','#ffd040',300,900],
['lanterna','Peixe-Lanterna','abismo',6,0,'round','#2a2a40','#4a4a70','#7affe0',.1,.6],
['enguia','Enguia Abissal','abismo',6,1,'eel','#3a2a5a','#6a5a9a','#a080ff',2,15],
['lula','Lula Gigante','abismo',7,2,'squid','#c05050','#f0a0a0','#902020',50,400],
['diabo','Peixe-Diabo','abismo',7,3,'round','#3a3030','#6a5050','#ffe060',5,30],
['fantasma','Peixe-Fantasma','abismo',8,2,'long','#d8e8f0','#ffffff','#a0c8e0',3,20],
['celacanto','Celacanto','abismo',8,3,'normal','#3a4a6a','#8a9aba','#5a6a8a',40,90],
['kraken','Kraken Bebê','abismo',8,4,'squid','#8a3ab0','#d0a0f0','#ff60c0',200,1000],
].map(([id,n,z,t,r,shape,b,be,f,k0,k1])=>({id,n,z,t,r,shape,b,be,f,k0,k1,bio:'anzol'}));
/* peixes do bioma Fogo (Ilha Brasa, T1–T3) */
FISH.push(...[
['brasinha','Brasinha','lago',1,0,'normal','#d05a30','#f8b070','#f0d040',.05,.3],
['carpa_cinza','Carpa-Cinza','lago',2,0,'round','#6a6260','#b8aca4','#e05a2a',1,5],
['salamandra','Peixe-Salamandra','lago',3,2,'eel','#c03a20','#f09040','#ffd040',.5,3],
['enguia_brasa','Enguia-Brasa','lago',2,1,'eel','#8a2a1a','#e07040','#ffb030',.4,2.5],
['dragao_lagoa','Dragãozinho da Lagoa','lago',3,3,'long','#a02040','#f07060','#ffd060',1,6],
['tainha_rubra','Tainha-Rubra','costa',1,0,'normal','#b04a3a','#f0c0a8','#7a2a20',.5,3],
['obsidiana','Peixe-Obsidiana','costa',2,1,'normal','#2a2228','#5a4a58','#ff7040',.5,4],
['baiacu_lava','Baiacu-de-Lava','costa',3,2,'round','#e06020','#ffd080','#a02010',.3,2],
['arraia_magma','Arraia-de-Magma','costa',3,3,'ray','#3a2a2a','#ff8a3a','#ffd040',8,40],
['cavala_fogo','Cavala-de-Fogo','mar',2,1,'long','#c04030','#f8d0b0','#ff9030',.5,3],
['dourado_brasa','Dourado-Brasa','mar',3,1,'normal','#f0a020','#fff0a0','#d04020',4,20],
['atum_cinza','Atum-Cinzento','mar',2,0,'normal','#4a4446','#c8bcb8','#e06a30',8,60],
['espadarte_lava','Espadarte-de-Lava','mar',3,3,'long','#5a1a14','#f0a070','#ff6020',30,150],
['fenix','Peixe-Fênix','mar',3,4,'long','#ff6020','#ffe060','#ff2050',2,12],
].map(([id,n,z,t,r,shape,b,be,f,k0,k1])=>({id,n,z,t,r,shape,b,be,f,k0,k1,bio:'fogo'})));
const AFISH=FISH.filter(f=>f.bio==='anzol');
const JUNK=[{id:'alga',n:'Alga Marinha',shape:'weed',v:3},{id:'bota',n:'Bota Velha',shape:'boot',v:1},{id:'garrafa',n:'Garrafa com Mensagem',shape:'bottle',v:150}].map(j=>({...j,z:'*',t:1,r:-1,k0:.3,k1:.6,junk:true}));
const SP={};[...FISH,...JUNK].forEach(f=>SP[f.id]=f);
const fishWater=f=>{const z=Object.values(ZONES).find(q=>q.bio===f.bio&&q.w&&q.w[f.z]);return z?z.w[f.z].n:(HAB[f.z]||'')};
/* grupos da Coleção: um por bioma + água */
const DEXG=[];{const seen=new Set();for(const k in ZONES){const Z=ZONES[k];if(!Z.w)continue;for(const z in Z.w){const key=Z.bio+z;if(seen.has(key)||!FISH.some(f=>f.bio===Z.bio&&f.z===z))continue;seen.add(key);DEXG.push({bio:Z.bio,z,h:Z.bio==='anzol'?Z.w[z].n:BIOMES[Z.bio].ic+' '+BIOMES[Z.bio].n+' · '+Z.w[z].n})}}}
const QUAL=[{n:'Normal',c:'#d6d0c4'},{n:'Boa',c:'#7fe07f'},{n:'Excepcional',c:'#6cbcff'},{n:'Excelente',c:'#d08cff'},{n:'Obra-prima',c:'#ffcc4a'}];
const QW=[60,25,10,4,1];
const RODP=[0,40,100,350,1700,6000,16000,42000,105000];
/* bolsas: preço, espaços e quilos da qualidade Normal em cada tier (a conta com qualidade fica em bagStats) */
const BAGP=[0,30,60,150,600,2000,5500,14000,35000],BAGN=[0,25,29,33,37,41,45,50,55],BAGK=[0,30,60,150,320,1100,2200,3500,5500];
// c: skin hair shirt pants | hat/hatT | long beard mus apron goggles ear
const CHARS=[
{id:'ze',n:'Zé do Anzol',r:0,c:{skin:'#f0c090',hair:'#5a3a1e',shirt:'#3d7fc0',pants:'#5a4630',hat:'#e8c860',hatT:'straw'},d:'Pescador de raiz. Sem bônus, muito coração.',b:{}},
{id:'lia',n:'Lia Ribeirinha',r:0,c:{skin:'#c88a5a',hair:'#2a1a10',shirt:'#e08040',pants:'#3a4a5a',long:1},d:'+15% especialização no Lago',b:{specLago:.15}},
{id:'tonho',n:'Tonho Maré',r:1,c:{skin:'#e8b080',hair:'#8a5a2a',shirt:'#c8c0a8',pants:'#2a4a7a',hat:'#2a4a7a',hatT:'cap',beard:'#8a5a2a'},d:'+10% de fama',b:{fame:.10}},
{id:'marina',n:'Marina Vela',r:1,c:{skin:'#f0c8a0',hair:'#c04020',shirt:'#40a0a0',pants:'#e8e0d0',hat:'#d04040',hatT:'bandana',long:1},d:'Barcos +25% velocidade e +5 espaços na bolsa',b:{boat:.25,bag:5}},
{id:'coral',n:'Capitã Coral',r:2,c:{skin:'#a06a40',hair:'#1a1010',shirt:'#c03040',pants:'#2a2a3a',hat:'#1a1a2a',hatT:'captain',long:1},d:'+25% sorte no Mar e no Abismo',b:{luckSea:.25}},
{id:'bento',n:'Bento Paciência',r:2,c:{skin:'#e0b090',hair:'#d0d0d0',shirt:'#6a8a40',pants:'#4a3a2a',hat:'#a08040',hatT:'straw',beard:'#d8d8d8'},d:'Peixes mordem 30% mais rápido, faixa verde maior',b:{bite:.3,zone:.03}},
{id:'netuno',n:'Velho Netuno',r:3,c:{skin:'#d8a880',hair:'#f0f0f0',shirt:'#e0b020',pants:'#20304a',hat:'#20304a',hatT:'captain',beard:'#f4f4f4'},d:'+25% fama e +20% sorte',b:{fame:.25,luck:.2}},
{id:'iara',n:'Iara, a Encantada',r:4,c:{skin:'#a8d8c8',hair:'#20a080',shirt:'#e070b0',pants:'#40c0b0',long:1,flower:1},d:'Faixa verde muito maior, +40% sorte, +20% valor',b:{zone:.06,luck:.4,value:.2}},
];
const CHW=[55,28,12,4,1];
const CH={};CHARS.forEach(c=>CH[c.id]=c);
/* gift: não se vende, é prêmio das missões iniciais (p fica só pra conversão de saves antigos) */
const BOATS=[
{id:'jangada',n:'Jangada',gift:1,p:600,v:2.6,t:1,hull:'#a07040',stripe:'#d0a060',bag:10,kg:100,d:'Leva você ao Mar Aberto e às ilhas T1 (como a Ilha Brasa).'},
{id:'bote',n:'Bote a Vela',p:6000,v:3.6,t:2,hull:'#5a7aa0',stripe:'#f0f0e0',sail:'#f4ecd8',bag:25,kg:800,d:'Enfrenta as ondas bravas do Abismo Azul.'},
{id:'traineira',n:'Traineira Real',p:50000,v:4.6,t:3,hull:'#8a2a2a',stripe:'#ffc940',sail:'#d04040',cabin:1,bag:50,kg:2500,luck:.15,d:'Rápida, espaçosa e +15% sorte.'},
];
const BT={};BOATS.forEach(b=>BT[b.id]=b);
const ABYSS_CLS=2,boatCls=c=>BOATS.find(b=>b.t===c),canAbyss=b=>!!b&&b.t>=ABYSS_CLS;// regra do Abismo num lugar só
const RECRUIT=300;

