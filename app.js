// 湘西特产超市 v12 · 场景与五步接待沿用 v10。
'use strict';

/* ---------------- 数据索引 ---------------- */
const QUESTIONS = {};
QUESTION_BANK.questions.forEach(q => { QUESTIONS[q.id] = q; });

const GUESTS = SEATING.guests;              // 15 位客人（座位表顺序）
const SCENE_LIST = SEATING.scenes;          // 5 个场景
const SCENES = {};
SCENE_LIST.forEach(s => { SCENES[s.id] = s; });

const ROUND_TARGET = 9;                     // 本轮目标接待人数

/* ---------------- 全局状态 ---------------- */
const state = {
  group: 'A',
  sceneId: SCENE_LIST[0].id,
  served: new Set(),
  currentGuestId: null,
  
  reco: null,
};

const sceneImgSize = {};

/* ---------------- DOM 引用 ---------------- */
const $ = id => document.getElementById(id);
const startScreen = $('startScreen');
const mainScreen  = $('mainScreen');
const startBtn    = $('startBtn');
const continueBtn = $('continueBtn');
const seedInput   = $('seedInput');
const viewDataBtn = $('viewDataBtn');
const voiceBtn    = $('voiceBtn');
const aiBtn       = $('aiBtn');
const aiFloatBtn  = $('aiFloatBtn');
const goPracticeBtn = $('goPracticeBtn');
const errCount    = $('errCount');
const toast       = $('toast');
const groupPill   = $('groupPill');
const servedPill  = $('servedPill');
const hintBar     = $('hintBar');
const stage       = $('stage');
const topbar      = document.querySelector('.topbar');
const errBadge    = $('errBadge');
const sceneBg     = $('sceneBg');
const scroller    = $('scroller');
const world       = $('world');
const sceneImg    = $('sceneImg');
const hotspotsBox = $('hotspots');
const plateIcon   = $('plateIcon');
const plateName   = $('plateName');
const sceneNav    = $('sceneNav');
const bubble      = $('bubble');
const bubbleAvatar= $('bubbleAvatar');
const bubbleName  = $('bubbleName');
const bubbleText  = $('bubbleText');
const replayBtn   = $('replayBtn');
const counter     = $('counter');
const counterClose= $('counterClose');
const practiceTag = $('practiceTag');
const practiceExitBtn = $('practiceExitBtn');
const productImg  = $('productImg');
const productEmoji= $('productEmoji');
const productName = $('productName');
const priceUnit   = $('priceUnit');
const priceNum    = $('priceNum');
const orderText   = $('orderText');
const qTimer      = $('qTimer');
const stepArea    = $('stepArea');
const stepChips   = $('stepChips');
const feedback    = $('feedback');
const servedNote  = $('servedNote');
const doneOverlay = $('doneOverlay');
const resetBtn    = $('resetBtn');
const aiPanel     = $('aiPanel');
const aiCloseBtn  = $('aiCloseBtn');
const statTotal   = $('statTotal');
const statErrQ    = $('statErrQ');
const statErrTimes= $('statErrTimes');
const eBars       = $('eBars');
const focusText   = $('focusText');
const errList     = $('errList');
const recoSec     = $('recoSec');
const recoList    = $('recoList');
const startPracticeBtn = $('startPracticeBtn');
const resetDataBtn = $('resetDataBtn');
const practiceResult = $('practiceResult');
const prTitle     = $('prTitle');
const prText      = $('prText');
const prBackBtn   = $('prBackBtn');
const prRetryBtn  = $('prRetryBtn');

/* ============================================================
 * 语音：mp3 优先，失败自动回退浏览器语音合成
 * ============================================================ */
let currentAudio = null;
function stopVoice() {
  voiceNotice('');
  if (currentAudio) { currentAudio.pause(); currentAudio = null; }
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
}

if ('speechSynthesis' in window) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}

function configureUtterance(u, voiceRole) {
  u.lang = 'zh-CN';
  const voices = window.speechSynthesis.getVoices().filter(v => /^zh|cmn/i.test(v.lang));
  const femaleHint = ['xiaoxiao', 'xiaoyi', 'ting', 'mei', 'hui', 'yaoyao', 'female', 'xiaomeng', 'xiaoqi', 'siri'];
  const maleHint   = ['kangkang', 'yunjian', 'liang', 'yifeng', 'male', 'wei'];
  const pick = hints => voices.find(v => hints.some(h => v.name.toLowerCase().includes(h))) || null;
  const isFemale = ['grandma', 'middleFemale', 'girl'].includes(voiceRole);
  u.voice = (isFemale ? pick(femaleHint) : pick(maleHint)) || voices[0] || null;
  switch (voiceRole) {
    case 'grandma':     u.rate = 0.88; u.pitch = 0.95; break;
    case 'grandpa':     u.rate = 0.82; u.pitch = 0.80; break;
    case 'boy':         u.rate = 1.06; u.pitch = 1.30; break;
    case 'girl':        u.rate = 1.10; u.pitch = 1.38; break;
    case 'youngMale':   u.rate = 1.00; u.pitch = 1.05; break;
    case 'middleMale':  u.rate = 0.95; u.pitch = 0.90; break;
    case 'middleFemale':u.rate = 0.95; u.pitch = 1.05; break;
    default:            u.rate = 0.95; u.pitch = 1.00;
  }
}

function speakByRole(text, voiceRole) {
  speakByRoleThen(text, voiceRole, () => {});
}

/* 浏览器朗读，播完/onend 后回调 onDone（自带保险计时器，回调只执行一次） */
function speakByRoleThen(text, voiceRole, onDone) {
  if (!('speechSynthesis' in window)) { voiceNotice('设备不支持朗读，请读题干');onDone(); return; }
  const u = new SpeechSynthesisUtterance(text);
  configureUtterance(u, voiceRole);
  let fired = false;
  const once = () => { if (!fired) { fired = true; onDone(); } };
  u.onend = once;
  u.onerror = (evt)=>{if(!['interrupted','canceled'].includes(evt.error))voiceNotice('未能朗读，请读题干');once()};
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
  setTimeout(once, 15000);
}

/* 播放语音（提问/鼓励等，立即播放不等待） */
function playGuestVoice(url, text, voiceRole) {
  stopVoice();
  if (!settings.voiceOn) return;
  if (!url) { speakByRole(text, voiceRole); return; }
  const a = new Audio(url);
  currentAudio = a;
  let fellBack = false;
  const fallback = () => { if (a === currentAudio && !fellBack && settings.voiceOn) { fellBack = true; speakByRole(text, voiceRole); } };
  a.addEventListener('error', fallback, { once: true });
  a.play().catch(fallback);
}

