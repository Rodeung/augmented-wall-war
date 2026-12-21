export const cards=[
 ['security','철통 보안','패시브','상대가 나를 뛰어넘을 수 없습니다.'],
 ['cwall','C 벽','액티브','다음 벽을 ㄷ자 형태로 설치합니다.'],
 ['plus','+벽','액티브','다음 벽을 십자 형태로 설치합니다.'],
 ['path','최단 경로','패시브','내 차례에 목표까지의 최단 경로를 표시합니다.'],
 ['phase','일체화','패시브 1회','내 벽을 한 번 통과할 수 있습니다.'],
 ['pressure','압박','패시브','내 주변 3×3 안의 상대는 벽을 설치할 수 없습니다.'],
 ['speed','신속','액티브 1회','빈칸 두 칸을 직선으로 이동합니다.'],
 ['diagonal','대각 이동','패시브 1회','열린 경로로 대각선 한 칸을 이동할 수 있습니다.'],
 ['trap','덫','액티브 1회','현재 칸에 덫을 설치합니다. 밟은 적은 다음 차례에 이동할 수 없습니다.'],
 ['push','밀치기','액티브 1회','붙어 있는 적을 그 적이 있는 방향으로 한 칸 밀어냅니다.'],
 ['stealth','은신','패시브','상대에게 보이지 않으며 상대 주변 5×5 안에서는 흐릿하게 보입니다.']
];
const dirs=[[1,0],[-1,0],[0,1],[0,-1]];
const inside=(x,y)=>x>=0&&x<9&&y>=0&&y<9;
const eq=(a,b)=>a&&b&&a.x===b.x&&a.y===b.y;
const goal=(p,i,n)=>n===2?(i===0?p.y===8:p.y===0):[p.y===8,p.x===0,p.y===0,p.x===8][i];
function block(w,a,b){if(!inside(b.x,b.y))return [];return w.filter(t=>a.x!==b.x?t.o==='V'&&t.x===Math.min(a.x,b.x)&&a.y>=t.y&&a.y<t.y+(t.len||2):t.o==='H'&&t.y===Math.min(a.y,b.y)&&a.x>=t.x&&a.x<t.x+(t.len||2));}
function route(g,i){const q=[g.players[i]],seen=new Set([`${q[0].x},${q[0].y}`]);for(let k=0;k<q.length;k++){const a=q[k];if(goal(a,i,g.n)){const r=[];for(let v=a;v;v=v.prev)r.unshift({x:v.x,y:v.y});return r;}
 for(const [dx,dy] of dirs){const b={x:a.x+dx,y:a.y+dy,prev:a},key=`${b.x},${b.y}`;if(inside(b.x,b.y)&&!block(g.walls,a,b).length&&!seen.has(key)){seen.add(key);q.push(b);}}}return [];}
function conflict(a,b){const seg=w=>w.o==='H'?[w.x,w.y+1,w.x+(w.len||2),w.y+1]:[w.x+1,w.y,w.x+1,w.y+(w.len||2)];const A=seg(a),B=seg(b);
 if(a.o===b.o)return a.o==='H'?A[1]===B[1]&&Math.max(A[0],B[0])<Math.min(A[2],B[2]):A[0]===B[0]&&Math.max(A[1],B[1])<Math.min(A[3],B[3]);
 const H=a.o==='H'?A:B,V=a.o==='V'?A:B;return V[0]>H[0]&&V[0]<H[2]&&H[1]>V[1]&&H[1]<V[3];}
function shape(x,y,o,type,rot){if(!type)return [{x,y,o}];let seg=type==='cwall'?[[[-1,-1],[0,-1]],[[-1,-1],[-1,0]],[[-1,0],[0,0]]]:[[[-1,0],[1,0]],[[0,-1],[0,1]]];
 return seg.map(pair=>{const pts=pair.map(([a,b])=>{for(let k=0;k<rot;k++)[a,b]=[-b,a];return [a+x+1,b+y+1];});const [[a,b],[c,d]]=pts;return {...(b===d?{x:Math.min(a,c),y:b-1,o:'H'}:{x:a-1,y:Math.min(b,d),o:'V'}),...(type==='cwall'?{len:1}:{})};});}
function legalShape(g,i,x,y,o,rot,type){if(!Number.isInteger(x)||!Number.isInteger(y)||x<0||x>7||y<0||y>7||!['H','V'].includes(o))return null;
 const ws=shape(x,y,o,type,rot);if(ws.some(w=>w.x<0||w.x>7||w.y<0||w.y>7||g.walls.some(v=>conflict(w,v))))return null;
 const temp={...g,walls:[...g.walls,...ws.map(w=>({...w,owner:i}))]};if(g.players.some((p,j)=>!g.rank.includes(j)&&!route(temp,j).length))return null;return ws;}
