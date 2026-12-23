export const cards=[
 ['security','철통 보안','패시브',"상대가 내 말을 뛰어넘을 수 없습니다."],
 ['cwall','C 벽','액티브 1회',"가운데 기준 C 모양 벽을 설치합니다. 회전 가능."],
 ['plus','+벽','액티브 1회',"가운데 기준 + 모양 벽을 설치합니다. 회전 가능."],
 ['path','최단 경로','패시브',"승리까지 최단 경로를 표시합니다. 적을 넘은 뒤 길이 열리면 한 칸 더 갑니다."],
 ['pressure','압박','패시브','내 말 주변 3×3에 들어온 적은 벽을 설치할 수 없습니다.'],
 ['speed','신속','액티브 2회',"다음 이동에서 두 칸 갑니다."],
 ['diagonal','대각선','패시브',"대각선으로만 이동할 수 있습니다."],
 ['trap','덫','액티브 1회',"현재 칸에 덫을 놓습니다. 밟은 적은 다음 턴 이동 불가."],
 ['stealth','은신','패시브 · 온라인',"적에게 보이지 않습니다. 적의 5×5 안에서는 흐릿하게 보입니다."],
 ['push','밀치기','액티브 1회',"붙어 있는 적을 한 칸 밀어냅니다."],
 ['jump','점프','액티브 1회',"벽을 넘어 한 칸 갑니다. 다음 턴은 반동으로 쉽니다."],
 ['split','1/2','액티브 2회',"켜면 다음 두 번의 벽 설치가 각각 1×1 벽이 됩니다. 두 번 연속으로 설치하지 않아도 효과가 남습니다."],
 ['shatter','분쇄','액티브 1회',"주변 3×3에서 1×3을 골라 걸친 벽 부분을 부숩니다."],
 ['wave','해일','액티브 1회',"선택한 줄을 따라 보드 끝까지 해일을 보냅니다. 회전으로 방향을 바꿉니다. 지나간 벽 조각을 부수고, 휩쓸린 말은 다음 차례에 이동할 수 없습니다."],
 ['sidekick','드리프트','액티브 1회',"열린 ㄷ 경로로 돌아갑니다. 회전 가능. 도착점의 적은 밀립니다."],
 ['retreat','후퇴','패시브',"목표 반대 방향으로 벽이나 말 앞까지 원하는 만큼 갑니다."],
 ['double','1타2피','액티브 1회',"이번 턴에 두 번 이동합니다."],
 ['nightmare','암막','액티브 1회 · 온라인','적 한 명은 다음 차례가 끝날 때까지 자기 말 외에는 아무것도 볼 수 없습니다.'],
 ['disrupt','순간이동','액티브 1회',"주변 5×5의 빈 칸으로 무작위 이동합니다. 목표 줄 제외."],
 ['reverse','반전','액티브 1회',"말은 그대로 두고 벽과 보드 효과를 좌우·상하 반전합니다."],
 ['walk','무빙워크','액티브 1회',"방향을 정해 2칸 이동로를 놓습니다. 밟으면 끝으로 이동하고 사라집니다."],
 ['thief','도둑','패시브',"획득 시 상대마다 벽 1개를 가져옵니다."],
 ['bomb','폭탄','액티브 1회',"내 말 주변 5×5 안에서 중심을 고릅니다. 한 바퀴 뒤 3×3 범위의 벽을 부수고 적의 액티브를 막습니다."],
 ['reflect','반사','패시브 1회',"나를 겨냥한 디버프나 증강 공격을 한 번 공격자에게 되돌립니다."],
 ['hack','해킹','액티브 1회',"적 한 명의 증강 사용과 효과를 다음 턴 종료까지 막습니다."],
 ['engine','엔진','패시브',"벽 3개를 써 한 칸 더 갑니다. 신속·대각선과 조합됩니다."],
 ['fund','기본금','패시브',"획득 즉시 벽 5개를 받습니다."],
 ['green','그린벨트','액티브 1회',"2×1 구역에 새 벽을 막습니다. 회전 가능. 기존 벽 유지."],
 ['cloud','먹구름','액티브 1회',"3×3에 번개가 2곳씩 4회 칩니다. 맞은 적은 다음 턴 행동 불가."],
 ['concrete','철근 콘크리트','패시브',"내 벽은 파괴·이동되지 않습니다. 반전은 적용됩니다."],
 ['fire','불길붙이','패시브',"지나간 칸에 4라운드간 불길을 남깁니다. 밟은 적은 벽 1개를 잃습니다."],
 ['accel','가속','패시브','3턴 연속 이동하면 다음 이동에 신속 효과를 받습니다. 벽 설치 시 초기화됩니다.'],
 ['refund','반환','패시브','내 벽이 완전히 파괴될 때마다 벽 1개를 받습니다.'],
 ['illegal','불법 건축','액티브 1회','이번 턴에 벽을 두 번 설치합니다.'],
 ['architect','건축가','패시브','3턴 연속 벽을 설치하면 벽 하나를 부술 수 있습니다. 벽을 부순 뒤 이동은 할 수 없습니다.'],
 ['triple','트리플 악셀','패시브','세 번 이동할 때마다 내 말과 상하좌우로 맞닿은 벽 한 조각을 얼립니다. 얼음 벽은 그쪽으로 이동해 제자리에서 깨야 합니다. 얼음은 3턴 뒤 녹습니다.'],
 ['coin','동전던지기','액티브 1회','동전을 던집니다. 앞면이 나오면 한 칸 이동 기회를 얻고 다시 던집니다. 뒷면이면 멈춥니다. 첫 결과가 뒷면이면 이동하지 못합니다. 얻은 이동은 한 칸씩 선택합니다.'],
 ['reward','리워드 워크','패시브',"4칸 이동할 때마다 벽 1개를 받습니다."],
 ['storm','태풍','액티브 1회','선택한 칸을 중심으로 범위 안을 시계 방향으로 한 번 돌립니다.'],
 ['door','비밀문','액티브 1회','내 말에 붙은 벽 한 조각을 90도 돌려 엽니다. 회전으로 열 쪽을 고릅니다.'],
 ['finishline','결승선','패시브','승리 칸까지 같은 방향으로 두 칸 남았다면 한 번에 두 칸 이동할 수 있습니다.'],
 ['interest','이자','패시브','벽을 3턴 동안 설치하지 않으면 현재 벽 수의 20%(반올림)를 받습니다.'],
 ['tackle','태클','패시브','내 말을 뛰어넘은 적은 다음 턴 이동 불가, 2턴 동안 이동 기술 사용 불가.'],
 ['childzone','어린이 보호구역','액티브 1회','선택한 3×3 구역에서는 이동 기술을 사용할 수 없습니다.'],
 ['outlaw','무법자','패시브','영역 효과의 영향을 받지 않습니다.'],
 ['forget','건망증','액티브 1회','직전 상대의 이동이나 벽 설치를 취소합니다. 벽 1개를 쓰고 내 턴을 마칩니다.'],
 ['backtrack','역행','액티브 1회','이번 턴 시작 위치로 돌아갑니다. 턴은 계속됩니다.'],
 ['taunt','도발','액티브 1회','모든 적은 다음 턴에 이동해야 합니다.'],
 ['firewall','방화벽','패시브','처음 설치한 벽이 방화벽이 됩니다. 벽 양옆 칸에 불길을 남겨, 지나가는 적은 벽 1개를 잃습니다.'],
 ['knight','말이 되네','액티브 1회','이번 이동에서 체스 나이트처럼 L자(두 칸+한 칸)로 이동합니다. 벽과 말은 뛰어넘을 수 있지만 도착 칸은 비어 있어야 합니다.'],
 ['iceblade','만년극빙검','액티브 1회','상하좌우 한 방향을 베어 1칸 거리의 5칸, 2칸 거리의 3칸을 얼립니다. 맞은 적은 다음 차례에 이동할 수 없고 벽 1개를 잃습니다.'],
 ['redistribute','재분배','액티브 1회','모든 플레이어의 벽을 모아 인원수대로 똑같이 나눕니다. 남는 벽은 무작위 플레이어에게 한 개씩 줍니다.']
];
const dirs=[[1,0],[-1,0],[0,1],[0,-1]];
const inside=(x,y)=>x>=0&&x<9&&y>=0&&y<9;
const eq=(a,b)=>a&&b&&a.x===b.x&&a.y===b.y;
const active=new Set(['cwall','plus','speed','trap','push','jump','split','shatter','wave','sidekick','double','nightmare','disrupt','reverse','walk','bomb','hack','green','cloud','illegal','coin','storm','door','childzone','forget','backtrack','taunt','knight','iceblade','redistribute']);
const movementSkills=new Set(['speed','jump','diagonal','path','sidekick','retreat','engine','accel','finishline','backtrack','knight']);
const has=(p,id)=>!p.hacked&&p.cards.includes(id);
const movementBlocked=(g,p)=>p.moveTechTurns>0||(!has(p,'outlaw')&&g.childZones?.some(z=>Math.abs(z.x-p.x)<=1&&Math.abs(z.y-p.y)<=1));
const moveHas=(g,p,id)=>has(p,id)&&!movementBlocked(g,p);
const limit=id=>id==='speed'||id==='split'?2:active.has(id)||id==='reflect'?1:Infinity;
const available=(p,id)=>has(p,id)&&!(p.silenced&&active.has(id))&&(p.spent[id]||0)<limit(id);
const spend=(p,id)=>{p.spent[id]=(p.spent[id]||0)+1;};
const goal=(p,i,g)=>({bottom:p.y===8,top:p.y===0,left:p.x===0,right:p.x===8})[g.goals[i]];
function block(w,a,b){if(!inside(b.x,b.y))return [];return w.filter(t=>a.x!==b.x?t.o==='V'&&t.x===Math.min(a.x,b.x)&&a.y>=t.y&&a.y<t.y+(t.len||2):t.o==='H'&&t.y===Math.min(a.y,b.y)&&a.x>=t.x&&a.x<t.x+(t.len||2));}
function route(g,i){const q=[g.players[i]],seen=new Set([q[0].x+','+q[0].y]);for(let k=0;k<q.length;k++){const a=q[k];if(goal(a,i,g)){const r=[];for(let v=a;v;v=v.prev)r.unshift({x:v.x,y:v.y});return r;}
 for(const [dx,dy] of dirs){const b={x:a.x+dx,y:a.y+dy,prev:a},key=b.x+','+b.y;if(inside(b.x,b.y)&&!block(g.walls,a,b).length&&!seen.has(key)){seen.add(key);q.push(b);}}}return [];}