/* ---------- 对错提示音（WebAudio 合成，无需音频文件，随"角色语音"开关静音） ---------- */
let audioCtx = null;
function ensureAudioCtx() {
  if (!audioCtx) {
    try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; }
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}
function tone(freq, delay, dur, type, vol) {
  const ctx = ensureAudioCtx();
  if (!ctx) return;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.value = freq;
  const t0 = ctx.currentTime + delay;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g);
  g.connect(ctx.destination);
  o.start(t0);
  o.stop(t0 + dur + 0.05);
}
function playGood() {                     // 答对：清脆上行双音"叮铃"
  if (!settings.voiceOn) return;
  tone(659.25, 0, 0.18, 'sine', 0.22);    // E5
  tone(987.77, 0.09, 0.3, 'sine', 0.22);  // B5
}
function playBad() {                      // 答错：低沉短促"嘟嘟"
  if (!settings.voiceOn) return;
  tone(196, 0, 0.14, 'square', 0.1);      // G3
  tone(155.56, 0.11, 0.26, 'square', 0.1);// Eb3
}
const SETTINGS_KEY='xx13.settings';
function loadSettings() {
  try {
    const s = JSON.parse(localStorage.getItem(SETTINGS_KEY));
    if (s) return { voiceOn: s.voiceOn !== false, seed: String(s.seed || '20260904'), sid: s.sid || '', deep: s.deep!==false };
  } catch (e) { /* 忽略损坏数据 */ }
  return { voiceOn: true, seed: '20260904', sid: '' };
}
const settings = loadSettings();
function saveSettings() {
  try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch (e) { /* 静默 */ }
}
function sceneOfGuest(guest) { return SCENES[guest.sceneId]; }

function guestsOfScene(sceneId) {
  return SCENES[sceneId].slots.map(i => GUESTS[i]);
}

function preloadSceneImages() {
  SCENE_LIST.forEach(s => {
    const img = new Image();
    img.onload = () => {
      sceneImgSize[s.id] = { w: img.naturalWidth, h: img.naturalHeight };
      if (s.id === state.sceneId && !mainScreen.hidden) {
        layoutStage();
        centerScroller();
      }
    };
    img.src = s.image;
  });
}

function preloadProductImages() {
  QUESTION_BANK.questions.forEach(q => { const i = new Image(); i.src = q.image; });
}

function buildSceneNav() {
  sceneNav.innerHTML = '';
  SCENE_LIST.forEach(s => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'nav-btn';
    btn.dataset.scene = s.id;
    btn.setAttribute('aria-label', '切换到' + s.name);
    btn.innerHTML =
      '<span class="nav-icon" aria-hidden="true">' + s.icon + '</span>' +
      '<span class="nav-name">' + s.shortName + '</span>' +
      '<span class="nav-count" data-count-for="' + s.id + '">已接待 0/3</span>';
    btn.addEventListener('click', () => selectScene(s.id));
    sceneNav.appendChild(btn);
  });
}

function updateNavCounts() {
  SCENE_LIST.forEach(s => {
    const elx = sceneNav.querySelector('[data-count-for="' + s.id + '"]');
    const n = guestsOfScene(s.id).filter(g => state.served.has(g.id)).length;
    elx.textContent = '已接待 ' + n + '/3';
  });
}

function selectScene(sceneId) {
  state.sceneId = sceneId;
  const scene = SCENES[sceneId];

  sceneImg.hidden=false;
  sceneImg.src = scene.image;
  sceneImg.alt = scene.name + '场景图';
  sceneBg.src = scene.image;
  const cached = sceneImgSize[sceneId];
  if (cached) layoutStage();

  plateIcon.textContent = scene.icon;
  plateName.textContent = scene.name;

  sceneNav.querySelectorAll('.nav-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.scene === sceneId);
  });

  renderHotspots();
  centerScroller();
  applyRecoUI();
  saveRound();
}

/* 场景铺满整个窗口：cover 放大 + 智能锚点（上下边缘尽量保留） */
function layoutStage() {
  const size = sceneImgSize[state.sceneId];
  const W = stage.clientWidth;
  const H = stage.clientHeight;
  if (!size || !W || !H) return;

  const scale = Math.max(W / size.w, H / size.h);   // cover：填满整个窗口
  const worldW = size.w * scale;
  const worldH = size.h * scale;
  world.style.width = worldW.toFixed(1) + 'px';
  world.style.height = worldH.toFixed(1) + 'px';

  const f = H / worldH;
  let anchorY;
  if (f >= 0.88) anchorY = Math.max(0, 1 - f - 0.02);   // 裁得少：底部对齐，保住楼下货物
  else anchorY = Math.max(0, 0.62 - f);                 // 裁得多：保住所有圆点与标签
  // 顶部遮挡保护：当前场景最高的圆点必须完整露在"顶栏+提示条"之下
  const safeTop = topbar.offsetHeight + hintBar.offsetHeight + 6;
  const minDotY = Math.min.apply(null, guestsOfScene(state.sceneId).map(g => g.point[1])) / 100 * worldH;
  const anchorCap = Math.max(0, (minDotY - safeTop) / worldH);
  anchorY = Math.min(anchorY, anchorCap);
  world.style.margin = (-anchorY * worldH).toFixed(1) + 'px 0';

  layoutFloats();

  guestsOfScene(state.sceneId).forEach(guest => {
    const elx = hotspotsBox.querySelector('[data-guest="' + guest.id + '"]');
    if (!elx) return;
    elx.style.left = (guest.point[0] / 100 * worldW).toFixed(1) + 'px';
    elx.style.top  = Math.max(safeTop + 24 - anchorY * worldH, guest.point[1] / 100 * worldH).toFixed(1) + 'px';
  });
}

function centerScroller() {
  scroller.scrollLeft = Math.max(0, (world.clientWidth - stage.clientWidth) / 2);
}

/* 顶部浮动条定位：提示条紧贴顶栏下沿，错题卡/完成提示再往下，
 * 顶栏在任何屏幕/字号下的实际高度都不遮挡蓝条文字。 */
function layoutFloats() {
  const tbH = topbar.offsetHeight;
  hintBar.style.top = tbH + 'px';
  const safeTop = tbH + hintBar.offsetHeight;
  errBadge.style.top = (safeTop + 8) + 'px';
  toast.style.top = (safeTop + 8) + 'px';
}

function renderHotspots() {
  hotspotsBox.innerHTML = '';
  guestsOfScene(state.sceneId).forEach(guest => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'hotspot' + (state.served.has(guest.id) ? ' served' : '');
    btn.dataset.guest = guest.id;
    btn.setAttribute('aria-label', '听听' + guest.name + '想买什么');
    const mark = state.served.has(guest.id) ? '<span class="dot-core" aria-hidden="true">✓</span>'
                                            : '<span class="dot-core" aria-hidden="true"></span>';
    btn.innerHTML =
      '<span class="dot-ring" aria-hidden="true"></span>' +
      '<span class="dot-ring r2" aria-hidden="true"></span>' + mark +
      '<span class="dot-label">' + guest.name + '</span>';
    btn.addEventListener('click', () => openGuest(guest.id));
    hotspotsBox.appendChild(btn);
  });
  layoutStage();
}

const TYPE_NAMES = { total: '总价', quantity: '数量', unit: '单价' };
const E_CODES = ['E1', 'E2', 'E3', 'E4', 'E5'];
const E_NAMES = { E1: '第1步 找量', E2: '第2步 判关系', E3: '第3步 计算', E4: '第4步 带单位', E5: '第5步 表达' };
const RELATIONS = [
  { id: 'mul',     text: '单价 × 数量 = 总价', type: 'total' },
  { id: 'divUnit', text: '总价 ÷ 数量 = 单价', type: 'unit' },
  { id: 'divQty',  text: '总价 ÷ 单价 = 数量', type: 'quantity' },
];

const answer = {
  step: 0, q: null, guest: null, done: false,
  known: [], target: null, relation: null,
  nums: [null, null], op: null, unit: null, resultRaw: null,
  wrongCount: {}, startTime: 0, timerId: null,
  isSupport: false, isPractice: false, supportForCode: null, guestIdAtOpen: null,
};

