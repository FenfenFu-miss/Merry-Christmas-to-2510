/* extras.js —— 圣诞签 · 许愿星河 · 彩蛋（配合 index.html 使用） */
(() => {
'use strict';
if (window.__xmasExtras) return;
window.__xmasExtras = true;

const body = document.body;
const TAU = Math.PI * 2;
const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const easeOutCubic = x => 1 - Math.pow(1 - x, 3);
const easeInOut = x => (x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const isBless = () => body.classList.contains('s-bless');

/* =====================================================
   样式
===================================================== */
const css = document.createElement('style');
css.textContent = `
#xc{position:fixed;inset:0;z-index:8;pointer-events:none}
.xd{position:fixed;z-index:12;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 18px);transform:translate(-50%,14px);
  display:flex;align-items:center;gap:4px;padding:6px;border-radius:999px;border:1px solid rgba(200,225,255,.3);
  background:linear-gradient(135deg,rgba(170,210,255,.2),rgba(110,150,230,.08));
  -webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);
  box-shadow:0 10px 36px rgba(10,30,90,.45),inset 0 1px 0 rgba(255,255,255,.28);
  opacity:0;pointer-events:none;transition:opacity .4s,transform .4s}
body.s-bless .xd{opacity:1;transform:translate(-50%,0);pointer-events:auto;
  transition:opacity 1.2s ease 2.2s,transform 1.2s cubic-bezier(.2,.8,.2,1) 2.2s}
.xd button{appearance:none;border:0;background:none;color:#eaf4ff;font-family:var(--serif);font-size:15px;letter-spacing:.2em;
  padding:11px 20px 11px calc(20px + .2em);border-radius:999px;cursor:pointer;transition:background .3s}
.xd button:hover,.xd button:focus-visible{background:rgba(170,210,255,.2);outline:none}
.xd i{width:1px;height:18px;background:rgba(200,225,255,.3)}

.xw-count{position:fixed;z-index:9;left:50%;top:calc(env(safe-area-inset-top,0px) + 22px);transform:translateX(-50%);
  font-family:var(--serif);font-size:12px;letter-spacing:.3em;color:rgba(214,232,255,.85);opacity:0;transition:opacity 1s;
  pointer-events:none;text-shadow:0 0 12px rgba(130,180,255,.6);white-space:nowrap}
body.s-bless .xw-count.has{opacity:.85}

.xo{position:fixed;inset:0;z-index:30;display:flex;align-items:center;justify-content:center;
  background:rgba(2,6,16,.64);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);
  opacity:0;pointer-events:none;transition:opacity .5s ease}
.xo.on{opacity:1;pointer-events:auto}
.xp{appearance:none;cursor:pointer;font-family:var(--serif);font-size:14px;letter-spacing:.2em;color:#eaf4ff;
  padding:10px 22px 10px calc(22px + .2em);border-radius:999px;border:1px solid rgba(200,225,255,.4);
  background:rgba(170,210,255,.14);transition:background .3s,transform .3s}
.xp:hover,.xp:focus-visible{background:rgba(170,210,255,.28);transform:translateY(-1px);outline:none}
.xp.main{background:linear-gradient(135deg,rgba(170,210,255,.34),rgba(110,150,230,.16));border-color:rgba(230,243,255,.6)}

.xs-wrap{display:flex;flex-direction:column;align-items:center}
.xs-stack{display:grid;place-items:center;perspective:900px}
.xs-scene{grid-area:1/1;display:flex;flex-direction:column;align-items:center;gap:28px;transition:opacity .5s,transform .5s}
.xs-scene.gone{opacity:0;transform:scale(.8);pointer-events:none}
.xs-tube{position:relative;width:92px;height:150px;margin-top:76px;cursor:pointer;transform-origin:50% 100%;
  border-radius:16px 16px 22px 22px;background:linear-gradient(160deg,rgba(210,232,255,.36),rgba(110,150,230,.12));
  border:1px solid rgba(210,232,255,.5);box-shadow:0 0 50px rgba(120,170,255,.3),inset 0 1px 0 rgba(255,255,255,.5);
  display:flex;align-items:center;justify-content:center;font-family:var(--serif);font-size:32px;color:#eaf4ff;
  text-shadow:0 0 14px rgba(150,200,255,.8)}
.xs-tube b{position:absolute;bottom:100%;margin-bottom:-14px;width:9px;height:66px;border-radius:5px 5px 0 0;
  background:linear-gradient(#f4f9ff,#a8c8ff);box-shadow:0 0 10px rgba(150,200,255,.5)}
.xs-tube.shake{animation:xshake .42s ease-in-out infinite}
@keyframes xshake{0%,100%{transform:rotate(0)}20%{transform:rotate(-9deg) translateY(-5px)}45%{transform:rotate(8deg)}70%{transform:rotate(-6deg) translateY(-3px)}}
.xs-hint{font-family:var(--serif);font-size:15px;letter-spacing:.24em;padding-left:.24em;color:rgba(228,240,255,.86)}
.xs-card{grid-area:1/1;width:min(80vw,320px);padding:30px 26px 24px;text-align:center;border-radius:22px;
  background:linear-gradient(155deg,rgba(210,232,255,.22),rgba(100,140,220,.08) 60%,rgba(210,232,255,.14));
  border:1px solid rgba(215,235,255,.45);
  box-shadow:0 0 80px rgba(110,170,255,.3),0 24px 60px rgba(5,20,70,.55),inset 0 1px 0 rgba(255,255,255,.4);
  opacity:0;transform:rotateY(80deg) scale(.8);pointer-events:none;
  transition:opacity .7s ease,transform .9s cubic-bezier(.2,.9,.25,1.1)}
.xs-card.show{opacity:1;transform:none;pointer-events:auto}
.xs-top{font-size:12px;letter-spacing:.3em;padding-left:.3em;color:#9ec4ff}
.xs-lv{margin-top:16px;font-family:var(--serif);font-size:44px;letter-spacing:.14em;padding-left:.14em;line-height:1.1;
  background:linear-gradient(100deg,#9fc7ff,#fff 50%,#bcd9ff);-webkit-background-clip:text;background-clip:text;
  color:transparent;-webkit-text-fill-color:transparent;filter:drop-shadow(0 0 14px rgba(140,190,255,.5))}
.xs-lv.top{background:linear-gradient(100deg,#ffd98f,#fff6dc 50%,#ffe3a6);-webkit-background-clip:text;background-clip:text;
  filter:drop-shadow(0 0 16px rgba(255,210,130,.55))}
.xs-kind{margin-top:8px;font-family:var(--serif);font-size:17px;letter-spacing:.4em;padding-left:.4em;color:#dcebff}
.xs-line{margin:18px auto;width:56%;height:1px;background:linear-gradient(90deg,transparent,rgba(220,238,255,.8),transparent)}
.xs-poem{font-family:var(--serif);font-size:18px;line-height:1.8;color:#f2f8ff;text-shadow:0 0 14px rgba(130,180,255,.4)}
.xs-do{margin-top:14px;display:flex;gap:10px;align-items:flex-start;text-align:left;font-size:13px;line-height:1.7;color:rgba(226,240,255,.88)}
.xs-do span{flex:none;width:22px;height:22px;line-height:21px;text-align:center;border-radius:50%;border:1px solid rgba(200,225,255,.5);
  font-family:var(--serif);font-size:12px;color:#cfe4ff}
.xs-foot{margin-top:20px;font-size:11px;letter-spacing:.2em;color:rgba(190,215,255,.6)}
.xs-act{margin-top:24px;display:flex;gap:10px;justify-content:center;opacity:0;transform:translateY(8px);pointer-events:none;
  transition:opacity .5s ease .5s,transform .5s ease .5s}
.xs-act.show{opacity:1;transform:none;pointer-events:auto}

.xw-panel{width:min(88vw,420px);padding:28px 24px 22px;border-radius:24px;text-align:center;
  background:linear-gradient(150deg,rgba(200,226,255,.2),rgba(100,140,220,.07) 60%,rgba(200,226,255,.12));
  border:1px solid rgba(210,232,255,.4);box-shadow:0 0 80px rgba(110,170,255,.25),0 24px 60px rgba(5,20,70,.5),inset 0 1px 0 rgba(255,255,255,.35);
  transform:translateY(14px) scale(.96);transition:transform .6s cubic-bezier(.2,.9,.25,1.1)}
.xo.on .xw-panel{transform:none}
.xw-panel h3{font-family:var(--serif);font-weight:400;font-size:22px;letter-spacing:.3em;padding-left:.3em;color:#f2f8ff}
.xw-panel p{margin-top:8px;font-size:13px;letter-spacing:.16em;color:rgba(214,232,255,.7)}
#xwIn{margin-top:20px;width:100%;padding:14px 16px;font-family:var(--serif);font-size:16px;color:#f2f8ff;text-align:center;
  background:rgba(150,190,255,.1);border:1px solid rgba(200,225,255,.35);border-radius:14px;outline:none;transition:border-color .3s,box-shadow .3s}
#xwIn:focus{border-color:rgba(230,243,255,.8);box-shadow:0 0 24px rgba(130,180,255,.35)}
#xwIn::placeholder{color:rgba(214,232,255,.45)}
.xw-chips{margin-top:14px;display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.xw-chips button{appearance:none;cursor:pointer;font-family:var(--serif);font-size:12px;letter-spacing:.1em;color:rgba(226,240,255,.85);
  padding:6px 12px;border-radius:999px;border:1px solid rgba(200,225,255,.28);background:rgba(170,210,255,.08);transition:background .3s}
.xw-chips button:hover{background:rgba(170,210,255,.22)}
.xw-act{margin-top:22px;display:flex;justify-content:center;gap:10px}

.xtoast{position:fixed;z-index:40;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 86px);transform:translate(-50%,10px);
  padding:10px 20px;border-radius:999px;font-family:var(--serif);font-size:14px;letter-spacing:.14em;color:#f2f8ff;
  background:rgba(20,40,90,.55);border:1px solid rgba(200,225,255,.35);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);
  opacity:0;pointer-events:none;transition:opacity .5s,transform .5s;white-space:nowrap;max-width:92vw}
.xtoast.on{opacity:1;transform:translate(-50%,0)}
.xtip{position:fixed;z-index:20;transform:translate(-50%,0);padding:8px 14px;border-radius:12px;max-width:80vw;
  font-family:var(--serif);font-size:14px;letter-spacing:.08em;color:#f2f8ff;background:rgba(20,40,90,.6);
  border:1px solid rgba(200,225,255,.35);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);
  opacity:0;pointer-events:none;transition:opacity .4s}
.xtip.on{opacity:1}
.xhint{margin-top:16px;font-size:12px;letter-spacing:.12em;color:rgba(200,222,255,.55)}
@media (prefers-reduced-motion:reduce){.xs-tube.shake{animation:none}}
`;
document.head.appendChild(css);

/* =====================================================
   DOM
===================================================== */
const holder = document.createElement('div');
holder.innerHTML =
  '<canvas id="xc"></canvas>' +
  '<div class="xw-count" id="xwCount"></div>' +
  '<div class="xd" id="xd"><button type="button" id="xdSign">抽圣诞签</button><i></i><button type="button" id="xdWish">许个愿</button></div>' +

  '<div class="xo" id="xSignO"><div class="xs-wrap">' +
    '<div class="xs-stack">' +
      '<div class="xs-scene" id="xsScene">' +
        '<div class="xs-tube" id="xsTube">' +
          '<b style="left:12px;transform:rotate(-9deg)"></b><b style="left:26px;transform:rotate(-3deg);height:74px"></b>' +
          '<b style="left:41px;transform:rotate(2deg);height:60px"></b><b style="left:56px;transform:rotate(6deg);height:72px"></b>' +
          '<b style="left:70px;transform:rotate(11deg)"></b>福</div>' +
        '<div class="xs-hint" id="xsHint">诚心默念一个愿望，轻触签筒</div>' +
      '</div>' +
      '<div class="xs-card" id="xsCard"></div>' +
    '</div>' +
    '<div class="xs-act" id="xsAct"><button class="xp" type="button" id="xsAgain">再抽一次</button><button class="xp main" type="button" id="xsKeep">收下</button></div>' +
  '</div></div>' +

  '<div class="xo" id="xWishO"><div class="xw-panel">' +
    '<h3>写下一个愿望</h3><p>它会化作粒子，飞向星河</p>' +
    '<input id="xwIn" type="text" maxlength="14" placeholder="比如：期末稳稳上岸" autocomplete="off">' +
    '<div class="xw-chips" id="xwChips"></div>' +
    '<div class="xw-act"><button class="xp" type="button" id="xwCancel">取消</button><button class="xp main" type="button" id="xwGo">放飞</button></div>' +
  '</div></div>' +

  '<div class="xtoast" id="xToast"></div><div class="xtip" id="xTip"></div>';
while (holder.firstChild) body.appendChild(holder.firstChild);

const $ = id => document.getElementById(id);
const cv = $('xc'), ctx = cv.getContext('2d');
const signO = $('xSignO'), wishO = $('xWishO');
const toastEl = $('xToast'), tipEl = $('xTip'), countEl = $('xwCount');

let W = 0, H = 0, DPR = 1;
function resize() {
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  W = window.innerWidth; H = window.innerHeight;
  cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
  cv.style.width = W + 'px'; cv.style.height = H + 'px';
}
window.addEventListener('resize', resize);
resize();

function glow(r, g, b, size) {
  size = size || 64;
  const c = document.createElement('canvas'); c.width = c.height = size;
  const x = c.getContext('2d');
  const gr = x.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gr.addColorStop(0, 'rgba(' + r + ',' + g + ',' + b + ',1)');
  gr.addColorStop(.25, 'rgba(' + r + ',' + g + ',' + b + ',.55)');
  gr.addColorStop(.6, 'rgba(' + r + ',' + g + ',' + b + ',.12)');
  gr.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
  x.fillStyle = gr; x.fillRect(0, 0, size, size);
  return c;
}
const spWhite = glow(238, 247, 255), spBlue = glow(140, 190, 255), spCyan = glow(130, 235, 245),
      spLav = glow(190, 175, 255), spGold = glow(255, 215, 140);
const FW = [spWhite, spBlue, spCyan, spLav, spGold];

/* =====================================================
   小工具：提示
===================================================== */
let toastTimer = 0;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('on'), 2600);
}
let tipTimer = 0;
function showTip(x, y, text) {
  tipEl.textContent = '「' + text + '」';
  tipEl.style.left = clamp(x, 80, W - 80) + 'px';
  tipEl.style.top = (y + 22) + 'px';
  tipEl.classList.add('on');
  clearTimeout(tipTimer);
  tipTimer = setTimeout(() => tipEl.classList.remove('on'), 2800);
}

/* =====================================================
   画布特效：烟花 / 流星 / 雪堆 / 愿望粒子
===================================================== */
const fx = [], rockets = [], meteors = [], mounds = [], jobs = [], stars = [];
let showerId = 0;

function puff(x, y, n, sprite) {
  for (let i = 0; i < n; i++) {
    const a = rand(Math.PI, TAU), s = rand(30, 110);
    fx.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 0, max: rand(.6, 1.1), s: rand(4, 8), sp: sprite || spWhite, g: 160 });
  }
  kick();
}
function explode(x, y) {
  const n = Math.round(rand(70, 110));
  const ring = Math.random() < .35;
  const a = FW[Math.floor(Math.random() * FW.length)], b = FW[Math.floor(Math.random() * FW.length)];
  for (let i = 0; i < n; i++) {
    const ang = rand(0, TAU), sp = ring ? rand(200, 235) : rand(50, 270);
    fx.push({ x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, life: 0, max: rand(1.1, 1.9),
      s: rand(5, 9), sp: i % 2 ? a : b, g: 90 });
  }
  fx.push({ x, y, vx: 0, vy: 0, life: 0, max: .45, s: 46, sp: spWhite, g: 0 });
}
function launchFirework(x, ty) {
  rockets.push({ x, y: H + 10, ty, vy: -rand(560, 720) });
  kick();
}
function spawnMeteor() {
  const ang = rand(.42, .62), sp = rand(750, 1150);
  meteors.push({ x: rand(W * .3, W * 1.05), y: rand(-40, H * .35), vx: -Math.cos(ang) * sp, vy: Math.sin(ang) * sp,
    life: 0, max: rand(.9, 1.5), len: rand(.12, .2) });
  kick();
}
function shower(n, span) {
  const id = showerId;
  for (let i = 0; i < n; i++) setTimeout(() => { if (id === showerId && isBless()) spawnMeteor(); }, i * (span / n) + rand(0, 160));
}
function celebrate() {
  const id = showerId;
  for (let i = 0; i < 7; i++) {
    setTimeout(() => { if (id === showerId && isBless()) launchFirework(rand(W * .12, W * .88), rand(H * .16, H * .5)); }, i * 380);
  }
  shower(16, 4200);
  toast('彩蛋触发 ✦ 愿新的一年全是惊喜');
}
function addMound(x) {
  mounds.push({ x, w: rand(60, 110), h: rand(18, 36), age: 0 });
  if (mounds.length > 14) mounds.shift();
  puff(x, H - 14, 12, spWhite);
}

