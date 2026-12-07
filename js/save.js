/* Maré Alta · save.js */
// ---------- estado salvo
const KEY='mareAlta.v1';
const RMQ=matchMedia('(prefers-reduced-motion: reduce)').matches;const DEF={coins:30,fame:0,spec:{lago:0,costa:0,mar:0,abismo:0},rods:[{t:1,q:0}],rodEq:0,bags:[{t:1,q:0}],bagEq:0,tips:{},chars:{ze:1},charEq:'ze',boats:[],boatEq:null,bag:[],dex:{},day:.05,met:{},nick:"",tut:0,play:0,earned:0,ach:{},zone:'anzol',opt:{mus:.55,sfx:.8,voice:.7,gfx:'alto',font:'lisa',shake:RMQ?0:1,calm:false,easy:false}};
const isObj=o=>o&&typeof o==='object'&&!Array.isArray(o);
let S=JSON.parse(JSON.stringify(DEF));
const VER=5,MIG={1:d=>{d.zone='anzol'},
 /* moedas já ganhas: o mínimo que dá pra saber pelo que o save tem */
 2:d=>{const L=x=>Array.isArray(x)?x:[];d.earned=Math.max(0,(+d.coins||0)-DEF.coins)+L(d.rods).reduce((a,r)=>a+(r&&r.t>1&&RODP[r.t]||0),0)+L(d.boats).reduce((a,b)=>a+(BT[b]?BT[b].p:0),0)},
 /* fama exigida mudou: leva cada save pro mesmo ponto do mesmo tier, sem nunca tirar fama */
 3:d=>{const O=[0,0,150,1000,3000,8000,20000,50000,120000],f=+d.fame||0;let t=1;while(t<8&&f>=O[t+1])t++;d.fame=Math.max(f,Math.round(t>7?f*FAME_REQ[8]/O[8]:FAME_REQ[t]+(f-O[t])/(O[t+1]-O[t])*(FAME_REQ[t+1]-FAME_REQ[t])))},
 /* bolsas com tier: quem já jogava recebe uma do tier da melhor vara, pra não passar a carregar menos que antes */
 4:d=>{const t=clamp(Math.max(1,...(Array.isArray(d.rods)?d.rods:[]).map(r=>r&&r.t|0)),1,8);if(!Array.isArray(d.bags))d.bags=[{t,q:0}];d.bagEq=0;if(isObj(d.dex)&&Object.keys(d.dex).length)d.newBag=1}/* 5:d=>{...} na próxima mudança de formato */};
let loadFailed=false,saveWarned=false,noSave=false;
{let raw=null;try{raw=localStorage.getItem(KEY)}catch(e){}
 if(raw)try{const d=JSON.parse(raw);if(!isObj(d))throw 0;migrate(d);S=Object.assign(S,d,{spec:Object.assign({},DEF.spec,isObj(d.spec)?d.spec:{}),opt:Object.assign({},DEF.opt,isObj(d.opt)?d.opt:{}),met:isObj(d.met)?d.met:{}})}
 catch(e){loadFailed=true;try{localStorage.setItem(KEY+'.bak',raw)}catch(_){}}
 /* jogo novo depois de apagar o progresso: o tempo total da pessoa continua */
 else try{S.play=+localStorage.getItem(KEY+'.play')||0}catch(e){}}
// conserta qualquer campo estragado (save antigo, editado ou corrompido)
function migrate(d){let v=Math.max(0,d.ver|0);while(v<VER){if(MIG[v])MIG[v](d);v++;d.ver=v}}
function sanitize(){const num=(v,d)=>Number.isFinite(+v)?+v:d;
 S.coins=Math.max(0,num(S.coins,DEF.coins));S.fame=Math.max(0,num(S.fame,0));S.day=((num(S.day,.05)%1)+1)%1;S.tut=num(S.tut,0);S.play=Math.max(0,num(S.play,0));S.earned=Math.max(0,num(S.earned,0));if(!isObj(S.ach))S.ach={};for(const k in S.ach)if(!(+S.ach[k]>0))delete S.ach[k];
 if(!isObj(S.spec))S.spec={};for(const z in DEF.spec)S.spec[z]=Math.max(0,num(S.spec[z],0));
 for(const k of['mus','sfx','voice'])S.opt[k]=clamp(num(S.opt[k],DEF.opt[k]),0,1);if(S.opt.gfx!=='alto'&&S.opt.gfx!=='baixo')S.opt.gfx='alto';S.opt.muted=!!S.opt.muted;S.opt.shake=clamp(num(S.opt.shake,DEF.opt.shake),0,1);S.opt.calm=!!S.opt.calm;if(S.opt.font!=='pixel')S.opt.font='lisa';S.opt.easy=!!S.opt.easy;
 for(const[L,E]of[['rods','rodEq'],['bags','bagEq']]){if(!Array.isArray(S[L]))S[L]=[];S[L]=S[L].filter(r=>r&&r.t>=1&&r.t<=8&&QUAL[r.q]).map(r=>({t:r.t|0,q:r.q|0}));if(!S[L].length)S[L]=[{t:1,q:0}];
  S[E]=num(S[E],0)|0;if(S[E]<0||S[E]>=S[L].length)S[E]=0}
 if(!isObj(S.tips))S.tips={};
 if(!Array.isArray(S.bag))S.bag=[];S.bag=S.bag.filter(b=>b&&SP[b.s]&&Number.isFinite(+b.kg)&&+b.kg>0).map(b=>{const o={s:b.s,kg:+b.kg};if(Number.isFinite(+b.v)&&+b.v>=0&&b.v!==null&&b.v!=='')o.v=+b.v;return o});
 if(!Array.isArray(S.boats))S.boats=[];S.boats=[...new Set(S.boats.filter(id=>BT[id]))];if(!S.boats.includes(S.boatEq))S.boatEq=S.boats[0]||null;
 if(!isObj(S.chars))S.chars={};for(const k in S.chars){if(!CH[k])delete S.chars[k];else S.chars[k]=clamp(num(S.chars[k],1)|0,1,5)}S.chars.ze=S.chars.ze||1;if(!S.chars[S.charEq])S.charEq='ze';
 if(!isObj(S.dex))S.dex={};for(const k in S.dex){const d=S.dex[k];if(!SP[k]||!isObj(d))delete S.dex[k];else{d.n=Math.max(0,num(d.n,0));d.best=Math.max(0,num(d.best,0))}}
 if(!ZONES[S.zone]||ZONES[S.zone].soon)S.zone='anzol';
 if(typeof S.nick!=='string')S.nick='';S.nick=S.nick.slice(0,16)}