function correctAnswer(q) {
  if (q.type === 'total')    return q.unitPrice * q.quantity;
  if (q.type === 'quantity') return q.quantity;
  return q.unitPrice;
}

function answerWithUnit(q) {
  return correctAnswer(q) + (q.type === 'quantity' ? q.unit : '元');
}

function targetTextOf(q) {
  if (q.type === 'total')    return '一共要付多少元';
  if (q.type === 'quantity') return '可以买几' + q.unit;
  return '每' + q.unit + '多少元';
}

function fmtTime(ms) {
  const s = Math.floor(ms / 1000);
  return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
}
function startQTimer() {
  stopQTimer();
  qTimer.textContent = '⏱ 00:00';
  answer.startTime = Date.now();
  answer.timerId = setInterval(() => {
    qTimer.textContent = '⏱ ' + fmtTime(Date.now() - answer.startTime);
  }, 500);
}
function stopQTimer() {
  if (answer.timerId) { clearInterval(answer.timerId); answer.timerId = null; }
}

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}
function fb(msg, kind) {
  feedback.textContent = msg;
  feedback.className = 'feedback' + (kind ? ' ' + kind : '');
}
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
  }
  return arr;
}

function seededRand(seedStr, tag) {
  const s = String(seedStr) + '|' + String(tag);
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++) {
    h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0;
  }
  return function () {
    h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0;
    h = Math.imul(h ^ (h >>> 13), 3266489909) >>> 0;
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}

function buildInfoItems(q) {
  const p = q.unitPrice, n = q.quantity, u = q.unit, sum = p * n;
  let known, pool;
  if (q.type === 'total') {
    known = ['每' + u + p + '元', '买了' + n + u];
    pool = ['带了' + (sum + 20) + '元', '货架上还剩' + (n + 3) + u, '买了' + (n + 2) + u];
  } else if (q.type === 'quantity') {
    known = ['每' + u + p + '元', (q.phaseText?'一共':'带了') + sum + '元'];
    pool = ['买了' + (n + 2) + u, '货架上还剩' + (n + 4) + u, '每' + u + (p - 5) + '元'];
  } else {
    known = ['买了' + n + u, '一共' + sum + '元'];
    pool = ['带了' + (sum + 30) + '元', '买了' + (n + 2) + u, '货架上还剩' + (n + 2) + u];
  }
  const distracts = shuffle(pool.slice()).slice(0, 2);
  return shuffle(known.map(t => ({ text: t, ok: true }))
    .concat(distracts.map(t => ({ text: t, ok: false }))));
}

function calcExpect(q) {
  const p = q.unitPrice, n = q.quantity, sum = p * n;
  if (q.type === 'total')    return { nums: [p, n],  op: '×', res: sum };
  if (q.type === 'quantity') return { nums: [sum, p], op: '÷', res: n };
  return { nums: [sum, n], op: '÷', res: p };
}
function renderStep3() {
  const q = answer.q;
  stepArea.appendChild(el('p', 'step-title', '第3步 计算：选两个数、选运算、填结果'));
  stepArea.appendChild(el('p', 'step-note', '点方框选数、点中间符号框选运算，在等于号后面填上算出的数；选错了，再点一次那个方框就能重新选。'));
  const build = el('div', 'num-build');
  const candBox = el('div', 'cand-row');

  const mkNumSlot = i => {
    const s = el('button', 'num-slot', answer.nums[i] === null ? '？' : String(answer.nums[i]));
    s.type = 'button';
    if (answer.nums[i] !== null) s.classList.add('filled');
    s.setAttribute('aria-label', '第' + (i + 1) + '个数，点错了可再点一次重新选');
    s.addEventListener('click', () => {
      candBox.innerHTML = '';
      operands(q).forEach(v => {
        const c = el('button', 'cand-btn', String(v));
        c.type = 'button';
        c.addEventListener('click', () => {
          answer.nums[i] = v;              // 重选直接覆盖，方框保持可点
          s.textContent = String(v);
          s.classList.add('filled');
          candBox.innerHTML = '';
        });
        candBox.appendChild(c);
      });
    });
    return s;
  };

  build.appendChild(mkNumSlot(0));

  const opSlot = el('button', 'num-slot op-slot', answer.op === null ? '？' : answer.op);
  opSlot.type = 'button';
  if (answer.op !== null) opSlot.classList.add('filled');
  opSlot.setAttribute('aria-label', '运算符号，点错了可再点一次重新选');
  opSlot.addEventListener('click', () => {
    candBox.innerHTML = '';
    ['×', '＋', '−', '÷'].forEach(sym => {
      const c = el('button', 'cand-btn op-cand', sym);
      c.type = 'button';
      c.addEventListener('click', () => {
        answer.op = sym;                   // 重选直接覆盖，符号框保持可点
        opSlot.textContent = sym;
        opSlot.classList.add('filled');
        candBox.innerHTML = '';
      });
      candBox.appendChild(c);
    });
  });
  build.appendChild(opSlot);

  build.appendChild(mkNumSlot(1));
  build.appendChild(el('span', 'eq-sign', '='));

  const input = el('input', 'result-input');
  input.type = 'text';
  input.setAttribute('inputmode', 'numeric');
  input.setAttribute('autocomplete', 'off');
  input.setAttribute('aria-label', '计算结果');
  build.appendChild(input);

  const check = el('button', 'btn-primary btn-check', '检验');
  check.type = 'button';
  input.maxLength=7;
  check.onclick=()=>checkCalculation(input.value.trim());
  build.append(check);
  stepArea.append(build,candBox);
}
function unitOptions(q) {
  const correct = q.type === 'quantity' ? q.unit : '元';
  const opts = [correct];
  const confuse = shuffle([q.unit, '元', '袋', '盒', '罐', '瓶', '包'].filter(u => u !== correct));
  for (const u of confuse) {
    if (opts.length >= 3) break;
    if (!opts.includes(u)) opts.push(u);
  }
  return shuffle(opts);
}

function applyRecoUI() {
  hotspotsBox.querySelectorAll('.hotspot').forEach(h => {
    h.classList.toggle('reco', !!(state.reco && h.dataset.guest === state.reco.guestId));
  });
  sceneNav.querySelectorAll('.nav-btn').forEach(b => {
    b.classList.toggle('reco', !!(state.reco && b.dataset.scene === state.reco.sceneId));
  });
}
function refreshVoiceBtn() {
  voiceBtn.textContent = settings.voiceOn ? '🔊 语音开' : '🔇 语音关';
  voiceBtn.setAttribute('aria-pressed', String(settings.voiceOn));
}
refreshVoiceBtn();
voiceBtn.addEventListener('click', () => {
  settings.voiceOn = !settings.voiceOn;
  saveSettings();
  refreshVoiceBtn();
  if (!settings.voiceOn) stopVoice();
});

