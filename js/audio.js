/* Maré Alta · audio.js */
// ---------- áudio: efeitos, vozes e trilha
let AC=null,gM,gS,gV,gTrack=null;
function audioInit(){if(AC)return;try{AC=new(window.AudioContext||window.webkitAudioContext)();gM=AC.createGain();gS=AC.createGain();gV=AC.createGain();const mst=AC.createDynamicsCompressor();mst.threshold.value=-12;mst.ratio.value=4;mst.knee.value=6;mst.attack.value=.003;mst.release.value=.2;mst.connect(AC.destination);const msh=AC.createBiquadFilter();msh.type='highshelf';msh.frequency.value=1500;msh.gain.value=-6;const mlp=AC.createBiquadFilter();mlp.type='lowpass';mlp.frequency.value=2200;mlp.Q.value=.5;gM.connect(msh).connect(mlp).connect(mst);[gS,gV].forEach(g=>g.connect(mst));AC.onstatechange=()=>{if(AC.state==='running')mus.next=AC.currentTime+.05};applyVol();setInterval(musTick,40)}catch(e){AC=null}}
function applyVol(){const m=S.opt.muted?0:S.opt.mus;if(customAudio)customAudio.volume=m;if(!AC)return;gM.gain.cancelScheduledValues(0);gM.gain.value=m*.8;gS.gain.value=S.opt.sfx;gV.gain.value=S.opt.voice}
function tone(f,t,d,type,v,dest,o={}){const os=AC.createOscillator(),g=AC.createGain();os.type=type;os.frequency.setValueAtTime(f,t);if(o.det)os.detune.value=o.det;let node=os;
 if(o.lp){const fl=AC.createBiquadFilter();fl.type='lowpass';fl.frequency.value=o.lp;os.connect(fl);node=fl}
 if(o.vib){const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=5.2;lg.gain.value=f*.01;l.connect(lg).connect(os.frequency);l.start(t);l.stop(t+d+.1)}
 if(o.sweep)os.frequency.exponentialRampToValueAtTime(o.sweep,t+d);
 if(o.pl){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.004);g.gain.exponentialRampToValueAtTime(.0005,t+Math.max(d,.01))}else{const a=o.a||.01,r=Math.min(o.r||.08,d*.5);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setValueAtTime(v,t+Math.max(a,d-r));g.gain.linearRampToValueAtTime(0,t+d)}
 node.connect(g).connect(dest);os.start(t);os.stop(t+d+.05)}
let NB=null;function noise(t,d,v,dest,f,type='highpass'){if(!NB){NB=AC.createBuffer(1,AC.sampleRate*.5,AC.sampleRate);const a=NB.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}
 const s=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=AC.createGain();s.buffer=NB;fl.type=type;fl.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0005,t+d);s.connect(fl).connect(g).connect(dest);s.start(t);s.stop(t+d+.02)}
