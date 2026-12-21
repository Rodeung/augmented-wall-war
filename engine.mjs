export const cards=[
 ['security','철통 보안','패시브','상대가 나를 뛰어넘을 수 없습니다.'],
 ['cwall','C 벽','액티브 1회','다음 벽을 절반 길이의 C 모양으로 설치합니다.'],
 ['plus','+벽','액티브 1회','다음 벽을 십자 모양으로 설치합니다.'],
 ['path','최단 경로','패시브','내 차례에 목표까지의 최단 경로를 표시합니다.'],
 ['phase','일체화','패시브 2회','자신이 만든 벽을 자동으로 두 번 통과합니다.'],
 ['pressure','압박','패시브','주변 3×3 안의 상대는 벽을 설치할 수 없습니다.'],
 ['speed','신속','액티브 1회','다음 이동에서 두 칸을 이동합니다.'],
 ['diagonal','대각 이동','패시브 1회','대각선 한 칸을 이동할 수 있습니다.'],
 ['trap','덫','액티브 1회','현재 칸에 덫을 설치합니다. 밟은 적은 다음 차례에 이동할 수 없습니다.'],
 ['stealth','은신','패시브','상대에게 보이지 않으며 상대 주변 5×5 안에서는 흐릿하게 보입니다.'],
 ['push','밀치기','액티브 1회','붙어 있는 적을 그 방향으로 한 칸 밀어냅니다.'],
 ['jump','점프','액티브 1회','벽을 넘어 한 칸 이동합니다. 이동 후 다음 차례는 반동으로 건너뜁니다.'],
 ['split','갈라치기','액티브 2회','다음 두 벽을 길이 한 칸으로 설치합니다.'],
 ['shatter','분쇄','액티브 1회','내 주변 3×3 안의 1×3 구역에 걸친 벽을 부숩니다.'],
 ['wave','해일','액티브 1회','한 방향으로 해일을 보내 벽을 부수고 적의 다음 이동을 막습니다. Q/E로 방향을 바꿉니다.']
];
const dirs=[[1,0],[-1,0],[0,1],[0,-1]];
const inside=(x,y)=>x>=0&&x<9&&y>=0&&y<9;
const eq=(a,b)=>a&&b&&a.x===b.x&&a.y===b.y;
const has=(p,id)=>p.cards.includes(id);
const limit=id=>id==='phase'||id==='split'?2:['cwall','plus','speed','diagonal','trap','push','jump','shatter','wave'].includes(id)?1:Infinity;
const available=(p,id)=>has(p,id)&&(p.spent[id]||0)<limit(id);
const spend=(p,id)=>{p.spent[id]=(p.spent[id]||0)+1;};
const goal=(p,i,n)=>n===2?(i===0?p.y===8:p.y===0):[p.y===8,p.x===0,p.y===0,p.x===8][i];
function block(w,a,b){if(!inside(b.x,b.y))return [];return w.filter(t=>a.x!==b.x?t.o==='V'&&t.x===Math.min(a.x,b.x)&&a.y>=t.y&&a.y<t.y+(t.len||2):t.o==='H'&&t.y===Math.min(a.y,b.y)&&a.x>=t.x&&a.x<t.x+(t.len||2));}
function route(g,i){const q=[g.players[i]],seen=new Set([q[0].x+','+q[0].y]);for(let k=0;k<q.length;k++){const a=q[k];if(goal(a,i,g.n)){const r=[];for(let v=a;v;v=v.prev)r.unshift({x:v.x,y:v.y});return r;}
 for(const [dx,dy] of dirs){const b={x:a.x+dx,y:a.y+dy,prev:a},key=b.x+','+b.y;if(inside(b.x,b.y)&&!block(g.walls,a,b).length&&!seen.has(key)){seen.add(key);q.push(b);}}}return [];}
function conflict(a,b){const seg=w=>w.o==='H'?[w.x,w.y+1,w.x+(w.len||2),w.y+1]:[w.x+1,w.y,w.x+1,w.y+(w.len||2)];const A=seg(a),B=seg(b);
 if(a.o===b.o)return a.o==='H'?A[1]===B[1]&&Math.max(A[0],B[0])<Math.min(A[2],B[2]):A[0]===B[0]&&Math.max(A[1],B[1])<Math.min(A[3],B[3]);
 const H=a.o==='H'?A:B,V=a.o==='V'?A:B;return V[0]>H[0]&&V[0]<H[2]&&H[1]>V[1]&&H[1]<V[3];}