// 每个任务有唯一编号。支架和回访是独立任务，指向同一张原始委托。
const issues = {
  price:['单价辨认','找一找，每一件商品的价钱写在哪里？'],
  count:['数量辨认','数一数客人要买多少件，货架上的存货也要买走吗？'],
  money:['实付总价','分清带来的钱、找回的钱和实际花的钱。'],
  other:['干扰信息','先读最后一句，再看这个条件能不能帮上忙。'],
  target:['辨认所求量','把问句补完整。问的是一共多少钱、每件多少钱，还是有几件？'],
  forward:['求总价的关系','每一份一样多，合起来一共有几个这样的价钱？'],
  inverseN:['求数量时选了乘法','每份价钱已经知道。总钱数里有几个这样的价钱？'],
  inverseP:['求单价时选了乘法','把总钱数平均分给买到的几件商品，每一份是多少钱？'],
  swapped:['两种除法混淆','每份多少钱和一共有几份，客人已经告诉了你哪一个？'],
  operand:['算式选数','用上两条不同的已知条件。'],
  op:['运算符号','想想要求几个几的和，还是已知总数求其中一个量？'],
  reverse:['除法顺序','先找出总钱数。要用哪个量来除总钱数？'],
  arithmetic:['计算结果','数量关系找对了。用逆运算检查算出的数。'],
  verify:['回验','把算出的数放回原条件，能还原原来的总钱数吗？'],
  currency:['钱数和件数','读一遍问题，答的是钱数还是商品的件数？'],
  package:['计量单位','看一看这种商品按盒、袋、瓶还是罐出售。'],
  reason:['解释算理','说清每一份是多少、有几份，为什么要这样算。'],
  given:['已知条件表达','说出两个已知条件，别漏掉计量单位。'],
  relation:['数量关系表达','先说要找哪个量，再说明它和另外两个量的关系。'],
  reply:['回应实际问题','请把答案和单位放进一句完整的话，告诉客人。']
};
const stages=['待纠正','提示后完成','独立完成','初步掌握','迁移通过'];
const phases=['同类巩固','独立变式','迁移检验'];
const kinds={custom:'生活委托',observation:'商品观察',gift:'礼包小计',read:'筛选信息',ticket:'小票修复',three:'一题三变',normal:'接待',support:'提示题',return:'原题回访',practice:'专项'};
const titles=['','找量','判关系','计算','单位','表达'];
const memory={};
let db, task=null, review=null;
const storeKey=()=> 'xx13.group.'+state.group;
const fresh=()=>({serial:0, round:1, records:[],skills:{},seen:[],served:[],scene:SCENE_LIST[0].id,pending:null});
function readGroup(){
  let obj;
  try { obj=memory[storeKey()]||JSON.parse(localStorage.getItem(storeKey())); }catch{}
  db=obj||fresh();
  state.served=new Set(db.served);
  state.sceneId=db.scene;
  state.currentGuestId=null;
  state.reco=null;
  task=null;
  review=null;
}
function saveRound(){
  db.served=[...state.served]; db.scene=state.sceneId;
  memory[storeKey()]=db;
  try {localStorage.setItem(storeKey(),JSON.stringify(db));$('storageNote').hidden=true;}
  catch { $('storageNote').hidden=false; $('storageNote').textContent='本机存储不可用或已满，本次新进度仅保留到关闭页面。'; }
}
const pending=()=>db.records.find(r=>r.id===db.pending);
const record=id=>db.records.find(r=>r.id===id);
const errors=r=>r.events.filter(e=>e.issue);
const activeSkills=()=>Object.values(db.skills).filter(s=>s.status<4).sort((a,b)=>b.phase-a.phase||b.misses-a.misses||a.first-b.first);
const nameSkill=s=> '求'+TYPE_NAMES[s.type]+' · '+issues[s.issue][0];
const keyOf=(q,issue)=>q.type+'_'+issue;
const phaseTitle=r=>r.kind==='practice'?phases[r.phase]:kinds[r.kind];
const sig=q=>[q.product,q.unitPrice,q.quantity,q.type].join('|');
const asked=q=>q.type==='quantity'? '多少'+q.unit:q.type==='unit'?'每'+q.unit+'多少元':'一共多少元';
function predict(q,issue){
  const p=q.unitPrice,n=q.quantity,sum=p*n;
  if(issue==='swapped'||issue==='inverseN'||issue==='inverseP'||issue==='forward'){
    return q.type==='quantity'?sum+'元里面有几个'+p+'元？一个'+p+'元就能买一'+q.unit+'。':
      q.type==='unit'?sum+'元平均分成'+n+'份，一份代表什么？':'每'+q.unit+p+'元，买'+n+q.unit+'是求几个几？';
  }
  return issues[issue][1];
}
function nextSkill(){return activeSkills()[0]}
function skillAt(r){return db.skills[r.focus]}
function log(choice,issue='',hint=''){recordEvent(task,answer.step,choice,issue,hint)}
function recordEvent(task,step,choice,issue='',hint=''){
  const e={step,choice,issue,hint,at:Date.now()};
  task.events.push(e);
  if(issue){
    const key=keyOf(task.q,issue);
    let s=db.skills[key];
    if(!s||s.status===4){
      s=db.skills[key]={key,issue,step:e.step,type:task.q.type,status:0,phase:0,misses:0,first:task.id,origin:task.id,streak:0};
    }
    s.misses++; s.last=task.id;
    s.status=0; s.streak=0;
    if(task.kind!=='practice'||task.focus!==key) s.phase=0;
  }
  saveRound();
}
function updateBadge(){
  const n=activeSkills().length;
  errCount.textContent=n;
  $('goPracticeBtn').textContent=pending()?'▶ 继续上次任务':n?'★ 开始针对练习':'★ 查看成长卡';
  document.querySelector('.err-sub').textContent=pending()?'还有一项委托未完成':n?'先练 '+nameSkill(nextSkill()):db.records.length?'暂无待练项目':'本组单独记录';
  const pool=GUESTS.filter(g=>!state.served.has(g.id));
  const g=pool.find(g=>QUESTIONS[g.questionId].type===nextSkill()?.type);
  state.reco=g?{guestId:g.id,sceneId:g.sceneId}:null;
  applyRecoUI();
}
function button(label,fn,cls='opt-btn'){
  const b=el('button',cls,label);b.type='button';b.onclick=fn;return b;
}
// 先按所求量和错因选题，再按阶段换商品、数据、问法。构造整数三元组。
function variant(s,help=false){
  const rng=seededRand(settings.seed,[state.group,db.serial,s.key,s.phase,help].join('/'));
  const source=record(s.origin).q;
  const previous=db.records.at(-1)?.q;
  const candidates=[];
  for(const id of ['T01','T02','T03','T05','T06','Q01','Q02','Q03','Q04','Q05','Q06','Q07','U04','U06']){
    const ref=QUESTIONS[id],p=ref.unitPrice;
    const countMax=help?4:s.phase===0?6:9;
    for(let n=2;n<=countMax;n++){
      if(p===n||p*n>720) continue;
      const q={...ref,type:s.type,quantity:n};
      const recent=db.seen.lastIndexOf(sig(q));
      const weight=(recent<0?0:10000+recent)+(q.product===source.product?1000:0)+(previous?.product===q.product?500:0)+
        ((help||s.phase===0)&&p>25?30:0)+(previous?.quantity===n?5:0)+rng();
      candidates.push({weight,q});
    }
  }
  candidates.sort((x,y)=>x.weight-y.weight);
  const q=candidates[0].q, p=q.unitPrice,n=q.quantity,u=q.unit,t=p*n,g=q.product;
  const guest=GUESTS[Math.floor(rng()*GUESTS.length)];
  const level=help?0:s.phase;
  q.id='V13-'+state.group+'-'+(db.serial+1);
  q.customer=guest.name;q.avatar=guest.avatar;
  const price=g+'每'+u+p+'元';
  q.phaseText=level>0;
  const texts={
    quantity:[price+'，我有'+t+'元，正好能买几'+u+'？',
      '我用'+t+'元正好买了一些'+g+'。每'+u+p+'元，买了几'+u+'？',
      '收银小票上，'+g+'这一行的金额是'+t+'元，单价为每'+u+p+'元，数量被擦掉了。请补上数量。'],
    unit:['买'+n+u+g+'花了'+t+'元，每'+u+'多少元？',
      '我为'+g+'付了'+t+'元，正好买了'+n+u+'。平均每'+u+'多少钱？',
      '价签掉了。小票上'+n+u+g+'的小计为'+t+'元。请帮我重新写出每'+u+'的价格。'],
    total:[price+'，买'+n+u+'要付多少元？',
      '我挑了'+n+u+g+'，每'+u+p+'元。请帮我算一共多少钱。',
      '货架上有'+(n+5)+u+g+'，我只需要'+n+u+'。每'+u+p+'元，请帮我填好这行小票的金额。']
  };
  q.text=texts[s.type][level];
  if(level===2&&s.type==='total')q.stock=n+5;
  if(level===2&&s.type!=='total'&&[1,2].includes(s.step)){
    q.change=5+Math.floor(rng()*5);
    q.paid=t+q.change;
    q.text=s.type==='quantity'?'我带了'+q.paid+'元，先花了'+q.change+'元买明信片。余下的钱正好用来买'+g+'，每'+u+p+'元。我买了几'+u+'？':
      '买'+n+u+g+'时，我付了'+q.paid+'元，找回'+q.change+'元。平均每'+u+'多少元？';
  }
  if(!(Number.isInteger(t)&&t>0&&Number.isInteger(correctAnswer(q))))throw Error('变式校验未通过');
  return q;
}
function create(q,kind,guestId,opts={}){
  const r={id:++db.serial,q,kind,guestId,deep:opts.root?record(opts.root).deep:settings.deep!==false,round:db.round,events:[],start:Date.now(),step:1,...opts};
  db.pending=r.id;db.records.push(r);
  db.seen.push(sig(q));if(db.seen.length>320)db.seen.shift();
  saveRound(); showTask(r);
}
function openGuest(id){
  if(!counter.hidden)return;
  const g=GUESTS.find(x=>x.id===id);
  if(pending()){
    if(pending().guestId===id)showTask(pending());else openAiPanel();
    return;
  }
  if(state.served.has(id)){
    showTask({q:QUESTIONS[g.questionId],kind:'normal',guestId:id,step:0,events:[],readOnly:true});
    return;
  }
  create(QUESTIONS[g.questionId],'normal',id);
}
function playQuestion(){
  const r=task;
  if(!r)return;
  const guest=GUESTS.find(g=>g.id===r.guestId);
  playGuestVoice(guest&&guest.questionId===r.q.id?guest.audio:'',r.q.text,guest?.voiceRole||'middleFemale');
}
function showTask(r){
  aiPanel.hidden=practiceResult.hidden=doneOverlay.hidden=true;
  task=r;
  const q=r.q,g=GUESTS.find(x=>x.id===r.guestId);
  state.currentGuestId=r.guestId||'coach';
  Object.assign(answer,{q,step:r.step,known:r.known?.slice()||[],nums:[null,null],op:null,done:false});
  stage.classList.add('locked');mainScreen.classList.add('locked');
  bubbleName.textContent=(r.kind==='support'||r.kind==='practice'||!g?q.customer:g.name)+' · '+phaseTitle(r);
  bubbleAvatar.textContent=q.avatar; bubbleText.textContent=orderText.textContent=q.text;
  productName.textContent=q.product;priceUnit.textContent=q.unit;priceNum.textContent=q.type==='unit'?'？':q.unitPrice;
  productEmoji.hidden=true;productImg.hidden=false;productImg.alt=q.product;
  productImg.onerror=()=>{productImg.hidden=true;productEmoji.textContent=q.emoji;productEmoji.hidden=false};productImg.src=q.image;
  const focus=skillAt(r);
  $('route').textContent=r.kind==='practice'?'专项 '+(r.phase+1)+'/3  ·  '+phases[r.phase]+(r.phase?'  ·  请独立完成':'  ·  '+issues[focus.issue][0]):
    r.kind==='support'?'先试简单题，做完自动回到原题。':r.kind==='return'?'回到原来的委托。请重新读题，独立完成。':'';
  document.querySelector('.formula-card').hidden=!!(r.kind==='return'||r.phase);
  counterClose.textContent=r.readOnly?'返回场景':'暂停并返回';
  servedNote.hidden=!r.readOnly;
  bubble.hidden=counter.hidden=false;
  startQTimer(); renderStep();playQuestion();
}
function closeGuest(){
  stopVoice();stopQTimer();
  stage.classList.remove('locked');mainScreen.classList.remove('locked');
  counter.hidden=bubble.hidden=true;task=null;state.currentGuestId=null;updateBadge();
}


