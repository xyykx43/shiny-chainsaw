'use strict';
// 每张牌对应一处布景与两段独立动作。回看沿用原来的牌序和正逆位。
const verses = `0|你踩上离岸的跳板。船长笑了，原来你也没带地图。|你把行李一件件搬下船，才发现自己一直坐在缆绳上。
3|你用一根火柴点亮了整座钟楼。信纸透出第一行字。|你换了七支笔，画了七扇门。每一扇都少了把手。
4|你把信举到水面。倒影读出了那行被擦去的小字。|湖面挤满了别人的回声。你蹲下来，等最后一圈涟漪散去。
9|信封里落下一粒种子。你捧了一路，它在掌心开了花。|你忙着给整园的玫瑰浇水，忘了自己已经渴了很久。
8|你把散落的石块垒成台阶。后来的人，也能从这里经过。|你筑的墙太高，连送信的鸟都找不到窗子。
11|守书人教你认古老的邮戳。你终于读懂了来处。|馆里只有一种信笺。你翻到背面，写下自己的格式。
9|桥的两端各有人走来。你听见两声一模一样的「我愿意」。|两条藤蔓缠得太紧。你替它们各自找了一扇窗。
1|列车开动前，你扳下道岔。窗外那条河跟着转了弯。|你拼命催车，两个车头却各自朝着相反的远方。
6|一头狮子挡住路。你松开紧握的手，它把鬃毛贴了上来。|你对着风练习吼叫。小狮子只想让你拔掉脚心的刺。
8|山上只亮着一盏灯。走近才知道，提灯的是自己的影子。|灯芯烧到了底。你终于肯朝山下的另一盏灯挥手。
3|齿轮咬合的一瞬，那封信掉进了昨天的邮袋。|钟面转过十二圈，你还在等错过的那一分钟。
11|你把信和承诺分放在天平两端，补上欠下的那一句。|你称了所有人的愿望，秤盘上偏偏漏了自己的。
2|倒挂的露珠里，路从树梢一直铺到你脚下。|你在桥边等了很久。水已经退了，鞋底还是干的。
10|旧城的门牌从墙上脱落。你把它翻过来，刻上新地址。|钟声早已停了。你还在替一座空城守夜。
4|你把海水兑进雨里。墨迹慢慢显出刚好的蓝。|两只杯子斟得太满，一碰就洒。你先喝掉一口。
10|锁链有蜂蜜的香气。你低头看，钥匙就挂在自己颈上。|你把那枚亮晶晶的筹码还回去。门锁轻轻响了。
10|一声雷劈开旧墙。原来墙后，一直有条通到海边的路。|细小的裂缝漏进一线光。你第一次没有把它糊住。
7|一颗星落在信角。海上所有迷路的船都看见了它。|你以为星光熄了。擦去玻璃上的雾，它还在那里。
4|水里有两个月亮。你摸了摸口袋，船票却只有一张。|潮水退了。昨夜追赶你的怪物，是岸边晾着的外套。
6|太阳晒透信纸。你读到一阵小时候才有的笑声。|你把笑脸画得太满，差点遮住信末那滴小小的泪。
8|群山把你的乳名喊了回来。这一次，你应了一声。|你替回声写好答复，却迟迟不肯听它在问什么。
5|船绕世界一周。码头上，等你的人穿着出发那天的蓝。|地图只剩一道缝。你取出针线，慢慢把两端缝好。
6|一枝枯杖冒出新芽，笔尖也跟着有了春天。|你把火种收得太严。掀开盖，它才喘过气来。
0|你把两条航线摊在膝头，指尖沿着陌生的那条走。|你改了又改出发日期。海鸥已经认得你的笔迹。
0|第三艘船带回一片异乡的叶子。有人收到了你的消息。|你天天守在码头。回信悄悄绕了陆路。
9|四枝花杖搭成小门。门里的人给你留了把椅子。|宴席散后，你把自己的椅子搬到了喜欢的窗边。
6|五根木杖敲得乱七八糟。你听出了藏在里面的鼓点。|大家都收起了木杖，那句不服气还留在空气里。
1|站台忽然响起掌声。你摘下花环，分给同行的人。|列车空空荡荡。你给自己吹了一声漂亮的口哨。
8|风要掀走你的信。你用背挡住它，一字一字地写。|山口太多，你只守住了心里最要紧的那一个。
0|八道流光掠过天际。消息竟然跑在了你前面。|风把来信吹乱了。你按邮戳重新排好年月。
10|你把最后一根木杖支在门边，替后来人撑了一夜。|每一声树响都像敲门。你靠着门，终于睡着了。
8|你背着十捆柴翻山。山的另一面，家家都生起了火。|你把不属于自己的那捆柴，放回了原主门口。
6|孩子用树枝写下一个地名。地图上从此多了一座城。|你念错了地名。孩子拉着你的袖子，又教了一遍。
1|你跳上最后一节车厢。披风还在站台上追着你跑。|马儿兜了三圈，你才想起还没告诉它要去哪儿。
9|你把信别在向日葵上。整座花园都转过头来听。|你站在别人的光里，慢慢想起自己也能点灯。
3|你拨快第一只钟，整条街都准时醒来。|你替每一只钟上弦，却没人知道今天要去哪里。
4|杯里涌出一条小河，载着那封信流向远处。|你把空杯翻过来，接住了迟来的第一滴雨。
9|桥上两只杯子轻轻一碰。你们交换了信封。|你们举起杯子才发现，一个要告别，一个想重逢。
5|三个朋友围桌而坐。你的故事终于有人接着讲了。|第三把椅子一直空着。你把它搬到灯下，写了邀请。
2|树下有人递来第四只杯子。你还想安静坐一会儿。|你抬头时，那只手竟然还在等你。
4|三只杯子倒了。水面上，另两只的倒影轻轻摇晃。|你收好碎瓷片，用它们在岸边拼了一艘船。
6|孩子递来一杯野花，花香和旧院子里一模一样。|老家的门比记忆里矮。你第一次弯腰走了进去。
7|七个愿望浮上海面。你伸手去够，倒影散成一片。|你收起六幅幻景，只留一盏能照路的小灯。
8|你把杯子整齐排好，朝没有脚印的山口走去。|你第三次回头。那只旧杯子里，已积了半杯雨。
5|九只杯子在窗台排开。你给自己倒了一杯庆功酒。|酒馆里人人说你好福气。你却想念家里那碗清水。
9|雨停了。一家人抬起桌子，把晚饭搬到彩虹下面。|合照里每个人都在笑。你放下相机，问了一句真话。
4|杯里一条银鱼探出头，吐出了你不敢写的称呼。|你以为那条鱼在笑你。凑近才听见它在唱歌。
0|送花的人乘浪而来，胸前藏着一封有香味的信。|邀约写得很美。你翻到背面，日期还是空的。
4|你把耳朵贴近杯沿。有人在很远的地方说想家。|你盛了太多人的眼泪，轻轻把杯子放回了水面。
5|暴风里你端稳了杯子。身边的小船也慢慢稳了。|你说海面很平静，指节却紧紧扣着船舷。
8|一线银光割开云雾，露出信上最短也最难的那句话。|墨水晕开了。你换了张纸，先写清第一件事。
4|你蒙眼听了两岸的钟声。两边都在等你决定。|你解下眼带。原来两条路共用同一座桥。
10|雨穿过纸上的三道裂口。你终于把那句疼说了出来。|你把信摊开晾干，裂口间生出细细的金边。
11|你把剑放在书架上，枕着一页空白睡了整整一晚。|你合上书，脑子里那场争论却还没有散场。
10|你赢了最后一句话。风把掌声吹向空无一人的看台。|你追上走远的人，把落下的伞还给了他。
4|船夫不问缘由，只替你把行李搬到了另一岸。|小船一直原地打转。你发现缆绳还系在旧码头。
11|你从书里悄悄抽走一页。目录还记得它的名字。|你把藏起的那页还回去，故事终于读得通了。
2|荆棘围成一圈。你摸到眼前那条布带，结并不紧。|你试着迈出一步。脚边的影子也跟着让了路。
7|夜里每一颗星，都像一件还没发生的坏事。|天快亮时，你数到第九颗星，终于打了个哈欠。
10|旧故事写到了最后一行。远处，天边先亮了一笔。|你从废墟里捡到一支还能写字的笔。
1|风把消息送来。你追上列车，问清它从哪儿听说的。|你拆开了十封转来的信，原来都抄自同一句话。
1|你快过列车，赶在关门之前把话送到。|你一路冲到终点，才发现拿错了信袋。
8|你剪掉多余的客套。雪地里只剩一串清楚的脚印。|你把一句想念说得像判词。山谷冷冷地答了你。
11|你按日期核对每个邮戳。一段误会终于有了眉目。|规则写满了整面墙，却没给迷路的人留一扇门。
6|一枚金色种子落进口袋。你在田埂上给它找了个家。|你把种子锁进金盒。春天从盒子外面经过。
0|你一手接住行李，一手接住风，踏上摇晃的甲板。|两枚硬币同时落地。你先捡起今天要用的那枚。
3|三双手各转一枚齿轮。停了百年的钟开始报时。|三个人带来了三份图纸。你把它们叠到光下。
11|你紧紧抱着存钱匣。信封在臂弯里压出一道褶。|你打开匣子，给自己买了一张盼了很久的车票。
8|风雪里，两个人挨着走。身后的窗子透出暖光。|你轻轻敲门。里面的人早就多摆了一副碗筷。
5|你把零钱分成两份。今晚又有一个人能坐船回家。|收下礼物时，你看见了系在背面的细线。
9|你在枝头系上日期，坐下来等第一枚果子变甜。|你把幼苗拔起来看了又看，忽然懂了它为什么长不高。
3|你刻到第八枚邮戳，终于认出了自己的手艺。|同一道花纹刻了太久。你给下一枚留了一点空白。
9|你独自走过亲手种下的花园，鹰安静地落回手套。|花园很漂亮。你第一次给自己放了一天假。
5|老屋门口，三代人的名字写在同一只信箱上。|祖传的钥匙打不开新门。你请人重新配了一把。
6|你用第一枚钱币买下种子，在信里画出未来的田地。|计划写满了整页。你翻到背面，记下第一笔花费。
2|你每天只走一里。回头看，身后已经有了一条路。|你沿着旧车辙走了许久，试着拐向旁边的小径。
9|你在厨房窗下种满香草。每封信都沾上了家的味道。|你照料完所有盆栽，也给自己端了一杯热茶。
5|你把仓库的钥匙挂在门边，给远行的人留足口粮。|金币堆得太高，挡住了窗。你挪开一摞，看见了海。`.split('\n').map(line=>line.split('|'));