sanitize();
function save(){if(noSave)return;try{S.ver=VER;localStorage.setItem(KEY,JSON.stringify(S))}catch(e){if(!saveWarned){saveWarned=true;setTimeout(()=>toast('Não foi possível salvar o progresso neste navegador.'),0)}}}
/* tempo de jogo: conta só com o jogo aberto e em foco */
const playTxt=()=>{const m=Math.floor(S.play/60);return m<60?m+'min':Math.floor(m/60)+'h'+String(m%60).padStart(2,'0')};
const hi=()=>S.opt.gfx==='alto';
const rod=()=>S.rods[S.rodEq]||S.rods[0];
const bagOn=()=>S.bags[S.bagEq]||S.bags[0];
const chr=()=>CH[S.charEq]||CH.ze;
const boat=()=>S.boatEq?BT[S.boatEq]:null;
function cb(k){const c=chr(),st=S.chars[c.id]||1;return(c.b[k]||0)*(1+.2*(st-1))}
function rodStats(r){return{range:3.4+r.t*.45+r.q*.3,zone:r.t*.006+r.q*.02,luck:r.t*.03+r.q*.1,bite:Math.max(.4,1-r.q*.07-r.t*.02)}}
const rodName=r=>`Vara do ${TIERN[r.t]}`;
const tierOf=f=>{let t=1;for(let i=1;i<=8;i++)if(f>=FAME_REQ[i])t=i;return t};
const level=f=>Math.floor(Math.sqrt(f/6))+1;
const specLv=x=>Math.min(100,Math.floor(Math.sqrt(x/25)));
/* bolsa: espaços e quilos vêm da bolsa (tier e qualidade), do barco e do pescador.
   Enche quando acaba qualquer um dos dois. O último peixe pode passar do peso, pra ninguém perder uma captura rara */
const bagStats=b=>({n:BAGN[b.t]+b.q,kg:Math.round(BAGK[b.t]*(1+.12*b.q))});
const bagName=b=>`Bolsa do ${TIERN[b.t]}`;
const bagCap=()=>bagStats(bagOn()).n+(boat()?boat().bag:0)+Math.round(cb('bag'));
const bagCapKg=()=>bagStats(bagOn()).kg+(boat()?boat().kg:0);
const bagKg=()=>S.bag.reduce((a,b)=>a+b.kg,0);
const bagFull=()=>S.bag.length>=bagCap()?'n':bagKg()>=bagCapKg()?'kg':'';
/* o que está na bolsa continua cabendo se trocar de pescador, barco ou bolsa? */
function bagFits(c=S.charEq,b=S.boatEq,g=S.bagEq){const o=[S.charEq,S.boatEq,S.bagEq],n0=bagCap(),k0=bagCapKg();S.charEq=c;S.boatEq=b;S.bagEq=g;const n=bagCap(),k=bagCapKg();[S.charEq,S.boatEq,S.bagEq]=o;return(n>=S.bag.length||n>=n0)&&(k>=bagKg()||k>=k0)}
function fishValue(b){const s=SP[b.s];if(!s)return 0;if(Number.isFinite(b.v))return b.v;if(s.junk)return s.v;const wn=(b.kg-s.k0)/(s.k1-s.k0||1);return Math.round(TIERV[s.t]*RARM[s.r]*(.75+.5*wn)*(1+cb('value'))*(s.bio!=='anzol'?1.25:1))}