function renderStep(){
  const r=task;
  stepChips.querySelectorAll('li').forEach(li=>{
    const n=+li.dataset.chip;
    li.className=errors(r).some(e=>e.step===n)?'error':n<r.step?'done':n===r.step?'current':'';
  });
  stepArea.replaceChildren();$('hintTools').replaceChildren();fb('','');
  document.querySelector('.counter-inner').scrollTop=0;
  if(r.readOnly)return;
  if(r.probeChoice)showProbe();
  else if(r.deep && r.step===3 && r.calculated)reverseCheck();
  else if(r.deep && r.step===4 && r.chosenUnit)unitMeaning();
  else [null,findAmounts,chooseRelation,renderStep3,chooseUnit,explain][r.step]();
  if(r.feedback)fb(r.feedback,'bad');
  offerHelp();
}
function advance(choice){
  const s=skillAt(task);
  if(task.kind==='practice' && s.step===task.step && s.step!==3&&!task.probed){
    task.probeChoice=choice;task.feedback='';saveRound();showProbe();return;
  }
  log(choice);
  task.feedback='';
  if(task.step===5){complete();return}
  task.step=++answer.step;saveRound();playGood();renderStep();
}
function incorrect(choice,issue){
  const hint=predict(task.q,issue);
  task.feedback=hint;log(choice,issue,hint);
  playBad();fb(hint,'bad');
  stepChips.querySelector('[data-chip="'+task.step+'"]').classList.add('error');
  offerHelp();
  if(feedback.getBoundingClientRect().bottom>document.querySelector('.counter-inner').getBoundingClientRect().bottom)
    feedback.scrollIntoView({block:'nearest'});
}
function offerHelp(){
  const r=task, bad=errors(r).filter(e=>e.step===r.step);
  if(bad.length<2||r.kind==='support'||r.kind==='practice'||$('supportOfferBtn'))return;
  const b=button('试一道简单题，再回来',()=>{
    const key=keyOf(r.q,bad.at(-1).issue);
    const q=variant(db.skills[key],true);
    r.suspended=true;
    create(q,'support',r.guestId,{root:r.root||r.id,parent:r.id,focus:key});
  },'support-offer');
  b.id='supportOfferBtn';$('hintTools').append(b);
}
function findAmounts(){
  const q=task.q;
  stepArea.append(el('p','step-title','第1步 · 找出解决问题需要的两条信息'));
  const box=el('div','info-btns');
  if(q.paid&&!task.subtotal){
    stepArea.replaceChildren(el('p','step-title','先算一算，买'+q.product+'实际花了多少钱？'));
    const row=el('div','num-build'),field=el('input','result-input');
    field.inputMode='numeric';field.maxLength=6;field.id='actualPaid';
    field.setAttribute('aria-label','商品实际总价');
    row.append(field,el('span','','元'),button('确认',()=>{
      if(!/^\d+$/.test(field.value.trim()))return fb('请写出实际花费。','hint');
      const value=+field.value;
      if(value!==q.unitPrice*q.quantity)return incorrect('实际花费选了'+value+'元','money');
      task.subtotal=true;log('先求实际花费 '+value+'元');task.feedback='';renderStep();
    },'btn-primary btn-check'));
    stepArea.append(row);return;
  }
  const items=buildInfoItems(q);
  if(q.stock)items.find(x=>!x.ok).text='货架上还有'+q.stock+q.unit;
  for(const item of items){
    const b=button(item.text,()=>{
      if(!item.ok){
        const issue=item.text.startsWith('每')?'price':item.text.startsWith('带')?'money':item.text.startsWith('买')?'count':'other';
        incorrect(item.text,issue);return;
      }
      b.classList.add('picked');b.disabled=true;
      answer.known.push(item.text);task.known=answer.known.slice();log(item.text);
      if(answer.known.length===2)ask();else fb('再找一条已知信息。','ok');
    },'info-btn');
    if(answer.known.includes(item.text)){b.disabled=true;b.classList.add('picked')}
    box.append(b);
  }
  stepArea.append(box);
  if(answer.known.length===2)ask();
  function ask(){
    box.querySelectorAll('button').forEach(b=>b.disabled=true);
    const row=el('div','opt-btns');
    for(const t of ['total','quantity','unit']){
      row.append(button(TYPE_NAMES[t],()=>t===q.type?advance(TYPE_NAMES[t]):incorrect('所求量选了'+TYPE_NAMES[t],'target')));
    }
    stepArea.append(el('p','step-title','客人想知道哪个量？'),row);
    fb('','');
  }
}
function chooseRelation(){
  const q=task.q;
  stepArea.append(el('p','step-title','第2步 · 哪个关系式可以直接求出未知量？'));
  const row=el('div','opt-btns');
  for(const rel of shuffle(RELATIONS.slice())){
    const b=button(rel.text,()=>{
      if(rel.type===q.type)return advance(rel.text);
      incorrect(rel.text,q.type==='total'?'forward':rel.type!=='total'?'swapped':q.type==='unit'?'inverseP':'inverseN');
    });
    b.dataset.type=rel.type;row.append(b);
  }
  stepArea.append(row);
  if(task.kind==='practice'&&skillAt(task).issue==='segments'&&!task.diagram){
    row.hidden=true;
    builder(stepArea,task,()=>{task.diagram=true;saveRound();renderStep()});
  }else if(task.deep && !task.phase && task.kind!=='return' && task.kind!=='practice')addBarTool();
}
function operands(q){
  return shuffle([...new Set(calcExpect(q).nums)]);
}
function checkCalculation(raw){
  const q=task.q,[x,y]=answer.nums,op=answer.op,exp=calcExpect(q);
  if(!op||x==null||y==null||!/^\d+$/.test(raw)){
    fb('请把算式填完整，结果用数字填写。','hint');return;
  }
  const choice=x+op+y+'＝'+raw;
  const [i,j]=exp.nums;
  if(op!==exp.op)return incorrect(choice,'op');
  if(x===j&&y===i&&op==='÷')return incorrect(choice,'reverse');
  if(!(x===i&&y===j||x===j&&y===i&&op==='×'))return incorrect(choice,'operand');
  if(Number(raw)!==exp.res)return incorrect(choice,'arithmetic');
  if(task.deep){
    task.calculated=choice;task.feedback='';log(choice);renderStep();return;
  }
  if(task.kind==='practice'&&['arithmetic','reverse','operand','op','verify'].includes(skillAt(task).issue)){
    log(choice);
    stepArea.replaceChildren(el('p','step-title','回验 · 试着还原已知条件'));
    const line=el('div','num-build'),field=el('input','result-input');
    field.inputMode='numeric';field.maxLength=6;field.setAttribute('aria-label','验算结果');
    const lhs=q.type==='total'?raw+' ÷ '+q.quantity:q.unitPrice+' × '+q.quantity;
    const goal=q.type==='total'?q.unitPrice:q.unitPrice*q.quantity;
    line.append(el('strong','',lhs+' ＝ '),field,button('核对',()=>{
      if(!/^\d+$/.test(field.value.trim()))return fb('请写出回验的结果。','hint');
      const result='回验 '+lhs+'＝'+field.value;
      if(+field.value!==goal)return incorrect(result,'verify');
      advance(result);
    },'btn-primary btn-check'));stepArea.append(line);fb('','');return;
  }
  advance(choice);
}
function chooseUnit(){
  const q=task.q,u=q.type==='quantity'?q.unit:'元';
  const choices=shuffle([q.unit,'元',q.unit==='袋'?'盒':'袋']);
  const row=el('div','opt-btns');
  stepArea.append(el('p','step-title','第4步 · '+correctAnswer(q)+' 表示什么？选出答语中的单位。'),row);
  choices.forEach(t=>row.append(button(t,()=>{
    if(t!==u)return incorrect(t,t==='元'||u==='元'?'currency':'package');
    if(!task.deep)return advance(t);
    task.chosenUnit=t;task.feedback='';log('选用'+t);renderStep();
  })));
}
function explain(){
  if(task.deep)return rubric();
  const q=task.q;
  stepArea.append(el('p','step-title','第5步 · 向客人解释你的想法'),
    el('div','sentence-card',task.phase?'请独立说清条件、关系、理由和答案。':'我知道……和……，要求……。我这样计算，是因为……。所以……。'),
    el('p','step-note','请同伴或老师听一听，点出还需要补充的部分。独自练习时请自己核对。'));
  const row=el('div','opt-btns');
  for(const k of ['given','relation','reason','reply']){
    const b=button(issues[k][0],()=>{incorrect('需补充'+issues[k][0],k);b.classList.add('picked')});
    b.dataset.issue=k;row.append(b);
  }
  stepArea.append(row,button('✓ 已说清理由和答案',()=>advance('口头表达已确认（人工核对）'),'speak-btn ok'));
}
// 更新目标分项。历史记录一直保留，只对仍待验证的分项安排下一题。
function complete(){
  const r=task;
  if(!r||r.end)return;
  r.end=Date.now();r.clean=!errors(r).length;db.pending=null;
  for(const key of new Set(errors(r).map(e=>keyOf(r.q,e.issue)))){
    const s=db.skills[key];
    s.status=1;s.phase=0;
  }
  if(r.kind==='support'){
    const root=record(r.root);
    saveRound();
    create(root.q,'return',root.guestId,{root:root.id,parent:r.id});
    return;
  }
  if(r.kind==='practice'){
    const s=skillAt(r);
    // 后面步骤的失误独立建档，不抹掉前面已验证的进步。迁移检验须全题独立。
    const laterOnly=!r.clean && r.phase<2 && errors(r).every(e=>e.step>s.step);
    r.focusPassed=r.clean||laterOnly;
    if(r.focusPassed){
      s.streak++; s.phase=r.phase+1;s.status=r.phase+2;
    }else{
      s.streak=0;s.phase=0;s.status=1;
    }
    s.last=r.id;
    saveRound();closeGuest();
    const msg=laterOnly?'本次练习的重点已经答对，后面步骤的失误已单独记录。':!r.clean?'本题在提示后完成。下一题会换一组数据，从同类题重新检验。':
      s.status===4?'你已经独立解决了同类题、变式和新情境。这个项目已归档。':
      s.status===3?'两次独立完成。再试一张新情境里的委托单。':'换一种问法，再独立试一题。';
    report(s.status===4?'迁移通过 · '+TYPE_NAMES[r.q.type]:stages[s.status],msg,s.status===4?null:s);
    return;
  }
  const root=record(r.root||r.id);
  if(r.kind==='return'){
    for(const e of errors(root)){
      const s=db.skills[keyOf(root.q,e.issue)];
      if(s.status===0)s.status=1;
    }
    root.returned=r.id;
    for(const prev of db.records)if(prev.root===root.id&&prev.suspended)prev.returned=r.id;
  }
  if(root.kind==='custom'){
    saveRound();closeGuest();refreshScene();
    report('委托已完成',answerWithUnit(root.q)+'。这笔委托已记入成长卡。',nextSkill());return;
  }
  state.served.add(r.guestId);
  saveRound();closeGuest();refreshScene();
  const g=GUESTS.find(x=>x.id===r.guestId);
  if(g.thanksAudio)playGuestVoice(g.thanksAudio,'谢谢小导购员！',g.voiceRole);
  if(state.served.size>=ROUND_TARGET){doneOverlay.hidden=false;return}
  if(!r.clean||r.kind==='return'){
    const first=errors(root)[0]||errors(r)[0],s=db.skills[keyOf(root.q,first.issue)];
    report(r.kind==='return'?'原题已回访':'订正完成', '这次答对了。换一个新客人，看看能否自己解决。',s);
  }else{
    hintBar.textContent='✓ '+g.name+'接待完成 · '+answerWithUnit(r.q)+'。请选择下一位客人。';
  }
}
function report(title,msg,s){
  prTitle.textContent=title;
  prText.textContent=msg+(s?' 接下来练习'+nameSkill(s)+'。':'');
  review=s?.key||null;
  prRetryBtn.hidden=!nextSkill();
  prRetryBtn.textContent=s?'下一题 · '+phases[s.phase]:'继续其他待练项目';
  practiceResult.hidden=false;
}
function beginPractice(key){
  if(startScreen.hidden===false)startShopping();
  if(pending()){showTask(pending());return}
  const s=db.skills[key]?.status<4?db.skills[key]:nextSkill();
  if(!s)return;
  const q=variant(s);
  create(q,'practice','',{phase:s.phase,focus:s.key,origin:s.origin});
}


