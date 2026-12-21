const $=id=>document.getElementById(id),colors=['#72daca','#ffb979','#9dafff','#ef91bd'];
let s=null,session=null,mode='move',rot=0,busy=false,poll=false,sound=true,ctx;
const icons={security:'M24 5 L41 12 V25 Q40 37 24 44 Q8 37 7 25 V12 Z M15 24 L21 30 L34 17',cwall:'M39 9 H10 V39 H39',plus:'M24 5 V43 M5 24 H43',path:'M7 40 L17 28 L25 32 L39 9 M29 9 H39 V19',phase:'M7 13 H40 M7 35 H40 M5 24 H43 M34 16 L43 24 L34 32',pressure:'M7 7 H17 M7 7 V17 M41 7 H31 M41 7 V17 M7 41 H17 M7 41 V31 M41 41 H31 M41 41 V31 M24 16 V32 M16 24 H32',speed:'M28 7 L13 27 H24 L20 42 L37 20 H26 Z',diagonal:'M8 40 L39 9 M25 9 H39 V23',trap:'M7 33 L13 16 L19 33 L25 16 L31 33 L37 16 L42 33 Z',stealth:'M4 24 Q24 5 44 24 Q24 43 4 24 Z M9 40 L39 8'};
function icon(id){return `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="${icons[id]||''}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;}
function tone(kind='click'){if(!sound)return;try{ctx ||= new AudioContext();if(ctx.state==='suspended')ctx.resume();const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;o.type=kind==='wall'?'triangle':'sine';o.frequency.setValueAtTime(kind==='wall'?180:kind==='win'?660:440,t);o.frequency.exponentialRampToValueAtTime(kind==='wall'?75:kind==='win'?880:320,t+.12);g.gain.setValueAtTime(.09,t);g.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+.17);}catch{}}
async function api(route,data){const r=await fetch('/api/'+route,data?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}:undefined);const v=await r.json();if(!r.ok)throw Error(v.error);return v;}
function error(m=''){$('error').textContent=m;}
async function enter(kind){if(busy)return;busy=true;error();tone();try{const v=await api(kind==='join'?'join':'create',kind==='join'?{code:$('code').value.trim().toUpperCase()}:{n:+$('count').value,local:kind==='local'});session={code:v.code,token:v.token};sessionStorage.setItem('wallwar-session',JSON.stringify(session));mode='move';show(v);}catch(e){error(e.message);}finally{busy=false;}}
for(const k of ['local','create','join'])$(k).onclick=()=>enter(k);
$('leave').onclick=()=>{sessionStorage.removeItem('wallwar-session');session=null;s=null;$('match').hidden=true;$('lobby').hidden=false;error();};
$('sound').onclick=()=>{sound=!sound;$('sound').textContent=sound?'🔊 소리 켜짐':'🔇 소리 꺼짐';if(sound)tone();};
async function action(a){if(busy||!session)return;busy=true;error();try{const v=await api('action',{...session,action:a});tone(a.type==='wall'?'wall':v.game?.rank.length>s?.game?.rank.length?'win':'click');mode='move';rot=0;show(v);}catch(e){error(e.message);}finally{busy=false;}}
function show(v){s=v;$('lobby').hidden=true;$('match').hidden=false;render();}
const ns='http://www.w3.org/2000/svg';
function el(tag,attrs={},parent=$('board')){const n=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);parent.append(n);return n;}
function target(n,fn,label){n.classList.add('target');n.setAttribute('role','button');n.setAttribute('tabindex','0');n.setAttribute('aria-label',label);n.onclick=fn;n.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fn();}};}
function line(w,stroke,width,opacity=1){const x=w.o==='H'?w.x*60+4:(w.x+1)*60,y=w.o==='H'?(w.y+1)*60:w.y*60+4;return el('line',{x1:x,y1:y,x2:w.o==='H'?x+112:x,y2:w.o==='H'?y:y+112,stroke,'stroke-width':width,'stroke-linecap':'round',opacity,'pointer-events':'none'});}
function cardButton(c,fn){const b=document.createElement('button');b.className='augmentCard';b.innerHTML=`<div class="cardIcon">${icon(c[0])}</div><small>${c[2]}</small><strong>${c[1]}</strong><span>${c[3]}</span>`;b.onclick=fn;return b;}
function rotate(d){rot=(rot+d+4)%4;render();}
function setMode(m){mode=m;rot=0;tone();render();}
$('move').onclick=()=>setMode('move');$('wall').onclick=()=>setMode('wall');$('ccw').onclick=()=>rotate(-1);$('cw').onclick=()=>rotate(1);
document.addEventListener('keydown',e=>{if(!s||mode!=='wall'||['INPUT','TEXTAREA'].includes(e.target.tagName))return;if(e.key.toLowerCase()==='q')rotate(-1);if(e.key.toLowerCase()==='e')rotate(1);});
function draw(g,can){const board=$('board');board.replaceChildren();for(let y=0;y<9;y++)for(let x=0;x<9;x++)el('rect',{x:x*60+2,y:y*60+2,width:56,height:56,rx:7,fill:y===0||y===8?'#344358':(x+y)%2?'#253347':'#29394e'});
 if(g.path.length)for(const p of g.path.slice(1))el('circle',{cx:p.x*60+30,cy:p.y*60+30,r:6,fill:'#e6c86a'});
 for(const t of g.traps)el('path',{d:`M${t.x*60+12} ${t.y*60+45} l18 -30 l18 30 Z`,fill:'#c28cff'});
 for(const w of g.walls){line(w,'#111827',18);line(w,'#e3a44e',11);}
 g.players.forEach((p,i)=>{if(p.x===null)return;el('circle',{cx:p.x*60+30,cy:p.y*60+30,r:21,fill:colors[i],opacity:p.blur?.3:1,stroke:colors[i],'stroke-width':2,style:p.blur?'filter:blur(3px)':''});if(!p.blur){const t=el('text',{x:p.x*60+30,y:p.y*60+36,'text-anchor':'middle',fill:'#14202b','font-size':18,'font-weight':800});t.textContent=i+1;}});
 if(!can)return;
 if(mode==='wall'){const seen=new Set();for(const w of g.wallOptions.filter(w=>w.rot===(g.special?rot:0)&&w.o===(rot%2?'V':'H'))){const key=`${w.x},${w.y}`;if(seen.has(key))continue;seen.add(key);
  const n=el('circle',{cx:(w.x+1)*60,cy:(w.y+1)*60,r:9,fill:'#f5cb77',stroke:'#46341e','stroke-width':2});target(n,()=>action({type:'wall',...w}),`벽 ${w.x+1}, ${w.y+1}`);
  let preview=[];n.onpointerenter=()=>{preview=[line(w,'#fff0ab',13,.8)];};n.onpointerleave=()=>preview.forEach(v=>v.remove());}
 }else for(const p of g.options.filter(p=>p.type===mode)){const n=el('circle',{cx:p.x*60+30,cy:p.y*60+30,r:12,fill:'#f1d86c',stroke:'#493e1c','stroke-width':3});target(n,()=>action(p),`${p.x+1}열 ${p.y+1}행 이동`);}
}
function render(){if(!s)return;const g=s.game;$('mode').textContent=s.local?'LOCAL':`ONLINE · ${s.code}`;$('cards').hidden=true;$('result').hidden=true;$('play').hidden=!g;
 if(!g){$('status').textContent=`방 ${s.code} · ${s.count}/${s.n}명 대기`;return;}
 const pending=g.players.findIndex(p=>!p.card),seat=s.local?(pending>=0?pending:g.turn):s.seat,p=g.players[seat],turn=g.players[g.turn],can=(s.local||s.seat===g.turn)&&pending<0&&g.rank.length<g.n;
 $('status').textContent=g.rank.length===g.n?'경기 종료':pending>=0?'증강 카드 선택 중':`플레이어 ${g.turn+1} 차례`;
 if(pending>=0){$('cards').hidden=false;$('cards').replaceChildren();const h=document.createElement('h2');h.textContent=`플레이어 ${seat+1} · 증강 하나 선택`;$('cards').append(h);const grid=document.createElement('div');grid.className='cardGrid';$('cards').append(grid);
  if(!p.card){for(const id of p.offer){const c=s.cards.find(c=>c[0]===id);grid.append(cardButton(c,()=>action({type:'card',id})));}}else{h.textContent='다른 플레이어의 선택을 기다립니다.';}}
 $('players').replaceChildren();g.players.forEach((v,i)=>{const row=document.createElement('div');row.className='player'+(i===g.turn?' current':'');row.innerHTML=`<i class="dot" style="background:${colors[i]}"></i><strong>플레이어 ${i+1}</strong><span>${g.rank.includes(i)?g.rank.indexOf(i)+1+'위':`벽 ${v.stock}`}</span>`;$('players').append(row);});
 $('move').disabled=!can||turn.skip;$('wall').disabled=!can||!turn.stock||g.pressure;$('rotate').hidden=mode!=='wall'||!can;
 $('ability').replaceChildren();if(can){if(turn.skip){const b=document.createElement('button');b.textContent='덫 효과 · 차례 넘기기';b.onclick=()=>action({type:'skip'});$('ability').append(b);}
 else{const c=s.cards.find(c=>c[0]===turn.card);if(c){const label=document.createElement('p');label.textContent=`${c[1]} · ${turn.used?'사용 완료':c[2]}`;$('ability').append(label);}
 if(!turn.used&&['speed','diagonal','trap','phase'].includes(turn.card)){const b=document.createElement('button');b.textContent=turn.card==='trap'?'현재 칸에 덫 설치':`${c[1]} 이동 선택`;b.onclick=()=>turn.card==='trap'?action({type:'trap'}):setMode(turn.card);$('ability').append(b);}}}
 $('log').replaceChildren();for(const l of [...g.log].reverse()){const d=document.createElement('div');d.textContent=l;$('log').append(d);}
 $('hint').textContent=mode==='wall'?'황금색 점을 눌러 설치하세요. Q / E로 회전합니다.':'노란색 점은 이동할 수 있는 칸입니다.';
 if(g.rank.length===g.n){$('result').hidden=false;$('result').innerHTML='<h2>최종 순위</h2>'+g.rank.map((i,k)=>`<p>${k+1}위 · 플레이어 ${i+1}${k===0?' 🏆 승리':''}</p>`).join('');}
 draw(g,can&&(mode==='wall'||!turn.skip));}
async function refresh(){if(!session||busy||poll)return;poll=true;const cur=session;try{const v=await api('state?'+new URLSearchParams(cur));if(session===cur&&!busy&&JSON.stringify(v)!==JSON.stringify(s)){if(s?.game?.turn!==v.game?.turn){mode='move';rot=0;}show(v);}}catch(e){if(session===cur)error(e.message);}finally{poll=false;}}
try{session=JSON.parse(sessionStorage.getItem('wallwar-session'));if(session)refresh();}catch{session=null;}
setInterval(refresh,1500);
