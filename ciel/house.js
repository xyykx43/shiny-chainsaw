'use strict';
const result=find('#resultArea'),shelf=find('#shelf'),lobby=find('#lobby'),table=find('#table');
getCardImageUrl=id=>paint('p'+id);
getBackImageUrl=()=>paint('back');
let pending,run=0,shortMode=false,activeText='';
const artLoad=src=>{const im=new Image();im.src=src;return im.decode().catch(()=>{})};
const renderSound=()=>{find('#bgmToggleBtn').innerHTML='<svg viewBox="0 0 24 24"><path d="M3 9v6m4-9v12m5-15v18m5-15v12m4-9v6'+(bgmOn?'':'M2 2l20 20')+'"/></svg>'+(bgmOn?'有声':'静音')};
renderSound();
find('#bgmToggleBtn').onclick=()=>{toggleBgm();renderSound()};
find('.glints').innerHTML=Array.from({length:27},(_,i)=>'<i style="top:'+((i*19)%96)+'%;left:'+(i%2?4+i%15:96-i%15)+'%;animation-delay:-'+i*.77+'s">✦</i>').join('');
find('#enterBtn').onclick=()=>{
 document.body.classList.add('inside');find('#divinationPane').classList.add('active');
 startBgm();artLoad(paint('back'));artLoad(paint('s0'));artLoad(paint('flowers'));
};
find('#home').onclick=()=>{document.body.classList.remove('inside');find('#divinationPane').classList.remove('active')};
find('#library').onclick=()=>{if(document.querySelector('.blackout')&&!result.querySelector('.lineup'))return;showTodayCard();renderHistory();renderFavorites();shelf.showModal();shelf.scrollTop=0};
find('.close').onclick=()=>shelf.close();
find('#clearHistoryBtn').onclick=()=>{if(confirm('清空这台设备上的牌阵历史？')){history=[];localStorage.removeItem('tarot_history');sessionStorage.removeItem('ciel.last');find('#resume').hidden=true;renderHistory()}};
const spreads=[...document.querySelectorAll('[data-size]')];
function chooseSpread(n){
 find('#spreadSelect').value=n;
 spreads.forEach(el=>{el.classList.toggle('active',+el.dataset.size===n);el.setAttribute('aria-pressed',+el.dataset.size===n)});
 updateManualInputs()
}
spreads.forEach(el=>{
 el.querySelector('i').innerHTML='<b></b>'.repeat(+el.dataset.size);
 el.onclick=()=>chooseSpread(+el.dataset.size)
});
chooseSpread(3);
function mode(m){
 const manual=m==='manual';setMode(m);
 find('#manualPanel').classList.toggle('active',manual);find('#toggleManualBtn').classList.toggle('active',manual);
 find('#drawBtn').hidden=manual;
 find('#drawBtn').textContent=m==='select'?'展开牌组':'开始抽牌';
 if(manual)updateManualInputs()
}
find('#modeStandardBtn').onclick=()=>mode('standard');
find('#ModeSelectBtn').onclick=()=>mode('select');
find('#toggleManualBtn').onclick=()=>{if(!isManualUnlocked)return showToast('先抽一次牌，即可解锁自选编号');mode('manual')};
function goBack(){
 if(document.querySelector('.blackout')&&!result.querySelector('.lineup'))return;
 ++run;clearTimeout(pending);result.classList.remove('premiere');result.replaceChildren();lobby.hidden=false;table.hidden=true;shortMode=false;isDrawing=false;window.scrollTo(0,0)
}
find('#new').onclick=find('#restart').onclick=goBack;
function showTable(label,subject){
 lobby.hidden=true;table.hidden=false;find('#chapter').textContent=label;find('#subject').textContent=subject;
 find('#after').hidden=true;result.style.opacity='1';window.scrollTo(0,0)
}
function makeAccessible(nodes){
 nodes.forEach((el,i)=>{
 el.tabIndex=0;el.setAttribute('role','button');el.setAttribute('aria-label','第 '+(i+1)+' 张');
 el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click()}}
 })
}
const originalDraw=drawCards;
drawCards=manual=>{
 if(isDrawing||!find('#questionInput').value.trim())return originalDraw(manual);
 shortMode=false;
 showTable(currentMode==='select'?'从二十张中选牌':'逐张轻触，或全部翻开',find('#questionInput').value.trim());
 originalDraw(manual);
 makeAccessible(result.querySelectorAll('.select-card,.card-container'));
 if(currentMode==='standard'){
  result.querySelectorAll('.card-container').forEach((el,j)=>{
   el.dataset.position=names[currentSpread][j];if(currentReverses[j])el.classList.add('inverted');
  });
  preload(screenplay(currentCards,currentReverses,currentSpread))
 }
};
function preload(list){
 return Promise.all([...new Set(list.flatMap(s=>[paint('s'+s.place),paint('float'+props[s.place])]).concat([paint('flowers'),paint('bridge')]))].map(artLoad))
}
function curtain(list,ticket,delay){
 const token=++run;
 clearTimeout(pending);
 const ready=preload(list);
 pending=setTimeout(async()=>{
  await Promise.race([ready,new Promise(done=>setTimeout(done,1500))]);
  if(token===run&&!shelf.open&&!film.open)playFilm(list,ticket);
  if(token===run)result.classList.remove('premiere')
 },delay)
}
function compose(record,autoplay){
 const cards=record.cards.map(id=>allCards[id-1]);
 if(!cards.length||cards.some(c=>!c)||!Array.isArray(record.reverses)||!names[record.spread])return showToast('这份记录不完整');
 shortMode=false;
 currentCards=cards;currentReverses=record.reverses.map(Boolean);currentQuestion=record.question;currentSpread=+record.spread;
 activeText=record.interp||generateFullInterpretation(cards,currentReverses,currentQuestion,currentSpread);
 find('#questionInput').value=currentQuestion;chooseSpread(currentSpread);
 showTable('云上来信　 /　 '+cards.length+' 张牌',currentQuestion);
 find('#after').hidden=false;
 const list=screenplay(cards,currentReverses,currentSpread);
 const row=document.createElement('div');row.className='lineup';
 cards.forEach((c,k)=>{
  const b=document.createElement('button');b.className=currentReverses[k]?'inverted':'';
  b.innerHTML='<em>'+names[currentSpread][k]+'</em><img src="'+getCardImageUrl(c.id)+'" alt="'+c.name+'">'+c.name+'<em>'+(currentReverses[k]?'逆位':'正位')+'</em>';
  b.onclick=()=>{find('#piece'+k)?.scrollIntoView({behavior:'smooth',block:'center'})};row.append(b)
 });
 const block=document.createElement('div');block.className='reading-block';
 const letterhead=document.createElement('div');letterhead.className='letterhead';
 letterhead.innerHTML='<div class="sigil">✦</div><small>EPILOGUE</small><h2>云端的回信</h2>';block.append(letterhead);
 activeText.split(/\n\n+/).forEach((part,k)=>{
  const item=document.createElement('section');item.id='piece'+k;
  const [heading,...rest]=part.split('\n');
  const h=document.createElement('h3');h.textContent=heading.replaceAll('──','');
  const p=document.createElement('p');p.textContent=rest.join('\n');
  if(k<cards.length){
   const art=document.createElement('img');art.src=getCardImageUrl(cards[k].id);
   art.alt=cards[k].name;art.className='inset'+(currentReverses[k]?' turned':'');
   item.append(art);item.className='meaning'
  }
  item.append(h,p);block.append(item)
 });
 const watch=document.createElement('button');watch.className='watch';watch.textContent='▷　播放云上来信';
 watch.onclick=find('#replay').onclick=()=>{++run;result.classList.remove('premiere');playFilm(list)};
 result.replaceChildren(row,watch,block);
 if(autoplay){
  result.classList.add('premiere');
  curtain(list,null,1160)
 }else result.classList.remove('premiere')
}
// The legacy draw paths each append one completed history entry. Hook that moment once.

