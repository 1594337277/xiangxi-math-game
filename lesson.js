'use strict';
// 教学活动与五步接待共用分组、作答记录和错因队列。
const room=$('room'), bodyLesson=$('lessonBody');
const groupIds=Array.from('ABCDEFG');
const labels=['total','unit','quantity'];
const hintOf={total:'每一份都一样，合起来是多少？',unit:'一共的钱平均分成几份？每一份是多少钱？',quantity:'总钱数里能取出几个这样的单价？'};
const promptOf={total:'这笔生意一共多少钱？',unit:'平均每件商品多少钱？',quantity:'一共买了多少件商品？'};
const rubricLabels={given:'说清两个已知条件',relation:'指出所求量和数量关系',reason:'解释为什么这样算',reply:'带上单位回答顾客'};
function updateLanding(){
  $('classGroup').textContent=profileName(state.group);
  $('landingStatus').textContent=activeSkills().length?'待巩固 '+activeSkills().length+' 项':'已完成 '+db.records.filter(r=>r.end).length+' 题次';
  const deep=settings.deep!==false;
  $('teach').setAttribute('aria-pressed',String(deep));$('classic').setAttribute('aria-pressed',String(!deep));
  $('modeNote').textContent=deep?'可画图，自己回验，讲给同伴听。':'沿用第11版五步接待和专项练习。';
  if(pending())$('modeNote').textContent+=' 未完成的任务沿用原模式。';
  for(const b of document.querySelectorAll('.door')){
    const kind=b.dataset.room;
    b.querySelector('i').textContent=db.lesson?.[kind]?.finished?'✓':'›';
  }
}
$('teach').onclick=()=>{settings.deep=true;saveSettings();updateLanding()};
$('classic').onclick=()=>{settings.deep=false;saveSettings();updateLanding()};
const add=(node,t,c,text)=>node.appendChild(el(t,c,text));
function action(node,text,fn,key='',cls='lessonBtn'){
  const b=button(text,fn,cls);if(key)b.dataset.action=key;node.append(b);return b;
}
function field(node,id,label,placeholder='？'){
  const input=add(node,'input','amount');
  input.id=id;input.maxLength=6;input.inputMode='numeric';input.placeholder=placeholder;
  input.autocomplete='off';input.setAttribute('aria-label',label);return input;
}
const value=inp=>/^\d+$/.test(inp.value.trim())?Number(inp.value.trim()):null;
function message(node,text,success=false){
  node.className='note12 '+(success?'right12':'wrong12');node.textContent=text;
  node.setAttribute('role','status');
  if(node.getBoundingClientRect().bottom>innerHeight-8)node.scrollIntoView({block:'nearest'});
}
function makeChoices(node,list,fn,cls='chip12'){
  const line=add(node,'div','answerRow');
  for(const obj of shuffle(list.slice()))action(line,obj[1],()=>fn(obj[0],obj[1]),obj[0],cls);
  return line;
}
function goRoom(title,teacher=false){
  stopVoice(); $('roomTitle').textContent=title;
  $('lessonMeta').textContent=teacher?'教师用 · 本机汇总':'湘西特产超市　/　'+profileName(state.group);
  if(!room.open)room.showModal();bodyLesson.replaceChildren();room.scrollTop=0;
}
room.onclose=()=>{if(room.open)return;if(!task)stopVoice();bodyLesson.replaceChildren();updateLanding()};
$('homeLesson').onclick=()=>room.close();
function goCoach(){room.close();openAiPanel()}
function nextBox(node,name,fn){
  const row=add(node,'div','answerRow');
  action(row,name,fn,'next');action(row,'看本组成长卡',goCoach,'coach','ghost12');
}
function getLesson(k){
  db.lesson??={};
  return db.lesson[k]??={ids:{},current:0,finished:false};
}
function newSet(k,run){delete db.lesson[k];saveRound();run()}
function activityRecord(k,i,q){
  const l=getLesson(k);
  if(l.ids[i])return record(l.ids[i]);
  const r={id:++db.serial,q,kind:k,events:[],start:Date.now(),round:db.round};
  db.records.push(r);l.ids[i]=r.id;saveRound();return r;
}
function finishActivity(r){
  r.end=Date.now();r.clean=!errors(r).length;
  for(const e of errors(r)){
    const s=db.skills[keyOf(r.q,e.issue)];
    if(s&&s.status===0&&s.last===r.id)s.status=1;
  }
  saveRound();
}
function trouble(r,step,choice,issue,box,tip){
  const text=tip||predict(r.q,issue);
  recordEvent(r,step,choice,issue,text);message(box,text);playBad();
}
function relationIssue(q,t){
  return q.type==='total'?'forward':t!=='total'?'swapped':q.type==='unit'?'inverseP':'inverseN';
}
function goods(product,unit,unitPrice,quantity,type){
  return {product,unit,unitPrice,quantity,type,text:product+' · '+promptOf[type]};
}
function resultUnit(q){return q.type==='quantity'?q.unit:'元'}
function equation(q){
  const exp=calcExpect(q);
  return exp.nums.join(' '+exp.op+' ')+' = '+exp.res+'（'+resultUnit(q)+'）';
}
// 线段图中求份数时只显示已放入的份，求单价时只给总长和等份数。
function drawBars(host,q,number,show=false){
  const {type:t,unitPrice:p,quantity:n,unit:u}=q,total=p*n;
  const quantity=t==='quantity'&&!show,unit=t==='unit'&&!show;
  const count=show?n:number;
  const cap=quantity?n:Math.max(count,1);
  host.replaceChildren();
  const tag=add(host,'div','barMeta');
  add(tag,'span','',unit?'每'+u+' ？元':'每'+u+' '+p+' 元');
  add(tag,'span','',quantity?'已放 '+count+' '+u:unit?'已分 '+count+' 份':'已画 '+count+' 份');
  const line=add(host,'div','barLine');line.style.gridTemplateColumns='repeat('+cap+',minmax(0,1fr))';
  for(let i=0;i<count;i++)add(line,'span','piece12',unit?'？':String(p));
  add(host,'div','bracket',t==='total'&&!show?'合起来 ？元':'合起来 '+total+' 元');
  if(!count)line.setAttribute('aria-label','等待画图');
  if(quantity&&count<n)add(host,'div','barRemain','还剩 '+(total-count*p)+' 元可分。');
  if(show)add(host,'p','modelAnswer',equation(q));
}
function builder(host,r,done,assisted=false){
  const q=r.q,t=q.type,unit=t==='unit',qty=t==='quantity';
  const block=add(host,'section','builder');
  add(block,'strong','',unit?'把全部钱平均分':qty?'每次取出一份钱':'用相同的份拼出总数');
  add(block,'p','sub12',unit?'一件商品对应一份。要把总价平均分成几份？':
    qty?'每买一'+q.unit+'要用'+q.unitPrice+'元。能放几份？':'每一段表示一'+q.unit+'的价钱。要画几段？');
  const graph=add(block,'div','graph12'), row=add(block,'div','answerRow');
  let count=r.pieces||0;
  const update=()=>{r.pieces=count;drawBars(graph,q,count);saveRound()};
  const tag=add(block,'div','');
  action(row,unit?'－ 少分一份':'－ 去掉一份',()=>{count=Math.max(0,count-1);tag.replaceChildren();update()},'minus','ghost12');
  action(row,unit?'＋ 多分一份':'＋ 加一份',()=>{
    if(qty&&count>=q.quantity)return message(tag,'这些钱已经分完了。数一数放了几份。');
    if(count>=10)return message(tag,'先看看题中的数量，再调整份数。');
    count++;tag.replaceChildren();update();
  },'plus','ghost12');
  action(row,'确认图示',()=>{
    if(count!==q.quantity)return trouble(r,2,'画了'+count+'份','segments',tag,qty?'总价还没有分完，再试着加一份。':'看看小票上买了几件，每件对应一份。');
    if(assisted)r.barHelp=true;
    recordEvent(r,2,'线段图确认 '+count+' 份');done();
  },'confirmBar');
  update();
}
function addBarTool(){
  const wrap=add(stepArea,'div','');
  if(task.diagram){
    drawBars(wrap,task.q,task.q.quantity);return;
  }
  action(wrap,'画一画线段图',()=>{
    task.barHelp=true;wrap.replaceChildren();
    builder(wrap,task,()=>{task.diagram=true;saveRound();renderStep()},true);
  },'draw','ghost12');
}
// 五步接待，计算完成后由学生选择回验关系并补全结果。
function reverseCheck(){
  const q=task.q,{unitPrice:p,quantity:n}=q,T=p*n;
  add(stepArea,'p','step-title','第3步 · 用结果还原已知条件');
  add(stepArea,'p','sub12','刚才算出 '+task.calculated+'。选一种回验方法，再独立填数。');
  const options=q.type==='total'?[['p',T+' ÷ '+n,p],['n',T+' ÷ '+p,n],['bad',T+' × '+n,null]]:
    [['total',p+' × '+n,T],['bad',p+' ＋ '+n,null],['bad2',p+' − '+n,null]];
  const line=el('div','answerRow');
  makeChoices(stepArea,options,(key,text)=>{
    const selected=options.find(x=>x[0]===key);
    line.replaceChildren();
    if(selected[2]==null)return incorrect('选择回验 '+text,'verify');
    fb('','');add(line,'strong','',text+' = ');
    const inp=field(line,'reverseValue','回验结果');
    action(line,'核对',()=>{
      if(value(inp)===null)return fb('先写下你的计算结果。','hint');
      if(value(inp)!==selected[2])return incorrect('回验 '+text+' = '+value(inp),'verify');
      advance('回验 '+text+' = '+value(inp));
    },'verifyNow');
  });
  stepArea.append(line);
}
function unitMeaning(){
  const q=task.q,{unit:u}=q;
  add(stepArea,'p','step-title','第4步 · 这个数表示什么？');
  const z=correctAnswer(q);
  makeChoices(stepArea,[['unit','平均每'+u+'要 '+z+' 元'],['total','这批商品一共花了 '+z+' 元'],['quantity','一共购买了 '+z+' '+u]],(k,t)=>{
    if(k!==q.type)return incorrect('单位含义选了“'+t+'”',k==='quantity'||q.type==='quantity'?'currency':'meaning');
    advance('答语用'+task.chosenUnit+'，'+t);
  });
}
function rubric(){
  const r=task;
  add(stepArea,'p','step-title','第5步 · 讲给同伴听');
  add(stepArea,'p','sub12','请先完整说一遍，再由听者逐项勾选。没讲清的部分可以再讲一次。');
  const row=add(stepArea,'div','answerRow');
  const who=add(row,'select','assessor');who.setAttribute('aria-label','谁来评价');
  for(const x of ['同伴评价','教师评价','自我评价'])add(who,'option','',x);
  who.value=r.assessor||'同伴评价';who.onchange=()=>{r.assessor=who.value;saveRound()};
  r.checks??={};
  const box=add(stepArea,'div','rubric12');
  for(const [key,title] of Object.entries(rubricLabels)){
    const label=add(box,'label','');const cb=add(label,'input','');cb.type='checkbox';cb.checked=!!r.checks[key];cb.dataset.mark=key;
    cb.onchange=()=>{r.checks[key]=cb.checked;saveRound()};
    add(label,'span','',title);
  }
  action(stepArea,'提交评价',()=>{
    const left=Object.keys(rubricLabels).filter(k=>!r.checks[k]);r.assessor=who.value;
    r.reviews??=[];r.reviews.push({by:who.value,missing:left});
    if(left.length){
      for(const k of left)incorrect(who.value+' · 需补充“'+rubricLabels[k]+'”',k);
      return fb('再讲一次，补充'+left.map(k=>rubricLabels[k]).join('、')+'。','bad');
    }
    advance(who.value+' · 四项已确认');
  },'submitReview');
}
issues.structure=['三量关系归纳','遮住不同的量后，分别说说每一份、份数和总数。'];
issues.segments=['图示份数','先说一段代表什么，再核对要分几份或放几份。'];
issues.meaning=['单价和总价的单位含义','同样用元，每件花的钱和全部花的钱有什么区别？'];


