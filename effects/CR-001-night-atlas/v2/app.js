/* CR-001 · v2 Astral Reliquary — original procedural crystal and orbit choreography. */
(() => {
'use strict';
const $=id=>document.getElementById(id), world=$('world'),eye=$('eye'),deck=$('cards');
const slots=[
 {name:'境界',en:'REALM',items:[['月蚀古城','星轨偏折的古老王城'],['无昼群岛','天空下漂浮的岛屿'],['白银花园','雪白玫瑰盛开的旧日庭院'],['镜海王国','海平面之下的倒影王庭'],['暮色钟塔','一座永不敲响十三点的钟楼'],['失语森林','树木会替人保存秘密'],['沙海禁城','时间在细砂中逆流'],['星鹭港','星象师交易航线的港口'],['玻璃圣域','万片彩窗封住了誓言'],['深紫裂隙','梦境与现实最薄的地方'],['蔷薇坟丘','被遗忘的精灵王庭'],['潮汐图书馆','每一页都能通往别处'] ]},
 {name:'身位',en:'ROLE',items:[['流亡王女','携带旧国印玺的继承人'],['守夜学者','能读懂失落星文的人'],['无冕指挥官','从未领受过勋章的统帅'],['月光制图师','用梦描绘世界边缘'],['白银术师','以月色缝补破碎事物'],['神殿逃亡者','背弃神谕的最后见证人'],['禁书收藏家','拥有不能公开的目录'],['逐光旅人','永远走在黎明之前'],['宝石鉴定师','能听见晶石的记忆'],['缄默使节','受命携带无字国书'],['旧日继承人','某场未结束战争的后裔'],['星船掌舵者','寻找不在地图上的海'] ]},
 {name:'启示',en:'CALLING',items:[['追索失落的名字','一个名字正从历史中被抹去'],['唤醒沉睡之门','门后有人一直等待'],['盗取黎明','在日出以前完成约定'],['拯救另一段时间','命运曾经走错一次'],['聆听星辰的证词','群星见证了一桩旧案'],['找到最后的见证人','所有人都说他已经死去'],['交换一场奇迹','代价写在誓言背面'],['带回被放逐的王','谁也不记得放逐的理由'],['修补破碎的冠冕','裂纹里藏着预言'],['打开不许启封的信','封蜡上的纹章属于你'],['追随月下白鹿','它每夜只出现七分钟'],['解读第十三颗星','没有天文学家承认它存在'] ]},
 {name:'变数',en:'TURN',items:[['同盟者正在说谎','谎言也许是为了保护你'],['你来自结局之后','这一切并非第一次发生'],['宝石认出了你','它记得你从未经历的往昔'],['月亮今夜不会升起','无人知道太阳是否还会回来'],['真正的敌人尚未降生','只有你看见了另一种时间'],['失物主动回到手里','却多出一份陌生记忆'],['王座上坐着你的影子','它比你更像传说中的君主'],['誓约比生命更古老','无人能说清是谁先许下的'],['每个人都遗忘了昨日','唯独你保留了全部细节'],['群星忽然改变位置','历史的坐标正在偏移'],['你的倒影拒绝离开','它开始替你回答问题'],['最后一页写着你的名字','纸上墨迹仍未干透'] ]}
];
const moods={all:'任由星辰',serene:'静夜漫游',wonder:'奇境秘闻',storm:'风暴边缘'};
let chosen=[0,0,0,0],locks=[false,false,false,false],phase='sealed',mood='all',running=false,readingNo=245;const selectedPositions=[1,3,6,8];
let cards=[],saved=[],timer=0;
try{saved=JSON.parse(localStorage.getItem('reliquary_saved_v2')||'[]');if(!Array.isArray(saved))saved=[]}catch{saved=[]}
const seeded=n=>{let x=n|0;return()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return (x>>>0)/4294967296;}};
const rand=seeded(741192);const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function parseLink(){const s=new URLSearchParams(location.search).get('p');if(!s)return null;const m=s.match(/^(\d{1,2})\.(\d{1,2})\.(\d{1,2})\.(\d{1,2})\|([a-z]+)$/);if(!m)return null;const ids=m.slice(1,5).map(Number);if(ids.some((id,i)=>id>=slots[i].items.length))return null;return {ids,mood:m[5] in moods?m[5]:'all'};}
function buildCards(){deck.textContent='';cards=[];for(let i=0;i<10;i++){
  const el=document.createElement('button');el.type='button';el.className='orbit-card'+(selectedPositions.includes(i)?' selected':'');el.setAttribute('aria-label','尚未揭开的星象卡');el.dataset.position=String(i);el.style.transition='none';
  el.innerHTML=`<span class="float" style="--float-time:${(4.4+(i%5)*.76).toFixed(2)}s;--float-delay:${(i*.33).toFixed(2)}s"><span class="card-faces"><span class="card-face back"><span class="card-number">${String(i+1).padStart(2,'0')}</span><span class="card-reflection"></span></span><span class="card-face front"><span class="face-eyebrow"></span><span class="face-name"></span><span class="face-mini"></span></span></span></span>`;
  el.addEventListener('click',()=>{const r=selectedPositions.indexOf(i);if(r<0){if(phase==='sealed')toast('触碰晶心，让群星先开口');return}if(phase==='reading'&&!running){locks[r]=!locks[r];el.classList.toggle('locked',locks[r]);toast(locks[r]?'这一张命运将被保留':'命运再次流动');}});
  deck.appendChild(el);cards.push(el);
 }cards.forEach((el,i)=>positionCard(i,0));requestAnimationFrame(()=>cards.forEach(el=>{el.style.transition=''}));
 }
function positionCard(i,mode=0){const n=cards.length,t=i/(n-1),a=t*Math.PI;let x=.5-.475*Math.cos(a),y=.49-.345*Math.sin(a);let angle=-24+48*t,scale=1;if(mode===1){x=.5-.43*Math.cos(a);y=.5-.4*Math.sin(a);scale=1.06;}if(mode===2){x=.5-.47*Math.cos(a);y=.52-.39*Math.sin(a);scale=1;}
 const el=cards[i];el.style.left=(x*100)+'%';el.style.top=(y*100)+'%';el.style.transform=`translate(-50%,-50%) rotate(${angle}deg) scale(${scale})`;
}
function updateCards(mode){for(let i=0;i<cards.length;i++)positionCard(i,mode)}
function prepareResult(){for(let r=0;r<4;r++) {const i=selectedPositions[r],c=cards[i],it=slots[r].items[chosen[r]];c.querySelector('.face-eyebrow').textContent=slots[r].en;c.querySelector('.face-name').textContent=it[0];c.querySelector('.face-mini').textContent=['I','II','III','IV'][r];c.classList.toggle('locked',locks[r]);c.setAttribute('aria-label',`${slots[r].name}: ${it[0]}，点击${locks[r]?'解锁':'锁定'}`);}for(let i=0;i<cards.length;i++)cards[i].classList.toggle('is-dormant',!selectedPositions.includes(i));}
function shuffle(){chosen=chosen.map((id,i)=>locks[i]?id:Math.floor(Math.random()*slots[i].items.length));readingNo=100+Math.floor(Math.random()*899);$('cycleNo').textContent=readingNo;}
function renderStory(){const [worldName,role,call,turn]=slots.map((s,i)=>s.items[chosen[i]]);
$('readingNumber').textContent='№ '+String(readingNo).padStart(4,'0');$('readingTitle').textContent=`${role[0]} · ${worldName[0]}`;
$('readingCopy').textContent=`你来到${worldName[0]}。${worldName[1]}。此刻，你是${role[0]}——${role[1]}。你必须${call[0]}，因为${call[1]}。然而群星遗漏了一个秘密：${turn[0]}；${turn[1]}。命运并未替你决定结局。`;
$('readingDetails').textContent='';slots.forEach((s,i)=>{const sp=document.createElement('span');sp.textContent=['Ⅰ','Ⅱ','Ⅲ','Ⅳ'][i]+' · '+s.name+' / '+s.items[chosen[i]][0];$('readingDetails').appendChild(sp)});
}
function delay(ms){return new Promise(resolve=>setTimeout(resolve,ms))}
function setPhase(s){phase=s;world.classList.toggle('is-awake',s==='awaking'||s==='reading');world.classList.toggle('has-reading',s==='reading');$('drawLabel').textContent=s==='reading'?'重启另一种命运':'开启命运之环';}
async function draw(keep=false){if(running)return;running=true;$('drawBtn').disabled=true;
 if(phase==='reading'){$('reading').style.pointerEvents='none';world.classList.remove('has-reading');cards.forEach(c=>c.classList.remove('flipped'));await delay(1000);cards.forEach(c=>c.classList.remove('is-dormant'));updateCards(0);setPhase('sealed');await delay(360)}
 if(!keep)shuffle();prepareResult();renderStory();setPhase('awaking');updateCards(1);
 $('stageLabel').setAttribute('aria-hidden','true');await delay(740);
 for(let r=0;r<4;r++){cards[selectedPositions[r]].classList.add('flipped');await delay(255)}
 await delay(730);setPhase('reading');updateCards(2);$('reading').style.pointerEvents='';await delay(850);running=false;$('drawBtn').disabled=false;
}
function closeReading(){if(running)return;if(phase==='reading'){setPhase('awaking');toast('点击任意发光命运牌，可以锁住它')}}
function reset(){if(running)return;locks=locks.map(()=>false);cards.forEach(x=>{x.classList.remove('flipped','locked','is-dormant')});setPhase('sealed');updateCards(0);$('stageLabel').removeAttribute('aria-hidden');toast('星环已复位')}
function toast(s){const t=$('toast');t.textContent=s;t.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>t.classList.remove('show'),2300)}
function shareUrl(){const u=new URL(location.href);u.search='?p='+chosen.join('.')+'|'+mood;u.hash='';return u.toString()}
async function share(){const u=shareUrl();try{if(navigator.share){await navigator.share({title:'晶心星环 · 我的命运',text:'一颗晶心为我揭开的四张命运牌',url:u});return}await navigator.clipboard.writeText(u);toast('链接已复制，朋友会打开同一组牌')}catch(e){if(e.name==='AbortError')return;showDialog('分享命运','复制下面的地址发给朋友：<p class="urltext"></p>',()=>{const p=document.querySelector('.urltext');p.textContent=u;p.style.cssText='word-break:break-all;user-select:all'})}}
function save(){if(phase!=='reading')return;const item={c:chosen.slice(),m:mood,t:Date.now()};saved.unshift(item);saved=saved.slice(0,30);try{localStorage.setItem('reliquary_saved_v2',JSON.stringify(saved))}catch{}toast('此刻已收进你的星象藏页')}
function showDialog(title,html,onOpen){$('overlayTitle').textContent=title;$('overlayBody').innerHTML=html;$('overlay').hidden=false;onOpen?.()}
function archive(){const html=saved.length?saved.map((e,i)=>{const d=new Date(e.t);return `<button class="saved-item" data-restore="${i}">✦　${slots[1].items[e.c[1]][0]} · ${slots[0].items[e.c[0]][0]}<small>${d.toLocaleDateString('zh-CN')}　点击重新开启</small></button>`}).join(''):'<p>还没有收藏。抽完四张牌，点击「收藏此刻」，它就会留在这里。</p>';
 showDialog('我的命运藏页',html);document.querySelectorAll('[data-restore]').forEach(x=>x.addEventListener('click',async()=>{const it=saved[+x.dataset.restore];$('overlay').hidden=true;locks=locks.map(()=>false);chosen=it.c.slice();mood=it.m;await draw(true)}));}
