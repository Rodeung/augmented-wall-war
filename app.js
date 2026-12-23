const $=id=>document.getElementById(id),colors=['#72daca','#ffb979','#9dafff','#ef91bd'],dark=['#267c70','#a95a24','#525fb0','#a54177'];
let s=null,session=null,catalog=[],busy=false,poll=false,mode='move',rot=0,aim=null,draftKey='',started='',finished='',passiveKey='',sound=true,music=false,ctx,beat=0,musicTimer,draftDelayRound=-1,draftDelayUntil=0,coinTimer;
let prefs={master:80,sfx:75,music:65,dark:true,effects:'normal',musicOn:false,soundOn:true,quiet:false};
try{prefs={...prefs,...JSON.parse(localStorage.getItem('wallwar-settings')||'{}')};}catch{}
function savePrefs(){try{localStorage.setItem('wallwar-settings',JSON.stringify(prefs));}catch{}document.body.dataset.theme=prefs.dark?'dark':'light';}
savePrefs();music=prefs.musicOn;sound=prefs.soundOn;
const icons={security:'M24 5 L41 12 V25 Q40 37 24 44 Q8 37 7 25 V12 Z M15 24 L21 30 L34 17',cwall:'M39 9 H10 V39 H39',plus:'M24 5 V43 M5 24 H43',path:'M7 40 L17 28 L25 32 L39 9 M29 9 H39 V19',phase:'M7 13 H40 M7 35 H40 M5 24 H43 M34 16 L43 24 L34 32',pressure:'M7 7 H17 M7 7 V17 M41 7 H31 M41 7 V17 M7 41 H17 M7 41 V31 M41 41 H31 M41 41 V31 M24 16 V32 M16 24 H32',speed:'M28 7 L13 27 H24 L20 42 L37 20 H26 Z',diagonal:'M8 40 L39 9 M25 9 H39 V23',trap:'M24 5 L30 11 L38 9 L38 18 L44 24 L38 30 L38 39 L30 37 L24 43 L18 37 L10 39 L10 30 L4 24 L10 18 L10 9 L18 11 Z M24 16 A8 8 0 1 0 24 32 A8 8 0 1 0 24 16',stealth:'M4 24 Q24 5 44 24 Q24 43 4 24 Z M9 40 L39 8',push:'M5 24 H32 M23 15 L33 24 L23 33 M39 12 V36',jump:'M5 35 Q24 0 43 35 M32 30 L43 35 L43 23',split:'M5 16 H20 M28 16 H43 M5 32 H20 M28 32 H43',triple:'M7 33 Q18 27 24 15 Q29 25 41 31 M11 39 Q24 35 36 39 M13 14 L18 18 M34 10 L36 16',coin:'M24 3 A21 21 0 1 0 24 45 A21 21 0 1 0 24 3 Z M24 10 V38 M18 17 Q24 12 30 17 Q33 21 25 24 Q15 27 18 33 Q23 38 31 32',storm:'M24 4 A20 20 0 1 1 5 24 M5 24 L7 13 M5 24 L16 22 M24 14 V34 M14 24 H34',firewall:'M7 40 V9 H41 V40 M7 17 H41 M16 9 V17 M32 17 V25 M16 25 V33 M32 33 V40'};
const glyphs={
 path:'M4 25 Q3 23 7 21 L39 4 Q44 2 42 7 L29 42 Q27 46 25 41 L18 30 L5 27 Q3 26 4 25 Z',
 hack:'M24 3 Q8 3 6 18 Q4 29 14 33 V40 H19 V35 H22 V42 H26 V35 H29 V40 H34 V33 Q44 29 42 18 Q40 3 24 3 Z M12 20 Q12 15 18 16 Q23 17 22 23 Q19 28 14 25 Z M36 20 Q36 15 30 16 Q25 17 26 23 Q29 28 34 25 Z M24 24 L20 30 H28 Z',
 green:'M3 3 H45 V45 H3 Z M8 8 V40 H40 V8 Z M31 16 Q25 11 18 16 Q12 20 15 29 Q19 37 32 32 V23 H23 V27 H27 V29 Q19 31 19 23 Q19 17 28 20 Z',
 fund:'M24 2 A22 22 0 1 0 24 46 A22 22 0 1 0 24 2 Z M24 6 A18 18 0 1 1 24 42 A18 18 0 1 1 24 6 Z M22 10 H26 V14 Q33 15 33 20 H28 Q27 17 23 18 Q18 19 22 22 L28 24 Q37 28 30 34 L26 36 V39 H22 V36 Q15 35 14 29 H19 Q20 33 25 32 Q30 31 27 28 L20 26 Q11 22 17 17 L22 14 Z',
 disrupt:'M4 15 L12 23 L12 9 L21 20 L25 7 L29 20 L39 9 L38 24 L45 15 L42 34 Q24 46 6 34 Z',
 pressure:'M18 3 H30 V17 H38 L24 32 L10 17 H18 Z M5 34 H43 V37 H5 Z M5 40 H43 V43 H5 Z',
 retreat:'M19 2 H29 V21 H39 L24 44 L9 21 H19 Z M19 7 H29 V11 H19 Z',
 reflect:'M4 37 H44 V43 H4 Z M9 18 L23 31 L38 10 L33 9 L45 4 L42 18 L39 13 L24 36 L5 21 Z',
 fire:'M23 3 Q24 14 15 20 Q8 25 11 34 Q14 44 25 45 Q39 43 39 30 Q38 20 30 15 Q33 27 26 27 Q30 14 23 3 Z M24 29 Q16 36 23 40 Q31 42 30 34 Q28 29 24 29 Z',
 reward:'M6 34 L16 24 L22 30 L33 13 L27 13 L42 5 L41 22 L37 17 L23 38 L16 32 L10 40 Z',
 freeze:'M22 3 H26 V15 L35 9 L38 12 L28 21 L42 21 V26 H28 L38 35 L35 39 L26 30 V44 H22 V30 L12 39 L9 35 L19 26 H5 V21 H19 L9 12 L12 9 L22 15 Z'
};
Object.assign(icons,{sidekick:'M39 7 H9 V41 H39',accel:'M5 15 L17 24 L5 33 M18 15 L30 24 L18 33 M31 15 L43 24 L31 33',refund:'M12 18 H37 V37 H12 Z M18 9 L8 18 L18 27 M8 18 H28',illegal:'M5 10 H21 V26 H5 Z M27 22 H43 V38 H27 Z',architect:'M5 39 H43 M9 34 V22 L24 8 L39 22 V34 Z M19 34 V25 H29 V34'});
const icon=id=>glyphs[id]?`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="${glyphs[id]}" fill="currentColor" fill-rule="evenodd"/></svg>`:id==='wave'?`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="${wavePath}" fill="currentColor"/></svg>`:`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="${icons[id]||''}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
Object.assign(icons,{shatter:'M7 8 L22 19 L14 25 L27 40 M23 6 L27 16 L40 9 M31 24 L41 31 M7 36 L17 30',sidekick:'M10 36 V12 H37 M28 5 L38 12 L28 19',double:'M5 16 H31 L23 8 M31 16 L23 24 M16 34 H42 L34 26 M42 34 L34 42',nightmare:'M7 12 H41 V39 H7 Z M13 20 L35 32 M13 32 L35 20',disrupt:'M7 12 H19 M4 24 H15 M7 36 H19 M25 10 L41 24 L25 38 Z',reverse:'M24 5 V43 M18 12 L5 24 L18 36 Z M30 12 L43 24 L30 36 Z',door:'M9 43 V5 H35 V43 M35 24 H43 M37 18 L43 24 L37 30',finishline:'M8 8 H42 V42 H8 Z M18 8 V42 M30 8 V42 M8 18 H42 M8 30 H42',interest:'M24 5 V43 M14 13 Q24 5 34 13 M14 35 Q24 43 34 35',tackle:'M6 8 L22 24 L6 40 M42 8 L26 24 L42 40 M14 24 H34',childzone:'M5 5 H43 V43 H5 Z M18 18 H30 V30 H18 Z M24 5 V43 M5 24 H43',outlaw:'M24 5 L41 12 V26 Q37 38 24 43 Q11 38 7 26 V12 Z M15 25 H33',forget:'M8 31 Q2 26 8 20 Q11 12 19 17 Q25 8 33 17 Q43 16 43 25 Q43 32 35 32 H18 L14 41 L14 32 Z M24 20 V26 M24 29 V30',backtrack:'M6 13 V29 H22 M7 29 Q14 10 34 15 Q43 18 42 28 Q40 39 28 40 M6 13 L13 7 M6 13 L13 19',taunt:'M5 24 H28 M20 16 L29 24 L20 32 M35 17 Q43 17 42 23 Q40 28 34 26 L31 34 L28 25 Q27 19 35 17 Z'});
Object.assign(icons,{walk:'M5 12 H43 V36 H5 Z M11 24 H36 M29 17 L36 24 L29 31',thief:'M9 17 Q24 4 39 17 L35 34 Q24 43 13 34 Z M14 24 H20 M28 24 H34',bomb:'M15 14 A16 16 0 1 0 35 34 A16 16 0 0 0 15 14 M27 11 L32 6 L39 10 M37 5 L41 3',reflect:'M8 16 L24 6 L40 16 V29 L24 42 L8 29 Z M15 25 H33 M20 19 L14 25 L20 31',hack:'M8 9 H40 V35 H8 Z M15 18 L21 24 L15 30 M25 30 H33',engine:'M8 16 H16 L20 10 H32 L39 18 V33 H8 Z M15 39 H34',fund:'M7 16 H41 V24 H7 Z M7 29 H41 V37 H7 Z M24 8 V43'});
icons.retreat='M40 24 H8 M20 12 L8 24 L20 36';
Object.assign(icons,{green:'M7 7 H41 V41 H7 Z M15 15 L23 29 L33 15',cloud:'M10 30 Q1 22 13 17 Q17 5 29 13 Q39 10 43 23 Q45 30 34 30 M24 27 L18 36 H25 L21 44',concrete:'M6 11 H42 V37 H6 Z M6 24 H42 M18 11 V24 M30 24 V37'});
icons.sidekick='M39 7 H9 V41 H39';
const wavePath='M4 39 Q8 18 23 10 Q38 3 43 16 Q47 29 34 28 Q29 27 29 22 Q35 25 36 20 Q36 14 29 15 Q16 19 13 35 Q26 30 42 37 Q22 36 4 43 Z';
icons.split='M5 15 H21 V31 H5 Z M27 15 H43 V31 H27 Z';
const styles={
 security:['#80baff',0],cwall:['#f4c16a',1],plus:['#f5a3ed',2],path:['#ffe087',3],phase:['#a48cff',4],pressure:['#ff847e',5],
 speed:['#70f2d0',6],diagonal:['#8ee3ff',7],trap:['#c797ff',8],stealth:['#a3b7d4',9],push:['#ff9b66',10],jump:['#a7f578',11],
 split:['#ffce78',12],shatter:['#ff7869',13],wave:['#63c7ff',14],sidekick:['#f49cda',15],double:['#74ead4',16],nightmare:['#59657c',17],disrupt:['#e9a0ff',18],reverse:['#ffd477',19],
 walk:['#69dedf',20],thief:['#f4bd70',21],bomb:['#ff876b',22],reflect:['#8bbfff',23],hack:['#c89cff',24],engine:['#8de39e',25],fund:['#ffe08a',26],retreat:['#c5b5ff',27],green:['#75e49c',28],cloud:['#a4b7d2',29],concrete:['#b8c9db',30]
};
Object.assign(styles,{fire:['#ff8751',31],reward:['#ffe07b',32],accel:['#70f2d0',33],refund:['#83e7a1',34],illegal:['#ffad69',35],architect:['#f4cf88',36],triple:['#7de7ff',37],coin:['#ffd66d',38],storm:['#8bd6ff',39],firewall:['#ff8751',40],door:['#c9a9ff',41],finishline:['#ffe16b',42],interest:['#ffe075',43],tackle:['#ff8d80',44],childzone:['#ffe16b',45],outlaw:['#b6c3d6',46],forget:['#cbd4e0',47],backtrack:['#bda4ff',48],taunt:['#ff92c8',49]});
const categories={
 security:['이동','디버프'],cwall:['벽'],plus:['벽'],path:['이동'],pressure:['영역','디버프'],speed:['이동'],diagonal:['이동'],trap:['영역','디버프'],stealth:['이동','디버프'],push:['이동','디버프'],jump:['이동'],split:['벽'],shatter:['파괴','벽'],wave:['파괴','영역','디버프'],sidekick:['이동'],retreat:['이동'],double:['이동'],nightmare:['디버프'],disrupt:['이동'],reverse:['영역','벽'],walk:['이동','영역'],thief:['벽'],bomb:['파괴','영역','디버프'],reflect:['디버프'],hack:['디버프'],engine:['이동'],fund:['벽'],green:['영역','벽'],cloud:['영역','디버프'],concrete:['벽'],fire:['영역','디버프'],reward:['이동','벽'],accel:['이동'],refund:['벽','파괴'],illegal:['벽'],architect:['벽','파괴','이동'],triple:['벽','디버프'],coin:['이동'],storm:['영역'],firewall:['벽','영역','디버프'],door:['벽','이동'],finishline:['이동'],interest:['벽'],tackle:['이동','디버프'],childzone:['영역','디버프'],outlaw:['영역'],forget:['이동','벽'],backtrack:['이동'],taunt:['디버프']};
const turnLabels={cwall:'설치 시 턴 종료',plus:'설치 시 턴 종료',split:'설치 시 턴 종료',illegal:'설치 후 턴 종료',green:'설치 시 턴 종료',walk:'설치 시 턴 종료',trap:'설치 시 턴 종료',push:'사용 시 턴 종료',shatter:'사용 시 턴 종료',wave:'사용 시 턴 종료',nightmare:'사용 시 턴 종료',disrupt:'사용 시 턴 종료',reverse:'사용 시 턴 종료',bomb:'사용 시 턴 종료',hack:'사용 시 턴 종료',door:'사용 시 턴 종료',childzone:'설치 시 턴 종료',forget:'사용 시 턴 종료',taunt:'사용 시 턴 종료',coin:'동전 결과에 따라 이동'};
const card=id=>catalog.find(c=>c[0]===id);
const moveOnlyCards=new Set(['speed','jump','diagonal','path','sidekick','retreat','engine','accel','finishline','backtrack']);
function passiveProgress(id,p){if(id==='triple')return p.tripleProgress||0;if(id==='interest')return p.interestStreak||0;if(id==='accel')return p.accel||0;if(id==='architect')return p.buildStreak||0;return null;}
async function api(route,data){const r=await fetch('/api/'+route,data?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}:undefined);const v=await r.json();if(!r.ok)throw Error(v.error);return v;}
function error(m=''){$('error').textContent=m;clearTimeout(error.timer);if(m)error.timer=setTimeout(()=>error(),3500);}
function audio(){ctx ||= new AudioContext();if(ctx.state==='suspended')ctx.resume();return ctx.currentTime;}
function note(f,t,d=.15,type='sine',vol=.055,end=f,channel='sfx'){const level=prefs.master/100*prefs[channel]/100;if(!level)return;const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0001,vol*level*(channel==='sfx'&&prefs.quiet?.42:1)),t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+d+.01);o.onended=()=>{o.disconnect();g.disconnect();};}
let paperNoise;
function paperShuffle(){if(!sound||!prefs.master||!prefs.sfx)return;try{const t=audio();if(!paperNoise){paperNoise=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*.32),ctx.sampleRate);const a=paperNoise.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;}
 for(let k=0;k<6;k++){const start=t+k*.29,src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();src.buffer=paperNoise;filter.type='bandpass';filter.Q.value=.8;filter.frequency.setValueAtTime(k%2?3600:1900,start);filter.frequency.exponentialRampToValueAtTime(k%2?1300:4300,start+.24);gain.gain.setValueAtTime(.0001,start);gain.gain.exponentialRampToValueAtTime(.15*prefs.master/100*prefs.sfx/100,start+.035);gain.gain.exponentialRampToValueAtTime(.0001,start+.26);src.connect(filter);filter.connect(gain);gain.connect(ctx.destination);src.start(start);src.stop(start+.28);src.onended=()=>{src.disconnect();filter.disconnect();gain.disconnect();};}
 }catch{}}
function tone(k='move'){if(!sound)return;try{const t=audio(),seq={wall:[[180,0,.22,'triangle',80]],card:[[440,0],[554,.12],[659,.24]],shuffle:[[220,0,.12,'triangle',180]],deal:[[580,0,.12]],coin:[[790,0,.08,'triangle',560],[1040,.13,.11,'sine',800],[620,.27,.16,'triangle',390]],triple:[[610,0,.13,'sine',850],[980,.12,.18,'triangle',510]],win:[[523,0],[659,.15],[784,.3],[1046,.48]],trap:[[290,0,.18,'square',130]],push:[[260,0,.18,'triangle',90]],speed:[[660,0,.12,'triangle',990]],diagonal:[[392,0],[587,.08]],phase:[[240,0,.22,'sine',720]],cwall:[[220,0],[440,.1]],plus:[[196,0],[587,.1]],jump:[[300,0,.2,'triangle',800]],split:[[330,0],[330,.1]],blocked:[[155,0,.2,'triangle',90]],move:[[520,0,.11,'sine',390]]}[k]||[[440,0]];for(const [f,d,l=.14,type='sine',end=f] of seq)note(f,t+d,l,type,.06,end);}catch{}}
function musicTick(){if(!music)return;try{const t=audio(),m=[261.63,329.63,392,329.63,293.66,349.23,440,349.23,261.63,329.63,392,523.25,392,329.63,293.66,246.94];note(m[beat%16],t,.38,'sine',.022,m[beat%16],'music');if(beat%4===0){const f=[130.81,146.83,110,123.47][Math.floor(beat/4)%4];note(f,t,.65,'triangle',.018,f,'music');}beat++;}catch{}}
$('music').onclick=()=>{music=!music;prefs.musicOn=music;savePrefs();$('music').textContent=music?'♫ 음악 켜짐':'♫ 음악 꺼짐';if(music){musicTick();clearInterval(musicTimer);musicTimer=setInterval(musicTick,420);}else clearInterval(musicTimer);};
for(const [id,key,out] of [['master','master','masterValue'],['sfx','sfx','sfxValue'],['musicVolume','music','musicValue']]){
 $(id).value=prefs[key];$(out).textContent=prefs[key]+'%';$(id).oninput=()=>{prefs[key]=+$(id).value;$(out).textContent=prefs[key]+'%';savePrefs();};
}
$('darkMode').checked=prefs.dark;$('darkMode').onchange=()=>{prefs.dark=$('darkMode').checked;savePrefs();};
$('effects').value=prefs.effects;$('effects').onchange=()=>{prefs.effects=$('effects').value;savePrefs();tone();};
$('settings').onclick=()=>{$('settingsPanel').hidden=false;tone();};$('settingsClose').onclick=()=>{$('settingsPanel').hidden=true;tone();};
$('music').textContent=music?'♫ 음악 켜짐':'♫ 음악 꺼짐';
$('sound').textContent=sound?'🔊 효과음':'🔇 효과음';
$('sound').onclick=()=>{sound=!sound;prefs.soundOn=sound;savePrefs();$('sound').textContent=sound?'🔊 효과음':'🔇 효과음';if(sound)tone();};
document.addEventListener('pointerdown',()=>{if(music&&!musicTimer){musicTick();musicTimer=setInterval(musicTick,420);}}, {once:true});
function menu(id){for(const m of ['home','onlineMenu','offlineMenu','dexMenu','trainingMenu'])$(m).hidden=m!==id;$('createForm').hidden=true;$('joinForm').hidden=true;}
$('training').onclick=()=>{tone();menu('trainingMenu');};
$('quiet').checked=!!prefs.quiet;$('quiet').onchange=()=>{prefs.quiet=$('quiet').checked;savePrefs();tone();};
$('online').onclick=()=>{tone();menu('onlineMenu');};$('offline').onclick=()=>{tone();menu('offlineMenu');};$('dex').onclick=()=>{tone();menu('dexMenu');};document.querySelectorAll('.back').forEach(b=>b.onclick=()=>menu('home'));
$('createMenu').onclick=()=>{$('createForm').hidden=false;$('joinForm').hidden=true;};$('joinMenu').onclick=()=>{$('joinForm').hidden=false;$('createForm').hidden=true;};
const fruits=['사과','포도','복숭아','딸기','귤','수박','배','키위','망고','체리','자두','레몬'];
function fruit(){return fruits[Math.floor(Math.random()*fruits.length)];}
function names(){const old=[...$('localNames').querySelectorAll('input')].map(n=>n.value);const ai=$('aiMode').checked;
 $('localNames').replaceChildren();for(let i=0;i<+$('count').value;i++){const l=document.createElement('label');l.textContent='P'+(i+1)+(ai&&i?' · AI':' 이름');
 const n=document.createElement('input');n.maxLength=16;n.placeholder=i===0?($('name').value.trim()||'랜덤 과일 이름'):ai?'AI '+i:'랜덤 과일 이름';n.value=old[i]||'';n.disabled=ai&&i>0;l.append(n);$('localNames').append(l);}}
$('count').onchange=names;$('aiMode').onchange=names;names();
const codeFields=[...$('codeBoxes').querySelectorAll('input')];
function syncCode(){$('code').value=codeFields.map(v=>v.value).join('');}
codeFields.forEach((v,i)=>{v.oninput=()=>{v.value=v.value.replace(/\D/g,'').slice(-1);syncCode();if(v.value&&i<3)codeFields[i+1].focus();};
 v.onkeydown=e=>{if(e.key==='Backspace'&&!v.value&&i>0)codeFields[i-1].focus();if(e.key==='Enter')$('join').click();};
 v.onpaste=e=>{const digits=e.clipboardData.getData('text').replace(/\D/g,'').slice(0,4-i);if(!digits)return;e.preventDefault();[...digits].forEach((d,k)=>codeFields[i+k].value=d);syncCode();codeFields[Math.min(3,i+digits.length)].focus();};});
function cardElement(c,fn){const b=document.createElement(fn?'button':'article');b.className='augmentCard';b.innerHTML='<div class="cardIcon">'+icon(c[0])+'</div><small>'+c[2]+(turnLabels[c[0]]?' · '+turnLabels[c[0]]:'')+'</small><strong>'+c[1]+'</strong><span>'+c[3]+'</span>';if(!fn){const tags=document.createElement('div');tags.className='categoryTags';for(const v of categories[c[0]]||[]){const t=document.createElement('i');t.textContent=v;tags.append(t);}b.append(tags);}if(fn)b.onclick=fn;return b;}
api('catalog').then(v=>{catalog=v.cards;for(const c of catalog){$('dexList').append(cardElement(c));{const label=document.createElement('label'),box=document.createElement('input');box.type='checkbox';box.value=c[0];label.append(box,document.createTextNode(c[1]));$('trainingCards').append(label);box.onchange=()=>{if($('trainingCards').querySelectorAll(':checked').length>6){box.checked=false;error('최대 6개까지 선택하세요.');}};}}}).catch(e=>error(e.message));
function lobby(){const leaving=session;if(leaving)api('leave',leaving).catch(()=>{});sessionStorage.removeItem('wallwar-session');session=null;s=null;draftKey=started=finished=passiveKey='';mode='move';rot=0;$('match').hidden=true;$('draft').hidden=true;$('celebrate').hidden=true;$('startFx').hidden=true;$('lobby').hidden=false;menu('home');error();}
async function enter(kind){if(busy)return;busy=true;try{
 if(!catalog.length)catalog=(await api('catalog')).cards;
 const name=$('name').value.trim()||fruit(),code=$('code').value.trim();if(kind==='join'&&code.length!==4)throw Error('숫자 4자리를 입력하세요.');
 const ai=kind==='local'&&$('aiMode').checked,n=+(kind==='local'?'count':'onlineCount').value;
 const localNames=[...$('localNames').querySelectorAll('input')].map((v,i)=>i===0?(v.value.trim()||name):ai?'AI '+i:(v.value.trim()||fruit()));
 const v=await api(kind==='join'?'join':'create',kind==='join'?{code,name,token:localStorage.getItem('wallwar-room-'+code)}:{n,local:kind==='local'||kind==='training',ai,difficulty:$('difficulty').value,training:kind==='training',timer:kind==='create'?+$('turnTimer').value:0,trainingCards:[...$('trainingCards').querySelectorAll(':checked')].map(v=>v.value),name,names:localNames});
 session={code:v.code,token:v.token};if(!v.local)localStorage.setItem('wallwar-room-'+v.code,v.token);sessionStorage.setItem('wallwar-session',JSON.stringify(session));draftKey=started=finished='';mode='move';show(v);tone('card');
 }catch(e){error(e.message);tone('blocked');}finally{busy=false;}}
$('trainingStart').onclick=()=>enter('training');
$('local').onclick=()=>enter('local');$('create').onclick=()=>enter('create');$('join').onclick=()=>enter('join');$('leave').onclick=lobby;
function burst(k='move',x=innerWidth/2,y=innerHeight/2){const b=document.createElement('div');b.className='burst';b.style.left=x+'px';b.style.top=y+'px';b.style.setProperty('--burst',({wall:'#f3bb68',trap:'#c28cff',push:'#ff895a',blocked:'#ff536b',jump:'#a6f378'})[k]||'#81e6db');for(let i=0;i<12;i++){const p=document.createElement('i'),a=i*Math.PI/6,d=25+Math.random()*48;p.style.setProperty('--dx',Math.cos(a)*d+'px');p.style.setProperty('--dy',Math.sin(a)*d+'px');b.append(p);}document.body.append(b);setTimeout(()=>b.remove(),650);}
let point=null;document.addEventListener('pointerdown',e=>point=[e.clientX,e.clientY]);
const fxSounds={
 green:[[392,0,.16,'triangle',523],[659,.1,.24,'sine',784]],
 fire:[[210,0,.14,'sawtooth',130],[310,.08,.23,'triangle',190]],
 cloud:[[180,0,.16,'square',100],[760,.1,.2,'triangle',240]],
 wave:[[260,0,.32,'sine',520],[520,.15,.28,'triangle',260]],
 shatter:[[180,0,.1,'square',80],[480,.07,.09,'triangle',230],[120,.14,.22,'triangle',65]],
 sidekick:[[420,0,.11,'triangle',620],[620,.1,.16,'sine',380]],
 speed:[[580,0,.1,'triangle',900],[820,.08,.17,'sine',1100]],
 engine:[[105,0,.24,'sawtooth',145],[145,.12,.23,'triangle',95]],interest:[[880,0,.11,'sine',1175],[1175,.09,.14,'triangle',1568],[1568,.2,.22,'sine',1046]],tackle:[[150,0,.14,'square',85],[95,.1,.18,'triangle',55]],forget:[[520,0,.12,'triangle',390],[390,.12,.22,'sine',680]],taunt:[[330,0,.1,'sawtooth',440],[440,.09,.11,'square',330],[660,.18,.16,'triangle',520]],triple:[[610,0,.13,'sine',850],[980,.12,.18,'triangle',510]],
 fund:[[523,0,.12,'sine',523],[659,.09,.12,'sine',659],[784,.18,.22,'sine',784]],
 disrupt:[[780,0,.13,'sine',320],[320,.1,.2,'triangle',920]],
 hack:[[220,0,.09,'square',165],[165,.12,.15,'square',110]],
 jump:[[300,0,.2,'triangle',800],[640,.16,.17,'sine',360]],
 storm:[[160,0,.22,'sawtooth',75],[440,.12,.2,'triangle',180],[720,.25,.28,'sine',310]],door:[[220,0,.16,'square',130],[360,.11,.2,'triangle',220]]
};
function augmentFx(id,x,y){
 const profile=styles[id];if(!profile){tone(id);burst(id,x,y);return;}
 const [color,index]=profile;try{if(sound){const t=audio(),f=190+index*29,waves=['sine','triangle','square','sawtooth'];
  if(fxSounds[id])for(const [hz,delay,duration,type,end] of fxSounds[id])note(hz,t+delay,duration,type,.035,end);
  else for(let k=0;k<3;k++){const hz=f*[1,1.18+(index%4)*.08,1.5+(index%3)*.12][k];note(hz,t+k*(.045+(index%3)*.025),.12+(index%4)*.035,waves[index%4],.035,hz*(k===2?.78:1.08));}
 }}catch{}
 const elx=document.createElement('div');elx.className='augmentFx fx-'+prefs.effects;elx.style.left=x+'px';elx.style.top=y+'px';elx.style.setProperty('--fx',color);elx.style.setProperty('--spin',(index%2?1:-1)*(35+index*12)+'deg');
 const emblem=document.createElement('div');emblem.className='fxEmblem';emblem.innerHTML=icon(id);elx.append(emblem);
 const ring=document.createElement('i');ring.className='fxRing';elx.append(ring);
 const count={low:4,normal:10,high:20}[prefs.effects];for(let k=0;k<count;k++){const p=document.createElement('i'),a=(k/count*2*Math.PI)+index*.19,r=35+((k*17+index*11)%45);p.className='fxParticle shape'+(index%3);p.style.setProperty('--dx',Math.cos(a)*r+'px');p.style.setProperty('--dy',Math.sin(a)*r+'px');elx.append(p);}
 document.body.append(elx);setTimeout(()=>elx.remove(),900);
}
function showEffect(e){if(!e)return;let x=innerWidth/2,y=innerHeight/2;const matrix=layer?.getScreenCTM();if(matrix&&Number.isInteger(e.x)&&Number.isInteger(e.y)){const p=new DOMPoint(e.x*60+30,e.y*60+30).matrixTransform(matrix);x=p.x;y=p.y;}for(const id of e.ids||[]){if(id==='coin')continue;augmentFx(id,x,y);const c=card(id);if(c)notice(id==='fund'?'기본금 · 벽 +5':c[1]+' 발동',id==='fund'?'fundNotice':'');}
 if(e.coinFlips){coinTossShow(e.coinFlips);const result=e.coinFlips.map(v=>v?'앞면':'뒷면').join(' · ');notice('동전던지기 · '+result+(e.coinFlips.filter(Boolean).length?' · 이동 '+e.coinFlips.filter(Boolean).length+'회':' · 이동 없음'));}
 if(e.interest){const owner=e.interest.owner,pawn=$('board').querySelector('[data-pawn="'+owner+'"]');if(pawn){const box=pawn.getBoundingClientRect(),plus=document.createElement('div');plus.className='interestGain';plus.textContent='+'+e.interest.amount;plus.style.left=(box.left+box.width/2)+'px';plus.style.top=(box.top+5)+'px';document.body.append(plus);setTimeout(()=>plus.remove(),1050);augmentFx('interest',box.left+box.width/2,box.top+box.height/2);}notice('이자 · 벽 +'+e.interest.amount,'fundNotice');}
 if(e.tackle){const attacker=$('board').querySelector('[data-pawn="'+e.tackle.attacker+'"]'),victim=$('board').querySelector('[data-pawn="'+e.tackle.target+'"]');if(victim){victim.classList.remove('tackleFall');void victim.getBoundingClientRect();victim.classList.add('tackleFall');setTimeout(()=>victim.classList.remove('tackleFall'),850);const box=victim.getBoundingClientRect();burst('push',box.left+box.width/2,box.top+box.height/2);}if(attacker&&victim){const a=attacker.getBoundingClientRect(),b=victim.getBoundingClientRect(),hit=document.createElement('div');hit.className='tackleHit';hit.style.left=(a.left+a.width/2)+'px';hit.style.top=(a.top+a.height/2)+'px';hit.style.setProperty('--tx',(b.left-a.left)+'px');hit.style.setProperty('--ty',(b.top-a.top)+'px');document.body.append(hit);setTimeout(()=>hit.remove(),500);}augmentFx('tackle',x,y);tone('tackle');}
 if(e.ids?.includes('forget')){const pawn=$('board').querySelector('[data-pawn="'+e.by+'"]');if(pawn){const box=pawn.getBoundingClientRect(),bubble=document.createElement('div');bubble.className='forgetBubble';bubble.textContent='☁️ ?';bubble.style.left=(box.left+box.width/2)+'px';bubble.style.top=box.top+'px';document.body.append(bubble);setTimeout(()=>bubble.remove(),1000);}}
 if(e.ids?.includes('taunt')){for(const pawn of $('board').querySelectorAll('[data-pawn]')){const box=pawn.getBoundingClientRect(),mark=document.createElement('div');mark.className='tauntMark';mark.textContent='😛';mark.style.left=(box.left+box.width/2)+'px';mark.style.top=box.top+'px';document.body.append(mark);setTimeout(()=>mark.remove(),1100);}}
 if(e.freeze&&layer){for(const w of e.freeze.parts||[e.freeze]){const line=wallStroke(w,'#d8f8ff',25);line.style.filter='drop-shadow(0 0 8px #51d9ff)';line.style.opacity='0';layer.append(line);const a=el('animate',{attributeName:'opacity',values:'0;1;.45;1',dur:'.75s',fill:'freeze'},line);a.beginElement();const wx=w.o==='H'?w.x*60+30:(w.x+1)*60,wy=w.o==='V'?w.y*60+30:(w.y+1)*60;for(let k=0;k<4;k++){const shard=el('g',{transform:`translate(${wx} ${wy}) rotate(${k*45})`,'pointer-events':'none'});el('path',{d:'M0 -24 L7 -5 L20 0 L7 5 L0 24 L-7 5 L-20 0 L-7 -5 Z',fill:'#bdf5ff',stroke:'#f1ffff','stroke-width':2},shard);layer.append(shard);const pop=el('animateTransform',{attributeName:'transform',type:'scale',additive:'sum',values:'0.15;1.2;1',dur:'.42s',begin:`${k*.045}s`,fill:'freeze'},shard);pop.beginElement();setTimeout(()=>shard.remove(),650);}setTimeout(()=>line.remove(),900);}burst('blocked',x,y);tone('triple');notice('트리플 악셀 · 주변 벽 빙결');}
 if(layer&&e.ids?.includes('green')&&Number.isInteger(e.x)&&Number.isInteger(e.y)){
  const root=el('g',{class:'greenFlash','pointer-events':'none'});greenMark({x:e.x,y:e.y,dir:e.dir||0},root);
  setTimeout(()=>root.remove(),900);
 }
 if(e.ids?.includes('storm')){const panel=document.querySelector('.boardpanel');panel.classList.remove('stormImpact');void panel.offsetWidth;panel.classList.add('stormImpact');setTimeout(()=>panel.classList.remove('stormImpact'),650);if(layer){const g=el('g',{'pointer-events':'none'}),cx=e.x*60+30,cy=e.y*60+30;el('circle',{cx,cy,r:25,fill:'none',stroke:'#a8e8ff','stroke-width':5},g);const a=el('animateTransform',{attributeName:'transform',type:'rotate',from:'0 '+cx+' '+cy,to:'360 '+cx+' '+cy,dur:'.7s',fill:'freeze'},g);a.beginElement();const f=el('animate',{attributeName:'opacity',from:'.8',to:'0',dur:'.7s',fill:'freeze'},g);f.beginElement();setTimeout(()=>g.remove(),750);}}
 if(layer&&e.ids?.some(id=>['cloud','concrete','childzone'].includes(id))){
  const id=e.ids.find(id=>['cloud','concrete','childzone'].includes(id)),size=['cloud','childzone'].includes(id)?3:1;
  const ox=e.x-(size===3?1:0),oy=e.y-(size===3?1:0),root=el('g',{transform:'translate('+(ox*60+size*30)+' '+(oy*60+size*30)+')','pointer-events':'none'}),pulse=el('g',{},root);
  el('rect',{x:-size*30,y:-size*30,width:size*60,height:size*60,rx:12,fill:'none',stroke:id==='childzone'?'#ffe27a':id==='cloud'?'#d9e8ff':'#d0dce9','stroke-width':5},pulse);
  const a=el('animateTransform',{attributeName:'transform',type:'scale',values:'.65;1.15;1',dur:'.65s',fill:'freeze'},pulse);a.beginElement();
  const f=el('animate',{attributeName:'opacity',values:'1;1;0',dur:'.8s',fill:'freeze'},root);f.beginElement();setTimeout(()=>root.remove(),850);
 }
 if(e.ids?.includes('engine')&&layer&&e.origin&&Number.isInteger(e.x)){const steps=Math.max(Math.abs(e.x-e.origin.x),Math.abs(e.y-e.origin.y),1);for(let k=0;k<steps;k++){const x=(e.origin.x+(e.x-e.origin.x)*k/steps)*60+30,y=(e.origin.y+(e.y-e.origin.y)*k/steps)*60+30;const smoke=el('circle',{cx:x,cy:y,r:12,fill:'#a8b6c5',opacity:.65,'pointer-events':'none'});const a=el('animate',{attributeName:'opacity',from:'.65',to:'0',dur:'.7s',fill:'freeze'},smoke);a.beginElement();setTimeout(()=>smoke.remove(),750);}}
 if(e.ids?.includes('sidekick')){const pawn=$('board').querySelector('[data-pawn="'+e.by+'"]');if(pawn&&e.origin){
  const points=[e.origin,...(e.trail||[{x:e.x,y:e.y}])].map(v=>(v.x-e.x)*60+' '+(v.y-e.y)*60).join(';');
  const a=el('animateTransform',{attributeName:'transform',type:'translate',values:points,dur:'.6s',fill:'remove'},pawn);a.beginElement();setTimeout(()=>a.remove(),650);}}
 if(e.strike&&matrix){for(const c of e.strike.cells){const bolt=el('path',{d:'M'+(c.x*60+35)+' '+(c.y*60-18)+' l-20 35 h18 l-10 34 28 -43 h-19 z',fill:'#fff5a0',stroke:'#a9e4ff','stroke-width':3,'pointer-events':'none'});setTimeout(()=>bolt.remove(),650);const p=new DOMPoint(c.x*60+30,c.y*60+30).matrixTransform(matrix);augmentFx('cloud',p.x,p.y);burst('blocked',p.x,p.y);}tone('jump');}
 if(e.ids?.some(id=>['shatter','wave'].includes(id))){burst('wall',x,y);tone('wall');}
 if(e.ids?.includes('wave')&&layer&&Number.isInteger(e.dir))waveAnimation(e);
 if(e.ids?.includes('bomb'))bombFx(e);if(e.explosion)bombFx(e.explosion,true);
 if(e.ids?.includes('reverse')&&prefs.effects!=='low'){const b=document.querySelector('.boardpanel');b.classList.remove('flip-x','flip-y');void b.offsetWidth;b.classList.add('flip-'+e.axis);setTimeout(()=>b.classList.remove('flip-x','flip-y'),600);}
 if(prefs.effects!=='low'&&e.ids?.some(id=>['jump','push','shatter','wave','trap','speed','split'].includes(id))){const b=document.querySelector('.boardpanel');b.classList.remove('impact');void b.offsetWidth;b.classList.add('impact');setTimeout(()=>b.classList.remove('impact'),420);}
 if(e.ids?.includes('jump')&&prefs.effects!=='low'){const pawn=$('board').querySelector('[data-pawn="'+e.by+'"]');if(pawn){const a=document.createElementNS(ns,'animateTransform');for(const [k,v] of Object.entries({attributeName:'transform',type:'translate',values:'0 0; 0 -20; 0 0',dur:'.45s',fill:'remove'}))a.setAttribute(k,v);pawn.append(a);a.beginElement();setTimeout(()=>a.remove(),550);}}
}
function waveAnimation(e){if(!Number.isInteger(e.x)||!Number.isInteger(e.y))return;const d=e.dir,start=[{x:0,y:e.y},{x:e.x,y:0},{x:8,y:e.y},{x:e.x,y:8}][d];if(!start)return;
 const root=el('g',{transform:'translate('+(start.x*60+30)+' '+(start.y*60+30)+') rotate('+d*90+')','pointer-events':'none'}),front=el('g',{},root);
 el('path',{d:'M-110 -29 Q-75 -22 -48 -30 Q-15 -35 15 -28 Q35 -12 24 0 Q35 15 15 29 Q-20 35 -48 28 Q-80 21 -110 29 Z',fill:'#168fd5',opacity:.83},front);
 el('path',{d:'M-105 -18 Q-75 -9 -48 -18 T8 -18 M-99 0 Q-65 10 -37 0 T12 0 M-103 18 Q-70 27 -42 18 T8 18',fill:'none',stroke:'#80ddff','stroke-width':3,'stroke-linecap':'round',opacity:.85},front);
 el('path',{d:'M10 -28 Q27 -19 17 -10 Q34 0 18 10 Q29 20 10 29',fill:'none',stroke:'#e0faff','stroke-width':7,'stroke-linecap':'round'},front);
 const a=el('animateTransform',{attributeName:'transform',type:'translate',from:'0 0',to:'480 0',dur:'1s',fill:'freeze'},front);a.beginElement();
 const fade=el('animate',{attributeName:'opacity',values:'0;1;1;0',keyTimes:'0;.08;.88;1',dur:'1.1s',fill:'freeze'},root);fade.beginElement();setTimeout(()=>root.remove(),1200);
}
function bombFx(e,fall=false){if(!layer||!Number.isInteger(e.x)||!Number.isInteger(e.y))return;const x=e.x*60+60,y=e.y*60+60;
 const root=el('g',{'pointer-events':'none'}),ball=el('g',{},root);el('circle',{cx:0,cy:0,r:13,fill:'#27334a',stroke:'#ffad72','stroke-width':3},ball);el('path',{d:'M3 -12 Q7 -21 15 -17',fill:'none',stroke:'#ffcf84','stroke-width':3},ball);
 const from=fall?[x,y-200]:[(e.origin?.x??e.x)*60+30,(e.origin?.y??e.y)*60+30];
 const a=el('animateTransform',{attributeName:'transform',type:'translate',values:fall?from.join(' ')+';'+x+' '+y:from.join(' ')+';'+((from[0]+x)/2)+' '+(Math.min(from[1],y)-90)+';'+x+' '+y,dur:fall?'.55s':'.7s',fill:'freeze'},ball);a.beginElement();
 if(fall)setTimeout(()=>{if(root.isConnected){root.remove();const m=layer?.getScreenCTM();if(m){const p=new DOMPoint(x,y).matrixTransform(m);burst('blocked',p.x,p.y);tone('wall');}}},560);
 else setTimeout(()=>root.remove(),750);
}
async function action(a){if(busy||!session)return;busy=true;error();try{const v=await api('action',{...session,action:a});mode='move';rot=0;aim=null;show(v);}catch(e){error(e.message);tone('blocked');}finally{busy=false;}}
function notice(label,kind=''){const n=$('eventNotice');n.textContent=label;n.className='eventNotice '+kind;n.hidden=false;clearTimeout(notice.timer);notice.timer=setTimeout(()=>n.hidden=true,1250);}
function show(v){if(s?.game?.finishedAt&&!v.game?.finishedAt){finished=started=passiveKey='';draftDelayRound=-1;$('celebrate').hidden=true;mode='move';}const changed=s&&v.version!==s.version;s=v;$('lobby').hidden=true;$('match').hidden=false;if(v.cards)catalog=v.cards;render();if(changed&&v.effect){showEffect(v.effect);if(v.game?.finishedAt)tone('win');}}
function coinTossShow(flips){clearTimeout(coinTimer);const overlay=$('coinOverlay'),face=$('coinFace'),result=$('coinResult');overlay.hidden=false;let i=0;const toss=()=>{if(i>=flips.length){coinTimer=setTimeout(()=>overlay.hidden=true,1500);return;}face.classList.remove('toss');void face.offsetWidth;face.classList.add('toss');face.dataset.side='';face.textContent='?';result.textContent='동전을 던집니다…';tone('coin');const side=flips[i++];coinTimer=setTimeout(()=>{face.dataset.side=side?'front':'back';face.textContent=side?'앞':'뒤';result.textContent=side?'앞면 · 이동 기회 +1':'뒷면 · 던지기 종료';coinTimer=setTimeout(toss,420);},450);};toss();}
function draft(g,seat){const p=g.players[seat],key=[s.code,g.round,seat,p.choosing,p.rerolled,p.offer.join(',')].join('|');
 if(!g.players.some(v=>v.choosing)){$('draft').hidden=true;draftKey='';return;}
 if(g.round>0&&draftDelayRound!==g.round){const round=g.round;draftDelayRound=round;draftDelayUntil=Date.now()+2000;draftKey='round-delay-'+round;$('draft').hidden=false;$('deck').hidden=true;$('choices').replaceChildren();$('reroll').hidden=true;$('draftTitle').textContent='추가 증강 준비';$('draftHeading').textContent='잠시 후 카드가 열립니다';$('waiting').textContent='2';setTimeout(()=>{if(s?.game?.round===round&&draftDelayRound===round)$('waiting').textContent='1';},1000);setTimeout(()=>{if(s?.game?.round===round){draftDelayUntil=0;draftKey='';render();}},2000);return;}
 if(g.round>0&&Date.now()<draftDelayUntil){$('draft').hidden=false;$('deck').hidden=true;$('reroll').hidden=true;$('draftTitle').textContent='추가 증강 준비';$('draftHeading').textContent='잠시 후 카드가 열립니다';$('waiting').textContent=String(Math.ceil((draftDelayUntil-Date.now())/1000));return;}
 $('draft').hidden=false;if(key===draftKey)return;draftKey=key;$('choices').replaceChildren();$('waiting').textContent='';$('reroll').hidden=true;$('deck').hidden=!p.choosing;
 $('draftTitle').textContent=g.round?'추가 증강 · 라운드 '+g.round:'첫 증강';$('draftHeading').textContent=p.choosing?p.name+' · 카드 선택':'다른 플레이어 선택 대기 중';
 if(!p.choosing){$('waiting').textContent='모두 선택하면 경기가 시작됩니다.';return;}
 $('reroll').disabled=p.rerolled;$('reroll').textContent=p.rerolled?'다시 뽑기 사용 완료':'다시 뽑기';
 const shuffle=!p.rerolled,delay=shuffle?2000:292;$('deck').className='deck'+(shuffle?' shuffle':'');if(shuffle)paperShuffle();
 const current=key;setTimeout(()=>{if(draftKey!==current||$('draft').hidden)return;for(const [i,id] of p.offer.entries()){const c=card(id);if(!c)continue;const slot=document.createElement('div');slot.className='dealSlot';slot.style.animationDelay=(i*542)+'ms';const b=cardElement(c,()=>action({type:'card',id}));b.disabled=true;slot.append(b);$('choices').append(slot);setTimeout(()=>{if(draftKey===current)tone('deal');},i*542);}
 setTimeout(()=>{if(draftKey!==current||$('draft').hidden)return;for(const b of $('choices').querySelectorAll('button'))b.disabled=false;$('reroll').hidden=false;},1709);
 },delay);
}
$('reroll').onclick=()=>action({type:'reroll'});
const ns='http://www.w3.org/2000/svg';let layer=null,angle=0;
function el(tag,attrs={},parent=layer){const n=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);parent.append(n);return n;}
let touchChoice='';const touchDevice=()=>matchMedia('(pointer: coarse)').matches||innerWidth<=760;
function confirmTouch(key){if(!touchDevice())return true;if(touchChoice===key){touchChoice='';return true;}touchChoice=key;notice('같은 위치를 다시 누르면 실행합니다');return false;}
function target(n,fn,label){n.classList.add('target');n.setAttribute('role','button');n.setAttribute('tabindex','0');n.setAttribute('aria-label',label);n.onclick=()=>{if((label==='벽 설치'||(label==='이동 위치'&&n.moveOption?.skills?.length))&&!confirmTouch(label+':'+n.getAttribute('cx')+':'+n.getAttribute('cy'))){n.onpointerenter?.();n.dispatchEvent(new Event('focus'));return;}fn();};n.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fn();}};}
function line(w,color,width,opacity=1){const x=w.o==='H'?w.x*60+4:(w.x+1)*60,y=w.o==='H'?(w.y+1)*60:w.y*60+4,len=(w.len||2)*60-8;return el('line',{x1:x,y1:y,x2:w.o==='H'?x+len:x,y2:w.o==='H'?y:y+len,stroke:color,'stroke-width':width,'stroke-linecap':'butt',opacity,'pointer-events':'none'});}
function wallStroke(w,color,width,opacity=1){const h=w.o==='H',x=h?w.x*60:(w.x+1)*60,y=h?(w.y+1)*60:w.y*60,len=(w.len||2)*60;
 return el('line',{x1:x,y1:y,x2:h?x+len:x,y2:h?y:y+len,stroke:color,'stroke-width':width,opacity,'stroke-linecap':'square','pointer-events':'none'});}
const vectors=[[1,0],[0,1],[-1,0],[0,-1]],aimModes=['wave','walk','bomb','green','cloud','storm','childzone'];
function aimPreview(g){const old=layer.querySelector('#aimPreview');old?.remove();if(!aim||!aimModes.includes(mode))return;
 const root=el('g',{id:'aimPreview','pointer-events':'none'}),{x,y}=aim;
 if(mode==='freeze'){const [dx,dy]=vectors[rot];for(const k of [-1,0,1]){const cx=x-dy*k,cy=y+dx*k;if(cx>=0&&cx<9&&cy>=0&&cy<9)el('rect',{x:cx*60+3,y:cy*60+3,width:54,height:54,fill:'#80dfff',opacity:.4,'pointer-events':'none'},root);}}
 if(mode==='wave'){const horizontal=rot%2===0;el('rect',{x:horizontal?2:x*60+3,y:horizontal?y*60+3:2,width:horizontal?536:54,height:horizontal?54:536,rx:9,fill:'#36baff',opacity:.38,stroke:'#b2f3ff','stroke-width':2},root);const arrow=el('text',{x:270,y:horizontal?y*60+39:270,'text-anchor':'middle','font-size':36,'font-weight':900,fill:'#fff','paint-order':'stroke','stroke':'#0878bd','stroke-width':5,transform:'rotate('+(rot*90)+' '+(horizontal?270:x*60+30)+' '+(horizontal?y*60+30:270)+')'},root);arrow.textContent='➜';}
 if(mode==='walk'){if(!g.walkOptions.some(v=>v.x===x&&v.y===y&&v.dir===rot))return;walkMark({x,y,dir:rot},root,.7);}
 if(mode==='green'&&x+(rot%2?0:1)<9&&y+(rot%2?1:0)<9)greenMark({x,y,dir:rot},root); if(mode==='cloud'&&x>=1&&y>=1&&x<=7&&y<=7)zoneMark(x-1,y-1,3,mode,root);if(mode==='childzone'&&x>=1&&y>=1&&x<=7&&y<=7)zoneMark(x-1,y-1,3,'childzone',root);if(mode==='storm'&&x>=1&&y>=1&&x<=7&&y<=7){const ox=x-1,oy=y-1;el('rect',{x:ox*60+3,y:oy*60+3,width:174,height:174,rx:12,fill:'#65bfff',opacity:.12,stroke:'#b2e8ff','stroke-width':3},root);for(let cy=0;cy<3;cy++)for(let cx=0;cx<3;cx++){const px=ox+cx,py=oy+cy,nx=ox+2-cy,ny=oy+cx;el('path',{d:'M'+(px*60+20)+' '+(py*60+30)+' Q'+(px*60+48)+' '+(py*60+7)+' '+(nx*60+40)+' '+(ny*60+30)+' M'+(nx*60+35)+' '+(ny*60+21)+' L'+(nx*60+41)+' '+(ny*60+30)+' L'+(nx*60+30)+' '+(ny*60+31),fill:'none',stroke:'#bcf1ff','stroke-width':2.5,'stroke-linecap':'round','stroke-linejoin':'round',opacity:.48},root);}}
 if(mode==='bomb'&&x<8&&y<8){const p=g.players[g.turn],r=rot%2?3:2;if(x>=p.x-r&&y>=p.y-r&&x+1<=p.x+r&&y+1<=p.y+r)el('rect',{x:x*60+3,y:y*60+3,width:114,height:114,rx:10,fill:'#ff8657',opacity:.4,stroke:'#ffd2a7','stroke-width':3},root);}
}
function greenMark(v,parent=layer){const w=v.dir%2?60:120,h=v.dir%2?120:60;
 const root=el('g',{class:'greenZone','pointer-events':'none'},parent);
 el('rect',{x:v.x*60+4,y:v.y*60+4,width:w-8,height:h-8,rx:7,fill:'#24c86b','fill-opacity':.28,stroke:'#7dffa3','stroke-width':4,'stroke-dasharray':'10 5',class:'greenBorder'},root);
}
function fireMark(f,g){const x=f.x*60,y=f.y*60,age=Math.max(.12,Math.min(1,(f.until-g.ply)/(4*g.n)));
 const root=el('g',{transform:'translate('+x+' '+y+')',opacity:age,'pointer-events':'none'});
 const a='M5 54 Q2 44 5 35 Q8 26 5 18 Q2 9 7 6 Q15 2 24 6 Q31 9 37 5 Q45 2 54 6 Q58 17 54 27 Q52 37 56 47 Q58 53 53 55 Q43 57 36 53 Q27 49 20 54 Q11 58 5 54 Z';
 const b='M5 54 Q1 43 6 34 Q10 26 4 17 Q1 8 7 6 Q15 0 24 5 Q32 10 37 4 Q45 0 54 6 Q59 17 53 27 Q50 37 57 47 Q60 54 53 55 Q43 59 36 52 Q27 47 20 54 Q11 60 5 54 Z';
 const edge=el('path',{d:a,fill:'none',stroke:'#ff712b','stroke-width':3.5,'stroke-linejoin':'round'},root);
 el('animate',{attributeName:'d',values:a+';'+b+';'+a,dur:'.8s',repeatCount:'indefinite'},edge);
 const glow=el('path',{d:a,fill:'none',stroke:'#ffc067','stroke-width':1.2,'stroke-dasharray':'5 10'},root);
 el('animate',{attributeName:'stroke-dashoffset',from:0,to:-30,dur:'.65s',repeatCount:'indefinite'},glow);
}
function zoneMark(x,y,size,type,parent=layer){const a=x*60,b=y*60,d=size*60;
 if(type==='green'){el('rect',{x:a+3,y:b+3,width:d-6,height:d-6,rx:9,fill:'#44d77e','fill-opacity':.15,stroke:'#6cf29a','stroke-width':5,'stroke-dasharray':'10 5','pointer-events':'none'},parent);return;}
 if(type==='childzone'){el('rect',{x:a+3,y:b+3,width:d-6,height:d-6,rx:9,fill:'#ffda5b','fill-opacity':.1,stroke:'#ffe27a','stroke-width':4,'stroke-dasharray':'8 5','pointer-events':'none'},parent);for(let k=1;k<3;k++){el('path',{d:`M${a+k*60} ${b+5} V${b+d-5} M${a+5} ${b+k*60} H${a+d-5}`,fill:'none',stroke:'#ffe27a','stroke-width':1,opacity:.45},parent);}return;}
 const root=el('g',{opacity:.9,'pointer-events':'none'},parent);
 el('rect',{x:a+4,y:b+4,width:d-8,height:d-8,rx:25,fill:'#8e9bab','fill-opacity':.24,stroke:'#c4d0dc','stroke-opacity':.48,'stroke-width':3},root);
 for(let k=0;k<5;k++)el('ellipse',{cx:a+32+k*(d-64)/4,cy:b+d*.48+Math.sin(k*2)*18,rx:33,ry:25,fill:k%2?'#a9b3bf':'#7f8a9b',opacity:.88},root);
}
function walkMark(v,parent=layer,opacity=1){const root=el('g',{transform:'translate('+(v.x*60+30)+' '+(v.y*60+30)+') rotate('+v.dir*90+')',opacity,'pointer-events':'none'},parent);
 el('rect',{x:-25,y:-22,width:110,height:44,rx:9,fill:'#176f75',stroke:'#79e5dd','stroke-width':3},root);
 el('path',{d:'M-15 0 H65 M52 -12 L67 0 L52 12',fill:'none',stroke:'#b6fff5','stroke-width':5,'stroke-linecap':'round','stroke-linejoin':'round'},root);}
function bindAim(board,g){board.onpointermove=null;board.onclick=null;if(!aimModes.includes(mode))return;
 const locate=e=>{const m=layer.getScreenCTM();if(!m)return null;const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());const x=Math.floor(p.x/60),y=Math.floor(p.y/60);return x>=0&&x<9&&y>=0&&y<9?{x,y}:null;};
 board.onpointermove=e=>{const p=locate(e);if(p&&(p.x!==aim?.x||p.y!==aim?.y)){aim=p;aimPreview(g);}};
 board.onclick=e=>{const p=locate(e);if(!p)return;aim=p;aimPreview(g);if(!confirmTouch(mode+':'+p.x+':'+p.y+':'+rot))return;if(mode==='walk'&&!g.walkOptions.some(v=>v.x===p.x&&v.y===p.y&&v.dir===rot)){error('이동로 사이에 벽이 없고 두 칸이 보드 안에 있어야 합니다.');return;}
  if(mode==='freeze'){action({type:'freeze',...p,dir:rot});return;}
  if(mode==='bomb'){const t=g.players[g.turn];const r=rot%2?3:2;if(p.x>7||p.y>7||p.x<t.x-r||p.y<t.y-r||p.x+1>t.x+r||p.y+1>t.y+r){error('선택한 범위 안에 들어오는 2×2 위치를 고르세요.');return;}}
  action({type:mode,...p,dir:rot,...(mode==='bomb'?{range:rot%2?3:2}:{})});};aimPreview(g);
}
function draw(g,can,seat){clearMovePreview();const board=$('board');board.replaceChildren();board.onpointermove=null;board.onclick=null;angle=s.local?0:(g.n===2?[180,0]:[180,90,0,-90])[seat];
 const defs=el('defs',{},board),pat=el('pattern',{id:'tiles',width:120,height:120,patternUnits:'userSpaceOnUse'},defs);
 for(const [x,y,alt] of [[0,0,0],[60,0,1],[0,60,1],[60,60,0]])el('rect',{x:x+2,y:y+2,width:56,height:56,rx:7,fill:g.nightmare?(alt?'#10182d':'#0c1326'):(alt?'#253347':'#29394e')},pat);
 layer=el('g',{transform:'rotate('+angle+' 270 270)'},board);el('rect',{width:540,height:540,fill:g.nightmare?'#080e1c':'#101925'});el('rect',{width:540,height:540,fill:'url(#tiles)'});
 const myGoal=g.goals[seat],goalCells=Array.from({length:9},(_,k)=>myGoal==='top'?{x:k,y:0}:myGoal==='bottom'?{x:k,y:8}:myGoal==='left'?{x:0,y:k}:{x:8,y:k});if(!g.nightmare)for(const c of goalCells)el('rect',{x:c.x*60+3,y:c.y*60+3,width:54,height:54,rx:7,fill:dark[seat],'fill-opacity':.52,stroke:colors[seat],'stroke-opacity':.65,'stroke-width':2,'pointer-events':'none'});
 if(!g.nightmare)for(const p of g.players){if(p.x===null||p.hacked||!p.cards.includes('pressure'))continue;const x=Math.max(0,p.x-1)*60,y=Math.max(0,p.y-1)*60,w=(Math.min(8,p.x+1)-Math.max(0,p.x-1)+1)*60,h=(Math.min(8,p.y+1)-Math.max(0,p.y-1)+1)*60;el('rect',{x:x+3,y:y+3,width:w-6,height:h-6,rx:9,fill:'#ff58ad','fill-opacity':.07,stroke:'#ff66b5','stroke-width':4,'stroke-dasharray':'9 5','pointer-events':'none'});}
 if(!g.nightmare&&g.path.length)for(let k=1;k<g.path.length;k++){const p=g.path[k],prev=g.path[k-1],angle=Math.atan2(p.y-prev.y,p.x-prev.x)*180/Math.PI+45;
  el('path',{d:'M-9 2 L9 -9 L2 10 L-2 5 Z',transform:'translate('+(p.x*60+30)+' '+(p.y*60+30)+') rotate('+angle+')',fill:'#ffe16b',stroke:'#594414','stroke-width':1.5,'pointer-events':'none'});}
 for(const t of g.nightmare?[]:g.traps){const cx=t.x*60+30,cy=t.y*60+30,pts=[];for(let k=0;k<24;k++){const a=k*Math.PI/12,r=k%2?13:19;pts.push((cx+Math.cos(a)*r)+','+(cy+Math.sin(a)*r));}el('polygon',{points:pts.join(' '),fill:'#9cabbc',stroke:'#d9e2ec','stroke-width':1.5});el('circle',{cx,cy,r:8,fill:'#43536a',stroke:'#d9e2ec','stroke-width':2});}
 for(const w of g.nightmare?[]:g.walls){const color=dark[w.owner]||'#a95a24',frost=w.frozen?Math.max(.08,Math.min(1,((w.thawAt||g.ply+1)-g.ply)/3)):0;
  wallStroke(w,w.concrete?'#9da8b5':'#111827',17);if(w.frozen)wallStroke(w,'#54d8ff',21,frost);wallStroke(w,color,11);
  if(w.special)wallStroke(w,'#a9b2bd',3);if(w.firewall)wallStroke(w,'#ff783e',5);
 }
 for(const f of g.nightmare?[]:g.fires||[])fireMark(f,g);
 for(const w of g.nightmare?[]:g.walks)walkMark(w);
 for(const v of g.nightmare?[]:g.greens)greenMark({...v,dir:v.dir||0});for(const v of g.nightmare?[]:g.childZones||[])zoneMark(v.x-1,v.y-1,3,'childzone');
 for(const v of g.nightmare?[]:g.clouds)zoneMark(v.x,v.y,3,'cloud');
 for(const b of g.nightmare?[]:g.bombs){el('rect',{x:b.x*60+4,y:b.y*60+4,width:112,height:112,rx:10,fill:'#e8764d',opacity:.22,stroke:'#ffbc80','stroke-width':3,'stroke-dasharray':'8 5'});el('circle',{cx:b.x*60+60,cy:b.y*60+60,r:11,fill:'#ffac71'});}
 g.players.forEach((p,i)=>{if(p.x===null)return;const cx=p.x*60+30,cy=p.y*60+30,pawn=el('g',{'data-pawn':i});el('circle',{cx,cy,r:22,fill:colors[i],stroke:'#14202b','stroke-width':2,opacity:p.blur?.3:1,style:p.blur?'filter:blur(3px)':''},pawn);if(!p.blur){const t=el('text',{x:cx,y:cy+6,transform:'rotate('+(-angle)+' '+cx+' '+cy+')','text-anchor':'middle',fill:'#14202b','font-size':17,'font-weight':800,'pointer-events':'none'},pawn);t.textContent=/^P\d+$/i.test(p.name)?p.name.toUpperCase():Array.from(p.name||'?')[0];}
  if(p.hacked&&!p.blur){const h=el('g',{transform:'translate('+(cx-13)+' '+(cy-40)+') scale(.55)',color:'#c58aff','pointer-events':'none'},pawn);el('path',{d:glyphs.hack,fill:'currentColor',stroke:'#55248b','stroke-width':2,'fill-rule':'evenodd'},h);}
  if(p.paralyzed&&!p.blur){const mark=el('g',{class:'paralysisMark','pointer-events':'none'},pawn);el('circle',{cx,cy,r:27,fill:'none',stroke:'#ffe66b','stroke-width':3,'stroke-dasharray':'5 3'},mark);el('path',{d:'M'+(cx+12)+' '+(cy-29)+' l-7 12 h7 l-4 11 15 -16 h-9 l5 -7 z',fill:'#fff278',stroke:'#553900','stroke-width':1.5},mark);}
 });
 if(!can)return;const owner=s.local?g.turn:s.seat;
 if(mode==='bomb'){const p=g.players[g.turn],r=rot%2?3:2,x=Math.max(0,p.x-r),y=Math.max(0,p.y-r),w=Math.min(8,p.x+r)-x+1,h=Math.min(8,p.y+r)-y+1;el('rect',{x:x*60+3,y:y*60+3,width:w*60-6,height:h*60-6,rx:10,fill:'#ff9c61','fill-opacity':.08,stroke:'#ffae70','stroke-width':3,'stroke-dasharray':'9 6','pointer-events':'none'});}
 if(aimModes.includes(mode)){bindAim(board,g);return;}
 if(['nightmare','reverse','hack'].includes(mode))return;
 if(mode==='shatter'){for(const t of g.shatterOptions.filter(t=>t.o===(rot%2?'V':'H'))){const n=el('circle',{cx:t.x*60+30,cy:t.y*60+30,r:11,fill:'#ad463c',stroke:'#ffb0a0','stroke-width':2});target(n,()=>action({type:'shatter',x:t.x,y:t.y,o:t.o}),'분쇄 범위 선택');let preview=[];const on=()=>{preview.forEach(v=>v.remove());preview=t.cells.map(c=>el('rect',{x:c.x*60+4,y:c.y*60+4,width:52,height:52,rx:8,fill:'#ff7564',opacity:.4,'pointer-events':'none'}));};const off=()=>preview.forEach(v=>v.remove());n.onpointerenter=on;n.onpointerleave=off;n.onfocus=on;n.onblur=off;}return;}
 if(mode==='door'){for(const t of (g.doorOptions||[]).filter(t=>t.dir===rot%2)){const h=t.o==='H',n=el('circle',{cx:h?t.x*60+30:(t.x+1)*60,cy:h?(t.y+1)*60:t.y*60+30,r:11,fill:'#c9a9ff',opacity:.75,stroke:'#eee2ff','stroke-width':2});target(n,()=>action({type:'door',...t}),'도어로 벽 이동');n.onpointerenter=()=>{const dest={...t,x:t.x+(h?(t.dir?1:-1):0),y:t.y+(h?0:(t.dir?1:-1)),len:1};line(dest,'#d6b8ff',13,.3);};n.onpointerleave=()=>{layer.querySelectorAll('line').forEach(v=>{if(v.getAttribute('stroke')==='#d6b8ff')v.remove();});};}return;}
 if(mode==='wall'){for(const w of g.wallOptions.filter(w=>w.rot===(g.special&&g.special!=='split'?rot:0)&&w.o===(rot%2?'V':'H'))){const n=el('circle',{cx:(w.x+1)*60,cy:(w.y+1)*60,r:9,fill:dark[owner],stroke:colors[owner],'stroke-width':2});target(n,()=>action({type:'wall',...w}),'벽 설치');let preview=[];const on=()=>{preview.forEach(v=>v.remove());const parts=w.parts||[w];preview=[...parts.map(p=>line(p,w.special?'#ff9147':colors[owner],16,.95)),...parts.map(p=>line(p,w.special?'#56616e':dark[owner],7,.95))];};const off=()=>preview.forEach(v=>v.remove());n.onpointerenter=on;n.onpointerleave=off;n.onfocus=on;n.onblur=off;}}
 else{for(const p of g.options.filter(p=>mode==='push'?p.type==='push':p.type!=='push')){const n=el(p.type==='hammer'?'text':'circle',p.type==='hammer'?{x:p.x*60+30,y:p.y*60+38,'text-anchor':'middle','font-size':26}:{cx:p.x*60+30,cy:p.y*60+30,r:13,fill:dark[owner],stroke:colors[owner],'stroke-width':3});if(p.type==='hammer')n.textContent='🔨';n.moveOption=p;target(n,()=>action(p),'이동 위치');n.onpointerenter=()=>previewMove(p,g);n.onpointerleave=clearMovePreview;n.onfocus=()=>previewMove(p,g);n.onblur=clearMovePreview;}
 if(mode==='move')for(const p of g.blocked){const n=el('circle',{cx:p.x*60+30,cy:p.y*60+30,r:13,fill:'#b52d48',stroke:'#ff7589','stroke-width':3});target(n,()=>{const pt=new DOMPoint(p.x*60+30,p.y*60+30).matrixTransform(layer.getScreenCTM());augmentFx('security',pt.x,pt.y);error('철통 보안으로 인해 넘어갈 수 없습니다');},'철통 보안 차단');}}}
function render(){if(!s)return;const g=s.game;$('mode').textContent=g?.training?'훈련장':g?.ai?'AI전':s.local?'오프라인':'온라인 · '+s.code;if(!g){$('status').textContent='방 '+s.code+' · '+s.count+'/'+s.n+'명 대기';$('draft').hidden=true;$('board').replaceChildren();$('players').replaceChildren();$('ability').replaceChildren();$('limits').replaceChildren();if(s.count===s.n){const b=document.createElement('button');b.className='primary';b.textContent=s.ready?.includes(s.seat)?'준비 완료':'게임 준비';b.disabled=s.ready?.includes(s.seat);b.onclick=()=>roomAction('ready');$('ability').append(b);$('limits').textContent='모두 준비하면 시작합니다. ('+(s.ready?.length||0)+'/'+s.n+')';}return;}
 const pending=g.players.findIndex(p=>p.choosing),seat=s.local?(pending>=0?pending:g.turn):s.seat,turn=g.players[g.turn],can=(s.local||s.seat===g.turn)&&pending<0&&!g.finishedAt;
 $('status').textContent=g.finishedAt?'경기 종료':pending>=0?'증강 선택 중':turn.name+' 차례';draft(g,seat);
 $('players').replaceChildren();g.players.forEach((p,i)=>{const row=document.createElement('div');row.className='player'+(i===g.turn?' current':'');const head=document.createElement('div');head.className='playerHead';const dot=document.createElement('i');dot.className='dot';dot.style.background=colors[i];const name=document.createElement('strong');name.textContent=p.name;head.append(dot,name);for(const id of ['interest','tackle','childzone','outlaw','forget','backtrack','taunt','triple','accel','architect'])if(p.cards.includes(id)){const progress=passiveProgress(id,p);if(progress!==null){const badge=document.createElement('small');badge.className='passiveProgress'+(progress===0?' reset':'');badge.textContent=progress+'/3';badge.title=(card(id)?.[1]||id)+' 진행';head.append(badge);}}const stock=document.createElement('span');stock.className='stock';stock.textContent='벽 '+p.stock;head.append(stock);row.append(head);
 const badges=document.createElement('div');badges.className='badges';for(const id of p.cards){const c=card(id),b=document.createElement('span');b.className='miniCard';b.tabIndex=0;b.setAttribute('aria-label',c?c[1]+' · '+c[3]:id);b.innerHTML=icon(id);const label=document.createElement('span');label.className='miniLabel';label.textContent=c?.[1]||id;const tip=document.createElement('span');tip.className='augmentTip';tip.textContent=c?c[1]+' · '+c[3]:id;b.append(label,tip);badges.append(b);}row.append(badges);const states=[];if(p.hacked)states.push('해킹');if(p.silenced)states.push('액티브 제한');if(p.skip)states.push('이동 제한');if(p.paralyzed)states.push('마비');if(p.recoil)states.push('점프 반동');if(p.nightmareUntil>g.ply)states.push('암막');if(states.length){const st=document.createElement('div');st.className='stateBadge';st.textContent=states.join(' · ');row.append(st);}$('players').append(row);});
 $('move').disabled=!can||turn.skip||turn.recoil||turn.paralyzed||!!turn.buildLeft;$('wall').disabled=!can||turn.recoil||turn.paralyzed||!!turn.doubleLeft||!!turn.coinLeft||!turn.stock||g.pressure;$('rotate').hidden=!(['wall','shatter','wave','walk','freeze','green','bomb','door'].includes(mode)||turn.armed.includes('sidekick'))||!can;$('rotationHint').hidden=!can||!(['wall','shatter','wave','walk','green','bomb','door'].includes(mode)||turn.armed.includes('sidekick'));
 $('ability').replaceChildren();$('limits').replaceChildren();if(can){if(turn.buildLeft){const b=document.createElement('button');b.className='skipAction';b.textContent='추가 벽 건너뛰기';b.onclick=()=>action({type:'skip'});$('ability').append(b);}if(turn.doubleLeft===2){const b=document.createElement('button');b.className='cancelAction';b.textContent='1타2피 취소';b.onclick=()=>action({type:'cancelDouble'});$('ability').append(b);}if(turn.skip||turn.recoil||turn.paralyzed||turn.doubleLeft||turn.coinLeft){const b=document.createElement('button');b.className='skipAction';b.textContent=turn.coinLeft?'동전 이동 그만두기':'차례 넘기기';b.onclick=()=>action({type:'skip'});$('ability').append(b);}
 for(const id of (['move','wall'].includes(mode)?turn.cards:[])){const c=card(id);if(!c)continue;const spent=turn.spent[id]||0,limit=id==='speed'||id==='split'?2:1;if(!['speed','jump','cwall','plus','split','sidekick','illegal','double','nightmare','disrupt','reverse','trap','push','shatter','wave','walk','bomb','hack','green','cloud','freeze','coin','storm','door','childzone','forget','backtrack','taunt'].includes(id)||spent>=limit)continue;
 const armed=['speed','jump','cwall','plus','split','sidekick','illegal'].includes(id),b=document.createElement('button');b.textContent=armed?c[1]+(turn.armed.includes(id)?' 끄기':' 켜기'):c[1];b.title=c[3];b.disabled=turn.recoil||turn.skip||turn.paralyzed||turn.hacked||turn.silenced||!!turn.doubleLeft||!!turn.coinLeft||((moveOnlyCards.has(id)||id==='double')&&g.moveTechBlocked)||id==='forget'&&turn.stock<1;b.onclick=()=>{if(armed)action({type:'arm',id});else if(['trap','double','disrupt','coin','forget','backtrack','taunt'].includes(id))action({type:id});else{mode=id;rot=0;aim=null;render();}};$('ability').append(b);}
 if(['nightmare','hack'].includes(mode))g.players.forEach((p,i)=>{if(i===g.turn)return;const b=document.createElement('button');b.textContent=p.name+' 선택';b.onclick=()=>action({type:mode,target:i});$('ability').append(b);});
 if(mode==='reverse')for(const [axis,label] of [['x','좌우 반전'],['y','상하 반전']]){const b=document.createElement('button');b.textContent=label;b.onclick=()=>action({type:'reverse',axis});$('ability').append(b);}
 if(!['move','wall'].includes(mode)){const hint=document.createElement('p');hint.className='aimHint';hint.textContent=({wave:'칸을 고른 뒤 회전으로 해일 방향을 정하세요.',green:'2×1 구역의 시작 칸을 고르세요. 회전 버튼으로 방향을 바꿉니다.',cloud:'구름의 가운데 칸을 선택하세요.',childzone:'보호구역의 가운데 칸을 선택하세요. 노란 3×3이 이동 기술을 막습니다.',storm:'태풍 범위의 중앙 칸을 선택하세요. 안쪽 배치물이 시계 방향으로 한 번 돕니다.',door:'내 말에 붙은 벽을 고르세요. 회전으로 옮길 쪽을 정합니다.',walk:'시작 칸을 가리키고 클릭하세요. 회전 버튼으로 방향을 바꿉니다.',bomb:'2×2 폭탄의 시작 칸을 고르세요. 회전으로 '+(rot%2?'7×7':'5×5')+' 범위를 바꿉니다.',shatter:'내 주변에서 내 칸을 제외한 3×1 범위를 고르세요. 회전 버튼으로 방향을 바꿉니다.',push:'밀어낼 상대를 클릭하세요.',nightmare:'상대를 선택하세요.',hack:'상대를 선택하세요.',reverse:'반전 방향을 선택하세요.'})[mode]||'';$('ability').append(hint);const b=document.createElement('button');b.className='cancelAction';b.textContent='취소';b.onclick=()=>{mode='move';rot=0;aim=null;render();};$('ability').append(b);}
 const l=[];if(turn.doubleLeft)l.push('남은 이동 '+turn.doubleLeft+'회');if(turn.coinLeft)l.push('동전 앞면 · 한 칸 이동 '+turn.coinLeft+'회 남음');if(turn.hacked)l.push('해킹 · 모든 증강 정지');if(turn.silenced)l.push('폭탄 · 액티브 사용 불가');if(turn.moveTechTurns)l.push('태클 · 이동 기술 '+turn.moveTechTurns+'턴 제한');if(turn.mustMove)l.push('도발 · 이번 차례는 이동해야 함');if(turn.cards.includes('diagonal')&&!turn.hacked)l.push('대각선 이동만 가능');if(turn.skip)l.push('이동 불가 · 벽 설치 또는 차례 넘기기');if(turn.recoil)l.push('점프 반동 · 차례 건너뜀');if(g.moveTechBlocked)l.push('이동 기술 사용 불가 구역');if(g.pressure)l.push('압박 · 벽 설치 불가');if(g.nightmare)l.push('암막 · 내 말 외에는 보이지 않음');if(g.blocked.length)l.push('철통 보안 · 점프 차단');$('limits').textContent=l.join(' / ');}
 const nextDraft=(Math.floor(g.round/8)+1)*8;const info=document.createElement('p');info.className='roundInfo';info.textContent=g.training?'자유 훈련':nextDraft?'다음 증강까지 '+Math.max(1,(nextDraft-g.round)*g.n-(g.order||[]).indexOf(g.turn))+'턴 · '+nextDraft+'라운드':'추가 증강 선택 완료';$('limits').append(info);
 $('log').replaceChildren();for(const l of [...g.log].reverse()){const p=document.createElement('p');p.textContent=l;$('log').append(p);}draw(g,can&&(mode==='wall'||(!turn.skip&&!turn.recoil)),seat);
 const pk=[s.code,g.round,g.turn,pending].join('|');if(can&&pk!==passiveKey){passiveKey=pk;notice('내 차례');const m=layer?.getScreenCTM();if(m){const pt=new DOMPoint(turn.x*60+30,turn.y*60+30).matrixTransform(m);if(g.path.length)augmentFx('path',pt.x,pt.y);if(g.pressure)augmentFx('pressure',pt.x,pt.y);}}
 if(pending<0&&!g.finishedAt&&!started){started=s.code;tone('card');$('startFx').hidden=false;setTimeout(()=>$('startFx').hidden=true,1500);}
 if(g.finishedAt){if(!finished){finished=s.code;tone('win');}$('celebrate').hidden=false;$('winner').textContent=g.players[g.rank[0]].name+' 승리';$('ranks').textContent=g.rank.map((i,k)=>(k+1)+'위 '+g.players[i].name).join(' · ');$('countdown').textContent=s.local?'같은 인원으로 다시 시작할 수 있습니다.':'모두 동의하면 같은 방에서 다시 시작합니다. '+(s.rematch?.length||0)+'/'+s.n;$('rematch').disabled=!!s.rematch?.includes(s.seat);}}
async function roomAction(route){if(busy||!session)return;busy=true;try{const v=await api(route,session);show(v);}catch(e){error(e.message);}finally{busy=false;}}
$('rematch').onclick=()=>roomAction('rematch');$('resultLobby').onclick=lobby;
function rotate(d){if(['bomb','door'].includes(mode)){rot=(rot+d+2)%2;aim=null;if(s?.game)render();return;}if(mode==='move'&&s?.game?.players[s.game.turn].armed.includes('sidekick')){action({type:'rotateDrift'});return;}rot=(rot+d+4)%4;aim=null;if(s?.game)render();}
$('move').onclick=()=>{mode='move';rot=0;render();};$('wall').onclick=async()=>{if(busy||!session)return;busy=true;const cur=session;try{const v=await api('state?'+new URLSearchParams({...cur,walls:1}));if(session===cur){s=v;mode='wall';rot=0;render();}}catch(e){error(e.message);}finally{busy=false;}};$('ccw').onclick=()=>rotate(-1);$('cw').onclick=()=>rotate(1);
document.addEventListener('keydown',e=>{const drift=mode==='move'&&s?.game?.players[s.game.turn]?.armed.includes('sidekick');
 if((drift||['wall','shatter','wave','walk','green','bomb','door'].includes(mode))&&!['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)&&!e.ctrlKey&&!e.metaKey&&!e.altKey){
  const key=e.key.toLowerCase();if(key==='q'||key==='e'){e.preventDefault();if(!e.repeat)rotate(key==='q'?-1:1);}}
 if(e.key==='Escape'&&!['move','wall'].includes(mode)){mode='move';aim=null;render();}});
async function refresh(){if(!session||busy||poll||document.hidden||s?.local)return;poll=true;const cur=session;try{const v=await api('state?'+new URLSearchParams({...cur,...(s?{since:s.version}:{}),...(mode==='wall'?{walls:1}:{})}));if(!v.unchanged&&session===cur&&!busy){if(s?.game?.turn!==v.game?.turn){mode='move';rot=0;}show(v);}}catch(e){if(session===cur)error(e.message);}finally{poll=false;}}
try{session=JSON.parse(sessionStorage.getItem('wallwar-session'));if(session)refresh();}catch{session=null;}setInterval(refresh,1500);


const timerLabel=document.createElement('label');timerLabel.textContent='턴 시간 제한 ';
const timerSelect=document.createElement('select');timerSelect.id='turnTimer';
for(const [value,label] of [[0,'제한 없음'],[60,'60초'],[120,'120초']]){const o=document.createElement('option');o.value=value;o.textContent=label;timerSelect.append(o);}
timerLabel.append(timerSelect);$('createForm').prepend(timerLabel);
const clockLabel=document.createElement('p');clockLabel.className='roundInfo';$('status').after(clockLabel);
function updateClock(){clockLabel.textContent=s?.deadline?'남은 시간 '+Math.max(0,Math.ceil((s.deadline-Date.now())/1000))+'초':'';}
setInterval(updateClock,500);
let movePreview;
const previewInfo=document.createElement('div');previewInfo.className='movePreviewInfo';previewInfo.hidden=true;previewInfo.setAttribute('role','status');$('board').parentElement.append(previewInfo);
function clearMovePreview(){movePreview?.remove();movePreview=null;previewInfo.hidden=true;}
function previewMove(m,g){clearMovePreview();const p=g.players[g.turn],steps=Math.max(1,Math.abs(m.x-p.x),Math.abs(m.y-p.y));
 const route=m.trail?[p,...m.trail]:Array.from({length:steps+1},(_,i)=>({x:p.x+(m.x-p.x)*i/steps,y:p.y+(m.y-p.y)*i/steps}));
 movePreview=el('g',{'pointer-events':'none'});el('polyline',{points:route.map(c=>(c.x*60+30)+','+(c.y*60+30)).join(' '),fill:'none',stroke:colors[g.turn],'stroke-width':6,'stroke-linecap':'round','stroke-linejoin':'round',opacity:.85},movePreview);
 const names=(m.skills||[]).map(id=>card(id)?.[1]||id);previewInfo.textContent=(names.length?names.join(' + '):'기본 이동')+' · '+(m.x+1)+'열 '+(m.y+1)+'행';previewInfo.hidden=false;
}
function filterDex(){const cat=$('dexCategory').value,q=$('dexSearch').value.trim().toLocaleLowerCase(),type=$('dexFilter').value;
 $('dexList').replaceChildren(...catalog.filter(c=>(c[1]+' '+c[3]).toLocaleLowerCase().includes(q)&&(!type||c[2].includes(type))&&(!cat||(categories[c[0]]||[]).includes(cat))).sort((a,b)=>a[1].localeCompare(b[1],'ko')).map(c=>cardElement(c)));}
$('dexCategory').onchange=filterDex;$('dexSearch').oninput=filterDex;$('dexFilter').onchange=filterDex;api('catalog').then(()=>filterDex());
document.querySelectorAll('#playModes button').forEach(b=>b.onclick=()=>{const m=b.dataset.mode;$('aiMode').checked=m==='ai';if(m!=='ai')$('count').value=m;$('difficultyLabel').hidden=m!=='ai';names();document.querySelectorAll('#playModes button').forEach(v=>v.classList.toggle('primary',v===b));});
document.querySelector('#playModes button').classList.add('primary');
new MutationObserver(()=>{if(s?.game?.finishedAt){$('resultCards').replaceChildren(...s.game.players.map(p=>{const d=document.createElement('p');d.textContent=p.name+' · '+p.cards.map(id=>card(id)?.[1]||id).join(', ');return d;}));}}).observe($('celebrate'),{attributes:true,attributeFilter:['hidden']});

document.querySelectorAll('#playModes button').forEach(b=>b.onclick=()=>{
 const ai=b.dataset.mode==='ai';$('aiMode').checked=ai;
 $('humanChoices').hidden=ai;$('difficultyLabel').hidden=!ai;
 if(ai)$('count').value='2';
 document.querySelectorAll('#playModes button').forEach(v=>v.classList.toggle('primary',v===b));names();
});
document.querySelectorAll('[data-count]').forEach(b=>b.onclick=()=>{
 $('count').value=b.dataset.count;document.querySelectorAll('[data-count]').forEach(v=>v.classList.toggle('primary',v===b));names();
});
document.querySelectorAll('[data-difficulty]').forEach(b=>b.onclick=()=>{
 $('difficulty').value=b.dataset.difficulty;document.querySelectorAll('[data-difficulty]').forEach(v=>v.classList.toggle('primary',v===b));
});
const copyRoom=document.createElement('button');copyRoom.textContent='방 코드 복사';copyRoom.hidden=true;$('status').after(copyRoom);
copyRoom.onclick=async()=>{try{await navigator.clipboard.writeText(s.code);notice('방 코드 복사 완료');}catch{notice('방 코드 · '+s.code);}};
new MutationObserver(()=>{copyRoom.hidden=!s||s.local;}).observe($('status'),{childList:true,subtree:true});

$('dexLayout').onclick=()=>{const menu=$('dexMenu'),list=menu.dataset.layout==='grid';menu.dataset.layout=list?'list':'grid';$('dexLayout').textContent=list?'☷':'▦';$('dexLayout').setAttribute('aria-pressed',String(list));};