// 信息筛选。标价、净含量、库存是模拟课堂信息。
const reads=[
  {q:goods('丹青泡椒','罐',18,4,'total'),story:'我买了 4 罐丹青泡椒，一共要花多少钱？',photo:'assets/products/danqing-pickled-pepper.webp',
   cards:[['单价','每罐 18 元','price'],['数量','买 4 罐','count'],['无关','每罐净含量 500 克','other'],['无关','货架上有 12 罐','other']]},
  {q:goods('古丈毛尖','盒',70,5,'quantity'),story:'我有 350 元，全部用来买古丈毛尖，正好能买几盒？',photo:'assets/products/xiangxi-tea.webp',
   cards:[['单价','每盒 70 元','price'],['总价','全部花完 350 元','money'],['无关','每盒净含量 100 克','other'],['无关','超市 9 点开门','other']]},
  {q:goods('凤凰姜糖','袋',9,3,'unit'),story:'我买 3 袋姜糖，付了 30 元，找回 3 元。平均每袋多少钱？',photo:'assets/products/fenghuang-ginger-candy.webp',
   cards:[['数量','购买 3 袋','count'],['总价','实际花费 27 元','money'],['过程','付给收银员 30 元','money'],['过程','找回 3 元','money'],['无关','一箱装 24 袋','other']]}
];
function readRoom(){
  goRoom('读懂商品信息');const l=getLesson('read');
  if(l.finished){
    add(bodyLesson,'h3','','三份委托都整理好了');
    add(bodyLesson,'p','','净含量描述一件商品有多重，单价描述这一件要多少钱。找零时，要先算出买商品实际花了多少钱。');
    nextBox(bodyLesson,'修复小票',()=>modelRoom('ticket'));
    action(bodyLesson,'再分一次',()=>newSet('read',readRoom),'repeat','plain');return;
  }
  const i=l.current,o=reads[i],r=activityRecord('read',i,o.q);
  const split=add(bodyLesson,'div','split12');
  const card=add(split,'section','paper12');
  add(card,'small','eyebrow','游客委托　'+(i+1)+' / 3');
  add(card,'h3','',o.story);
  const pic=add(card,'img','goodsPic');pic.src=o.photo;pic.alt=o.q.product;
  add(card,'p','sub12','课堂模拟标签 · 价格、重量及库存仅供练习');
  const right=add(split,'section','paper12');
  if(i===2&&!r.actual){
    add(right,'h3','','哪一个数才是总价？');
    const line=add(right,'div','answerRow');
    const amt=field(line,'spent','实付金额');add(line,'span','','元');
    const msg=add(right,'div','');
    action(line,'确认',()=>{
      if(value(amt)===null)return message(msg,'先算一算，再填写。');
      if(value(amt)!==27)return trouble(r,1,'总价 '+amt.value+'元','money',msg);
      r.actual=true;recordEvent(r,1,'实际花费 27 元');readRoom();
    },'spent');return;
  }
  add(right,'h3','','把信息放到合适的栏目');
  add(right,'p','sub12',i===2?'已用来算总价的信息选“中间条件”。':'按题目要解决的问题判断，暂时用不上的选“无关”。');
  r.placed??={};r.order??=shuffle(o.cards.map((_,j)=>j));saveRound();
  const bank=add(right,'div','answerRow'),bins=add(right,'div','bins'),msg=add(right,'div','');
  const values=['单价','数量','总价',...(i===2?['过程']:[]),'无关'];
  let selected=null;
  function place(j,k){
    if(j===null||!o.cards[j]||r.placed[j])return message(msg,'先点上方一条信息，再点下面的栏目。');
    const [match,t,issue]=o.cards[j];
    if(match!==k)return trouble(r,1,t+' → '+k,issue,msg,match==='过程'?'它帮助你算出实付金额，下一步直接用的是实付金额。':match==='无关'?'去掉这条信息，还能回答问题吗？':'这句话讲的是每件多少钱、买了几件，还是一共花了多少钱？');
    r.placed[j]=k;recordEvent(r,1,t+' → '+k);readRoom();
  }
  for(const j of r.order)if(!r.placed[j]){
    const b=action(bank,o.cards[j][1],()=>{
      selected=j;for(const z of bank.children)z.setAttribute('aria-pressed',String(z===b));
      message(msg,'选好了。再点下方的栏目。',true);
    },'fact'+j,'chip12');
    b.draggable=true;b.ondragstart=e=>{selected=j;e.dataTransfer.setData('text/plain',String(j))};
  }
  for(const k of values){
    const b=action(bins,k==='过程'?'中间条件':k,()=>place(selected,k),k,'bin12');
    b.ondragover=e=>e.preventDefault();b.ondrop=e=>{e.preventDefault();place(selected,k)};
    const pieces=Object.keys(r.placed).filter(j=>r.placed[j]===k);
    for(const j of pieces)add(b,'span','',o.cards[j][1]);
    if(!pieces.length)add(b,'span','','待判断');
  }
  if(!bank.children.length){
    add(right,'strong','','客人要求的是哪一个量？');
    makeChoices(right,labels.map(t=>[t,TYPE_NAMES[t]]),(t,label)=>{
      if(t!==o.q.type)return trouble(r,1,'所求量 '+label,'target',msg);
      recordEvent(r,1,'求'+label);finishActivity(r);l.current++;l.finished=l.current===reads.length;saveRound();readRoom();
    });
  }
}
const tickets=[
  goods('凤凰姜糖','袋',9,3,'total'),goods('湘西糍粑','个',2,4,'unit'),
  goods('永顺莓茶','盒',25,3,'quantity'),goods('猕猴桃','千克',10,3,'quantity')];
