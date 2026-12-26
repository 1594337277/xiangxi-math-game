'use strict';
const book=$('book14'),voices14={welcome:'嗨，我是小月！点开客人的相框，咱们一起看看卡在哪一步。',back:'回来啦！今天想先看看哪位客人的委托？',empty:'这里暂时没有待练的委托。去超市看看吧！',correct:'这一步改对啦！',star:'换了位客人，你也能独立完成啦！',stamp:'进步已经收进成长收藏啦！'};
const one14=(sel,root=document)=>root.querySelector(sel);
const chapterNames=['','找量','判关系','计算','带单位','表达'];
const art14=q=>q.product==="蜂蜜"?"assets/yue/honey.webp":q.image||stock13.find(x=>x.name===q.product)?.img||'assets/products/'+(/姜糖/.test(q.product)?'fenghuang-ginger-candy':/糍粑/.test(q.product)?'xiangxi-ciba':/猴桃/.test(q.product)?'xiangxi-kiwifruit':/泡椒/.test(q.product)?'danqing-pickled-pepper':'xiangxi-tea')+'.webp';
const guest14=r=>GUESTS.find(x=>x.name===r.q.customer)||GUESTS.find(x=>x.id===r.guestId);
function person14(host,fn){
 const actor=action(host,'',fn,'','actor14'),id='yue15'+(++uid14);
 actor.setAttribute('aria-label',host===one14('.ai-float')?'小月，翻开错题本':'小月，查看练习建议');
 actor.innerHTML=`<span class="body14"><svg viewBox="943 150 263 734" aria-hidden="true"><defs><clipPath id="${id}"><path d="M993 250Q995 202 1025 180Q1040 157 1074 159Q1125 161 1141 208L1142 227L1136 230L1138 251L1130 277L1114 297L1116 308L1129 319Q1175 329 1171 386Q1187 446 1164 471L1155 479L1169 516L1161 520L1176 587L1194 658Q1179 670 1137 684L1124 791L1129 805L1136 832Q1140 850 1126 857L1080 875L1058 871L1044 862L1046 853L1010 861Q982 862 988 843L998 832L1021 822L1036 799L1026 686L966 659L988 567L999 520L991 516L1000 482Q976 468 977 435L987 380L1003 350L1048 317L1064 304L1061 298Q1040 293 1027 281L1014 299L992 348L978 379L968 414L976 461L965 448L963 460L954 451L952 439L963 411L975 361L993 311L985 305L992 280L976 297L969 288L988 264L971 267L975 255Z M1062 852L1089 810L1094 787L1091 690L1074 690L1069 790L1074 819Z" clip-rule="evenodd"/></clipPath></defs>
 <image href="assets/yue/xiaoyue15.webp" x="943" y="150" width="263" height="734" clip-path="url(#${id})"/>
 <g class="blink15"><path fill="#edb579" d="M1056 250Q1067 227 1081 243L1081 254L1056 258ZM1106 238Q1111 222 1122 229L1127 243L1109 248Z"/>
 <path d="M1058 249q11 7 22-3M1108 239q8 5 15-3" fill="none" stroke="#653c20" stroke-width="2.8" stroke-linecap="round"/></g>
 <g class="mouth15"><path d="M1085 280Q1099 280 1107 273Q1102 294 1085 280Z" fill="#893d30"/><path d="M1091 283Q1096 280 1102 281Q1098 287 1091 283Z" fill="#ef9680"/></g>
 </svg></span><b>小月 · AI错题教练</b>`;
 const layer=actor.querySelector('.body14'),pic=layer.querySelector('image');
 layer.style.visibility='hidden';
 pic.addEventListener('load',()=>{layer.style.visibility='visible'},{once:true});
 return actor
}
let uid14=0,audio15,frame15;
function hush14(){
 if(audio15){audio15.pause();audio15=null}
 cancelAnimationFrame(frame15);
 document.querySelectorAll('.mouth15').forEach(m=>m.style.opacity=0)
}
window.hush14=hush14;
const clip15=k=>{try{return localStorage.getItem('yue.take.'+k)}catch{return null}};
function speak14(k){
 const src=clip15(k);if(!src||!book.open||!settings.voiceOn)return;
 stopVoice();const a=audio15=new Audio(src),mouth=book.querySelector('.mouth15'),ctx=ensureAudioCtx();
 if(ctx&&mouth){
  const meter=ctx.createAnalyser();meter.fftSize=512;const b=new Uint8Array(512);
  ctx.createMediaElementSource(a).connect(meter);meter.connect(ctx.destination);
  const move=()=>{if(a!==audio15)return;meter.getByteTimeDomainData(b);
   const v=Math.min(1,Math.sqrt(b.reduce((x,y)=>x+(y-128)**2,0)/512)/9);
   mouth.style.opacity=v<.12?0:1;mouth.style.transform='scaleY('+(.15+.85*v)+')';frame15=requestAnimationFrame(move)};
  move()
 }
 a.onended=a.onerror=()=>{if(a===audio15)hush14()};a.play().catch(a.onerror)
}
function recordings15(c){
 add(c,'h3','','小月的错题本 · 本机录音');
 add(c,'p','sub12','可选用已有的短录音。仅在这台设备的浏览器保存，不会上传。未配音的台词以文字显示。');
 for(const [k,name] of Object.entries({welcome:'初次打开',back:'再次打开',empty:'暂无错题',correct:'订正完成',star:'独立完成',stamp:'成长收藏'})){
 const row=add(c,'div','take15');add(row,'b','',name);add(row,'span','',voices14[k]);
 const file=add(row,'input','');file.type='file';file.accept='audio/*';file.hidden=true;
 const sel=action(row,clip15(k)?'更换录音':'选录音',()=>file.click(),'','ghost12');
 const reset=action(row,'移除',()=>{localStorage.removeItem('yue.take.'+k);reset.hidden=true;sel.textContent='选录音'},'','ghost12');reset.hidden=!clip15(k);
 file.onchange=async()=>{const f=file.files[0];if(!f)return;try{
 if(f.size>350000||!f.type.startsWith('audio/'))throw Error();
 await ensureAudioCtx().decodeAudioData(await f.arrayBuffer());
 const data=await new Promise((resolve,reject)=>{const r=new FileReader();r.onerror=reject;r.onload=()=>resolve(r.result);r.readAsDataURL(f)});
 localStorage.setItem('yue.take.'+k,data);sel.textContent='更换录音';reset.hidden=false
 }catch{add(row,'small','','请选择小于350 KB的可播放录音，并检查本机空间。')}}
 }
}
function fx14(stamp=false){
 if(!settings.voiceOn)return;
 const ctx=ensureAudioCtx();if(!ctx)return;
 const n=Math.floor(ctx.sampleRate*(stamp?.135:.36)),buf=ctx.createBuffer(1,n,ctx.sampleRate),data=buf.getChannelData(0);
 for(let j=0;j<n;j++){let v=j/n;data[j]=(Math.random()-.5)*(stamp?Math.exp(-v*8):Math.sin(Math.PI*v)**2)*.27}
 const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=stamp?780:3200;src.buffer=buf;src.connect(filter);filter.connect(ctx.destination);src.start()
}
const faceMap14=[[79,118,84],[286,127,96],[413,124,83],[328,115,94],[88,169,83],[181,100,87],[246,136,99],[191,156,77],[421,120,78],[84,157,69],[437,182,55],[194,112,62],[124,89,140],[241,123,130],[360,75,140]];
function portrait14(host,r){
 const g=guest14(r),f=add(host,'div','guest14');
 if(!g){f.classList.add('product15');const p=add(f,'img','');p.src=art14(r.q);p.alt=r.q.product;return}
 const [x,y,w]=faceMap14[GUESTS.indexOf(g)];
 const im=add(f,'img','');im.alt=g.name;im.src=SCENES[g.sceneId].image;
 Object.assign(im.style,{width:50000/w+'%',left:(.5-x/w)*100+'%',top:(.40-y/(1.25*w))*100+'%'})
}
function fullText14(r){
 const q=r.q;
 if(r.kind==='read'&&!q.paid&&!q.text.includes('找回'))return '每'+q.unit+q.unitPrice+'元。'+q.text;
 if(r.kind==='ticket'&&q.product==='猕猴桃'&&q.quantity*q.unitPrice===100)return '小票合计346元。姜糖54元、糍粑12元、茶叶180元，猕猴桃每千克10元，买了多少千克？';
 if(!q.text?.includes(' · ')||q.customer)return q.text;
 const p=q.unitPrice,n=q.quantity,u=q.unit;
 return q.product+'，'+(q.type==='total'?'每'+u+p+'元，买'+n+u+'要花多少元？':q.type==='unit'?n+u+'共花'+p*n+'元，平均每'+u+'多少钱？':'每'+u+p+'元，共花'+p*n+'元，买了多少'+u+'？')
}
const bookState={page:0,archive:false,home:false};
function bookSteps(r){return [...new Set(errors(r).map(e=>e.step))].sort((a,b)=>a-b)}
function skillsFor(r){return [...new Set(errors(r).map(e=>keyOf(r.q,e.issue)))].map(k=>db.skills[k]).filter(Boolean)}
function archived14(r){return skillsFor(r).length>0&&skillsFor(r).every(s=>s.status===4||s.first>r.id)}
function stage14(r){
 if(archived14(r))return '迁移通过';
 if(r.newPass)return '★ 同类独立完成';
 if(r.redone)return '★ 原题独立完成';
 if(r.fixed)return '已订正';
 return '待练习'
}
function allCards14(){
 return db.records.filter(r=>errors(r).length&&(!['redo','fix'].includes(r.kind)||errors(r).some(e=>!record(r.bookSource)||!errors(record(r.bookSource)).some(x=>x.issue===e.issue)))).sort((a,b)=>b.id-a.id)
}
function openBook14(source=false,notice='',clip=''){
 stopVoice();const fresh=!book.open;
 if(fresh){
  if(!source){bookState.home=!startScreen.hidden;bookState.page=0;bookState.archive=false}
  if(room.open)room.close();
  aiPanel.hidden=practiceResult.hidden=true;book.showModal();fx14()
 }
 const all=allCards14(),a=all.filter(archived14),todo=all.filter(r=>!archived14(r));
 if(source)bookState.archive=archived14(source);
 const list=bookState.archive?a:todo;
 const per=innerWidth<810?1:2, pages=Math.max(1,Math.ceil(list.length/per));
 if(source)bookState.page=Math.max(0,Math.floor(list.indexOf(source)/per));
 const page=bookState.page=Math.max(0,Math.min(pages-1,bookState.page));
 book.replaceChildren();
 book.className=fresh&&!source?'opening14':'';
 const top=add(book,'div','booktop14');
 add(top,'h2','','小月的导购成长手册');
 const tabs=add(top,'div','tabs14');
 function tab(label,yes){const b=action(tabs,label,()=>{bookState.archive=yes;bookState.page=0;flip14(yes?1:-1)},yes?'archive':'recent',yes===bookState.archive?'active':'');b.setAttribute('aria-pressed',String(yes===bookState.archive))}
 tab((state.group.length===1?'本组':'我的')+'错题本 '+todo.length,false);tab('成长收藏 '+a.length,true);
 action(top,'合上手册 ×',()=>book.close(),'closebook','close14');
 const stage=add(book,'div','reader14'),side=add(stage,'aside','readerSide');
 let voice=clip||(list.length?(db.welcomed?'back':'welcome'):'empty');
 if(list.length){db.welcomed=true;saveRound()}
 const quote=add(side,'div','quote14',notice||(list.length?voices14[voice]:bookState.archive?'完成迁移检验，委托就会收藏在这里。':voices14.empty));
 const replay=()=>speak14(voice,true);
 const actor=person14(side,()=>{if(clip15(voice))replay();else one14('[data-action=moreHint]',book)?.click()});
 const ctrls=add(side,'div','voice14');ctrls.hidden=!clip15(voice)||!settings.voiceOn;
 action(ctrls,'重听',replay,'again14','');action(ctrls,'停止',stopVoice,'stop14','');
 const spread=add(stage,'div','spread14');
 if(!list.length){
 const first=add(spread,'article','folio14 blank14');
 add(first,'div','stamp14',bookState.archive?'成长收藏':'准备上岗');add(first,'h3','',bookState.archive?'等你带来第一份进步！':'暂时没有待练的委托');
 add(first,'p','',bookState.archive?'同类巩固、独立变式、迁移检验都通过后，就能收藏委托。':'接待时遇到困难，小月会在这里记下当时的题目和需要再练的一步。');
 action(first,'去接待客人',()=>{bookState.home=false;book.close();startShopping();if(pending())showTask(pending())},'shop','go14');
 if(per===2){const pic=add(spread,'article','folio14 blank14');const im=add(pic,'img','');im.src='assets/start-onboard-four-guides-v1.webp';im.alt='四位小导购员';add(pic,'h3','','用心接待，讲清每一笔账。')}
 }else{
 const shown=list.slice(page*per,page*per+per);
 for(const r of shown)card14(spread,r,source===r,per===2&&shown.length===1);
 if(per===2&&shown.length===1)sideNote14(spread,shown[0]);
 }
 const foot=add(book,'div','bookfoot14');
 const jump=n=>{bookState.page+=n;flip14(n)};
 action(foot,'‹ 上一页',()=>jump(-1),'prevPage','').disabled=page===0;
 add(foot,'span','',profileName(state.group)+'　'+(page+1)+' / '+pages);
 action(foot,'下一页 ›',()=>jump(1),'nextPage','').disabled=page===pages-1;
 const memo=add(book,'small','explain14','本机记录 · 点击相框订正标红的步骤 · AI错题教练按作答规则推荐 · 表达由人听评');
 if(!bookState.archive&&list.length&&pending())memo.textContent='原任务已保存，练完可继续。点击相框订正，或选下方按钮重新练习。';
 if(fresh&&!source&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const front=add(spread,'div','cover14');add(front,'div','','✥');add(front,'strong','','小月的导购成长手册');add(front,'small','','湘 西 特 产 超 市');front.onanimationend=()=>front.remove();
 }
 book.scrollTop=0;
 if(source)fx14(true);
 if((fresh&&!source||clip)&&!(bookState.archive&&!list.length))speak14(voice,true)
}
function flip14(dir){
 const old=one14('.spread14',book),half=dir===1?old.lastElementChild:old.firstElementChild;
 const leaf=(half?.classList.contains('folio14')?half:old.firstElementChild)?.cloneNode(true);
 openBook14();fx14();
 if(leaf&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 leaf.className+=' leaf14 '+(dir===1?'turn14':'back14');leaf.inert=true;
 one14('.spread14',book).append(leaf);leaf.onanimationend=e=>{if(e.target===leaf)leaf.remove()}
 }
}
function model15(host,r,e){
 const q=r.q,n=q.quantity,p=q.unitPrice,t=n*p,u=q.unit,T=q.type==='total',U=q.type==='unit',N=q.type==='quantity';
 if(e.step===5){add(host,'div','cue15','我知道……，要求……。我这样算，是因为……。所以……');return}
 if(e.issue==='money'&&(q.paid||r.kind==='read'&&q.product==='凤凰姜糖'||r.kind==='ticket'&&q.product==='猕猴桃')){
 const left=q.paid||(r.kind==='read'?60:346);
 add(host,'div','cue15',r.kind==='ticket'?'346 − 54 − 12 − 180 ＝ □（元）':left+' − '+(left-t)+' ＝ □（元）');return
 }
 if(e.step===4){
  const cells=add(host,'div','fields15');
  for(const [label,txt,here] of [['单价',p+'元／'+u,U],['数量',n+u,N],['总价',t+'元',T]]){
   const col=add(cells,'div',here?'em15':'');add(col,'span','',label);add(col,'b','',txt)
  }
  return
 }
 if(N){
  const budget=add(host,'div','pieces15');let drawn=0;
  const show=()=>{budget.replaceChildren();add(budget,'b','',t+'元里面有几个'+p+'元？');
   const line=add(budget,'div','bar15');
   for(let i=0;i<drawn;i++){const seg=add(line,'span','',p+'元');seg.style.flex='1'}
   if(drawn<n){const rest=add(line,'span','rest15',drawn===0?'共'+t+'元':(n-drawn)*p+'元');rest.style.flex=String(n-drawn)}
   action(budget,drawn<n?'再分出'+p+'元':'重新分一分',()=>{drawn=drawn===n?0:drawn+1;show()},'divide','guideBtn15')
  };show()
 }else{
  const box=add(host,'div','pieces15');
  add(box,'b','',U?t+'元平均分成'+n+'份':'每'+u+p+'元，共'+n+u);
  const line=add(box,'div','bar15');for(let i=0;i<n;i++)add(line,'span','',U?'？':p+'元');
  add(box,'small','',U?'一段表示一'+u+'的价钱':'合起来一共多少元？')
 }
}
function advice15(host,r,e,open=false){
 const tips=guide15(r,e);host.replaceChildren();
 const desc=book.querySelector('[data-record="'+r.id+'"] .cardDetails14>span');
 function highlight(on){
   if(!desc)return;
   desc.replaceChildren();
   for(const part of fullText14(r).split(/(\d+\s*(?:元|袋|包|千克|罐|盒|瓶|个))/g)){
     if(on&&/^\d/.test(part))add(desc,'mark','focus15',part);
     else desc.append(part)
   }
 }
 highlight(false);
 const lead=add(host,'div','why14',tips[0]);
 const detail=add(host,'div','more15');detail.hidden=true;
 const btn=action(host,'看下一步 ›',()=>{
  detail.hidden=!detail.hidden;highlight(!detail.hidden);btn.setAttribute('aria-expanded',String(!detail.hidden));btn.textContent=detail.hidden?'看下一步 ›':'收起提示';
  if(!detail.hidden){
    if(!detail.childElementCount){add(detail,'p','',tips[1]);model15(detail,r,e)}
    if(detail.getBoundingClientRect().bottom>innerHeight-25)detail.scrollIntoView({block:'nearest'})
  }
 },'moreHint','guideBtn15');btn.setAttribute('aria-expanded','false');
 if(open)btn.click()
}
function sideNote14(spread,r){
 const s=add(spread,'article','folio14 notes14');add(s,'h3','','小月陪你想一想');
 const notes=add(s,'div','coaching15');
 const keys=skillsFor(r),section=add(s,'div','track');
 phases.forEach((p,i)=>{const m=keys.find(k=>k.status<4);add(section,'span',!m||i<m.phase?'passed':i===m.phase?'now':'',p)});
 const e=spread.firstElementChild.selected15;advice15(notes,r,e)
}
function errorList15(page,r){
 const list=add(page,'div','wrong14'),distinct=new Map();
 for(const e of errors(r)){
  const key=e.step+'_'+e.issue+'_'+e.choice;
  if(!distinct.has(key))distinct.set(key,[]);
  distinct.get(key).push(e)
 }
 const entries=[...distinct.values()].sort((a,b)=>a[0].step-b[0].step);
 let pos=0;
 function show(){
  list.replaceChildren();const group=entries[pos],e=group[0];page.selected15=e;
  const entry=add(list,'div','entry15');
  const line=add(entry,'div','row15');
  add(line,'b','','第'+e.step+'步 · '+label15(r,e));
  if(entries.length>1)action(line,(pos+1)+' / '+entries.length+'　下一处 ›',()=>{pos=(pos+1)%entries.length;show()},'nextError','guideBtn15');
  add(entry,'p','choice14',(e.step===5?'听评记录　':'当时作答　')+e.choice+(group.length>1?'（'+group.length+'次）':''));
  if(page.dataset.pair==='only'){
   add(entry,'p','why14','看看右页，想一想再点相框订正。');
   const host=page.parentElement.querySelector('.coaching15');
   if(host)advice15(host,r,e)
  }else advice15(add(entry,'section','inline15'),r,e)
 }
 show()
}