$('drawBtn').addEventListener('click',()=>draw());$('resetBtn').addEventListener('click',reset);$('readingClose').addEventListener('click',closeReading);$('historyBtn').addEventListener('click',archive);$('saveBtn').addEventListener('click',save);$('shareBtn').addEventListener('click',share);$('lockInfo').addEventListener('click',()=>toast('点上方四张亮着的命运牌，保留你想留下的结果'));
$('aboutBtn').addEventListener('click',()=>showDialog('如何唤醒晶心',`<p>触碰中央命运按钮：圆环推进，十枚星牌排列成弧，四张命运牌依次翻开。</p><p>抽完之后，可以点亮起的卡片锁定其中一张。下一次重新抽取时，只有没锁的牌会改变。</p><p>收藏保存在本机，分享链接则可以带朋友看到相同的一组牌。</p><p>这是受开源「命运牌阵」的完整动作时序启发、重新设计的原创场景；不是原作者作品。</p>`));$('overlayClose').addEventListener('click',()=>{$('overlay').hidden=true});$('overlay').addEventListener('click',e=>{if(e.target===$('overlay'))$('overlay').hidden=true});
// Browser-visible animated graphite cloud and meteor micro-particles. Rendered separately from the 3D gem.
const dust=$('dust'),ctx=dust.getContext('2d',{alpha:true}),stars=[],splinters=[];
for(let i=0;i<270;i++){stars.push({x:rand(),y:rand(),r:.2+rand()*1.3,a:rand()*.65+.1,s:rand()*2.4,p:rand()*Math.PI*2})}
for(let i=0;i<85;i++){splinters.push({x:rand(),y:rand(),size:1+rand()*6,rot:rand()*6.3,a:.09+rand()*.3,dx:rand()*.2-.1,dy:rand()*.2-.1})}
function drawSpace(t){const W=dust.clientWidth,H=dust.clientHeight;if(dust.width!==Math.round(W*devicePixelRatio*.8)||dust.height!==Math.round(H*devicePixelRatio*.8)){dust.width=Math.round(W*devicePixelRatio*.8);dust.height=Math.round(H*devicePixelRatio*.8)}ctx.setTransform(dust.width/W,0,0,dust.height/H,0,0);ctx.clearRect(0,0,W,H);ctx.save();
 // Filmy diagonal ink strokes blend over the static cloud field.
 const flow=Math.sin(t*.0001);ctx.globalAlpha=.15;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(-W*.08,H*(.29+i*.07));ctx.bezierCurveTo(W*.25,H*(.12+i*.05),W*.72,H*(.63+i*.025),W*1.08,H*(.30+i*.06));ctx.strokeStyle=i%2?'#efc9ff':'#05031b';ctx.lineWidth=11+i*4;ctx.filter='blur(12px)';ctx.stroke()}ctx.filter='none';
 for(const st of stars){const x=st.x*W,y=st.y*H,a=st.a*(.65+.35*Math.sin(t*.0007*st.s+st.p));ctx.globalAlpha=a;ctx.beginPath();ctx.arc(x+Math.sin(t*.00012+st.p)*4,y+Math.cos(t*.00009+st.p)*3,st.r,0,Math.PI*2);ctx.fillStyle=st.r>.9?'#fffaff':'#e4c8fb';ctx.shadowBlur=st.r>1.2?4:0;ctx.shadowColor='#db9dff';ctx.fill();if(st.r>1.13){ctx.beginPath();ctx.moveTo(x-5,y);ctx.lineTo(x+5,y);ctx.moveTo(x,y-5);ctx.lineTo(x,y+5);ctx.strokeStyle='#f9e8ff';ctx.lineWidth=.45;ctx.stroke();}}
 ctx.shadowBlur=0;for(let i=0;i<splinters.length;i++){const p=splinters[i],x=(p.x*W+Math.sin(t*.00012+i)*9),y=(p.y*H+Math.cos(t*.00014+i*1.4)*9);ctx.globalAlpha=p.a;ctx.save();ctx.translate(x,y);ctx.rotate(p.rot+t*.00003*(i%3-1));ctx.fillStyle=i%3?'#eee0ff':'#aa7dd2';ctx.beginPath();ctx.moveTo(-p.size,0);ctx.lineTo(p.size*.4,-p.size*.25);ctx.lineTo(p.size*.6,p.size*.45);ctx.closePath();ctx.fill();ctx.restore()}
 ctx.globalAlpha=1;ctx.restore();}