function conflict(a,b){const seg=w=>w.o==='H'?[w.x,w.y+1,w.x+(w.len||2),w.y+1]:[w.x+1,w.y,w.x+1,w.y+(w.len||2)];const A=seg(a),B=seg(b);
 if(a.o===b.o)return a.o==='H'?A[1]===B[1]&&Math.max(A[0],B[0])<Math.min(A[2],B[2]):A[0]===B[0]&&Math.max(A[1],B[1])<Math.min(A[3],B[3]);
 const H=a.o==='H'?A:B,V=a.o==='V'?A:B;return V[0]>H[0]&&V[0]<H[2]&&H[1]>V[1]&&H[1]<V[3];}
function shape(x,y,o,type,rot){if(!type)return [{x,y,o}];if(type==='split')return [{x,y,o,len:1}];
 if(type==='cwall'){
  const edges=[[[-1,-1],[1,-1]],[[-1,-1],[-1,1]],[[-1,1],[1,1]]];
  return edges.map(pair=>{const pts=pair.map(([a,b])=>{for(let k=0;k<rot;k++)[a,b]=[-b,a];return [x+(1+a)/2,y+(1+b)/2];});
   const [[a,b],[c,d]]=pts;return b===d?{x:Math.min(a,c),y:b-1,o:'H',len:1}:{x:a-1,y:Math.min(b,d),o:'V',len:1};});
 }
 const seg=[[[-1,0],[1,0]],[[0,-1],[0,1]]];
 return seg.map(pair=>{const pts=pair.map(([a,b])=>{for(let k=0;k<rot;k++)[a,b]=[-b,a];return [a+x+1,b+y+1];});const [[a,b],[c,d]]=pts;return b===d?{x:Math.min(a,c),y:b-1,o:'H',len:2}:{x:a-1,y:Math.min(b,d),o:'V',len:2};});}
function legal(g,i,x,y,o,rot,type){if(!Number.isInteger(x)||!Number.isInteger(y)||x<0||x>7||y<0||y>7||!['H','V'].includes(o))return null;
 const ws=shape(x,y,o,type,rot);if(ws.some(w=>w.x<0||w.x>7||w.y<0||w.y>7||g.walls.some(v=>conflict(w,v))))return null;
 if(!has(g.players[i],'outlaw')&&ws.some(w=>g.greens.some(v=>greenCells(v).some(c=>touches(w,c)))))return null;
 if(g.walks.some(v=>block(ws,v,{x:v.x+cardinal[v.dir][0],y:v.y+cardinal[v.dir][1]}).length))return null;
 const temp={...g,walls:[...g.walls,...ws.map(w=>({...w,owner:i}))]};if(g.players.some((p,j)=>!g.rank.includes(j)&&!route(temp,j).length))return null;return ws;}