function card14(spread,r,stamp,only){
 const page=add(spread,'article','folio14');page.dataset.record=r.id;
 const title=add(page,'div','folioHead14');
 add(title,'h3','',(r.q.customer||kinds[r.kind])+'的委托');
 add(title,'span','seal14'+(stamp?' imprint14':''),stage14(r));
 const tile=action(page,'',()=>start14(r,'fix'),'quick','frame14');
 portrait14(tile,r);
 const desc=add(tile,'span','cardDetails14');add(desc,'b','',r.q.product);add(desc,'span','',fullText14(r));add(desc,'small','','点相框，回到出错的步骤 ›');
 const bar=add(page,'div','marks14');
 for(let i=1;i<=5;i++){
 const err=errors(r).some(e=>e.step===i),tried=r.events.some(e=>e.step===i);
 add(bar,'span',err?'bad14':tried?'ok14':'',(err?'! ':tried?'✓ ':'')+chapterNames[i])
 }
 page.dataset.pair=only?'only':'many';
 errorList15(page,r);
 const actions=add(page,'div','bookActions14');
 action(actions,'重做一遍',()=>start14(r,'redo'),'redo','paperBtn14');
 action(actions,archived14(r)?'再练同类':'挑战同类',()=>start14(r,'challenge'),'challenge','go14')
}

