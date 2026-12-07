/* Maré Alta · dialog.js */
// ---------- diálogo com NPCs
const DL={on:false,npc:null,lines:[],i:0,shown:0,acc:0,choices:false,bl:0};
const dlgTxt=L=>L.map(l=>String(l).split('{nick}').join(nick()));
function openDialog(id){if(F.st==='reel')return;if(F.st!=='idle')cancelLine();keys.clear();pDown=false;path=null;const n=NPCS[id];DL.on=true;DL.npc=id;DL.i=0;DL.choices=false;
 const gift=id==='estaleiro'&&giftReady(),met=!!S.met[id]&&!gift;DL.gift=gift;DL.lines=dlgTxt(gift?(S.met[id]?n.gift:[n.first[0],...n.gift]):met?[pick(n.greet)]:n.first);S.met[id]=1;save();
 $('#prompt').classList.add('hide');curAct=null;$('#dport').src=portraitOf(n.id,n.c);$('#dname').textContent=n.n;$('#drole').textContent=n.role;$('#dlg').classList.remove('hide');startLine();if(met){DL.shown=DL.drawn=DL.lines[0].length;$('#dtext').textContent=DL.lines[0];blip(n.v);showChoices()}}
function startLine(){DL.shown=0;DL.acc=0;DL.bl=0;DL.choices=false;$('#dch').innerHTML='';$('#dtext').textContent='';$('#dnext').classList.add('hide')}
function closeDialog(){DL.on=false;$('#dlg').classList.add('hide');hud()}
const DCH=[['shop','Ver mercadorias'],['talk','Conversar'],['bye','Tchau']],DCHG=[['gift','Receber a Jangada!'],['bye','Volto já']];const dlgOpts=()=>DL.gift?DCHG:DCH;
function showChoices(){DL.choices=true;$('#dnext').classList.add('hide');$('#dch').innerHTML=dlgOpts().map(([k,n],i)=>`<button class="btn sm" data-d="${k}"><kbd>${i+1} · </kbd>${n}</button>`).join('')}
function takeGift(){if(!giftReady())return;DL.gift=false;S.boats.push('jangada');if(!S.boatEq)S.boatEq='jangada';save();hud();jingle();sparkle(P.x,P.y,30,'#ffcc4a');toast('Você recebeu a Jangada!');DL.lines=dlgTxt(NPCS.estaleiro.gifted);DL.i=0;startLine()}
function dlgChoice(c){if(c==='gift')takeGift();else if(c==='shop'){const id=DL.npc;closeDialog();openPanel(id)}else if(c==='talk'){DL.lines=dlgTxt([pick(NPCS[DL.npc].talk())]);DL.i=0;startLine()}else{closeDialog()}}
function dlgAdvance(){if(!DL.on||DL.choices)return;const line=DL.lines[DL.i];if(DL.shown<line.length){DL.shown=line.length;$('#dtext').textContent=line;$('#dnext').classList.remove('hide');return}
 if(DL.i<DL.lines.length-1){DL.i++;startLine()}else showChoices()}
function dlgTick(dt){if(!DL.on||DL.choices)return;const line=DL.lines[DL.i],v=NPCS[DL.npc].v;if(DL.shown>=line.length)return;
 DL.acc+=dt*v.sp;while(DL.acc>=1&&DL.shown<line.length){DL.acc--;const ch=line[DL.shown++];if(/[a-zà-úA-ZÀ-Ú0-9]/.test(ch)){if(DL.bl++%2===0)blip(v)}else if(/[.!?,…]/.test(ch))DL.acc-=v.sp*.12}
 if(DL.shown!==DL.drawn){DL.drawn=DL.shown;$('#dtext').textContent=line.slice(0,DL.shown)}if(DL.shown>=line.length)$('#dnext').classList.remove('hide')}
$('#dlg').addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(b)dlgChoice(b.dataset.d);else dlgAdvance()});

