import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {randomBytes} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import path from 'node:path';

const root=path.dirname(fileURLToPath(import.meta.url));
const rooms=new Map();
const dirs=[[1,0],[-1,0],[0,1],[0,-1]];
const inside=(x,y)=>x>=0&&x<9&&y>=0&&y<9;
const same=(a,b)=>a.x===b.x&&a.y===b.y;
function blocked(w,a,b){
  if(!inside(b.x,b.y))return true;
  if(a.x!==b.x){const x=Math.min(a.x,b.x);return w.some(t=>t.o==='V'&&t.x===x&&(t.y===a.y||t.y===a.y-1));}
  const y=Math.min(a.y,b.y);return w.some(t=>t.o==='H'&&t.y===y&&(t.x===a.x||t.x===a.x-1));
}
function goal(p,i,n){if(n===2)return i===0?p.y===8:p.y===0;return i===0?p.y===8:i===1?p.x===0:i===2?p.y===0:p.x===8;}
function reachable(start,i,n,w){
  const q=[start],seen=new Set([`${start.x},${start.y}`]);
  for(let k=0;k<q.length;k++){const a=q[k];if(goal(a,i,n))return true;
    for(const [dx,dy] of dirs){const b={x:a.x+dx,y:a.y+dy},key=`${b.x},${b.y}`;
      if(!blocked(w,a,b)&&!seen.has(key)){seen.add(key);q.push(b);}}
  }return false;
}
function validWall(g,t){
  if(!t||!Number.isInteger(t.x)||!Number.isInteger(t.y)||t.x<0||t.x>7||t.y<0||t.y>7||!['H','V'].includes(t.o))return false;
  if(g.walls.some(w=>w.x===t.x&&w.y===t.y&&w.o!==t.o || w.o===t.o&&(t.o==='H'?w.y===t.y&&Math.abs(w.x-t.x)<2:w.x===t.x&&Math.abs(w.y-t.y)<2)))return false;
  return g.players.every((p,i)=>reachable(p,i,g.n,[...g.walls,t]));
}
function moves(g,i){
  const a=g.players[i],out=[];const occupied=b=>g.players.some(p=>same(p,b));
  for(const [dx,dy] of dirs){const b={x:a.x+dx,y:a.y+dy};if(blocked(g.walls,a,b))continue;
    if(!occupied(b)){out.push(b);continue;}
    const c={x:b.x+dx,y:b.y+dy};
    if(!blocked(g.walls,b,c)){if(!occupied(c))out.push(c);continue;}
    for(const [sx,sy] of [[-dy,dx],[dy,-dx]]){const d={x:b.x+sx,y:b.y+sy};if(!blocked(g.walls,b,d)&&!occupied(d))out.push(d);}
  }return out;
}
function bonusMoves(g,i,type){const a=g.players[i],out=[],occ=b=>g.players.some(p=>same(p,b));
  if(type==='dash')for(const [dx,dy] of dirs){const b={x:a.x+dx,y:a.y+dy},c={x:a.x+2*dx,y:a.y+2*dy};if(!blocked(g.walls,a,b)&&!occ(b)&&!blocked(g.walls,b,c)&&!occ(c))out.push(c);}
  if(type==='diagonal')for(const dx of [-1,1])for(const dy of [-1,1]){const b={x:a.x+dx,y:a.y},c={x:a.x+dx,y:a.y+dy},d={x:a.x,y:a.y+dy};
    if(inside(c.x,c.y)&&!occ(c)&&((!blocked(g.walls,a,b)&&!blocked(g.walls,b,c)&&!occ(b))||(!blocked(g.walls,a,d)&&!blocked(g.walls,d,c)&&!occ(d))))out.push(c);}
  return out;
}
function createGame(n){const starts=n===2?[{x:4,y:0},{x:4,y:8}]:[{x:4,y:0},{x:8,y:4},{x:4,y:8},{x:0,y:4}];return {n,turn:0,walls:[],players:starts.map(p=>({...p,stock:20/n,bonus:null,used:false})),winner:null,log:[]};}
const id=()=>randomBytes(18).toString('hex');
function addLog(g,s){g.log.push(s);if(g.log.length>12)g.log.shift();}
function act(g,i,a){if(g.winner!==null)throw Error('이미 끝난 경기입니다.');
  const p=g.players[i];if(!p)throw Error('잘못된 차례입니다.');
  if(a.type==='bonus'){if(p.bonus||!['dash','diagonal','reserve'].includes(a.bonus))throw Error('증강을 선택할 수 없습니다.');p.bonus=a.bonus;return;}
  if(a.type==='move'||a.type==='dash'||a.type==='diagonal'){
    const special=a.type!=='move';if(special&&(p.bonus!==a.type||p.used))throw Error('사용할 수 없는 증강입니다.');
    const list=special?bonusMoves(g,i,a.type):moves(g,i);
    if(!list.some(b=>same(b,a)))throw Error('이동할 수 없는 칸입니다.');
    p.x=a.x;p.y=a.y;if(special)p.used=true;
    addLog(g,`플레이어 ${i+1} 이동${special?' · 증강 사용':''}`);
  }else if(a.type==='wall'){
    if(p.stock<1||!validWall(g,a))throw Error('벽을 설치할 수 없습니다.');
    g.walls.push({x:a.x,y:a.y,o:a.o});p.stock--;addLog(g,`플레이어 ${i+1} 벽 설치`);
  }else if(a.type==='reserve'){
    if(p.bonus!=='reserve'||p.used)throw Error('사용할 수 없는 증강입니다.');p.stock++;p.used=true;addLog(g,`플레이어 ${i+1} 벽 보충`);
  }else throw Error('알 수 없는 행동입니다.');
  if(goal(p,i,g.n)){g.winner=i;return;}g.turn=(i+1)%g.n;
}
function view(r,seat){const g=r.game;return {code:r.code,n:r.n,count:r.tokens.length,local:r.local,seat,game:g,
  moves:g&&g.winner===null?moves(g,g.turn):[],dash:g?bonusMoves(g,g.turn,'dash'):[],diagonal:g?bonusMoves(g,g.turn,'diagonal'):[],
  walls:g&&g.winner===null?Array.from({length:64},(_,k)=>({x:k%8,y:Math.floor(k/8)})).flatMap(t=>['H','V'].map(o=>({...t,o}))).filter(t=>validWall(g,t)):[]};}