/* 愿望文字 → 粒子点阵 */
function textPoints(text) {
  const fam = '"Songti SC","STSong","Noto Serif SC","SimSun",serif';
  const targetW = Math.min(W * .86, 620);
  const c = document.createElement('canvas');
  const g = c.getContext('2d');
  let fs = 96;
  g.font = '700 ' + fs + 'px ' + fam;
  let w = g.measureText(text).width;
  fs = Math.max(18, Math.min(96, fs * targetW / Math.max(w, 1)));
  g.font = '700 ' + fs + 'px ' + fam;
  w = g.measureText(text).width;
  c.width = Math.ceil(w) + 24; c.height = Math.ceil(fs * 1.4);
  g.font = '700 ' + fs + 'px ' + fam;
  g.textBaseline = 'middle'; g.textAlign = 'center'; g.fillStyle = '#fff';
  g.fillText(text, c.width / 2, c.height / 2);
  const data = g.getImageData(0, 0, c.width, c.height).data;
  let step = Math.max(2, Math.round(fs / 26));
  let pts = [];
  for (let tries = 0; tries < 8; tries++) {
    pts = [];
    for (let y = 0; y < c.height; y += step) {
      for (let x = 0; x < c.width; x += step) {
        if (data[(y * c.width + x) * 4 + 3] > 120) pts.push({ x: x - c.width / 2, y: y - c.height / 2 });
      }
    }
    if (pts.length <= 1700) break;
    step++;
  }
  if (!pts.length) pts.push({ x: 0, y: 0 });
  return pts;
}

function pickStarPos() {
  const x0 = W * .08, x1 = W * .92, y0 = Math.max(76, H * .1), y1 = Math.max(y0 + 10, H * .27);
  let best = { x: W / 2, y: y0 }, bd = -1;
  for (let i = 0; i < 16; i++) {
    const x = rand(x0, x1), y = rand(y0, y1);
    let md = 1e9;
    for (let k = 0; k < stars.length; k++) md = Math.min(md, Math.hypot(stars[k].xf * W - x, stars[k].yf * H - y));
    if (md > bd) { bd = md; best = { x, y }; }
  }
  return best;
}

function launchWish(text) {
  const pts = textPoints(text);
  const tgt = pickStarPos();
  const cx = W / 2, cy = H * .45;
  const job = { t: 0, text, tx: tgt.x, ty: tgt.y, ps: [] };
  for (let i = 0; i