const totalTicket=tickets.reduce((sum,q)=>sum+q.quantity*q.unitPrice,0);
const triples=[goods('丹青泡椒','罐',18,5),goods('古丈毛尖','盒',70,5),goods('凤凰姜糖','袋',9,4)];
function modelRoom(k){
  const three=k==='three', l=getLesson(k);
  goRoom(three?'一题三变':'修复破损小票');
  const all=three?labels.map(type=>({...triples[l.set||0],type})):tickets;
  const split=add(bodyLesson,'div','split12'),ticket=add(split,'section','receipt12');
  add(ticket,'small','eyebrow',three?'对照练习  /  同一笔生意':'湘西特产超市  /  购物凭证');
  add(ticket,'h3','',three?all[0].product+' · 轮流遮住一个量':'王爷爷的小票');
  if(three){
    const line=add(ticket,'div','answerRow');
    triples.forEach((x,j)=>{
      const b=action(line,x.product,()=>{l.set=j;l.current=0;l.revisit=false;saveRound();modelRoom(k)},'set'+j,'small12');
      b.classList.toggle('on',j===(l.set||0));
    });
  }
  const id=i=>(three?(l.set||0)+'-':'')+i;
  const get=i=>record(l.ids[id(i)]);
  const table=add(ticket,'table','grid12');
  const th=add(table,'tr','');
  for(const h of [three?'问题':'品名','单价','数量','总价'])add(th,'th','',h);
  all.forEach((q,i)=>{
    const tr=add(table,'tr',l.current===i?'current12':'');
    const completed=get(i)?.end;
    add(tr,'td','',three?'第'+(i+1)+'问':q.product);
    for(const [t,text] of [['unit',q.unitPrice+'元/'+q.unit],['quantity',q.quantity+q.unit],['total',q.unitPrice*q.quantity+'元']]){
      const td=add(tr,'td','');
      if(t===q.type){
        const b=action(td,completed?text:'？',()=>{l.current=i;l.revisit=!!completed;saveRound();modelRoom(k)},'row'+i,'mask12'+(completed?' repaired':''));
        b.setAttribute('aria-label','第'+(i+1)+'行，'+(completed?'查看':'补全')+TYPE_NAMES[t]);
        b.disabled=!three&&i===3&&!all.slice(0,3).every((_,j)=>get(j)?.end);
      }else if(i===3&&t==='total'&&!completed&&!get(i)?.subtotal)add(td,'span','','遮挡');
      else td.textContent=text;
    }
  });
  if(!three)add(ticket,'h3','receiptSum','合计　'+totalTicket+' 元');
  add(ticket,'p','sub12',three?'每一行都在问同一笔买卖。点问号切换未知量。':'先补好前三行，再由整张小票的合计倒推最后一行。');
  const right=add(split,'section','paper12');
  const i=l.current,q=all[i];
  if(all.every((_,j)=>get(j)?.end)&&!l.revisit){
    compare(right,three,l,all,get);return;
  }
  const r=activityRecord(k,id(i),q);const again=()=>modelRoom(k);
  add(right,'small','eyebrow',q.product+'　·　第 '+(i+1)+' / '+all.length+' 题');
  add(right,'h3','',q.type==='unit'?'每'+q.unit+'多少钱？':q.type==='quantity'?'买了多少'+q.unit+'？':'一共花多少元？');
  if(r.end){
    drawBars(right,q,q.quantity,true);
    const j=all.findIndex((_,index)=>!get(index)?.end);
    action(right,j<0?'回到小结':'继续解题',()=>{l.current=j<0?0:j;l.revisit=false;saveRound();again()},'next');return;
  }
  const msg=el('div','');
  if(i===3&&!r.subtotal){
    add(right,'p','','数量和总价都看不清了，先算一算猕猴桃这一行花了多少钱。');
    const row=add(right,'div','answerRow'),inp=field(row,'fruit','猕猴桃的小计');
    add(row,'span','','元');
    action(row,'补回小计',()=>{
      if(value(inp)===null)return message(msg,'请填入小计金额。');
      if(value(inp)!==30)return trouble(r,1,'小计 '+inp.value,'money',msg,'合计包括四种商品。先扣除前三行的金额。');
      r.subtotal=true;recordEvent(r,1,'140－27－8－75＝30 元');again();
    },'subtotal');right.append(msg);return;
  }
  if(!r.diagram){
    builder(right,r,()=>{r.diagram=true;saveRound();again()});return;
  }
  drawBars(right,q,q.quantity);
  if(!r.rel){
    add(right,'p','','选出能直接求出未知量的关系式。');
    makeChoices(right,RELATIONS.map(x=>[x.type,x.text]),(t,text)=>{
      if(t!==q.type)return trouble(r,2,text,relationIssue(q,t),msg,hintOf[q.type]);
      r.rel=true;recordEvent(r,2,text);again();
    });
  }else{
    add(right,'p','',RELATIONS.find(x=>x.type===q.type).text);
    const {nums,op,res}=calcExpect(q);
    const row=add(right,'div','answerRow');
    const check=r.answer;
    const lhs=check?(q.type==='total'?res+' ÷ '+q.quantity:q.unitPrice+' × '+q.quantity):nums.join(' '+op+' ');
    const goal=check?(q.type==='total'?q.unitPrice:q.unitPrice*q.quantity):res;
    add(row,'b','',(check?'回验　':'')+lhs+' = ');
    const inp=field(row,'modelValue','算式结果');
    add(row,'span','',check?'元':resultUnit(q));
    action(row,check?'核对小票':'算好了',()=>{
      if(value(inp)===null)return message(msg,'写下自己的答案再提交。');
      if(value(inp)!==goal)return trouble(r,3,lhs+'＝'+inp.value,check?'verify':'arithmetic',msg);
      recordEvent(r,3,(check?'回验 ':'')+lhs+'＝'+goal);
      if(!check){r.answer=true;saveRound();again();return}
      finishActivity(r);
      const j=all.findIndex((_,index)=>!get(index)?.end);if(j>=0)l.current=j;
      saveRound();again();
    },'modelSubmit');
  }
  right.append(msg);
}
function compare(node,three,l,all,get){
  if(!three){
    l.finished=true;saveRound();
    add(node,'h3','','四行都补好了');
    for(const q of all)add(node,'p','modelAnswer',q.product+'　'+equation(q));
    add(node,'p','','最后一行先用 140－27－8－75 算出 30 元，再用 30÷10 得到 3 千克。');
    nextBox(node,'试试一题三变',()=>modelRoom('three'));
    action(node,'重新修复',()=>newSet('ticket',()=>modelRoom('ticket')),'repeat','plain');return;
  }
  add(node,'h3','','三个数相同，为什么算式不同？');
  all.forEach(q=>add(node,'p','modelAnswer','求'+TYPE_NAMES[q.type]+'　'+equation(q)));
  const set=l.set||0;l.compared??={};
  if(l.compared[set]){
    add(node,'p','','每份数 × 份数 = 总数。知道总数和其中一个量，就能用除法求另一个量。');
    nextBox(node,'去超市接待',()=>{room.close();startShopping()});
    action(node,'再练这一组',()=>{for(let j=0;j<3;j++)delete l.ids[set+'-'+j];delete l.compared[set];l.current=0;l.finished=Object.keys(l.compared).length>0;saveRound();modelRoom('three')},'repeat','plain');
    return;
  }
  const box=el('div','');
  makeChoices(node,[['same','都用同一条乘法关系，未知量的位置变了'],['wrong','只要看见“一共”就乘'],['more','大数在前就一定用除法']],(key,text)=>{
    const r=get(2);
    if(key!=='same'){
      r.clean=false;return trouble(r,2,text,'structure',box,'对照后两行，说说除数各表示什么。');
    }
    l.finished=true;l.compared[set]=true;recordEvent(r,2,text);finishActivity(r);modelRoom('three');
  });
  node.append(box);
}