const gcanvas=$('gem'),gx=gcanvas.getContext('2d',{alpha:true}),M=GEM_MESH;
function renderGem(ms){const W=gcanvas.width,H=gcanvas.height;gx.setTransform(1,0,0,1,0,0);gx.clearRect(0,0,W,H);const t=ms*.00012;const ay=Math.sin(t)*.21+.17,ax=Math.sin(t*.65)*.075,az=Math.sin(t*.7)*.028;const size=170;
 const V=M.v.map(([x,y,z])=>{ // original heart silhouette raised triangulated in perspective
  y=-y;const a=Math.cos(ay),b=Math.sin(ay);let xx=x*a+z*b,zz=-x*b+z*a;const ca=Math.cos(ax),sa=Math.sin(ax);let yy=y*ca-zz*sa;zz=y*sa+zz*ca;let xp=xx*Math.cos(az)-yy*Math.sin(az),yp=xx*Math.sin(az)+yy*Math.cos(az);const fac=2.6/(2.6-zz*.62);return {x:W/2+xp*size*fac,y:H/2+yp*size*fac,z:zz,xx,yy,fac}});
 const faces=M.f.map((f,i)=>{const [v1,v2,v3]=f.map(k=>V[k]);const u=[v2.xx-v1.xx,v2.yy-v1.yy,v2.z-v1.z],v=[v3.xx-v1.xx,v3.yy-v1.yy,v3.z-v1.z];const n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const mag=Math.hypot(...n)||1;const dot=Math.abs((n[0]*-.43+n[1]*.53+n[2]*.72)/mag),z=(v1.z+v2.z+v3.z)/3;return {v:[v1,v2,v3],i,dot,z}}).sort((a,b)=>a.z-b.z);
 gx.save();gx.shadowColor='#ba7de8';gx.shadowBlur=0;gx.globalAlpha=.95;
 for(const f of faces){const p=f.v;const seed=((f.i*53+17)%101)/101;
 const cx=(p[0].xx+p[1].xx+p[2].xx)/3,cy=(p[0].yy+p[1].yy+p[2].yy)/3;
 // An angular photographic environment map: broad black and pearl-white reflected strips.
 const env=.50+.27*Math.sin((cx*.9-cy*.42)*5.9)+.19*Math.cos((cx*1.2+cy*.4)*7.1);
 const stripe=Math.abs(Math.sin((cx*.94+cy*.32)*5.7));
 let lum=clamp(.10+.40*f.dot+.48*env+.22*(seed-.5)+.22*stripe,0,1);
 if(f.i%17===4)lum*=.28; if(f.i%13===3)lum=clamp(lum*1.4,0,1);
 const cold=(f.i%4===0),hue=cold?248:273,sat=7+(cold?15:24)+lum*8;
 const light=8+Math.pow(lum,1.3)*90,alpha=.91+lum*.08;
 gx.beginPath();gx.moveTo(p[0].x,p[0].y);gx.lineTo(p[1].x,p[1].y);gx.lineTo(p[2].x,p[2].y);gx.closePath();gx.fillStyle=`hsla(${hue},${sat}%,${light}%,${alpha})`;gx.fill();
 gx.lineWidth=(f.i%15===0?.92:.27);gx.strokeStyle=`rgba(247,236,255,${.09+lum*.26})`;gx.stroke();}
 gx.shadowBlur=0;
 const o=M.outline.map(i=>V[i]);gx.beginPath();o.forEach((v,i)=>i?gx.lineTo(v.x,v.y):gx.moveTo(v.x,v.y));gx.closePath();gx.lineWidth=1.6;gx.strokeStyle='#f8dbff99';gx.shadowColor='#f5d4ff';gx.shadowBlur=13;gx.stroke();gx.shadowBlur=0;
 // white refracted glints and broken prismatic highlights
 for(let i=0;i<12;i++){const id=(i*11+29)%M.v.length,v=V[id],a=(Math.sin(ms*.0013+i*3.2)+1)/2;if(a>.93){gx.fillStyle=`rgba(255,248,255,${(a-.9)*7})`;gx.beginPath();gx.arc(v.x,v.y,(a-.9)*13,0,Math.PI*2);gx.fill()}}
 gx.restore();}
let started=performance.now(),last=0;function frame(ms){if(ms-last>42){drawSpace(ms);renderGem(ms);$('clockNumber').textContent=String(Math.floor(ms/1000)%60).padStart(2,'0');last=ms;}requestAnimationFrame(frame)}
buildCards();requestAnimationFrame(frame);
const shared=parseLink();if(shared){chosen=shared.ids;mood=shared.mood;$('cycleNo').textContent='✦';draw(true)}
window.ASTRAL_QA={get state(){return {phase,chosen:[...chosen],locks:[...locks],mood,visibleCards:cards.length,share:shareUrl(),saved:saved.length}},draw,reset};
})();