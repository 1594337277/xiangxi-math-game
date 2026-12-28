'use strict';
const book=$('book14');
const one14=(sel,root=document)=>root.querySelector(sel);
const chapterNames=['','找量','判关系','计算','带单位','表达'];
const art14=q=>q.product==="蜂蜜"?"assets/yue/honey.webp":q.image||stock13.find(x=>x.name===q.product)?.img||'assets/products/'+(/姜糖/.test(q.product)?'fenghuang-ginger-candy':/糍粑/.test(q.product)?'xiangxi-ciba':/猴桃/.test(q.product)?'xiangxi-kiwifruit':/泡椒/.test(q.product)?'danqing-pickled-pepper':'xiangxi-tea')+'.webp';
const guest14=r=>GUESTS.find(x=>x.name===r.q.customer)||GUESTS.find(x=>x.id===r.guestId);
function person14(host,fn){
 const actor=action(host,'',fn,'','actor14'),id='yue15'+(++uid14);
 actor.setAttribute('aria-label',host===one14('.ai-float')?'小月，翻开错题本':'小月，重听这段话');
 actor.innerHTML=`<span class="body14"><svg viewBox="943 150 263 734" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><defs><clipPath id="${id}"><path transform="translate(943 150)" d="M56 102C53 76 62 44 83 28Q112 2 142 14Q161 9 183 36Q193 47 196 67L194 74Q199 87 193 105L188 113Q183 132 168 148L172 164Q204 177 214 193Q231 228 233 287Q234 314 211 328L222 367L213 370L219 395L239 457L250 507Q240 514 219 519L220 527L198 533Q202 572 191 619L185 657L183 657L183 667Q191 682 189 695Q189 705 158 715C146 722 117 725 107 714L109 704Q77 718 47 702Q42 688 60 681L72 678L85 666L93 662L95 649L94 646L86 535L52 525L53 518Q34 517 24 509L46 400L57 369L51 363L60 338Q31 319 35 284L33 277L30 290L33 306L24 293L23 282L17 305Q11 298 17 276L11 292Q11 278 29 259L30 253Q22 247 28 233L33 228Q30 216 42 203Q39 189 54 177Q48 168 56 156L43 154L50 133L41 145L28 139L54 112L38 119L30 109Q43 100 56 102Z M37 282Q43 259 57 232L66 211L79 189L101 177L117 169L118 149L105 143L100 151L89 158Q91 168 83 174Q76 183 69 190L64 204Q55 212 51 223L44 231L41 246L33 255L31 265Z M133 540L150 540L154 589L150 655L145 669L132 677L126 647L129 643L130 612L134 576Z" clip-rule="evenodd"/></clipPath></defs>
 <image href="assets/yue/xiaoyue15.webp" x="943" y="150" width="263" height="734" clip-path="url(#${id})"/>
 <g class="blink15"><path fill="#edb579" d="M1056 250Q1067 227 1081 243L1081 254L1056 258ZM1106 238Q1111 222 1122 229L1127 243L1109 248Z"/>
 <path d="M1058 249q11 7 22-3M1108 239q8 5 15-3" fill="none" stroke="#653c20" stroke-width="2.8" stroke-linecap="round"/></g>
 <g class="mouth15"><path d="M1085 280Q1099 280 1107 273Q1102 294 1085 280Z" fill="#893d30"/><path d="M1091 283Q1096 280 1102 281Q1098 287 1091 283Z" fill="#ef9680"/></g>
 </svg></span><b><span>小月</span><span class="dot22"> · </span><span>AI错题教练</span></b>`;
 const layer=actor.querySelector('.body14'),pic=layer.querySelector('image');
 layer.style.visibility='hidden';
 pic.addEventListener('load',()=>{layer.style.visibility='visible'},{once:true});
 return actor
}
let uid14=0,audio15,frame15;
// 每个班组、个人及轮次独立计数。空本、静音、开书中途退出均不算听过。
const welcomed22=new WeakMap();
function hush14(){silence22();
 if(audio15){audio15.pause();audio15=null}
 cancelAnimationFrame(frame15);
 document.querySelectorAll('.mouth15').forEach(m=>m.style.opacity=0)
}
window.hush14=hush14;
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
 const listeningDb=db,listeningRound=db.round;
 a.onplaying=()=>{
  if(a!==audio15||!book.open)return;
  book.classList.add('talk22');
  if(k==='01')welcomed22.set(listeningDb,listeningRound)
 };a.onended=a.onerror=()=>{if(a===audio15)hush14()};a.play().catch(a.onerror)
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
 const [x,y,size]=faceMap14[GUESTS.indexOf(g)],mini=host.id==='bubbleAvatar',w=mini?size*.70:size;
 const im=add(f,'img','');im.alt=g.name;im.src=SCENES[g.sceneId].image;
 Object.assign(im.style,{width:50000/w+'%',left:(.5-x/w)*100+'%',top:(mini?.50-y/w:.40-y/(1.25*w))*100+'%'})
}
function fullText14(r){
 const q=r.q;
 if(r.kind==='read'&&!q.paid&&!q.text.includes('找回'))return '每'+q.unit+q.unitPrice+'元。'+q.text;
 if(r.kind==='ticket'&&q.product==='猕猴桃'&&q.quantity*q.unitPrice===100)return '小票合计346元。姜糖54元、糍粑12元、茶叶180元，猕猴桃每千克10元，买了多少千克？';
 if(!q.text?.includes(' · ')||q.customer)return q.text;
 const p=q.unitPrice,n=q.quantity,u=q.unit;
 return q.product+'，'+(q.type==='total'?'每'+u+p+'元，买'+n+u+'要花多少元？':q.type==='unit'?n+u+'共花'+p*n+'元，平均每'+u+'多少钱？':'每'+u+p+'元，共花'+p*n+'元，买了多少'+u+'？')
}
const bookState={page:0,archive:false,home:false,scope:'current'};
function bookSteps(r){return [...new Set(errors(r).map(e=>e.step))].sort((a,b)=>a-b)}
function skillsFor(r){return [...new Set(errors(r).map(e=>keyOf(r.q,e.issue)))].map(k=>db.skills[k]).filter(Boolean)}
function archived14(r){return !!r.won17}
function allCards14(){return cards23('all')}
function attempts17(r){return [r,...db.records.filter(t=>t.bookSource===r.id)]}
function entries17(r){return attempts17(r).flatMap(t=>errors(t).map(e=>({t,e})))}
function name17(r){return r.q.customer||kinds[r.kind]||'导购员'}
// 第24版 • 手册。保留原题和每一次作答，展示状态均由记录派生。
let noteTimer22=0, auto22=0, close22=0;
const motion22=()=>!matchMedia('(prefers-reduced-motion: reduce)').matches;
const rank22=r=>r.won17?3:r.solved17?2:canResume21(r)?0:1;
const steps22=r=>trace23(db,r).orig;
const status22=r=>['接待中','待订正','待挑战','已收藏'][rank22(r)];
const who22=()=>state.group.length===1?state.group+'组':profileName(state.group);
function note22(text){
 const side=book.querySelector('.readerSide');if(!side)return;
 clearTimeout(noteTimer22);side.querySelector('.cheer22')?.remove();
 const bubble=add(side,'div','cheer22',text);bubble.setAttribute('role','status');
 noteTimer22=setTimeout(()=>bubble.remove(),1550)
}
function silence22(){
 clearTimeout(auto22);auto22=0;
 if(typeof book!=='undefined'&&book)book.classList.remove('talk22')
}
function later22(f,ms){
 clearTimeout(auto22);const token=bookState.token;
 auto22=setTimeout(()=>{auto22=0;if(book.open&&bookState.token===token&&!book.dataset.busy)f()},ms);
}
function stop22(){silence22();stopVoice()}
function say17(ids,play=true){
 const side=book.querySelector('.readerSide');if(!side||!book.open)return;
 stop22();
 const choices=ids.split(' ').filter(Boolean);
 const id=choices[(choices.indexOf(db.lastVoice17?.[ids])+1)%choices.length];
 if(play){db.lastVoice17??={};db.lastVoice17[ids]=id}
 side.dataset.clip=id;
 const line=script16.find(x=>x[0]===id)?.[2]||'';
 side.querySelector('.quote14').textContent=line;
 side.querySelector('.voice14').hidden=!settings.voiceOn;
 if(play&&settings.voiceOn)speak14(id)
}
function cueId23(r,e,visual){
 const m=context16(r),s=e.step,k=e.issue,c=String(e.choice||''),{T,U,N}=m;
 if(visual)return m.kiwi||m.basket?'':N?'29':'12';
 if(s===1&&m.kiwi)return '';
 if(s===1&&m.paid&&k==='money'&&guide15(r,e)[3]==='balance')return N?'50':'51';
 if(m.basket||r.kind==='observation'||r.kind==='read'||r.kind==='ticket'||r.kind==='draw')return '';
 if(s===1){
  const prior=prior24(r,e,m);if(prior)return prior[0];
  if(k==='target')return N?(c.includes('总价')?'42':'10'):c.includes('数量')?(T?'39':'10'):'41';
  if(k==='count')return N?'49':'38';
  if(k==='price')return U?'49':'37';
  if(k==='money')return U?'39':T?'09':'40';
  return '40'
 }
 if(s===2&&k==='segments')return N?'29':'12';
 if(s===2||s===3&&k==='op')return T?'47':N?'42':'43';
 if(s===3){
  if(k==='reverse')return T?'13':'44';
  if(k==='verify')return T?'14':'48';
  return k==='arithmetic'?'14':'13'
 }
 if(s===4){
  if(k==='meaning'&&!N&&r.events.some(v=>v.step===4&&!v.issue&&v.choice==='选用元'))return '45';
  if(c.includes('含义'))return N?'16':'15';
  return k==='package'?'46':N?'16':'15'
 }
 return s===5?'52':''
}
function sayCurrent24(r,e,delay){
 const id=cueId23(r,e,false);
 if(!id)return quiet17(guide15(r,e)[2]);
 say17(id,false);
 if(settings.voiceOn)later22(()=>say17(id),delay+130)
}
function cue17(r,e,visual){
 const id=cueId23(r,e,visual);
 if(!id)return quiet17(guide15(r,e)[2]);
 say17(id)
}
function quiet17(txt){
 stop22();const side=book.querySelector('.readerSide');if(!side)return;
 side.dataset.clip='';side.querySelector('.quote14').textContent=txt;side.querySelector('.voice14').hidden=true
}
function icon22(node,k){
 const paths=[
 '<path d="M17 17l5 5"/><circle cx="10" cy="10" r="7"/><path d="M7 10h6m-3-3v6"/>',
 '<path d="M2 5v5h20V5m-13 0v5m6-5v5M2 15v4h20v-4M12 19v3"/>',
 '<rect x="2.5" y="3" width="19" height="18" rx="2"/><path d="M3 10h18M7 3v18M12 3v18M17 3v18M6 6h2m3 7h2m3-6h2M6 16h2m8-2h2"/>',
 '<path d="M3 3h9l10 10-9 9L3 12Z"/><circle cx="8" cy="8" r="1.5"/>',
 '<path d="M4 4h16q2 0 2 2v10q0 2-2 2h-9l-6 4v-4H4q-2 0-2-2V6q0-2 2-2M7 9h10M7 13h6"/>',
 '<path d="M4 10a8 8 0 1 1 1.2 7M4 4v6h6"/><path d="M11 9l5 3-5 3Z"/>',
 '<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor"/>'
 ];
 const el=add(node,'span','ico22');el.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[k]+'</svg>';node.prepend(el)
}
function cancel17(){bookState.token=(bookState.token||0)+1;delete book.dataset.busy;clearTimeout(close22);stop22()}
function finishCover22(){
 book.querySelectorAll('.cover22,.leaf22').forEach(x=>x.remove());
 book.querySelector('.spread14')?.classList.remove('arrive22','depart22','turning22','reverse22','mobileIn22','mobileOut22');
 book.classList.remove('shut22');book.inert=false
}
function cover22(shut=false){
 const spread=book.querySelector('.spread14');if(!spread||!motion22())return 0;
 finishCover22();
 const small=innerWidth<810,d=small?240:shut?470:900;
 if(!small){
  const lid=add(spread,'div','cover22');lid.setAttribute('aria-hidden','true');
  add(lid,'div','weave22');add(lid,'b','',who22());add(lid,'strong','','小月的导购成长手册');add(lid,'span','','湘 西 特 产 超 市');add(lid,'div','weave22')
 }
 spread.style.setProperty('--turnTime22',d+'ms');
 spread.classList.add(small?(shut?'mobileOut22':'mobileIn22'):(shut?'depart22':'arrive22'));
 if(shut){book.classList.add('shut22');book.inert=true}
 const token=bookState.token;
 if(!shut)setTimeout(()=>{if(book.open&&bookState.token===token&&!book.classList.contains('shut22'))finishCover22()},d+28);
 return d
}
function closeBook22(){
 if(!book.open||book.classList.contains('shut22'))return;
 const early=!!book.querySelector('.arrive22,.mobileIn22');
 cancel17();finishCover22();const ms=early||book.classList.contains('journey16')?0:cover22(true);
 if(ms){fx14();close22=setTimeout(()=>{book.close();finishCover22()},ms)}else book.close()
}
book.addEventListener('cancel',e=>{e.preventDefault();closeBook22()});
book.addEventListener('pointerdown',e=>{if(e.target.closest('button')){if(!e.target.closest('[data-action="closebook"]')&&!book.classList.contains('shut22'))finishCover22();if(!e.target.closest('[data-action="again14"],[data-action="challenge"]'))stop22()}},true);
book.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&!book.classList.contains('shut22')){finishCover22();stop22()}},true);
function turn17(dir,source=null){
 if(book.classList.contains('shut22'))return;
 const old=book.querySelector('.spread14'),leaf=old?.querySelectorAll('.folio14')[dir>0?1:0]?.cloneNode(true);
 openBook14(source);fx14();
 if(!old||!leaf||!motion22())return;
 const spread=book.querySelector('.spread14');if(!spread)return;
 if(innerWidth<810){spread.animate([{opacity:.15,transform:'translateX('+9*dir+'px)'},{opacity:1,transform:'none'}],{duration:220});return}
 leaf.inert=true;leaf.setAttribute('aria-hidden','true');leaf.removeAttribute('data-record');leaf.classList.add('leaf22');
 leaf.querySelectorAll('[data-action]').forEach(b=>b.removeAttribute('data-action'));
 spread.append(leaf);spread.classList.add('turning22');if(dir<0)spread.classList.add('reverse22');
 const token=bookState.token;setTimeout(()=>{if(bookState.token===token&&!book.classList.contains('shut22'))finishCover22()},515)
}
function openBook14(source=null,result=null){
 cancel17();const fresh=!book.open;
 if(fresh){
  book.inert=false;
  if(!source){bookState.home=!startScreen.hidden;bookState.page=0;bookState.archive=false;bookState.scope='current'}
  if(room.open)room.close();aiPanel.hidden=practiceResult.hidden=doneOverlay.hidden=true;book.showModal();if(!result)fx14()
 }
 const all=allCards14(),a=all.filter(archived14);
 if(source){
   bookState.scope=source.kind!=='normal'?'training':source.round!==db.round?'history':'current';
   if(result)bookState.archive=archived14(source);if(!source.won17)bookState.archive=false;
 }
 const scope=bookState.scope,series=cards23(scope),todo=series.filter(r=>!archived14(r)).sort((a,b)=>rank22(a)-rank22(b));
 const list=bookState.archive?a:[...todo,...series.filter(archived14)],per=3;
 if(source&&!list.includes(source))source=null;
 bookState.focus=source;
 if(source)bookState.page=Math.floor(list.indexOf(source)/per);
 const pages=Math.max(1,Math.ceil(list.length/per)),page=bookState.page=Math.min(pages-1,Math.max(0,bookState.page));
  book.xCue24=null;
 book.replaceChildren();book.className='manual22';
 const top=add(book,'div','booktop14');
 add(top,'h2','','小月的导购成长手册');
 const tabs=add(top,'div','tabs14');
 function tab(label,key,scope){
  const yes=scope==='archive',active=yes?bookState.archive:!bookState.archive&&bookState.scope===scope;
  const b=action(tabs,label,()=>{if(!source&&active)return;bookState.archive=yes;if(!yes)bookState.scope=scope;bookState.page=0;turn17(yes?1:-1)},key,active?'active':'');b.setAttribute('aria-pressed',String(active))
 }
 tab('本轮错题','recent','current');tab('历史错题','history23','history');
 const train=cards23('training');
 if(train.length)tab('训练营 '+train.length,'training23','training');
 tab('成长收藏'+(a.length?' '+a.length:''),'archive','archive');
 action(tabs,'成长足迹',()=>journey16(source),'journey16','');
 action(top,'合上手册 ×',closeBook22,'closebook','close14');
 const stage=add(book,'div','reader14'),side=add(stage,'aside','readerSide');
 const quote=add(side,'div','quote14');quote.setAttribute('aria-live','polite');
 const replay=()=>{if(side.dataset.clip)speak14(side.dataset.clip)};
 person14(side,replay);
 const ctrls=add(side,'div','voice14');ctrls.hidden=true;
 for(const [i,txt,fn,key] of [[5,'重听',replay,'again14'],[6,'停止',stop22,'stop14']]){
  const b=action(ctrls,'',fn,key,'');b.title=txt;b.setAttribute('aria-label',txt);icon22(b,i)
 }
 const spread=add(stage,'div','spread14');
 if(!list.length){
  const first=add(spread,'article','folio14 blank14');
   const back=scope==='history',training=train.filter(r=>!r.solved17).length;
   add(first,'div','stamp14',bookState.archive?'成长收藏':back?'历史错题':'第 '+db.round+' 轮');
   add(first,'h3','',bookState.archive?'还没有收藏的题目':back?'还没有历史错题':'本轮接待暂无错题');
   add(first,'p','',bookState.archive?'重做原题，点亮订正之星。独立通过同类题，再点亮迁移之星。':back?'以前的接待记录不会计入本轮。':training?'训练营里还有 '+training+' 道题可以回顾。':'看看成长足迹，回顾你讲给同伴听的话。');
   if(bookState.archive||back)action(first,'查看本轮错题',()=>{bookState.archive=false;bookState.scope='current';bookState.page=0;turn17(-1)},'switchBook','warm17');
   else if(training)action(first,'查看训练营错题',()=>{bookState.scope='training';bookState.page=0;turn17(1)},'openTraining23','warm17');
   else action(first,'回到综合接待',leave17,'shop','warm17');
   if(!bookState.archive&&!back&&roots23(db).some(speechGain23)){
    add(first,'p','gain23','补讲已通过！去成长足迹看看你的评星变化吧。');
   }
  const pic=add(spread,'article','folio14 blank14');const im=add(pic,'img','');im.src='assets/start-onboard-four-guides-v1.webp';im.alt='四位小导购员';add(pic,'h3','','用心接待，讲清每一笔账。')
 }else if(!source)catalog20(spread,list,page,per);else detail17(spread,source,result);
 const foot=add(book,'div','bookfoot14');
 const index=source?list.indexOf(source):page,count=source?list.length:pages;
 if(count>1){
  function jump(d){if(!source)bookState.page+=d;turn17(d,source?list[index+d]:null)}
  action(foot,source?'‹ 上一题':'‹ 上一页',()=>jump(-1),'prevPage','').disabled=index===0;
  add(foot,'span','',who22()+'　'+(index+1)+' / '+count);
  action(foot,source?'下一题 ›':'下一页 ›',()=>jump(1),'nextPage','').disabled=index===count-1
 }else foot.hidden=true;
 book.scrollTop=0;
 const d=fresh&&!result?cover22():0;
  if(!result&&source&&!canResume21(source)&&!bookState.archive&&book.xCue24){let {t,e}=book.xCue24; if(!fresh)cue17(t,e,false);else {sayCurrent24(t,e,d);};return}
 if(result){reward17(source,result);return}
 let clip='';
 if(bookState.archive)clip=list.length?(all.length&&!todo.length?'36':'33'):'';
  else if(!list.length)clip=state.served.size||all.length||scope!=='current'?'':'04';
  else if(source)clip=canResume21(source)?'06':source.won17?'32':source.solved17?(trace23(db,source).recent?'28':'08'):'07';
  else if(!todo.length)clip='36';
  else if(todo.every(x=>x.solved17)){const x=trace23(db,todo[0]);clip=x.recent?'28':x.last?'':'08'}
 else if(welcomed22.get(db)!==db.round)clip='01';
 else if(todo.filter(x=>!x.solved17).length>1)clip='03 02';
 else clip='05 02';
 if(clip){
  say17(clip,false);
  if(fresh&&!bookState.archive&&settings.voiceOn)later22(()=>{say17(clip);saveRound()},d+150)
 }
}

