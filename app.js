const $=id=>document.getElementById(id);
const colors=['#73daca','#ffb979','#9dafff','#ef91bd'];
const bonusInfo={dash:['질주','빈칸 두 칸을 직선으로 이동'],diagonal:['대각선','열린 경로로 대각선 한 칸 이동'],reserve:['벽 보충','한 턴을 써서 벽 1개 획득']};
let state=null,session=null,mode='move',orientation='H',busy=false,polling=false;
const ns='http://www.w3.org/2000/svg';
function el(tag,attrs={},parent){const n=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);if(parent)parent.append(n);return n;}
function button(id,fn){$(id).addEventListener('click',fn);}
function error(s=''){$('error').textContent=s;}
async function api(route,data){const res=await fetch('/api/'+route,data?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}:undefined);const obj=await res.json();if(!res.ok)throw Error(obj.error||'연결 오류');return obj;}
function save(s){session=s;sessionStorage.setItem('wallwar-session',JSON.stringify(s));}
function show(s){state=s;$('lobby').hidden=true;$('match').hidden=false;render();}
async function enter(kind){if(busy)return;busy=true;error();try{const n=Number($('人数').value);const code=$('code').value.trim().toUpperCase();
  if(kind==='join'&&!/^[A-F0-9]{6}$/.test(code))throw Error('방 코드 6자리를 입력하세요.');
  const s=await api(kind==='join'?'join':'create',kind==='join'?{code}:{n,local:kind==='local'});
  save({code:s.code,token:s.token});mode='move';show(s);
}catch(e){error(e.message);}finally{busy=false;}}
button('local',()=>enter('local'));button('create',()=>enter('create'));button('join',()=>enter('join'));
button('leave',()=>{sessionStorage.removeItem('wallwar-session');session=null;state=null;$('match').hidden=true;$('lobby').hidden=false;error();});
function mine(){return !!state?.game&&(state.local||state.seat===state.game.turn)&&state.game.winner===null;}
async function action(a){if(busy||!mine())return;busy=true;error();try{const s=await api('action',{...session,action:a});mode='move';show(s);}catch(e){error(e.message);}finally{busy=false;}}
function setMode(m){mode=m;error();render();}
button('move',()=>setMode('move'));button('wall',()=>setMode('wall'));button('h',()=>{orientation='H';render();});button('v',()=>{orientation='V';render();});
function target(node,fn,label){node.classList.add('target');node.setAttribute('tabindex','0');node.setAttribute('role','button');node.setAttribute('aria-label',label);node.addEventListener('click',fn);node.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fn();}});}
function line(w,svg,attrs){const x=w.o==='H'?w.x*60+4:(w.x+1)*60,y=w.o==='H'?(w.y+1)*60:w.y*60+4;
  return el('line',{x1:x,y1:y,x2:w.o==='H'?x+112:x,y2:w.o==='H'?y:y+112,'stroke-linecap':'round',...attrs},svg);}