function shape(x,y,o,type,rot){if(!type)return [{x,y,o}];if(type==='split')return [{x,y,o,len:1}];
 const seg=type==='cwall'?[[[-1,-1],[0,-1]],[[-1,-1],[-1,0]],[[-1,0],[0,0]]]:[[[-1,0],[1,0]],[[0,-1],[0,1]]];
 return seg.map(pair=>{const pts=pair.map(([a,b])=>{for(let k=0;k<rot;k++)[a,b]=[-b,a];return [a+x+1,b+y+1];});const [[a,b],[c,d]]=pts;return {...(b===d?{x:Math.min(a,c),y:b-1,o:'H'}:{x:a-1,y:Math.min(b,d),o:'V'}),...(type==='cwall'?{len:1}:{})};});}
function legal(g,i,x,y,o,rot,type){if(!Number.isInteger(x)||!Number.isInteger(y)||x<0||x>7||y<0||y>7||!['H','V'].includes(o))return null;
 const ws=shape(x,y,o,type,rot);if(ws.some(w=>w.x<0||w.x>7||w.y<0||w.y>7||g.walls.some(v=>conflict(w,v))))return null;
 const temp={...g,walls:[...g.walls,...ws.map(w=>({...w,owner:i}))]};if(g.players.some((p,j)=>!g.rank.includes(j)&&!route(temp,j).length))return null;return ws;}
function pressure(g,i){const p=g.players[i];return g.players.some((v,j)=>j!==i&&!g.rank.includes(j)&&has(v,'pressure')&&Math.abs(v.x-p.x)<=1&&Math.abs(v.y-p.y)<=1);}
function options(g,i){const p=g.players[i],out=[],blocked=[];const enemy=b=>g.players.findIndex((v,j)=>j!==i&&!g.rank.includes(j)&&eq(v,b));
 const pass=(a,b,phase=false,jump=false)=>inside(b.x,b.y)&&(jump||block(g.walls,a,b).every(w=>phase&&w.owner===i));
 const add=(b,type,extra={})=>{if(inside(b.x,b.y)&&enemy(b)<0&&!out.some(v=>eq(v,b)&&v.type===type))out.push({...b,type,...extra});};
 for(const [dx,dy] of dirs){const b={x:p.x+dx,y:p.y+dy};for(const phase of [false,true]){if(phase&&!available(p,'phase'))continue;if(!pass(p,b,phase))continue;
  const j=enemy(b);if(j<0){add(b,'move',{phaseUse:phase});continue;}if(has(g.players[j],'security')){const c={x:b.x+dx,y:b.y+dy};if(inside(c.x,c.y))blocked.push(c);continue;}
  const c={x:b.x+dx,y:b.y+dy};if(pass(b,c,phase)){add(c,'move',{phaseUse:phase});continue;}
  for(const [sx,sy] of [[-dy,dx],[dy,-dx]]){const d={x:b.x+sx,y:b.y+sy};if(pass(b,d,phase))add(d,'move',{phaseUse:phase});}
 }}
 const speed=p.armed.includes('speed')&&available(p,'speed'),jump=p.armed.includes('jump')&&available(p,'jump'),diag=available(p,'diagonal');
 if(speed||jump){for(const [dx,dy] of dirs){const b={x:p.x+dx,y:p.y+dy},c={x:p.x+2*dx,y:p.y+2*dy};const j=enemy(b);if(j>=0&&has(g.players[j],'security'))continue;
  if(jump&&!speed&&inside(b.x,b.y)&&j<0)add(b,'combo',{skills:['jump']});
  if(speed&&inside(c.x,c.y)&&enemy(c)<0&&(jump||(!block(g.walls,p,b).length&&!block(g.walls,b,c).length)))add(c,'combo',{skills:[...(speed?['speed']:[]),...(jump?['jump']:[])]});}}
 if(diag)for(const dx of [-1,1])for(const dy of [-1,1]){const b={x:p.x+dx,y:p.y},c={x:p.x+dx,y:p.y+dy},d={x:p.x,y:p.y+dy};const open=(a,b)=>pass(a,b,false,jump);
  if(!speed&&inside(c.x,c.y)&&((open(p,b)&&open(b,c)&&enemy(b)<0)||(open(p,d)&&open(d,c)&&enemy(d)<0)))add(c,'combo',{skills:['diagonal',...(jump?['jump']:[])]});
  if(speed){const e={x:p.x+2*dx,y:p.y+2*dy},m={x:p.x+dx,y:p.y+dy};const diagonalStep=(a,c)=>{const b={x:c.x,y:a.y},d={x:a.x,y:c.y};return (open(a,b)&&open(b,c)&&enemy(b)<0)||(open(a,d)&&open(d,c)&&enemy(d)<0);};
   if(inside(e.x,e.y)&&enemy(e)<0&&diagonalStep(p,m)&&diagonalStep(m,e))add(e,'combo',{skills:['speed','diagonal',...(jump?['jump']:[])]});}}
 if(available(p,'push'))for(const [dx,dy] of dirs){const b={x:p.x+dx,y:p.y+dy},c={x:b.x+dx,y:b.y+dy};if(enemy(b)>=0&&inside(c.x,c.y)&&enemy(c)<0&&!block(g.walls,p,b).length&&!block(g.walls,b,c).length)out.push({...b,type:'push'});}
 const normal=out.filter(v=>v.type==='move'&&!v.phaseUse);return {list:out.filter(v=>(!v.phaseUse||!normal.some(m=>eq(m,v)))&&(!(speed||jump)||v.type!=='move')),blocked};}