function doorPlacement(w,x,y,dir,p){
 const index=w.o==='H'?x-w.x:y-w.y;if(index<0||index>=(w.len||2))return null;
 const old={...w,x:w.x+(w.o==='H'?index:0),y:w.y+(w.o==='V'?index:0),len:1};let pivot,moved;
 if(w.o==='V'){const side=p.x<w.x+1?-1:1;pivot={x:w.x+1,y:w.y+(dir?1:0)};moved={x:pivot.x+(side<0?-1:0),y:pivot.y-1,o:'H',len:1};}
 else{const side=p.y<=w.y?-1:1;pivot={x:w.x+(dir?1:0),y:w.y+1};moved={x:pivot.x-1,y:pivot.y+(side<0?-1:0),o:'V',len:1};}
 const destination={...old,x:moved.x,y:moved.y,o:moved.o};return {index,old,moved:destination,pivot};
}
function slideDoor(g,w,x,y,dir,p){
 if(w.concrete||w.frozen||g.players[w.owner]?.cards.includes('concrete'))return null;
 const placement=doorPlacement(w,x,y,dir,p);if(!placement)return null;const {index,moved}=placement,len=w.len||2;
 if(moved.x<0||moved.x>7||moved.y<0||moved.y>7)return null;
 const remaining=Array.from({length:len},(_,k)=>({...w,x:w.x+(w.o==='H'?k:0),y:w.y+(w.o==='V'?k:0),len:1})).filter((_,k)=>k!==index);
 const walls=[...g.walls.filter(v=>v!==w),...remaining,moved];
 for(let a=0;a<walls.length;a++)for(let b=a+1;b<walls.length;b++)if(conflict(walls[a],walls[b]))return null;
 const crossesGreen=!has(p,'outlaw')&&g.greens.some(v=>greenCells(v).some(c=>touches(moved,c)));
 const crossesWalk=g.walks.some(v=>block([moved],v,{x:v.x+cardinal[v.dir][0],y:v.y+cardinal[v.dir][1]}).length);
 if(crossesGreen||crossesWalk)return null;
 const next={...g,walls};return g.players.every((q,j)=>g.rank.includes(j)||route(next,j).length)?walls:null;
}
function doorOptions(g,i){
 if(!available(g.players[i],'door'))return [];
 const p=g.players[i],out=[];
 for(const [dx,dy] of cardinal){const next={x:p.x+dx,y:p.y+dy};if(!inside(next.x,next.y))continue;
  for(const w of block(g.walls,p,next)){const x=w.o==='H'?next.x:w.x,y=w.o==='V'?next.y:w.y;
   for(let dir=0;dir<2;dir++){const placement=doorPlacement(w,x,y,dir,p);if(placement&&slideDoor(g,w,x,y,dir,p))out.push({x,y,o:w.o,dir,to:placement.moved,hinge:placement.pivot});}}}
 return out;
}
function pressure(g,i){const p=g.players[i];return !has(p,'outlaw')&&g.players.some((v,j)=>j!==i&&!g.rank.includes(j)&&has(v,'pressure')&&Math.abs(v.x-p.x)<=1&&Math.abs(v.y-p.y)<=1);}
function options(g,i){const p=g.players[i],out=[],blocked=[];const enemy=b=>g.players.findIndex((v,j)=>j!==i&&!g.rank.includes(j)&&eq(v,b));
 const mobility=!movementBlocked(g,p),charged=mobility&&moveHas(g,p,'accel')&&p.accelReady&&!p.armed.includes('speed'),speed=mobility&&((p.armed.includes('speed')&&available(p,'speed'))||charged),jump=mobility&&p.armed.includes('jump')&&available(p,'jump'),diag=moveHas(g,p,'diagonal');
 const pass=(a,b,phase=false,jump=false)=>inside(b.x,b.y)&&(jump||!block(g.walls,a,b).length);
 const add=(b,type,extra={})=>{if(!inside(b.x,b.y)||enemy(b)>=0)return;
  const at=out.findIndex(v=>eq(v,b)&&v.type===type);
  if(charged&&extra.skills)extra={...extra,skills:extra.skills.map(id=>id==='speed'?'accel':id)};
  if(at<0)out.push({...b,type,...extra});
  else if(extra.tackle!==undefined)out[at]={...out[at],...extra};
  else if(extra.skills?.includes('sidekick')&&!out[at].skills?.includes('sidekick'))out[at]={...b,type,...extra};
 };
 for(const [dx,dy] of dirs){const b={x:p.x+dx,y:p.y+dy};if(!pass(p,b))continue;
  const j=enemy(b);if(j<0){add(b,'move');continue;}if(has(g.players[j],'security')){const c={x:b.x+dx,y:b.y+dy};if(inside(c.x,c.y))blocked.push(c);continue;}
  const c={x:b.x+dx,y:b.y+dy},tackle=has(g.players[j],'tackle')?{tackle:i,tackler:j}:{};if(pass(b,c)){const extra={x:c.x+dx,y:c.y+dy};if(moveHas(g,p,'path')&&pass(c,extra)&&enemy(extra)<0)add(extra,'combo',{skills:['path'],...tackle});else add(c,'move',tackle);continue;}
  for(const [sx,sy] of [[-dy,dx],[dy,-dx]]){const d={x:b.x+sx,y:b.y+sy};if(pass(b,d))add(d,'move');}
 }
 if(p.armed.includes('knight')&&available(p,'knight')&&mobility){for(const [dx,dy] of [[1,2],[2,1],[2,-1],[1,-2],[-1,-2],[-2,-1],[-2,1],[-1,2]]){const b={x:p.x+dx,y:p.y+dy};if(inside(b.x,b.y)&&enemy(b)<0)add(b,'knight',{skills:['knight']});}}
 if(moveHas(g,p,'finishline')&&!diag){const d=({bottom:[0,1],top:[0,-1],left:[-1,0],right:[1,0]})[g.goals[i]],left=g.goals[i]==='bottom'?8-p.y:g.goals[i]==='top'?p.y:g.goals[i]==='left'?p.x:8-p.x,a={x:p.x+d[0],y:p.y+d[1]},b={x:p.x+2*d[0],y:p.y+2*d[1]};if(left===2&&pass(p,a)&&pass(a,b)&&enemy(a)<0&&enemy(b)<0)add(b,'combo',{skills:['finishline']});}
 for(const [dx,dy] of dirs){const b={x:p.x+dx,y:p.y+dy},w=block(g.walls,p,b);
  if(inside(b.x,b.y)&&enemy(b)<0&&w.length&&w.every(v=>!v.concrete&&!g.players[v.owner]?.cards.includes('concrete'))&&(w.every(v=>v.frozen)||(has(p,'architect')&&p.architectReady)))out.push({...b,type:'hammer'});}
 if(speed||jump){for(const [dx,dy] of dirs){const b={x:p.x+dx,y:p.y+dy},c={x:p.x+2*dx,y:p.y+2*dy};const j=enemy(b);if(j>=0&&has(g.players[j],'security'))continue;
  if(jump&&!speed&&inside(b.x,b.y)&&j<0)add(b,'combo',{skills:['jump']});
  if(speed&&inside(c.x,c.y)&&enemy(c)<0&&(jump||(!block(g.walls,p,b).length&&!block(g.walls,b,c).length))){
   const extra={x:c.x+dx,y:c.y+dy},usePath=j>=0&&moveHas(g,p,'path')&&inside(extra.x,extra.y)&&enemy(extra)<0&&(jump||!block(g.walls,c,extra).length);
   add(usePath?extra:c,'combo',{skills:['speed',...(jump?['jump']:[]),...(usePath?['path']:[])],...(j>=0&&has(g.players[j],'tackle')?{tackle:i,tackler:j}:{})});
  }}}
 if(diag)for(const dx of [-1,1])for(const dy of [-1,1]){const b={x:p.x+dx,y:p.y},c={x:p.x+dx,y:p.y+dy},d={x:p.x,y:p.y+dy};const open=(a,b)=>pass(a,b,false,jump);
  if(!speed&&inside(c.x,c.y)&&((open(p,b)&&open(b,c)&&enemy(b)<0)||(open(p,d)&&open(d,c)&&enemy(d)<0)))add(c,'combo',{skills:['diagonal',...(jump?['jump']:[])]});
  if(speed){const e={x:p.x+2*dx,y:p.y+2*dy},m={x:p.x+dx,y:p.y+dy};const diagonalStep=(a,c)=>{const b={x:c.x,y:a.y},d={x:a.x,y:c.y};return (open(a,b)&&open(b,c)&&enemy(b)<0)||(open(a,d)&&open(d,c)&&enemy(d)<0);};
   if(inside(e.x,e.y)&&enemy(e)<0&&diagonalStep(p,m)&&diagonalStep(m,e))add(e,'combo',{skills:['speed','diagonal',...(jump?['jump']:[])]});}}
 if(p.armed.includes('sidekick')&&available(p,'sidekick')&&!movementBlocked(g,p)){const [fx,fy]=({bottom:[0,1],top:[0,-1],left:[-1,0],right:[1,0]})[g.goals[i]];
  const side=p.driftSide||1,sx=-fy*side,sy=fx*side,a={x:p.x+sx,y:p.y+sy};
  const base=diag?[[fx+sx,fy+sy],[fx-sx,fy-sy]]:[[fx,fy]];
 const forwards=[...base.map(([x,y])=>[x,y,[]]),...(moveHas(g,p,'retreat')?base.map(([x,y])=>[-x,-y,['retreat']]):[])];
 const lengths=[{n:speed?2:1,skills:[]},...(moveHas(g,p,'engine')&&p.stock>=3?[{n:speed?3:2,skills:['engine']}]:[])];
  const step=(from,to,phase=false)=>{if(!inside(to.x,to.y)||enemy(to)>=0)return false;
   const dx=to.x-from.x,dy=to.y-from.y;if(!dx||!dy)return pass(from,to,false,phase);
   const h={x:to.x,y:from.y},v={x:from.x,y:to.y};
   return (pass(from,h,false,phase)&&pass(h,to,false,phase)&&enemy(h)<0)||(pass(from,v,false,phase)&&pass(v,to,false,phase)&&enemy(v)<0);
  };
  if(step(p,a))for(const [dx,dy,extra] of forwards)for(const {n,skills} of lengths){
   let prev=a,ok=true;const trail=[a];
   for(let k=0;k<n;k++){const b={x:prev.x+dx,y:prev.y+dy};if(!step(prev,b,jump)){ok=false;break;}trail.push(b);prev=b;}
   const end={x:prev.x-sx,y:prev.y-sy};if(!ok||!step(prev,end))continue;
   trail.push(end);add(end,'combo',{skills:['sidekick',...(speed?['speed']:[]),...(jump?['jump']:[]),...(diag?['diagonal']:[]),...skills,...extra],trail,shove:[-sx,-sy]});
  }}
 if(moveHas(g,p,'retreat')){const [fx,fy]=({bottom:[0,-1],top:[0,1],left:[1,0],right:[-1,0]})[g.goals[i]];
  const directions=diag?[[fx-fy,fy+fx],[fx+fy,fy-fx]]:[[fx,fy]];
  for(const [dx,dy] of directions){let a=p,k=0;while(true){const b={x:a.x+dx,y:a.y+dy};if(!inside(b.x,b.y)||enemy(b)>=0)break;
   if(dx&&dy){const h={x:b.x,y:a.y},v={x:a.x,y:b.y};if(!((pass(a,h,false,jump)&&pass(h,b,false,jump)&&enemy(h)<0)||(pass(a,v,false,jump)&&pass(v,b,false,jump)&&enemy(v)<0)))break;}
   else if(!pass(a,b,false,jump))break;
   k++;if(!speed||k>=2)add(b,'combo',{skills:['retreat',...(speed?['speed']:[]),...(jump?['jump']:[]),...(diag?['diagonal']:[])]});a=b;
  }}
 }
 if(moveHas(g,p,'engine')&&p.stock>=3){
  const directions=diag?[[-1,-1],[-1,1],[1,-1],[1,1]]:dirs;
  for(const [dx,dy] of directions){let a=p,ok=true;
   for(let k=0;k<(speed?3:2);k++){const b={x:a.x+dx,y:a.y+dy};
    if(!inside(b.x,b.y)){ok=false;break;}
    if(enemy(b)>=0){if(dx&&dy||has(g.players[enemy(b)],'security')){ok=false;break;}const beyond={x:b.x+dx,y:b.y+dy};if(!pass(b,beyond)||enemy(beyond)>=0){ok=false;break;}a=beyond;continue;}
    if(dx&&dy){const h={x:b.x,y:a.y},v={x:a.x,y:b.y};
     if(!((pass(a,h,false,jump)&&pass(h,b,false,jump)&&enemy(h)<0)||(pass(a,v,false,jump)&&pass(v,b,false,jump)&&enemy(v)<0))){ok=false;break;}}
    else if(!pass(a,b,false,jump)){ok=false;break;}
    a=b;
   }
   if(ok)add(a,'combo',{skills:['engine',...(speed?['speed']:[]),...(jump?['jump']:[]),...(diag?['diagonal']:[])]});
  }
 }
 if(available(p,'push'))for(const [dx,dy] of dirs){const b={x:p.x+dx,y:p.y+dy},c={x:b.x+dx,y:b.y+dy};if(enemy(b)>=0&&inside(c.x,c.y)&&enemy(c)<0&&!block(g.walls,p,b).length&&!block(g.walls,b,c).length)out.push({...b,type:'push'});}
 const normal=out.filter(v=>v.type==='move'&&!v.phaseUse);let list=out.filter(v=>(!v.phaseUse||!normal.some(m=>eq(m,v)))&&(!(speed||jump)||v.type!=='move'||charged)&&(!diag||v.type==='push'||(v.x!==p.x&&v.y!==p.y)));
 if(p.coinLeft)list=list.filter(v=>v.type==='move'||v.type==='knight'||(v.type==='combo'&&Math.max(Math.abs(v.x-p.x),Math.abs(v.y-p.y))<=1));if(p.rootedTurns>0)return {list:list.filter(v=>v.type==='push'),blocked};return {list,blocked};}
