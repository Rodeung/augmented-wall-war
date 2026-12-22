import test from 'node:test';
import assert from 'node:assert/strict';
import {cards,create,act,view} from './engine.mjs';

function fresh(ids=[],n=2){
 const g=create(n);g.order=Array.from({length:n},(_,i)=>i);g.turn=0;
 for(const p of g.players)p.choosing=false;
 Object.assign(g.players[0],{x:4,y:4,cards:ids});
 Object.assign(g.players[1],{x:4,y:6});
 return g;
}
function invariant(g){
 for(const p of g.players){assert(p.x>=0&&p.x<9&&p.y>=0&&p.y<9);assert(p.stock>=0);assert(Object.values(p.spent).every(v=>v>=0));}
 assert(g.fires.every(f=>f.x>=0&&f.x<9&&f.y>=0&&f.y<9));
}
function exercise(id,other){
 const g=fresh(other?[id,other]:[id]),p=g.players[0];
 const run=a=>act(g,0,a);
 if(['cwall','plus','split'].includes(id)){
  run({type:'arm',id});run({type:'wall',x:3,y:3,o:'H',rot:0,special:id});
  assert(g.walls.length);assert.equal(p.spent[id],1);
 }else if(['speed','jump','sidekick'].includes(id)){
  run({type:'arm',id});const m=view(g,0,false).options.find(v=>v.skills?.includes(id));assert(m,id);run(m);
  assert.equal(p.spent[id],1);
 }else if(id==='double'){
  run({type:'double'});run({type:'cancelDouble'});assert.equal(p.spent.double,0);
  run({type:'double'});run(view(g,0,false).options[0]);run(view(g,0,false).options[0]);assert.equal(g.turn,1);
 }else if(id==='push'){
  Object.assign(g.players[1],{x:4,y:5});run({type:'push',x:4,y:5});assert.equal(g.players[1].y,6);
 }else if(id==='shatter'){
  g.walls=[{x:4,y:3,o:'H',owner:1}];const t=view(g,0,false).shatterOptions[0];assert(t);run({type:'shatter',...t});assert.equal(p.spent.shatter,1);
 }else if(id==='wave'){run({type:'wave',x:4,y:4,dir:0});assert.equal(p.spent.wave,1);
 }else if(id==='green'){run({type:'green',x:2,y:2,dir:1});assert.equal(g.greens[0].dir,1);
 }else if(id==='cloud'){run({type:'cloud',x:2,y:2});assert.equal(g.turn,0);assert.equal(g.clouds.length,1);
 }else if(id==='walk'){run({type:'walk',x:2,y:2,dir:0});assert.equal(g.walks.length,1);
 }else if(id==='bomb'){run({type:'bomb',x:4,y:4});assert.equal(g.bombs.length,1);
 }else if(id==='reverse'){run({type:'reverse',axis:'x'});assert.equal(p.x,4);assert.equal(p.y,4);
 }else if(['hack','nightmare'].includes(id)){run({type:id,target:1});assert.equal(p.spent[id],1);
 }else if(['trap','disrupt'].includes(id)){run({type:id});assert.equal(p.spent[id],1);
  if(id==='disrupt')assert(Math.abs(p.x-4)<=2&&Math.abs(p.y-4)<=2&&p.y!==8&&!(p.x===4&&p.y===4));
 }else{
  if(id==='security')Object.assign(g.players[1],{x:4,y:5});
  if(id==='path')Object.assign(g.players[1],{x:4,y:5});
  if(id==='stealth'){Object.assign(g.players[1],{x:0,y:0});assert.equal(view(g,1,false).players[0].x,null);}
  if(id==='fund'||id==='thief'){
   p.cards=[];p.choosing=true;p.offer=[id];const stock=p.stock;run({type:'card',id});assert.equal(p.stock,stock+(id==='fund'?5:1));
  }else{
   const options=view(g,0,false).options;assert(options.length,id);
   if(id==='diagonal')assert(options.every(m=>m.x!==p.x&&m.y!==p.y));
   if(id==='path'&&other!=='diagonal')assert(options.some(m=>m.skills?.includes('path')));
   if(id==='engine')assert(options.some(m=>m.skills?.includes('engine')));
   if(id==='retreat'&&other!=='diagonal')assert(options.some(m=>m.skills?.includes('retreat')));
   const m=options.find(v=>v.skills?.includes(id))||options.find(v=>v.type==='move'||v.type==='combo');assert(m,id);run(m);
   if(id==='fire')assert(g.fires.length>0);
  }
 }
 invariant(g);
}
for(const [id,name] of cards)test('개별 증강 · '+name,()=>exercise(id));
for(let a=0;a<cards.length;a++)for(let b=a+1;b<cards.length;b++){
 const [first,second]=[cards[a][0],cards[b][0]];
 test('조합 · '+first+' + '+second,()=>{
  const g=fresh([first,second]);const v=view(g,0,false);
  assert(v.options.length>0,'이동 후보 없음');const m=v.options.find(o=>o.type==='move'||o.type==='combo');assert(m);
  act(g,0,m);invariant(g);view(g,1,false);
  exercise(first,second);exercise(second,first);
 });
}
test('신속·대각선·엔진 동시 이동',()=>{
 const g=fresh(['speed','diagonal','engine']);act(g,0,{type:'arm',id:'speed'});
 const m=view(g,0,false).options.find(v=>['speed','diagonal','engine'].every(id=>v.skills?.includes(id)));assert(m);
 const stock=g.players[0].stock;act(g,0,m);assert.equal(g.players[0].stock,stock-3);assert.equal(g.players[0].spent.speed,1);
});
test('순간이동은 5×5와 목표 줄 제한을 지킨다',()=>{
 for(let k=0;k<200;k++)for(const [x,y] of [[0,0],[4,4],[8,8],[0,8]]){
  const g=fresh(['disrupt']);Object.assign(g.players[0],{x,y});if(x===4&&y===6)continue;
  act(g,0,{type:'disrupt'});const p=g.players[0];assert(Math.abs(p.x-x)<=2&&Math.abs(p.y-y)<=2&&p.y!==8);invariant(g);
 }
});
test('C 벽과 십자 벽은 모든 회전에서 크기를 유지한다',()=>{
 for(const id of ['cwall','plus'])for(let rot=0;rot<4;rot++){
  const g=fresh([id]);act(g,0,{type:'arm',id});
  act(g,0,{type:'wall',x:3,y:3,o:'H',rot,special:id});
  const lengths=g.walls.map(w=>w.len||2).sort();
  assert.deepEqual(lengths,id==='cwall'?[1,1,1]:[2,2]);
 }
});
test('불길을 지나가면 벽이 줄고 새 불길은 4라운드 동안 남는다',()=>{
 const g=fresh(['speed','fire']);Object.assign(g.players[1],{x:0,y:0});
 g.fires=[{x:4,y:5,owner:1,until:6}];const stock=g.players[0].stock;
 act(g,0,{type:'arm',id:'speed'});
 const m=view(g,0,false).options.find(v=>v.x===4&&v.y===6&&v.skills?.includes('speed'));assert(m);act(g,0,m);
 assert.equal(g.players[0].stock,stock-1);
 assert(g.fires.some(f=>f.owner===0&&f.x===4&&f.y===4&&f.until===8));
});
test('드리프트와 신속·대각선·엔진·점프 동시 적용',()=>{
 const g=fresh(['sidekick','speed','diagonal','engine','jump']);Object.assign(g.players[0],{x:4,y:3});
 Object.assign(g.players[1],{x:8,y:0});
 for(const id of ['sidekick','speed','jump'])act(g,0,{type:'arm',id});
 const m=view(g,0,false).options.find(v=>['sidekick','speed','diagonal','engine','jump'].every(id=>v.skills?.includes(id)));
 assert(m);const stock=g.players[0].stock;act(g,0,m);
 assert.equal(g.players[0].stock,stock-3);assert(g.players[0].recoil);assert.equal(g.players[0].spent.sidekick,1);
});
test('동결은 현재 도감과 카드 선택에서 제외된다',()=>{
 assert(!cards.some(c=>c[0]==='freeze'));
 for(let k=0;k<50;k++)assert(create(4).players.every(p=>!p.offer.includes('freeze')));
});