function pressure(g,i){const p=g.players[i];return g.players.some((v,j)=>j!==i&&!g.rank.includes(j)&&v.card==='pressure'&&Math.abs(v.x-p.x)<=1&&Math.abs(v.y-p.y)<=1);}
function options(g,i){const p=g.players[i],out=[];const occ=b=>g.players.some((v,j)=>j!==i&&!g.rank.includes(j)&&eq(v,b));
 const pass=(a,b,phase=false)=>inside(b.x,b.y)&&block(g.walls,a,b).every(w=>phase&&w.owner===i);
 for(const [dx,dy] of dirs){const b={x:p.x+dx,y:p.y+dy};for(const phase of [false,true]){if(phase&&(p.card!=='phase'||p.used))continue;if(!pass(p,b,phase))continue;
  if(!occ(b)){out.push({...b,type:phase?'phase':'move'});continue;}
  const enemy=g.players.find(v=>eq(v,b));if(enemy?.card==='security')continue;
  const c={x:b.x+dx,y:b.y+dy};if(pass(b,c,phase)){if(!occ(c))out.push({...c,type:phase?'phase':'move'});continue;}
  for(const [sx,sy] of [[-dy,dx],[dy,-dx]]){const d={x:b.x+sx,y:b.y+sy};if(pass(b,d,phase)&&!occ(d))out.push({...d,type:phase?'phase':'move'});}
 }}
 if(p.card==='speed'&&!p.used)for(const [dx,dy] of dirs){const b={x:p.x+dx,y:p.y+dy},c={x:p.x+2*dx,y:p.y+2*dy};if(pass(p,b)&&pass(b,c)&&!occ(b)&&!occ(c))out.push({...c,type:'speed'});}
 if(p.card==='diagonal'&&!p.used)for(const dx of [-1,1])for(const dy of [-1,1]){const b={x:p.x+dx,y:p.y},c={x:p.x+dx,y:p.y+dy},d={x:p.x,y:p.y+dy};if(inside(c.x,c.y)&&!occ(c)&&((pass(p,b)&&pass(b,c)&&!occ(b))||(pass(p,d)&&pass(d,c)&&!occ(d))))out.push({...c,type:'diagonal'});}
 if(p.card==='push'&&!p.used)for(const [dx,dy] of dirs){const b={x:p.x+dx,y:p.y+dy},c={x:b.x+dx,y:b.y+dy};if(occ(b)&&inside(c.x,c.y)&&!occ(c)&&!block(g.walls,p,b).length&&!block(g.walls,b,c).length)out.push({...b,type:'push'});}
 const normal=out.filter(v=>v.type==='move');return out.filter(v=>v.type!=='phase'||!normal.some(m=>eq(m,v))).map(v=>v.type==='phase'?{...v,type:'move',phaseUse:true}:v);}
const offer=()=>{const pool=cards.map(c=>c[0]);for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}return pool.slice(0,3);};
export function create(n,names=[]){const starts=n===2?[[4,0],[4,8]]:[[4,0],[8,4],[4,8],[0,4]];
 return {n,turn:0,walls:[],traps:[],rank:[],players:starts.map(([x,y],i)=>({x,y,name:names[i]||`P${i+1}`,stock:20/n,card:null,used:false,armed:false,rerolled:false,skip:false,offer:offer()})),log:[]};}
function next(g){if(g.rank.length>=g.n-1){for(let i=0;i<g.n;i++)if(!g.rank.includes(i))g.rank.push(i);return;}
 do{g.turn=(g.turn+1)%g.n;}while(g.rank.includes(g.turn));}
