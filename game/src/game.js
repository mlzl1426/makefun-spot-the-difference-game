import { SCENES, diffsOf } from "./scenes.js";
import { paintScene, paintMarkers } from "./painter.js";
import { sfx } from "./audio.js";

const $ = id => document.getElementById(id);
const params = new URLSearchParams(location.search);
const left = $("left").getContext("2d"), right = $("right").getContext("2d");

const state = {
  scene: Math.min(5, Math.max(0, +(params.get("scene") || 0))),
  found: new Set(), combo: +(params.get("combo") || 1), bestCombo: 1,
  score: +(params.get("score") || 0), misses: 0, hintsUsed: 0,
  timeLeft: +(params.get("time") || 90), hintIdx: -1, hintUntil: 0, hintReadyAt: 0,
  over: false, floats: [], crosses: [], startedAt: performance.now(),
};
let diffs = [];

function loadScene(idx, keepScore) {
  state.scene = idx;
  diffs = diffsOf(SCENES[idx]);
  state.found = new Set();
  state.combo = 1; state.misses = 0; state.hintsUsed = 0;
  state.timeLeft = 90; state.hintIdx = -1; state.over = false;
  state.floats = []; state.crosses = [];
  if (!keepScore) state.score = 0;
  $("banner").className = "hidden";
  document.querySelectorAll("#sceneBtns button").forEach((b, i) =>
    b.classList.toggle("active", i === idx));
  msg(`Scene ${idx + 1}: ${SCENES[idx].name} — find all ${diffs.length} differences before the timer ends!`);
  syncHud();
}
function msg(t) { $("msg").textContent = t; }
function syncHud() {
  const remain = diffs.length - state.found.size;
  $("remaining").textContent = remain;
  $("found").textContent = `${state.found.size} / ${diffs.length}`;
  const t = Math.max(0, Math.ceil(state.timeLeft));
  $("time").textContent = `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
  $("time").parentElement.classList.toggle("danger", t <= 15 && !state.over);
  $("combo").textContent = "x" + Math.min(5, state.combo);
  $("score").textContent = state.score;
  $("sceneName").textContent = `${state.scene + 1} · ${SCENES[state.scene].name}`;
  $("timerFill").style.width = (Math.max(0, state.timeLeft) / 90 * 100) + "%";
  const cd = Math.ceil((state.hintReadyAt - performance.now()) / 1000);
  $("hintCd").textContent = cd > 0 ? `(${cd}s)` : "ready";
  $("hintBtn").disabled = cd > 0 || state.over;
}
function pop(id) { const el = $(id); el.classList.remove("pop"); void el.offsetWidth; el.classList.add("pop"); }

function endRound(won) {
  state.over = true;
  const bonus = won ? Math.ceil(state.timeLeft) * 10 : 0;
  if (won) { state.score += bonus; sfx.win(); } else sfx.lose();
  const b = $("banner");
  b.className = "";
  b.innerHTML = won
    ? `<h1>★ SCENE CLEAR! ★</h1><p>${SCENES[state.scene].name}: all ${diffs.length} found<br>` +
      `Time bonus +${bonus} · Best combo x${Math.min(5, state.bestCombo)} · Misses ${state.misses}<br><b>SCORE ${state.score}</b></p>` +
      `<button id="nextBtn">${state.scene < 5 ? "NEXT SCENE ▶" : "PLAY AGAIN ↻"}</button>`
    : `<h1>⏰ TIME UP</h1><p>${state.found.size} of ${diffs.length} found — ${diffs.length - state.found.size} still hiding.<br><b>SCORE ${state.score}</b></p>` +
      `<button id="nextBtn">TRY AGAIN ↻</button>`;
  $("nextBtn").onclick = () => loadScene(won ? (state.scene + 1) % 6 : state.scene, true);
  syncHud();
}

function clickPanel(ev) {
  if (state.over) return;
  const r = ev.target.getBoundingClientRect();
  const x = (ev.clientX - r.left) * 560 / r.width, y = (ev.clientY - r.top) * 420 / r.height;
  const hit = diffs.findIndex((d, i) => !state.found.has(i) &&
    Math.hypot(x - d.x, y - d.y) <= Math.max(d.r, 30));
  if (hit >= 0) {
    state.found.add(hit);
    const mult = Math.min(5, state.combo);
    const pts = 100 * mult;
    state.score += pts;
    state.bestCombo = Math.max(state.bestCombo, state.combo);
    state.combo += 1;
    if (state.hintIdx === hit) state.hintIdx = -1;
    state.floats.push({ x: diffs[hit].x, y: diffs[hit].y - 30, text: `+${pts}`, born: performance.now() });
    msg(`Found ${state.found.size}/${diffs.length}: ${diffs[hit].label}! Combo x${Math.min(5, state.combo)} — keep the streak!`);
    sfx.find(state.combo); pop("remainingBox");
    if (state.found.size === diffs.length) endRound(true);
  } else {
    state.misses += 1; state.combo = 1; state.timeLeft -= 5;
    state.crosses.push({ x, y, born: performance.now() });
    msg(`Not a difference! −5 seconds, combo reset. ${diffs.length - state.found.size} still hiding…`);
    sfx.miss();
    if (state.timeLeft <= 0) endRound(false);
  }
  syncHud();
}
$("left").addEventListener("click", clickPanel);
$("right").addEventListener("click", clickPanel);

function useHint() {
  if (state.over || performance.now() < state.hintReadyAt) return;
  const open = diffs.map((d, i) => i).filter(i => !state.found.has(i));
  if (!open.length) return;
  state.hintIdx = open[Math.floor(Math.random() * open.length)];
  state.hintUntil = performance.now() + 3500;
  state.hintReadyAt = performance.now() + 20000;
  state.hintsUsed += 1; state.score = Math.max(0, state.score - 50);
  msg("Hint ring shown for 3.5s (−50 pts). Next hint in 20s.");
  sfx.hint(); syncHud();
}
$("hintBtn").onclick = useHint;
$("restartBtn").onclick = () => loadScene(state.scene, true);
addEventListener("keydown", ev => {
  if (ev.key === "h" || ev.key === "H") useHint();
  if (ev.key === "r" || ev.key === "R") loadScene(state.scene, true);
  const n = +ev.key;
  if (n >= 1 && n <= 6) loadScene(n - 1, true);
});

SCENES.forEach((s, i) => {
  const b = document.createElement("button");
  b.textContent = `${i + 1} ${s.name.split(" ")[0]}`;
  b.title = s.name;
  b.onclick = () => loadScene(i, true);
  $("sceneBtns").appendChild(b);
});

loadScene(state.scene, true);
// Screenshot / demo seeding via URL params (also handy for sharing a state).
if (params.has("found")) {
  const n = Math.min(diffs.length, +params.get("found"));
  for (let i = 0; i < n; i++) state.found.add(i);
}
if (params.has("combo")) state.combo = +params.get("combo");
if (params.has("score")) state.score = +params.get("score");
if (params.has("time")) state.timeLeft = +params.get("time");
if (params.get("hint") === "1") {
  const open = diffs.map((d, i) => i).filter(i => !state.found.has(i));
  state.hintIdx = open[0]; state.hintUntil = performance.now() + 600000;
  state.hintReadyAt = performance.now() + 12000;
}
if (params.get("banner") === "win") { diffs.forEach((d, i) => state.found.add(i)); endRound(true); }
syncHud();

let last = performance.now();
function frame(now) {
  const dt = (now - last) / 1000; last = now;
  if (!state.over && !params.has("freeze")) {
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) { state.timeLeft = 0; endRound(false); }
  }
  if (state.hintIdx >= 0 && now > state.hintUntil) state.hintIdx = -1;
  for (const [g, twin] of [[left, false], [right, true]]) {
    paintScene(g, SCENES[state.scene], twin);
    paintMarkers(g, diffs, state.found, state.hintIdx, now / 1000);
    for (const c of state.crosses) {
      if (now - c.born > 900) continue;
      g.strokeStyle = "#ff2e2e"; g.lineWidth = 7; g.lineCap = "round";
      g.beginPath(); g.moveTo(c.x - 16, c.y - 16); g.lineTo(c.x + 16, c.y + 16);
      g.moveTo(c.x + 16, c.y - 16); g.lineTo(c.x - 16, c.y + 16); g.stroke();
    }
    for (const f of state.floats) {
      const age = (now - f.born) / 1000;
      if (age > 1.4) continue;
      g.fillStyle = "#ffe45e"; g.strokeStyle = "#5a1030"; g.lineWidth = 5;
      g.font = "900 34px Verdana"; g.textAlign = "center";
      g.strokeText(f.text, f.x, f.y - age * 46); g.fillText(f.text, f.x, f.y - age * 46);
    }
  }
  state.crosses = state.crosses.filter(c => now - c.born <= 900);
  state.floats = state.floats.filter(f => now - f.born <= 1400);
  syncHud();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