function browse(items,ul,fav){
 ul.replaceChildren();
 items.forEach(r=>{
  if(!Array.isArray(r.cards)||!r.reverses)return;
  const li=document.createElement('li'),open=document.createElement('button');
  open.textContent=r.question+'　'+(fav?r.note||'':r.time||'');
  const sub=document.createElement('em');sub.textContent=r.cards.map((id,i)=>(allCards[id-1]?.name||'')+(r.reverses[i]?' ↓':' ↑')).join('　');
  open.append(sub);
  open.onclick=()=>{++run;shelf.close();compose(r,false)};
  li.append(open);
  function persist(){
   localStorage.setItem(fav?'tarot_favorites':'tarot_history',JSON.stringify(fav?favorites:history));
   if(fav)renderFavorites();else renderHistory()
  }
  if(fav){
   const note=document.createElement('button');note.textContent='备注';
   note.onclick=()=>{const n=prompt('备注',r.note||'');if(n!==null){r.note=n;persist()}};li.append(note)
  }
  const del=document.createElement('button');del.textContent='删除';
  del.onclick=()=>{const a=fav?favorites:history;a.splice(a.indexOf(r),1);persist()};
  li.append(del);ul.append(li)
 });
 if(!ul.children.length)ul.textContent=fav?'暂无收藏':'暂无记录'
}
renderHistory=()=>browse(history.filter(h=>String(h.question).toLowerCase().includes(find('#historySearch').value.toLowerCase())),find('#historyList'),false);
renderFavorites=()=>browse(favorites,find('#favList'),true);
const observe=new MutationObserver(()=>{
 if(shortMode||!result.querySelector('.reading-block')||result.querySelector('.lineup'))return;
 if(history[0]){try{sessionStorage.setItem('ciel.last',JSON.stringify(history[0]))}catch{}compose(history[0],true)}
});
observe.observe(result,{childList:true,subtree:true});
find('#favoriteBtn').onclick=()=>{
 saveFavorite();favorites[favorites.length-1].interp=activeText;localStorage.setItem('tarot_favorites',JSON.stringify(favorites))
};
find('#exportBtn').onclick=async()=>{
 const content='星尘剧场 · '+currentQuestion+'\n'+activeText;
 try{await navigator.clipboard.writeText(content);showToast('已复制')}catch{prompt('复制解读',content)}
};
find('#shareImageBtn').onclick=async()=>{
 const cards=currentCards.slice(),directions=currentReverses.slice(),q=currentQuestion,reading=activeText;
 const imgs=cards.map(c=>{const im=new Image();im.src=getCardImageUrl(c.id);return im});
 await Promise.all(imgs.map(im=>im.decode().catch(()=>{})));
 const canvas=document.createElement('canvas');canvas.width=1000;
 const ctx=canvas.getContext('2d');ctx.font='31px serif';
 function wrap(str){
  const rows=[];let line='';
  for(const c of str){if(c==='\n'||ctx.measureText(line+c).width>855){rows.push(line);line=''}if(c!=='\n')line+=c}
  return rows.concat(line)
 }
 const lines=wrap(q+'\n\n'+reading);canvas.height=540+lines.length*47;
 const wash=ctx.createLinearGradient(0,0,0,canvas.height);wash.addColorStop(0,'#d6eaff');wash.addColorStop(.35,'#fffcf4');wash.addColorStop(1,'#e4f2ff');
 ctx.fillStyle=wash;ctx.fillRect(0,0,1000,canvas.height);ctx.strokeStyle='#c5994a';ctx.strokeRect(24,24,952,canvas.height-48);
 ctx.fillStyle='#234878';ctx.textAlign='center';ctx.font='50px serif';ctx.fillText('星尘剧场 · 云上来信',500,106);
 imgs.forEach((im,j)=>{ctx.save();ctx.translate(500+(j-(imgs.length-1)/2)*178,276);if(directions[j])ctx.rotate(Math.PI);if(im.naturalWidth)ctx.drawImage(im,-79,-124,158,248);ctx.restore()});
 ctx.textAlign='left';ctx.font='31px serif';lines.forEach((line,j)=>ctx.fillText(line,70,483+j*47));
 const link=document.createElement('a');link.href=canvas.toDataURL('image/jpeg',.92);link.download='星尘剧场.jpg';link.click()
};
const resume=find('#resume');
try{
 const rec=JSON.parse(sessionStorage.getItem('ciel.last'));
 if(rec&&history.some(r=>r.time===rec.time&&r.question===rec.question)){
  resume.hidden=false;resume.onclick=()=>compose(rec,false)
 }
}catch{}
const ticketKey='nocturne.tickets.1';
let tickets=[];
try{tickets=JSON.parse(localStorage.getItem(ticketKey)||'[]').filter(t=>t&&scripts[t.i]&&[0,1].includes(t.b)&&[0,1].includes(t.r))}catch{}
function saveTicket(t){tickets=[t,...tickets].slice(0,30);localStorage.setItem(ticketKey,JSON.stringify(tickets))}
find('#tickets').onclick=()=>{
 const box=find('#stubs');box.hidden=!box.hidden;box.textContent=tickets.length?'':'暂无票根';
 tickets.forEach(t=>{const el=document.createElement('button');el.textContent=scripts[t.i][1]+'　'+titleOf(allCards[t.i],t.r);
 el.onclick=()=>{shelf.close();ticketResult(t)};box.append(el)});
 if(tickets.length){const clear=document.createElement('button');clear.textContent='清空票夹';clear.onclick=()=>{if(confirm('清空票夹？')){tickets=[];localStorage.removeItem(ticketKey);box.replaceChildren()}};box.append(clear)}
};
function ticketResult(t){
 ++run;shortMode=true;
 const p=scripts[t.i];showTable(titleOf(allCards[t.i],t.r),p[1]);
 result.innerHTML='<img class="solo" src="'+paint('p'+(t.i+1))+'" alt="'+p[0]+'"><div class="reading-block"><h3>'+p[3+t.b]+'</h3><p>'+p[5+t.b]+'</p><h3>牌意</h3><p>'+p[7+t.r]+'</p><h3>散场以后</h3><p>'+p[9+t.r]+'</p></div><button class="primary">再抽一张</button>';
 result.querySelector('button').onclick=shortDraw
}
function shortDraw(){
 ++run;shortMode=true;showTable('独幕　 /　 七选一','默念一个问题');
 const pool=allCards.slice();result.replaceChildren();
 const fan=document.createElement('div');fan.className='seven';
 for(let j=0;j<7;j++){
  const card=pool.splice(Math.floor(Math.random()*pool.length),1)[0],r=Math.random()<.5?1:0;
  const b=document.createElement('button');b.innerHTML='<img src="'+paint('back')+'" alt="第'+(j+1)+'张">';
  b.onclick=()=>{
   const i=card.id-1,p=scripts[i];showTable('独幕　 /　 '+p[1],titleOf(card,r));
   result.innerHTML='<img class="solo" style="rotate:'+(r?180:0)+'deg" src="'+getCardImageUrl(card.id)+'" alt="'+card.name+'"><button class="primary">走入牌中</button>';
   const list=[{place:+verses[i][0],id:card.id,label:p[1],line:verses[i][r?2:1]},{place:(+verses[i][0]+3)%12,label:p[0],line:p[2]}];
   preload(list);result.querySelector('button').onclick=()=>playFilm(list.slice(),{i,r})
  };fan.append(b)
 }
 const again=document.createElement('button');again.textContent='重新洗牌';again.onclick=shortDraw;result.append(fan,again)
}
find('#short').onclick=shortDraw;
