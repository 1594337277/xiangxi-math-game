'use strict';
const book=$('book14'),voices14={"welcome":"小导购员，辛苦啦！刚才遇到的小困难，我都记在这里了。点开一位客人的相框，再试试吧！","back":"欢迎回来！今天想先看看哪一位客人的委托呢？","empty":"暂时没有需要订正的委托。去超市接待一位新客人吧！","redo":"这次，从头接待这位客人吧。我在旁边陪着你。","challenge":"又来了一位客人。这次，试着自己解决吧！","correct":"这一处改对啦！现在，可以换一位客人试一试。","star":"太棒了！换了一位客人，你也会了！","stamp":"真棒！这份进步，我帮你收藏好啦！","s1":"哪句话告诉你每份多少钱？再看看客人问的是什么。","s2":"想一想，要求的是每份数、份数，还是总数呢？","s3":"再看一看算式，把结果放回题目里，能对得上吗？","s4":"客人问的是多少钱，还是买了多少件商品呢？","s5":"把你的想法讲给同桌听一听吧。","money":"付出去的钱里面，还有找回来的钱。实际花了多少呢？","segments":"一段表示什么？想一想，需要画几个一样长的线段呢？","reverse":"先找出总钱数。谁应该放在除号的前面呢？","target":"读一读最后一句话，客人想知道什么呢？","thanks":"这一笔我记下啦。","wu":"凤凰姜糖每袋十八元，我想买四袋，一共要付多少元？","zhang":"丹青泡椒每罐九元，我要买四罐，一共要付多少元？"};
const one14=(sel,root=document)=>root.querySelector(sel);
const chapterNames=['','找量','判关系','计算','带单位','表达'];
const art14=q=>q.product==="蜂蜜"?"assets/yue/honey.webp":q.image||stock13.find(x=>x.name===q.product)?.img||'assets/products/'+(/姜糖/.test(q.product)?'fenghuang-ginger-candy':/糍粑/.test(q.product)?'xiangxi-ciba':/猴桃/.test(q.product)?'xiangxi-kiwifruit':/泡椒/.test(q.product)?'danqing-pickled-pepper':'xiangxi-tea')+'.webp';
const guest14=r=>GUESTS.find(x=>x.name===r.q.customer)||GUESTS.find(x=>x.id===r.guestId);
function person14(host,fn){
 const actor=action(host,'',fn,'','actor14');
 actor.setAttribute('aria-label','小月，AI错题教练');
 actor.innerHTML='<span class="body14"><svg viewBox="910 132 307 764" aria-hidden="true"><defs><clipPath id="bodyCut"><path d="M910 476H970L1000 352L1045 301H1217V896H910Z"/></clipPath><clipPath id="faceCut"><path d="M910 132H1217V309H1109L1074 328L1046 309L1008 355L977 475H910Z"/></clipPath></defs><image href="assets/yue/guide.webp" preserveAspectRatio="none" width="1672" height="941" clip-path="url(#bodyCut)"/><g class="head14"><image href="assets/yue/guide.webp" preserveAspectRatio="none" width="1672" height="941" clip-path="url(#faceCut)"/><g class="blink14" fill="#edb17a" stroke="#52311f" stroke-width="3"><path d="M1053 255q12 6 24-4v-17h-24" stroke="none"/><path d="M1053 251q11 6 24-4" fill="none"/><path d="M1100 247q8 2 17-2v-19h-17" stroke="none"/><path d="M1100 242q8 6 18-2" fill="none"/></g><ellipse class="mouth14" cx="1095" cy="277" rx="9" ry="6" fill="#873b29"/></g><g class="hand14"><image href="assets/yue/guide.webp" preserveAspectRatio="none" width="1672" height="941" clip-path="polygon(1042px 368px,1130px 386px,1121px 429px,1148px 425px,1157px 476px,1090px 505px,1052px 480px,1020px 468px,1019px 429px,1031px 415px)"/></g></svg></span><b>小月 · AI错题教练</b>';
 const uid='cut'+(++uid14);
 actor.innerHTML=actor.innerHTML.replaceAll('bodyCut',uid+'b').replaceAll('faceCut',uid+'f');
 return actor
}
let uid14=0,waiting14,after14,spoken14='',talking14=null;
function hush14(){
 clearTimeout(after14);
 if(talking14){talking14.pause();talking14=null}
 document.querySelectorAll('.talking14').forEach(x=>x.classList.remove('talking14'))
}
window.hush14=hush14;
function speak14(id,interrupt=false){
 if(!settings.voiceOn)return;
 if(interrupt)stopVoice();else hush14();
 if(!interrupt&&((currentAudio&&!currentAudio.paused&&!currentAudio.ended)||window.speechSynthesis?.speaking)){
   after14=setTimeout(()=>speak14(id),270);return
 }
 spoken14=id;
 const a=new Audio('assets/yue/'+id+'.wav');talking14=a;
 const actors=[...document.querySelectorAll('.actor14')];
 const end=()=>{if(a===talking14)hush14()};
 a.onplay=()=>actors.forEach(x=>x.classList.add('talking14'));
 a.onended=end;a.onerror=end;a.play().catch(end);
}
function rest14(){
 clearTimeout(waiting14);hush14();$('yueHelp').hidden=true;$('yueHelp').replaceChildren();
}
function watch14(r){
 const step=r.step;
 waiting14=setTimeout(()=>{
 if(task!==r||r.step!==step||!aiPanel.hidden||!$('yueHelp').hidden||step===5||book.open||r.readOnly)return;
 const h=$('yueHelp');h.hidden=false;
 action(h,'小月，给我一点提示',()=>{
 r.helpUsed=true;saveRound();assist14(r,null,['','先读最后一句，看看要解决什么问题。',hintOf[r.q.type],'先写算式，再把答案放回原题验一验。','圈出客人问的是钱数还是件数。'][step],true)
 },'hint14','small12')
 },32000)
}
function cue14(r,issue){
 return r.step===5?'s5':issue==='money'&&r.q.type==='quantity'?'s1':['money','segments','reverse','target'].includes(issue)?issue:'s'+r.step
}
function assist14(r,issue,hint,force=false){
 clearTimeout(waiting14);const h=$('yueHelp');h.hidden=false;h.replaceChildren();
 const id=cue14(r,issue),say=()=>speak14(id);
 const actor=person14(h,say);actor.title='重听提示';
 const b=add(h,'section','');add(b,'b','','小月的提示');add(b,'div','',hint);action(b,'听一听',say,'listenYue','plain');
 if(r.step!==5)feedback.textContent='';
 if(force||errors(r).filter(e=>e.step===r.step).length>1)say();
 h.scrollIntoView({block:'nearest'})
}
function branchHint14(r,issue,box){
 const e=errors(r).at(-1),actor=person14(box,()=>speak14(cue14(e,issue),true));actor.title='听一听小月的提示';box.prepend(actor,'小月提醒你　');box.classList.add('branchTip14');
 if(errors(r).filter(x=>x.step===e.step).length>1)speak14(cue14(e,issue))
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
 if(!g){const p=add(f,'img','');p.src=art14(r.q);p.alt=r.q.product;return}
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
 person14(side,replay);
 const ctrls=add(side,'div','voice14');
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
 for(const r of shown)card14(spread,r,source===r);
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
 if((fresh||clip)&&!(bookState.archive&&!list.length))speak14(voice,true)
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
function sideNote14(spread,r){
 const s=add(spread,'article','folio14 notes14');add(s,'h3','','小月的练习建议');
 const keys=skillsFor(r);
 for(const skill of keys.slice(0,3)){
 const q=add(s,'div','tip14');add(q,'b','',chapterNames[skill.step]+' · '+issues[skill.issue][0]);add(q,'p','',hintDetail14(r,errors(r).find(e=>e.issue===skill.issue)))
 }
 const section=add(s,'div','track');
 phases.forEach((p,i)=>{const m=keys.find(k=>k.status<4);add(section,'span',!m||i<m.phase?'passed':i===m.phase?'now':'',p)});
 if(!archived14(r))action(s,'接待同类客人 →',()=>start14(r,'challenge'),'similarSide','go14')
}
function card14(spread,r,stamp){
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
 const issuesList=add(page,'div','wrong14');const seen=new Set();
 for(const e of errors(r)){
 if(seen.has(e.issue))continue;seen.add(e.issue);
 const entry=add(issuesList,'div','');
 add(entry,'b','','第'+e.step+'步 · '+(e.issue==='money'&&r.q.paid&&r.q.type==='quantity'?'剩余金额':e.issue==='money'&&r.kind==='ticket'?'商品小计':issues[e.issue][0]));
 add(entry,'p','choice14',(e.step===5?'听评记录　':'当时作答　')+e.choice);
 add(entry,'p','why14',hintDetail14(r,e))
 }
 const actions=add(page,'div','bookActions14');
 action(actions,'重做一遍',()=>start14(r,'redo'),'redo','paperBtn14');
 action(actions,archived14(r)?'再练同类':'挑战同类',()=>start14(r,'challenge'),'challenge','go14')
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
  msg='已在提示后完成。再换一位客人，试试独立作答。';sound=''
 }
 s.last=r.id;
 }else{
 src.fixed=true;
 if(r.kind==='redo'&&r.clean){src.redone=true;msg='原题五步独立完成！现在试试新的委托。';sound=''}
 for(const x of skillsFor(src))if(x.status===0)x.status=1
 }
 saveRound();closeGuest();refreshScene();openBook14(src,msg,sound)
}
function hintDetail14(r,e){
 const q=r.q,p=q.unitPrice,n=q.quantity,u=q.unit,t=p*n;
 if(e.issue==='money'&&q.type==='quantity'&&q.paid)return '从带来的'+q.paid+'元中减去已经花掉的'+q.change+'元，剩下的钱才能买'+q.product+'。';
 if(e.issue==='money'&&r.kind==='ticket')return '从小票合计中依次减去另外三种商品的小计，先求出猕猴桃的总价。';
 if(e.step===5)return '请对照听评记录再说一遍，由同伴或老师复核。';
 if(e.issue==='currency'||e.issue==='package')return q.type==='quantity'?'客人问买了多少'+u+'，结果表示数量，单位是“'+u+'”。':'客人问的是价钱，用“元”作单位。';
 if(e.issue==='target')return '题目要求'+TYPE_NAMES[q.type]+'，请看问句里的“'+asked(q)+'”。';
 if(e.issue==='reverse')return '除法顺序反了。先写总价，再除以'+(q.type==='unit'?'数量。':'单价。');
 if(e.issue==='arithmetic')return '数量关系正确，计算结果需要再核对。';
 if(e.issue==='segments')return '一段对应一份，分段数要和商品数量相同。';
 if(e.issue==='swapped'||e.issue==='forward'||e.issue.startsWith('inverse'))return '要求'+TYPE_NAMES[q.type]+'。'+hintOf[q.type];
 if(['price','count','money','other'].includes(e.issue)&&q.customer&&!q.paid)return (q.type==='total'?'这里要用每'+u+p+'元和购买的'+n+u+'。':q.type==='unit'?'这里要用实际总价'+t+'元和购买的'+n+u+'。':'每'+u+p+'元是单价，'+t+'元是实际总价。');
 return e.hint||predict(q,e.issue)
}
function intro14(r){
 const title=r.kind==='fix'?'只订正标红的步骤':r.kind==='redo'?'从头完成五步接待':phases[r.phase]+' · 独立完成';
 $('route').textContent=title+'　·　'+record(r.bookSource).q.product;
 const id=r.kind==='fix'?cue14(r,errors(record(r.bookSource)).find(e=>e.step===r.step)?.issue):r.kind==='redo'?'redo':'challenge';
 speak14(id,true)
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
one14('.ai-float').prepend(buddy14);
book.onclose=()=>{if(!book.open&&!task){stopVoice();if(bookState.home)home();else{refreshScene();if(state.served.size>=ROUND_TARGET&&!pending())doneOverlay.hidden=false}}};
let portraitScreen14=innerWidth<810;
window.addEventListener('resize',()=>{if(portraitScreen14!==(innerWidth<810)){portraitScreen14=innerWidth<810;if(book.open){bookState.page=0;openBook14()}}});
document.addEventListener('keydown',e=>{if(book.open&&['ArrowLeft','ArrowRight'].includes(e.key))one14(e.key==='ArrowLeft'?'[data-action=prevPage]':'[data-action=nextPage]',book)?.click()});