const find = selector=>document.querySelector(selector);
const names = {1:['独幕'],2:['左边的路','右边的路'],3:['过去','现在','未来'],5:['起因','现状','阻碍','助力','结果']};
const settings = ['云港','末班车站','百合林','钟楼','月亮湖','归帆镇','风车原野','鲸海','雪山','玻璃花园','雨城','旧书馆'];
const scripts=[...MAJOR_SCENES,...EMBER_SCENES,...TIDE_SCENES];
const film=find('#film'), stage=find('#stage'), narrative=find('#narrative');
const paint=n=>'ciel/paint/'+n+'.webp';
const titleOf=(card,r)=>card.name+' · '+(r?'逆位':'正位');
const paperBird='<svg class="bird" viewBox="0 0 120 72" fill="#fffdf0"><path class="far" d="M64 48Q44 18 12 9L40 53Z" fill="#b0cef7"/><path d="M0 53 54 43 85 33 112 41 93 44 69 57 34 55 9 68 23 53Z"/><path class="near" d="M70 50Q44 18 6 1L15 12 10 12 27 27 20 27 39 43 35 44 52 52Z"/><path fill="#e7b358" d="M103 38 119 42 104 44Z"/></svg>';
// Separate hip, knee, shoulder, scarf and cloak pivots make a miniature jointed paper puppet.
const pilgrim=`<svg viewBox="0 0 180 230" class="walker" overflow="visible">
<defs><linearGradient id="silk" x2="1" y2="1"><stop stop-color="#88beff"/><stop offset=".48" stop-color="#2547a2"/><stop offset="1" stop-color="#102552"/></linearGradient></defs>
<ellipse cx="99" cy="219" rx="40" ry="5" fill="#293461" opacity=".3"/>
<g class="body">
${[0,1].map(i=>`<g class="leg l${i}" fill="${i?'#23325d':'#0e2244'}"><path d="M84 114L108 118 102 169 88 169Z"/><g class="knee"><path d="M88 160H102L99 208Q114 212 115 218H89Z"/><path stroke="#dab36c" d="M89 192h12"/></g></g>`).join('')}
<path fill="#fff7dd" d="M85 72L115 75 126 165Q95 170 54 159Z"/>
<path class="cloak" d="M107 70C63 50 64 131 -25 153Q-4 154 13 149L-6 169Q31 166 47 156L31 172Q81 166 113 134Z" fill="url(#silk)" stroke="#f9d895" stroke-width="2"/>
<path d="M84 75Q112 60 119 90L112 139 78 145Z" fill="url(#silk)"/>
<g class="arm"><path d="M101 83L113 90 110 126 101 139 94 127Z" fill="#142967"/><circle cx="100" cy="137" r="5" fill="#ffdec0"/></g>
<path d="M94 48H119L124 59 118 61 117 68H108V77H93Z" fill="#ffdfbf"/>
<path d="M87 71Q68 46 90 33Q110 20 125 45L112 43 114 52 106 47Q108 66 87 71" fill="#22366c"/>
<path fill="url(#silk)" stroke="#f5ca80" d="M66 55 83 45 91 12 113 29 120 42 143 48Z"/>
<path d="M94 42Q78 14 57 14 65 37 94 42" fill="#fffaf1"/>
<path d="M87 70Q107 78 118 70L117 80 87 83Z" fill="#e3a339"/>
<path class="scarf" d="M95 73C67 87 44 52 15 75Q38 71 51 82T95 79" fill="#eaa03b"/>
</g></svg>`;
const intros={2:'邮差带来两封信。两封都写着你的名字，寄往不同的明天。',3:'你收到一封没有字的信。邮差说，走过三个年月，字迹就会回来。',5:'云港的邮差失踪了。黄昏前，你得替他把这封信送过五个地方。'};
const destinations=['把信投进了风里。','在车窗上写下了回信。','将信留在第一朵百合里。','将信夹进报时的齿轮。','把信折成一只船。','把信交给了归航的水手。','请风车把信送往远方。','把信系在鲸的歌声里。','把信藏进山顶的钟里。','把信别在玫瑰枝头。','将信塞进旧城的门缝。','把信夹在一本还没写完的书里。'];
function screenplay(cards,revs,spread){
 const shots=cards.map((c,k)=>{
  const v=verses[c.id-1],rev=!!revs[k];
  return {place:+v[0],line:v[rev?2:1],label:names[spread][k]+'　·　'+titleOf(c,rev),rev,id:c.id}
 });
 const first=shots[0],last=shots.at(-1),two=spread===2&&cards.length===2;
 const lead=shots.length===spread?intros[spread]:'一封信从云端落进你手里，信上只画了几枚陌生的邮戳。';
 if(two){shots[0].line='沿左边走，'+shots[0].line;shots[1].line='而在另一条路上，'+shots[1].line}
 const end=two?'两条路的尽头，都有一盏灯。你提笔，在想去的那个地址旁画了一颗星。':
 '你'+destinations[last.place]+(last.rev?'信背后，小时候的你写着「不用赶，我还在这里等你。」':'拆信的孩子抬起头。那是小时候的你，正等着听后来的故事。');
 return [{place:first.place===0?1:0,label:'序　·　云上来信',line:lead},...shots,{place:last.place===5?0:5,label:'尾声　·　收信人',line:end,final:true}];
}
let shots=[],shotIndex=0,clock=0,paused=false,lastTime=0,frame=0,single=null;
const props=[3,1,2,1,2,3,1,0,0,1,2,2];
const envelope='<svg viewBox="0 0 120 82" class="letter" fill="#fff5cd" stroke="#c28c42" stroke-width="2"><path d="M2 2h116v78H2z"/><path d="m2 80 58-43 58 43"/><path fill="#fffef1" d="M2 2l58 48 58-48Z"/><circle cx="60" cy="48" r="10" fill="#cf973b"/><path fill="white" stroke="none" d="m60 40 2 6 6 2-6 2-2 6-2-6-6-2 6-2Z"/></svg>';
const positions=['voyage','haste','lamp','wait','lamp','voyage','haste','wait','wait','voyage','haste','lamp'];
function drawSet(s){
 const id=s.place, reverse=s.rev?' reverse':'';
 const particles=Array.from({length:22},(_,j)=>'<i style="left:'+((j*37+13)%100)+'%;--d:-'+(j*.57)+'s;--v:'+(4+j%7)+'s"></i>').join('');
 const scene=document.createElement('div');
 scene.className='set place'+id+reverse+' '+(s.final?'final':positions[id]);
 scene.innerHTML='<div class="vista" style="background-image:url('+paint('s'+id)+')"></div><div class="beams"></div><div class="floaters">'+particles+'</div>'+paperBird+'<div class="promenade"></div><div class="path">'+pilgrim+'</div><div class="bouquet"></div>';
 const prop=document.createElement('img');
 prop.src=paint('float'+props[id]);prop.className='floatProp vessel'+props[id];prop.alt='';
 scene.querySelector('.beams').after(prop);
 if(s.final){
  scene.insertAdjacentHTML('beforeend','<div class="child">'+pilgrim.replaceAll('silk','smallSilk')+'</div>'+envelope);
  scene.querySelector('.child .cloak').setAttribute('fill','#c4812b')
 }else if(positions[id]==='lamp'){
  const lamp=document.createElementNS('http://www.w3.org/2000/svg','image');
  lamp.setAttribute('href',paint('float2'));lamp.setAttribute('x','77');lamp.setAttribute('y','134');
  lamp.setAttribute('width','47');lamp.setAttribute('height','54');lamp.setAttribute('class','lampGlass');
  scene.querySelector('.arm').append(lamp);prop.remove()
 }else if(positions[id]==='wait'||shotIndex===0){
  scene.insertAdjacentHTML('beforeend',envelope)
 }
 const prev=stage.lastElementChild;
 stage.append(scene);
 if(prev){prev.classList.add('out');setTimeout(()=>prev.remove(),850)}
 if(s.id)scene.insertAdjacentHTML('beforeend','<img alt="" class="cameo" src="'+paint('p'+s.id)+'">');
 narrative.innerHTML='<small>'+s.label+'</small><p>'+s.line+'</p>';
 narrative.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:580});
 if(bgmOn&&bgmCtx&&bgmMaster){
  const t=bgmCtx.currentTime;
  [0,7,s.rev?10:12].forEach((v,k)=>{
   const o=bgmCtx.createOscillator(),g=bgmCtx.createGain(),at=t+k*.24;
   o.frequency.value=220*2**((v+[0,2,5,7][id%4])/12);
   g.gain.setValueAtTime(.001,at);g.gain.exponentialRampToValueAtTime(.52,at+.09);
   g.gain.exponentialRampToValueAtTime(.001,at+3);
   o.connect(g).connect(bgmMaster);o.start(at);o.stop(at+3.1)
  })
 }
}
function cue(k){
 shotIndex=k;clock=0;lastTime=performance.now();
 const s=shots[k];drawSet(s);
 find('#meter').textContent=settings[s.place]+'　'+(k+1)+' / '+shots.length;
 if(single&&k===1){
  const p=scripts[single.i];
  narrative.insertAdjacentHTML('beforeend','<div class="fork"><button>'+p[3]+'</button><button>'+p[4]+'</button></div>');
  narrative.querySelectorAll('button').forEach((el,b)=>el.onclick=()=>{
   single.b=b;single.date=Date.now();saveTicket(single);
   shots.push({place:single.b?5:4,label:'终幕　·　'+p[3+b],line:p[5+b]});
   find('#skip').hidden=false;if(paused)find('#pause').click();cue(2)
  })
 }
}
function projection(now){
 if(!paused&&!document.hidden)clock+=Math.max(0,Math.min(now-lastTime,120));
 lastTime=now;
 const duration=Math.max(5900,shots[shotIndex].line.length*172+1200);
 const waiting=single&&shotIndex===1;
 film.style.setProperty('--progress',waiting?1:Math.min(1,clock/duration));
 if(!waiting&&clock>=duration){
  if(shotIndex===shots.length-1){finish();return}
  cue(shotIndex+1)
 }
 frame=requestAnimationFrame(projection)
}
function playFilm(list,ticket=null){
 cancelAnimationFrame(frame);shots=list;single=ticket;stage.replaceChildren();paused=false;
 find('#skip').hidden=!!ticket;film.classList.remove('paused');find('#pause').textContent='暂停';
 film.showModal();cue(0);frame=requestAnimationFrame(projection)
}
function finish(){
 cancelAnimationFrame(frame);film.close();stage.replaceChildren();
 if(single&&single.b!==undefined)ticketResult(single);
 else if(!single){
  const reading=find('.reading-block');
  if(reading){reading.scrollIntoView({block:'start',behavior:'smooth'});reading.animate([{opacity:.1,translate:'0 24px'},{opacity:1,translate:'0 0'}],{duration:720})}
 }
}
find('#pause').onclick=()=>{paused=!paused;film.classList.toggle('paused',paused);find('#pause').textContent=paused?'继续':'暂停'};
find('#skip').onclick=finish;
film.oncancel=e=>{e.preventDefault();finish()};
