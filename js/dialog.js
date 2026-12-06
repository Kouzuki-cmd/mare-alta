/* Maré Alta · dialog.js */
// ---------- diálogo com NPCs
const DL={on:false,npc:null,lines:[],i:0,shown:0,acc:0,choices:false,bl:0};
function openDialog(id){if(F.st==='reel')return;if(F.st!=='idle')cancelLine();keys.clear();path=null;const n=NPCS[id];DL.on=true;DL.npc=id;DL.i=0;DL.choices=false;
 const met=!!S.met[id];DL.lines=(met?[pick(n.greet)]:n.first.slice()).map(l=>l.split('{nick}').join(nick()));S.met[id]=1;save();
 $('#prompt').classList.add('hide');curAct=null;$('#dport').src=portraitOf(n.id,n.c);$('#dname').textContent=n.n;$('#drole').textContent=n.role;$('#dlg').classList.remove('hide');startLine();if(met){DL.shown=DL.drawn=DL.lines[0].length;$('#dtext').textContent=DL.lines[0];blip(n.v);showChoices()}}
function startLine(){DL.shown=0;DL.acc=0;DL.bl=0;DL.choices=false;$('#dch').innerHTML='';$('#dtext').textContent='';$('#dnext').classList.add('hide')}
function closeDialog(){DL.on=false;$('#dlg').classList.add('hide');hud()}
function showChoices(){DL.choices=true;$('#dnext').classList.add('hide');$('#dch').innerHTML=`<button class="btn sm" data-d="shop"><kbd>1 · </kbd>Ver mercadorias</button><button class="btn sm" data-d="talk"><kbd>2 · </kbd>Conversar</button><button class="btn sm" data-d="bye"><kbd>3 · </kbd>Tchau</button>`}
function dlgChoice(c){if(c==='shop'){const id=DL.npc;closeDialog();openPanel(id)}else if(c==='talk'){DL.lines=[String(pick(NPCS[DL.npc].talk())).split('{nick}').join(nick())];DL.i=0;startLine()}else{closeDialog()}}
function dlgAdvance(){if(!DL.on||DL.choices)return;const line=DL.lines[DL.i];if(DL.shown<line.length){DL.shown=line.length;$('#dtext').textContent=line;$('#dnext').classList.remove('hide');return}
 if(DL.i<DL.lines.length-1){DL.i++;startLine()}else showChoices()}
function dlgTick(dt){if(!DL.on||DL.choices)return;const line=DL.lines[DL.i],v=NPCS[DL.npc].v;if(DL.shown>=line.length)return;
 DL.acc+=dt*v.sp;while(DL.acc>=1&&DL.shown<line.length){DL.acc--;const ch=line[DL.shown++];if(/[a-zà-úA-ZÀ-Ú0-9]/.test(ch)){if(DL.bl++%2===0)blip(v)}else if(/[.!?,…]/.test(ch))DL.acc-=v.sp*.12}
 if(DL.shown!==DL.drawn){DL.drawn=DL.shown;$('#dtext').textContent=line.slice(0,DL.shown)}if(DL.shown>=line.length)$('#dnext').classList.remove('hide')}
$('#dlg').addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(b)dlgChoice(b.dataset.d);else dlgAdvance()});