function offer(p,exclude=[]){const pool=cards.map(c=>c[0]).filter(c=>!has(p,c)&&!exclude.includes(c));for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}return pool.slice(0,3);}
export function create(n,names=[]){const starts=n===2?[[4,0],[4,8]]:[[4,0],[8,4],[4,8],[0,4]];
 const g={n,turn:0,walls:[],traps:[],rank:[],round:0,finishedAt:null,players:starts.map(([x,y],i)=>({x,y,name:names[i]||'P'+(i+1),stock:20/n,cards:[],spent:{},armed:[],skip:false,recoil:false,choosing:true,rerolled:false,offer:[]})),log:[]};for(const p of g.players)p.offer=offer(p);return g;}
function finish(g,i){g.rank.push(i);const remaining=g.players.map((p,j)=>j).filter(j=>!g.rank.includes(j)).sort((a,b)=>route(g,a).length-route(g,b).length);g.rank.push(...remaining);g.finishedAt=Date.now();}
function next(g){g.turn=(g.turn+1)%g.n;if(g.turn===0){g.round++;if([8,16].includes(g.round))for(const p of g.players){p.choosing=true;p.rerolled=false;p.offer=offer(p,p.offer);}}}
function land(g,i){const p=g.players[i],t=g.traps.findIndex(v=>v.owner!==i&&eq(v,p));if(t>=0){p.skip=true;g.traps.splice(t,1);}}
const cardinal=[[1,0],[0,1],[-1,0],[0,-1]];
function strips(p){const out=[];for(const o of ['H','V'])for(let y=p.y-1;y<=p.y+1;y++)for(let x=p.x-1;x<=p.x+1;x++){
 const cells=[-1,0,1].map(d=>({x:x+(o==='H'?d:0),y:y+(o==='V'?d:0)}));
 if(cells.every(c=>inside(c.x,c.y)&&Math.abs(c.x-p.x)<=1&&Math.abs(c.y-p.y)<=1))out.push({x,y,o,cells});
}return out;}
function touches(w,c){return w.o==='H'?c.x>=w.x&&c.x<w.x+(w.len||2)&&(c.y===w.y||c.y===w.y+1):c.y>=w.y&&c.y<w.y+(w.len||2)&&(c.x===w.x||c.x===w.x+1);}
function waveLine(g,p,dir){const [dx,dy]=cardinal[dir],cells=[],walls=new Set();let a=p;
 while(inside(a.x+dx,a.y+dy)){const b={x:a.x+dx,y:a.y+dy};cells.push(b);for(const w of block(g.walls,a,b))walls.add(w);a=b;}return {cells,walls};}
