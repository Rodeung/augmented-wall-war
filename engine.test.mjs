import assert from 'node:assert/strict';
import {create,act,view} from './engine.mjs';
function ready(){const g=create(2);g.order=[0,1];g.turn=0;for(const p of g.players)p.choosing=false;return g;}
function give(g,...ids){g.players[0].cards=ids;}
{
 const g=ready();give(g,'diagonal');g.players[0].x=4;g.players[0].y=4;
 const moves=view(g,0,false).options.filter(v=>v.type!=='push');
 assert(moves.length);assert(moves.every(v=>v.x!==4&&v.y!==4));
}
{
 const g=ready();give(g,'wave');g.players[0].x=4;g.players[0].y=4;
 g.players[1].x=7;g.players[1].y=4;g.walls=[{x:4,y:3,o:'V',owner:1}];
 act(g,0,{type:'wave',dir:0,x:4,y:4});assert(g.players[1].skip);
 assert.deepEqual(g.walls,[{x:4,y:3,o:'V',owner:1,len:1}]);
}
{
 const g=ready();give(g,'double');act(g,0,{type:'double'});
 act(g,0,{type:'move',x:4,y:1});assert.equal(g.turn,0);
 act(g,0,{type:'move',x:4,y:2});assert.equal(g.turn,1);
}
{
 const g=ready();give(g,'nightmare');act(g,0,{type:'nightmare',target:1});
 assert(view(g,1,false).nightmare);act(g,1,{type:'move',x:4,y:7});
 assert(!view(g,1,false).nightmare);
}
{
 const g=ready();give(g,'reverse');g.walls=[{x:2,y:3,o:'H',owner:0}];
 act(g,0,{type:'reverse',axis:'y'});assert.equal(g.players[0].y,0);
 assert.equal(g.goals[0],'bottom');assert.equal(g.walls[0].y,4);
}
{
 const g=ready();give(g,'sidekick');g.players[0].x=4;g.players[0].y=3;
 act(g,0,{type:'arm',id:'sidekick'});
 assert(view(g,0,false).options.some(v=>v.x===4&&v.y===4&&v.trail?.length===3&&v.skills?.includes('sidekick')));
}
{
 const g=ready();give(g,'disrupt');const before=[g.players[0].x,g.players[0].y];
 act(g,0,{type:'disrupt'});assert.notDeepEqual([g.players[0].x,g.players[0].y],before);
}
{
 const g=ready();give(g,'disrupt');act(g,0,{type:'disrupt'});
 assert.notEqual(g.players[0].y,8);
}
{
 const g=ready();give(g,'walk');g.players[0].x=4;g.players[0].y=4;
 act(g,0,{type:'walk',x:3,y:4,dir:0});
 g.turn=0;act(g,0,{type:'move',x:3,y:4});assert.equal(g.players[0].x,4);assert.equal(g.walks.length,0);
}
{
 const g=ready();give(g,'bomb');g.players[1].x=4;g.players[1].y=1;
 act(g,0,{type:'bomb',x:4,y:0});assert.equal(g.bombs.length,1);
 act(g,1,{type:'move',x:5,y:1});assert.equal(g.bombs.length,0);assert(g.players[1].silenced);
}
{
 const g=ready();give(g,'hack');g.players[1].cards=['reflect'];
 act(g,0,{type:'hack',target:1});assert(g.players[0].hacked);assert.equal(g.players[1].spent.reflect,1);
}
{
 const g=ready();give(g,'engine');g.players[0].x=4;g.players[0].y=4;
 const m=view(g,0,false).options.find(v=>v.skills?.includes('engine'));assert(m);
 const stock=g.players[0].stock;act(g,0,m);assert.equal(g.players[0].stock,stock-3);
}
{
 const g=ready();give(g,'path');g.players[0].x=4;g.players[0].y=3;g.players[1].x=4;g.players[1].y=4;
 assert(view(g,0,false).options.some(v=>v.y===6&&v.skills?.includes('path')));
}
{
 const g=ready();give(g,'sidekick');g.players[0].x=4;g.players[0].y=3;g.walls=[{x:3,y:3,o:'V',len:1,owner:1},{x:4,y:3,o:'V',len:1,owner:1}];
 act(g,0,{type:'arm',id:'sidekick'});assert(!view(g,0,false).options.some(v=>v.skills?.includes('sidekick')));
}
{
 const g=create(4,[],true);assert(g.players.every(p=>!p.offer.includes('stealth')&&!p.offer.includes('nightmare')));
 const p=g.players[0];p.offer=['thief'];act(g,0,{type:'card',id:'thief'});assert.equal(p.stock,8);
}
{
 const g=ready();give(g,'shatter');g.players[0].x=4;g.players[0].y=2;g.walls=[{x:4,y:1,o:'H',owner:1},{x:4,y:4,o:'H',owner:1}];
 const target=view(g,0,false).shatterOptions.find(v=>v.x===4&&v.y===1&&v.o==='H');assert(target);
 act(g,0,{type:'shatter',...target});assert(g.walls.some(w=>w.x===4&&w.y===4));
}
console.log('Game rules passed');
