// Procedural painter: draws one scene panel, applying twin differences.
function circle(g, x, y, r, c) { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
function rect(g, x, y, w, h, c) { g.fillStyle = c; g.fillRect(x, y, w, h); }
function tri(g, x, y, w, h, c) {
  g.fillStyle = c; g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x + w / 2, y); g.lineTo(x, y - h); g.closePath(); g.fill();
}
function line(g, x1, y1, x2, y2, c, w) {
  g.strokeStyle = c; g.lineWidth = w || 3; g.lineCap = "round";
  g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
}

const DRAW = {
  sun(g, e) { circle(g, e.x, e.y, e.s, e.c); circle(g, e.x, e.y, e.s * 0.72, "#ffe45e");
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4;
      line(g, e.x + Math.cos(a) * e.s * 1.12, e.y + Math.sin(a) * e.s * 1.12,
              e.x + Math.cos(a) * e.s * 1.38, e.y + Math.sin(a) * e.s * 1.38, "#ffd94d", 5); } },
  moon(g, e) { circle(g, e.x, e.y, e.s, e.c); circle(g, e.x + e.s * 0.45, e.y - e.s * 0.25, e.s * 0.8, "#2a2a5e"); },
  cloud(g, e) { circle(g, e.x - e.s * 0.7, e.y + 4, e.s * 0.62, e.c); circle(g, e.x, e.y - 6, e.s * 0.8, e.c);
    circle(g, e.x + e.s * 0.72, e.y + 5, e.s * 0.58, e.c); rect(g, e.x - e.s, e.y, e.s * 2, e.s * 0.55, e.c); },
  star(g, e) { g.fillStyle = e.c; g.beginPath();
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? e.s * 0.45 : e.s;
      g[i ? "lineTo" : "moveTo"](e.x + Math.cos(a) * r, e.y + Math.sin(a) * r); }
    g.closePath(); g.fill(); },
  bird(g, e) { line(g, e.x - e.s, e.y, e.x, e.y - e.s * 0.55, e.c, 4); line(g, e.x, e.y - e.s * 0.55, e.x + e.s, e.y, e.c, 4); },
  mountain(g, e) { tri(g, e.x, e.y, e.s * 2, e.s * 1.25, e.c); tri(g, e.x, e.y - e.s * 0.82, e.s * 0.62, e.s * 0.43, "#ffffff"); },
  lighthouse(g, e) { rect(g, e.x - 13, e.y - e.s * 1.7, 26, e.s * 1.7, "#ffffff");
    rect(g, e.x - 13, e.y - e.s * 1.7, 26, 15, e.c); rect(g, e.x - 13, e.y - e.s * 1.05, 26, 15, e.c);
    rect(g, e.x - 13, e.y - e.s * 0.42, 26, 15, e.c); tri(g, e.x, e.y - e.s * 1.7, 40, 24, "#33415c");
    circle(g, e.x, e.y - e.s * 1.82, 8, "#ffe45e"); },
  house(g, e) { rect(g, e.x - e.s * 0.75, e.y - e.s, e.s * 1.5, e.s, e.c);
    tri(g, e.x, e.y - e.s, e.s * 1.85, e.s * 0.72, "#8a4a3c");
    rect(g, e.x - 8, e.y - e.s * 0.52, 16, e.s * 0.52, "#5a3d27");
    rect(g, e.x - e.s * 0.58, e.y - e.s * 0.82, 14, 14, "#ffe45e"); rect(g, e.x + e.s * 0.34, e.y - e.s * 0.82, 14, 14, "#ffe45e"); },
  tree(g, e) { rect(g, e.x - 5, e.y - e.s * 0.7, 10, e.s * 0.7, "#7a4a2b");
    circle(g, e.x, e.y - e.s * 1.15, e.s * 0.72, e.c); circle(g, e.x - e.s * 0.5, e.y - e.s * 0.8, e.s * 0.48, e.c);
    circle(g, e.x + e.s * 0.5, e.y - e.s * 0.8, e.s * 0.48, e.c);
    circle(g, e.x - 10, e.y - e.s * 1.1, 5, "#ff5d8f"); circle(g, e.x + 12, e.y - e.s * 0.95, 5, "#ffd94d"); },
  pine(g, e) { rect(g, e.x - 4, e.y - e.s * 0.4, 8, e.s * 0.4, "#6b4a2f");
    tri(g, e.x, e.y - e.s * 0.3, e.s * 1.25, e.s * 0.85, e.c); tri(g, e.x, e.y - e.s * 0.85, e.s * 0.95, e.s * 0.8, e.c);
    tri(g, e.x, e.y - e.s * 1.35, e.s * 0.62, e.s * 0.72, e.c); circle(g, e.x, e.y - e.s * 2.02, 5, "#ffffff"); },
  palm(g, e) { line(g, e.x, e.y, e.x + 8, e.y - e.s * 1.35, "#8a5a3c", 8);
    for (let i = 0; i < 6; i++) { const a = Math.PI * (0.08 + i * 0.17);
      line(g, e.x + 8, e.y - e.s * 1.35, e.x + 8 + Math.cos(a) * e.s, e.y - e.s * 1.35 - Math.sin(a) * e.s * 0.55 + 12, e.c, 6); }
    circle(g, e.x + 2, e.y - e.s * 1.28, 7, "#c98a4b"); circle(g, e.x + 15, e.y - e.s * 1.28, 7, "#c98a4b"); },
  cactus(g, e) { rect(g, e.x - 8, e.y - e.s * 1.5, 16, e.s * 1.5, e.c);
    rect(g, e.x - 22, e.y - e.s * 1.05, 12, e.s * 0.55, e.c); rect(g, e.x + 11, e.y - e.s * 1.25, 12, e.s * 0.6, e.c);
    circle(g, e.x, e.y - e.s * 1.55, 7, "#ff5d8f"); },
  tent(g, e) { tri(g, e.x, e.y, e.s * 1.9, e.s * 1.35, e.c); tri(g, e.x, e.y, e.s * 0.8, e.s * 0.85, "#3c2a20");
    line(g, e.x, e.y - e.s * 1.35, e.x, e.y - e.s * 1.62, "#5a3d27", 4); },
  boat(g, e) { tri(g, e.x + 3, e.y - 6, e.s * 0.95, e.s * 1.15, e.c); tri(g, e.x - 4, e.y - 6, e.s * 0.7, e.s * 0.9, "#ffffff");
    line(g, e.x, e.y + 4, e.x, e.y - e.s * 1.25, "#5a3d27", 4);
    g.fillStyle = "#7a4a2b"; g.beginPath(); g.moveTo(e.x - e.s * 0.85, e.y + 2); g.lineTo(e.x + e.s * 0.85, e.y + 2);
    g.lineTo(e.x + e.s * 0.55, e.y + 20); g.lineTo(e.x - e.s * 0.55, e.y + 20); g.closePath(); g.fill(); },
  lamp(g, e) { line(g, e.x, e.y, e.x, e.y - e.s * 1.5, "#33415c", 5);
    circle(g, e.x, e.y - e.s * 1.62, e.s * 0.42, e.c); circle(g, e.x, e.y - e.s * 1.62, e.s * 0.62, "rgba(255,228,94,.28)"); },
  lantern(g, e) { line(g, e.x, e.y - e.s * 1.7, e.x, e.y - e.s * 0.8, "#2b2b4c", 2);
    g.fillStyle = e.c; g.beginPath(); g.ellipse(e.x, e.y, e.s * 0.72, e.s, 0, 0, 7); g.fill();
    rect(g, e.x - 7, e.y - e.s - 4, 14, 6, "#8a5a00"); rect(g, e.x - 7, e.y + e.s - 2, 14, 6, "#8a5a00");
    circle(g, e.x, e.y, e.s * 0.34, "rgba(255,255,255,.75)"); },
  flag(g, e) { line(g, e.x, e.y + e.s, e.x, e.y - e.s, "#5a3d27", 4);
    g.fillStyle = e.c; g.beginPath(); g.moveTo(e.x, e.y - e.s); g.lineTo(e.x + e.s * 1.7, e.y - e.s * 0.55);
    g.lineTo(e.x, e.y - e.s * 0.1); g.closePath(); g.fill(); },
  wave(g, e) { g.strokeStyle = e.c; g.lineWidth = 5; g.lineCap = "round"; g.beginPath();
    g.arc(e.x - e.s * 0.5, e.y, e.s * 0.5, Math.PI, 0); g.arc(e.x + e.s * 0.5, e.y, e.s * 0.5, Math.PI, 0); g.stroke(); },
  fish(g, e) { g.fillStyle = e.c; g.beginPath(); g.ellipse(e.x, e.y, e.s, e.s * 0.55, -0.4, 0, 7); g.fill();
    tri(g, e.x - e.s * 1.05, e.y + 6, e.s * 0.8, e.s * 0.9, e.c); circle(g, e.x + e.s * 0.45, e.y - 3, 3, "#16233c"); },
  flower(g, e) { line(g, e.x, e.y + e.s, e.x, e.y, "#2e7d4f", 4);
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3;
      circle(g, e.x + Math.cos(a) * e.s * 0.62, e.y + Math.sin(a) * e.s * 0.62, e.s * 0.48, e.c); }
    circle(g, e.x, e.y, e.s * 0.42, "#ffe45e"); },
  mushroom(g, e) { rect(g, e.x - 6, e.y - e.s * 0.5, 12, e.s * 0.9, "#fff1d6");
    g.fillStyle = e.c; g.beginPath(); g.arc(e.x, e.y - e.s * 0.4, e.s, Math.PI, 0); g.fill();
    circle(g, e.x - 7, e.y - e.s * 0.85, 4, "#fff"); circle(g, e.x + 8, e.y - e.s * 0.7, 3, "#fff"); },
  cat(g, e) { g.fillStyle = e.c; g.beginPath(); g.ellipse(e.x, e.y, e.s * 0.95, e.s * 0.62, 0, 0, 7); g.fill();
    circle(g, e.x + e.s * 0.85, e.y - e.s * 0.55, e.s * 0.55, e.c);
    tri(g, e.x + e.s * 0.62, e.y - e.s * 0.95, 12, 14, e.c); tri(g, e.x + e.s * 1.08, e.y - e.s * 0.95, 12, 14, e.c);
    line(g, e.x - e.s * 0.9, e.y - 2, e.x - e.s * 1.45, e.y - e.s * 0.9, e.c, 6);
    circle(g, e.x + e.s * 0.98, e.y - e.s * 0.6, 3, "#16233c"); },
  balloon(g, e) { g.fillStyle = e.c; g.beginPath(); g.ellipse(e.x, e.y, e.s * 0.78, e.s, 0, 0, 7); g.fill();
    line(g, e.x, e.y + e.s, e.x - 6, e.y + e.s * 2.1, "#33415c", 2);
    circle(g, e.x - e.s * 0.3, e.y - e.s * 0.35, e.s * 0.22, "rgba(255,255,255,.7)"); },
  kite(g, e) { g.fillStyle = e.c; g.beginPath(); g.moveTo(e.x, e.y - e.s); g.lineTo(e.x + e.s * 0.75, e.y);
    g.lineTo(e.x, e.y + e.s * 1.25); g.lineTo(e.x - e.s * 0.75, e.y); g.closePath(); g.fill();
    line(g, e.x, e.y + e.s * 1.25, e.x - 16, e.y + e.s * 2.6, "#33415c", 2); },
  umbrella(g, e) { g.fillStyle = e.c; g.beginPath(); g.arc(e.x, e.y, e.s, Math.PI, 0); g.fill();
    line(g, e.x, e.y, e.x, e.y + e.s * 1.15, "#5a3d27", 5);
    g.strokeStyle = "rgba(255,255,255,.65)"; g.lineWidth = 3;
    for (const dx of [-0.6, 0, 0.6]) { g.beginPath(); g.moveTo(e.x, e.y - e.s); g.lineTo(e.x + dx * e.s, e.y); g.stroke(); } },
  fence(g, e) { for (let i = -2; i <= 2; i++) rect(g, e.x + i * 16 - 4, e.y - e.s, 8, e.s, e.c);
    rect(g, e.x - 42, e.y - e.s * 0.72, 84, 6, e.c); rect(g, e.x - 42, e.y - e.s * 0.3, 84, 6, e.c); },
  rock(g, e) { g.fillStyle = e.c; g.beginPath(); g.moveTo(e.x - e.s, e.y); g.lineTo(e.x - e.s * 0.4, e.y - e.s * 0.8);
    g.lineTo(e.x + e.s * 0.5, e.y - e.s * 0.65); g.lineTo(e.x + e.s, e.y); g.closePath(); g.fill(); },
  snowman(g, e) { circle(g, e.x, e.y, e.s * 0.85, e.c); circle(g, e.x, e.y - e.s * 1.05, e.s * 0.58, e.c);
    circle(g, e.x - 7, e.y - e.s * 1.15, 3.5, "#16233c"); circle(g, e.x + 7, e.y - e.s * 1.15, 3.5, "#16233c");
    tri(g, e.x + 14, e.y - e.s * 1.02, 22, 7, "#f4821f"); rect(g, e.x - 16, e.y - e.s * 1.72, 32, 7, "#33415c");
    rect(g, e.x - 11, e.y - e.s * 2.05, 22, e.s * 0.42, "#33415c");
    line(g, e.x - e.s * 0.7, e.y - e.s * 0.5, e.x - e.s * 1.5, e.y - e.s * 1.05, "#7a4a2b", 5);
    line(g, e.x + e.s * 0.7, e.y - e.s * 0.5, e.x + e.s * 1.5, e.y - e.s * 1.05, "#7a4a2b", 5); },
  book(g, e) { rect(g, e.x - 15, e.y - e.s * 1.35, 30, e.s * 1.35, e.c);
    rect(g, e.x - 15, e.y - e.s * 1.35, 30, 7, "rgba(255,255,255,.55)");
    rect(g, e.x - 15, e.y - 12, 30, 7, "rgba(0,0,0,.25)"); circle(g, e.x, e.y - e.s * 0.68, 6, "#ffe45e"); },
};

