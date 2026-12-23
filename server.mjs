import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {randomBytes} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {create,createTraining,createAI,advanceTraining,advanceAI,expireTurn,act,view,cards} from './engine.mjs';
const root=path.dirname(fileURLToPath(import.meta.url)),rooms=new Map();
const assets=new Map(await Promise.all(['index.html','app.js','style.css','polish.css','logo.svg'].map(async f=>[f,await readFile(path.join(root,f))])));
const id=()=>randomBytes(18).toString('hex');
const name=(v,fallback)=>String(v||'').trim().slice(0,16)||fallback;
const server=http.createServer(async(req,res)=>{const send=(s,v)=>{res.writeHead(s,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(v));};
 try{const u=new URL(req.url,'http://localhost');if(req.method==='GET'&&['/','/app.js','/style.css','/polish.css','/logo.svg'].includes(u.pathname)){const f=u.pathname==='/'?'index.html':u.pathname.slice(1);res.writeHead(200,{'Content-Type':(f.endsWith('.html')?'text/html':f.endsWith('.js')?'text/javascript':f.endsWith('.svg')?'image/svg+xml':'text/css')+'; charset=utf-8','Cache-Control':f==='index.html'?'no-cache':'public, max-age=300'});res.end(assets.get(f));return;}
 let a=Object.fromEntries(u.searchParams);if(req.method==='POST'){let s='';for await(const c of req){s+=c;if(s.length>4096)throw Error('요청이 너무 큽니다.');}a=JSON.parse(s||'{}');}
 const output=(r,i,walls=false)=>{const effect=r.effect,hidden=effect&&!effect.coinFlips&&r.game&&!r.local&&effect.by!==i&&r.game.players[effect.by]?.cards.includes('stealth')&&!r.game.players[effect.by]?.hacked;
 return {code:r.code,n:r.n,local:r.local,seat:i,count:r.tokens.length,version:r.version||0,effect:hidden?null:effect,ready:r.ready,rematch:r.votes,deadline:r.deadline||null,game:view(r.game,i,r.local,walls)};};
 if(u.pathname==='/api/catalog'&&req.method==='GET'){send(200,{cards});return;}
 if(u.pathname==='/api/create'&&req.method==='POST'){const n=a.training?2:a.n===4?4:2,local=a.local===true||a.training===true||a.ai===true;let code;if(rooms.size>=9000)throw Error('방이 가득 찼습니다.');do{code=String(1000+Math.floor(Math.random()*9000));}while(rooms.has(code));const token=id(),names=Array.from({length:n},(_,i)=>name(a.names?.[i],`P${i+1}`));
 const r={code,n,local,timer:!local&&[60,120].includes(a.timer)?a.timer:0,tokens:[token],names:local?names:[name(a.name,'P1')],game:a.training?createTraining(Array.isArray(a.trainingCards)?a.trainingCards:[]):a.ai?createAI(n,names,a.difficulty):local?create(n,names,true):null,ready:[],votes:[],lastAction:null,updated:Date.now()};
 rooms.set(code,r);send(200,{token,...output(r,0)});return;}
 const r=rooms.get(String(a.code||''));if(!r)throw Error('방을 찾을 수 없습니다.');r.updated=Date.now();
 if(u.pathname==='/api/join'&&req.method==='POST'){const old=r.tokens.indexOf(a.token);if(old>=0&&!r.local){send(200,{token:a.token,...output(r,old)});return;}
 if(r.local||r.tokens.length>=r.n)throw Error('입장할 수 없습니다.');const token=id();r.tokens.push(token);r.names.push(name(a.name,`P${r.tokens.length}`));r.version=(r.version||0)+1;send(200,{token,...output(r,r.tokens.length-1)});return;}
 const seat=r.tokens.indexOf(a.token);if(seat<0)throw Error('방에 다시 입장하세요.');
 if(u.pathname==='/api/leave'&&req.method==='POST'){
  if(r.local){rooms.delete(r.code);send(200,{ok:true});return;}
  if(!r.game){r.tokens.splice(seat,1);r.names.splice(seat,1);r.ready=r.ready.filter(v=>v!==seat).map(v=>v>seat?v-1:v);if(!r.tokens.length)rooms.delete(r.code);else r.version=(r.version||0)+1;send(200,{ok:true});return;}
  if(!r.game.finishedAt){r.game.rank=[...r.game.players.map((_,j)=>j).filter(j=>j!==seat),seat];r.game.finishedAt=Date.now();r.effect={ids:['leave'],by:seat};r.votes=[];r.version=(r.version||0)+1;}
  send(200,{ok:true});return;
 }
 if(u.pathname==='/api/state'&&req.method==='GET'){if(a.since!==undefined&&Number(a.since)===(r.version||0)){send(200,{unchanged:true});return;}send(200,output(r,seat,a.walls==='1'));return;}
 if(u.pathname==='/api/ready'&&req.method==='POST'&&!r.local&&!r.game){if(r.tokens.length!==r.n)throw Error('인원이 모일 때까지 기다리세요.');if(!r.ready.includes(seat))r.ready.push(seat);if(r.ready.length===r.n)r.game=create(r.n,r.names);r.version=(r.version||0)+1;send(200,output(r,seat));return;}
 if(u.pathname==='/api/rematch'&&req.method==='POST'&&r.game?.finishedAt){if(!r.votes.includes(seat))r.votes.push(seat);
 if(r.local||r.votes.length===r.n){r.game=r.game.training?createTraining(r.game.players[0].cards):r.game.ai?createAI(r.n,r.names,r.game.difficulty):create(r.n,r.names,r.local);r.votes=[];r.effect=null;r.lastAction=null;r.deadline=null;}r.version=(r.version||0)+1;send(200,output(r,seat));return;}
 if(u.pathname==='/api/action'&&req.method==='POST'&&r.game){let i=seat;if(r.local)i=['card','reroll'].includes(a.action.type)?r.game.players.findIndex(p=>p.choosing):r.game.turn;
 const a1=a.action,wasChoosing=r.game.players.some(v=>v.choosing),before=a1.type==='forget'?null:structuredClone(r.game);
 if(a1.type==='forget'){
  const last=r.lastAction;
  if(!last||last.by===i||last.before.turn!==last.by||r.game.turn!==i)throw Error('되돌릴 상대 행동이 없습니다.');
  r.game=structuredClone(last.before);act(r.game,last.by,{type:'passTurn',internal:true});r.lastAction=null;
 }
 const p=r.game.players[i],origin={x:p.x,y:p.y},oldSteps=p.steps,oldStock=r.game.players.map(v=>v.stock),architectReady=p.architectReady,wasIllegal=p.armed.includes('illegal'),firewallPlaced=p.firewallPlaced,oldTurn=r.game.turn,explosions=r.game.explosionSeq,strikes=r.game.strikeSeq,freezeSeq=r.game.freezeSeq||0,tackleSeq=r.game.tackleSeq||0,interestSeq=r.game.interestSeq||0,reflects=r.game.players.map(v=>v.spent.reflect||0);act(r.game,i,a1);if(!wasChoosing&&a1.type!=='forget')r.lastAction={by:i,before};advanceTraining(r.game);advanceAI(r.game);r.version=(r.version||0)+1;
 if(r.timer){if(r.game.finishedAt||r.game.players.some(v=>v.choosing))r.deadline=null;else if(wasChoosing||oldTurn!==r.game.turn)r.deadline=Date.now()+r.timer*1000;}
 const ids=a1.type==='combo'?[...(a1.skills||[])]:a1.special?[a1.special]:a1.id?[a1.id]:[a1.type];
 if(p.steps>oldSteps&&!p.hacked){if(p.cards.includes('fire'))ids.push('fire');if(p.cards.includes('reward')&&Math.floor(p.steps/4)>Math.floor(oldSteps/4))ids.push('reward');}
 if(a1.type==='wall'&&p.cards.includes('concrete'))ids.push('concrete');
 if(a1.type==='wall'&&p.firewallPlaced&&!firewallPlaced)ids.push('firewall');
 if(a1.type==='wall'&&wasIllegal&&p.buildLeft)ids.push('illegal');
 if(a1.type==='hammer'&&architectReady&&!p.architectReady)ids.push('architect');
 if(r.game.players.some((v,j)=>v.cards.includes('refund')&&v.stock>oldStock[j]))ids.push('refund');
 if(r.game.players.some((v,j)=>(v.spent.reflect||0)>reflects[j]))ids.push('reflect');
 const positioned=['move','combo','push','wave','walk','bomb','shatter','green','cloud','storm','childzone','door'].includes(a1.type);
 r.effect=wasChoosing?null:{ids,x:a1.type==='disrupt'?p.x:positioned?a1.x:origin.x,y:a1.type==='disrupt'?p.y:positioned?a1.y:origin.y,origin,trail:a1.trail,by:i,dir:a1.dir,axis:a1.axis,o:a1.o,to:a1.to,hinge:a1.hinge,coinFlips:a1.type==='coin'?p.coinFlips:null,freeze:r.game.freezeSeq!==freezeSeq?r.game.lastFreeze:null,explosion:r.game.explosionSeq!==explosions?r.game.lastExplosion:null,strike:r.game.strikeSeq!==strikes?r.game.lastStrike:null,tackle:r.game.tackleSeq!==tackleSeq?r.game.lastTackle:null,interest:r.game.interestSeq!==interestSeq?r.game.lastInterest:null,blade:a1.type==='iceblade'?r.game.lastIceblade:null};
 send(200,output(r,seat));return;}
 send(404,{error:'찾을 수 없습니다.'});
 }catch(e){send(400,{error:e.message});}});
setInterval(()=>{for(const [k,r] of rooms){if(Date.now()-r.updated>21600000){rooms.delete(k);continue;}
 if(r.deadline&&Date.now()>=r.deadline&&r.game&&!r.game.finishedAt){expireTurn(r.game);r.deadline=r.game.players.some(p=>p.choosing)?null:Date.now()+r.timer*1000;r.effect=null;r.version=(r.version||0)+1;}}},1000).unref();
const port=Number(process.env.PORT||3000);server.listen(port,'0.0.0.0',()=>console.log(`Listening on ${port}`));