function offer(p,exclude=[],local=false){const pool=cards.map(c=>c[0]).filter(c=>!p.cards.includes(c)&&!exclude.includes(c)&&(!local||!['stealth','nightmare'].includes(c)));for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}return pool.slice(0,3);}
export function create(n,names=[],local=false){const starts=n===2?[[4,0],[4,8]]:[[4,0],[8,4],[4,8],[0,4]],order=Array.from({length:n},(_,i)=>i);
 for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]];}
 const g={n,local,order,goals:n===2?['bottom','top']:['bottom','left','top','right'],turn:order[0],ply:0,walls:[],traps:[],walks:[],bombs:[],greens:[],clouds:[],childZones:[],fires:[],strikeSeq:0,lastStrike:null,explosionSeq:0,lastExplosion:null,freezeSeq:0,lastFreeze:null,tackleSeq:0,lastTackle:null,interestSeq:0,lastInterest:null,rank:[],round:0,finishedAt:null,draftQueue:[...order],players:starts.map(([x,y],i)=>({x,y,turnStart:{x,y},name:names[i]||'P'+(i+1),stock:20/n,cards:[],spent:{},armed:[],steps:0,skip:false,paralyzed:false,recoil:false,doubleLeft:0,moveTechTurns:0,mustMove:false,interestStreak:0,moveCount:0,nightmareUntil:0,rootedTurns:0,hackedUntil:0,silencedUntil:0,hacked:false,silenced:false,choosing:i===order[0],rerolled:false,offer:[]})),log:[]};for(const p of g.players)p.offer=offer(p,[],local);return g;}
export function createTraining(ids=[]){const g=create(2,['연습생','연습 상대'],true);g.training=true;g.turn=g.order[0];g.draftQueue=[];
 const p=g.players[0];p.cards=[...new Set(ids)].filter(id=>cards.some(c=>c[0]===id)).slice(0,5);
 if(p.cards.includes('fund'))p.stock+=5;
 if(p.cards.includes('thief')){g.players[1].stock--;p.stock++;}
 g.trainingManual=p.cards.some(id=>['stealth','nightmare'].includes(id));
 for(const v of g.players){v.choosing=false;v.offer=[];}return g;}
export function advanceTraining(g){if(g.training&&!g.trainingManual&&!g.finishedAt&&g.turn===1)next(g);}
export function createAI(n,names,difficulty='normal'){const g=create(n,names,true);g.ai=true;g.difficulty=['easy','normal','hard'].includes(difficulty)?difficulty:'normal';chooseAI(g);return g;}
function chooseAI(g){for(let step=0;step<g.n;step++){const i=g.draftQueue?.[0];if(i===undefined||i===0)return;const p=g.players[i],preferred=p.offer.filter(id=>['security','path','pressure','retreat','engine','fund','thief','concrete','reflect'].includes(id));
 const pool=preferred.length?preferred:p.offer;if(!pool.length)return;act(g,i,{type:'card',id:pool[Math.floor(Math.random()*pool.length)]});}}
export function advanceAI(g){if(!g.ai)return;for(let step=0;step<100&&!g.finishedAt;step++){chooseAI(g);
 if(g.players.some(p=>p.choosing)||g.turn===0)return;
 const i=g.turn,p=g.players[i];if(p.skip||p.recoil||p.paralyzed){act(g,i,{type:'skip'});continue;}
 if(available(p,'bomb')&&Math.abs(p.x-g.players[0].x)<=2&&Math.abs(p.y-g.players[0].y)<=2){
  const x=Math.max(1,Math.min(7,g.players[0].x)),y=Math.max(1,Math.min(7,g.players[0].y));
  if(Math.abs(x-p.x)<=2&&Math.abs(y-p.y)<=2){act(g,i,{type:'bomb',x,y});continue;}}
 if(available(p,'hack')&&g.difficulty==='hard'&&g.players[0].cards.length&&!g.players[0].hacked){act(g,i,{type:'hack',target:0});continue;}
 if(available(p,'speed')&&!p.armed.includes('speed')&&Math.random()<.45)act(g,i,{type:'arm',id:'speed'});
 let moves=options(g,i).list.filter(m=>m.type!=='push');
 if(!moves.length&&p.armed.includes('speed')){act(g,i,{type:'arm',id:'speed'});moves=options(g,i).list.filter(m=>m.type!=='push');}
 if(available(p,'shatter')){const s=strips(g,i).find(t=>g.walls.some(w=>w.owner===0&&t.cells.some(c=>touches(w,c)))&&!g.walls.some(w=>w.owner===i&&t.cells.some(c=>touches(w,c))));if(s){act(g,i,{type:'shatter',x:s.x,y:s.y,o:s.o});continue;}}
 if(p.stock&&!pressure(g,i)&&Math.random()<({easy:.1,normal:.4,hard:.8}[g.difficulty])){const rival=route(g,0),own=route(g,i).length,candidates=[];
  for(const c of rival.slice(0,3))for(const o of ['H','V'])for(const dx of [-1,0])for(const dy of [-1,0]){
   const x=c.x+dx,y=c.y+dy,ws=legal(g,i,x,y,o,0,null);if(!ws)continue;
   const trial={...g,walls:[...g.walls,...ws.map(w=>({...w,owner:i}))]};
   const gain=(route(trial,0).length-rival.length)-(route(trial,i).length-own);
   if(gain>0)candidates.push({x,y,o,gain});}
  if(candidates.length){candidates.sort((a,b)=>b.gain-a.gain);act(g,i,{type:'wall',...candidates[0]});continue;}}
 if(!moves.length){expireTurn(g);continue;}
 const ranked=moves.map(m=>{const players=g.players.map((v,j)=>j===i?{...v,x:m.x,y:m.y}:v);return {m,score:route({...g,players},i).length+((m.skills||[]).includes('engine')?.5:0)+Math.random()*({easy:4,normal:1,hard:.15}[g.difficulty])};}).sort((a,b)=>a.score-b.score);
 act(g,i,ranked[0].m);
 }}
export function expireTurn(g){if(!g.finishedAt&&!g.players.some(p=>p.choosing)){const p=g.players[g.turn];p.skip=false;p.paralyzed=false;p.recoil=false;p.doubleLeft=0;g.log.push(p.name+' 시간 종료');next(g);}}
function finish(g,i){g.rank.push(i);const remaining=g.players.map((p,j)=>j).filter(j=>!g.rank.includes(j)).sort((a,b)=>route(g,a).length-route(g,b).length);g.rank.push(...remaining);g.finishedAt=Date.now();}
function next(g){const owner=g.turn,prev=g.players[owner];if(has(prev,'accel')){prev.accel=prev.movedThisTurn?Math.min(3,(prev.accel||0)+1):0;prev.accelReady=prev.accel>=3;}if(has(prev,'architect')){prev.buildStreak=prev.builtThisTurn?Math.min(3,(prev.buildStreak||0)+1):0;if(prev.buildStreak>=3)prev.architectReady=true;}if(has(prev,'interest')){prev.interestStreak=prev.builtThisTurn?0:(prev.interestStreak||0)+1;if(prev.interestStreak>=3){const amount=Math.round(prev.stock*.2);prev.stock+=amount;prev.interestStreak=0;g.interestSeq=(g.interestSeq||0)+1;g.lastInterest={owner,amount,seq:g.interestSeq};g.log.push(prev.name+' 이자 · 벽 +'+amount);}}if(prev.moveTechTurns>0)prev.moveTechTurns--;if(prev.rootedTurns>0)prev.rootedTurns--;prev.movedThisTurn=false;prev.builtThisTurn=false;prev.buildLeft=0;g.ply++;g.walls=g.walls.map(w=>{if(!w.frozen||w.thawAt>g.ply)return w;const v={...w,frozen:false};delete v.thawAt;return v;});const order=g.order||Array.from({length:g.n},(_,i)=>i);g.turn=order[(order.indexOf(g.turn)+1)%g.n];const entering=g.players[g.turn];entering.turnStart={x:entering.x,y:entering.y};for(const p of g.players){p.hacked=p.hackedUntil>g.ply;p.silenced=p.silencedUntil>g.ply;}
 g.fires=g.fires.filter(f=>f.until>g.ply);
 for(const b of g.bombs.filter(b=>b.explodeAt<=g.ply)){const cells=bombCells(b.x,b.y);
  cutWalls(g,w=>cells.some(c=>touches(w,c)));
  g.players.forEach((p,j)=>{if(j!==b.owner&&!has(p,'outlaw')&&cells.some(c=>eq(c,p)))afflict(g,j,b.owner,'silence',true);});g.lastExplosion={x:b.x,y:b.y,seq:++g.explosionSeq};g.log.push('폭탄 범위 효과 발생');}
 g.bombs=g.bombs.filter(b=>b.explodeAt>g.ply);
 for(const c of g.clouds.filter(c=>c.strikeAt<=g.ply)){const cells=[];for(let y=c.y;y<c.y+3;y++)for(let x=c.x;x<c.x+3;x++)cells.push({x,y});
  for(let k=cells.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[cells[k],cells[j]]=[cells[j],cells[k]];}
  const hits=cells.slice(0,2);for(let j=0;j<g.n;j++)if(j!==c.owner&&!has(g.players[j],'outlaw')&&hits.some(v=>eq(v,g.players[j]))){afflict(g,j,c.owner,'paralyze',true);}
  g.lastStrike={cells:hits,seq:++g.strikeSeq};c.left--;c.strikeAt+=g.n;}
 g.clouds=g.clouds.filter(c=>c.left>0);
 if(g.turn===order[0]){g.round++;if(!g.training&&g.round%8===0){g.draftQueue=order.filter(j=>g.players[j].cards.length<5);for(const p of g.players){p.choosing=false;p.rerolled=false;if(p.cards.length<5)p.offer=offer(p,p.offer,g.local);else p.offer=[];}if(g.draftQueue.length)g.players[g.draftQueue[0]].choosing=true;}}}