export function paintScene(g, scene, twin) {
  const grad = g.createLinearGradient(0, 0, 0, 420);
  grad.addColorStop(0, scene.sky[0]); grad.addColorStop(1, scene.sky[1]);
  rect(g, 0, 0, 560, 420, grad);
  rect(g, 0, scene.groundY, 560, 420 - scene.groundY, scene.ground);
  rect(g, 0, scene.groundY + 46, 560, 420 - scene.groundY - 46, scene.ground2);
  if (scene.name === "Clockwork Library") {
    for (const y of [122, 212, 302]) rect(g, 96, y, 368, 12, "#4a3220");
    circle(g, 280, 56, 34, "#f4e1c1"); circle(g, 280, 56, 29, "#fff6d9");
    line(g, 280, 56, 280, 36, "#33415c", 5); line(g, 280, 56, 296, 64, "#33415c", 5);
  }
  for (const el of scene.els) {
    let e = el;
    if (el.d && twin) {
      if (el.d.k === "hide") continue;
      if (el.d.k === "color") e = { ...el, c: el.d.alt };
      if (el.d.k === "size") e = { ...el, s: el.s * el.d.alt };
      if (el.d.k === "move") e = { ...el, x: el.x + el.d.alt };
    }
    if (el.d && el.d.k === "extra" && !twin) continue;
    DRAW[el.t](g, e);
  }
}

