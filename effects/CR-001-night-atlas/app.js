/* 星潮秘仪 / The Night Atlas — original interactive adaptation
 * Interaction study: an arc dealt from one continuous deck; delayed 3D reveals;
 * physically continuous fold-before-reshuffle; seeded permalink; persistent archive.
 * No copyrighted story content or style assets copied from the reference project.
 */
(() => {
  'use strict';
  const WORLD = [
    {id:'w01',name:'沉鲸群岛',sub:'鲸骨下的低潮',mood:'serene',sense:'鲸鸣穿过雾中的海峡，旧船帆像褪色的月亮一样低垂',detail:'你在退潮时登岸，发现岸边的灯塔只为那些尚未归来的人点亮。'},
    {id:'w02',name:'暮色书塔',sub:'只在黄昏开门',mood:'serene',sense:'白色纸蛾绕着塔窗飞，楼梯间浮动着温暖的灰尘',detail:'每一本书都记录着未曾发生的告别，有人正在书脊上写下你的名字。'},
    {id:'w03',name:'月桂空庭',sub:'被遗忘的温室',mood:'serene',sense:'露水滴在银叶上，玻璃温室里仍留着春天的温度',detail:'花朵在无人看见时缓慢转身，仿佛某场约定从未结束。'},
    {id:'w04',name:'云上驿站',sub:'云海末班车',mood:'serene',sense:'铁轨沿浮云边缘延伸，远处汽笛轻得像一声叹息',detail:'每个旅客都带着一封未寄出的信，而列车没有固定的终点。'},
    {id:'w05',name:'霜铃山径',sub:'雪线以上',mood:'serene',sense:'琉璃风铃悬在雪松间，寒气将呼吸凝成细小的星屑',detail:'登山者说，在最安静的一夜可以听见群山彼此交谈。'},
    {id:'w06',name:'白鸽天港',sub:'风停泊的地方',mood:'serene',sense:'港湾上空漂着成千上万的白色纸鸽，日光落在贝壳屋顶上',detail:'这里的人用风向辨认故乡，却没有人记得第一阵风从何而来。'},
    {id:'w07',name:'翡翠日轮',sub:'双日交会的城',mood:'wonder',sense:'两轮日光在绿松石屋顶间交错，街道上的影子却始终朝向同一个方向',detail:'天文学家正在等待第三次日出——那时人们会想起失去的记忆。'},
    {id:'w08',name:'七弦月庭',sub:'月亮的音乐室',mood:'wonder',sense:'七道银河像琴弦悬于空中，每一颗流星都奏出不同的音阶',detail:'夜间的演奏者从不露面，唯一的听众是庭院中央不会生长的树。'},
    {id:'w09',name:'镜潮迷宫',sub:'水面之下的天空',mood:'wonder',sense:'走廊的尽头是一片倒悬的海，脚步声惊起水中的星群',detail:'镜中的道路比现实多一条，你必须决定走向哪一个自己。'},
    {id:'w10',name:'琥珀花国',sub:'停在一秒前',mood:'wonder',sense:'巨大的花蕾凝在半开的瞬间，蜜蜂像黄金纽扣停在空气里',detail:'只有外来者能够继续行走，而王宫的钟声每百年才会落下一拍。'},
    {id:'w11',name:'琉璃龙眠',sub:'古龙的梦境',mood:'wonder',sense:'山脉像半透明的蓝绿色鳞片，云影沿着巨大的背脊缓缓游移',detail:'它仍在沉睡；每当梦境翻页，一座村庄便会从地图上消失。'},
    {id:'w12',name:'星骸剧院',sub:'演给宇宙看的戏',mood:'wonder',sense:'幕布由夜空缝成，演员的面具上闪烁着远方星系的细光',detail:'这里每一出戏都有观众，哪怕整个星球已经无人居住。'},
    {id:'w13',name:'黑帆渡口',sub:'暴风眼里的码头',mood:'storm',sense:'漆黑的海面忽然掀起银色浪墙，铜钟在无人敲打时彻夜震响',detail:'今夜只有一艘船能够出航，但每个船长都收到不同的航图。'},
    {id:'w14',name:'灰烬王庭',sub:'熄灭之前',mood:'storm',sense:'碎金色的灰从天穹降落，长阶尽头的王座仍然温热',detail:'群臣已经逃走，只剩下一道尚未盖章的法令和一位迟到的见证者。'},
    {id:'w15',name:'裂风边城',sub:'地图折断之处',mood:'storm',sense:'城墙上布满古老的风蚀刻痕，旌旗在两个相反方向同时猎猎作响',detail:'再过一夜，整座城市的边界就会被重新划定。'},
    {id:'w16',name:'铁雨修道院',sub:'钟声落向大地',mood:'storm',sense:'铁灰色的雨砸在琉璃窗上，烛光下的每一张面孔都像在等待宣判',detail:'修道院里藏着一份足以推翻百年誓言的抄本。'},
    {id:'w17',name:'赤潮灯塔',sub:'最后的守夜人',mood:'storm',sense:'海天之间升起暗红色的潮汐，孤灯隔着风暴照向沉没的船队',detail:'灯塔已经发出三次求救信号，可每次返回的都是同一封匿名回信。'},
    {id:'w18',name:'断环天城',sub:'坠落的星轨',mood:'storm',sense:'巨大的青铜轨道在头顶断裂，碎片划过城市上方的冷绿夜空',detail:'有人宣称坠落是一次意外，另一些人相信它是早已写好的预言。'}
  ];
  const ROLE = [
    {id:'r01',name:'失约的信使',sub:'Messenger',detail:'你携带着一封没有收件人的信，却一直记得递出它时的温度。'},
    {id:'r02',name:'群星修补匠',sub:'Star Mender',detail:'你负责缝补夜幕上松脱的星点，因此总比别人更早发现裂缝。'},
    {id:'r03',name:'无冕继承人',sub:'Heir Uncrowned',detail:'你拥有继承一切的资格，却故意隐去了自己的姓名。'},
    {id:'r04',name:'月下制图师',sub:'Moon Cartographer',detail:'你能画出尚未出现的道路，却无法画下自己来时的方向。'},
    {id:'r05',name:'流浪的司钟人',sub:'Bellkeeper',detail:'你听得见时间错拍的声音，手中的怀表总比世界慢半分钟。'},
    {id:'r06',name:'潮汐译者',sub:'Tide Interpreter',detail:'你擅长听懂海潮送来的消息，却分不清哪一条来自未来。'},
    {id:'r07',name:'沉默的花匠',sub:'Silent Gardener',detail:'你曾让一株死去的花重新开口，从此所有花都知道你的秘密。'},
    {id:'r08',name:'最后的观星者',sub:'Last Astronomer',detail:'你守护着一座没有天窗的天文台，等待一场已被遗忘的天象。'},
    {id:'r09',name:'未归的船长',sub:'Captain Unreturned',detail:'你带领的船员都已回到故乡，唯独你的航海图上缺少最后一页。'},
    {id:'r10',name:'琥珀匣收藏家',sub:'Keeper of Amber',detail:'你收藏的不只是古物，还有那些被人舍弃的短暂瞬间。'},
    {id:'r11',name:'长夜的旁证人',sub:'Witness of Night',detail:'你从不参与争端，却总在决定命运的一刻出现在现场。'},
    {id:'r12',name:'匿名的君主',sub:'Unknown Sovereign',detail:'你已经拥有一座王国，只是国民尚不知道自己被谁统治。'},
    {id:'r13',name:'银纹傀儡师',sub:'Silversmith',detail:'你能让无生命的金属起舞，唯独无法命令它们替你撒谎。'},
    {id:'r14',name:'穿云的驿骑',sub:'Cloud Rider',detail:'你比所有信件更快抵达目的地，却因此常常提前得知结局。'},
    {id:'r15',name:'失去影子的人',sub:'Shadowless',detail:'你的影子留在了某个不该停留的地方，而那里的你仍在继续生活。'},
    {id:'r16',name:'禁书誊写者',sub:'Copyist',detail:'你誊抄的每一页都会改变原书的细节，越精确，变得越多。'}
  ];
  const CALL = [
    {id:'c01',name:'取回失落的名字',sub:'The Forgotten Name',detail:'一段失落的称呼正在梦里反复出现，直到有人愿意亲口念出。'},
    {id:'c02',name:'赴一场未寄的邀约',sub:'The Unsent Invitation',detail:'一封邀请函没有地址，却精准地出现在你每天必经的路上。'},
    {id:'c03',name:'修复失准的星钟',sub:'The Astral Clock',detail:'只要星钟再慢一拍，这一季的黎明就不会如约到来。'},
    {id:'c04',name:'护送最后一颗种子',sub:'The Last Seed',detail:'一种从未见过的植物将决定某个地方来年的模样。'},
    {id:'c05',name:'交换两个陌生人的命运',sub:'A Gentle Exchange',detail:'两段本不相干的人生被写在同一张纸上，等待一个中间人。'},
    {id:'c06',name:'解开王庭的第三封印',sub:'The Third Seal',detail:'前两道封印已被时间打开，最后一道却只认得活人的声音。'},
    {id:'c07',name:'赶在日落前归还月亮',sub:'Return the Moon',detail:'有人从天空借走了一轮月光，期限恰好是今日日落。'},
    {id:'c08',name:'寻找不存在的车站',sub:'An Unlisted Station',detail:'列车每个周末都少停一站，只有一张旧票记得那座站台。'},
    {id:'c09',name:'为一座城写下结尾',sub:'The Final Sentence',detail:'城市正在缓慢消失，只剩最后一句故事尚未有人落笔。'},
    {id:'c10',name:'听完海底的第一首歌',sub:'The First Song',detail:'最古老的旋律从水底传来，每一段都在描述尚未发生的事情。'},
    {id:'c11',name:'替失眠的巨龙守梦',sub:'Keeper of Dreams',detail:'巨龙每惊醒一次，天空就会多出一道无法弥合的裂纹。'},
    {id:'c12',name:'在废墟里点亮一扇窗',sub:'A Single Window',detail:'没有人知道那扇窗通向哪里，但所有迷路的人都认得它的光。'},
    {id:'c13',name:'夺回被交易的春天',sub:'Ransom for Spring',detail:'某个商人将春天写进契约，整个大陆因此忘记了花开的方式。'},
    {id:'c14',name:'替另一个自己作证',sub:'The Other You',detail:'一个与你同名的人被指控犯下你从未做过的事。'},
    {id:'c15',name:'找到王冠里的空位',sub:'The Missing Jewel',detail:'缺失的那颗宝石并不珍贵，珍贵的是它曾见证过的承诺。'},
    {id:'c16',name:'拯救最后一页日记',sub:'The Last Page',detail:'所有记载正在被浪潮冲淡，只有最后一页写着逃离的方法。'}
  ];
  const TURN = [
    {id:'t01',name:'同伴记得你的未来',sub:'Remembered Tomorrow',detail:'与你同行的人已经知道结局，却始终不肯告诉你是谁改变了它。'},
    {id:'t02',name:'地图在黎明后重写',sub:'A Moving Map',detail:'太阳升起后，所有熟悉的路都会通向一处从未有人抵达的地方。'},
    {id:'t03',name:'敌人寄来了花',sub:'Flowers from an Enemy',detail:'一份意料之外的礼物使你第一次怀疑双方真正的立场。'},
    {id:'t04',name:'每个谎言都会开花',sub:'The Blooming Lie',detail:'你每说出一句谎话，脚边便多一株细小的白色花。'},
    {id:'t05',name:'午夜可以借走一小时',sub:'A Borrowed Hour',detail:'你能让世界短暂停顿，但必须归还一段不属于自己的记忆。'},
    {id:'t06',name:'你的影子提前离场',sub:'The Departing Shadow',detail:'它开始独自前往一个地方，并且像是非常熟悉去路。'},
    {id:'t07',name:'宝物竟是一首摇篮曲',sub:'A Song as Treasure',detail:'被所有人争夺的东西没有重量，只有在无人注意时才能听见。'},
    {id:'t08',name:'第一份契约已经作废',sub:'A Broken Contract',detail:'你依赖的规则突然失效，曾被拒绝的人反而获得了选择权。'},
    {id:'t09',name:'失踪者就在镜中',sub:'A Figure in Glass',detail:'他看得见你，也能和你交谈，却拒绝从镜中走出来。'},
    {id:'t10',name:'风替你做了一次选择',sub:'The Chosen Wind',detail:'在岔路口，一阵突如其来的风悄悄改变了信封上的地址。'},
    {id:'t11',name:'王座认出了陌生人',sub:'The Throne Remembers',detail:'古老的权柄向一个无人认识的人低头，所有誓言开始松动。'},
    {id:'t12',name:'灯塔里住着昨天',sub:'Yesterday at the Tower',detail:'你必须先与昨日的自己谈一谈，才能得到通往明日的钥匙。'},
    {id:'t13',name:'风暴是人造的',sub:'A Crafted Storm',detail:'有人在高塔里精确计算每一场雷雨，好让所有航船沿预定的路行驶。'},
    {id:'t14',name:'钥匙藏在一句玩笑里',sub:'A Jest Becomes Key',detail:'那句你无意说出的玩笑突然变成最重要的通关暗语。'},
    {id:'t15',name:'真正的终点在身后',sub:'A Reversed Journey',detail:'走得越远，越能发现自己一直在靠近旅程最初的地方。'},
    {id:'t16',name:'星象开始模仿你',sub:'An Imitating Sky',detail:'你抬手时某颗星也随之移动，仿佛天空正在学习如何成为你。'}
  ];
  const DECKS=[
    {key:'world',label:'去处',en:'THE WORLD',num:'I',glyph:'world',items:WORLD},
    {key:'role',label:'身份',en:'THE SELF',num:'II',glyph:'self',items:ROLE},
    {key:'call',label:'召唤',en:'THE CALL',num:'III',glyph:'call',items:CALL},
    {key:'turn',label:'变数',en:'THE TURN',num:'IV',glyph:'change',items:TURN}
  ];
  const $=(q,r=document)=>r.querySelector(q);const $$=(q,r=document)=>[...r.querySelectorAll(q)];
  const deck=$('#deck'),readEl=$('#reading'),readTitle=$('#readingTitle'),readStory=$('#readingStory');
  const label=$('#drawLabel'),drawBtn=$('#drawButton');
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sleep=(ms)=>new Promise(resolve=>setTimeout(resolve,ms));
  const storeKey='night-atlas-saved-v1';
  const safeStore={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v);return true}catch{return false}}};
  let phase='sealed',busy=false,mood='all',current=null,locks=[false,false,false,false],toastTimer=null;
  const rng=(max)=>{if(window.crypto?.getRandomValues){const n=new Uint32Array(1);crypto.getRandomValues(n);return n[0]%max;}return Math.floor(Math.random()*max)};
  const find=(i,id)=>DECKS[i].items.find(x=>x.id===id);
  const idxItems=(m)=>WORLD.filter(w=>m==='all'||w.mood===m);
  const encode=(reading)=>reading?reading.picks.map(x=>x.id).join('.')+'~'+reading.mood:'';
  const decode=(value)=>{if(!value||value.length>150)return null;const [a,m]=value.split('~');const ids=a?.split('.');if(ids?.length!==4)return null;const picks=ids.map((id,i)=>find(i,id));if(picks.some(x=>!x))return null;return{picks,mood:['all','serene','wonder','storm'].includes(m)?m:'all'}};
  const hashRead=(reading)=>{const s=encode(reading);let h=2166136261;for(const x of s){h^=x.charCodeAt(0);h=Math.imul(h,16777619);}return String((h>>>0)%10000).padStart(4,'0')};
  const tell=(message)=>{const toast=$('#toast');toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2800)};
  const cardGlyph=['world','self','call','change'];

  function createDeck(){deck.innerHTML=DECKS.map((d,i)=>`
    <button type="button" class="oracle-card" data-index="${i}" aria-label="第${i+1}张牌：${d.label}，点击抽牌或锁定" aria-pressed="false">
      <span class="card-lock" aria-hidden="true">◆</span>
      <span class="card-inner"><span class="card-side card-back"><span class="back-corner top">✧</span><span class="back-ring"><svg class="back-symbol" viewBox="0 0 60 60"><use href="#icon-spark"/></svg></span><span class="back-corner bottom">✧</span><span class="back-numeral">${d.num} · NOCTIS</span></span>
      <span class="card-side card-front"><span class="front-corner">✶</span><span class="card-category">${d.label}</span><span class="card-category-en">${d.en}</span><svg class="front-glyph" viewBox="0 0 100 100"><use href="#icon-${d.glyph}"/></svg><span class="card-name">尚未揭晓</span><span class="card-caption"></span><span class="front-footer">${d.num} · ASTRA</span></span></span>
    </button>`).join('');
    $$('.oracle-card',deck).forEach((card,i)=>card.addEventListener('click',()=>toggleLock(i)));
  }
  function fillCards(reading){$$('.oracle-card',deck).forEach((card,i)=>{const p=reading.picks[i];$('.card-name',card).textContent=p.name;$('.card-caption',card).textContent=p.sub;card.classList.toggle('is-locked',locks[i]);card.setAttribute('aria-pressed',String(locks[i]));card.setAttribute('aria-label',`${DECKS[i].label}：${p.name}，${locks[i]?'已锁定，点击解锁':'点击锁定'}`)})}
  function selectMood(m,quiet=false){if(busy&&!quiet)return;const v=['all','serene','wonder','storm'].includes(m)?m:'all';mood=v;$$('.mood').forEach(btn=>{const active=btn.dataset.mood===v;btn.classList.toggle('is-active',active);btn.setAttribute('aria-pressed',String(active))});if(!quiet&&phase!=='sealed')tell('潮汐已改变，下一轮起生效。')}
  function choose(preselected){if(preselected)return preselected;const picks=DECKS.map((d,i)=>{
    if(current&&locks[i])return current.picks[i];
    const pool=i===0?idxItems(mood):d.items;
    let options=pool.filter(p=>!current||p.id!==current.picks[i].id);
    if(!options.length)options=pool;
    return options[rng(options.length)]
  });return{picks,mood};}
  function toggleLock(i){if(busy)return;if(phase!=='dealt'){draw();return;}locks[i]=!locks[i];const card=$$('.oracle-card',deck)[i];card.classList.toggle('is-locked',locks[i]);card.setAttribute('aria-pressed',String(locks[i]));card.setAttribute('aria-label',`${DECKS[i].label}：${current.picks[i].name}，${locks[i]?'已锁定，点击解锁':'点击锁定'}`);tell(locks[i]?`已封存「${current.picks[i].name}」，重抽时保留。`:`已解封「${current.picks[i].name}」。`);$('#readingStatus').textContent=locks.some(Boolean)?`封存 ${locks.filter(Boolean).length} / 4`:'Ⅰ · Ⅱ · Ⅲ · Ⅳ'}
  function storyOf(reading){const [w,r,c,t]=reading.picks;
    return `在「${w.name}」，${w.sense}。${w.detail}\n\n你以「${r.name}」的身份踏入这段夜航。${r.detail}\n\n群星将「${c.name}」交到你面前：${c.detail}\n\n只是，命运还藏着最后一枚伏笔——「${t.name}」。${t.detail}`;
  }
  function present(reading){const [w,r,c,t]=reading.picks;readTitle.textContent=`星光将你带往「${w.name}」`;readStory.textContent=storyOf(reading);$('#readingNo').textContent='NO. '+hashRead(reading);$('#readingGrid').innerHTML=reading.picks.map((p,i)=>`<div class="reading-cell"><div class="cell-n">${DECKS[i].num} · ${DECKS[i].label}</div><div class="cell-title"></div><div class="cell-desc"></div></div>`).join('');$$('.reading-cell').forEach((el,i)=>{$('.cell-title',el).textContent=reading.picks[i].name;$('.cell-desc',el).textContent=reading.picks[i].sub});$('#readingStatus').textContent=locks.some(Boolean)?`封存 ${locks.filter(Boolean).length} / 4`:'Ⅰ · Ⅱ · Ⅲ · Ⅳ';}
  async function draw(preselected=null){if(busy)return;busy=true;drawBtn.disabled=true;label.textContent='星图正在归位…';
    if(phase==='dealt'){
      readEl.classList.remove('is-visible');deck.dataset.phase='sealed';phase='sealed';
      await sleep(reduced?30:1050);
    }
    const reading=choose(preselected);
    current=reading;selectMood(reading.mood,true);
    if(preselected)locks=[false,false,false,false];
    fillCards(reading);present(reading);
    label.textContent='群星正在翻页…';
    void deck.offsetWidth;deck.dataset.phase='dealt';phase='dealt';
    await sleep(reduced?30:1980);
    readEl.classList.add('is-visible');
    drawBtn.disabled=false;label.textContent='收起旧牌 · 再问一次';busy=false;
    $('#interactionHint').textContent='点击任意已翻开的牌，可将它锁定；重抽时只改变没有锁定的牌。';
  }
  function getUrl(){const url=new URL(window.location.href);url.search='';url.hash='';if(current)url.searchParams.set('r',encode(current));return url.toString()}
  async function copyText(text){try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(text);return true}}catch{}
    const a=document.createElement('textarea');a.value=text;a.style.cssText='position:fixed;top:-5000px;opacity:0';document.body.appendChild(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch{}a.remove();return ok}
  function saved(){try{const a=JSON.parse(safeStore.get(storeKey)||'[]');return Array.isArray(a)?a.filter(x=>decode(x.r)).slice(0,32):[]}catch{return []}}
  function save(){if(!current)return;let arr=saved();const r=encode(current);arr=arr.filter(x=>x.r!==r);arr.unshift({r,when:Date.now()});const ok=safeStore.set(storeKey,JSON.stringify(arr.slice(0,24)));tell(ok?'这页星谕已被收进夜航藏页。':'浏览器无法保存，请使用分享链接。')}
  function openSaved(){const el=$('#savedList'),items=saved();if(!items.length){el.innerHTML='<div class="saved-empty">夜航藏页还是空的。<br>去翻开四张命运牌，再把喜欢的那一页收藏起来吧。<br><span style="color:#bd9d69">✧</span></div>';return}el.innerHTML=items.map((x,i)=>{const r=decode(x.r);const d=new Date(x.when);return `<article class="saved-card" data-id="${i}"><div><h3></h3><p></p></div><div class="saved-actions"><button type="button" class="open-saved" data-action="open">打开</button><button type="button" class="delete-saved" data-action="delete" aria-label="删除第${i+1}条收藏">✕</button></div></article>`}).join('');$$('.saved-card',el).forEach((card,i)=>{const r=decode(items[i].r);$('h3',card).textContent=`${r.picks[0].name} · ${r.picks[1].name}`;$('p',card).textContent=`${new Date(items[i].when).toLocaleDateString('zh-CN')} · ${r.picks[2].name} / ${r.picks[3].name}`});}
  async function share(){if(!current){tell('先抽出四枚星谕，才能分享。');return}const url=getUrl(),data={title:'星潮秘仪 · 我的四枚星谕',text:`我在星潮秘仪抽到了「${current.picks[0].name}」。来看看这段命运旅程。`,url};if(navigator.share){try{await navigator.share(data);return}catch(e){if(e.name==='AbortError')return}}const ok=await copyText(url);tell(ok?'分享链接已复制，发给朋友即可看到同一副牌。':'请复制浏览器地址栏中的链接分享。')}
  async function copyStory(){if(!current){tell('先抽出四枚星谕。');return}const text=`星潮秘仪 · THE NIGHT ATLAS\n${current.picks.map((x,i)=>DECKS[i].label+'｜'+x.name).join('\n')}\n\n${storyOf(current)}\n\n${getUrl()}`;tell(await copyText(text)?'故事与链接已经复制。':'复制失败，可以使用分享链接。')}
  function showDialog(id){const el=document.getElementById(id);if(id==='libraryDialog')openSaved();if(!el.open)el.showModal()}
  function setupEvents(){drawBtn.addEventListener('click',()=>draw());$$('.mood').forEach(b=>b.addEventListener('click',()=>selectMood(b.dataset.mood)));$('#saveButton').addEventListener('click',save);$('#shareButton').addEventListener('click',share);$('#copyButton').addEventListener('click',copyStory);$('#libraryButton').addEventListener('click',()=>showDialog('libraryDialog'));$('#aboutButton').addEventListener('click',()=>showDialog('aboutDialog'));
    $$('[data-close]').forEach(btn=>btn.addEventListener('click',()=>document.getElementById(btn.dataset.close).close()));$$('.overlay-dialog').forEach(d=>d.addEventListener('click',(e)=>{if(e.target===d)d.close()}));
    $('#savedList').addEventListener('click',(event)=>{const btn=event.target.closest('button[data-action]'),card=btn?.closest('[data-id]');if(!card)return;let arr=saved(),i=Number(card.dataset.id);if(!Number.isInteger(i)||!arr[i])return;if(btn.dataset.action==='delete'){arr.splice(i,1);safeStore.set(storeKey,JSON.stringify(arr));openSaved();tell('已移出夜航藏页。');return;}const p=decode(arr[i].r);$('#libraryDialog').close();locks=[false,false,false,false];draw(p);window.scrollTo({top:0,behavior:reduced?'instant':'smooth'})});
  }
  function initStarfield(){const canvas=$('#starfield'),ctx=canvas.getContext('2d',{alpha:true});if(!ctx)return;let w=0,h=0,particles=[],raf=null,last=0;let visible=true;
    const create=()=>{const count=Math.min(110,Math.max(50,Math.round(w*h/9200)));particles=Array.from({length:count},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.05+.24,a:Math.random()*.47+.18,phase:Math.random()*6.3,speed:Math.random()*.00065+.00015}))};
    const resize=()=>{const dpr=Math.min(window.devicePixelRatio||1,1.5);w=innerWidth;h=innerHeight;canvas.width=Math.floor(w*dpr);canvas.height=Math.floor(h*dpr);canvas.style.width=w+'px';canvas.style.height=h+'px';ctx.setTransform(dpr,0,0,dpr,0,0);create()};
    function paint(t){ctx.clearRect(0,0,w,h);for(const p of particles){const v=.64+.36*Math.sin(t*p.speed+p.phase);ctx.globalAlpha=p.a*v;ctx.beginPath();ctx.fillStyle='#e9dfb4';ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill()}ctx.globalAlpha=1}
    function tick(t){if(!visible)return; if(t-last>40){paint(t);last=t;}raf=requestAnimationFrame(tick)}
    window.addEventListener('resize',()=>{resize();paint(performance.now())},{passive:true});document.addEventListener('visibilitychange',()=>{visible=!document.hidden;if(visible&&!reduced){raf=requestAnimationFrame(tick)}else cancelAnimationFrame(raf)});resize();paint(0);if(!reduced)raf=requestAnimationFrame(tick);
  }
  createDeck();setupEvents();initStarfield();const preset=decode(new URLSearchParams(location.search).get('r'));if(preset){setTimeout(()=>draw(preset),reduced?0:350)}
  // Lightweight browser-facing test instrumentation; intentionally no internal data writes.
  window.NIGHT_ATLAS_TEST={counts:()=>DECKS.map(d=>d.items.length),phase:()=>phase,result:()=>current?.picks.map(x=>x.id)||null,locked:()=>[...locks],shareUrl:()=>getUrl()};
})();