function land(g,i){const p=g.players[i];if(!has(p,'outlaw')&&g.fires.some(f=>f.owner!==i&&eq(f,p)))p.stock=Math.max(0,p.stock-1);const t=has(p,'outlaw')?-1:g.traps.findIndex(v=>v.owner!==i&&eq(v,p));if(t>=0){const owner=g.traps[t].owner;afflict(g,i,owner,'skip');g.traps.splice(t,1);}
 const w=g.walks.findIndex(v=>eq(v,p));if(w>=0){const v=g.walks[w],d=cardinal[v.dir],dest={x:v.x+d[0],y:v.y+d[1]};
  if(!block(g.walls,p,dest).length&&!g.players.some((q,j)=>j!==i&&eq(q,dest))){Object.assign(p,dest);g.walks.splice(w,1);}}}
const cardinal=[[1,0],[0,1],[-1,0],[0,-1]];
function bombCells(x,y){const cells=[];for(let yy=y-1;yy<=y+1;yy++)for(let xx=x-1;xx<=x+1;xx++)cells.push({x:xx,y:yy});return cells;}
function greenCells(v){return Array.from({length:2},(_,k)=>({x:v.x+(v.dir%2?k*0:k),y:v.y+(v.dir%2?k:0)}));}
function afflict(g,i,source,kind,atStart=false){const p=g.players[i];if(i!==source&&has(p,'reflect')&&!(p.spent.reflect||0)){
 spend(p,'reflect');g.log.push(p.name+' 반사');i=source;
 }const order=g.order||Array.from({length:g.n},(_,j)=>j),v=g.players[i],until=g.ply+(((order.indexOf(i)-order.indexOf(g.turn)+g.n)%g.n)||(atStart?0:g.n))+1;
 if(kind==='skip')v.skip=true;
 if(kind==='paralyze')v.paralyzed=true;
 if(kind==='nightmare'){v.nightmareUntil=until;}
 if(kind==='silence'){v.silencedUntil=until;v.silenced=true;}
 if(kind==='hack'){v.hackedUntil=until;v.hacked=true;}
}
function strips(g,i){const out=[],p=g.players[i];
 for(const o of ['H','V'])for(let side of [-1,1])for(let shift=-1;shift<=1;shift++){
 const x=p.x+(o==='H'?shift:side),y=p.y+(o==='V'?shift:side);
 const cells=[-1,0,1].map(d=>({x:x+(o==='H'?d:0),y:y+(o==='V'?d:0)}));
 if(cells.every(c=>inside(c.x,c.y)&&Math.abs(c.x-p.x)<=1&&Math.abs(c.y-p.y)<=1&&!eq(c,p)))out.push({x,y,o,cells});}
 return out;}
function touches(w,c){return w.o==='H'?c.x>=w.x&&c.x<w.x+(w.len||2)&&(c.y===w.y||c.y===w.y+1):c.y>=w.y&&c.y<w.y+(w.len||2)&&(c.x===w.x||c.x===w.x+1);}
function waveLine(x,y,dir){const [dx,dy]=cardinal[dir],cells=[];for(let k=0;k<9;k++)cells.push(dx?{x:dx>0?k:8-k,y}:{x,y:dy>0?k:8-k});return cells;}
function walkValid(g,x,y,dir){if(!Number.isInteger(x)||!Number.isInteger(y)||!Number.isInteger(dir)||!cardinal[dir]||!inside(x,y))return false;
 const [dx,dy]=cardinal[dir],b={x:x+dx,y:y+dy};return inside(b.x,b.y)&&!block(g.walls,{x,y},b).length&&
 !g.walks.some(v=>[v,{x:v.x+cardinal[v.dir][0],y:v.y+cardinal[v.dir][1]}].some(c=>eq(c,{x,y})||eq(c,b)));}
function cutWalls(g,test){let removed=0;const before=g.walls.slice();g.walls=g.walls.flatMap(w=>{if(g.players[w.owner]?.cards.includes('concrete'))return [w];const kept=[];let cut=false;for(let k=0;k<(w.len||2);k++){
 const part={...w,x:w.x+(w.o==='H'?k:0),y:w.y+(w.o==='V'?k:0),len:1};if(test(part)){removed++;cut=true;}else kept.push(part);
 }return cut?kept:[w];});if(removed){const groups=new Map();for(const w of before)if(w.wallId!=null)groups.set(w.wallId,w.owner);for(const [id,owner] of groups)if(!g.walls.some(w=>w.wallId===id)&&has(g.players[owner],'refund'))g.players[owner].stock++;}return removed;}
function freezeNearby(g,i){const p=g.players[i];if(!has(p,'triple'))return;p.moveCount=(p.moveCount||0)+1;p.tripleProgress=p.moveCount%3;if(p.moveCount%3)return;p.moveCount=0;p.tripleProgress=0;
 const candidates=[];for(const [dx,dy] of dirs){const b={x:p.x+dx,y:p.y+dy};if(!inside(b.x,b.y))continue;for(const w of block(g.walls,p,b)){if(w.frozen||w.concrete||g.players[w.owner]?.cards.includes('concrete'))continue;const part={...w,x:w.x+(w.o==='H'?b.x-w.x:0),y:w.y+(w.o==='V'?b.y-w.y:0),len:1};if(!candidates.some(v=>v.wall===w&&v.part.x===part.x&&v.part.y===part.y))candidates.push({wall:w,part});}}
 if(!candidates.length)return;const before=g.walls,parts=[];g.walls=before.flatMap(w=>{const segments=Array.from({length:w.len||2},(_,k)=>({...w,x:w.x+(w.o==='H'?k:0),y:w.y+(w.o==='V'?k:0),len:1})),frozen=segments.map(v=>candidates.some(c=>c.wall===w&&c.part.x===v.x&&c.part.y===v.y&&c.part.o===v.o));if(!frozen.some(Boolean))return [w];return segments.map((v,k)=>{if(!frozen[k])return v;const next={...v,frozen:true,thawAt:g.ply+3};parts.push(next);return next;});});g.freezeSeq=(g.freezeSeq||0)+1;g.lastFreeze={parts,seq:g.freezeSeq};g.log.push(p.name+' · 주변 벽 '+parts.length+'개 빙결');}
