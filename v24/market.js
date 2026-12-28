'use strict';
const profileName=g=>g[0]+' 组'+(g.length>1?' · '+g[1]+' 号':'');
$('seat').onchange=()=>selectGroup(state.group[0]+$('seat').value);
const path13=path=>typeof media==='undefined'?path:media[path];
const say13=(text)=>{if(!settings.voiceOn){settings.voiceOn=true;saveSettings();refreshVoiceBtn()}playGuestVoice('',text,'middleFemale')};
function voiceNotice(text){for(const k of ['audioState','speech13'])if($(k))$(k).textContent=text}
function listen13(node,text){
  action(node,'▷ 听委托',()=>say13(text),'listen','small12');
  add(node,'small','sub12','').id='speech13';
}
function voiceRoom(){
  goRoom('朗读设置');
  const c=add(bodyLesson,'section','paper12');
  add(c,'h3','','顾客配音 · 15位客人');
  add(c,'p','','可分角色试听原委托、两种同类题和致谢。45道委托均有离线配音。');
  playShelf18(c);
  action(c,settings.voiceOn?'关闭朗读与提示音':'打开朗读与提示音',()=>{voiceBtn.click();voiceRoom()},'toggleSound');
  add(c,'p','sub12','自由编写的委托和其他活动可以使用设备朗读。').id='speech13';
  recordings15(c);
}
const stock13=[
  ['丹青泡椒','罐',9,'danqing-pickled-pepper'],['凤凰姜糖','袋',18,'fenghuang-ginger-candy'],
  ['湘西糍粑','个',2,'xiangxi-ciba'],['永顺莓茶','盒',25,'xiangxi-tea'],['猕猴桃果粒饮料','瓶',6,'xiangxi-kiwifruit']
].map(([name,u,p,photo])=>({name,u,p,img:'assets/products/'+photo+'.webp'}));
stock13[4].name='湘西猕猴桃果粒饮料';
function photo13(box,item){const pic=add(box,'img','pic13');pic.alt=item.name;pic.src=path13(item.img)}
function observation(){
  goRoom('商品观察站');
  const l=getLesson('observation');
  const choices=[
    [goods('丹青泡椒','罐',9,3,'total'),0,'每罐净含量 500 克，标价每罐 9 元。买 3 罐时，哪两条信息决定总价？',['每罐 9 元、买 3 罐','每罐 500 克、买 3 罐','每罐 500 克、每罐 9 元'],'净含量表示每罐里面有多重，结账看每罐售价。'],
    [goods('袋装湘西糍粑','袋',12,2,'quantity'),2,'每袋装 6 个，整袋卖 12 元。24 元正好能买几袋？',['2 袋','12 袋','4 袋'],'先按“袋”计价。24 ÷ 12 ＝ 2（袋），再想想一共多少个。'],
    [goods('散装湘西糍粑','个',2,6,'unit'),2,'同一袋 6 个糍粑共 12 元，平均每个多少钱？',['每个 2 元','每个 12 元','每个 6 元'],'一袋的钱平均分到 6 个糍粑上。'],
    [goods('猕猴桃','千克',10,3,'total'),null,'散装猕猴桃每千克 10 元。秤上有 3 千克，共 12 个。按质量付多少钱？',['30 元','120 元','36 元'],'每千克的价钱要和千克数对应。']
  ];
  if(l.finished){
    add(bodyLesson,'h3','','一袋 12 元，和一个 2 元，为什么都对？');
    add(bodyLesson,'p','','同一袋里有 6 个，单价会随着计价单位变化。再拿身边的一件商品，指一指它按什么单位出售。');
    nextBox(bodyLesson,'读懂商品信息',readRoom);action(bodyLesson,'再观察一次',()=>newSet('observation',observation),'repeat','plain');return;
  }
  const [q,idx,text,answers,why]=choices[l.current];q.text=text;
  const r=activityRecord('observation',l.current,q);
  const split=add(bodyLesson,'div','split12'),left=add(split,'article','paper12 shelf13'),right=add(split,'section','paper12');
  add(left,'small','eyebrow','模拟商品标签　·　'+(l.current+1)+' / 4');
  if(idx!==null)photo13(left,stock13[idx]);else add(left,'div','scale13','🥝　3 千克');
  add(left,'h3','',q.product);
  const tags=[['售价 9 元 / 罐','净含量 500 克'],['售价 12 元 / 袋','内装 6 个'],['整袋 12 元','6 个 / 袋'],['每千克 10 元','3 千克 · 12 个']][l.current];
  const row=add(left,'div','answerRow');inspect14(left,left.querySelector('img')||left.querySelector('.scale13'),tags);
  for(const label of tags)add(row,'b','label13',label);
  if(idx===2){
    const wrap=add(left,'div','pack13');
    action(left,'拆开看一看',()=>{wrap.replaceChildren();for(let j=1;j<=6;j++)add(wrap,'span','',j).style.animationDelay=(j*65)+'ms'},'unpack','ghost12');
  }
  add(right,'h3','',text);listen13(right,text);
  const msg=add(right,'p',''),options=add(right,'div','');
  makeChoices(options,answers.map((a,i)=>['item'+i,a]),(k,t)=>{
    if(k!=='item0'){
      const code=['other','package','inverseP','count'][l.current];
      return trouble(r,[1,4,2,1][l.current],t,code,msg,['价格标签和净含量标签中，哪一个告诉你要花多少钱？','客人问袋数，每一袋需要多少元？','12 元是一袋的价钱，要平均分成几份？','每千克计价，秤上显示多少千克？'][l.current]);
    }
    recordEvent(r,[1,4,2,1][l.current],t);finishActivity(r);l.current++;l.finished=l.current===4;saveRound();
    options.replaceChildren();message(msg,why,true);
    action(options,l.finished?'观察小结':'下一件商品',observation,'next');
  });
}
const giftValue=qty=>qty.reduce((a,n,i)=>a+n*stock13[i].p,0);
const variety=qty=>qty.filter(n=>n>0).length;
const listGift=qty=>qty.map((n,i)=>n?stock13[i].name+' '+n+stock13[i].u:'').filter(Boolean).join('、');
const basket=()=>({qty:[0,0,0,0,0],cost:['','','','',''],total:'',left:'',logs:[],lineErrors:{}});
function firstOrder(){
  return {text:'我想把湘西的味道带给家人。请用不超过 50 元搭配至少两种特产，并算出还剩多少钱。',budget:50,need:-1,min:0};
}
// 从本组方案生成可行的新约束。保留一件指定商品后仍有预算购买另一种。
function changeOrder(qty,serial){
  const viable=stock13.map((g,i)=>({i,min:qty[i]+1,minimum:(qty[i]+1)*g.p+(i===2?6:2)}))
    .filter(x=>x.minimum<=50);
  const pick=viable[serial%viable.length],g=stock13[pick.i];
  const who=['我还要给同桌带份礼物','家里又来了一位客人','同行的伙伴想尝尝家乡特产'][serial%3];
  return {text:who+'。请把'+g.name+'改成至少 '+pick.min+g.u+'，仍要有两种或更多特产，预算还是 50 元。',budget:50,need:pick.i,min:pick.min};
}
function giftAlert(r,messageText,kind,box){
  r.logs.push({kind,tip:messageText,qty:[...r.qty],total:r.total,at:Date.now()});saveRound();message(box,messageText);
}
function giftCostError(a,i,box){
  const item=stock13[i],n=a.qty[i],expected=item.p*n;
  const q=goods(item.name,item.u,item.p,n,'total');q.text=item.name+'每'+item.u+item.p+'元，买'+n+item.u+'应付多少元？';
  const key=i+'_'+n;
  let r=record(a.lineErrors[key]);
  if(!r||r.end){
    r={id:++db.serial,q,kind:'gift',events:[],round:db.round,start:Date.now()};db.records.push(r);a.lineErrors[key]=r.id;
  }
  const hint='再核对'+item.name+'。每'+item.u+item.p+'元，有'+n+'个这样的价钱。';
  recordEvent(r,3,'小计填了 '+a.cost[i]+' 元','arithmetic',hint);
  giftAlert(a,hint,'小计',box);
}
function checkBasket(a,order,box){
  const amount=giftValue(a.qty);
  if(variety(a.qty)<2){giftAlert(a,'同一种商品买两件，仍然只算一种。再选一种吧。','种类',box);return false}
  if(order.need>=0&&a.qty[order.need]<order.min){giftAlert(a,'游客改了要求，请看清指定的商品和最少件数。','追加要求',box);return false}
  for(let i=0;i<stock13.length;i++)if(a.qty[i]){
    if(!a.cost[i]){message(box,'请补齐'+stock13[i].name+'的小计。');return false}
    if(+a.cost[i]!==a.qty[i]*stock13[i].p){giftCostError(a,i,box);return false}
    const old=record(a.lineErrors[i+'_'+a.qty[i]]);
    if(old&&!old.end){recordEvent(old,3,'小计订正为 '+a.cost[i]+' 元');finishActivity(old)}
  }
  if(!a.total){message(box,'请填写购物合计。');return false}
  if(+a.total!==amount){giftAlert(a,'把每行小计加起来，看看有没有少加一行。','合计',box);return false}
  if(amount>order.budget){giftAlert(a,'超出预算 '+(amount-order.budget)+' 元。减少数量或换一种商品，再核算。','预算',box);return false}
  if(!a.left){message(box,'请填剩余金额，正好用完时填 0。');return false}
  if(+a.left!==order.budget-amount){giftAlert(a,'剩余的钱加上买礼物用的钱，应该正好等于预算。','余额',box);return false}
  return true;
}
function giftRoom(){
  goRoom('50 元湘西伴手礼');
  const l=getLesson('gift');
  l.plans??=[basket()];l.orders??=[firstOrder()];l.round??=db.giftHistory?.length||0;saveRound();
  const track=add(bodyLesson,'div','track');
  ['搭配方案一','游客改需求','比较与答辩'].forEach((x,i)=>add(track,'span',i===l.current?'now':i<l.current?'passed':'',(i+1)+' '+x));
  if(l.current===2)return compareGifts(l);
  const a=l.plans[l.current],order=l.orders[l.current];
  const split=add(bodyLesson,'div','split12 gift13'),shop=add(split,'section','paper12'),bill=add(split,'section','receipt12');
  add(shop,'small','eyebrow',l.current?'游客追加委托':'游客委托');
  add(shop,'h3','',order.text);listen13(shop,order.text);
  const shelf=add(shop,'div','stock13');
  const fields=[];
  function clearBill(i){
    a.cost[i]='';a.total=a.left='';saveRound();
  }
  function adjust(i,delta){
    const n=a.qty[i]+delta;if(n<0||n>25)return;
    a.qty[i]=n;clearBill(i);draw(); 
  }
  stock13.forEach((item,i)=>{
    const row=add(shelf,'div','product13');photo13(row,item);
    const text=add(row,'div','');add(text,'strong','',item.name);add(text,'small','',item.p+' 元 / '+item.u);
    const minus=action(row,'−',()=>adjust(i,-1),'less'+i,'step13');minus.setAttribute('aria-label','减少'+item.name);
    const n=add(row,'b','qty13','');
    const plus=action(row,'＋',()=>adjust(i,1),'more'+i,'step13');plus.setAttribute('aria-label','增加'+item.name);
    fields.push({minus,n,plus});
  });
  function draw(){
    fields.forEach(({minus,n,plus},i)=>{minus.disabled=!a.qty[i];plus.disabled=a.qty[i]===25;n.textContent=a.qty[i]});
    bill.replaceChildren();basket14(bill,a);
    add(bill,'small','eyebrow','采购单　'+(l.current?'二':'一')+'　·　'+variety(a.qty)+' 种');
    if(l.current)add(bill,'p','sub12','方案一　'+listGift(l.plans[0].qty)+'，共 '+l.plans[0].total+' 元。');
    if(!variety(a.qty))add(bill,'p','sub12','点商品旁的 ＋ 选购。先独立算小计，再填合计和剩余的钱。');
    const money=(name,label,target,key)=>{
      const row=add(bill,'label','money13');add(row,'span','',label);
      const inp=field(row,name,label);inp.maxLength=4;inp.value=target[key];
      inp.oninput=()=>{inp.value=inp.value.replace(/[^0-9]/g,'').slice(0,4);target[key]=inp.value;saveRound()};add(row,'b','','元');
    };
    a.qty.forEach((n,i)=>{if(n)money('cost'+i,stock13[i].name+'　'+stock13[i].p+' × '+n,a.cost,i)});
    money('total13','购物合计',a,'total');money('left13','还剩多少钱',a,'left');
    const note=add(bill,'div','');note.id='giftHint';
    action(bill,l.current?'提交修订方案':'请游客验收',()=>{
      if(!checkBasket(a,order,note))return;
      if(!l.current){
        const next=basket();next.qty=a.qty.slice();next.cost=a.cost.slice();l.plans.push(next);l.orders.push(changeOrder(a.qty,l.round));
      }
      l.current++;saveRound();giftRoom();
    },'checkGift');
    if(a.logs.length)add(bill,'small','sub12',' 本轮已收到 '+a.logs.length+' 次修改建议。');
  }
  draw();
}
function compareGifts(l){
  const [a,b]=l.plans;
  const split=add(bodyLesson,'div','split12');
  l.plans.forEach((item,i)=>{
    const col=add(split,'section','receipt12');add(col,'small','eyebrow',i?'方案二 · 按新要求修订':'方案一 · 初次搭配');
    basket14(col,item);add(col,'h3','',listGift(item.qty));add(col,'p','',item.qty.map((n,j)=>n?stock13[j].p+'×'+n:'').filter(Boolean).join(' + ')+' = '+item.total+' 元');
    add(col,'b','','剩余 '+item.left+' 元　·　修改建议 '+item.logs.length+' 次');
  });
  const bottom=add(bodyLesson,'section','paper12 wide12');add(bottom,'p','',l.orders[1].text);
  const delta=Number(b.total)-Number(a.total);
  if(l.finished){
    add(bottom,'h3','','两份采购单已验收');
    add(bottom,'p','',l.reason);
    nextBox(bottom,'再接一位游客',()=>newSet('gift',giftRoom));action(bottom,'查看学习报告',reportRoom,'report','plain');return;
  }
  add(bottom,'strong','','和第一份相比，第二份花费怎样变化？');
  const row=add(bottom,'div','answerRow'),dir=add(row,'select','assessor');dir.id='direction';dir.setAttribute('aria-label','金额变化');
  for(const x of ['请选择','多花','少花','相同'])add(dir,'option','',x);
  const val=field(row,'difference','相差金额','差额');add(row,'span','','元（相同填 0）');
  add(bottom,'p','sub12','说给同伴听，换了什么、为什么换、怎样证明新方案仍符合预算？');
  const lab=add(bottom,'label','affirm13');const cb=add(lab,'input','');cb.type='checkbox';cb.id='defend';add(lab,'span','','已用两份清单上的数字说明理由');
  const msg=add(bottom,'div','');
  action(bottom,'完成答辩',()=>{
    if(dir.value!==(delta>0?'多花':delta<0?'少花':'相同')||value(val)!==Math.abs(delta))return message(msg,'对照两张采购单的合计，用较大数减较小数，再判断谁花得多。');
    if(!cb.checked)return message(msg,'请先把修订理由说给同伴听，再勾选确认。');
    const i=l.orders[1].need;
    l.reason=stock13[i].name+'从 '+a.qty[i]+stock13[i].u+' 调整到 '+b.qty[i]+stock13[i].u+'。两份方案相差 '+Math.abs(delta)+' 元，修订后还剩 '+b.left+' 元。';
    l.finished=true;db.giftHistory??=[];db.giftHistory.push({at:Date.now(),reason:l.reason,plans:l.plans,orders:l.orders});saveRound();giftRoom();
  },'defendNow');
}


