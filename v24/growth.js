'use strict';
const script16=[["01","错题本开场","小导购员，辛苦啦！我刚刚把你的错题都收集到错题本里啦。咱们一起来看看吧！"],["02","重逢","你回来啦！咱们继续加油吧！"],["03","重逢","我把错题都收集在本子里啦！想先看哪一道？"],["04","空本","准备好了吗？咱们去接待第一位客人吧！"],["05","看原题","这道错题我记好啦，咱们一起看看吧！"],["06","接待中","这道题还没做完，咱们接着试试吧！"],["07","看原题","看看你上次的答案，再读一遍客人的话吧。"],["08","已订正","原题已经改对啦！想挑战同类题吗？"],["09","找量","一份多少钱？客人要买几份？把这两条信息找出来吧。"],["10","找量","先读一读问题。要算的是单价，还是数量呢？"],["11","判关系","每份的价钱都一样。求总价，要把几份合起来？"],["12","判关系","指一指，一段表示什么？整条线呢？"],["13","计算","你选了哪两个数？回到题里找一找吧！"],["14","计算","把答案放回题里，看看能不能算出已知的数。"],["15","带单位","算出来的是钱。想一想，该用什么单位呢？"],["16","带单位","这件商品是按什么卖的？答题时，也用这个单位。"],["17","表达","讲给同伴听吧。你为什么这样算呢？"],["18","表达","先说你求的是什么，再把答案告诉客人吧！"],["19","订正成功","太好啦！这道题改对了，要不要挑战同类题？"],["20","订正成功","这题改对啦！想回超市，还是挑战同类题？"],["21","订正成功","你把刚才出错的地方改对啦！这颗订正之星送给你。"],["22","订正成功","刚才那笔账算对啦！我又请来了一位客人，你愿意帮忙吗？"],["23","订正成功","你可以挑战同类题啦！想试试吗？"],["24","挑战预告","新客人来啦！听听这回要帮什么忙。"],["25","挑战预告","商品换了，原来的办法还能用吗？"],["26","挑战预告","这回，试试自己来！"],["27","挑战预告","这回题里的数变了，先听清客人的要求哦。"],["28","再试一次","刚才卡住的那一步，我标出来啦。一起看看吧！"],["29","再试一次","看一看图。一份是多少？能分成几份呢？"],["30","再试一次","别着急，点开标红的那一步看看吧。"],["31","独立完成","没看提示，你自己就做对啦！"],["32","独立完成","真棒！换了一道题，你也会用这个办法啦！"],["33","成长收藏","你把刚才学会的办法，用到新问题里啦！"],["34","成长收藏","第二颗星亮啦！"],["35","全部完成","咱们组的错题都改对啦！快去看看你的成长足迹吧！"],["36","全部完成","挑战都完成啦！去看看你的成长足迹吧。"],["37","看单价","再看一看，买一件要花多少钱呢？"],["38","找购买数量","客人要买几件呀？找一找，他是怎么说的。"],["39","分清总价","买这些东西，一共花了多少钱呢？"],["40","筛选条件","先看看客人问什么。哪两条信息能帮到你？"],["41","确定问题","客人问的是一件多少钱，还是一共多少钱呢？"],["42","求数量","一份多少钱，你已经知道啦！看看总共的钱，够买几份呢？"],["43","求单价","把总价平均分成几份？每一份，就是一件的价钱。"],["44","除法顺序","两个数都找对啦！要分的是哪笔钱？把它写在除号前面。"],["45","单位含义","单位选对啦！这是一件的钱，还是全部的钱呢？"],["46","计量单位","看看价签，商品是按什么卖的？回答时也要用这个单位哦！"],["47","求总价","每份的钱一样多。想想看，要把几个这样的数加起来？"],["48","验算方法","把单价和数量乘起来，看看能不能算回原来的总价。"],["49","已知与未知","客人问的那个数，还要咱们算呢！先找已知的两个条件吧。"],["50","先求余额","已经花掉的钱，还能再用吗？先算算还剩多少钱吧！"],["51","先求实付","找回来的钱，也花出去了吗？先算算实际花了多少钱吧！"],["52","补充理由","再补充一句吧！为什么这样算呢？说说每个数表示什么。"]];
const defaults17=new Map(script16.map(([id])=>{
 const path='assets/yue/'+(id+'.wav');
 return [id,typeof localAsset14==='function'?localAsset14(path):path]
}));
const recordings=new Map(defaults17);
const clip15=k=>recordings.get(k)||null;

