// Tapcade 112 — Shared Canvas 2D Visual Primitives (Presentation-only helpers)

export function mixHex(hex, targetHex, t) {
  const parse = (h) => {
    const s = h.replace("#", "");
    return [
      parseInt(s.slice(0, 2), 16) || 0,
      parseInt(s.slice(2, 4), 16) || 0,
      parseInt(s.slice(4, 6), 16) || 0,
    ];
  };
  const a = parse(hex);
  const b = parse(targetHex);
  const c = a.map((v, i) => Math.round(v + (b[i] - v) * t));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}

export function drawContactShadow(ctx, x, y, rx, ry, alpha = 0.3) {
  if (rx <= 0.5 || ry <= 0.5) return;
  ctx.save();
  const g = ctx.createRadialGradient(x, y, rx * 0.08, x, y, rx);
  g.addColorStop(0, `rgba(7, 11, 24, ${alpha})`);
  g.addColorStop(0.65, `rgba(7, 11, 24, ${alpha * 0.5})`);
  g.addColorStop(1, "rgba(7, 11, 24, 0)");
  ctx.fillStyle = g;
  ctx.translate(x, y);
  ctx.scale(1, ry / rx);
  ctx.beginPath();
  ctx.arc(0, 0, rx, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawEdgeVignette(ctx, w, h, strength = 0.24, tint = "5, 8, 22") {
  ctx.save();
  const g = ctx.createRadialGradient(
    w * 0.5,
    h * 0.45,
    Math.min(w, h) * 0.36,
    w * 0.5,
    h * 0.5,
    Math.max(w, h) * 0.78
  );
  g.addColorStop(0, `rgba(${tint}, 0)`);
  g.addColorStop(1, `rgba(${tint}, ${strength})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}

export function drawSpotlight(ctx, cx, cy, rInner, rOuter, color = "rgba(255,255,255,0.16)") {
  ctx.save();
  const g = ctx.createRadialGradient(cx, cy, rInner, cx, cy, rOuter);
  g.addColorStop(0, color);
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawGlossyBall(ctx, x, y, r, color, darkColor, rimColor = null, rimW = 1.6) {
  if (r <= 0.4) return;
  const gx = x - r * 0.34;
  const gy = y - r * 0.36;
  const g = ctx.createRadialGradient(gx, gy, r * 0.08, x, y, r);
  g.addColorStop(0, "#FFFFFF");
  g.addColorStop(0.28, mixHex(color, "#FFFFFF", 0.35));
  g.addColorStop(0.72, color);
  g.addColorStop(1, darkColor || mixHex(color, "#090D16", 0.5));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  if (rimColor) {
    ctx.strokeStyle = rimColor;
    ctx.lineWidth = rimW;
    ctx.stroke();
  }
  ctx.fillStyle = "rgba(255,255,255,0.65)";
  ctx.beginPath();
  ctx.ellipse(x - r * 0.32, y - r * 0.36, Math.max(1.2, r * 0.24), Math.max(0.8, r * 0.14), -0.55, 0, Math.PI * 2);
  ctx.fill();
}

export function drawBevelPanel(ctx, x, y, w, h, r, topCol, botCol, borderCol, lw = 2, shadowY = 4) {
  if (shadowY > 0) {
    ctx.fillStyle = "rgba(7, 11, 24, 0.28)";
    ctx.beginPath();
    ctx.roundRect(x + 1, y + shadowY, w, h, r);
    ctx.fill();
  }
  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, topCol);
  g.addColorStop(1, botCol);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
  if (borderCol && lw > 0) {
    ctx.strokeStyle = borderCol;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
  if (h >= 12 && w >= 12) {
    ctx.fillStyle = "rgba(255,255,255,0.28)";
    ctx.beginPath();
    ctx.roundRect(x + 3, y + 2, Math.max(4, w - 6), Math.max(2.5, Math.min(6, h * 0.2)), Math.max(1, r - 1));
    ctx.fill();
  }
}

export function drawParallaxClouds(ctx, w, h, t, count = 5, tint = "rgba(255,255,255,0.58)") {
  ctx.save();
  ctx.fillStyle = tint;
  for (let i = 0; i < count; i++) {
    const cx = ((i * 137 + t * (10 + (i % 3) * 5)) % (w + 140)) - 70;
    const cy = 44 + (i * 53) % Math.max(60, h * 0.35);
    const s = 0.75 + (i % 3) * 0.25;
    ctx.beginPath();
    ctx.arc(cx - 18 * s, cy + 4 * s, 14 * s, 0, Math.PI * 2);
    ctx.arc(cx, cy - 4 * s, 20 * s, 0, Math.PI * 2);
    ctx.arc(cx + 20 * s, cy + 5 * s, 13 * s, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawStarfield(ctx, w, h, t, count = 64, twinkle = true) {
  ctx.save();
  for (let i = 0; i < count; i++) {
    const x = (i * 97 + 23) % w;
    const y = (i * 151 + 41) % h;
    const r = (i % 7 === 0) ? 1.8 : (i % 3 === 0 ? 1.2 : 0.8);
    const alpha = twinkle ? 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.2 + i * 1.7)) : 0.75;
    ctx.fillStyle = i % 9 === 0 ? `rgba(125,211,252,${alpha})` : i % 11 === 0 ? `rgba(253,224,71,${alpha})` : `rgba(248,250,252,${alpha})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