function stormBoard(g,x,y){const cell=(p)=>{if(p.x<x||p.x>x+2||p.y<y||p.y>y+2)return null;return {x:x+2-(p.y-y),y:y+(p.x-x)};};
 for(const p of g.players){if(has(p,'outlaw'))continue;const v=cell(p);if(v)Object.assign(p,v);}
 for(const f of [...g.traps,...g.fires]){const v=cell(f);if(v)Object.assign(f,v);}
 for(const w of g.walks){const end={x:w.x+cardinal[w.dir][0],y:w.y+cardinal[w.dir][1]},a=cell(w),b=cell(end);if(a&&b){Object.assign(w,a);w.dir=(w.dir+1)%4;}}
 for(const b of g.bombs){const mapped=cell(b);if(mapped)Object.assign(b,mapped);}
 for(const b of g.greens){const cells=greenCells(b),mapped=cells.map(cell);if(mapped.every(Boolean)){b.x=Math.min(...mapped.map(v=>v.x));b.y=Math.min(...mapped.map(v=>v.y));b.dir=(b.dir+1)%4;}}
 for(const b of g.clouds){const mapped=[];for(let cy=b.y;cy<b.y+3;cy++)for(let cx=b.x;cx<b.x+3;cx++)mapped.push(cell({x:cx,y:cy}));if(mapped.every(Boolean)){b.x=Math.min(...mapped.map(v=>v.x));b.y=Math.min(...mapped.map(v=>v.y));}}
 g.walls=g.walls.flatMap(w=>{const segments=Array.from({length:w.len||2},(_,k)=>{const a=w.o==='H'?{x:w.x+k,y:w.y+1}:{x:w.x+1,y:w.y+k},b=w.o==='H'?{x:w.x+k+1,y:w.y+1}:{x:w.x+1,y:w.y+k+1};return {a,b};}),moved=segments.map(({a,b})=>{if(a.x<x||a.x>x+3||a.y<y||a.y>y+3||b.x<x||b.x>x+3||b.y<y||b.y>y+3)return null;return [{x:x+3-(a.y-y),y:y+(a.x-x)},{x:x+3-(b.y-y),y:y+(b.x-x)}];});
  if(!moved.some(Boolean))return [w];return segments.flatMap((seg,k)=>{const m=moved[k];if(!m)return [{...w,x:w.o==='H'?seg.a.x:seg.a.x-1,y:w.o==='H'?seg.a.y-1:seg.a.y,len:1}];const [a,b]=m;if(a.x===b.x)return [{...w,o:'V',x:a.x-1,y:Math.min(a.y,b.y),len:1}];return [{...w,o:'H',x:Math.min(a.x,b.x),y:a.y-1,len:1}];});});
}
function reverseBoard(g,axis){const horizontal=axis==='x';for(const p of g.traps){if(horizontal)p.x=8-p.x;else p.y=8-p.y;}
 for(const z of g.childZones){if(horizontal)z.x=8-z.x;else z.y=8-z.y;}
 for(const f of g.fires){if(horizontal)f.x=8-f.x;else f.y=8-f.y;}
 for(const v of g.walks){if(horizontal){v.x=8-v.x;v.dir=([2,1,0,3])[v.dir];}else{v.y=8-v.y;v.dir=([0,3,2,1])[v.dir];}}
 for(const b of g.bombs){if(horizontal)b.x=8-b.x;else b.y=8-b.y;}
 for(const b of g.greens){if(horizontal){b.x=9-b.x-(b.dir%2?1:2);b.dir=([2,1,0,3])[b.dir];}else{b.y=9-b.y-(b.dir%2?2:1);b.dir=([0,3,2,1])[b.dir];}}
 for(const b of g.clouds){if(horizontal)b.x=6-b.x;else b.y=6-b.y;}
 for(const w of g.walls){const len=w.len||2;if(horizontal)w.x=w.o==='H'?9-w.x-len:7-w.x;else w.y=w.o==='V'?9-w.y-len:7-w.y;}
}
export function act(g,i,a){if(g.finishedAt)throw Error('경기가 끝났습니다.');const p=g.players[i];if(!p)throw Error('플레이어가 없습니다.');
 if(p.choosing){if(i!==g.draftQueue?.[0])throw Error('선공부터 증강을 선택하세요.');if(a.type==='reroll'&&!p.rerolled){const prev=p.offer;p.offer=offer(p,prev,g.local);p.rerolled=true;return;}
  if(a.type!=='card'||!p.offer.includes(a.id))throw Error('증강 카드를 선택하세요.');if(p.cards.length>=5)throw Error('증강은 최대 5개까지 보유할 수 있습니다.');p.cards.push(a.id);p.choosing=false;
  if(a.id==='fund')p.stock+=5;if(a.id==='thief')for(let j=0;j<g.n;j++)if(j!==i&&g.players[j].stock>0){g.players[j].stock--;p.stock++;}g.draftQueue.shift();if(g.draftQueue.length)g.players[g.draftQueue[0]].choosing=true;return;}
 if(g.players.some(v=>v.choosing))throw Error('다른 플레이어의 선택을 기다리세요.');if(i!==g.turn)throw Error('내 차례가 아닙니다.');if(a.type==='passTurn'){if(a.internal!==true)throw Error('허용되지 않은 행동입니다.');next(g);return;}
 if(a.type==='cancelDouble'&&p.doubleLeft===2){p.doubleLeft=0;p.spent.double=Math.max(0,(p.spent.double||0)-1);return;}
 if(p.coinLeft&&a.type==='skip'){p.coinLeft=0;p.armed=p.coinArmed||[];delete p.coinArmed;next(g);return;}
 if(p.coinLeft&&!['move','combo','knight'].includes(a.type))throw Error('동전 이동을 먼저 마치세요.');
 if(p.paralyzed){if(a.type!=='skip')throw Error('마비로 이번 차례에는 행동할 수 없습니다.');p.paralyzed=false;p.doubleLeft=0;next(g);return;}
 if(p.buildLeft&&a.type==='skip'){p.buildLeft=0;next(g);return;}
 if(p.doubleLeft&&a.type==='skip'){p.doubleLeft=0;next(g);return;}
 if(p.recoil||p.skip){if(a.type==='skip'||(p.skip&&!p.recoil&&a.type==='wall')){if(a.type==='skip'){p.recoil=false;p.skip=false;p.doubleLeft=0;next(g);return;}}else throw Error('이번 차례에는 이동할 수 없습니다.');}
 if(p.buildLeft&&!['wall','skip'].includes(a.type))throw Error('남은 벽을 설치하거나 차례를 넘기세요.');
 if(p.doubleLeft&& !['move','combo','knight','arm','skip'].includes(a.type))throw Error('남은 이동을 먼저 사용하세요.');
 if(p.mustMove){const canMove=!p.skip&&!p.recoil&&!p.paralyzed&&options(g,i).list.some(v=>['move','combo','knight','push'].includes(v.type));if(canMove&&!['move','combo','knight','push'].includes(a.type))throw Error('도발 효과로 이번 턴에는 이동해야 합니다.');if(!canMove)p.mustMove=false;}
 const usesMoveTech=movementSkills.has(a.type)||(a.type==='arm'&&['speed','jump','sidekick'].includes(a.id))||['double','coin','disrupt'].includes(a.type);
 if(movementBlocked(g,p)&&usesMoveTech)throw Error('이동 기술을 사용할 수 없는 상태입니다.');
 if(a.type==='arm'){if(!['speed','jump','cwall','plus','split','sidekick','illegal','knight'].includes(a.id)||!available(p,a.id))throw Error('증강을 사용할 수 없습니다.');
  p.armed=p.armed.includes(a.id)?p.armed.filter(v=>v!==a.id):[...p.armed.filter(v=>!(['cwall','plus','split'].includes(v)&&['cwall','plus','split'].includes(a.id))),a.id];return;}
 if(a.type==='rotateDrift'){if(!available(p,'sidekick'))throw Error('드리프트를 사용할 수 없습니다.');p.driftSide=-(p.driftSide||1);return;}
 if(a.type==='double'){if(!available(p,'double'))throw Error('증강을 사용할 수 없습니다.');spend(p,'double');p.doubleLeft=2;g.log.push(p.name+' 1타2피');return;}
 if(a.type==='backtrack'){if(!available(p,'backtrack')||movementBlocked(g,p)||!p.turnStart||!inside(p.turnStart.x,p.turnStart.y)||g.players.some((v,j)=>j!==i&&eq(v,p.turnStart)))throw Error('역행할 수 없습니다.');Object.assign(p,p.turnStart);spend(p,'backtrack');land(g,i);g.log.push(p.name+' 역행');return;}
 if(a.type==='forget'){if(!available(p,'forget')||p.stock<1)throw Error('건망증을 사용할 수 없습니다.');p.stock--;spend(p,'forget');g.log.push(p.name+' 건망증 · 벽 1개 소모');next(g);return;}
 if(a.type==='taunt'){if(!available(p,'taunt'))throw Error('도발을 사용할 수 없습니다.');for(let j=0;j<g.n;j++)if(j!==i&&!g.rank.includes(j)){const target=g.players[j];if(has(target,'reflect')&&!(target.spent.reflect||0)){spend(target,'reflect');p.mustMove=true;g.log.push(target.name+' 반사 · 도발 되돌림');}else target.mustMove=true;}spend(p,'taunt');g.log.push(p.name+' 도발');next(g);return;}
 if(a.type==='coin'){if(!available(p,'coin')||p.coinLeft)throw Error('동전던지기를 사용할 수 없습니다.');const flips=[];for(let k=0;k<16;k++){const head=Math.random()<.5;flips.push(head?1:0);if(!head)break;}p.coinLeft=flips.filter(Boolean).length;p.coinFlips=flips;p.coinArmed=[...p.armed];p.armed=[];spend(p,'coin');g.log.push(p.name+' 동전 · '+(p.coinLeft?p.coinLeft+'회 이동':'뒷면 · 이동 없음'));if(!p.coinLeft){p.armed=p.coinArmed;delete p.coinArmed;}else return;}
 else if(a.type==='nightmare'||a.type==='hack'){if((a.type==='nightmare'&&g.local&&!g.training)||!available(p,a.type)||!Number.isInteger(a.target)||a.target<0||a.target>=g.n||a.target===i)throw Error('상대를 선택하세요.');
  afflict(g,a.target,i,a.type);spend(p,a.type);g.log.push(p.name+' '+(a.type==='hack'?'해킹':'암막'));
 }else if(a.type==='iceblade'){if(!available(p,'iceblade')||!Number.isInteger(a.dir)||a.dir<0||a.dir>3)throw Error('만년극빙검 방향을 확인하세요.');const [dx,dy]=cardinal[a.dir],cells=[];for(const [distance,width] of [[1,5],[2,3]])for(let k=-Math.floor(width/2);k<=Math.floor(width/2);k++){const c={x:p.x+dx*distance-dy*k,y:p.y+dy*distance+dx*k};if(inside(c.x,c.y))cells.push(c);}const parts=[];g.walls=g.walls.flatMap(w=>{if(w.concrete||g.players[w.owner]?.cards.includes('concrete'))return [w];const segments=Array.from({length:w.len||2},(_,k)=>({...w,x:w.x+(w.o==='H'?k:0),y:w.y+(w.o==='V'?k:0),len:1}));let touched=false;const out=segments.map(v=>{if(!cells.some(c=>touches(v,c)))return v;touched=true;const frozen={...v,frozen:true,thawAt:g.ply+4};parts.push(frozen);return frozen;});return touched?out:[w];});const victims=[];for(let j=0;j<g.n;j++)if(j!==i&&!g.rank.includes(j)&&cells.some(c=>eq(c,g.players[j]))&&!has(g.players[j],'outlaw')){const q=g.players[j];q.rootedTurns=1;q.stock=Math.max(0,q.stock-1);victims.push(j);}g.freezeSeq=(g.freezeSeq||0)+1;g.lastFreeze={parts,seq:g.freezeSeq};g.lastIceblade={cells,dir:a.dir,victims,seq:g.freezeSeq};spend(p,'iceblade');g.log.push(p.name+' 만년극빙검 · '+parts.length+'개 빙결, '+victims.length+'명 적중');
 }else if(a.type==='freeze'){ const [dx,dy]=cardinal[a.dir]||[];if(!available(p,'freeze')||dx===undefined||!Number.isInteger(a.x)||!Number.isInteger(a.y))throw Error('동결 방향을 확인하세요.');
  const cells=[-1,0,1].map(k=>({x:a.x-dy*k,y:a.y+dx*k}));
  if(!cells.every(c=>inside(c.x,c.y)&&Math.abs(c.x-p.x)<=2&&Math.abs(c.y-p.y)<=2&&!eq(c,p)))throw Error('동결 범위를 확인하세요.');
  g.walls=g.walls.flatMap(w=>{if(g.players[w.owner]?.cards.includes('concrete'))return [w];return Array.from({length:w.len||2},(_,k)=>{const part={...w,x:w.x+(w.o==='H'?k:0),y:w.y+(w.o==='V'?k:0),len:1};return cells.some(c=>touches(part,c))?{...part,frozen:true}:part;});});
  spend(p,'freeze');g.log.push(p.name+' 동결');
 }else if(a.type==='hammer'){const b={x:a.x,y:a.y},dx=b.x-p.x,dy=b.y-p.y;if(Math.abs(dx)+Math.abs(dy)!==1||g.players.some(v=>eq(v,b)))throw Error('이동 위치를 확인하세요.');
  const walls=block(g.walls,p,b);if(!walls.length||walls.some(w=>w.concrete||g.players[w.owner]?.cards.includes('concrete'))||(!walls.every(w=>w.frozen)&&!(has(p,'architect')&&p.architectReady)))throw Error('벽을 깰 수 없습니다.');
  const frozenBreak=walls.every(w=>w.frozen),useArchitect=has(p,'architect')&&p.architectReady&&!frozenBreak,ids=new Set(walls.map(w=>w.wallId).filter(v=>v!=null));
 if(useArchitect)p.architectReady=false;
  cutWalls(g,w=>(useArchitect&&ids.has(w.wallId))||block([w],p,b).length>0);if(frozenBreak)g.log.push(p.name+' 얼음 벽 파괴');else if(useArchitect)g.log.push(p.name+' 건축가 · 벽 파괴');else{p.movedThisTurn=true;p.x=b.x;p.y=b.y;land(g,i);freezeNearby(g,i);if(goal(p,i,g))finish(g,i);}if(p.coinLeft&&!g.finishedAt){p.coinLeft--;if(p.coinLeft&&!p.skip)return;p.coinLeft=0;p.armed=p.coinArmed||[];delete p.coinArmed;}
 }else if(a.type==='redistribute'){if(!available(p,'redistribute'))throw Error('재분배를 사용할 수 없습니다.');const total=g.players.reduce((sum,v)=>sum+Math.max(0,v.stock),0),base=Math.floor(total/g.n),rest=total%g.n,order=Array.from({length:g.n},(_,j)=>j);for(let k=order.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[order[k],order[j]]=[order[j],order[k]];}for(let j=0;j<g.n;j++)g.players[j].stock=base+(order.indexOf(j)<rest?1:0);spend(p,'redistribute');g.log.push(p.name+' 재분배 · 벽 '+base+'개씩');
 }else if(a.type==='storm'){ if(!available(p,'storm')||!Number.isInteger(a.x)||!Number.isInteger(a.y)||a.x<1||a.y<1||a.x>7||a.y>7)throw Error('태풍 범위를 확인하세요.');
  stormBoard(g,a.x-1,a.y-1);spend(p,'storm');g.log.push(p.name+' 태풍');
 }else if(a.type==='door'){if(!available(p,'door')||!Number.isInteger(a.x)||!Number.isInteger(a.y)||!['H','V'].includes(a.o)||![0,1].includes(a.dir))throw Error('비밀문 방향을 확인하세요.');
  const adjacent=a.o==='H'?p.x===a.x&&(p.y===a.y||p.y===a.y+1):p.y===a.y&&(p.x===a.x||p.x===a.x+1),w=adjacent&&g.walls.find(v=>v.o===a.o&&a.x>=v.x&&a.x<v.x+(v.o==='H'?(v.len||2):1)&&a.y>=v.y&&a.y<v.y+(v.o==='V'?(v.len||2):1)),moved=w&&slideDoor(g,w,a.x,a.y,a.dir,p);if(!moved)throw Error('그 방향으로 비밀문을 열 수 없습니다.');g.walls=moved;spend(p,'door');g.log.push(p.name+' 비밀문 열기');
 }else if(a.type==='childzone'){
  if(!available(p,'childzone')||!Number.isInteger(a.x)||!Number.isInteger(a.y)||a.x<1||a.y<1||a.x>7||a.y>7)throw Error('보호구역의 중앙 칸을 선택하세요.');g.childZones.push({x:a.x,y:a.y,owner:i});spend(p,'childzone');g.log.push(p.name+' 어린이 보호구역');
 }else if(a.type==='green'||a.type==='cloud'){
  if(!available(p,a.type)||!Number.isInteger(a.x)||!Number.isInteger(a.y)||a.x<0||a.y<0||(a.type==='cloud'?(a.x<1||a.y<1||a.x>7||a.y>7):(!Number.isInteger(a.dir)||a.dir<0||a.dir>3||!greenCells(a).every(c=>inside(c.x,c.y)))))throw Error('설치 범위를 확인하세요.');
  if(a.type==='green')g.greens.push({x:a.x,y:a.y,dir:a.dir,owner:i});
  else g.clouds.push({x:a.x-1,y:a.y-1,owner:i,left:4,strikeAt:g.ply+g.n});
  spend(p,a.type);g.log.push(p.name+' '+(a.type==='green'?'그린벨트':'먹구름'));
  if(a.type==='cloud')return;
 }else if(a.type==='walk'){if(!available(p,'walk')||!walkValid(g,a.x,a.y,a.dir))throw Error('무빙워크를 설치할 수 없습니다.');
  g.walks.push({x:a.x,y:a.y,dir:a.dir,owner:i});spend(p,'walk');g.log.push(p.name+' 무빙워크');
 }else if(a.type==='bomb'){if(!available(p,'bomb')||!Number.isInteger(a.x)||!Number.isInteger(a.y)||a.x<1||a.y<1||a.x>7||a.y>7||Math.abs(a.x-p.x)>2||Math.abs(a.y-p.y)>2)throw Error('폭탄 중심은 내 말 주변 5×5 안에 있어야 합니다.');
  g.bombs.push({x:a.x,y:a.y,owner:i,explodeAt:g.ply+g.n});spend(p,'bomb');g.log.push(p.name+' 폭탄');
 }else if(a.type==='disrupt'){if(!available(p,'disrupt'))throw Error('증강을 사용할 수 없습니다.');
  const cells=[];for(let y=Math.max(0,p.y-2);y<=Math.min(8,p.y+2);y++)for(let x=Math.max(0,p.x-2);x<=Math.min(8,p.x+2);x++)if(!goal({x,y},i,g)&&!g.players.some(v=>eq(v,{x,y})))cells.push({x,y});
  if(!cells.length)throw Error('주변에 순간이동할 빈 칸이 없습니다.');
  Object.assign(p,cells[Math.floor(Math.random()*cells.length)]);spend(p,'disrupt');land(g,i);g.log.push(p.name+' 순간이동');
 }else if(a.type==='reverse'){if(!available(p,'reverse')||!['x','y'].includes(a.axis))throw Error('반전 방향을 선택하세요.');
  reverseBoard(g,a.axis);spend(p,'reverse');g.log.push(p.name+' 반전');
 }else if(a.type==='wall'){if(!p.stock||pressure(g,i)||p.recoil)throw Error('벽을 설치할 수 없습니다.');const type=a.special||null;
  if(type&&(!['cwall','plus','split'].includes(type)||!available(p,type)||!p.armed.includes(type)))throw Error('증강을 사용할 수 없습니다.');
  const ws=legal(g,i,a.x,a.y,a.o,((Number(a.rot)||0)%4+4)%4,type);if(!ws)throw Error('벽을 설치할 수 없습니다.');
  const wallId=g.wallSeq=(g.wallSeq||0)+1,firewall=has(p,'firewall')&&!p.firewallPlaced;g.walls.push(...ws.map(w=>({...w,wallId,owner:i,special:type,concrete:has(p,'concrete'),firewall})));p.stock--;p.builtThisTurn=true;if(firewall){p.firewallPlaced=true;for(const w of ws)for(let k=0;k<(w.len||2);k++){const x=w.x+(w.o==='H'?k:0),y=w.y+(w.o==='V'?k:0),cells=w.o==='H'?[{x,y},{x,y:y+1}]:[{x,y},{x:x+1,y}];for(const c of cells)if(inside(c.x,c.y))g.fires.push({...c,owner:i,until:g.ply+4*g.n,firewall:true});}}if(type){spend(p,type);if(!available(p,type))p.armed=p.armed.filter(v=>v!==type);}p.skip=false;g.log.push(p.name+(firewall?' 방화벽 설치':' 벽 설치'));
  if(p.buildLeft){p.buildLeft=0;}else if(p.armed.includes('illegal')&&available(p,'illegal')){spend(p,'illegal');p.armed=p.armed.filter(v=>v!=='illegal');p.buildLeft=1;return;}
 }else if(a.type==='shatter'){if(!available(p,'shatter'))throw Error('분쇄를 사용할 수 없습니다.');
  const strip=strips(g,i).find(v=>v.x===a.x&&v.y===a.y&&v.o===a.o);if(!strip)throw Error('분쇄 범위를 확인하세요.');
  const removed=cutWalls(g,w=>strip.cells.some(c=>touches(w,c)));if(!removed)throw Error('범위에 벽이 없습니다.');
  spend(p,'shatter');g.log.push(p.name+' 분쇄');
 }else if(a.type==='wave'){if(!available(p,'wave')||!Number.isInteger(a.dir)||a.dir<0||a.dir>3||!Number.isInteger(a.x)||!Number.isInteger(a.y)||!inside(a.x,a.y))throw Error('해일 방향을 확인하세요.');
  const cells=waveLine(a.x,a.y,a.dir);for(let k=1;k<cells.length;k++)cutWalls(g,w=>block([w],cells[k-1],cells[k]).length>0);
  g.players.forEach((v,j)=>{if(!g.rank.includes(j)&&!has(v,'outlaw')&&cells.some(c=>eq(c,v)))afflict(g,j,i,'skip');});
  spend(p,'wave');g.log.push(p.name+' 해일');
 }else if(a.type==='trap'){if(!available(p,'trap'))throw Error('덫을 사용할 수 없습니다.');g.traps.push({x:p.x,y:p.y,owner:i});spend(p,'trap');g.log.push(p.name+' 덫 설치');
 }else{const {list}=options(g,i),m=list.find(v=>v.type===a.type&&eq(v,a));if(!m)throw Error('이동할 수 없습니다.');
  if(m.type==='push'){const j=g.players.findIndex((v,j)=>j!==i&&eq(v,m));const e=g.players[j];if(has(e,'reflect')&&!e.spent.reflect){spend(e,'reflect');g.log.push(e.name+' 반사');const dx=p.x-e.x,dy=p.y-e.y,d={x:p.x+dx,y:p.y+dy};if(inside(d.x,d.y)&&!block(g.walls,p,d).length&&!g.players.some(v=>eq(v,d))){Object.assign(p,d);land(g,i);if(goal(p,i,g))finish(g,i);}}
   else{e.x+=m.x-p.x;e.y+=m.y-p.y;land(g,j);if(goal(e,j,g))finish(g,j);}spend(p,'push');g.log.push(p.name+' 밀치기');}
  else{const origin={x:p.x,y:p.y};p.x=m.x;p.y=m.y;if(m.knight)p.armed=p.armed.filter(v=>v!=='knight');if(m.shove){const [dx,dy]=m.shove,b={x:p.x+dx,y:p.y+dy},c={x:b.x+dx,y:b.y+dy},j=g.players.findIndex((v,k)=>k!==i&&eq(v,b));
   if(j>=0&&inside(c.x,c.y)&&!g.players.some(v=>eq(v,c))&&!block(g.walls,p,b).length&&!block(g.walls,b,c).length){Object.assign(g.players[j],c);land(g,j);if(goal(g.players[j],j,g))finish(g,j);}}
   p.movedThisTurn=true;p.mustMove=false;const distance=Math.max(Math.abs(p.x-origin.x),Math.abs(p.y-origin.y));p.steps+=distance;freezeNearby(g,i);
   if(Number.isInteger(m.tackle)){const victim=g.players[m.tackle],tackler=m.tackler??i,reflected=has(victim,'reflect')&&!(victim.spent.reflect||0),actual=reflected?g.players[tackler]:victim;if(reflected)spend(victim,'reflect');actual.skip=true;actual.moveTechTurns=3;g.tackleSeq=(g.tackleSeq||0)+1;g.lastTackle={attacker:reflected?m.tackle:tackler,target:reflected?tackler:m.tackle,seq:g.tackleSeq,reflected};g.log.push((reflected?victim.name:g.players[tackler].name)+' 태클'+(reflected?' 반사':''));}
   if(has(p,'reward')){const earned=Math.floor(p.steps/4)-Math.floor((p.steps-distance)/4);p.stock+=earned;}
   const steps=Math.max(1,distance),trail=m.trail?[origin,...m.trail]:Array.from({length:steps+1},(_,k)=>({x:Math.round(origin.x+(p.x-origin.x)*k/steps),y:Math.round(origin.y+(p.y-origin.y)*k/steps)}));
   for(const c of trail.slice(1,-1))if(g.fires.some(f=>f.owner!==i&&eq(f,c)))p.stock=Math.max(0,p.stock-1);
   if(has(p,'fire'))for(const {x,y} of trail.slice(0,-1)){g.fires=g.fires.filter(f=>!(f.owner===i&&f.x===x&&f.y===y));g.fires.push({x,y,owner:i,until:g.ply+4*g.n});}
   for(const id of m.skills||[])if(!['diagonal','path','engine','retreat','accel'].includes(id))spend(p,id);if(m.skills?.includes('engine'))p.stock-=3;if(m.skills?.includes('jump'))p.recoil=true;if(m.skills?.includes('accel')){p.accel=0;p.accelReady=false;}
   p.armed=p.armed.filter(id=>available(p,id));land(g,i);g.log.push(p.name+' 이동');if(goal(p,i,g))finish(g,i);
   if(p.coinLeft&&!g.finishedAt){p.coinLeft--;if(p.coinLeft&&!p.skip&&!p.recoil)return;p.coinLeft=0;p.armed=p.coinArmed||[];delete p.coinArmed;}
   if(p.doubleLeft&&!g.finishedAt){p.doubleLeft--;if(p.doubleLeft&&!p.skip&&!p.recoil)return;p.doubleLeft=0;}}
 }
 g.log=g.log.slice(-12);if(!g.finishedAt)next(g);}