let store16;
const ready16=new Promise(resolve=>{
 try{
 const req=indexedDB.open('xiangxi-yue24',1);
 req.onupgradeneeded=()=>req.result.createObjectStore('clips');
 req.onerror=req.onblocked=()=>resolve(false);
 req.onsuccess=()=>{
 store16=req.result;
 const c=store16.transaction('clips').objectStore('clips').openCursor();
 c.onerror=()=>resolve(false);
 c.onsuccess=()=>{const row=c.result;if(!row){resolve(true);return}
 recordings.set(row.key,URL.createObjectURL(row.value));row.continue()}
 };
 }catch{resolve(false)}
});
async function change16(k,file){
 if(!await ready16)throw Error('本机录音存储不可用');
 if(file){if(file.size>2000000)throw Error('单段请控制在 2 MB 以内');await ensureAudioCtx().decodeAudioData(await file.arrayBuffer())}
 await new Promise((ok,no)=>{const t=store16.transaction('clips','readwrite'),os=t.objectStore('clips');if(file)os.put(file,k);else os.delete(k);t.oncomplete=ok;t.onabort=no});
 if(clip15(k)?.startsWith('blob:'))URL.revokeObjectURL(clip15(k));
 if(file)recordings.set(k,URL.createObjectURL(file));else recordings.set(k,defaults17.get(k))
}
function recordings15(c){
 add(c,'h3','','小月的错题本 · 52段台词');
 add(c,'p','sub12','01 至 52 为内置情境配音。可用两位编号批量替换，每段不超过 2 MB，仅保存在当前浏览器。');
 const zone=add(c,'div','voices16'),btns=add(zone,'div','tools16'),msg=add(zone,'p',''),out=add(zone,'div','');
 const player=add(zone,'audio','');player.controls=true;player.hidden=true;
 const reset=()=>{player.pause();player.hidden=true};
 const ob=new MutationObserver(()=>{if(!c.isConnected||!room.open||!zone.isConnected){reset();ob.disconnect()}});
 ob.observe(room,{childList:true,subtree:true,attributes:true,attributeFilter:['open']});
 const input=add(btns,'input','');input.hidden=true;input.type='file';input.multiple=true;input.accept='audio/*';
 const batch=action(btns,'批量导入录音',()=>input.click(),'import16','go14');
 const count=add(btns,'strong','');
 const paint=()=>{
 out.replaceChildren();count.textContent='已有录音 '+recordings.size+' / 52';
 for(const [k,group,line] of script16){
 const row=add(out,'div','rowVoice16');add(row,'b','',k+' '+group);add(row,'span','',line);
 const buttons=add(row,'div','');
 if(clip15(k))action(buttons,'试听',()=>{stopVoice();player.hidden=false;player.src=clip15(k);player.play().catch(()=>msg.textContent='请点播放器重试')},'listen'+k,'ghost12');
 
 const one=add(row,'input','');one.hidden=true;one.type='file';one.accept='audio/*';
 action(buttons,clip15(k)?'更换':'选录音',()=>one.click(),'','ghost12');
 one.onchange=()=>{if(one.files[0])loadFiles([[k,one.files[0]]])};
 if(clip15(k)?.startsWith('blob:'))action(buttons,'恢复内置',()=>loadFiles([[k,null]]),'','ghost12')
 }
 };
 async function loadFiles(files){
 reset();batch.disabled=true;out.inert=true;let ok=0,bad=[];const seen=new Set();
 for(const [k,file] of files){try{
 if(!script16.some(x=>x[0]===k)||seen.has(k))throw Error('请核对编号');
 seen.add(k);await change16(k,file);ok++;
 }catch(e){bad.push((file?.name||k)+' '+(e.message||'无法保存'))}}
 msg.textContent='已更新 '+ok+' 段。'+bad.join('，');input.value='';batch.disabled=false;out.inert=false;paint()
 }
 input.onchange=()=>loadFiles([...input.files].map(f=>[f.name.match(/^(\d\d)(?!\d)/)?.[1],f]));
 paint();ready16.then(paint)
}