// 题目用受约束的整数三元组生成。可选的本机模型仅改写开场白，数值和问题始终由程序给出。
const settings13=[
 ['研学小队长','🧢','我们研学回来，想给家人带点湘西特产。'],
 ['周老师','👩‍🏫','学校要摆一个家乡特产展台，请帮我核对采购单。'],
 ['小满','👧','周末有朋友来做客，我在集市上选了些特产。'],
 ['旅行团阿姨','👩','我准备把这份礼物寄给远方的亲人。']
];
function buildOrder(type,index,role,n,intro){
  const a=stock13[index],[customer,avatar,lead]=settings13[role],p=a.p,t=p*n;
  const text=(intro||lead)+({total:a.name+'每'+a.u+p+'元，买'+n+a.u+'要付多少钱？',
    quantity:a.name+'每'+a.u+p+'元，我带的'+t+'元正好能买几'+a.u+'？',
    unit:'我买了'+n+a.u+a.name+'，一共花了'+t+'元，平均每'+a.u+'多少钱？'})[type];
  return {...goods(a.name,a.u,p,n,type),text,customer,avatar,image:a.img,id:'生活-'+type+'-'+index+'-'+role+'-'+n,emoji:'🛍️'};
}
async function localLead(q){
  const model=globalThis.LanguageModel;
  if(!model?.availability)throw Error('当前浏览器没有可用的本机语言模型，已保留离线题目。');
  const opts={expectedInputs:[{type:'text',languages:['zh']}],expectedOutputs:[{type:'text',languages:['zh']}]};
  if(await model.availability(opts)!=='available')throw Error('本机中文模型尚未就绪，已保留离线题目。');
  const session=await model.create(opts);
  try{
    const t=(await session.prompt('你是'+q.customer+'，要给小学生讲买'+q.product+'的场景。只写一句简短自然的第一人称购物开场白，不出题，不要数字、价格、已知条件或提问。只返回简体中文句子。')).trim();
    if(!/^[\u4e00-\u9fa5，。！]{5,48}$/.test(t)||/[零一二三四五六七八九十百千万两半元角钱]/.test(t))throw Error('开场白未通过检查，已保留原题。');
    return /[。！]$/.test(t)?t:t+'。';
  }finally{session.destroy?.()}
}
function studio(type=nextSkill()?.type||'total'){
  goRoom('生成生活情境');
  const split=add(bodyLesson,'div','split12');
  const left=add(split,'section','paper12'),right=add(split,'section','receipt12');
  add(left,'small','eyebrow','教师备课 · 本地出题');
  add(left,'h3','','选择要练习的数量关系');
  let product=0,role=0,n=3,token=0;
  const select=(title,choices,fn,current)=>{
    const label=add(left,'label','setting13');add(label,'span','',title);const s=add(label,'select','assessor');
    for(const [v,t] of choices)add(s,'option','',t).value=v;
    s.value=current;s.onchange=()=>{fn(s.value);preview()};return s;
  };
  select('重点',labels.map(t=>[t,'求'+TYPE_NAMES[t]]),v=>type=v,type);
  const gs=select('商品',stock13.map((x,i)=>[i,x.name]),v=>product=+v,product);
  const roles=select('游客',settings13.map((x,i)=>[i,x[0]]),v=>role=+v,role);
  action(left,'换一组情境和数据',()=>{role=(role+1)%4;product=(product+1)%5;n=2+(n-1)%7;gs.value=product;roles.value=role;preview()},'remix');
  add(left,'p','sub12','默认从本地素材组合新题。仅当浏览器已有可用中文模型时，才可选择让它改写开场。数学条件由程序固定。');
  function preview(intro){
    const q=buildOrder(type,product,role,n,intro),v=++token;
    stopVoice();right.replaceChildren();add(right,'small','eyebrow',intro?'本机 AI 改写 · 请先审阅':'委托预览 · 请先审阅');
    add(right,'h3','',q.avatar+' '+q.customer);add(right,'p','',q.text);
    listen13(right,q.text);
    const hint=add(right,'p','sub12','');
    const ai=action(right,'本机 AI 改写开场',async()=>{
      ai.disabled=true;hint.textContent='正在检查本机模型…';
      try{const lead=await localLead(q);if(token===v&&room.open&&right.isConnected)preview(lead)}
      catch(e){hint.textContent=e.message.includes('已保留')?e.message:'本机模型暂不可用，离线练习可以照常开始。'}
      finally{ai.disabled=false}
    },'localAI','ghost12');
    if(pending()){
      add(right,'p','','当前还有一项未完成的委托。');
      action(right,'继续原任务',()=>{room.close();startShopping();showTask(pending())},'resume');
    }else{
      action(right,'确认并开始五步练习',()=>{
        room.close();startShopping();create(q,'custom','');
      },'use');
    }
  }
  preview();
}
function teacherNotes(data){
  const section=add(bodyLesson,'section','paper12 wide12');
  add(section,'h3','','备课建议与分层任务');
  const individual=groupIds.flatMap(g=>[1,2,3,4].map(i=>g+i)).map(g=>({g,d:groupSnapshot(g)})).filter(x=>x.d.records.length||x.d.lesson?.gift);
  const combined=data.concat(individual);
  const count=combined.reduce((a,x)=>a+(x.d.giftHistory?.length||0),0);
  const mistakes={};
  for(const x of combined){
    const plans=(x.d.giftHistory||[]).flatMap(r=>r.plans);
    if(!x.d.lesson?.gift?.finished)plans.push(...(x.d.lesson?.gift?.plans||[]));
    for(const p of plans)for(const e of p.logs)mistakes[e.kind]=(mistakes[e.kind]||0)+1;
  }
  add(section,'p','sub12','小组和个人累计完成 '+count+' 轮礼物方案。'+(Object.keys(mistakes).length?'收到的建议按次数统计，'+Object.entries(mistakes).map(([k,n])=>k+' '+n+' 次').join('、')+'。':''));
  const tips={预算:'先固定游客指定的那种商品，再用剩下的钱试配第二种。',余额:'让学生用“合计＋剩余＝预算”回验。',合计:'请学生按商品种类分行算小计，再把小计相加。',小计:'让每一行对应一条等份线段图，比较单价和份数。',种类:'用两罐泡椒和一罐泡椒一袋姜糖比较件数与种类。',追加要求:'把游客的新条件圈出来，在两套清单上标出改变的数量。'};
  const priority=Object.keys(mistakes).sort((a,b)=>mistakes[b]-mistakes[a])[0];
  if(priority)add(section,'b','','礼包讲评　'+tips[priority]);
  const keys=combined.flatMap(x=>Object.values(x.d.skills).filter(s=>s.status<4));
  const frequent=labels.slice().sort((a,b)=>keys.filter(x=>x.type===b).length-keys.filter(x=>x.type===a).length)[0];
  if(keys.length)add(section,'p','','待练项目最多的是求'+TYPE_NAMES[frequent]+'。'+hintOf[frequent]+' 请先口头解释，再换商品独立做。');
  const line=add(section,'div','answerRow');
  action(line,keys.length?'生成求'+TYPE_NAMES[frequent]+'变式':'生成新委托',()=>studio(frequent),'makeNew');
  action(line,'全班一题三变',()=>modelRoom('three'),'compare13','ghost12');
  action(line,'进入伴手礼挑战',giftRoom,'challenge13','ghost12');
  add(section,'h3','','个人练习 · 单独统计');
  add(section,'p','sub12','已有 '+individual.length+' 个匿名个人档案。上方七组统计与小组 CSV 仅含合作模式。');
  for(const {g,d} of individual){
    const row=add(section,'div','skill');add(row,'strong','',profileName(g)+'　待练 '+Object.values(d.skills).filter(s=>s.status<4).length+' 项');
    action(row,'查看个人报告',()=>{selectGroup(g);reportRoom()},'individual'+g,'mini');
  }
}
function reportRoom(){
  goRoom(state.group.length===1?'小组学习报告':'个人学习报告');
  const all=db.records.filter(r=>r.events.length),lesson23=roots23(db).filter(r=>r.events.length||r.end),done=lesson23.filter(r=>r.end),tracks=lesson23.map(r=>trace23(db,r)),mistakes=tracks.filter(x=>x.orig.length);
  add(bodyLesson,'p','sub12','第 '+db.round+' 轮 · 接待原题。同类题单独统计，训练营和早先的接待不计入本轮。');
  const stats=add(bodyLesson,'div','metrics');
  for(const [name,num] of [['已接待',done.length+' 位'],['出错原题',mistakes.length+' 题'],['待订正',mistakes.filter(x=>!x.fixed).length+' 题'],['已订正',mistakes.filter(x=>x.fixed).length+' 题']]){
    const c=add(stats,'div','');add(c,'b','',num);add(c,'span','',name);
  }
  const content=add(bodyLesson,'div','paper12');
  add(content,'small','eyebrow',profileName(state.group)+'　·　'+new Date().toLocaleDateString('zh-CN'));
  const speakCount=tracks.filter(x=>x.speak.at(-1)?.stars>=2).length, finished=tracks.filter(x=>x.tried.some(t=>t.end)).length;
  add(content,'h3','','同类挑战与表达');
  add(content,'p','',finished?'独立通过 '+tracks.filter(x=>x.won).length+' / '+finished+' 题。':'还没有完成同类挑战。');
  add(content,'p','','原题听评通过 '+speakCount+' 题，其中补讲通过 '+lesson23.filter(speechGain23).length+' 题。');
  add(content,'h3','','三种数量关系');
  for(const t of labels){
    const attempts=done.filter(r=>r.q.type===t);
    const straight=attempts.filter(r=>!errors(r).length);
    add(content,'p','','求'+TYPE_NAMES[t]+'　已完成 '+attempts.length+' 题，前四步首次正确 '+straight.length+' 题。');
  }
  for(const x of mistakes)add(content,'p',x.fixed?'hit':'miss',x.r.q.customer+' · '+x.orig.map(k=>chapterNames[k]).join('、')+'　'+(x.fixed?'已订正 · '+x.label:'待订正'));
  add(content,'small','eyebrow','以下为本档案的累计记录');
  add(content,'h3','','我的伴手礼');
  const prev=db.giftHistory?.at(-1);
  if(prev){
    prev.plans.forEach((a,i)=>add(content,'p','','方案'+(i+1)+'　'+listGift(a.qty)+'，共 '+a.total+' 元。'));
    add(content,'p','',prev.reason);
  }else add(content,'p','sub12','还没有完成两轮搭配和答辩。');
  const prompts=add(content,'div','answerRow');
  action(prompts,'查看成长卡',goCoach,'coach');
  action(prompts,'打印或保存为 PDF',()=>window.print(),'print','ghost12');
  action(prompts,'导出全部轮次和训练营 CSV',()=>exportRows([{g:state.group,recs:all}]),'csv13','ghost12').disabled=!all.length;
  if(window.isClassPad19){add(content,'small','','本节课堂由教师电脑汇总，平板只查看本组记录。');return}const handoff=add(bodyLesson,'section','paper12 wide12 transfer13');
  add(handoff,'h3','','带到另一台设备继续');
  add(handoff,'p','sub12','将当前档案保存为进度文件，在另一台设备的第24版选择同一编号后读入。仅保存匿名进度，不含配音和图片。导入会先核对编号和版本。');
  action(handoff,'保存进度文件',saveFile13,'saveFile');
  const input=add(handoff,'input','');input.type='file';input.accept='.json';input.hidden=true;input.id='loadFile13';
  action(handoff,'读入进度文件',()=>input.click(),'loadFile','ghost12');
  const msg=add(handoff,'div','');
  input.onchange=async()=>{
    const f=input.files[0];if(!f)return;
    msg.replaceChildren();
    try{
      if(f.size>4000000)throw Error('文件过大。');
      const snapshot=await parseProgress(await f.text());
      if(!msg.isConnected)return;
      add(msg,'p','','将读入 '+profileName(snapshot.g)+' 的 '+snapshot.data.records.length+' 条记录，保存时间 '+new Date(snapshot.time).toLocaleString('zh-CN')+'。');
      const old=!!(db.records.length||db.lesson);
      if(old)add(msg,'b','','当前有学习进度，确认后会替换。请先保存旧进度文件。');
      action(msg,old?'确认替换当前档案':'确认读入',()=>{
        if(snapshot.g!==state.group)return;
        db=snapshot.data;migrate17(db);state.served=new Set(db.served);state.sceneId=db.scene;saveRound();selectGroup(state.group);
        reportRoom();add(bodyLesson,'p','note12 right12','进度已读入，回首页继续。');
      },'applyFile');
    }catch(e){message(msg,e.message.startsWith('请选择')?e.message:'无法读入。请使用本游戏保存的完整第13至18版进度文件。')}
    finally{input.value=''}
  };
}