export function paintMarkers(g, diffs, found, hintIdx, pulse) {
  diffs.forEach((d, i) => {
    if (found.has(i)) {
      g.strokeStyle = "#ff2e7e"; g.lineWidth = 6;
      g.beginPath(); g.arc(d.x, d.y, d.r, 0, 7); g.stroke();
      g.strokeStyle = "#ffffff"; g.lineWidth = 2;
      g.beginPath(); g.arc(d.x, d.y, d.r + 5, 0, 7); g.stroke();
      circle(g, d.x + d.r * 0.72, d.y - d.r * 0.72, 14, "#ff2e7e");
      g.fillStyle = "#fff"; g.font = "900 17px Verdana"; g.textAlign = "center"; g.textBaseline = "middle";
      g.fillText(String(i + 1), d.x + d.r * 0.72, d.y - d.r * 0.72 + 1);
    } else if (i === hintIdx) {
      const rr = d.r + 16 + Math.sin(pulse * 6) * 7;
      g.strokeStyle = "#ffe45e"; g.lineWidth = 7; g.setLineDash([14, 9]);
      g.beginPath(); g.arc(d.x, d.y, rr, 0, 7); g.stroke(); g.setLineDash([]);
      g.fillStyle = "#ffe45e"; g.font = "900 20px Verdana"; g.textAlign = "center";
      g.fillText("HINT", d.x, d.y - rr - 14);
    }
  });
}