function full16(r){return !!(r.end&&r.clean&&!r.helpUsed&&!r.barHelp&&r.kind!=='support')}
function grade16(r){return r.won17?2:r.solved17?1:0}
function feedback16(src,r){
 const m=bookSteps(src),changed=m.find(n=>n<5&&r.events.some(e=>e.step===n)&&!errors(r).some(e=>e.step===n));
 const q=r.q; const hints=['','现在能从题里选出需要的两个量了。','这次选对了求'+TYPE_NAMES[q.type]+'的关系式。','这次计算正确，还原了题里的已知数。','这次答语用对了“'+(q.type==='quantity'?q.unit:'元')+'”。'];
 if(changed&&full16(r))return '上次卡在“'+chapterNames[changed]+'”，'+hints[changed];
 if(!r.clean&&errors(r).length)return '刚刚修正了“'+chapterNames[errors(r)[0]?.step||1]+'”。可以回看标红的记录。';
 if(r.barHelp)return '这次借助线段图完成了。再试一次吧！';
 return ''
}
function level16(r){
 const n=grade16(r);
 return ['待练习','★ 订正之星','★★ 迁移之星'][n]
}
function thanks16(r){
 const q=r.q,p=q.unitPrice,t=q.quantity*p;
 if(!q.customer)return '这笔账核对好啦！';
 const g=GUESTS.find(x=>x.name===q.customer);
 const tag=g?GUESTS.indexOf(g):0;
 const s=['多亏了你','谢谢小导购员','这下我清楚啦','账算明白啦','你帮了大忙','这笔账对上了','我明白了','谢谢你帮我算账','原来是这样','这下放心啦','我会看小票啦','我记住了','小票核对好啦','太好了','这笔钱花明白啦'][tag];
 return q.customer+'说：“'+s+'！'+(q.type==='total'?q.quantity+q.unit+q.product+'共'+t+'元。':q.type==='unit'?q.product+'每'+q.unit+p+'元。':t+'元正好能买'+q.quantity+q.unit+q.product+'。')+'”'
}
function stars16(parent,from,to,icons){
 if(!from||!to||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const a=from.getBoundingClientRect(),b=to.getBoundingClientRect();
 [...icons].forEach((v,i)=>{
 const el=add(parent,'span','fly16',v);const x=a.left+a.width*.5,y=a.top+a.height*.53,dx=b.left+b.width*.5-x,dy=b.top+b.height*.5-y;
 const root=parent.getBoundingClientRect();el.style.left=(x-root.left+parent.scrollLeft)+'px';el.style.top=(y-root.top+parent.scrollTop)+'px';
 const anim=el.animate([{transform:'translate(-50%,-50%) scale(.45)'},{transform:'translate('+(dx*.53)+'px,'+(dy*.5-64)+'px) rotate(185deg) scale(1.28)',offset:.57},{transform:'translate('+dx+'px,'+dy+'px) rotate(360deg) scale(.5)',opacity:0}],{duration:840,delay:i*155,easing:'ease-in-out',fill:'both'});
 anim.onfinish=()=>el.remove()
 })
}
function result16(r,i,first){
 if(!r)return '—';
 const step=r.events.filter(e=>e.step===i),wrong=step.some(e=>e.issue);
 if(i===5){
 const reviews=r.reviews||[];
 if(!step.length&&!reviews.length)return '—';
 const rev=first?reviews[0]:reviews.at(-1);
 if(!rev)return '未听评';
 const by=rev.by==='同伴评价'?'同伴':rev.by==='教师评价'?'教师':'自评';
 return rev.stars?by+STARS18[rev.stars]:by+(rev.missing.length?'待补充':'已确认')
 }
 if(!step.length)return '—';
 if(first&&wrong)return '需订正';
 if(!r.end&&!r.withdrawn17&&r.step<=i)return '进行中';
 if(wrong)return '已修正';
 if(i===2&&r.barHelp)return '借图完成';
 return '✓'
}
function medals16(){
 const runs=db.records.filter(r=>r.end&&!r.helpUsed&&['extra24','normal','custom','practice','redo','return'].includes(r.kind));
 const ok=(r,n)=>r.events.some(e=>e.step===n)&&!errors(r).some(e=>e.step===n);
 return [
 ['✿','火眼金睛','独立分清三个量',runs.some(r=>ok(r,1))],
 ['◈','关系小达人','独立选对数量关系',runs.some(r=>ok(r,2)&&!r.barHelp)],
 ['算','细心小掌柜','计算和单位都正确',runs.some(r=>ok(r,3)&&ok(r,4))],
 ['★','建模小能手','独立通过同类或神秘挑战',runs.some(r=>full16(r)&&(r.kind==='extra24'||r.kind==='practice'&&r.focusPassed))]
 ]
}
function journey16(src){cancel17();
 stopVoice();
 const items=roots23(db,'all').filter(r=>errors(r).length||speechGain23(r)).reverse();let pos=Math.max(0,items.indexOf(src));
 book.replaceChildren();book.className='journey16';
 const top=add(book,'div','booktop14');add(top,'h2','',profileName(state.group)+' · 成长足迹');
 action(top,'返回错题本',()=>openBook14(),'toBook16','');action(top,'合上手册 ×',closeBook22,'closebook','close14');
 const spread=add(book,'div','spread14 proof16'),left=add(spread,'article','folio14 notes14'),right=add(spread,'article','folio14 notes14');
 function paint(){
 left.replaceChildren();const r=items[pos];
 if(!r){summaryGrowth24(left);return}
 const head=add(left,'div','folioHead14');add(head,'h3','',(r.q.customer||kinds[r.kind])+' · '+r.q.product);add(head,'span','seal14',errors(r).length?level16(r):'已补讲');
 add(left,'div','',fullText14(r));
 const seq=db.records.filter(x=>x.end&&x.bookSource===r.id);
 const fix=seq.filter(x=>x.kind==='redo').at(-1);
 const pass=seq.filter(x=>x.kind==='practice').at(-1);
 const grid=add(left,'table','footTable16'); const row=grid.insertRow();
 for(const s of ['五步法','初次作答','原题订正','最近挑战'])add(row,'th','',s);
 for(let i=1;i<=5;i++){
 const tr=grid.insertRow();add(tr,'th','',chapterNames[i]);
 for(const [j,entry] of [r,fix,pass].entries()){
 const v=result16(entry,i,j===0);add(tr,'td',/需|待/.test(v)?'miss16':/✓|修正|已确认/.test(v)?'hit16':'',v)
 }
 }
 if(speechGain23(r))add(left,'div','gain23','表达进步　'+trail18(r)+'　补讲已通过');
 if(speechGain23(r))listenModel24(left);
 add(left,'small','','“—”表示没有这一步的作答记录。表达以实际听评为准。');
 const line=add(left,'div','footNav16');
 const change=d=>{pos+=d;paint()};
 action(line,'‹ 上一笔',()=>change(-1),'journeyPrev','').disabled=pos===0;
 add(line,'b','',(pos+1)+' / '+items.length);
 action(line,'下一笔 ›',()=>change(1),'journeyNext','').disabled=pos===items.length-1;
 if(pass)add(left,'div','thanks16',followHint23(trace23(db,r)));
 }
 paint();
 const tabs=add(right,'div','samples18'),scores=add(right,'div','scorePanel18'),awards=add(right,'div','awardPanel18');
 function toggle(show){scores.hidden=!show;awards.hidden=show;btnTalk.setAttribute('aria-pressed',show);btnAward.setAttribute('aria-pressed',!show)}
 const btnTalk=action(tabs,'表达记录',()=>toggle(true),'showTalk','soft18'),btnAward=action(tabs,'勋章册',()=>toggle(false),'showAwards','soft18');addTalkTable18(scores);toggle(true);
 const set=medals16();add(awards,'div','', '已获得 '+set.filter(x=>x[3]).length+' 枚勋章');
 const shelf=add(awards,'div','shelf16');
 for(const [symbol,name,rule,win] of set){
 const item=add(shelf,'div','prize16'+(win?'':' wait16'));
 add(item,'b','',symbol);add(item,'strong','',name);add(item,'span','',rule);add(item,'small','',win?'已获得':'待解锁')
 }
 add(right,'small','',state.group.length===1?'勋章为本组累计记录，不代替个人评价。':'只统计当前个人编号的练习。');
 book.scrollTop=0
}


function review16(el,r){
 const q=r.q,p=q.unitPrice,n=q.quantity,t=p*n,u=q.unit,mode=q.type;
 el.replaceChildren();
 const formula=mode==='total'?'单价 × 数量 ＝ 总价':mode==='unit'?'总价 ÷ 数量 ＝ 单价':'总价 ÷ 单价 ＝ 数量';
 add(el,'strong','',formula);
 const calc=mode==='total'?p+' × '+n+' ＝ '+t:mode==='unit'?t+' ÷ '+n+' ＝ '+p:t+' ÷ '+p+' ＝ '+n;
 add(el,'div','math16',calc+'（'+(mode==='quantity'?u:'元')+'）');
 add(el,'div','test16','回验　'+(mode==='total'?t+' ÷ '+n+' ＝ '+p+'（元）':p+' × '+n+' ＝ '+t+'（元）'));
 el.classList.add('compare18')
}
function summaryGrowth24(left){
 const all=roots23(db).filter(r=>r.end),n=all.length;
 add(left,'h3','','我的接待记录');
 if(!n){add(left,'p','','接待第一位客人后，来看看你学会了哪些本领吧！');return}
 add(left,'p','progress24','本轮接待 '+n+' 位 · 三种问题已练 '+doneTypes24().size+' 种');
 const plots=add(left,'div','modelList24');
 for(const k of models24){
   const rows=all.filter(r=>r.q.type===k);
   const line=add(plots,'div',rows.length?'done24':'');
   add(line,'b','','求'+TYPE_NAMES[k]);add(line,'span','',rows.length?rows.length+' 题':'等你来试');
 }
 add(left,'small','','前四步首次全对 '+all.filter(r=>!errors(r).length).length+' 题　表达三星 '+all.filter(r=>listens23(r).at(-1)?.stars===3).length+' 题');
 if(n>=ROUND_TARGET&&!cards23().length)add(left,'p','progress24',db.records.some(r=>r.round===db.round&&r.kind==='extra24'&&full16(r))?'神秘客人的难题也解决了！':'合上手册，还能挑战神秘客人。')
}
function listenModel24(left){
 if(!settings.voiceOn)return;
 const b=action(left,'再练一次 · 听小月提问',()=>{if(audio15){stopVoice();return} speak14('52')},'listenWhy24','guideBtn15')
}