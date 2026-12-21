import assert from 'node:assert/strict';
import {create,act,view} from './engine.mjs';
function ready(){const g=create(2);for(const p of g.players)p.choosing=false;return g;}
function give(g,...ids){g.players[0].cards=ids;}
{
 const g=ready();give(g,'diagonal');g.players[0].x=4;g.players[0].y=4;
 const moves=view(g,0,false).options.filter(v=>v.type!=='push');
 assert(moves.length);assert(moves.every(v=>v.x!==4&&v.y!==4));
}
{
 const g=ready();give(g,'wave');g.players[0].x=4;g.players[0].y=4;
 g.players[1].x=7;g.players[1].y=4;g.walls=[{x:4,y:3,o:'V',owner:1}];
 act(g,0,{type:'wave',dir:0});assert(g.players[1].skip);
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
 act(g,0,{type:'reverse',axis:'y'});assert.equal(g.players[0].y,8);
 assert.equal(g.goals[0],'top');assert.equal(g.walls[0].y,4);
}
{
 const g=ready();give(g,'sidekick');g.players[0].x=4;g.players[0].y=3;
 act(g,0,{type:'arm',id:'sidekick'});
 assert(view(g,0,false).options.some(v=>v.x===4&&v.y===5&&v.skills?.includes('sidekick')));
}
{
 const g=ready();give(g,'disrupt');const before=[g.players[0].x,g.players[0].y];
 act(g,0,{type:'disrupt'});assert.notDeepEqual([g.players[0].x,g.players[0].y],before);
}
console.log('Game rules passed');