function leave17(){bookState.home=false;book.close();startShopping()}
function model15(host,r,e){
 const q=r.q,n=q.quantity,p=q.unitPrice,t=n*p,u=q.unit,T=q.type==='total',U=q.type==='unit',N=q.type==='quantity';
 const m=context16(r),mode=guide15(r,e)[3];
 if(mode==='talk'){add(host,'div','cue15','我知道……，要求……。我这样算，是因为……。请听我说一遍。');return}
 if(mode==='balance'){add(host,'div','cue15',m.kiwi?'346 − 54 − 12 − 180 ＝ □（元）':m.paid+' − '+(m.paid-t)+' ＝ □（元）');return}
 if(mode==='calc'||mode==='verify'){
  const left=T?p+' × '+n:t+' ÷ '+(U?n:p);
  const back=T?t+' ÷ '+(String(e.choice).replace(/\s/g,'').includes('÷'+p)&&!String(e.choice).startsWith('选择回验')?p:n):p+' × '+n;
  const eq=mode==='verify'?(T?back:p+' × '+n):left;
  if(mode==='verify')add(host,'small','verify24','把检验的结果和原题里的条件比一比。');  add(host,'div','cue15',eq+' ＝ □（'+(mode==='verify'?(T&&back===t+' ÷ '+p&&p!==n?u:'元'):N?u:'元')+'）');return
 }
 if(mode==='unit'||mode==='compare'){const cells=add(host,'div','fields15');
  for(const [label,txt,here] of [['单价',p+'元／'+u,U],['数量',n+u,N],['总价',t+'元',T]]){
   const col=add(cells,'div',here?'em15':'');add(col,'span','',label);add(col,'b','',here?'？':txt)
  }
  return
 }
 if(N){
  const budget=add(host,'div','pieces15 bars20');let drawn=0;
  const show=()=>{budget.replaceChildren();add(budget,'b','',t+'元里面有几个'+p+'元？');
   const line=add(budget,'div','bar15');
   for(let i=0;i<drawn;i++){const seg=add(line,'span','',p+'元');seg.style.flex='1'}
   if(drawn<n){const rest=add(line,'span','rest15',drawn===0?'共'+t+'元':(n-drawn)*p+'元');rest.style.flex=String(n-drawn)}
   if(drawn)add(budget,'small','',drawn<n?'已分出'+drawn+'份，可以买'+drawn+u+'。余下的钱还能再分吗？':'共分出'+n+'份，正好能买'+n+u+'。');
   action(budget,drawn<n?(drawn?'再分出':'分出')+p+'元':'重新分一分',()=>{drawn=drawn===n?0:drawn+1;show()},'divide','guideBtn15')
  };show()
 }else{
  const box=add(host,'div','pieces15 bars20');
  add(box,'b','',U?t+'元平均分成'+n+'份':'每'+u+p+'元，共'+n+u);
  const line=add(box,'div','bar15');for(let i=0;i<n;i++)add(line,'span','',U?'？':p+'元');
  add(box,'small','',U?'一段表示一'+u+'的价钱':'合起来一共多少元？')
 }
}
function detail17(spread,r,result){
 const page=add(spread,'article','folio14 detail17'),right=add(spread,'article','folio14 notes14 right17');
 page.dataset.record=r.id;page.dataset.grade=grade16(r);
 const title=add(page,'div','folioHead14');
 action(title,'‹ 目录',()=>turn17(-1),'directory','bookmark20');
 const heading=add(title,'h3','');
 const seal=add(title,'span','seal14',r.won17?'★★ 已收藏':r.solved17?'★ 订正之星':status22(r));
 const tile=add(page,'div','frame14'),bar=add(page,'div','marks14'),info=add(page,'div','wrong14');
 const actions=add(page,'div','bookActions14');
 const info23=trace23(db,r),attempts=attempts17(r);
 const fix=info23.redo.findLast(t=>t.end&&listens23(t).at(-1)?.stars>=2),last=info23.last;
 const all=entries17(r).filter(z=>z.t===r||z.t===last);
 const failed=!!(last&&!r.won17);
 const grouped=[];
 for(const {t,e} of all){
  const key=JSON.stringify([t.id,e.step,e.issue,e.choice]);const hit=grouped.find(x=>x.key===key);
  if(hit)hit.count++;else grouped.push({key,t,e,count:1})
 }
 let mode=failed?'trial':r.solved17?'after':'before',index=0;
 function paint(){
   const trial=mode==='trial',after=mode==='after',shown=trial?last:r;
   const inStage=grouped.filter(z=>z.t===shown);
   if(index>=inStage.length)index=0;
   const {t,e,count}=inStage[index]||{t:shown,e:null,count:0};
   book.xCue24=null;  page.selected15=e;bar.replaceChildren();info.replaceChildren();tile.replaceChildren();right.replaceChildren();
  heading.textContent=name17(shown)+(shown.kind==='practice'?'的挑战':'的委托');
  portrait14(tile,shown);
  const desc=add(tile,'span','cardDetails14');
  add(desc,'b','',shown.q.product);const question=add(desc,'span','',fullText14(shown));
  const goto=i=>{index=i;if(mode==='after')mode='before';paint();cue17(inStage[i].t,inStage[i].e,false)};
  for(let i=1;i<=5;i++){
   const ix=inStage.findIndex(z=>z.e.step===i);
   const confirmed=(after&&fix?[fix]:[shown]).some(x=>i===5?listens23(x).at(-1)?.stars>=2:stepStatus24(x,i)==='done'||(after&&x.end&&x.step>i));
   const issue=ix>=0&&!after;
   const b=action(bar,(issue?'! ':confirmed?'✓ ':'')+chapterNames[i],()=>goto(ix),'errorStep'+i,issue?'bad14':confirmed?'ok14':'');
   b.disabled=ix<0;b.setAttribute('aria-pressed',String(i===e?.step&&!after));if(ix>=0)b.title='查看这一步的作答记录'
  }
  const line=add(info,'div','entry15'),head=add(line,'div','row15');
  if(e){
   add(head,'b','','第'+e.step+'步 · '+label15(t,e));
   if(inStage.length>1)action(head,(index+1)+' / '+inStage.length+'　下一处 ›',()=>goto((index+1)%inStage.length),'nextError','guideBtn15');
   add(line,'p','choice14',(trial?'挑战时':'初次作答')+'　'+e.choice+(count>1?'（'+count+'次）':''));
  }
  const titleLine=add(right,'div','rh22');add(titleLine,'h3','',trial?'同类挑战':after?'原题已订正':'小月陪你想一想');
  if(r.solved17){
   const sw=add(titleLine,'div','compare22');
   const views=[['订正前','before','before22'],['订正后','after','after22']];
   if(last)views.push(['挑战题','trial','trial23']);
   for(const [title,key,id] of views){
    const btn=action(sw,title,()=>{if(mode===key)return;stop22();mode=key;index=0;paint();if(book.xCue24)return cue17(book.xCue24.t,book.xCue24.e,false);say17(key==='before'?'07':key==='trial'?r.won17?'32':info23.recent?'28':'26':r.won17?'33':'08',false)},id,'');
    btn.setAttribute('aria-pressed',String(mode===key))
   }
  }
  const host=add(right,'div','coaching15');
  const hits=mathEvents23(shown).length;
  if(trial&&!e){
   add(head,'b','',r.won17?'★★ 独立通过':info23.label);
   add(line,'p','why14',!last.end?'请继续未完成的挑战。':r.won17?'独立完成五步和表达听评。':last.speakHint18?'看过表达提示。':listens23(last).some(x=>x.stars===1)?'补讲后完成了表达。':'已完成一次练习。');
   add(host,'p','why14',followHint23(info23));
   if(last.end){review16(add(host,'div','worked22'),last);add(host,'div','evaluation22','挑战听评　'+trail18(last))}
   return
  }
  if(after){
   const m=context16(r),fixInfo=add(line,'p','fixed22');
   const {T,U,N,qty,each,amt,u,t:cost,n,p}=m;
   const corrected=['',m.kiwi?'先求猕猴桃小计，再找单价。':m.paid&&N?'剩余 '+amt+'，可用于购买'+m.g+'。':m.paid?'实付 '+amt+'，'+(U?'共'+qty:each):T?each+'，买'+qty:U?'共'+qty+'，总价'+amt:each+'，可用'+amt,m.rule,T?p+' × '+n+' ＝ '+cost+'（元）':cost+' ÷ '+(U?n:p)+' ＝ '+(U?p:n)+'（'+(N?u:'元')+'）','答案用“'+(N?u:'元')+'”作单位',fix?.reviews?.at(-1)?.by?'已完成'+fix.reviews.at(-1).by:'已完成听评'];
   fixInfo.textContent='订正后　'+corrected[e.step];
   const face=add(host,'div','why14');if(m.paid&&N&&!m.kiwi)add(face,'div','balance23',m.paid+' − '+(m.paid-cost)+' ＝ '+cost+'（元）　先求余额');add(face,'b','',T?'为什么用乘法？':'为什么用除法？');add(face,'div','',m.why);
   const facts=add(host,'div','prompt20 facts22');
   for(const [label,val] of [['单价',p+'元 / '+u],['数量',qty],['总价',amt]]){
    const cell=add(facts,'div',(label===m.totalWord)?'ask20':'');add(cell,'small','',label);add(cell,'b','',val)
   }
   const holder=add(host,'div','worked22');review16(holder,r);
   const drawing=add(host,'div','finished22');drawing.hidden=true;
   add(drawing,'b','',N?amt+'里有几个'+p+'元？':T?'合起来是几个'+p+'元？':amt+'平均分成'+n+'份');
   const segments=add(drawing,'div','bar15'),compact=n>8;
   for(let i=0;i<Math.min(n,60);i++)add(segments,'span','',compact?'':p+'元');
   add(drawing,'span','',n+' 段，每段表示 '+each.replace('每'+u,'')+'，合起来是 '+amt+'。');
   const alt22=action(host,'看等段图',()=>{drawing.hidden=!drawing.hidden;holder.hidden=!drawing.hidden;alt22.textContent=drawing.hidden?'看等段图':'看算式和验算';alt22.setAttribute('aria-pressed',String(!drawing.hidden))},'chart22','guideBtn15');
   alt22.hidden=n>60;alt22.setAttribute('aria-pressed','false');
   const evalBox=add(host,'div','evaluation22');
   const review=(run,caption)=>{
    const rv=run?.reviews?.findLast(x=>x.stars&&['同伴评价','教师评价'].includes(x.by));
    if(rv)add(evalBox,'div','',caption+' · '+rv.by+' '+STARS18[rv.stars]+(run.speakHint18?'（看过提示）':''))
   };
   review(fix,'原题表达');
   if(last){
    if(r.won17){const duo=add(evalBox,'div','starPair23');add(duo,'span','','★ 订正之星 · 改对原题');add(duo,'span','','★ 迁移之星 · 独立解题');review(last,'挑战表达')}
    else add(evalBox,'b','',followHint23(info23))
   }
   if(r.won17)add(line,'p','why14','原题和同类挑战均已完成。');
   return
  }
  const tips=guide15(t,e);book.xCue24={t,e}; const reason=tips[0];
  add(line,'p','why14',trial?'原题已订正。挑战题 · '+info23.label+'。':canResume21(r)?'接待还没结束，点“继续接待”回到原题。':r.solved17?'这是订正前的记录。':(hits?'共错 '+hits+' 次。':'')+'重做五步并完成听评后解锁挑战。');
  add(host,'div','why14',reason);
  const tip20=prompt20(host,t,e),detail=add(host,'div','more15');
  let phase=0;
  const btn=action(host,'看下一步 ›',()=>{
   phase=(phase+1)%3;tip20(phase);
   if(phase===1){add(detail,'p','',tips[1]);markTerms16(t,e,question,true);if(!book.querySelector('.readerSide').dataset.clip)cue17(t,e,false)}
   else if(phase===2){detail.replaceChildren();model15(detail,t,e);if(tips[3]==='bar')cue17(t,e,true)}
   else{detail.replaceChildren();question.textContent=fullText14(t);cue17(t,e,false)}
   btn.textContent=['看下一步 ›',tips[3]==='bar'?'看线段图 ›':tips[3]==='talk'?'看表达提示 ›':'看示例 ›','收起提示'][phase];
   btn.setAttribute('aria-expanded',String(phase!==0));
   if(phase&&btn.getBoundingClientRect().bottom>innerHeight-15)btn.scrollIntoView({block:'nearest'})
  },'moreHint','guideBtn15')
 }
 paint();
 if(r.won17){
  action(actions,'回到综合接待',leave17,'leave16','warm17');
  action(actions,'查看成长足迹',()=>journey16(r),'journeyAfter','warm17');
 }else{
  if(r.solved17)action(actions,'回到综合接待',leave17,'leave16','warm17');
  else action(actions,canResume21(r)?'继续接待':incomplete17(r,'redo')?'继续重做':'重做一遍',()=>start14(r,'redo'),'redo','warm17 pulse17');
  const c=action(actions,incomplete17(r,'challenge')?'继续挑战':last?'再挑战一次':'挑战同类',()=>challenge16(r),'challenge','warm17');
  c.disabled=!r.solved17;if(c.disabled)c.title='重做原题并完成听评后解锁';else c.classList.add('light17')
 }
}
function reward17(src,{r,before}){
 const after=grade16(src),side=book.querySelector('.readerSide'),seal=book.querySelector('.seal14');
 let clip='',phrase='';
 if(r.kind!=='practice'){
  if(!src.solved17)return quiet17('请完整重做五步，并请同伴或老师听一听。');
  const count=allCards14().filter(t=>t.solved17).length;
  clip=count===1?'19':choose18(src,errors(src)[0]).track===2?'20 21 22 23':'20 21 23';phrase='改对啦！'
 }else if(!src.won17){
  if(!errors(r).length){say17('26',false);later22(()=>say17('26'),190);return}
  clip='28 30'
 }else{
  const done=allCards14().every(archived14);
  const doneHere=cards23(src.kind!=='normal'?'training':src.round===db.round?'current':'history').every(archived14);
  clip=doneHere&&done?(state.group.length===1?'35':'36'):'34 32 31 33';phrase=doneHere?'两颗星都点亮啦！':'第二颗星亮啦！'
 }
 if(after>before){
  fx14(true);stars16(book,side.querySelector('.body14'),seal,'★');seal.classList.add('stamp16');
  note22(phrase);
  if(src.won17){
   const target=book.querySelector('[data-action="archive"]');
   const token=bookState.token;
   setTimeout(()=>{if(book.open&&bookState.token===token&&target.isConnected){stars16(book,seal,target,'★');target.classList.add('stored22')}},870)
  }
 }
 say17(clip,false);later22(()=>say17(clip),190)
}