// 每位固定顾客都有自己的提问。变式按当前题干和学生实际作答重建提示。
const prompts15={
 T01:['吴奶奶买的4袋姜糖，每袋的价钱一样吗？','一袋18元。把4袋的价钱合起来，就是几个18元？'],
 Q02:['石爷爷要买几盒毛尖，题目里已经说了吗？','从350元里每拿出70元，就能买一盒。可以拿几次？'],
 U02:['林阿姨说的240元，是一盒茶的钱，还是3盒茶的钱？','把240元平均分给3盒黄金茶。一份表示几盒茶的价钱？'],
 T02:['9元是张伯伯买一罐泡椒的钱，还是4罐的钱？','每放一罐进购物篮，账单就多9元。放4罐要记几次9元？'],
 Q04:['小满每买一罐莓茶，要从300元中拿出多少钱？','每60元买一罐，把300元按60元一份分，能分几份？'],
 U04:['陈叔叔拿的4袋米粉一共48元。价签上写的是一袋还是四袋的价钱？','把48元平均分成4份，一份就是一袋米粉的价钱。'],
 Q01:['刘奶奶有100元。拿出25元，能买几袋牛肉干？','圈出每个25元。能圈出几个，就能买几袋牛肉干。'],
 T03:['周老师买2包百合干片，48元只够付几包？','两包的价钱一样。把两个48元合起来，可以怎样列式？'],
 U05:['阿哲哥哥的60元买了几袋果脯？','把3袋果脯排成一行，把60元平均分到每袋下面。每份是多少钱？'],
 T05:['小雨姐姐买了2盒酸鱼。45元对应几盒？','第一盒45元，第二盒也是45元。两盒的钱合起来是多少？'],
 Q03:['乐乐准备的240元能分成几个80元？','买一盒黄金茶用去80元。能这样买几次，就可以买几盒。'],
 U06:['王叔叔说3盒血粑鸭共144元。“共”说的是哪一笔钱？','三盒价钱相同，把144元平均分成3份，就能补上每盒的价签。'],
 T07:['唐阿姨要核对小票的金额。45元是单价还是整行的金额？','小票上有3盒酸鱼，每盒45元。金额栏里该合计几个45元？'],
 Q07:['小航有120元。每买一袋果脯，要拿出多少元？','每20元换一袋果脯。数一数120元里有几个20元。'],
 U07:['游客叔叔的192元买了4盒血粑鸭。一盒的价格知道吗？','把小票上的192元平均分成4份，一份就是一盒的价钱。']
};
function guide15(r,e){
 const q=r.q,u=q.unit,p=q.unitPrice,n=q.quantity,t=p*n,T=q.type==='total',U=q.type==='unit',N=q.type==='quantity',c=String(e.choice),k=e.issue;
 const who=q.customer||'客人',one='每'+u+p+'元',qty=n+u,amt=t+'元';
 const need=T?'一共要付多少元':U?'每'+u+'多少元':'能买几'+u;
 const known=T?one+'，买'+qty:U?qty+'共花了'+amt:one+'，一共可用'+amt;
 const orig=QUESTIONS[q.id],same=orig&&orig.text===q.text&&orig.unitPrice===p&&orig.quantity===n;
 const [focus,reason]=same&&prompts15[q.id]||[who+'想知道'+need+'，题中已经知道哪两个量？',T?'一'+u+'是'+p+'元，合起来是几个'+p+'元？':U?'将'+amt+'平均分成'+n+'份，一份是多少钱？':'每'+p+'元买一'+u+'，'+amt+'里有几个'+p+'元？'];
 const check=T?'用算出的总价除以'+n+'，能还原每'+u+p+'元吗？':U?'把每'+u+'的价钱乘'+n+'，能得到'+amt+'吗？':'用每'+u+p+'元乘你算出的数量，能得到'+amt+'吗？';
 const model=T?'单价 × 数量 ＝ 总价':U?'总价 ÷ 数量 ＝ 单价':'总价 ÷ 单价 ＝ 数量';
 const fields=T?'单价和数量':U?'总价和数量':'总价和单价';
 const title=T?'总价':U?'单价':'数量';
 const explain=T?'要把相同的价钱合起来。':U?'要把总价按件数平均分。':'要看总价里有几个这样的单价。';
 if(e.step===5){
  const hint={given:'你可以从“我知道'+known+'”说起。',relation:'先说“我要求的是'+title+'”，再说应该用哪两个量。',reason:reason,reply:'请用“'+(T?'一共要付___元':U?'每'+u+'___元':'可以买___'+u)+'”回答'+who+'。'};
  return [hint[k]||focus,'再讲给同伴或老师听，请对方确认有没有讲清楚。']
 }
 if(c.startsWith('追问'))return [e.step===4?'小票中，'+need+'应该填在哪一栏？':e.step===1?'把刚才提到的数放回题目，看看它说的是一份、几份，还是合起来的钱。':focus,reason];
 if(r.kind==='observation'&&e.hint)return [e.hint,reason];
 if(c.includes(' → '))return ['“'+c.split(' → ')[0]+'”说的是哪种信息？',e.hint||focus];
 if(k==='money'&&r.kind==='ticket')return ['346元是四种商品的合计。猕猴桃这一行的金额怎么找？','先从合计里依次减掉姜糖、糍粑和茶叶的小计，再看剩下的钱能买几千克。'];
 if(k==='money'&&q.paid&&N)return ['原有的'+q.paid+'元都能用来买'+q.product+'吗？','先扣掉已经用去的'+q.change+'元。剩下的钱才是买'+q.product+'的总价。'];
 if(k==='money'&&(q.paid&&U||r.kind==='read'&&/找回/.test(q.text)))return ['付给营业员的钱都花掉了吗？','从付出的钱里减去找回的钱，再把实付的钱平均分成'+n+'份。'];
 if(k==='target')return ['你选的是'+c.replace(/^所求量(?:选了)?\s*/,'')+'。再读问句，'+who+'想知道'+need+'。',known+'。要补的是小票上的'+title+'。'];
 if(/货架|库存/.test(c))return ['“'+c+'”说的是货架上的存货。'+who+'要把它们全买走吗？',N?one+'，要从'+amt+'里算出能买几'+u+'。':'找一找，'+who+'实际买的是几'+u+'？'+qty+'才是这笔订单的数量。'];
 if(k==='price')return [U?'每'+u+'多少钱正是要找的量，可以直接把它当条件吗？':'你选了“'+c+'”。请核对'+who+'说的每'+u+'标价。',U?known+'。要从总价和数量中求单价。':'原题说“'+one+'”。这个数只表示一'+u+'的价钱。'];
 if(k==='count')return [N?'“'+c+'”把要算的数量当成了已知条件。原题说买了几'+u+'吗？':'你选了“'+c+'”。'+who+'实际买了几'+u+'？',N?known+'。几'+u+'需要算出来。':'数量要和委托里的“'+qty+'”对应。'];
 if(k==='money'&&U&&c.startsWith('带了'))return ['“'+c+'”是题里说的吗？请找到'+who+'买'+qty+q.product+'一共花的钱。',qty+q.product+'一共'+amt+'。要求每'+u+'的价钱，要平均分成几份？'];
 if(k==='money')return [T?'“'+c+'”能决定商品的总价吗？':'这笔委托里有“'+c+'”这个条件吗？请回原题核对。',T?'只要知道'+known+'，就能算出应付的钱。':U?'“'+amt+'”是'+qty+q.product+'合起来的钱。':known+'。要用这两条信息求数量。'];
 if(k==='other')return ['去掉“'+c+'”，还能回答'+who+'的问题吗？','解决这份委托要找的是'+fields+'。'+known+'。'];
 if(k==='segments')return [N?'图上的一段表示一'+u+'的价钱。整条线段的钱分完了吗？':'你'+c+'。一段代表一'+u+'，要画的段数应和哪个数相同？',reason];
 if(k==='structure')return ['把小票上的单价和数量分别遮住，想想每次少了什么。','求一份的价钱要除以数量，求有几份要除以单价。'];
 if(k==='swapped')return [U?'你选的关系求的是几'+u+'。'+who+'想知道几'+u+'，还是每'+u+'多少钱？':'你选的关系求的是每'+u+'的价钱。题里已经给了这个数吗？',reason];
 if(['inverseN','inverseP','forward'].includes(k))return [T?'你选的关系要先知道总价。总价在题里已经给出了吗？':'你选的乘法求的是总价。题中已经给出了'+amt+'，现在还缺什么？',reason];
 if(k==='op')return ['你列了“'+c+'”。把符号和刚才选对的数量关系对照一下。',explain+reason];
 if(k==='reverse')return ['你把除法的两个数交换了。要分的是哪一笔钱？','先写总价'+amt+'。'+reason];
 if(k==='operand')return ['看看“'+c+'”里的两个数，分别能在题目中找到依据吗？','要用'+fields+'，也就是'+known+'。'];
 if(k==='arithmetic'){
 const v=Number(c.split(/[=＝]/).pop().replace(/[^0-9]/g,''));
 return ['数量关系找对了。把刚才算出的'+(v>0?v+(N?u:'元'):'数')+'放回题目检验一下。',check]
 }
 if(k==='verify')return ['回验时，要用刚得到的结果还原题中已知的数。',check];
 if(k==='package')return ['再看“'+q.product+'”的价签，按“'+c+'”卖吗？','每'+u+'标一个价，数量也要按“'+u+'”来数。'];
 if(k==='meaning'||k==='currency')return [c.includes('含义')?'想一想，算出的数应该填在小票的哪一栏？':N?'题目问几'+u+'，要用钱的单位还是商品的单位？':'客人问的是价钱，能用“'+c+'”表示吗？',N?'要回答能买几'+u+'，数量的单位是“'+u+'”。':(U?'每'+u+'的价钱':'这笔购物的总价')+'要用“元”表示。'];
 return [focus,model+'。'+reason]
}
function skillTip15(s){
 const r=record(s.lastMistake)||record(s.origin),e=r&&errors(r).findLast(x=>x.issue===s.issue);
 return e?guide15(r,e)[0]:issues[s.issue][1]
}
function label15(r,e){
 if(e.issue==='money'&&r.kind==='ticket')return '商品小计';
 if(e.issue==='money'&&r.q.paid&&r.q.type==='quantity')return '剩余金额';
 if(e.issue==='money'&&String(e.choice).startsWith('带了'))return '辨认题中的金额';
 if(e.issue==='other'&&String(e.choice).includes('货架'))return '区分库存和购买量';
 return issues[e.issue][0]
}