function snd(f,d,type,v){if(!AC)return;try{tone(f,AC.currentTime,d,type,v,gS,{pl:1})}catch(e){}}
function duck(){if(!AC||!gM)return;const m=(S.opt.muted?0:S.opt.mus)*.8,t=AC.currentTime;gM.gain.cancelScheduledValues(t);gM.gain.setValueAtTime(gM.gain.value,t);gM.gain.linearRampToValueAtTime(m*.35,t+.08);gM.gain.setTargetAtTime(m,t+1.4,.5)}
function errSfx(){snd(140,.12,'square',.04)}
function fanfare(){if(!AC)return;const t=AC.currentTime;[[523,0],[659,.1],[784,.2],[1047,.32]].forEach(([n,d])=>tone(n,t+d,.22,'square',.045,gS,{pl:1,lp:2600}))}
function catchSfx(f,isNew){if(!AC)return;const t=AC.currentTime;if(f.junk)tone(330,t,.12,'triangle',.05,gS,{pl:1});else if(f.r>=3)jingle();else[[660],[660,880],[660,880,1100]][f.r].forEach((n,i)=>tone(n,t+i*.08,.12,'triangle',.06,gS,{pl:1}));if(isNew)tone(1568,t+.32,.25,'sine',.05,gS,{pl:1})}
function jingle(){if(!AC)return;const t=AC.currentTime;[523,659,784,1047,1319].forEach((f,i)=>tone(f,t+i*.09,.3,'square',.05,gS,{pl:1,lp:3000}));tone(1568,t+.5,.6,'triangle',.06,gS,{vib:1})}
function blip(v){if(!AC)return;const f=v.f*(1+(Math.random()*2-1)*v.var);tone(f,AC.currentTime,.055,v.type,v.type==='sawtooth'?.05:.08,gV,{pl:1,lp:v.type==='sawtooth'?1400:3200})}
// trilha original em chiptune (melodias próprias do jogo)
const NI={C:0,'C#':1,D:2,'D#':3,E:4,F:5,'F#':6,G:7,'G#':8,A:9,'A#':10,B:11};
const NFC={},nf=n=>NFC[n]||(NFC[n]=nf0(n)),nf0=n=>{const m=/^([A-G]#?)(\d)$/.exec(n);return 440*Math.pow(2,(NI[m[1]]+(+m[2]+1)*12-69)/12)};
const CHD={D:['D3','F#3','A3'],G:['G2','B2','D3'],A:['A2','C#3','E3'],Dm:['D3','F3','A3'],Bb:['A#2','D3','F3'],F:['F2','A2','C3'],C:['C3','E3','G3'],Am:['A2','C3','E3'],E:['E2','G#2','B2']};
const tok=s=>s.replace(/\|/g,' ').trim().split(/\s+/);
const TRACKS={
 vila:{e:.26,style:'vila',lead:tok('A4 . D5 F#5 - E5 | D5 - - B4 - A4 | G4 . B4 D5 - E5 | F#5 - - . . . | A4 . D5 F#5 - A5 | G5 - F#5 E5 - D5 | E5 . F#5 E5 - C#5 | D5 - - . . . | B4 - D5 G5 - F#5 | E5 - D5 B4 - G4 | A4 - B4 C#5 - E5 | A4 - - . . . | F#5 - E5 D5 - F#5 | G5 - E5 C#5 - A4 | B4 - C#5 E5 - C#5 | D5 - - . . .'),ch:'D G G D D G A D G G A A D A A D'.split(' ')},
 mar:{e:.21,style:'mar',lead:tok('A4 - A4 D5 - E5 | F5 - E5 D5 - C5 | A4 - G4 F4 - G4 | A4 - - . . A4 | A4 - A4 D5 - E5 | F5 - G5 A5 - F5 | G5 - E5 C5 - E5 | D5 - - . . . | C5 - C5 F5 - E5 | D5 - C5 A4 - G4 | F4 - G4 A4 - D5 | C5 - - . . . | A4 - A4 D5 - E5 | F5 - E5 D5 - C5 | A4 - C#5 E5 - C#5 | D5 - - . . .'),ch:'Dm Bb F A Dm F C Dm F Bb F C Dm Bb A Dm'.split(' ')},
 noite:{e:.36,style:'noite',lead:tok('E5 - - C5 - - | D5 - - B4 - - | C5 - - A4 - - | B4 - - . . . | E5 - - G5 - - | F5 - E5 D5 - - | C5 - B4 A4 - G#4 | A4 - - . . .'),ch:'Am G F E Am Dm E Am'.split(' ')},
};
let mus={name:null,step:0,next:0,want:null},customAudio=null;
function setTrack(name){if(mus.want===name)return;mus.want=name;if(!AC)return;
 if(gTrack){const old=gTrack;old.gain.setTargetAtTime(0,AC.currentTime,.4);setTimeout(()=>old.disconnect(),2500)}
 gTrack=null;mus.name=null;if(!name)return;gTrack=AC.createGain();gTrack.gain.setValueAtTime(0,AC.currentTime);gTrack.gain.linearRampToValueAtTime(1,AC.currentTime+1.5);gTrack.connect(gM);mus.name=name;mus.step=0;mus.next=AC.currentTime+.3}
function musTick(){if(!AC||!mus.name||!gTrack||S.opt.muted||S.opt.mus<=0)return;const tr=TRACKS[mus.name];if(mus.next<AC.currentTime-.3)mus.next=AC.currentTime+.05;
 while(mus.next<AC.currentTime+.18){playStep(tr,mus.step,mus.next);mus.next+=tr.e;mus.step++}}
function playStep(tr,st,t){const e=tr.e,L=tr.lead.length,i=st%L,pos=st%6,bar=Math.floor(i/6),ch=CHD[tr.ch[bar%tr.ch.length]],d=gTrack,tk=tr.lead[i];
 if(tk!=='-'&&tk!=='.'){let n=1;while(tr.lead[(i+n)%L]==='-')n++;const f=nf(tk),dur=n*e*.95;
  if(tr.style==='mar'){tone(f,t,dur,'square',.022,d,{lp:1600,a:.015,r:.06});tone(f,t,dur,'triangle',.04,d,{a:.015,r:.06})}
  else tone(f,t,dur,'triangle',tr.style==='noite'?.055:.065,d,{vib:dur>.3,a:tr.style==='noite'?.05:.01,r:.12})}
 const root=nf(ch[0]),fifth=nf(ch[2]);
 if(pos===0)tone(root,t,e*2.6,tr.style==='mar'?'square':'triangle',tr.style==='mar'?.045:.08,d,{lp:tr.style==='mar'?500:0||undefined,r:.1});
 if(pos===3&&tr.style!=='noite')tone(fifth/2*(tr.style==='mar'?2:1),t,e*2.4,tr.style==='mar'?'square':'triangle',tr.style==='mar'?.04:.06,d,{lp:tr.style==='mar'?500:undefined,r:.1});
 if(tr.style==='vila'){if(pos%3)tone(nf(ch[pos%3])*2,t,.24,'triangle',.018,d,{a:.012,r:.14})}
 if(tr.style==='mar'){if(pos%3)ch.forEach(n=>tone(nf(n)*2,t,e*.8,'triangle',.011,d,{a:.012,r:.06}));if(pos===0||pos===3)tone(110,t,.18,'sine',.11,d,{pl:1,sweep:45})}
 if(tr.style==='noite'){if(pos===0)ch.forEach(n=>tone(nf(n)*2,t,e*6,'sine',.018,d,{a:.5,r:.8}));if(pos===2||pos===4)tone(nf(ch[(pos/2)%3])*4,t,.6,'triangle',.01,d,{a:.02,r:.4})}}
function pickTrack(){if(customAudio&&!customAudio.paused)return null;if(P.boat){const z=zoneAt(P.x,P.y);return z==='abismo'||isNight()?'noite':'mar'}return isNight()?'noite':'vila'}