export function act(g,i,a){if(g.rank.length===g.n)throw Error('경기가 끝났습니다.');const p=g.players[i];if(!p||g.rank.includes(i))throw Error('참가할 수 없습니다.');
 if(!p.card){if(a.type==='reroll'&&!p.rerolled){p.offer=offer();p.rerolled=true;return;}if(a.type!=='card'||!p.offer.includes(a.id))throw Error('증강 카드를 선택하세요.');p.card=a.id;return;}
 if(g.players.some(v=>!v.card))throw Error('모든 플레이어의 카드 선택을 기다리세요.');
 if(i!==g.turn)throw Error('내 차례가 아닙니다.');
 if(a.type==='arm'){if(!['cwall','plus'].includes(p.card)||p.used)throw Error('증강을 사용할 수 없습니다.');p.armed=!p.armed;return;}
 if(p.skip){if(a.type!=='skip'&&a.type!=='wall')throw Error('덫 효과로 이동할 수 없습니다.');if(a.type==='skip'){p.skip=false;g.log.push(`플레이어 ${i+1} 덫으로 이동 불가`);next(g);return;}}
 if(a.type==='wall'){if(!p.stock||pressure(g,i))throw Error('벽을 설치할 수 없습니다.');
  const type=a.special;if(type&&(!['cwall','plus'].includes(type)||p.card!==type||p.used||!p.armed))throw Error('증강을 사용할 수 없습니다.');
  const ws=legalShape(g,i,a.x,a.y,a.o,((Number(a.rot)||0)%4+4)%4,type);if(!ws)throw Error('벽을 설치할 수 없습니다.');
  g.walls.push(...ws.map(w=>({...w,owner:i})));p.stock--;if(type)p.used=true;g.log.push(`플레이어 ${i+1} 벽 설치`);
 }else if(a.type==='trap'){if(p.card!=='trap'||p.used)throw Error('덫을 사용할 수 없습니다.');g.traps.push({x:p.x,y:p.y,owner:i});p.used=true;g.log.push(`플레이어 ${i+1} 덫 설치`);
 }else if(a.type==='push'){if(!options(g,i).some(v=>v.type==='push'&&eq(v,a)))throw Error('밀칠 수 없습니다.');const enemy=g.players.find(v=>eq(v,a));const j=g.players.indexOf(enemy),dx=a.x-p.x,dy=a.y-p.y;enemy.x+=dx;enemy.y+=dy;p.used=true;const t=g.traps.findIndex(v=>v.owner!==j&&eq(v,enemy));if(t>=0){enemy.skip=true;g.traps.splice(t,1);}g.log.push(`${p.name} 밀치기`);if(goal(enemy,j,g.n)){g.rank.push(j);g.log.push(`${enemy.name} ${g.rank.length}위`);}
 }else{const move=options(g,i).find(v=>v.type===a.type&&eq(v,a));if(!move||a.type==='push')throw Error('이동할 수 없는 칸입니다.');p.x=a.x;p.y=a.y;if(a.type!=='move'||move.phaseUse)p.used=true;
  const t=g.traps.findIndex(v=>v.owner!==i&&eq(v,p));if(t>=0){p.skip=true;g.traps.splice(t,1);}g.log.push(`플레이어 ${i+1} 이동`);
  if(goal(p,i,g.n)){g.rank.push(i);g.log.push(`플레이어 ${i+1} ${g.rank.length}위`);}}
 if(a.type==='wall'||a.type==='trap'||a.type==='push')p.skip=false;g.log=g.log.slice(-12);next(g);
}
export function view(g,seat,local){if(!g)return null;const pending=g.players.findIndex(p=>!p.card);const i=local?(pending>=0?pending:g.turn):seat;const p=g.players[i];const turn=g.players[g.turn];
 const players=g.players.map((v,j)=>{const visible=local||j===i||v.card!=='stealth'||g.rank.includes(j);const near=Math.abs(v.x-p.x)<=2&&Math.abs(v.y-p.y)<=2;
  return {...v,x:visible?v.x:null,y:visible?v.y:null,offer:j===i?v.offer:[],blur:!visible&&near,...(!visible&&near?{x:v.x,y:v.y}:{})};});
 const can=local||seat===g.turn;const list=can&&turn.card&&!turn.skip?options(g,g.turn):[];
 const special=can&&['cwall','plus'].includes(turn.card)&&!turn.used&&turn.armed?turn.card:null;
 const walls=[];if(can&&turn.card&&!pressure(g,g.turn)&&turn.stock)for(let y=0;y<8;y++)for(let x=0;x<8;x++)for(let rot=0;rot<(special?4:1);rot++)for(const o of ['H','V']){
  const parts=legalShape(g,g.turn,x,y,o,rot,special);if(parts)walls.push({x,y,o,rot,special,...(special?{parts}:{})});}
 const blocked=[];if(can)for(const [dx,dy] of dirs){const b={x:turn.x+dx,y:turn.y+dy},c={x:b.x+dx,y:b.y+dy};if(g.players.some(v=>eq(v,b)&&v.card==='security')&&inside(c.x,c.y)&&!block(g.walls,turn,b).length&&!block(g.walls,b,c).length)blocked.push(c);}
 return {...g,players,options:list,blocked,wallOptions:walls,special,pressure:pressure(g,g.turn),path:can&&turn.card==='path'?route(g,g.turn):[],traps:g.traps.filter(t=>local||t.owner===i)};
}