export function act(g,i,a){if(g.finishedAt)throw Error('경기가 끝났습니다.');const p=g.players[i];if(!p)throw Error('플레이어가 없습니다.');
 if(p.choosing){if(a.type==='reroll'&&!p.rerolled){const prev=p.offer;p.offer=offer(p,prev);p.rerolled=true;return;}
  if(a.type!=='card'||!p.offer.includes(a.id))throw Error('증강 카드를 선택하세요.');p.cards.push(a.id);p.choosing=false;return;}
 if(g.players.some(v=>v.choosing))throw Error('다른 플레이어의 선택을 기다리세요.');if(i!==g.turn)throw Error('내 차례가 아닙니다.');
 if(p.recoil||p.skip){if(a.type==='skip'||(p.skip&&!p.recoil&&a.type==='wall')){if(a.type==='skip'){p.recoil=false;p.skip=false;next(g);return;}}else throw Error('이번 차례에는 이동할 수 없습니다.');}
 if(a.type==='arm'){if(!['speed','jump','cwall','plus','split'].includes(a.id)||!available(p,a.id))throw Error('증강을 사용할 수 없습니다.');
  p.armed=p.armed.includes(a.id)?p.armed.filter(v=>v!==a.id):[...p.armed.filter(v=>!(['cwall','plus','split'].includes(v)&&['cwall','plus','split'].includes(a.id))),a.id];return;}
 if(a.type==='wall'){if(!p.stock||pressure(g,i)||p.recoil)throw Error('벽을 설치할 수 없습니다.');const type=a.special||null;
  if(type&&(!['cwall','plus','split'].includes(type)||!available(p,type)||!p.armed.includes(type)))throw Error('증강을 사용할 수 없습니다.');
  const ws=legal(g,i,a.x,a.y,a.o,((Number(a.rot)||0)%4+4)%4,type);if(!ws)throw Error('벽을 설치할 수 없습니다.');
  g.walls.push(...ws.map(w=>({...w,owner:i})));p.stock--;if(type){spend(p,type);if(!available(p,type))p.armed=p.armed.filter(v=>v!==type);}p.skip=false;g.log.push(p.name+' 벽 설치');
 }else if(a.type==='shatter'){if(!available(p,'shatter'))throw Error('분쇄를 사용할 수 없습니다.');
  const strip=strips(p).find(v=>v.x===a.x&&v.y===a.y&&v.o===a.o);if(!strip)throw Error('분쇄 범위를 확인하세요.');
  const hit=g.walls.filter(w=>strip.cells.some(c=>touches(w,c)));if(!hit.length)throw Error('범위에 벽이 없습니다.');
  g.walls=g.walls.filter(w=>!hit.includes(w));spend(p,'shatter');g.log.push(p.name+' 분쇄');
 }else if(a.type==='wave'){if(!available(p,'wave')||!Number.isInteger(a.dir)||a.dir<0||a.dir>3)throw Error('해일 방향을 확인하세요.');
  const {cells,walls}=waveLine(g,p,a.dir);g.walls=g.walls.filter(w=>!walls.has(w));
  g.players.forEach((v,j)=>{if(j!==i&&!g.rank.includes(j)&&cells.some(c=>eq(c,v)))v.skip=true;});
  spend(p,'wave');g.log.push(p.name+' 해일');
 }else if(a.type==='trap'){if(!available(p,'trap'))throw Error('덫을 사용할 수 없습니다.');g.traps.push({x:p.x,y:p.y,owner:i});spend(p,'trap');g.log.push(p.name+' 덫 설치');
 }else{const {list}=options(g,i),m=list.find(v=>v.type===a.type&&eq(v,a));if(!m)throw Error('이동할 수 없습니다.');
  if(m.type==='push'){const j=g.players.findIndex((v,j)=>j!==i&&eq(v,m));const e=g.players[j];e.x+=m.x-p.x;e.y+=m.y-p.y;land(g,j);spend(p,'push');if(goal(e,j,g.n))finish(g,j);g.log.push(p.name+' 밀치기');}
  else{p.x=m.x;p.y=m.y;if(m.phaseUse)spend(p,'phase');for(const id of m.skills||[])spend(p,id);if(m.skills?.includes('jump'))p.recoil=true;
   p.armed=p.armed.filter(id=>available(p,id));land(g,i);g.log.push(p.name+' 이동');if(goal(p,i,g.n))finish(g,i);}
 }
 g.log=g.log.slice(-12);if(!g.finishedAt)next(g);}
export function view(g,seat,local){if(!g)return null;const pending=g.players.findIndex(p=>p.choosing),i=local?(pending>=0?pending:g.turn):seat,p=g.players[i],turn=g.players[g.turn];
 const players=g.players.map((v,j)=>{const visible=local||j===i||!has(v,'stealth')||g.finishedAt;const near=Math.abs(v.x-p.x)<=2&&Math.abs(v.y-p.y)<=2;return {...v,x:visible||near?v.x:null,y:visible||near?v.y:null,blur:!visible&&near,offer:j===i?v.offer:[]};});
 const can=(local||seat===g.turn)&&pending<0&&!g.finishedAt;const opt=can&&!turn.skip&&!turn.recoil?options(g,g.turn):{list:[],blocked:[]};
 const special=can?turn.armed.find(v=>['cwall','plus','split'].includes(v)&&available(turn,v))||null:null;
 const walls=[];if(can&&!turn.recoil&&!pressure(g,g.turn)&&turn.stock)for(let y=0;y<8;y++)for(let x=0;x<8;x++)for(let rot=0;rot<(special&&special!=='split'?4:1);rot++)for(const o of ['H','V']){
  const parts=legal(g,g.turn,x,y,o,rot,special);if(parts)walls.push({x,y,o,rot,special,...(special?{parts}:{})});}
 return {...g,players,options:opt.list,blocked:opt.blocked,wallOptions:walls,special,pressure:pressure(g,g.turn),path:can&&has(turn,'path')?route(g,g.turn):[],shatterOptions:can&&available(turn,'shatter')?strips(turn).filter(s=>g.walls.some(w=>s.cells.some(c=>touches(w,c)))):[],waveLines:can&&available(turn,'wave')?cardinal.map((_,d)=>waveLine(g,turn,d).cells):[],traps:g.traps};}