const prompts15={
 T01:'吴奶奶买4袋姜糖，一袋18元。4袋里有几个18元？',
 T02:'张伯伯每拿一罐泡椒就要付9元。买4罐要付几次9元？',
 T03:'周老师买两包百合干片。第一包48元，第二包呢？',
 T04:'小雨姐姐买5袋糍粑，每袋12元。怎样求5袋合起来的价钱？',
 T05:'小雨姐姐买2盒酸鱼礼盒。45元是一盒的钱，两盒呢？',
 T06:'研学小队要8瓶饮料。每瓶6元，一共要付几个6元？',
 T07:'唐阿姨的小票上，每盒45元，买了3盒。金额栏要填哪笔钱？',
 Q01:'刘奶奶用100元买牛肉干。每拿出25元能买几袋？',
 Q02:'石爷爷问“正好可以买几盒”。盒数是我们要算的。',
 Q03:'乐乐用240元买黄金茶。每买一盒要从中拿出多少元？',
 Q04:'小满用300元买莓茶。每罐60元，能买几罐？',
 Q05:'阿明哥哥用320元买山茶油。一瓶80元，可以买几瓶？',
 Q06:'旅行团阿姨用200元买雪茶。每盒40元，能买几盒？',
 Q07:'小航有120元。每买一袋果脯花20元，可以买几袋？',
 U01:'吴奶奶买4袋姜糖共花72元。哪一份钱是一袋的价钱？',
 U02:'林阿姨买3盒黄金茶共花240元。她想知道一盒的价钱。',
 U03:'石叔叔买5罐泡椒共花45元。一罐的价钱怎样求？',
 U04:'陈叔叔买4袋米粉共花48元。价签上每袋该写多少元？',
 U05:'阿哲哥哥花60元买了3袋果脯。每袋分到多少钱？',
 U06:'王叔叔买3盒血粑鸭共花144元。怎样求一盒的价钱？',
 U07:'游客叔叔花192元买了4盒血粑鸭。一盒多少钱？'
};
function context16(r){
 const q=r.q,p=q.unitPrice,n=q.quantity,t=p*n,u=q.unit,g=q.product.replace('（小袋）','').replace(/^盒装/,'');
 const T=q.type==='total',U=q.type==='unit',N=q.type==='quantity',each='每'+u+p+'元',qty=n+u,amt=t+'元',who=q.customer||'客人';
 const totalWord=T?'总价':U?'单价':'数量',one='一'+u;
 const goal=T?qty+g+'一共多少钱':U?one+g+'多少钱':'能买几'+u+g;
 const known=T?each+'，买'+qty:U?qty+g+'共花'+amt:each+'，一共用'+amt;
 const rule=T?'单价 × 数量 ＝ 总价':U?'总价 ÷ 数量 ＝ 单价':'总价 ÷ 单价 ＝ 数量';
 const why=T?'一段表示'+one+'的价钱，也就是'+p+'元。把'+n+'段合起来，就是求'+n+'个'+p+'元的和。':U?'把'+amt+'平均分成'+n+'份，每份就是'+one+'的价钱。':'每分出'+p+'元就能买'+one+'。'+amt+'里有几个'+p+'元，就能买几'+u+'。';
 const statement=T?'买'+qty+g+'一共要付___元。':U?g+'每'+u+'___元。':'这些钱正好能买___'+u+g+'。';
 const orig=QUESTIONS[q.id],fixed=orig&&orig.text===q.text&&orig.unitPrice===p&&orig.quantity===n&&orig.product===q.product&&orig.type===q.type&&orig.customer===q.customer;
 const paid=Number(q.paid)||(r.kind==='read'&&q.text.includes('找回')?60:0);
 const kiwi=(r.kind==='ticket'||q.paid===346)&&g==='猕猴桃'&&t===100;
 const basket=r.kind==='pack'&&T;
 const focus=fixed&&prompts15[q.id]|| (T?g+each+'，买'+qty+'要付多少钱？':U?qty+g+'共花'+amt+'，平均每'+u+'多少钱？':amt+'能买几'+u+g+'？');
 return {q,p,n,t,u,g,T,U,N,who,each,qty,amt,one,goal,known,rule,why,statement,totalWord,paid,kiwi,basket,focus}
}
function earlierGuide20(r,e){
 const {q,p,n,t,u,g,T,U,N,each,qty,amt,one,goal,known,rule,why,statement,totalWord,paid,kiwi,basket,focus}=context16(r);
 const c=String(e.choice||''),k=e.issue,step=e.step;
 const ask=T?'要算'+g+'的总价，先找出每'+u+'多少钱、买了几'+u+'。':U?'要算'+one+g+'的价钱，先找出总共花了多少元、买了几'+u+'。':'要算能买几'+u+g+'，先找出一'+u+'多少钱、一共能用多少钱。';
 const diagram=T?each+'，买'+qty+'。画'+n+'段一样长的线段，每段表示多少钱？':U?qty+'一共'+amt+'。图上要把'+amt+'平均分成几份？':each+'是单价，'+amt+'是总价。点下面的按钮，每次分出一'+u+'的钱。';
 const calc=T?p+' × '+n:U?t+' ÷ '+n:t+' ÷ '+p;
 const verify=T?'用总价除以'+n+'，看每'+u+'是不是'+p+'元。':U?'把每'+u+'的价钱乘'+n+'，看总价是不是'+amt+'。':'用'+p+'元乘算出的'+u+'数，看是否正好是'+amt+'。';
 const out=(a,b,bubble=focus,mode='bar')=>[a,b,bubble,mode];
 const probed=c.startsWith('追问');
 const prompt=T?'这笔账要合计几个'+p+'元？':U?'求一'+u+'的价钱，要把'+amt+'平均分成几份？':'从'+amt+'里每次拿出'+p+'元，可以拿几次？';
 if(r.kind==='observation'){
  if(g.includes('泡椒'))return out('买3罐泡椒，要看价签上“每罐多少元”。哪两个数能算出总价？','每罐9元，买3罐。把3个9元合起来，就能算出应付的钱。','每罐9元。买3罐要付几次9元？');
  if(g.includes('袋装'))return out('题目问能买几袋，先看整袋的售价。买一袋要付多少元？','每袋12元，从24元里每次分出12元。分了几次，就能买几袋。','24元可以买几袋糍粑？请按袋来算。');
  if(g.includes('散装'))return out('12元是6个糍粑的总价。要求一个的价钱，应该怎样分？','把12元平均分成6份。图上一段代表一个糍粑的价钱。','一袋里有6个糍粑，题目问每个多少钱。');
  return out('价签写的是“每千克10元”。秤上显示几千克？','3千克就要付3个10元。图上一段代表1千克的价钱。','猕猴桃按千克计价。要找和“每千克”对应的数。')
 }
 if(step===1&&kiwi&&k==='money'&&!probed)return out('小票合计346元。要求猕猴桃的小计，先从合计中扣除哪三笔钱？','依次扣掉姜糖54元、糍粑12元和茶叶180元，剩下的才是猕猴桃的钱。','先补猕猴桃的小计，再按每千克10元求质量。','balance');
 if(step===1&&paid&&k==='money'&&!probed&&!c.includes(' → ')&&!c.startsWith('带了')){
  const used=paid-t;
  if(U)return out('付出'+paid+'元，又找回'+used+'元。买'+qty+g+'实际花了多少钱？','先从付出的钱里减去找回的钱。再把实付金额平均分成'+n+'份。','先求'+qty+g+'的总价，再求每'+u+'多少钱。','balance');
  return out('原有'+paid+'元，已经花了'+used+'元。现在还能用多少钱买'+g+'？','先用减法求余额。剩下的钱全部用来买'+g+'，'+each+'。','先求买'+g+'能用的钱，再看够买几'+u+'。','balance')
 }
 if(c.includes(' → ')){
  const part=c.split(' → ')[0].replace(/\s/g,'');
  if(k==='price')return out('“'+each+'”说的是买一'+u+'要付的钱。它该放在哪一栏？','一个计价单位的价钱叫单价。再找和它配对的条件。');
  if(k==='count')return out('买了'+qty+g+'。这个数回答的是“买了多少”还是“花了多少钱”？','买了多少写在数量栏。'+(T?'再配上'+each+'，就能求总价。':'总价要平均分成'+n+'份。'));
  if(k==='money'&&/付给|找回/.test(part))return out('付出60元，找回6元。这两笔钱怎样算出3袋姜糖的总价？','把付款和找回的钱放在“过程”里，算出的实付金额放在“总价”里。','买3袋姜糖，先算实际花了多少钱。','balance');
  if(k==='money')return out(amt+'是买'+g+'一共花的钱。它该放在哪一栏？','把'+amt+'放在总价栏。'+why);
  return out(ask,known+'。只保留这两条条件，其他信息放在“无关”栏。')
 }
 if(probed&&step===1&&k==='other')return out('想想哪两条信息会影响'+g+'的'+totalWord+'。','这笔账需要'+known+'。哪一项改变后，算式里的两个数都不用变？');
 if(probed&&step===1&&k!=='target'){
 const which=(k==='price'&&!U||k==='money'&&T)?0:(k==='count'&&!N||k==='price'&&U||T)?1:2;
 return [out(g+each+'。'+p+'元买的是几'+u+'？','一'+u+'的价钱就是单价。'+why),out('题中的'+qty+'说的是买了多少'+g+'。这个数在小票上填哪一栏？','购买的'+qty+'写在数量栏。'+why),out(amt+'是买'+g+'一共用的钱，应该填哪一栏？','这笔钱是总价。'+why)][which]
 }
 if(step===1){
  if(r.kind==='draw')return out('图中一段对应一袋姜糖。价签上每袋多少钱？','每段标18元，3段合起来才表示3袋的总价。','请先给一袋姜糖对应的线段标价。');
  if(basket)return out('100元是游客带的钱。求2罐蜂蜜的总价，要从题中找出哪两条信息？','每罐45元，买2罐。两段都表示45元，合起来是多少元？');
  if(k==='target')return out('读一读“'+goal+'”。题目问的是'+(N?'买了多少，还是花了多少钱？':T?'一份的钱，还是全部的钱？':'全部的钱，还是一份的钱？'),T?'求'+qty+'合起来的钱，要填总价栏。'+why:U?'“平均每'+u+'”问的是一份的价钱，要填单价栏。'+why:'“几'+u+'”问的是数量。'+why,T?'一'+u+'的价钱已经知道了。还要算哪笔钱？':U?'题目问的是'+one+'的价钱。':'每'+u+p+'元已经知道了。还需要求什么？');
  const history=(r.events||[]).slice(0,(r.events||[]).indexOf(e)<0?undefined:r.events.indexOf(e));
  const chosen=history.filter(x=>x.step===1&&!x.issue).map(x=>String(x.choice));
  const hasP=chosen.includes(each),hasN=chosen.includes('买了'+qty),hasT=chosen.some(x=>x==='一共'+amt||x==='带了'+amt);
  if(k==='price'&&U)return out('题目问每'+u+'多少钱。要补上这个价签，先找出买了几'+u+'、一共花了多少钱。',diagram);
  if(hasP&&N)return out('一'+u+g+'的价钱已经找到了。题目里哪笔钱能全部用来买'+g+'？',diagram,'你找到了单价'+each+'，还要找总价。');
  if(hasT&&U)return out('把'+amt+'平均分，要分成几份？请找出买了几'+u+g+'。',why,'你已找到总价'+amt+'，还要找数量。');
  if(hasN&&U)return out('买了'+qty+g+'，这'+qty+'一共花了多少钱？',diagram,'你已找到数量'+qty+'，还要找总价。');
  if(k==='price'||hasN&&T||hasT&&N)return out('请核对题目中“每'+u+'”后面的数。一'+u+g+'多少钱？',each+'是单价。'+why,hasT?'你已找到总价'+amt+'，还要找出一'+u+'的价钱。':hasN?'你已找到数量'+qty+'，还要找出一'+u+'的价钱。':focus);
  if((k==='count'&&!N)||hasP&&T)return out('请找出题目里买了几'+u+g+'。这个数表示购买数量。','买了'+qty+'。'+why,hasP?'你已找到单价'+each+'，再找买了几'+u+'。':hasT?'已经知道一共花了'+amt+'。这笔钱买了几'+u+'？':focus);
  if(k==='money'&&U)return out('买了'+qty+g+'。请找出这'+qty+'一共花的钱。',diagram);
  if(N&&k==='count')return out('题目问能买几'+u+'，购买数量还要算。题目给了每一份的价钱和可用的总金额吗？',diagram);
  if(T&&k==='money')return out('要算商品本身的价钱，先找出'+g+'的单价和实际购买数量。',why);
  if(N&&q.customer==='石爷爷'&&q.id==='Q02'&&p===70&&t===350)return out('一盒古丈毛尖多少钱？石爷爷一共带了多少钱？请在题目里找出这两个数。','每盒70元是单价，350元正好用完，是总价。每分出70元，就能买1盒。');
  return out(ask,diagram)
 }
 if(step===2){
  if(k==='structure')return out('把'+g+'的价签、小票数量和金额排在一起。三次遮住的分别是哪一栏？','每'+u+p+'元，买'+qty+'，共'+amt+'。总价除以数量求单价，除以单价求数量。','这三道题里，哪两个量相乘能得到第三个量？','compare');
  if(k==='segments')return out(N?'每段表示买'+one+g+'要付的'+p+'元。整条线表示'+amt+'，分完了吗？':'一段对应'+one+g+'。买了'+qty+'，该画几段？',why,prompt);
  if(k==='swapped'&&!probed)return out(U?'已知买了'+qty+'。要算一'+u+'多少钱，应该把'+amt+'平均分成几份？':'已知'+each+'。要算几'+u+'，应该看'+amt+'里有几个'+p+'元？',rule+'。'+why,U?'数量'+qty+'已知，要求的是单价。':'单价'+each+'已知，要求的是数量。');
  return out(T?'买'+qty+'，每'+u+'都要付'+p+'元。把这些钱合起来，用什么运算？':U?'总价'+amt+'和数量'+qty+'已知。怎样从总价里求出一份的价钱？':'总价'+amt+'和单价'+each+'已知。怎样算出一共有几份？',why+' '+rule+'。',focus)
 }
 if(step===3){
  if(k==='reverse')return out('需要分的是'+amt+'。写除法算式时，哪一个数应该写在除号前面？',why,U?'把'+amt+'平均分成'+n+'份。':'用'+amt+'买'+g+'，每'+u+p+'元。','calc');
  if(k==='op')return out(prompt,why+' '+rule+'。',known+'。这次要求'+totalWord+'。');
  if(k==='operand')return out('对照“'+known+'”，算式的两个数各代表什么？',rule+'。把对应的两个数分别填进去。',prompt,'calc');
  if(k==='verify'){
   const byP=T&&c.replace(/\s/g,'').includes('÷'+p)&&!c.startsWith('选择回验');
   return out(T?(byP?'总价除以每'+u+'的价钱，能还原买的数量吗？':'要核对每'+u+p+'元，可以把总价平均分成几份？'):'把单价和数量相乘，看看能不能还原'+g+'的总价'+amt+'。',T?(byP?amt+'里每'+p+'元为一份，结果应是'+qty+'。':amt+'平均分成'+n+'份，结果应是'+each+'。'):each+'，买'+qty+'。这次检查的是全部的钱。','算完'+g+'这笔账，再用原题的条件验一验。','verify')
  }
  const v=Number((c.match(/\d+(?=\s*元?\s*$)/)||[])[0]);
  const check=Number.isFinite(v)?(T?'按你算出的'+v+'元，平均分成'+n+'份，每'+u+'会是'+p+'元吗？':U?'如果每'+u+v+'元，买'+qty+'，合起来是'+amt+'吗？':'如果买'+v+u+'，每'+u+p+'元，一共正好是'+amt+'吗？'):verify;
  return out(check,verify,'用'+g+'的单价、数量和总价检查计算。','calc')
 }
 if(step===4){
  const money= T?'这'+qty+'合起来的价钱':one+'的价钱';
  if(k==='meaning'||c.includes('含义')||probed)return out('读一读“'+goal+'”。小票上哪一栏能回答这个问题？',T?qty+'合起来的钱填在总价栏，单位是元。':U?'一'+u+'的价钱填在单价栏，单位是元。':'买了几'+u+'填在数量栏，单位是“'+u+'”。',focus,'unit');
  return out(N?'价签写着“'+each+'”。这道题问买了几'+u+g+'，答案要用什么单位？':'算出的是'+money+'。表示钱数，应该用什么单位？',N?'把答案读成“可以买___'+u+g+'”。读一读，和问题对得上吗？':statement,focus,'unit')
 }
 const speech={
  given:['先说出'+g+'的两个已知条件，别漏掉单位。','我知道'+known+'。'],
  relation:['题目问“'+goal+'”，应该怎样把两个已知量联系起来？','我要求'+totalWord+'，用到的关系是“'+rule+'”。'],
  reason:[prompt,why],
  reply:['把问题“'+goal+'”改成一句完整的回答。',statement]
 };
 const parts=speech[k]||speech.reason;
 return out(parts[0],parts[1],'请把'+g+'这笔账讲给同伴听。','talk')
}
function label15(r,e){
 const m=context16(r);
 if(r.kind==='observation')return ['看清标价','分清每袋与每个','按每个求单价','找准计价单位'][['丹青泡椒','袋装湘西糍粑','散装湘西糍粑','猕猴桃'].indexOf(r.q.product)]||'读懂价签';
 if(e.issue==='money'&&m.kiwi)return '求猕猴桃小计';
 if(e.issue==='money'&&m.paid)return m.N?'先求余额':'先求实付金额';
 if(e.issue==="package")return "看清计量单位";if(e.step===4&&String(e.choice).includes("含义"))return "读懂结果的含义";if(e.issue==="reverse")return "除法中两个数的顺序";
 if(e.step===1&&e.issue!=='target')return m.N?'找单价和总价':m.T?'找单价和数量':'找总价和数量';
 return issues[e.issue][0]
}