function prepared14(r){
 const q={...r.q};q.customer=q.customer||kinds[r.kind];q.avatar=q.avatar||'✦';q.image=art14(q);
 if(!r.q.customer&&r.kind!=='pack'){
  const p=q.unitPrice,n=q.quantity,u=q.unit;
  q.text=q.product+'，'+(q.type==='total'?'每'+u+p+'元，买'+n+u+'要花多少元？':q.type==='unit'?n+u+'共花'+p*n+'元，平均每'+u+'多少元？':'每'+u+p+'元，共花'+p*n+'元，买了多少'+u+'？');
  if(r.kind==='read'&&q.product==='凤凰姜糖'&&/找回/.test(r.q.text)){q.paid=+(r.q.text.match(/付了\s*(\d+)/)?.[1]||60);q.change=q.paid-p*n;q.text=r.q.text}
  if(r.kind==='ticket'&&q.product==='猕猴桃'&&p*n===100){q.paid=346;q.change=246;q.phaseText=true;q.text='总共花了346元，姜糖54元、糍粑12元、茶叶180元。猕猴桃每千克10元，买了多少千克？'}
 }
 return q
}
function start14(r,mode){
 if(book.dataset.busy)return;
 book.dataset.busy='1';stopVoice();
 const pg=one14('[data-record="'+r.id+'"]');pg?.classList.add('lift14');
 setTimeout(()=>{
 delete book.dataset.busy;if(!book.open)return;
 book.close();startShopping();
 const base={bookSource:r.id,bookHome:bookState.home,held:pending()?.id||null};
 if(pending()?.bookSource===r.id&&pending().bookMode===mode)return showTask(pending());
 const q=prepared14(r),g=guest14(r);
 if(mode==='challenge'){
 const s=skillsFor(r).find(x=>x.status<4)||skillsFor(r)[0];
 const candidates=GUESTS.filter(v=>v.name!==q.customer&&!state.served.has(v.id)&&QUESTIONS[v.questionId].type===q.type&&!db.seen.includes(sig(QUESTIONS[v.questionId]))&&QUESTIONS[v.questionId].product!==q.product);
 const ref=candidates[0];
 const next=ref&&!s.phase&&s.issue!=='money'?QUESTIONS[ref.questionId]:variant({...s,origin:r.id,phase:s.status===4?2:s.phase});
 const nextG=GUESTS.find(v=>v.name===next.customer);
 create(next,'practice',nextG?.id||'',{...base,bookMode:mode,phase:s.status===4?2:s.phase,focus:s.key,origin:r.id})
 }else{
 const steps=bookSteps(r);
 create(q,mode,g?.id||'',{...base,bookMode:mode,fixSteps:steps,step:mode==='fix'?steps[0]:1,fixSegments:errors(r).some(e=>e.issue==='segments')});
 }
 },230)
}
function nextFix14(){
 const n=task.fixSteps.find(i=>i>task.step);
 if(!n)return complete();
 answer.step=task.step=n;saveRound();renderStep()
}
function finish14(r){
 const src=record(r.bookSource);
 db.pending=record(r.held)?.end?null:(r.held||null);
 bookState.home=r.bookHome;
 let msg='原题已订正。再接待一位同类客人吧！',sound='correct';
 if(r.kind==='practice'){
 const s=skillAt(r);r.focusPassed=r.clean;
 if(r.clean){
  s.phase=Math.min(3,r.phase+1);s.status=s.phase===3?4:s.phase+1;s.streak++;src.newPass=true;
  msg=s.status===4?'迁移检验通过！你已经能在新情境中解决这个问题了。':r.phase===0?'同类题独立完成！下次试试换一种问法。':'独立变式完成！接下来看看新情境。';
  sound=s.status===4?'stamp':'star'
 }else{
  if(s.status!==4){s.status=1;s.phase=0;s.streak=0}
  msg='已经订正完成。再换一位客人，试试独立作答。';sound=''
 }
 s.last=r.id;
 }else{
 src.fixed=true;
 if(r.kind==='redo'&&r.clean){src.redone=true;msg='原题五步独立完成！现在试试新的委托。';sound='correct'}
 for(const x of skillsFor(src))if(x.status===0)x.status=1
 }
 saveRound();closeGuest();refreshScene();openBook14(src,msg,sound)
}
function intro14(r){
 const title=r.kind==='fix'?'只订正标红的步骤':r.kind==='redo'?'从头完成五步接待':phases[r.phase]+' · 独立完成';
 $('route').textContent=title+'　·　'+record(r.bookSource).q.product;

}
function inspect14(left,img,tags){
 const holder=add(left,'div','inspect14');
 const b=action(holder,'',()=>{
 const on=left.classList.toggle('reverse14');b.setAttribute('aria-pressed',String(on));note.textContent=on?'再点一次，回到正面':'轻触商品，翻看价签'
 },'inspect','turnItem');
 b.setAttribute('aria-label','翻看商品标签');b.append(img);
 const back=add(b,'span','tagback');add(back,'small','','湘西特产超市');add(back,'b','',tags[0]);add(back,'span','',tags[1]);
 const note=add(holder,'small','','轻触商品，翻看价签');left.insertBefore(holder,left.querySelector('h3')||left.lastChild)
}
function ticket14(host,q,three,i){
 const tag=add(host,'div','fadeTag14');
 const pic=add(tag,'img','');pic.src=art14(q);pic.alt=q.product;
 add(tag,'span','',three?'这次遮住了'+TYPE_NAMES[q.type]:'正在核对第 '+(i+1)+' 行 · '+q.product);
 if(three){
 const mini=add(host,'div','pivot14');
 for(const [k,t] of [['unit','单价'],['quantity','数量'],['total','总价']]){
 const a=add(mini,'div',q.type===k?'unknown14':'',t);add(a,'strong','',q.type===k?'？':k==='unit'?q.unitPrice+'元':k==='quantity'?q.quantity+q.unit:q.quantity*q.unitPrice+'元')
 }
 }
}
function basket14(bill,a){
 const tray=add(bill,'div','tray14');
 if(!variety(a.qty))add(tray,'b','','选好特产，装进礼盒');
 a.qty.forEach((n,i)=>{if(n){const cell=add(tray,'span','');photo13(cell,stock13[i]);add(cell,'b','','×'+n)}})
}
function drawing14(){
 goRoom('画线段图');const l=getLesson('draw');
 const q=goods('凤凰姜糖','袋',18,3,'total');q.text='凤凰姜糖每袋18元，买3袋要花多少钱？';
 const r=activityRecord('draw',0,q);r.bags??=[];const host=add(bodyLesson,'section','paper12 drafting');
 add(host,'h3','',q.text);
 const stage=add(host,'div','drawStage'),bags=add(stage,'div','bags14');
 const msg=add(host,'div',''),controls=add(host,'div','answerRow');
 const rerun=()=>{saveRound();drawing14()};
 for(let i=0;i<3;i++){
 const filled=r.bags.includes(i),bag=action(bags,'',()=>{r.bags.push(i);rerun()},'bag'+i,'bag14'+(filled?' filled14':''));
 bag.disabled=filled;const p=add(bag,'img','');p.src='assets/yue/ginger.webp';p.alt='姜糖第'+(i+1)+'袋';
 add(bag,'span','',filled?'已画一段':'点我画一段');
 if(filled)add(bag,'b','',r.label?'18元':'？')
 }
 if(!r.bags.length)add(msg,'p','','点一袋姜糖，画出它对应的一段。');
 if(r.bags.length&&!r.label)action(controls,'撤销一段',()=>{r.bags.pop();rerun()},'undo','ghost12');
 if(r.bags.length===3){
 if(!r.label){
 add(msg,'p','','每一段应该标多少钱？');makeChoices(controls,[['p','18元'],['q','3元'],['t','54元']],(k,t)=>{
 if(k!=='p')return trouble(r,1,'一段标了'+t,'price',msg,'每一段只表示一袋姜糖的价钱。');
 recordEvent(r,1,t);r.label=true;rerun()
 })
 }else{
 bags.classList.add('abstract14');add(stage,'div','bracket',r.end?'一共 54 元':'一共 ？元');
 if(!r.rel){
 add(msg,'p','','把三段合起来，应该用哪个关系？');
 makeChoices(controls,RELATIONS.map(x=>[x.type,x.text]),(k,t)=>{if(k!=='total')return trouble(r,2,t,'forward',msg);recordEvent(r,2,t);r.rel=true;rerun()})
 }else if(!r.end){
 add(controls,'strong','','18 × 3 ＝');const inp=field(controls,'drawResult','姜糖总价');add(controls,'span','','元');
 action(controls,'核对',()=>{if(value(inp)===null)return message(msg,'请先填数。');if(value(inp)!==54)return trouble(r,3,inp.value,'arithmetic',msg);recordEvent(r,3,'18×3＝54元');finishActivity(r);l.finished=true;rerun()},'drawCheck')
 }else{add(msg,'h3','','18 × 3 ＝ 54（元）');add(msg,'p','','一段代表一袋的价钱，三段合起来就是三袋的总价。');action(controls,'试试一题三变',()=>modelRoom('three'),'next')}
 }
 }
 action(controls,'重新画图',()=>newSet('draw',drawing14),'resetDraw','ghost12')
}
function giftMenu14(){
 goRoom('湘西伴手礼');
 const split=add(bodyLesson,'div','split12');
 for(const [n,title,sub,fn] of [['100','蜂蜜和糍粑','先求总价，再用余钱求数量，最后帮另一位游客求单价。',pack14],['50','搭配自己的礼盒','选两种或更多特产，算清小计和余钱，再按游客的新要求调整。',giftRoom]]){
 const s=add(split,'div','paper12 giftChoice');const im=add(s,'img','packArt14');im.src=n==='100'?'assets/yue/honey.webp':'assets/scene_left_aisle.webp';im.alt=title;add(s,'b','',n+'元');add(s,'h3','',title);add(s,'p','',sub);action(s,n==='100'?'练习三问':'开始搭配',fn,'gift'+n)
 }
}
function pack14(){
 goRoom('100 元湘西伴手礼');const l=getLesson('pack');
 const qs=[goods('蜂蜜','罐',45,2,'total'),goods('糍粑','个',2,5,'quantity'),goods('凤凰姜糖','袋',18,5,'unit')];
 const orders=['游客有100元，蜂蜜每罐45元。买2罐蜂蜜，一共要花多少钱？','游客有100元，买蜂蜜花了90元。剩下的钱全买每个2元的糍粑，能买几个？','另一位游客买5袋同样的姜糖，一共花了90元。平均每袋多少钱？'];
 const host=add(bodyLesson,'section','paper12 packTask');
 const honey=add(host,'img','packArt14');honey.src='assets/yue/honey.webp';honey.alt='两罐蜂蜜的伴手礼盒';add(host,'h3','','游客的两笔购物账');
 const sums=['45 × 2 ＝ 90（元）','100 − 90 ＝ 10（元）　10 ÷ 2 ＝ 5（个）','90 ÷ 5 ＝ 18（元）'];
 for(let j=0;j<l.current;j++)add(host,'p','modelAnswer',sums[j]);
 if(l.finished){add(host,'h3','','同样是90元，为什么一次用乘法，一次用除法？');action(host,'再来一次',()=>newSet('pack',pack14),'again');action(host,'自由搭配礼盒',giftRoom,'gift50','ghost12');return}
 const i=l.current,q=qs[i];q.text=orders[i];if(i===1){q.paid=100;q.change=90;q.phaseText=true}
 const r=activityRecord('pack',i,q);add(host,'h3','',orders[i]);const msg=add(host,'div','');
 const remain=i===1&&!r.balance;
 if(!remain&&!r.rel){
 makeChoices(host,RELATIONS.map(x=>[x.type,x.text]),(k,t)=>{if(k!==q.type)return trouble(r,2,t,relationIssue(q,k),msg);recordEvent(r,2,t);r.rel=true;saveRound();pack14()});return
 }
 const row=add(host,'div','answerRow');add(row,'b','',remain?'还剩':RELATIONS.find(x=>x.type===q.type).text+'　');
 const f=field(row,'packValue','写下结果');add(row,'span','',remain?'元':resultUnit(q));
 action(row,'核对',()=>{
 if(value(f)===null)return message(msg,'请先填数。');
 if(value(f)!==(remain?10:correctAnswer(q)))return trouble(r,remain?1:3,f.value,remain?'money':'arithmetic',msg,remain?'从100元里减掉买蜂蜜花的90元，余下的才是买糍粑的钱。':undefined);
 recordEvent(r,remain?1:3,f.value);
 if(remain)r.balance=true;else{finishActivity(r);l.current++;l.finished=l.current===3}
 saveRound();pack14()
 },'checkPack')
}
$('teachMenu').onclick=()=>$('teacher14').showModal();
$('teacher14').addEventListener('click',e=>{if(e.target.closest('button'))$('teacher14').close()},true);
$('draw14').onclick=drawing14;$('gift13').onclick=giftMenu14;
$('mybook').onclick=aiFloatBtn.onclick=$('reportBook').onclick=()=>openBook14();
$('goPracticeBtn').onclick=()=>pending()?showTask(pending()):openBook14();
const buddy14=person14(one14('.ai-float'),()=>openBook14());
one14('.ai-float').prepend(buddy14);updateLanding();
book.onclose=()=>{if(!book.open&&!task){stopVoice();if(bookState.home)home();else{refreshScene();if(state.served.size>=ROUND_TARGET&&!pending())doneOverlay.hidden=false}}};
let portraitScreen14=innerWidth<810;
window.addEventListener('resize',()=>{if(portraitScreen14!==(innerWidth<810)){portraitScreen14=innerWidth<810;if(book.open){bookState.page=0;openBook14()}}});
document.addEventListener('keydown',e=>{if(book.open&&['ArrowLeft','ArrowRight'].includes(e.key))one14(e.key==='ArrowLeft'?'[data-action=prevPage]':'[data-action=nextPage]',book)?.click()});