// 检测传输损坏。校验值不作身份认证，文件只携带学习数据。
function fingerprint(s){
  let h=2166136261;
  for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);
  return (h>>>0).toString(16);
}
function snapshot13(){
  const obj={version:'湘西数学24',g:state.group,time:Date.now(),data:db};
  return JSON.stringify({obj,check:fingerprint(JSON.stringify(obj))});
}
function saveFile13(){
  const url=URL.createObjectURL(new Blob([snapshot13()],{type:'application/json'})), link=add(document.body,'a','');
  link.download='湘西超市24_'+state.group+'_'+Date.now()+'.json';link.href=url;link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);
}
function parseProgress(raw){
  const fail=()=>{throw Error('无效的进度')};
  const {obj,check}=JSON.parse(raw,(key,v)=>{if(['__proto__','prototype','constructor'].includes(key))fail();return v});
  if(!['湘西数学13','湘西数学14','湘西数学15','湘西数学16','湘西数学17','湘西数学18','湘西数学19','湘西数学20','湘西数学21','湘西数学22','湘西数学23','湘西数学24'].includes(obj.version)||!(/^[A-G][1-4]?$/.test(obj.g))||check!==fingerprint(JSON.stringify(obj)))fail();
  if(obj.g!==state.group)throw Error('请选择 '+profileName(obj.g)+' 再导入。');
  const d=obj.data;
  if(!Object.hasOwn(SCENES,d.scene)||!Array.isArray(d.records)||d.serial!==d.records.length||!Array.isArray(d.seen)||!d.served.every(id=>GUESTS.some(g=>g.id===id)))fail();
  if(d.pending!==null&&!d.records.some(r=>r.id===d.pending&&!r.end&&r.step>=1&&r.step<=5))fail();
  for(const [i,r] of d.records.entries()){
    if(r.id!==i+1||!Object.hasOwn(kinds,r.kind)||!labels.includes(r.q.type)||!Number.isInteger(r.q.quantity)||r.q.quantity<1||!Number.isInteger(r.q.unitPrice)||r.q.unitPrice<1)fail();
    if(r.q.image&&r.q.image!=='assets/yue/honey.webp'&&!QUESTION_BANK.questions.some(q=>q.image===r.q.image)&&!stock13.some(x=>x.img===r.q.image))fail();
    if(r.guestId&&!GUESTS.some(g=>g.id===r.guestId))fail();
    if(!Array.isArray(r.events)||r.events.some(e=>!titles[e.step]||e.issue&&!Object.hasOwn(issues,e.issue)))fail();
  }
  for(const [k,x] of Object.entries(d.skills)){
    if(k!==x.key||!Object.hasOwn(issues,x.issue)||!labels.includes(x.type)||!d.records[x.origin-1]||!(x.status>=0&&x.status<=4))fail();
  }
  if(d.lesson?.gift&&!d.lesson.gift.plans.every(p=>p.qty.length===5&&p.qty.every(n=>Number.isInteger(n)&&n>=0&&n<=25)))fail();
  if(obj.version==='湘西数学13'&&d.lesson){d.lesson13=d.lesson;delete d.lesson}
  return obj;
}
$('report13').onclick=reportRoom;
$('gift13').onclick=giftRoom;
$('observe13').onclick=observation;
$('studio13').onclick=()=>studio();
$('voice13').onclick=voiceRoom;
selectGroup('A');