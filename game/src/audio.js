// Tiny WebAudio blips: find chime rises with combo, miss thuds, win arpeggio.
let ctx = null;
function tone(freq, t0, dur, type, vol) {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type || "sine"; o.frequency.value = freq;
  g.gain.setValueAtTime(vol || 0.12, ctx.currentTime + t0);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + t0 + dur);
  o.connect(g).connect(ctx.destination);
  o.start(ctx.currentTime + t0); o.stop(ctx.currentTime + t0 + dur);
}
export const sfx = {
  find(combo) { const base = 523 * Math.pow(1.12, Math.min(combo, 8)); tone(base, 0, 0.16); tone(base * 1.5, 0.07, 0.2); },
  miss() { tone(140, 0, 0.22, "square", 0.07); },
  hint() { tone(880, 0, 0.14, "triangle"); tone(1174, 0.1, 0.18, "triangle"); },
  win() { [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.3, "triangle", 0.14)); },
  lose() { [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.3, "triangle", 0.12)); },
};