export function view(g,seat,local,includeWalls=false){if(!g)return null;const pending=g.draftQueue?.[0]??g.players.findIndex(p=>p.choosing),i=local?(pending>=0?pending:g.turn):seat,p=g.players[i],turn=g.players[g.turn],nightmare=(!local||g.training)&&p.nightmareUntil>g.ply;
 const players=g.players.map((v,j)=>{const visible=!nightmare&&((local&&!g.training)||!has(v,'stealth'))||j===i||g.finishedAt,near=!nightmare&&Math.abs(v.x-p.x)<=2&&Math.abs(v.y-p.y)<=2;return {...v,x:visible||near?v.x:null,y:visible||near?v.y:null,blur:!visible&&near,offer:j===i?v.offer:[]};});
 const can=(local||seat===g.turn)&&pending<0&&!g.finishedAt;const opt=can&&!turn.skip&&!turn.recoil&&!turn.paralyzed?options(g,g.turn):{list:[],blocked:[]};
 const special=can?turn.armed.find(v=>['cwall','plus','split'].includes(v)&&available(turn,v))||null:null;
 const walls=[];if(includeWalls&&!nightmare&&can&&!turn.recoil&&!turn.doubleLeft&&!pressure(g,g.turn)&&turn.stock)for(let y=0;y<8;y++)for(let x=0;x<8;x++)for(let rot=0;rot<(special&&special!=='split'?4:1);rot++)for(const o of ['H','V']){
  const parts=legal(g,g.turn,x,y,o,rot,special);if(parts)walls.push({x,y,o,rot,special,...(special?{parts}:{})});}
 const walkOptions=[];if(can&&available(turn,'walk'))for(let y=0;y<9;y++)for(let x=0;x<9;x++)for(let dir=0;dir<4;dir++)if(walkValid(g,x,y,dir))walkOptions.push({x,y,dir});
 const doorOpts=can&&!nightmare?doorOptions(g,g.turn):[],hiddenBoard=nightmare;return {...g,players,...(hiddenBoard?{walls:[],traps:[],walks:[],bombs:[],greens:[],clouds:[],childZones:[],fires:[]}:{}),nightmare,moveTechBlocked:movementBlocked(g,turn),options:opt.list,blocked:hiddenBoard?[]:opt.blocked,wallOptions:hiddenBoard?[]:walls,special,doorOptions:doorOpts,pressure:hiddenBoard?false:pressure(g,g.turn),path:can&&has(turn,'path')&&!hiddenBoard?route(g,g.turn):[],shatterOptions:can&&!hiddenBoard&&available(turn,'shatter')?strips(g,g.turn).filter(s=>g.walls.some(w=>s.cells.some(c=>touches(w,c)))):[],walkOptions:hiddenBoard?[]:walkOptions};}
