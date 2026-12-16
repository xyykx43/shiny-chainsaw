'use strict';
const plays = [...MAJOR_SCENES,...EMBER_SCENES,...TIDE_SCENES];
const $ = s=>document.querySelector(s);
const screenEl=$('#screen'), sheet=$('#sheet'), set=$('#set');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const wait=ms=>new Promise(done=>setTimeout(done,reduced.matches?8:ms));
const art=i=>'./nocturne/art/'+i+'.webp';
const icon=d=>'<svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.45" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>';
const ticket=icon('<path d="M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4zM15 5v2m0 4v2m0 4v2M6 12h5m-2.5-2.5v5"/>');
const stars='<div class="orn">✦</div>';
const action=(id,label)=>'<button class="action" id="'+id+'"><span>'+label+'</span></button>';
const tag=t=>'<small>'+t+'</small>';
const face=i=>'<img class="face" src="'+art(i)+'" alt="'+plays[i][0]+'">';
const number=i=>String(i+1).padStart(2,'0');
let busy=false, current, deck, historyList=[], audio, timer, tick=0;
const key='nocturne.tickets.1';
try{historyList=JSON.parse(localStorage.getItem(key)).filter(t=>t&&Number.isInteger(t.i)&&plays[t.i]&&[0,1].includes(t.b)&&[0,1].includes(t.r)&&Number.isFinite(t.date)).slice(0,30)}catch{historyList=[]}
$('#library').innerHTML=ticket+'票夹';
function soundLabel(){
 const on=!!timer, el=$('#sound');
 el.innerHTML=icon('<path d="M3 10v4m4-8v12m5-15v18m5-14v10m4-7v4"/>'+(on?'':'<path d="M3 3l18 18"/>'))+(on?'有声':'静音');
 el.setAttribute('aria-label',on?'关闭声音':'开启声音');el.setAttribute('aria-pressed',on)
}
function note(n,delay=0,volume=.045){
 if(!timer)return;
 const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+delay;
 o.frequency.value=220*2**(n/12);g.gain.setValueAtTime(0,t);
 g.gain.linearRampToValueAtTime(volume,t+.08);g.gain.exponentialRampToValueAtTime(.0001,t+3.8);
 o.connect(g).connect(audio.destination);o.start(t);o.stop(t+4)
}
function beat(){
 const base=[0,-5,-8,-3][Math.floor(tick/4)%4];
 if(tick%4===0)note(base-12,0,.065);
 note(base+[12,19,24,19,12,19,26,24][tick++%8],0,.026)
}
$('#sound').onclick=()=>{
 if(timer){clearInterval(timer);timer=null;audio.suspend()}
 else{const Context=window.AudioContext||window.webkitAudioContext;if(!Context)return;
 audio??=new Context();audio.resume();timer=setInterval(beat,1060);beat()}
 soundLabel()
};
soundLabel();
$('#dust').innerHTML=Array.from({length:65},(_,i)=>'<i style="left:'+Math.random()*100+'%;top:'+Math.random()*100+'%;animation-delay:-'+Math.random()*9+'s">'+(i%5?'·':'✦')+'</i>').join('');
function paint(page,html){
 document.body.dataset.page=page;
 screenEl.innerHTML=html;
 screenEl.scrollTop=0;
 const heading=screenEl.querySelector('h1,h2');
 if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}
}
async function change(fn){
 if(busy)return;busy=true;note(12);note(19,.24);
 $('#cut').classList.add('in');await wait(390);
 fn();$('#cut').classList.remove('in');await wait(410);busy=false
}
function poster(){
 set.replaceChildren();
 paint('poster','<section class="cover">'+stars+tag('THEATRE OF STARS')+'<h1>星尘剧场</h1><p>抽一张塔罗牌，赴一场命定的戏。</p>'+action('enter','拉开帷幕')+'</section>');
 $('#enter').onclick=async()=>{
  if(busy)return;busy=true;note(0);note(12,.24);note(19,.45);
  document.body.classList.add('entering');await wait(760);
  draw();document.body.classList.remove('entering');await wait(520);busy=false
 }
}
function draw(){
 set.replaceChildren();
 const pool=plays.map((_,i)=>i);
 deck=Array.from({length:7},()=>({i:pool.splice(Math.floor(Math.random()*pool.length),1)[0],r:Math.random()<.5?1:0}));
 paint('draw','<section class="draw">'+tag('PROLOGUE　 /　 序幕')+'<h2>挑一张，走进画里</h2><p>把今晚最想问的事，默念一遍。</p><div class="fan">'+deck.map((_,i)=>'<button class="card" aria-label="选第'+(i+1)+'张牌" style="--n:'+(i-3)+';--j:'+i+'"><span></span></button>').join('')+'</div>'+stars+'<button id="shuffle">重新洗牌</button></section>');
 document.querySelectorAll('.card').forEach((el,j)=>el.onclick=()=>pick(el,j));
 $('#shuffle').onclick=()=>change(draw)
}
async function pick(el,j){
 if(busy)return;busy=true;current=deck[j];const {i,r}=current;
 const box=el.getBoundingClientRect();
 const actor=new Image();actor.src=art(i?'cast'+i:'messenger');
 note(7);note(14,.25);note(24,.65);
 paint('reveal','<section class="reveal"><div class="flip"><div class="back"></div>'+face(i)+'</div><div class="caption">'+tag(r?'逆 位':'正 位')+'<h2>'+plays[i][0]+'</h2>'+action('fall','走入牌中')+'</div></section>');
 const flip=$('.flip'),rect=flip.getBoundingClientRect();
 const dx=box.left+box.width/2-rect.left-rect.width/2,dy=box.top+box.height/2-rect.top-rect.height/2;
 const image=$('.face');
 image.style.rotate=r?'180deg':'0deg';
 flip.animate([{transform:'translate('+dx+'px,'+dy+'px) rotate('+(j-3)*9+'deg) scale('+elSize(box,rect)+') rotateY(180deg)'},{transform:'translateY(-4%) rotateY(180deg)',offset:.43},{transform:'rotateY(0deg)'}],{duration:reduced.matches?1:1250,easing:'cubic-bezier(.2,.7,.3,1)'});
 await wait(1040);
 await Promise.race([image.decode().catch(()=>{}),wait(2200)]);
 busy=false;
 $('#fall').onclick=async()=>{
  if(busy)return;busy=true;note(0);note(19,.3);
  $('.reveal').classList.add('falling');await wait(820);
  stage(i);scene();busy=false;note(i%7);note(12+i%7,.5)
 }
}
function elSize(b,r){return Math.min(b.height/r.height,b.width/r.width)}
function stage(i){
 set.innerHTML='<div class="land" style="background-image:url('+art(i)+')"></div><div class="actor">'+face(i)+'<img class="cast c'+i+'" src="'+art(i?'cast'+i:'messenger')+'" alt=""></div>'+weather(i)
}
function weather(i){
 const type=i<22?['rose','fire','rain','rose','gold','gold','rose','fire','fire','snow','gold','snow','rain','snow','rain','fire','rain','gold','snow','gold','fire','gold'][i]:['fire','rain','snow','gold'][Math.floor((i-22)/14)];
 return '<div class="weather '+type+'">'+Array.from({length:24},(_,n)=>
  '<i style="left:'+Math.random()*100+'%;--t:'+(4+Math.random()*8)+'s;--d:-'+Math.random()*10+'s;--size:'+(3+n%7)+'px"></i>').join('')+'</div>'
}
function scene(){
 const {i}=current,p=plays[i];
 paint('scene','<section class="script">'+tag('第 '+number(i)+' 夜　 /　 '+p[0])+'<h2>'+p[1]+'</h2><p>'+p[2]+'</p><div class="choices">'+action('a',p[3])+action('b',p[4])+'</div></section>');
 ['a','b'].forEach((id,b)=>$('#'+id).onclick=()=>change(()=>{
  Object.assign(current,{b,date:Date.now()});historyList.unshift(current);historyList.length=Math.min(30,historyList.length);
  try{localStorage.setItem(key,JSON.stringify(historyList))}catch{}
  paint('ending','<section class="script">'+tag('终 幕　 /　 '+p[3+b])+stars+'<p>'+p[5+b]+'</p>'+action('read','揭开牌意')+'</section>');
  $('#read').onclick=()=>reading(current)
 }))
}
function reading(t){
 const {i,b,r}=t,p=plays[i];note(19);note(24,.25);
 sheet.innerHTML='<article><div class="mini">'+face(i)+'</div>'+tag('第 '+number(i)+' 夜 · '+(r?'逆位':'正位'))+'<h2>'+p[0]+'</h2><h3>'+p[1]+'　·　'+p[b+3]+'</h3><p>'+p[b+5]+'</p><hr><h3>牌意</h3><p>'+p[7+r]+'</p><h3>散场以后</h3><p>'+p[9+r]+'</p>'+action('again','再抽一张')+'<button id="home">回到序幕</button></article>';
 if(r)sheet.querySelector('img').style.transform='rotate(180deg)';
 openSheet();$('#again').onclick=()=>{sheet.close();change(draw)};$('#home').onclick=()=>{sheet.close();change(poster)}
}
function openSheet(){
 sheet.insertAdjacentHTML('afterbegin','<button class="close" aria-label="关闭">×</button>');
 if(!sheet.open)sheet.showModal();sheet.scrollTop=0;$('.close').onclick=()=>sheet.close()
}
$('#library').onclick=()=>{
 if(busy)return;
 sheet.innerHTML='<article>'+tag('TICKET ARCHIVE')+'<h2>我的票夹</h2>'+stars+(historyList.length?historyList.map(({i,r,date})=>'<button class="stub">'+face(i)+'<span>'+plays[i][1]+'<br><em>'+plays[i][0]+' · '+(r?'逆位':'正位')+'</em></span><time>'+new Date(date).toLocaleDateString('zh-CN')+'</time></button>').join(''):'<p>第一场戏结束后，你的票根会留在这里。</p>')+'<footer>仅在这台设备保留最近 30 场</footer>'+(historyList.length?'<button id="clear">清空票夹</button>':'')+'<a href="classic.html">旧版塔罗屋</a></article>';
 openSheet();sheet.querySelectorAll('.stub').forEach((el,j)=>el.onclick=()=>reading(historyList[j]));
 if($('#clear'))$('#clear').onclick=()=>{if(confirm('清空这台设备上的所有票根？')){historyList=[];try{localStorage.removeItem(key)}catch{}sheet.close()}}
};
poster();
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