function openAiPanel(){
  stopVoice();
  $('groupLabel').textContent=profileName(state.group)+' · 本机记录 · 依据作答规则推荐';
  const list=db.records.filter(r=>r.events.length), bad=list.filter(r=>errors(r).length);
  const queue=activeSkills(),focus=queue[0],paused=pending();
  statTotal.textContent=list.length;statErrQ.textContent=bad.length;statErrTimes.textContent=queue.length;
  recoList.replaceChildren();
  startPracticeBtn.hidden=!focus&&!paused;
  if(paused){
    recoList.append(el('strong','',phaseTitle(paused)+' · '+paused.q.product),el('p','','已保留到第'+paused.step+'步。完成当前任务后，再安排专项练习。'));
    startPracticeBtn.textContent='继续当前任务';
  }else if(focus){
    const q=variant(focus);
    recoList.append(el('strong','',nameSkill(focus)),el('p','coachText',focus.phase===0?issues[focus.issue][1]:'先不看提示，换一种问法试一试。'));
    const track=el('div','track');
    phases.forEach((label,i)=>track.append(el('span',i===focus.phase?'now':i<focus.phase?'passed':'',(i<focus.phase?'✓ ':i+1+' ')+label)));
    recoList.append(track,el('p','preview',q.avatar+' '+q.customer+' · '+q.text));
    startPracticeBtn.textContent='开始'+phases[focus.phase];
  }else{
    recoList.append(el('p','',bad.length?'待练项目已全部完成，回到超市挑战新客人吧。':'目前没有待练项目。先到超市接待一位客人吧。'));
  }
  $('skills').replaceChildren();
  for(const s of [...queue,...Object.values(db.skills).filter(s=>s.status===4)]){
    const row=el('div','skill');
    row.append(el('strong','',nameSkill(s)),el('span',s.status===4?'passed':'',stages[s.status]));
    if(!paused&&s.status<4)row.append(button('练这一项',()=>beginPractice(s.key),'mini'));
    $('skills').append(row);
  }
  if(!Object.keys(db.skills).length)$('skills').append(el('p','','出现需要巩固的内容后，会在这里记录进步。'));
  eBars.replaceChildren();
  titles.forEach((t,i)=>{
    if(!i)return;
    const n=bad.filter(r=>errors(r).some(e=>e.step===i)).length;
    const line=el('div','e-bar-row'),bar=el('div','e-bar-track'),fill=el('div','e-bar-fill');
    fill.style.width=(100*n/Math.max(1,list.length))+'%';bar.append(fill);
    line.append(el('span','e-bar-label','E'+i+' '+t),bar,el('strong','',String(n)));eBars.append(line);
  });
  focusText.textContent='累计 '+bad.reduce((n,r)=>n+errors(r).length,0)+' 次需要修正或补充。每题同一步只计一次出错题次。表达由同伴、教师或自己确认。';
  errList.replaceChildren();
  for(const r of list.slice().reverse()){
    const card=el('details','record');
    const result=r.returned?'已回访':r.suspended?'转入提示':!r.end?'未完成':r.clean?(r.barHelp?'借图完成':'独立完成'):'提示后完成';
    card.append(el('summary','','#'+r.id+' '+phaseTitle(r)+' · '+r.q.product+' · '+result));
    const link=r.root||r.origin;
    if(link)card.append(el('p','', '关联 #'+link+(r.focus?' · '+issues[db.skills[r.focus].issue][0]:'')));
    card.append(el('p','',r.q.text));
    for(const e of r.events)card.append(el('div',e.issue?'miss':'hit',titles[e.step]+' · '+e.choice+(e.issue?' → '+issues[e.issue][0]+'。'+e.hint:' ✓')));
    errList.append(card);
  }
  if(!list.length)errList.textContent='还没有作答记录。';
  resetDataBtn.hidden=startScreen.hidden;
  resetDataBtn.textContent='清空 '+profileName(state.group)+'进度与记录';
  armed=false;
  aiPanel.hidden=false;aiPanel.scrollTop=0;
}
let armed=false;
function refreshScene(){
  groupPill.textContent='换组 · '+state.group;
  servedPill.textContent='已接待 '+state.served.size+'/'+ROUND_TARGET;
  renderHotspots();updateNavCounts();layoutStage();updateBadge();
}
function selectGroup(g){
  state.group=g;$('seat').value=g.slice(1);readGroup();
  updateLanding();
  document.querySelectorAll('.group-btn').forEach(b=>{
    const on=b.dataset.group===g[0];
    b.classList.toggle('selected',on);b.setAttribute('aria-checked',String(on));
  });
  continueBtn.hidden=!pending();
  continueBtn.textContent=pending()?'继续上次的'+phaseTitle(pending())+' · 第'+pending().step+'步':'';
  startBtn.textContent=state.served.size?'进入超市 · 已接待 '+state.served.size+' 位':'进入超市 · 开始营业';
}
function startShopping(){
  startScreen.hidden=true;mainScreen.hidden=false;aiPanel.hidden=true;
  buildSceneNav();selectScene(state.sceneId);refreshScene();preloadSceneImages();preloadProductImages();
  hintBar.textContent=pending()?'点击“继续上次任务”完成委托。':'点击发光圆点，听听客人想买什么。';
  if(state.served.size>=ROUND_TARGET&&!pending())doneOverlay.hidden=false;
}
function home(){
  closeGuest();practiceResult.hidden=doneOverlay.hidden=aiPanel.hidden=mainScreen.hidden=true;
  startScreen.hidden=false;selectGroup(state.group);
}
document.querySelectorAll('.group-btn').forEach(b=>b.onclick=()=>selectGroup(b.dataset.group+$('seat').value));
seedInput.value=settings.seed;
seedInput.onchange=()=>{settings.seed=seedInput.value.trim()||'20260904';saveSettings()};
startBtn.onclick=()=>{startShopping();playGuestVoice('assets/voices/narrator_start.mp3','欢迎来到湘西特产超市！','middleFemale')};
continueBtn.onclick=()=>{startShopping();if(pending())showTask(pending())};
groupPill.onclick=home;
replayBtn.onclick=playQuestion;
counterClose.onclick=closeGuest;
viewDataBtn.onclick=aiBtn.onclick=aiFloatBtn.onclick=goPracticeBtn.onclick=openAiPanel;
aiCloseBtn.onclick=()=>{aiPanel.hidden=true};
startPracticeBtn.onclick=()=>beginPractice();
prRetryBtn.onclick=()=>beginPractice(review);
prBackBtn.onclick=()=>{practiceResult.hidden=true;refreshScene();if(state.served.size>=ROUND_TARGET)doneOverlay.hidden=false};
$('doneCoach').onclick=openAiPanel;
$('doneHome').onclick=home;
resetBtn.onclick=()=>{
  db.round++;state.served.clear();state.sceneId=SCENE_LIST[0].id;
  saveRound();startShopping();
};
resetDataBtn.onclick=()=>{
  if(!armed){armed=true;resetDataBtn.textContent='再点一次确认清空 '+profileName(state.group);return}
  db=fresh();state.served.clear();state.sceneId=db.scene;saveRound();selectGroup(state.group);openAiPanel();
};
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape'||$('room').open)return;
  if(!aiPanel.hidden)aiCloseBtn.click();
  else if(!practiceResult.hidden)prBackBtn.click();
  else if(!counter.hidden)closeGuest();
});
window.addEventListener('resize',layoutStage);
sceneImg.addEventListener('load',()=>{
  sceneImgSize[state.sceneId]={w:sceneImg.naturalWidth,h:sceneImg.naturalHeight};
  layoutStage();centerScroller();
});
sceneImg.addEventListener('error',()=>{
  hintBar.textContent='场景图加载失败。请使用完整单文件版，或检查 assets 目录。';
});
// 由课堂入口初始化小组。


