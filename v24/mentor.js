// All 45 customer prompts are selected as complete recordings with their original text.
function audioPath18(path){return typeof localAsset14==='function'?localAsset14(path):path}
function match18(q){
 return CAST18.find(c=>c.id===q.id&&c.text===q.text&&c.unitPrice===q.unitPrice&&c.quantity===q.quantity&&c.customer===q.customer)
}
function choose18(r,cause){
 const q=r.q,history=db.records.filter(t=>t.bookSource===r.id&&t.kind==='practice');
 const previous=history.at(-1)?.q,issue=cause.issue;
 const same=CAST18.find(x=>x.track===1&&x.customer===q.customer&&x.type===q.type&&x.product===q.product&&x.quantity!==q.quantity);
 const split=new Set(['price','money','count','other','target','operand','op','arithmetic','verify','reverse','given']);
 const startSame=split.has(issue);
 const oldSame=history.some(t=>t.q.id===same?.id);
 if(same&&!oldSame&&(history.length||startSame))return same;
 const changes=CAST18.filter(x=>x.track===2&&x.customer!==q.customer&&x.type===q.type&&x.product!==q.product);
 function weight(x){
  const repeat=history.filter(h=>sig(h.q)===sig(x)).length;
  return repeat*2000+(x.id===previous?.id?5000:0)+(previous?.customer===x.customer?310:0)
    +(x.unit===q.unit&&['meaning','currency','package'].includes(issue)?240:0)
    +(db.seen.includes(sig(x))?40:0)+(x.unitPrice===q.unitPrice?15:0)+(x.quantity===q.quantity?9:0)
    +(x.unitPrice*x.quantity===q.unitPrice*q.quantity?8:0)
    +(x.customer===db.records.filter(t=>t.kind==='practice').at(-1)?.q.customer?18:0)
    +((Number(x.gid.slice(1))+r.id)%15)/16
 }
 return changes.sort((x,y)=>weight(x)-weight(y))[0]
}
function playClip18(file,finished,failed){
 stopVoice();
 if(!settings.voiceOn||!file){finished?.();return}
 const a=new Audio(audioPath18(file));currentAudio=a;
 let settled=false;
 function done(error){
  if(settled||a!==currentAudio)return;
  settled=true;currentAudio=null;if(error)failed?.();finished?.()
 }
 a.onended=()=>done(false);a.onerror=()=>done(true);
 a.play().catch(()=>done(true));return a
}
function playQuestion(){
 const r=task;if(!r)return;
 const clip=match18(r.q);
 const begin=()=>{if(task===r&&!r.readOnly&&!r.end&&!answer.timerId)startQTimer()};
 if(!clip||!settings.voiceOn){begin();return}
 if(!answer.timerId)qTimer.textContent='正在听题';
 playClip18(clip.file,begin,()=>voiceNotice('请点重播，再听一遍。'))
}
function guestStage18(r,kind){
 const dialog=add(document.body,'dialog','sceneCard18 '+kind);dialog.setAttribute('aria-label',kind==='welcome18'?'迎接客人':'顾客回应');
 const shell=add(dialog,'div','greeting18'),picture=add(shell,'div','photo18');
 portrait14(picture,r);
 return {dialog,shell,col:add(shell,'div','lines18')}
}
function welcome18(r){
 const g=guest14(r);
 if(!g||!r.bookSource||r.kind!=='practice'||r.end||r.events.length||r.entered18)return false;
 r.entered18=true;
 doneOverlay.hidden=true;
 selectScene(g.sceneId);stopVoice();const dot=hotspotsBox.querySelector('[data-guest="'+g.id+'"]');
 if(dot)dot.classList.add('arrive18');
 const {dialog,col}=guestStage18(r,'welcome18');
 add(col,'small','',r.q.track===1?'老顾客又来啦':'又有客人来啦');
 add(col,'h2','',g.name+' · '+r.q.product);
 const btn=action(col,'开始接待',go,'enter18','warm18');
 dialog.showModal();
 if(settings.voiceOn){tone(1050,0,.28,'sine',.055);tone(810,.10,.37,'sine',.042)}
 const t=setTimeout(go,matchMedia('(prefers-reduced-motion: reduce)').matches?360:1180);
 dialog.oncancel=e=>{e.preventDefault();go()};
 function go(){
  if(!dialog.isConnected)return;
  clearTimeout(t);dot?.classList.remove('arrive18');dialog.close();dialog.remove();showTask(r)
 }
 return true
}
function thank18(r,finish){
 const c=match18(r.q),g=guest14(r);
 if(!c||!g){finish();return}
 const {dialog,col}=guestStage18(r,'reply18');
 const star=add(col,'div','gold18');star.setAttribute('aria-label','表达评价'+r.talkStars18+'星');
 for(let i=0;i<r.talkStars18;i++)add(star,'span','','★').style.animationDelay=(105*i)+'ms';
 if(r.talkStars18===3)star.classList.add('shine18');
 add(col,'b','',g.name);add(col,'p','',g.thankLine);
 let t;
 action(col,r.bookSource?'回到错题本':'继续',done,'dismissThanks','warm18');
 dialog.oncancel=e=>{e.preventDefault();done()};dialog.showModal();
 if(settings.voiceOn){t=setTimeout(done,11200);playClip18(g.thanksAudio,done)}else t=setTimeout(done,1600);
 function done(){
  if(!dialog.isConnected)return;
  clearTimeout(t);stopVoice();dialog.close();dialog.remove();finish()
 }
}
function playShelf18(parent){
 const c=add(parent,'div','audition18'),select=add(c,'select','assessor18');select.setAttribute('aria-label','选择顾客');
 for(const g of GUESTS)add(select,'option','',g.name).value=g.id;
 const row=add(c,'div','samples18'),line=add(c,'div','sampleWords18');
 const player=add(c,'audio','');player.controls=true;player.preload='none';line.setAttribute('aria-live','polite');
 function show(){
  player.pause();row.replaceChildren();
  const g=GUESTS.find(a=>a.id===select.value),arr=CAST18.filter(a=>a.gid===g.id);
  arr.push({file:g.thanksAudio,text:g.thankLine});
  function activate(n,autoplay){
   for(const b of row.children)b.setAttribute('aria-pressed',String(+b.dataset.index===n));
   line.textContent=arr[n].text;
   player.src=audioPath18(arr[n].file);
   if(autoplay)player.play().catch(()=>{});
  }
  arr.forEach((v,i)=>{const b=action(row,['原委托','换数字','换商品','致谢'][i],()=>activate(i,true),'sample'+i,'soft18');b.dataset.index=i});
  activate(0,false)
 }
 select.onchange=show;show();
 room.addEventListener('close',()=>player.pause(),{once:true});
 room.addEventListener('play',e=>{for(const a of room.querySelectorAll('audio'))if(e.target!==a)a.pause()},true)
}
// One listener, one grade. Keep every score, including before a repeat.
const STARS18=['','★','★★','★★★'];
const peer18=['','提醒后，能说出一点理由。','能独立说对数量关系和算式，带上单位回答客人。','还能说明为什么这样算，讲清每个数表示什么。'];
function mode18(r){
 if(['practice','extra24'].includes(r.kind))return '独立表达';
 if(r.kind==='redo')return '订正支架';
 const done=db.records.filter(t=>t.id<r.id&&t.kind==='normal'&&t.end&&t.round===r.round);
 return done.some(t=>t.q.type===r.q.type)?'简短句式':'完整句式'
}
function reason18(q){
 const n=q.quantity,u=q.unit,p=q.unitPrice,sum=n*p;
  if(q.type==='total')return '每'+u+'都是'+p+'元，买'+n+u+'，就是把几个'+p+'元合起来？';
  if(q.type==='quantity'&&q.paid===100&&q.product==='糍粑')return '先算还剩多少钱，再想每个糍粑要用多少元。';
  if(q.type==='quantity')return '每'+u+'要'+p+'元。'+sum+'元里有几个'+p+'元，就能买几'+u+'。';
 return '把'+sum+'元平均分成几份？每一份表示什么？'
}
function drawSentences18(host,r,mode){
 const q=r.q,u=q.unit,c=GUESTS.find(g=>g.name===q.customer)?.name;
 const total=q.type==='total',price=q.type==='unit';
 function row(tag,line){
  const box=add(host,'div','phrase18');add(box,'b','',tag);
  const span=add(box,'span',tag==='讲模型'?'modelLine18':'');
  for(const a of line.split(/(_+)/))if(a[0]==='_'){let v=add(span,'span','slot18','');v.style.width=(a.length*.48)+'em';v.setAttribute('aria-label','空白')}else {const parts=a.split('|');span.append(parts[0]);if(parts.length===2){span.append(document.createElement('br'));span.append(parts[1])}}
 }
  if(q.type==='quantity'&&q.paid===100&&q.product==='糍粑'){
   row('说条件','游客有____元，买蜂蜜花了____元。');
   row('求余额','先用____减去____，还剩____元。');
   row('讲理由','每个____元，剩下的钱里有几个____元？');
   row('讲模型','总价÷单价＝数量，所以我列式________。');
   row('答客人','剩下的钱正好能买____个糍粑。');return
  }
  const intro=total?'每'+u+'____元，买____'+u+'，要求______。':price?'____'+u+'一共____元，要求______。':'有____元，每'+u+'____元，要求______。';
 const why=total?'因为要把____个____元相加，所以用____法。':price?'因为要把____元平均分成____份，所以用____法。':'因为要看____元里有几个____元，所以用____法。';
 const reply=(c?c+'，':'')+(total?'一共需要____元。':price?'平均每'+u+'____元。':'正好能买____'+u+'。');
 if(mode==='独立表达'&&!r.hintShown18){
   add(host,'b','solo18','请用自己的话，把这笔账讲给同伴听。');
   add(host,'p','soloNote18','说清数量关系和算式，再回答'+(c||'这个问题')+'。');return
 }
 if(mode==='简短句式'&&!r.hintShown18){
   row('说条件','我知道……，要求……。');row('讲理由','因为……，所以用……法。');row('讲模型','数量关系是……，所以我的算式是……。');row('答客人',(c?c+'，':'')+'……。');return
 }
 row('说条件','已知'+intro);
 row('讲理由',mode==='订正支架'&&!r.hintShown18?'因为________，所以我用____法。':why);
 row('讲模型','我用到的数量关系是________________，|所以我的算式是____________。');
 row('答客人',reply)
}
function rubric(){
 const r=task;
 r.talkMode18 ||=mode18(r);
 const mode=r.talkMode18;
 let stars=0;
 function paint(){
  if(task!==r||r.step!==5||r.end)return;
  stepArea.replaceChildren();counter.classList.add('speaking18');
  const root=add(stepArea,'div','dialogue18'),h=add(root,'div','top18');
  const heading=add(h,'h3','',r.listening18?'第5步 · 听完了，评一评':'第5步 · 讲给同伴听');
  if(r.listening18){
   const who=add(h,'select','assessor18');who.setAttribute('aria-label','评价人');
   for(const a of ['同伴评价','教师评价'])add(who,'option','',a);
   who.value=r.assessor==='教师评价'?'教师评价':'同伴评价';who.onchange=()=>{r.assessor=who.value;saveRound()};
   const list=add(root,'div','grades18');list.setAttribute('role','group');list.setAttribute('aria-label','选择最符合的一档');
   for(let i=1;i<=3;i++){
    const b=action(list,'',()=>{stars=i;for(const row of list.children)row.setAttribute('aria-pressed',String(row===b));submit.disabled=false;submit.textContent=i===1?'确认，补讲一句':'确认评星'},'peer'+i,'grade18');
    b.setAttribute('aria-pressed','false');b.setAttribute('aria-label',i+'颗星，'+peer18[i]);const icons=add(b,'span','gold18');
    for(let x=0;x<i;x++)add(icons,'span','','★').style.animationDelay=x*85+'ms';
    add(b,'span','',peer18[i])
   }
   const footer=add(root,'div','row18');
   action(footer,'再讲一次',()=>{r.listening18=false;saveRound();paint()},'sayAgain','soft18');
   const submit=action(footer,'确认评星',()=>{
    if(!stars||!r.listening18||task!==r||r.end||!['同伴评价','教师评价'].includes(who.value))return;
    submit.disabled=true;
    r.assessor=who.value;r.talkStars18=stars;r.listening18=false;r.reviews??=[];
    const rev={by:who.value,stars,missing:stars===1?['reason']:[],mode,hint:!!r.speakHint18,at:Date.now()};
    r.reviews.push(rev);
    const label=rev.by+' · '+stars+'星'+(rev.hint?' · 看过提示':'');
    if(stars===1){r.again18=true;saveRound();paint();return}
    r.again18=false;advance(label)
   },'submitReview','warm18');submit.disabled=true
  }else{
   stars=0;
   const badge=add(h,'span','mode18',r.again18?'再说一句':mode);
   const card=add(root,'div','talkCard18');
   if(r.again18){add(card,'b','solo18','★ 已记录。请再补一句，为什么这样算？');add(card,'p','soloNote18','因为……，所以我用……法。')}
   else drawSentences18(card,r,mode);
   if(r.hintShown18){const hint=add(card,'div','tip18',reason18(r.q)+' 说模型时，想想单价、数量、总价中，哪两个量已知，要算哪一个量。');hint.setAttribute('role','status')}
   const footer=add(root,'div','row18');
   const more=action(footer,r.hintShown18?'收起提示':r.kind==='practice'?'看提示再练':'给我一点提示',()=>{
     r.hintShown18=!r.hintShown18;
     if(r.hintShown18){r.speakHint18=true;if(['practice','extra24'].includes(r.kind))r.helpUsed=true}
     saveRound();paint()
   },'speakHint','soft18');
   more.setAttribute('aria-expanded',String(!!r.hintShown18));
   action(footer,r.again18?'补讲好了，请再评星':'我讲完了，请评星',()=>{r.listening18=true;r.hintShown18=false;saveRound();paint()},'toStars','warm18');
   if(r.kind==='practice')add(root,'small','notice18',r.speakHint18?'本次记录为借助提示，再独立挑战可得第二颗成长星。':'需要时可以看提示。独立完成同类题可得第二颗成长星。')
   if(r.kind==='extra24')add(root,'small','notice18',r.speakHint18?'已看过提示，完成后可以再试一次。':'独立完成并通过听评，就能点亮建模小能手。')
  }
  requestAnimationFrame(()=>{if(task!==r)return;const box=counter.querySelector('.counter-inner'),head=box.querySelector('.counter-head');box.scrollTop=0;
    const footer=root.querySelector('.row18');
    if(!footer)return;
    const end=footer.getBoundingClientRect().bottom-box.getBoundingClientRect().bottom;
    if(end>0&&root.offsetHeight<box.clientHeight-head.offsetHeight-15)box.scrollTop=end+10
  })
 }
 paint()
}
function trail18(r){
 const first=r.reviews?.find(a=>a.stars),last=r.reviews?.at(-1);
 if(!first||!last?.stars)return '—';
 return STARS18[first.stars]+(first!==last?' → '+STARS18[last.stars]:'')
}
function hintLabel18(r){
 if(!r?.talkMode18)return '—';
 return r.speakHint18?'主动看过提示':r.again18?'补讲中':r.talkMode18
}
function addTalkTable18(host){
 const rows=db.records.filter(t=>t.reviews?.some(v=>v.stars)).reverse();
 const container=add(host,'div','logs18');
 add(container,'h3','','表达记录 · '+rows.length+'次');
  const gain=rows.find(speechGain23);
  if(gain){
   const note=add(container,'div','gain23');add(note,'strong','','我的表达进步了！　'+trail18(gain));
   add(note,'div','',gain.q.product+' · '+(listens23(gain).at(-1).stars>=3?'我能讲清为什么这样算了。':'我能说出数量关系和算式了。'));
  }
 if(!rows.length){add(container,'div','','完成听评后，这里会记下表达星级和提示使用情况。');return}
 const page=add(container,'div',''),nav=add(container,'div','footNav16');
 let i=0;
 const prev=action(nav,'‹ 前页',()=>{i--;paint()},'talkPrev',''),label=add(nav,'span','',''),next=action(nav,'后页 ›',()=>{i++;paint()},'talkNext','');
 function paint(){
  page.replaceChildren();
  const table=add(page,'table','footTable16'),h=table.insertRow();
  for(const c of ['顾客与任务','听评','表达星','支架'])add(h,'th','',c);
  for(const r of rows.slice(i*4,i*4+4)){
   const tr=table.insertRow();const cells=[(r.q.customer||'练习')+' · '+(r.kind==='extra24'?'神秘挑战':r.kind==='practice'?'同类挑战':r.kind==='redo'?'重做':kinds[r.kind]||'练习'),r.reviews.at(-1).by.slice(0,2),trail18(r),hintLabel18(r)];
   cells.forEach((x,k)=>add(tr,'td',k===2?'score18':'',x))
  }
  nav.hidden=rows.length<=4;prev.disabled=i===0;next.disabled=i*4+4>=rows.length;label.textContent=(i+1)+' / '+Math.ceil(rows.length/4)
 }paint()
}