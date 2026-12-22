import test from 'node:test';
import assert from 'node:assert/strict';
import {create,act,view,expireTurn} from './engine.mjs';
function fresh(cards){const g=create(2);g.order=[0,1];g.turn=0;for(const p of g.players)p.choosing=false;Object.assign(g.players[0],{x:4,y:4,cards});Object.assign(g.players[1],{x:0,y:8});return g;}
test('가속은 이동 3턴 후 신속을 제공하고 벽 설치로 초기화된다',()=>{
 const g=fresh(['accel']),p=g.players[0];
 for(let k=0;k<3;k++){act(g,0,{type:'move',x:4,y:k+3});expireTurn(g);}
 assert(p.accelReady);assert(view(g,0,false).options.some(m=>m.skills?.includes('accel')));
 act(g,0,{type:'wall',x:1,y:1,o:'H'});assert(!p.accelReady);
});
test('반환은 벽 전체가 파괴되면 소유자에게 한 개를 준다',()=>{
 const g=fresh(['refund']),p=g.players[0];g.players[1].cards=['wave'];
 act(g,0,{type:'wall',x:4,y:3,o:'V'});const stock=p.stock;
 act(g,1,{type:'wave',x:4,y:4,dir:0});assert.equal(p.stock,stock);
 expireTurn(g);g.players[1].spent.wave=0;act(g,1,{type:'wave',x:4,y:3,dir:0});assert.equal(p.stock,stock+1);
});
test('불법 건축은 한 턴에 벽 두 개를 설치한다',()=>{
 const g=fresh(['illegal']),p=g.players[0],stock=p.stock;act(g,0,{type:'arm',id:'illegal'});
 act(g,0,{type:'wall',x:1,y:1,o:'H'});assert.equal(g.turn,0);assert.equal(p.buildLeft,1);
 act(g,0,{type:'wall',x:3,y:1,o:'H'});assert.equal(g.turn,1);assert.equal(p.stock,stock-2);
});
test('건축가는 연속 설치 후 벽을 한 번 부수고 이동한다',()=>{
 const g=fresh(['architect']),p=g.players[0];
 for(const x of [0,2,4]){act(g,0,{type:'wall',x,y:1,o:'H'});expireTurn(g);}
 assert(p.architectReady);g.walls.push({x:4,y:3,o:'H',owner:1,wallId:99});
 const hammer=view(g,0,false).options.find(m=>m.type==='hammer'&&m.x===4&&m.y===3);assert(hammer);
 act(g,0,hammer);assert(!p.architectReady);assert.equal(p.y,3);assert(!g.walls.some(w=>w.wallId===99));
});
test('폭탄은 회전 범위에 따라 7×7까지 지정한다',()=>{
 const g=fresh(['bomb']);act(g,0,{type:'bomb',x:6,y:6,range:3});assert.equal(g.bombs.length,1);
 const h=fresh(['bomb']);assert.throws(()=>act(h,0,{type:'bomb',x:6,y:6,range:2}));
});