// 错因对应的短追问。学生先独立作答，再解释数的含义；用本题的量构造对照选项。
function showProbe(){
  const r=task, s=skillAt(r), q=r.q, p=q.unitPrice, n=q.quantity, u=q.unit, sum=p*n;
  let prompt,choices;
  const total=q.type==='total',unit=q.type==='unit';
  const parts=['每'+u+'的价钱','买了几'+u,'这些商品的总价'];
  const why=total?'每'+u+p+'元，合起来是'+n+'个'+p+'元':
    unit?'把'+sum+'元平均分成'+n+'份，求每份的钱数':
    '看'+sum+'元里面有几个'+p+'元，就能买几'+u;
  if(s.step===1){
    if(s.issue==='target'){
      prompt='小票上哪一栏需要你补齐？';
      choices=total?[parts[2],parts[1],parts[0]]:unit?[parts[0],parts[2],parts[1]]:[parts[1],parts[0],parts[2]];
    }else if(s.issue==='other'){
      prompt='下面哪一项不会改变这笔账？';
      choices=['收银台的编号',total?'每'+u+'的价钱':'实际花的钱数',unit?'购买数量':total?'购买数量':'每'+u+'的价钱'];
    }else{
      const aboutPrice=s.issue==='price'&&!unit||s.issue==='money'&&total;
      const aboutN=s.issue==='count'&&q.type!=='quantity'||s.issue==='price'&&unit;
      const k=aboutPrice?0:aboutN||total?1:2;
      prompt='这道题里的'+[p+'元',n+u,sum+'元'][k]+'表示什么？';
      choices=[parts[k],parts[(k+1)%3],parts[(k+2)%3]];
    }
  }else if(s.step===2){
    prompt='你选对了关系。下面哪句话说明了这样算的道理？';
    choices=[why,total?'已知一共花的钱，平均分给每一件商品':'把总钱数和另一个数相乘',
      total?'看看总钱数里面有几个单价':unit?'求总钱数里有几个已知的单价':'已经知道买了几件，求每件的价格'];
  }else if(s.step===4){
    prompt='如果把结果填回小票，应该写在哪里？';
    choices=total?['金额栏，写一共多少元','数量栏，写买了几'+u,'单价栏，写每'+u+'多少元']:
      unit?['单价栏，写每'+u+'多少元','金额栏，写一共多少元','数量栏，写买了几'+u]:
        ['数量栏，写买了几'+u,'单价栏，写每'+u+'多少元','金额栏，写一共多少元'];
  }else{
    prompt='哪句话能帮你把理由说清楚？';
    choices=[why,'题里只有两个数，所以直接相乘。','只要看到“一共”，就肯定用加法。'];
    if(s.issue==='reply'){
      prompt='怎样把答案说给客人听？';
      choices=total?['一共需要'+sum+'元','每'+u+sum+'元','买了'+sum+u]:unit?
        ['每'+u+p+'元','一共花了'+p+'元','买了'+p+u]:
        ['可以买'+n+u,'每'+u+n+'元','一共花了'+n+'元'];
    }
    if(s.issue==='given'||s.issue==='relation'){
      prompt=s.issue==='given'?'题中已经知道了哪两个量？':'你为什么选这条数量关系？';
      if(s.issue==='given')choices=total?['单价和数量','单价和总价','数量和总价']:unit?
        ['数量和总价','单价和数量','单价和总价']:['单价和总价','数量和总价','单价和数量'];
    }
  }
  const row=el('div','opt-btns');
  stepArea.replaceChildren(el('p','step-title','再想一步 · '+prompt),row);
  fb('','');
  for(const i of shuffle([0,1,2])){
    row.append(button(choices[i],()=>{
      if(i!==0)return incorrect('追问选了“'+choices[i]+'”',s.issue);
      const prev=r.probeChoice;
      r.probeChoice=null;r.probed=true;advance(prev+' · 追问答对“'+choices[i]+'”');
    },'opt-btn probe'));
  }
}