function draw(){const svg=$('board');svg.replaceChildren();const g=state?.game;
  for(let y=0;y<9;y++)for(let x=0;x<9;x++){
    let fill=(x+y)%2?'#253347':'#29394e';if(y===8)fill='#244b48';if(y===0)fill='#4a3b34';
    el('rect',{x:x*60+2,y:y*60+2,width:56,height:56,rx:7,fill},svg);
  }
  if(!g)return;
  for(const w of g.walls){line(w,svg,{stroke:'#101520','stroke-width':17});line(w,svg,{stroke:'#d6ad74','stroke-width':11});}
  for(let i=0;i<g.n;i++){const p=g.players[i];el('circle',{cx:p.x*60+30,cy:p.y*60+30,r:21,fill:colors[i],stroke:'#101520','stroke-width':3},svg);
    const t=el('text',{x:p.x*60+30,y:p.y*60+36,'text-anchor':'middle',fill:'#14202b','font-size':18,'font-weight':800,'pointer-events':'none'},svg);t.textContent=i+1;}
  if(!mine())return;
  if(mode==='wall'){
    for(const w of state.walls.filter(w=>w.o===orientation)){
      const n=el('circle',{cx:(w.x+1)*60,cy:(w.y+1)*60,r:9,fill:'#8ce5ce',stroke:'#11251f','stroke-width':2},svg);
      target(n,()=>action({type:'wall',...w}),`${w.x+1}열 ${w.y+1}행 ${orientation==='H'?'가로':'세로'} 벽`);
      let preview;const on=()=>{preview=line(w,svg,{stroke:'#8ce5ce','stroke-width':13,'pointer-events':'none',opacity:.65});};const off=()=>preview?.remove();
      n.addEventListener('pointerenter',on);n.addEventListener('pointerleave',off);n.addEventListener('focus',on);n.addEventListener('blur',off);
    }
  }else{
    const list=mode==='dash'?state.dash:mode==='diagonal'?state.diagonal:state.moves;
    for(const p of list){const n=el('circle',{cx:p.x*60+30,cy:p.y*60+30,r:17,fill:'#8ce5ce',opacity:.9,stroke:'#15352d','stroke-width':2},svg);
      target(n,()=>action({type:mode,...p}),`${p.x+1}열 ${p.y+1}행 이동`);}
  }
}
function render(){if(!state)return;const g=state.game;
  $('mode').textContent=state.local?'LOCAL GAME':`ONLINE · ${state.code}`;
  if(!g){$('status').textContent=`방 ${state.code} · ${state.count}/${state.n}명 대기 중`;}
  else if(g.winner!==null)$('status').textContent=`플레이어 ${g.winner+1} 승리`;
  else $('status').textContent=`플레이어 ${g.turn+1} 차례${state.local?'':` · 내 번호 ${state.seat+1}`}`;
  $('players').replaceChildren();if(g)g.players.forEach((p,i)=>{const row=document.createElement('div');row.className='player'+(g.turn===i&&g.winner===null?' current':'');
    const dot=document.createElement('i');dot.className='dot';dot.style.background=colors[i];const name=document.createElement('strong');name.textContent=`플레이어 ${i+1}`;
    const stock=document.createElement('span');stock.textContent=`벽 ${p.stock}개`;row.append(dot,name,stock);$('players').append(row);});
  $('move').disabled=!mine();$('wall').disabled=!mine()||g.players[g.turn].stock<1;
  $('move').classList.toggle('active',mode==='move');$('wall').classList.toggle('active',mode==='wall');$('orient').hidden=mode!=='wall'||!mine();
  $('h').classList.toggle('active',orientation==='H');$('v').classList.toggle('active',orientation==='V');
  $('bonus').replaceChildren();if(g){const p=g.players[g.turn];
    if(!p.bonus&&mine()){for(const [key,[name,desc]] of Object.entries(bonusInfo)){const b=document.createElement('button');b.className='bonusChoice';b.textContent=name;const sub=document.createElement('small');sub.textContent=desc;b.append(sub);b.onclick=()=>action({type:'bonus',bonus:key});$('bonus').append(b);}}
    else if(p.bonus){const text=document.createElement('p');text.textContent=`${bonusInfo[p.bonus][0]} · ${p.used?'사용 완료':'사용 가능'}`;$('bonus').append(text);
      if(mine()&&!p.used){const b=document.createElement('button');b.className='bonusChoice';b.textContent=p.bonus==='reserve'?'벽 보충 사용':'증강 이동 선택';b.onclick=()=>p.bonus==='reserve'?action({type:'reserve'}):setMode(p.bonus);$('bonus').append(b);}}
  }
  $('log').replaceChildren();for(const s of [...(g?.log||[])].reverse()){const p=document.createElement('div');p.textContent=s;$('log').append(p);}
  $('hint').textContent=!g?`친구에게 방 코드 ${state.code}를 알려 주세요.`:g.winner!==null?'경기가 끝났습니다.':!mine()?'상대 차례를 기다리는 중입니다.':mode==='wall'?'표시된 점을 눌러 벽을 설치하세요.':mode==='dash'||mode==='diagonal'?'표시된 칸을 눌러 증강 이동을 사용하세요.':'표시된 칸을 눌러 말을 이동하세요.';
  draw();
}
async function refresh(){if(!session||busy||polling)return;polling=true;const current=session;try{const s=await api('state?'+new URLSearchParams(current));if(session===current&&!busy){if(JSON.stringify(s)!==JSON.stringify(state)){if(state?.game?.turn!==s.game?.turn)mode='move';show(s);}}}catch(e){if(session===current)error(e.message);}finally{polling=false;}}
try{const saved=sessionStorage.getItem('wallwar-session');if(saved){session=JSON.parse(saved);refresh();}}catch{sessionStorage.removeItem('wallwar-session');}
setInterval(refresh,1500);