// 看板按组计数，组内多人共用设备时不推算个人成绩。
function groupSnapshot(g){
  if(g===state.group)return db;
  const k='xx13.group.'+g;
  try{return memory[k]||JSON.parse(localStorage.getItem(k))||fresh()}catch{return fresh()}
}
function board(){
  goRoom('教师学情看板',true);
  const data=groupIds.map(g=>{
    const d=groupSnapshot(g),recs=d.records.filter(r=>r.events.length);
    const skills=Object.values(d.skills);
    return {g,d,recs,done:recs.filter(r=>r.end),open:skills.filter(s=>s.status<4),passed:skills.filter(s=>s.status===4)};
  });
  const count=(test)=>data.filter(test).length;
  const all=data.flatMap(x=>x.recs);
  add(bodyLesson,'p','sub12','当前浏览器 · 累计记录。每个字母代表一个小组，组数不能换算为学生人数。');
  action(bodyLesson,'导出本机七组作答记录（CSV）',()=>exportRows(data),'export','ghost12').disabled=!all.length;
  const metrics=add(bodyLesson,'div','metrics');
  for(const [t,n] of [['已有作答的小组',count(x=>x.recs.length)+'/7'],['已完成题次',all.filter(r=>r.end).length],['有待练项目的小组',count(x=>x.open.length)],['已通过迁移的项目',data.reduce((n,x)=>n+x.passed.length,0)]]){
    const col=add(metrics,'div','');add(col,'b','',n);add(col,'span','',t);
  }
  const split=add(bodyLesson,'div','split12');
  const bars=add(split,'section','paper12');
  add(bars,'h3','','哪个环节还需要帮助？');
  const stepCounts=titles.map((t,i)=>count(x=>x.open.some(s=>s.step===i)));
  for(let i=1;i<6;i++){
    const line=add(bars,'div','statLine');
    add(line,'b','',titles[i]);const bar=add(line,'div','');
    const fill=add(bar,'span','');fill.style.width=(100*stepCounts[i]/7)+'%';add(line,'span','',stepCounts[i]+' 组');
  }
  const countByKey={};
  for(const x of data)for(const s of x.open)(countByKey[s.key]??=[]).push(x.g);
  const top=Object.keys(countByKey).sort((a,b)=>countByKey[b].length-countByKey[a].length)[0];
  const advice=add(split,'section','paper12');
  add(advice,'small','eyebrow','下一次课堂追问');
  if(top){
    const s=data.find(x=>x.open.some(o=>o.key===top)).d.skills[top];
    add(advice,'h3','',nameSkill(s)+'　'+countByKey[top].join('、')+' 组');
    add(advice,'p','',issues[s.issue][1]);
    add(advice,'p','sub12',['','请孩子圈出每份、份数和总数，看看哪一项暂时用不上。','请用相同的三个数轮流遮住一个量，再说说为什么换了算法。','请把结果带回原条件，和同伴交换算式检查。','请把答案写回小票，说说这个数该在哪一栏。','请同伴按照四项标准重新听一遍，指出补充了哪一句。'][s.step]);
    action(advice,'查看该组与对应练习',()=>{room.close();selectGroup(countByKey[top][0]);openAiPanel()},'advise');
  }else add(advice,'p','',all.length?'目前没有待练项目。可以请小组换一种商品，再独立说明数量关系。':'各组先完成一项活动，再回来查看记录。');
  teacherNotes(data);
  const paper=add(bodyLesson,'section','paper12 wide12');
  add(paper,'h3','','分组查看作答与修正');
  add(paper,'p','sub12','反馈或提示后的完成与独立完成分开统计。点组名查看作答详情，进入该组可安排专项练习。');
  for(const x of data){
    const det=add(paper,'details','record');
    const assisted=x.done.filter(r=>!r.clean||r.barHelp||r.kind==='support').length;
    add(det,'summary','',x.g+' 组　'+(x.recs.length?'完成 '+x.done.length+' 题次 · 待练 '+x.open.length+' 项 · 迁移通过 '+x.passed.length+' 项':'暂无作答'));
    if(x.recs.length){
      add(det,'p','','完成记录中，未触发错误或额外提示 '+(x.done.length-assisted)+' 题次，纠错、借图或使用提示题 '+assisted+' 题次。');
      for(const s of x.open)add(det,'p','miss',nameSkill(s)+' · '+stages[s.status]);
      for(const s of x.passed)add(det,'p','hit',nameSkill(s)+' · 已通过');
      const evaluated=x.recs.filter(r=>r.reviews?.length);
      if(evaluated.length){
        add(det,'strong','','表达评价 · 首次还需补充的题次');
        for(const [key,title] of Object.entries(rubricLabels))add(det,'div','',title+'　'+evaluated.filter(r=>r.reviews[0].missing.includes(key)).length+' / '+evaluated.length);
      }
      action(det,'进入 '+x.g+' 组成长卡',()=>{room.close();selectGroup(x.g);openAiPanel()},'inspect'+x.g);
    }
  }
}
$('board').onclick=board;
document.querySelectorAll('.door').forEach(b=>b.onclick=()=>b.dataset.room==='read'?readRoom():modelRoom(b.dataset.room));
// 初始化移至 market.js。