async function body(req){let s='';for await(const c of req){s+=c;if(s.length>4096)throw Error('요청이 너무 큽니다.');}return JSON.parse(s||'{}');}
const server=http.createServer(async(req,res)=>{
  const send=(status,obj)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(obj));};
  try{const url=new URL(req.url,'http://localhost');
    if(req.method==='GET'&&['/','/app.js','/style.css'].includes(url.pathname)){
      const file=url.pathname==='/'?'index.html':url.pathname.slice(1);const type=file.endsWith('.html')?'text/html':file.endsWith('.js')?'text/javascript':'text/css';
      res.writeHead(200,{'Content-Type':`${type}; charset=utf-8`});res.end(await readFile(path.join(root,file)));return;
    }
    if(!url.pathname.startsWith('/api/')){send(404,{error:'찾을 수 없습니다.'});return;}
    const a=req.method==='POST'?await body(req):Object.fromEntries(url.searchParams);
    if(url.pathname==='/api/create'&&req.method==='POST'){
      const n=a.n===4?4:2,local=a.local===true;let code;
      do{code=randomBytes(3).toString('hex').toUpperCase();}while(rooms.has(code));
      const token=id(),r={code,n,local,tokens:[token],game:local?createGame(n):null,updated:Date.now()};rooms.set(code,r);
      send(200,{token,...view(r,0)});return;
    }
    const r=rooms.get(String(a.code||'').toUpperCase());if(!r)throw Error('방을 찾을 수 없습니다.');
    if(url.pathname==='/api/join'&&req.method==='POST'){
      if(r.local||r.tokens.length>=r.n)throw Error('입장할 수 없는 방입니다.');
      const token=id();r.tokens.push(token);if(r.tokens.length===r.n)r.game=createGame(r.n);r.updated=Date.now();send(200,{token,...view(r,r.tokens.length-1)});return;
    }
    const seat=r.tokens.indexOf(a.token);if(seat<0)throw Error('방에 다시 입장해 주세요.');r.updated=Date.now();
    if(url.pathname==='/api/state'&&req.method==='GET'){send(200,view(r,seat));return;}
    if(url.pathname==='/api/action'&&req.method==='POST'){
      if(!r.game)throw Error('플레이어를 기다리고 있습니다.');
      const i=r.local?r.game.turn:seat;if(i!==r.game.turn)throw Error('아직 내 차례가 아닙니다.');
      act(r.game,i,a.action);send(200,view(r,seat));return;
    }send(404,{error:'찾을 수 없습니다.'});
  }catch(e){send(400,{error:e.message});}
});
setInterval(()=>{for(const [k,r] of rooms)if(Date.now()-r.updated>6*60*60*1000)rooms.delete(k);},60000).unref();
const port=Number(process.env.PORT||3000);server.listen(port,'0.0.0.0',()=>console.log(`증강 장벽전쟁 실행 중 http://localhost:${port}`));
