/* Maré Alta · fx.js */
// ---------- partículas
const parts=[];
function splash(x,y,n,col){const p=iso(x,y);for(let i=0;i<n;i++)parts.push({x:p.x,y:p.y,vx:rnd(-20,20),vy:rnd(-40,-15),g:90,l:rnd(.4,.8),c:i%4===0?'#f3f9df':col,s:i%5===0?2:1})}
function sparkle(x,y,n,col){const p=iso(x,y);for(let i=0;i<n;i++){const a=Math.random()*6.28,s=rnd(10,40);parts.push({x:p.x,y:p.y-14,vx:Math.cos(a)*s,vy:Math.sin(a)*s-10,g:10,l:rnd(.6,1.3),c:i%3?col:'#fff4c1',s:i%7===0?2:1})}}
const flies=Array.from({length:22},()=>({a:Math.random()*6.28,r:rnd(1,5),s:rnd(.2,.6),p:Math.random()*6.28}));

// ---------- ciclo do dia
const hour=()=>(6+S.day*24)%24;
const isNight=()=>{const h=hour();return h>=19.5||h<5};
function darkness(){const h=hour();if(h>=7&&h<17.5)return 0;if(h>=17.5&&h<20)return(h-17.5)/2.5*.6;if(h>=20||h<4.5)return .6;return(1-(h-4.5)/2.5)*.6}