// 仅在教师主动点击时生成本地 CSV。记录每一题的首次困难、干预和最终状态。
function reportText(data){
  const grid=[['小组','题次','任务','题目','所求量','首个需要修正的步骤','首次选择或回答','具体困难','反馈','修正次数','本次状态','图示操作','表达评价','关联记录','本题各步作答']];
  for(const {g,recs} of data)for(const r of recs){
    const first=errors(r)[0];
    const outcome=r.returned?'已回访':r.suspended?'转入提示':!r.end?'未完成':!r.clean?'提示后完成':r.barHelp?'借图完成':r.kind==='support'?'提示题完成':r.phase===2?'迁移通过':'独立完成';
    grid.push([g,r.id,phaseTitle(r),r.q.text,TYPE_NAMES[r.q.type],first?titles[first.step]:'',first?.choice||'',first?issues[first.issue][0]:'',first?.hint||'',errors(r).length,outcome,r.pieces===undefined?'':r.pieces+'份',r.assessor||'',r.root||r.origin||'',r.events.map(e=>titles[e.step]+' · '+e.choice).join(' / ')]);
  }
  return '\uFEFF'+grid.map(row=>row.map(cell=>'"'+String(cell).replace(/"/g,'""')+'"').join(',')).join('\r\n');
}
function exportRows(data){
  const link=document.createElement('a');
  const file=new Blob([reportText(data)],{type:'text/csv;charset=utf-8'});
  link.href=URL.createObjectURL(file);link.download='乘法模型_第13版_'+(data.length===1?data[0].g:'七组')+'作答记录.csv';
  document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),10000);
}