function markTerms16(r,e,desc,on){
 const {p,n,u,t,T,U,N,kiwi,paid}=context16(r);
 const txt=fullText14(r);desc.replaceChildren();
 if(!on){desc.textContent=txt;return}
 if(e.issue==='package'&&u&&txt.includes(u)){txt.split(u).forEach((s,i)=>{if(i)add(desc,'mark','focus15',u);desc.append(s)});return}const balance=guide15(r,e)[3]==='balance';
 for(const part of txt.split(/(\d+\s*(?:元|袋|包|千克|罐|盒|瓶|个|克|斤|件|条|箱|套|本))/g)){
  const num=parseInt(part,10),unit=part.replace(/[\d\s]/g,'');
  const relevant=unit==='元'?(kiwi&&(balance?[346,54,12,180].includes(num):num===p)||paid&&(num===paid||num===paid-t)||!balance&&((!U&&p===num)||(!T&&t===num))):!balance&&!N&&num===n&&unit===u;
  if(relevant)add(desc,'mark','focus15',part);else desc.append(part)
 }
}
function skillTip15(s){
 const r=record(s.lastMistake)||record(s.origin),e=r&&errors(r).findLast(x=>x.issue===s.issue);
 return e?guide15(r,e)[0]:issues[s.issue][1]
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
function incomplete17(r,mode){return db.records.findLast(x=>x.bookSource===r.id&&x.bookMode===mode&&!x.end&&!x.withdrawn17)}
function challenge16(r){
 if(!r.solved17||r.won17||!book.open||book.dataset.busy)return;
 const b=book.querySelector('[data-action=challenge]');
 const start=()=>start14(r,'challenge');
 if(audio15||!settings.voiceOn||incomplete17(r,'challenge')||!b)return start();
 const key=bookState.token;
 const last=db.records.findLast(x=>x.bookSource===r.id&&x.kind==='practice'&&errors(x).length);
 const aim=choose18(r,last?errors(last)[0]:errors(r)[0]);
 say17(aim.track===1?'26 27':aim.product!==r.q.product?'24 25 26':'24 26');const a=audio15;
 if(!a)return start();
 let go=true;
 function ready(){if(!go||bookState.token!==key||!book.open)return;go=false;start()}
 b.textContent='直接开始 ›';b.onclick=ready;
 a.addEventListener('ended',ready,{once:true});a.addEventListener('error',ready,{once:true});
 a.addEventListener('pause',()=>{if(!a.ended)go=false;if(bookState.token===key&&book.open){b.textContent='直接开始 ›';b.onclick=start}},{once:true})
}
function start14(r,mode){
 if(!book.open||book.dataset.busy||r.won17||record(r.id)!==r||bookState.focus!==r)return;
 if(mode==='challenge'?!r.solved17:mode!=='redo'||r.solved17)return;
 const key=bookState.token;
 book.dataset.busy='1';stopVoice();
 one14('[data-record="'+r.id+'"]',book)?.classList.add('lift14');
 setTimeout(()=>{
 if(key!==bookState.token||!book.open)return;
 delete book.dataset.busy;
 const old=incomplete17(r,mode);
 const base={bookSource:r.id,bookHome:bookState.home,bookMode:mode};
 const q=prepared14(r),g=guest14(r);
 book.close();startShopping();
 if(canResume21(r))return showTask(r);
 if(old)return showTask(old);
 if(mode==='challenge'){
  const last=db.records.findLast(x=>x.bookSource===r.id&&x.kind==='practice'&&errors(x).length);
  const cause=last?errors(last)[0]:errors(r)[0];
  const focus=keyOf(q,cause.issue),s=db.skills[focus]||skillsFor(r)[0];
  const next=choose18(r,cause);
  create(next,'practice',next.gid,{...base,phase:0,focus:s.key,origin:r.id});
 }else create(q,'redo',g?.id||'',{...base,fixSteps:bookSteps(r),step:1})
 },210)
}
function nextFix14(){complete()}
function finish14(r){
 const src=record(r.bookSource),before=grade16(src),trial=r.kind==='practice';
 const review=r.reviews?.at(-1),confirmed=review&&review.stars>=2&&!review.missing.length&&['同伴评价','教师评价'].includes(review.by)&&[1,2,3,4,5].every(i=>r.events.some(e=>e.step===i&&!e.issue));
 if(trial){
  r.focusPassed=!!(src.solved17&&confirmed&&full16(r));
  if(r.focusPassed)src.won17=true
 }else if(r.kind==='redo'&&confirmed){
  src.solved17=src.fixed=true;
  
 }
 // Keep teacher skill summaries open until every matching commission has passed.
 const affected=new Set(attempts17(src).flatMap(t=>errors(t).map(e=>keyOf(t.q,e.issue))));
 for(const k of affected){
  const s=db.skills[k];if(!s)continue;
  const other=allCards14().filter(t=>!t.won17).flatMap(t=>attempts17(t)).findLast(t=>errors(t).some(e=>keyOf(t.q,e.issue)===k));
  s.phase=0;s.status=other?1:4;s.last=r.id;if(other)s.lastMistake=other.id
 }
 db.pending=pending()?.id||null;bookState.home=r.bookHome;
 saveRound();closeGuest();refreshScene();thank18(r,()=>openBook14(src,{r,before}))
}

function intro14(r){
 $('route').textContent=(r.kind==='redo'?'重做原题 · 完整完成五步':'挑战同类 · 独立完成')+'　·　'+r.q.product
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
book.onclose=()=>{if(book.open||task)return;cancel17();if(!task){stopVoice();if(bookState.home)home();else{refreshScene();window.end21?.()}}};
window.addEventListener('resize',()=>{if(book.open&&!book.classList.contains('shut22'))finishCover22()});
document.addEventListener('keydown',e=>{if(book.open&&['ArrowLeft','ArrowRight'].includes(e.key))one14(e.key==='ArrowLeft'?'[data-action=prevPage]':'[data-action=nextPage]',book)?.click()});
function catalog20(spread,list,page,per){
 const a=add(spread,'article','folio14 index20'), b=add(spread,'article','folio14 stats20');
 const archive=bookState.archive,owner=who22(),n=list.length;
 const group=bookState.scope,base=archive?'成长收藏':group==='history'?'历史错题':group==='training'?'训练营错题':'本轮错题';
 const head=add(a,'div','indexTop20');add(head,'h3','',owner+' · '+base);
 const entries=list.map(r=>trace23(db,r));
 const count=entries.reduce((v,x)=>v+x.errors.length,0);
 add(head,'span','',n+' 题 · 原题错 '+count+' 次');
 const summary=add(a,'div','summary22');
 if(!archive){
  const unfinished=entries.filter(x=>!x.fixed).length;
  add(summary,'span','m1','待订正 '+unfinished);
  add(summary,'span','m2','已订正 '+(n-unfinished));
  const total=entries.filter(x=>x.tried.some(t=>t.end)).length;
  const won=entries.filter(x=>x.won).length;
  add(summary,'span','m23',total?'独立通过 '+won+' / '+total:'待挑战 '+entries.filter(x=>x.fixed&&!x.won).length);
 }else add(summary,'span','m2','原题和同类挑战均已完成');
 const slice=list.slice(page*per,(page+1)*per),rack=add(a,'section','rack20');rack.dataset.size=slice.length;
 const rows=[1,2,3,4].map(k=>{
  const hit=entries.filter(x=>x.orig.includes(k));
  return {k,hit,times:hit.reduce((sum,x)=>sum+x.errors.filter(e=>e.step===k).length,0)}
 });
 const target=slice.find(canResume21)||slice.filter(r=>rank22(r)===1).sort((x,y)=>errors(y).length-errors(x).length)[0]||slice.find(x=>x.solved17&&!x.won17);
 for(const r of slice){
  const slot=action(rack,'',()=>turn17(1,r),'quick','frame14 slot20');slot.dataset.id=r.id;
  const rank=rank22(r),recommended=!archive&&r===target&&n>1;
  if(recommended){slot.classList.add('suggest22');add(slot,'span','ribbon22',rank===0?'接着做':rank===2?'去挑战':'建议先练')}
  portrait14(slot,r);
  const info=add(slot,'span','record20');
  const x=trace23(db,r),ex=x.errors[0],multi=slice.length>1;
  add(info,'b','',(group==='history'||archive?'第'+r.round+'轮 · ':'')+name17(r)+' · '+r.q.product);
  if(!multi)add(info,'span','brief22',fullText14(r));
  const marks=add(info,'span','spots20');
  for(const k of x.orig)add(marks,'span','',(x.orig.length>2||multi?'':'第'+k+'步 ')+chapterNames[k]);
  if(!multi)add(info,'span','err22','初次作答　'+ex.choice);
  const line=add(info,'span','go22');
  add(line,'span',rank>1?'solved20':'',rank===0?'接待中':rank===1?'待订正':'已订正');
  add(line,'b',x.won?'solved20':x.last?'retry23':'',(['继续接待','查看原题',x.last?'挑战 · '+x.label:'挑战同类','★★ 已收藏'][rank])+' ›')
 }
 
 add(b,'h3','',archive?'哪些步骤已经改对了？':state.group.length===1?'我们在哪一步需要加油？':'我在哪一步需要加油？');
 add(b,'small','sub22',archive?'仅统计已收藏的原题':group==='history'?'仅统计以前各轮的接待原题':group==='training'?'训练营单独统计，不计入接待。':'同题同一步只计一题，重做和挑战另记。');
 const chart=add(b,'div','steps20');
 for(const {k,hit,times} of rows){
  const row=add(chart,'div','lineStep20'),rest=hit.filter(x=>!x.fixed).length;
  const label=add(row,'b','',chapterNames[k]);icon22(label,k-1);
  const rail=add(row,'div','rail20');add(rail,'i','').style.width=rest*100/n+'%';add(rail,'i','').style.width=(hit.length-rest)*100/n+'%';
  const txt=add(row,'b','',hit.length+' 题');add(txt,'span','',times+' 次')
 }
 add(chart,'small','legend20',archive?'绿色为已订正':'橙色为原题未订正　绿色为已订正');
 const reviewed=!archive&&group==='current'?roots23(db).map(r=>trace23(db,r)):entries;
 const talk=add(b,'div','listen20',(group==='current'&&!archive?'本轮听评　':'原题听评　')+reviewed.filter(x=>x.speak.at(-1)?.stars>=2).length+' 题通过　'+reviewed.filter(x=>x.speak.at(-1)?.stars===1).length+' 题待补讲');icon22(talk,4);
 const note=add(b,'div','note20');add(note,'b','','小月的建议');
 let advice='关掉提示，再讲一讲两道题用了什么相同的数量关系。';
 if(target){
  const r=target,e=errors(r)[0],m=context16(r);
  const prompt=guide15(r,e);
   advice=canResume21(r)?'先接着完成'+name17(r)+'的委托，再来订正。':r.solved17?followHint23(trace23(db,r)):'先看'+name17(r)+'的委托。'+prompt[0];
 }
 if(!target)advice='你点亮了订正之星和迁移之星，去看看成长足迹吧！';
 add(note,'p','',advice)
}

function baseline24(r,e){
 const m=context16(r),{q,p,n,u,t,who,g,N,U,T,qty,each,amt,paid,rule,why}=m;
 const k=e.issue, c=String(e.choice||''), prev=earlierGuide20(r,e);
 if(!['normal','redo','practice','return','support','custom'].includes(r.kind)||paid||c.startsWith('追问')||c.includes(' → '))return prev;
 const parts=N?[each+'（单价）',amt+'（可用金额）']:U?[qty+'（数量）',amt+'（总价）']:[each+'（单价）',qty+'（数量）'];
 const two=N?'每'+u+'多少钱？一共可以用多少钱？':U?'买了几'+u+'？一共花了多少钱？':'每'+u+'多少钱？要买几'+u+'？';
 const model=N?'每分出'+p+'元就能买一'+u+'。'+t+'元可以分出几份？':U?'把'+t+'元平均分成'+n+'份，一份是多少钱？':'一'+u+'要'+p+'元，'+qty+'就是几个'+p+'元？';
 const ask=N?'能买几'+u:U?'每'+u+'多少钱':'一共要付多少钱';
 if(e.step===1){
  let a=two;
  if(k==='other')a=who+'想知道“'+ask+'”。请回到题目里找一找，'+two;
  if(k==='count')a=N?'“'+c+'”把要算的数量当成了条件。请找出每'+u+'多少钱、'+who+'一共能用多少钱。':'你选的是“'+c+'”。再读一遍，'+who+'说的是几'+u+g+'？';
  if(k==='price')a=U?'每'+u+'多少钱是要算的。哪两个数分别表示总价和数量？':'你选的是“'+c+'”。请对照题目中“每'+u+'”后面的数字，一'+u+g+'多少钱？';
  if(k==='money')a=T?'要算这'+qty+'的总价，得先知道哪两件事？'+two:U?'题目说的“一共”指买'+qty+g+'花的钱。'+who+'说一共花了多少钱？':'题目问这些钱能买几'+u+'。哪一笔钱可以用来买'+g+'？';
  if(k==='target')a='再读最后一句“'+ask+'”。'+(N?'问的是钱数，还是买到的数量？':T?'问一份的价钱，还是合起来的钱？':'问全部的钱，还是平均一份的钱？');
  return [a,'已知'+parts.join('和')+'。'+(N?'这些钱正好用完，求购买数量。':U?'要算的是单价。':'要求的是总价。'),two,'bar']
 }
 if(e.step===2&&!['structure','segments'].includes(k)){
  const hint=N?'每一份的钱数已知。要找的是一份有多少钱，还是能分成几份？':U?'买了'+qty+'，要找的是份数，还是一份的钱数？':'每'+u+'的价钱相同，要算一'+u+'的钱，还是'+qty+'合起来的钱？';
  return [hint,rule+'。'+why,model,'bar']
 }
  if(e.step===3&&k==='op')return ['先别急着算。'+(T?'是把相同的几份合起来，还是把总价平均分？':U?'把总价平均分成'+n+'份，求一份的钱，用什么方法？':'要找总价中有几个这样的单价，用什么方法？'),rule+'。'+why,model,'bar'];
 if(e.step===3&&k==='reverse'&&T)return [model,rule+'。'+why,model,'bar'];
 if(e.step===3&&k==='operand')return ['算式中的数要和题目中的条件对应。'+two,parts.join('，')+'。'+rule+'。',model,'calc'];
 if(e.step===4&&!c.includes('含义')&&k!=='meaning')return ['你写了“'+c+'”。'+who+'问“'+ask+'”，求的是钱还是商品的数量？',N?'请试着回答“可以买____'+u+g+'”。':U?'试着回答“每'+u+'____元”。':'试着回答“一共____元”。','读一读问题，想想答案的单位。','unit'];
 return prev
}
function prompt20(host,r,e){
 const m=context16(r),mode=guide15(r,e)[3];
 if(mode!=='bar'||m.paid||m.kiwi||m.basket)return ()=>{};
 const box=add(host,'div','prompt20');
 const types=['单价','数量','总价'],unknown=m.U?0:m.N?1:2;
 const words=[m.p+'元／'+m.u,m.qty,m.amt];
 const slots=types.map((k,i)=>{const cell=add(box,'div',i===unknown?'ask20':'');add(cell,'small','',k);return add(cell,'b','')});
 const prior=prior24(r,e,m),saved=prior?.[2];
 if(prior){
  slots[saved].parentElement.classList.add('known24');slots[saved].previousElementSibling.textContent='✓ '+types[saved];
 }
 function paint24(phase){
  slots.forEach((b,i)=>b.textContent=i===saved?words[i]:phase?(i===unknown?'？':words[i]):!prior?'？':i===unknown?'待求':'找一找');
  box.dataset.revealed=phase?'yes':'no';
 }
 paint24(0);return paint24
}

function prior24(r,e,m){
 const events=r.events||[],ix=events.indexOf(e);
 if(ix<1||e.step!==1||e.issue==='target'||m.paid||m.kiwi||m.basket||String(e.choice).startsWith('追问'))return null;
 const picked=events.slice(0,ix).filter(x=>x.step===1&&!x.issue).map(x=>String(x.choice));
 const {T,U,N,g,each,amt,qty,u,p}=m;
 const price=picked.includes(each),qtyChosen=picked.includes('买了'+qty),sum=picked.includes('一共'+amt)||picked.includes('带了'+amt);
 if(price&&T&&!qtyChosen)return ['38','你找到了单价，'+each+'。再看客人要买几'+u+g+'？',0];
 if(price&&N&&!sum)return ['42','你找到了单价，'+each+'。客人一共有多少钱可以买'+g+'？',0];
 if(qtyChosen&&T&&!price)return ['37','你找到了购买数量，'+qty+'。再找一'+u+g+'要多少钱。',1];
 if(qtyChosen&&U&&!sum)return ['39','你找到了购买数量，'+qty+'。这'+qty+g+'一共花了多少钱？',1];
 if(sum&&U&&!qtyChosen)return ['38','你找到了总价，'+amt+'。这笔钱买了几'+u+g+'？',2];
 if(sum&&N&&!price)return ['37','你找到了可以用的钱，'+amt+'。买一'+u+g+'要多少钱？',2];
 return null
}
function guide15(r,e){
 const base=baseline24(r,e);
 if(!['normal','practice','redo','extra24','custom','return','support'].includes(r.kind))return base;
 const {q,p,n,t,u,g,T,U,N,each,qty,amt,rule,why,who,paid,kiwi}=context16(r);
 const k=e.issue,c=String(e.choice||''),step=e.step;
 if(c.startsWith('追问')||c.includes(' → ')||step===1&&(paid||kiwi))return base;
 const hint=(question,clue,mode=base[3])=>[question,clue,question,mode];
 if(step===1){
  const prior=prior24(r,e,context16(r));
  if(prior)return hint(prior[1],(T?each+'，买'+qty:U?'买'+qty+'，共花'+amt:each+'，可以用'+amt)+'。'+why,'bar');
  if(k==='price'&&!U)return hint('你选了“'+c+'”。再读一遍客人的话，一'+u+g+'多少钱？',each+'，表示一'+u+'的价钱。'+(T?'还要看买几'+u+'。':'还要看一共能用多少钱。'));
  if(k==='count'&&N)return hint('“能买几'+u+'”是要解决的问题。先找一'+u+'多少钱，再找一共能用多少钱。','一'+u+'要'+p+'元，一共有'+amt+'可以用。用这两个条件算出能买几'+u+'。');
  if(k==='count')return hint('“'+c+'”和客人说的一样吗？找一找题目中的购买数量。','客人买了'+qty+g+'。'+(T?'每'+u+p+'元。':'一共花了'+amt+'。'));
  if(k==='money'&&U)return hint('客人买'+qty+g+'一共花了多少元？找出这些商品的总价。',qty+'共花了'+amt+'。求每'+u+'多少钱，要把'+amt+'平均分成'+n+'份。');
  if(k==='money'&&T)return hint('“带了多少钱”和“要付多少钱”一样吗？算这笔账要用哪两个条件？',each+'，要买'+qty+'。要付的钱是这'+n+'份合起来的价钱。');
  if(k==='other')return hint(N?'要算能买几'+u+'，先找到每'+u+'的价钱和可以用的钱。':U?'要求一'+u+'的价钱，先找买了几'+u+'和一共花了多少钱。':'要算一共付多少钱，先找每'+u+'的价钱和要买的数量。',base[1]);
  if(k==='target')return hint('客人问“'+(T?'一共要付多少钱':U?'每'+u+'多少钱':'能买几'+u)+'”。'+(T?c.includes('数量')?'要算买了几份，还是这些商品合起来的价钱？':'要找一份的钱，还是合起来的钱？':U?'是求一份的价钱，还是'+(c.includes('数量')?'买了几份？':'合起来的价钱？'):'已知一份的价钱和总价，要求的是什么？'),base[1]);
 }
 if(step===2&&k!=='segments'&&k!=='structure'||step===3&&k==='op'){
  const prompt=T?'一'+u+'要'+p+'元，买'+qty+'，合起来是几个'+p+'元？':U?'已知'+qty+'一共'+amt+'。要找一'+u+'的价钱，该把'+amt+'平均分成几份？':'一'+u+'要'+p+'元。要算能买几'+u+'，就是看'+amt+'里有几个'+p+'元。';
  return hint(prompt,rule+'。'+why,'bar')
 }
 if(step===3&&k==='reverse'&&!T)return hint('两个数都找对了。要分的是'+amt+'。想一想，哪个数写在除号前面？',U?'把'+amt+'平均分成'+n+'份，求每份的钱。':'每次从'+amt+'里分出'+p+'元，看看能分几次。','calc');
 if(step===4){
   if(k==='package'&&N)return hint('你选了“'+c+'”。看一看“'+each+'”，价签上用的是什么单位？','每'+u+'卖'+p+'元。回答“能买几'+u+'”时也要用“'+u+'”。','unit');
   if(!N&&k==='meaning')return hint('这道题里，'+(T?t:p)+'元表示一'+u+'的价钱，还是'+qty+'合起来的价钱？',T?qty+'一共'+amt+'，对应小票上的总价。':'每'+u+p+'元，对应单价。'+qty+'合起来才是'+amt+'。','unit');
   if(c.includes('含义'))return hint(N?'客人问能买几'+u+'。算出的'+n+'表示钱数，还是购买的数量？':'客人要知道的是买几'+u+'，还是'+(T?'合起来花多少钱？':'一'+u+'要多少钱？'),base[1],'unit');
 }
 return base
}
