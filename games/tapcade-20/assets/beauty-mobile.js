// Tapcade 112 — Ad Deck Visual Beauty Pass Renderers (Chunky glossy hyper-casual mobile-ad polish)
import {
  mixHex,
  drawContactShadow,
  drawEdgeVignette,
  drawSpotlight,
  drawGlossyBall,
  drawBevelPanel,
  drawParallaxClouds,
} from "./beauty-shared.js";

// ============================================================================
// #02 MOB CANNON (Pe)
// ============================================================================
export function renderMobCannon(ctx, s) {
  const W = 440, H = 640, t = s.time || 0;
  // Depth Plane 1: Sunlit stone fortress parapets flanking courtyard
  const sideGrad = ctx.createLinearGradient(0, 0, 0, H);
  sideGrad.addColorStop(0, "#1E293B");
  sideGrad.addColorStop(1, "#334155");
  ctx.fillStyle = sideGrad;
  ctx.fillRect(0, 0, W, H);

  // Flanking emerald turret lawns & battlements
  ctx.fillStyle = "#166534";
  ctx.fillRect(0, 0, 24, H);
  ctx.fillRect(416, 0, 24, H);
  for (let y = 16; y < H; y += 56) {
    ctx.fillStyle = "#22C55E";
    ctx.beginPath();
    ctx.arc(10, y, 7, 0, Math.PI * 2);
    ctx.arc(430, y + 24, 7, 0, Math.PI * 2);
    ctx.fill();
  }

  // Depth Plane 2: Sunlit stone courtyard runway with cobblestone joints & wall shadows
  const roadG = ctx.createLinearGradient(28, 0, 412, 0);
  roadG.addColorStop(0, "#CBD5E1");
  roadG.addColorStop(0.25, "#F1F5F9");
  roadG.addColorStop(0.8, "#E2E8F0");
  roadG.addColorStop(1, "#94A3B8");
  ctx.fillStyle = roadG;
  ctx.fillRect(28, 0, 384, H);

  // Cast shadow along left wall + stone curb trim
  ctx.fillStyle = "rgba(15, 23, 42, 0.22)";
  ctx.fillRect(28, 0, 11, H);
  drawBevelPanel(ctx, 20, 0, 10, H, 2, "#E2E8F0", "#64748B", "#475569", 1, 0);
  drawBevelPanel(ctx, 410, 0, 10, H, 2, "#CBD5E1", "#475569", "#334155", 1, 0);

  // Subtle flagstone lanes & direction arrows
  ctx.strokeStyle = "rgba(148, 163, 184, 0.26)";
  ctx.lineWidth = 1.5;
  for (let y = 24; y < H; y += 52) {
    ctx.beginPath();
    ctx.moveTo(28, y);
    ctx.lineTo(412, y);
    ctx.stroke();
  }
  ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
  ctx.lineWidth = 3;
  for (let y = 120; y < 530; y += 110) {
    ctx.beginPath();
    ctx.moveTo(202, y + 10);
    ctx.lineTo(220, y);
    ctx.lineTo(238, y + 10);
    ctx.stroke();
  }

  // Danger defense laser strip
  ctx.save();
  ctx.shadowColor = "#EF4444";
  ctx.shadowBlur = 8;
  ctx.strokeStyle = "rgba(220, 38, 38, 0.55)";
  ctx.setLineDash([10, 7]);
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(28, 558);
  ctx.lineTo(412, 558);
  ctx.stroke();
  ctx.restore();

  // Crimson Citadel Keep at top
  drawBevelPanel(ctx, 134, 16, 172, 76, 16, "#EF4444", "#991B1B", "#7F1D1D", 3, 6);
  // Battlement crenelations
  for (let i = 0; i < 4; i++) {
    drawBevelPanel(ctx, 146 + i * 40, 8, 24, 14, 4, "#F87171", "#B91C1C", "#7F1D1D", 2, 2);
  }
  const hpRatio = Math.max(0, s.hp / s.maxHp);
  ctx.fillStyle = "#450A0A";
  ctx.beginPath();
  ctx.roundRect(162, 66, 116, 14, 7);
  ctx.fill();
  const barG = ctx.createLinearGradient(164, 68, 276, 68);
  barG.addColorStop(0, "#FCA5A5");
  barG.addColorStop(1, "#F87171");
  ctx.fillStyle = barG;
  ctx.beginPath();
  ctx.roundRect(164, 68, 112 * hpRatio, 10, 5);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.font = '900 22px "Bricolage Grotesque", sans-serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(`${s.hp}`, 220, 44);

  // Glossy translucent multiplier gates with chrome pillars & shadows
  for (const g of s.gates) {
    ctx.fillStyle = "rgba(15, 23, 42, 0.2)";
    ctx.beginPath();
    ctx.roundRect(g.x + 3, g.y - 6, g.w, 26, 6);
    ctx.fill();
    const gg = ctx.createLinearGradient(g.x, g.y - 13, g.x, g.y + 13);
    gg.addColorStop(0, "rgba(56, 189, 248, 0.42)");
    gg.addColorStop(1, "rgba(2, 132, 199, 0.22)");
    ctx.fillStyle = gg;
    ctx.beginPath();
    ctx.roundRect(g.x, g.y - 13, g.w, 26, 6);
    ctx.fill();
    ctx.strokeStyle = "#0284C7";
    ctx.lineWidth = 2.5;
    ctx.stroke();
    drawBevelPanel(ctx, g.x - 6, g.y - 17, 10, 34, 4, "#38BDF8", "#0369A1", "#0C4A6E", 1.5, 2);
    drawBevelPanel(ctx, g.x + g.w - 4, g.y - 17, 10, 34, 4, "#38BDF8", "#0369A1", "#0C4A6E", 1.5, 2);
    ctx.fillStyle = "#0C4A6E";
    ctx.font = '900 18px "Bricolage Grotesque", sans-serif';
    ctx.fillText(`×${g.mult}`, g.x + g.w / 2, g.y + 1);
  }

  // Shaded spheres for blue/red squads with grounded ellipse shadows
  for (const m of s.units) {
    const r = m.giant ? 12 : 6.5;
    drawContactShadow(ctx, m.x + 1.5, m.y + r * 0.72, r * 1.05, r * 0.46, 0.28);
    const c = m.team === "blue" ? (m.giant ? "#2563EB" : "#3B82F6") : "#EF4444";
    const dc = m.team === "blue" ? "#1E3A8A" : "#991B1B";
    drawGlossyBall(ctx, m.x, m.y, r, c, dc, "#FFFFFF", m.giant ? 2.4 : 1.3);
    if (m.giant) {
      ctx.fillStyle = "#FEF08A";
      ctx.fillRect(m.x - 4, m.y - r - 3, 8, 3);
    }
  }

  // Hit particles
  for (const p of s.particles) {
    ctx.globalAlpha = Math.max(0, p.life * 2.5);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Cannon turret with cast shadow, chrome muzzle & amber giant-charge meter
  const cx = s.cannonX;
  const chargeFrac = (s.shots % 9) / 9;
  drawContactShadow(ctx, cx + 2, 604, 30, 11, 0.36);
  drawBevelPanel(ctx, cx - 26, 566, 52, 38, 11, "#1E293B", "#0F172A", "#475569", 2, 4);
  drawBevelPanel(ctx, cx - 15, 538, 30, 38, 8, "#60A5FA", "#1D4ED8", "#1E3A8A", 2, 2);
  ctx.fillStyle = "#94A3B8";
  ctx.beginPath();
  ctx.roundRect(cx - 17, 536, 34, 7, 3);
  ctx.fill();
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.roundRect(cx - 19, 591, 38, 7, 3);
  ctx.fill();
  ctx.fillStyle = "#FACC15";
  ctx.beginPath();
  ctx.roundRect(cx - 19, 591, 38 * chargeFrac, 7, 3);
  ctx.fill();

  if (!s.firing && s.shots === 0) {
    const pulse = 1 + Math.sin(t * 5) * 0.02;
    ctx.save();
    ctx.translate(220, 502);
    ctx.scale(pulse, pulse);
    drawBevelPanel(ctx, -118, -17, 236, 34, 17, "#1E293B", "#0F172A", "#38BDF8", 2, 4);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = '700 13px "Plus Jakarta Sans", sans-serif';
    ctx.fillText("Hold & drag or Space to fire", 0, 1);
    ctx.restore();
  }
  drawEdgeVignette(ctx, W, H, 0.16);
}

// ============================================================================
// #03 TALL RUNNER (Fe)
// ============================================================================
export function renderTallRunner(ctx, s) {
  const W = 440, H = 640, t = s.time || 0;
  // Depth Plane 1: Coastal sky & ocean flank
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#0284C7");
  sky.addColorStop(0.5, "#38BDF8");
  sky.addColorStop(1, "#BAE6FD");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);
  drawParallaxClouds(ctx, W, H, t, 4, "rgba(255,255,255,0.42)");

  // Lush cliff hedges on left/right sides
  const grassL = ctx.createLinearGradient(0, 0, 56, 0);
  grassL.addColorStop(0, "#16A34A");
  grassL.addColorStop(1, "#4ADE80");
  ctx.fillStyle = grassL;
  ctx.fillRect(0, 0, 56, H);
  const grassR = ctx.createLinearGradient(384, 0, 440, 0);
  grassR.addColorStop(0, "#4ADE80");
  grassR.addColorStop(1, "#16A34A");
  ctx.fillStyle = grassR;
  ctx.fillRect(384, 0, 56, H);

  for (let y = -60 + ((s.scroll * 1.1) % 72); y < H + 40; y += 72) {
    drawContactShadow(ctx, 26, y + 6, 14, 7, 0.22);
    drawGlossyBall(ctx, 26, y, 12, "#22C55E", "#15803D", "#166534", 1.5);
    drawContactShadow(ctx, 414, y + 36, 14, 7, 0.22);
    drawGlossyBall(ctx, 414, y + 30, 12, "#22C55E", "#15803D", "#166534", 1.5);
  }

  // Depth Plane 2: Elevated Sky Runway Deck
  ctx.fillStyle = "rgba(15, 23, 42, 0.22)";
  ctx.fillRect(48, 0, 10, H);
  ctx.fillRect(384, 0, 10, H);
  const trackG = ctx.createLinearGradient(56, 0, 384, 0);
  trackG.addColorStop(0, "#E2E8F0");
  trackG.addColorStop(0.5, "#F8FAFC");
  trackG.addColorStop(1, "#CBD5E1");
  ctx.fillStyle = trackG;
  ctx.fillRect(56, 0, 328, H);

  drawBevelPanel(ctx, 50, 0, 10, H, 2, "#F1F5F9", "#94A3B8", "#64748B", 1.5, 0);
  drawBevelPanel(ctx, 380, 0, 10, H, 2, "#E2E8F0", "#64748B", "#475569", 1.5, 0);

  const dashOff = s.scroll % 64;
  ctx.fillStyle = "#CBD5E1";
  for (let y = -64 + dashOff; y < H; y += 64) {
    ctx.beginPath();
    ctx.roundRect(216, y, 8, 30, 4);
    ctx.fill();
  }

  // Finish checkerboard tape
  const fy = 520 - s.finishDist + s.scroll;
  if (fy > -40 && fy < H + 40) {
    for (let i = 0; i < 12; i++) {
      ctx.fillStyle = i % 2 === 0 ? "#0F172A" : "#FFFFFF";
      ctx.fillRect(56 + (328 / 12) * i, fy - 12, 328 / 12, 12);
      ctx.fillStyle = i % 2 === 1 ? "#0F172A" : "#FFFFFF";
      ctx.fillRect(56 + (328 / 12) * i, fy, 328 / 12, 12);
    }
  }

  // Track objects: buzzsaws, cyan gems, +/- gates
  for (const b of s.items) {
    if (b.used) continue;
    const ny = b.y + s.scroll;
    if (ny < -50 || ny > H + 50) continue;
    if (b.kind === "saw") {
      const cx = b.x + b.w / 2;
      drawContactShadow(ctx, cx + 2, ny + 8, 20, 8, 0.3);
      ctx.save();
      ctx.translate(cx, ny);
      ctx.rotate(s.sawAngle);
      for (let i = 0; i < 8; i++) {
        ctx.rotate(Math.PI / 4);
        ctx.fillStyle = "#DC2626";
        ctx.beginPath();
        ctx.roundRect(-4.5, -23, 9, 46, 2);
        ctx.fill();
      }
      drawGlossyBall(ctx, 0, 0, 12, "#F8FAFC", "#94A3B8", "#475569", 2);
      ctx.restore();
    } else if (b.kind === "gem") {
      const cx = b.x + b.w / 2;
      drawContactShadow(ctx, cx, ny + 18, 12, 5, 0.25);
      const dg = ctx.createLinearGradient(cx - 12, ny - 14, cx + 12, ny + 14);
      dg.addColorStop(0, "#67E8F9");
      dg.addColorStop(0.5, "#06B6D4");
      dg.addColorStop(1, "#0E7490");
      ctx.fillStyle = dg;
      ctx.beginPath();
      ctx.moveTo(cx, ny - 16);
      ctx.lineTo(cx + 13, ny);
      ctx.lineTo(cx, ny + 16);
      ctx.lineTo(cx - 13, ny);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#164E63";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,0.65)";
      ctx.beginPath();
      ctx.moveTo(cx, ny - 12);
      ctx.lineTo(cx + 5, ny - 2);
      ctx.lineTo(cx - 2, ny - 2);
      ctx.closePath();
      ctx.fill();
    } else {
      const good = b.kind === "growH" || b.kind === "growW";
      drawBevelPanel(
        ctx,
        b.x,
        ny - 19,
        b.w,
        38,
        10,
        good ? "#22C55E" : "#EF4444",
        good ? "#15803D" : "#B91C1C",
        good ? "#14532D" : "#7F1D1D",
        2,
        4
      );
      ctx.fillStyle = "#FFFFFF";
      ctx.font = '900 17px "Bricolage Grotesque", sans-serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const lbl = b.kind === "growH" ? `↑ +${b.value}` : b.kind === "growW" ? `↔ +${b.value}` : `↓ -${b.value}`;
      ctx.fillText(lbl, b.x + b.w / 2, ny + 1);
    }
  }

  // Glossy runner character with articulated limbs, rim shine & cast shadow
  const stride = Math.sin(s.scroll * 0.08) * 6;
  const px = s.px, ph = s.h, pw = s.w, topY = 520 - ph;
  drawContactShadow(ctx, px, 527, pw * 0.9, 8, 0.32);

  ctx.strokeStyle = "#15803D";
  ctx.lineWidth = Math.max(5.5, pw * 0.3);
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(px - pw * 0.25, 520 - ph * 0.35);
  ctx.lineTo(px - pw * 0.32, 520 + stride);
  ctx.moveTo(px + pw * 0.25, 520 - ph * 0.35);
  ctx.lineTo(px + pw * 0.32, 520 - stride);
  ctx.stroke();

  drawBevelPanel(ctx, px - pw / 2, topY + 14, pw, ph * 0.56, 9, "#4ADE80", "#16A34A", "#14532D", 2, 2);
  drawGlossyBall(ctx, px, topY + 6, 12, "#4ADE80", "#16A34A", "#14532D", 2);
  // Expressive eyes facing down-track
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.arc(px - 3.5, topY + 5, 1.8, 0, Math.PI * 2);
  ctx.arc(px + 3.5, topY + 5, 1.8, 0, Math.PI * 2);
  ctx.fill();

  // Sleek progress meter
  const prog = Math.min(1, s.scroll / s.finishDist);
  drawBevelPanel(ctx, 126, 12, 188, 16, 8, "#1E293B", "#0F172A", "#475569", 1.5, 2);
  const pg = ctx.createLinearGradient(130, 15, 310, 15);
  pg.addColorStop(0, "#4ADE80");
  pg.addColorStop(1, "#22C55E");
  ctx.fillStyle = pg;
  ctx.beginPath();
  ctx.roundRect(130, 15, 180 * prog, 10, 5);
  ctx.fill();
}

// ============================================================================
// #04 HOLE SWALLOW (Ie)
// ============================================================================
export function renderHoleSwallow(ctx, s) {
  const W = 560, H = 560, N = s.worldSize, t = s.time || 0;
  ctx.fillStyle = "#CBD5E1";
  ctx.fillRect(0, 0, W, H);
  ctx.save();
  const camX = Math.max(0, Math.min(540, s.hx - 280));
  const camY = Math.max(0, Math.min(540, s.hy - 280));
  ctx.translate(-camX, -camY);

  // Depth Plane 1: Asphalt streets + zebra crossings
  ctx.fillStyle = "#64748B";
  ctx.fillRect(0, 0, N, N);
  ctx.strokeStyle = "rgba(255,255,255,0.45)";
  ctx.setLineDash([14, 14]);
  ctx.lineWidth = 3;
  for (let i = 110; i < N; i += 220) {
    ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(N, i); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, N); ctx.stroke();
  }
  ctx.setLineDash([]);

  // Depth Plane 2: Raised sidewalk & park lawn blocks with drop shadow
  for (let gx = 0; gx < N; gx += 220) {
    for (let gy = 0; gy < N; gy += 220) {
      drawBevelPanel(ctx, gx + 30, gy + 30, 160, 160, 14, "#F1F5F9", "#CBD5E1", "#94A3B8", 2, 5);
      ctx.fillStyle = ((gx + gy) / 220) % 2 === 0 ? "#DCFCE7" : "#E2E8F0";
      ctx.beginPath();
      ctx.roundRect(gx + 40, gy + 40, 140, 140, 10);
      ctx.fill();
    }
  }

  // Glowing accretion vortex around player hole
  const r = s.radius;
  const vortex = ctx.createRadialGradient(s.hx, s.hy, r * 0.4, s.hx, s.hy, r + 16);
  vortex.addColorStop(0, "#020617");
  vortex.addColorStop(0.72, "#09090B");
  vortex.addColorStop(0.86, "#4F46E5");
  vortex.addColorStop(1, "rgba(129, 140, 248, 0)");
  ctx.fillStyle = vortex;
  ctx.beginPath();
  ctx.arc(s.hx, s.hy, r + 16, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#818CF8";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(s.hx, s.hy, r + 1, t * 2, t * 2 + Math.PI * 1.4);
  ctx.stroke();

  // Props sorted gently with cast ground shadows & 3D roofs/gloss
  for (const p of s.props) {
    if (p.swallowed && p.fallProgress >= 1) continue;
    const sc = p.swallowed ? Math.max(0, 1 - p.fallProgress) : 1;
    const pr = p.radius * sc;
    if (pr < 1) continue;
    ctx.save();
    ctx.translate(p.x, p.y);
    if (!p.swallowed) {
      drawContactShadow(ctx, 3, 5, pr * 1.05, pr * 0.85, 0.25);
    }
    if (p.kind === "house") {
      drawBevelPanel(ctx, -pr, -pr, pr * 2, pr * 2, 6, mixHex(p.color, "#FFFFFF", 0.25), mixHex(p.color, "#0F172A", 0.25), "#0F172A", 2, 0);
      ctx.fillStyle = mixHex(p.color, "#FFFFFF", 0.48);
      ctx.beginPath();
      ctx.roundRect(-pr * 0.62, -pr * 0.62, pr * 1.24, pr * 1.24, 4);
      ctx.fill();
      ctx.fillStyle = "#FEF08A";
      ctx.fillRect(-pr * 0.35, -pr * 0.35, pr * 0.25, pr * 0.25);
      ctx.fillRect(pr * 0.1, -pr * 0.35, pr * 0.25, pr * 0.25);
    } else if (p.kind === "car") {
      drawBevelPanel(ctx, -pr, -pr * 0.65, pr * 2, pr * 1.3, 6, mixHex(p.color, "#FFFFFF", 0.2), mixHex(p.color, "#090D16", 0.3), "#0F172A", 1.5, 0);
      ctx.fillStyle = "#E0F2FE";
      ctx.beginPath();
      ctx.roundRect(-pr * 0.42, -pr * 0.45, pr * 0.84, pr * 0.9, 3);
      ctx.fill();
    } else if (p.kind === "tree") {
      drawGlossyBall(ctx, 0, 0, pr, p.color, "#14532D", "#052E16", 1.5);
      drawGlossyBall(ctx, -pr * 0.22, -pr * 0.22, pr * 0.55, "#4ADE80", p.color);
    } else {
      drawGlossyBall(ctx, 0, 0, pr, p.color, mixHex(p.color, "#0F172A", 0.45), "rgba(15,23,42,0.5)", 1.5);
    }
    ctx.restore();
  }
  ctx.restore();

  drawBevelPanel(ctx, 12, 12, 148, 30, 8, "#1E293B", "#0F172A", "#4F46E5", 1.5, 2);
  ctx.fillStyle = "#FFFFFF";
  ctx.font = '800 12px "JetBrains Mono", monospace';
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(`SIZE ${(r / 10).toFixed(1)}m · ${s.eaten}`, 22, 27);
  drawEdgeVignette(ctx, W, H, 0.14);
}

// ============================================================================
// #05 PAPER TURF (Be)
// ============================================================================
export function renderPaperTurf(ctx, s) {
  const N = s.gridSize, C = s.cellSize, S = s.boardPx;
  // Depth Plane 1: Crisp studio drafting mat background
  const bg = ctx.createLinearGradient(0, 0, S, S);
  bg.addColorStop(0, "#FFFFFF");
  bg.addColorStop(1, "#E2E8F0");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, S, S);

  // Subtle graph paper grid
  ctx.strokeStyle = "rgba(148, 163, 184, 0.24)";
  ctx.lineWidth = 1;
  for (let i = 0; i <= N; i += 2) {
    ctx.beginPath(); ctx.moveTo(i * C, 0); ctx.lineTo(i * C, S); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i * C); ctx.lineTo(S, i * C); ctx.stroke();
  }

  // Cast shadow under claimed turf cells + extruded 3D tiles
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const idx = y * N + x;
      const own = s.owner[idx];
      if (own > 0) {
        const col = s.players[own - 1].color;
        ctx.fillStyle = "rgba(15, 23, 42, 0.14)";
        ctx.fillRect(x * C + 2, y * C + 3, C, C);
        ctx.fillStyle = col;
        ctx.fillRect(x * C, y * C, C, C);
        if (y === 0 || s.owner[(y - 1) * N + x] !== own) {
          ctx.fillStyle = "rgba(255,255,255,0.34)";
          ctx.fillRect(x * C, y * C, C, 3);
        }
        if (y === N - 1 || s.owner[(y + 1) * N + x] !== own) {
          ctx.fillStyle = "rgba(15,23,42,0.28)";
          ctx.fillRect(x * C, y * C + C - 3, C, 3);
        }
      }
      const tr = s.trail[idx];
      if (tr > 0) {
        const tc = s.players[tr - 1].trailColor;
        ctx.fillStyle = "rgba(15, 23, 42, 0.16)";
        ctx.beginPath();
        ctx.roundRect(x * C + 3, y * C + 4, 11, 11, 3);
        ctx.fill();
        ctx.fillStyle = tc;
        ctx.beginPath();
        ctx.roundRect(x * C + 2, y * C + 2, 11, 11, 3);
        ctx.fill();
      }
    }
  }

  // Glossy shaded avatar blocks
  for (const p of s.players) {
    if (!p.alive) continue;
    const x = p.x * C, y = p.y * C;
    drawContactShadow(ctx, x + C * 0.5, y + C * 0.95, 9, 4, 0.35);
    drawBevelPanel(ctx, x, y, C, C, 4, "#FFFFFF", mixHex(p.color, "#FFFFFF", 0.65), p.color, 3, 2);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(x + C * 0.5 + p.dx * 2.5, y + C * 0.5 + p.dy * 2.5, 2.6, 0, Math.PI * 2);
    ctx.fill();
  }
  drawEdgeVignette(ctx, S, S, 0.1);
}

// ============================================================================
// #09 PIN PULL (Ze)
// ============================================================================
export function renderPinPull(ctx, s) {
  const W = 440, H = 600;
  // Depth Plane 1: Torchlit stone cavern
  const caveG = ctx.createLinearGradient(0, 0, 0, H);
  caveG.addColorStop(0, "#1E293B");
  caveG.addColorStop(0.6, "#334155");
  caveG.addColorStop(1, "#0F172A");
  ctx.fillStyle = caveG;
  ctx.fillRect(0, 0, W, H);
  drawSpotlight(ctx, 220, 260, 30, 280, "rgba(253, 224, 71, 0.12)");

  // Cutaway vaulted hopper chamber
  ctx.fillStyle = "rgba(7, 11, 24, 0.38)";
  ctx.beginPath();
  ctx.moveTo(56, 56); ctx.lineTo(384, 56); ctx.lineTo(384, 394);
  ctx.lineTo(279, 494); ctx.lineTo(161, 494); ctx.lineTo(56, 394);
  ctx.closePath();
  ctx.fill();

  const chG = ctx.createLinearGradient(60, 60, 380, 490);
  chG.addColorStop(0, "#E2E8F0");
  chG.addColorStop(1, "#CBD5E1");
  ctx.fillStyle = chG;
  ctx.beginPath();
  ctx.moveTo(60, 60); ctx.lineTo(380, 60); ctx.lineTo(380, 390);
  ctx.lineTo(275, 490); ctx.lineTo(165, 490); ctx.lineTo(60, 390);
  ctx.closePath();
  ctx.fill();

  // Golden treasure vault bucket
  drawBevelPanel(ctx, 148, 500, 144, 76, [6, 6, 22, 22], "#1E293B", "#0F172A", "#F59E0B", 4, 6);
  ctx.fillStyle = "#FDE68A";
  ctx.font = '800 18px "JetBrains Mono", monospace';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(`${s.saved} / ${s.total}`, 220, 539);

  // Carved bevelled rock walls
  ctx.lineCap = "round";
  for (const w of s.walls) {
    ctx.strokeStyle = "rgba(15, 23, 42, 0.35)";
    ctx.lineWidth = 13;
    ctx.beginPath(); ctx.moveTo(w.x1, w.y1 + 3); ctx.lineTo(w.x2, w.y2 + 3); ctx.stroke();
    ctx.strokeStyle = "#475569";
    ctx.lineWidth = 10;
    ctx.beginPath(); ctx.moveTo(w.x1, w.y1); ctx.lineTo(w.x2, w.y2); ctx.stroke();
    ctx.strokeStyle = "#94A3B8";
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(w.x1 - 1, w.y1 - 2); ctx.lineTo(w.x2 - 1, w.y2 - 2); ctx.stroke();
  }

  // Polished metallic gold pins & ring handles
  for (const pin of s.pins) {
    if (pin.pullAnim >= 1) continue;
    const dir = pin.handleX < 220 ? -1 : 1;
    const dx = pin.pullAnim * 180 * dir;
    ctx.save();
    ctx.translate(dx, 0);
    ctx.strokeStyle = "rgba(15,23,42,0.3)";
    ctx.lineWidth = 12;
    ctx.beginPath(); ctx.moveTo(pin.x1, pin.y1 + 3); ctx.lineTo(pin.x2, pin.y2 + 3); ctx.stroke();
    ctx.strokeStyle = "#D97706";
    ctx.lineWidth = 10;
    ctx.beginPath(); ctx.moveTo(pin.x1, pin.y1); ctx.lineTo(pin.x2, pin.y2); ctx.stroke();
    ctx.strokeStyle = "#FEF08A";
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(pin.x1, pin.y1 - 2); ctx.lineTo(pin.x2, pin.y2 - 2); ctx.stroke();
    drawContactShadow(ctx, pin.handleX, pin.handleY + 5, 20, 14, 0.3);
    drawGlossyBall(ctx, pin.handleX, pin.handleY, 18, "#FBBF24", "#B45309", "#78350F", 3.5);
    ctx.restore();
  }

  // Shaded spheres & glowing lava
  for (const b of s.balls) {
    if (b.dead || b.scored) continue;
    drawContactShadow(ctx, b.x + 1.5, b.y + 4, b.r * 0.95, b.r * 0.7, 0.25);
    if (b.kind === "lava") {
      drawSpotlight(ctx, b.x, b.y, b.r * 0.5, b.r * 2.1, "rgba(251, 146, 60, 0.42)");
      drawGlossyBall(ctx, b.x, b.y, b.r, "#FB923C", "#991B1B", "#FEF08A", 2);
    } else {
      drawGlossyBall(ctx, b.x, b.y, b.r, b.color, mixHex(b.color, "#0F172A", 0.45), "rgba(15,23,42,0.32)", 1.5);
    }
  }

  drawBevelPanel(ctx, 20, 12, 400, 32, 16, "#1E293B", "#0F172A", "#F59E0B", 1.5, 2);
  ctx.fillStyle = "#F8FAFC";
  ctx.font = '700 12.5px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    s.level >= 2 ? "Dye grey balls with color first — keep red lava sealed!" : "Pull the top pin first so colors dye the grey balls!",
    220,
    29
  );
  drawEdgeVignette(ctx, W, H, 0.2);
}

// ============================================================================
// #10 SAVE PUP (Qe)
// ============================================================================
export function renderSavePup(ctx, s) {
  const W = 480, H = 560, t = s.time || 0;
  // Depth Plane 1: Sunny sky gradient & sunbeams + rolling hills
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#38BDF8");
  sky.addColorStop(0.55, "#BAE6FD");
  sky.addColorStop(1, "#FEF9C3");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);
  drawSpotlight(ctx, 70, 80, 16, 150, "rgba(254, 240, 138, 0.55)");
  drawParallaxClouds(ctx, W, H, t, 4, "rgba(255,255,255,0.68)");

  // Distant green meadow hills
  ctx.fillStyle = "#86EFAC";
  ctx.beginPath();
  ctx.arc(120, 500, 180, Math.PI, 0);
  ctx.arc(380, 510, 210, Math.PI, 0);
  ctx.fill();

  // Depth Plane 2: Lush sunlit meadow ground
  const dirtG = ctx.createLinearGradient(0, 480, 0, H);
  dirtG.addColorStop(0, "#4ADE80");
  dirtG.addColorStop(0.35, "#22C55E");
  dirtG.addColorStop(1, "#15803D");
  ctx.fillStyle = dirtG;
  ctx.fillRect(0, 480, W, 80);
  ctx.fillStyle = "#86EFAC";
  ctx.fillRect(0, 474, W, 8);

  // Branch & golden beehive hanging cleanly below instruction bar
  ctx.strokeStyle = "#78350F";
  ctx.lineWidth = 9;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(s.hiveX - 64, 58);
  ctx.quadraticCurveTo(s.hiveX, 66, s.hiveX + 86, 54);
  ctx.stroke();
  drawContactShadow(ctx, s.hiveX + 3, 132, 26, 8, 0.22);
  ctx.save();
  ctx.translate(s.hiveX, 92);
  const hiveG = ctx.createRadialGradient(-10, -12, 4, 0, 0, 40);
  hiveG.addColorStop(0, "#FDE047");
  hiveG.addColorStop(0.6, "#D97706");
  hiveG.addColorStop(1, "#78350F");
  ctx.fillStyle = hiveG;
  ctx.beginPath();
  ctx.ellipse(0, 0, 32, 38, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#78350F";
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = "#451A03";
  ctx.beginPath();
  ctx.arc(0, 14, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Glossy Shiba Pup on meadow with grounded contact shadow
  const px = s.pupX;
  drawContactShadow(ctx, px, 476, 36, 9, 0.34);
  ctx.fillStyle = "#D97706";
  ctx.beginPath();
  ctx.ellipse(px - 20, 424, 9, 16, -0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(px + 20, 424, 9, 16, 0.4, 0, Math.PI * 2);
  ctx.fill();
  drawGlossyBall(ctx, px, 438, 27, "#FBBF24", "#B45309", "#78350F", 2.5);
  ctx.fillStyle = "#FEF3C7";
  ctx.beginPath();
  ctx.ellipse(px, 444, 12, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#1E293B";
  ctx.beginPath();
  ctx.arc(px - 9, 432, 3.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(px + 9, 432, 3.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(px, 441, 4.2, 0, Math.PI * 2);
  ctx.fill();

  // Drawn barrier line with ink shadow + gloss core
  if (s.line.length > 1) {
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "rgba(15, 23, 42, 0.28)";
    ctx.lineWidth = 13;
    ctx.beginPath();
    ctx.moveTo(s.line[0].x, s.line[0].y + 4);
    for (let i = 1; i < s.line.length; i++) ctx.lineTo(s.line[i].x, s.line[i].y + 4);
    ctx.stroke();
    ctx.strokeStyle = "#1E293B";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(s.line[0].x, s.line[0].y);
    for (let i = 1; i < s.line.length; i++) ctx.lineTo(s.line[i].x, s.line[i].y);
    ctx.stroke();
    ctx.strokeStyle = "#64748B";
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  // Bees with fluttering wings
  for (const b of s.bees) {
    ctx.fillStyle = "rgba(255,255,255,0.72)";
    ctx.beginPath();
    ctx.ellipse(b.x - 4, b.y - 8, 5, 3, -0.4, 0, Math.PI * 2);
    ctx.ellipse(b.x + 4, b.y - 8, 5, 3, 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#FACC15";
    ctx.beginPath();
    ctx.ellipse(b.x, b.y, 9.5, 6.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#111827";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "#111827";
    ctx.fillRect(b.x - 2, b.y - 6, 3, 12);
  }

  drawBevelPanel(ctx, 16, 12, 448, 36, 10, "#1E293B", "#0F172A", "#38BDF8", 1.5, 3);
  ctx.fillStyle = "#FFFFFF";
  ctx.font = '700 13px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(
    s.phase === "draw"
      ? `Draw a dome around the pup! Ink: ${Math.round((s.ink / 420) * 100)}%`
      : `Hold off the bees: ${s.timer.toFixed(1)}s`,
    240,
    30
  );
}

// ============================================================================
// #17 KNIFE HIT (vt)
// ============================================================================
function drawProKnife(ctx, x, y, ang) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(ang);
  ctx.fillStyle = "rgba(5, 8, 22, 0.35)";
  ctx.beginPath();
  ctx.moveTo(2, -32); ctx.lineTo(9, -6); ctx.lineTo(-5, -6);
  ctx.closePath();
  ctx.fill();

  const bladeG = ctx.createLinearGradient(-7, -34, 7, -8);
  bladeG.addColorStop(0, "#FFFFFF");
  bladeG.addColorStop(0.5, "#CBD5E1");
  bladeG.addColorStop(1, "#64748B");
  ctx.fillStyle = bladeG;
  ctx.beginPath();
  ctx.moveTo(0, -35); ctx.lineTo(7.5, -8); ctx.lineTo(-7.5, -8);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#334155";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  drawBevelPanel(ctx, -11, -8, 22, 5, 2, "#94A3B8", "#334155", "#0F172A", 1, 0);
  drawBevelPanel(ctx, -5, -3, 10, 26, 3, "#EF4444", "#991B1B", "#7F1D1D", 1.5, 0);
  ctx.restore();
}

export function renderKnifeHit(ctx, s) {
  const W = 440, H = 600;
  // Depth Plane 1: Warm timber workshop spotlight backdrop
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#1E293B");
  bg.addColorStop(0.55, "#0F172A");
  bg.addColorStop(1, "#090D16");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  drawSpotlight(ctx, 220, 220, 40, 270, "rgba(251, 191, 36, 0.16)");

  const logY = 215 + (s.hitShake || 0);
  // Embedded knives first (behind log rim)
  for (const ang of s.stuck) {
    const a = ang + s.rot;
    drawProKnife(ctx, 220 + Math.cos(a) * 100, logY + Math.sin(a) * 100, a - Math.PI / 2);
  }
  // Apples on log
  for (const ap of s.apples) {
    if (ap.sliced) continue;
    const a = ap.angle + s.rot;
    const ax = 220 + Math.cos(a) * 95;
    const ay = logY + Math.sin(a) * 95;
    drawContactShadow(ctx, ax + 2, ay + 4, 12, 9, 0.3);
    drawGlossyBall(ctx, ax, ay, 11.5, "#EF4444", "#991B1B", "#7F1D1D", 1.5);
    ctx.fillStyle = "#4ADE80";
    ctx.fillRect(ax - 2, ay - 15, 4, 6);
  }

  // Depth Plane 2: Heavy Oak Log cast shadow + bark & grain
  drawContactShadow(ctx, 226, logY + 12, 92, 92, 0.45);
  ctx.save();
  ctx.translate(220, logY);
  ctx.rotate(s.rot);
  drawGlossyBall(ctx, 0, 0, 84, "#92400E", "#451A03", "#451A03", 3);
  const ringG = ctx.createRadialGradient(-18, -18, 6, 0, 0, 74);
  ringG.addColorStop(0, "#FEF3C7");
  ringG.addColorStop(0.6, "#FDE68A");
  ringG.addColorStop(1, "#D97706");
  ctx.fillStyle = ringG;
  ctx.beginPath();
  ctx.arc(0, 0, 70, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(180, 83, 9, 0.55)";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, 0, 50, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, 30, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, 12, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();

  if (s.flying) drawProKnife(ctx, 220, s.flying.y, 0);
  else if (s.knivesLeft > 0) drawProKnife(ctx, 220, 492, 0);

  for (let i = 0; i < s.knivesLeft; i++) {
    drawBevelPanel(ctx, 20, 554 - i * 16, 26, 8, 3, i === 0 ? "#FCA5A5" : "#E2E8F0", i === 0 ? "#DC2626" : "#64748B", "#0F172A", 1, 1);
  }
  for (const sp of s.sparks) {
    ctx.globalAlpha = Math.max(0, sp.life * 2.2);
    ctx.fillStyle = sp.color;
    ctx.fillRect(sp.x - 3, sp.y - 3, 6, 6);
  }
  ctx.globalAlpha = 1;
  drawEdgeVignette(ctx, W, H, 0.22);
}

// ============================================================================
// #18 STACK TOWER (yt)
// ============================================================================
function drawTowerBlock(ctx, x, y, w, hue) {
  ctx.fillStyle = "rgba(5, 8, 22, 0.3)";
  ctx.beginPath();
  ctx.roundRect(x + 2, y + 6, w, 28, 5);
  ctx.fill();
  const faceG = ctx.createLinearGradient(x, y, x, y + 28);
  faceG.addColorStop(0, `hsl(${hue}, 82%, 68%)`);
  faceG.addColorStop(1, `hsl(${hue}, 78%, 48%)`);
  ctx.fillStyle = faceG;
  ctx.beginPath();
  ctx.roundRect(x, y, w, 28, 5);
  ctx.fill();
  ctx.fillStyle = `hsl(${hue}, 78%, 38%)`;
  ctx.fillRect(x + 1, y + 20, w - 2, 8);
  ctx.fillStyle = "rgba(255,255,255,0.42)";
  ctx.fillRect(x + 3, y + 2, Math.max(4, w - 6), 4);
}

export function renderStackTower(ctx, s) {
  const W = 440, H = 600, t = s.time || 0;
  // Depth Plane 1: Dusk-to-zenith gradient with clouds & twinkling stars
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#0F172A");
  sky.addColorStop(0.55, "#1E1B4B");
  sky.addColorStop(1, "#312E81");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);
  drawParallaxClouds(ctx, W, H, t * 0.6, 5, "rgba(199, 210, 254, 0.14)");

  ctx.save();
  ctx.translate(0, s.camY);
  // Monumental base plinth
  drawBevelPanel(ctx, 118, 540, 204, 140, 8, "#475569", "#1E293B", "#64748B", 2, 0);
  for (const b of s.stack) {
    const by = 510 - b.floor * 30;
    if (by + s.camY <= 660) drawTowerBlock(ctx, b.x, by, b.width, b.hue);
  }
  if (!s.over) {
    const idx = s.stack.length;
    drawTowerBlock(ctx, s.currX, 510 - idx * 30, s.currW, (330 + idx * 14) % 360);
  }
  for (const f of s.falling) {
    ctx.globalAlpha = Math.max(0, f.alpha);
    drawTowerBlock(ctx, f.x, f.y, f.width, f.hue);
  }
  ctx.globalAlpha = 1;
  for (const p of s.pulses) {
    const grow = (0.45 - p.life) * 38;
    ctx.globalAlpha = Math.max(0, p.life * 2);
    ctx.strokeStyle = "#FEF08A";
    ctx.lineWidth = 3.5;
    ctx.strokeRect(p.x - grow / 2, p.y - 3, p.w + grow, 36);
  }
  ctx.globalAlpha = 1;
  ctx.restore();

  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.45)";
  ctx.shadowBlur = 10;
  ctx.fillStyle = "rgba(255,255,255,0.95)";
  ctx.font = '800 44px "Bricolage Grotesque", sans-serif';
  ctx.textAlign = "center";
  ctx.fillText(`${s.stack.length - 1}`, 220, 62);
  ctx.restore();
  drawEdgeVignette(ctx, W, H, 0.18);
}

// ============================================================================
// #19 HELIX DROP (bt)
// ============================================================================
export function renderHelixDrop(ctx, s) {
  const W = 440, H = 600;
  // Depth Plane 1: Coral sunrise backdrop
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#FFEDD5");
  bg.addColorStop(0.5, "#FED7AA");
  bg.addColorStop(1, "#FDBA74");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  drawSpotlight(ctx, 130, 120, 20, 220, "rgba(255,255,255,0.5)");

  // Cylindrical central chrome column with specular band
  const colG = ctx.createLinearGradient(184, 0, 256, 0);
  colG.addColorStop(0, "#94A3B8");
  colG.addColorStop(0.28, "#F8FAFC");
  colG.addColorStop(0.7, "#64748B");
  colG.addColorStop(1, "#334155");
  ctx.fillStyle = colG;
  ctx.fillRect(184, 0, 72, H);

  const visible = s.rings.filter((r) => !r.shattered && r.y - s.camY > -60 && r.y - s.camY < H + 80);
  for (let i = visible.length - 1; i >= 0; i--) {
    const ring = visible[i];
    const ry = ring.y - s.camY;
    for (let k = 0; k < 48; k++) {
      const a0 = (k / 48) * Math.PI * 2;
      const a1 = ((k + 1) / 48) * Math.PI * 2;
      const mid = (a0 + a1) / 2;
      const rel = ((mid - s.rot) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
      if (s.inArc(rel, ring.gapStart, ring.gapSize)) continue;
      const haz = s.inArc(rel, ring.hazardStart, ring.hazardSize);
      const front = Math.sin(mid) >= 0;

      // 3D ring side skirt depth on front half
      if (front) {
        ctx.fillStyle = haz ? "#7F1D1D" : "#0F172A";
        ctx.beginPath();
        ctx.moveTo(220 + Math.cos(a0) * 148, ry + Math.sin(a0) * 34);
        ctx.lineTo(220 + Math.cos(a1) * 148, ry + Math.sin(a1) * 34);
        ctx.lineTo(220 + Math.cos(a1) * 148, ry + Math.sin(a1) * 34 + 10);
        ctx.lineTo(220 + Math.cos(a0) * 148, ry + Math.sin(a0) * 34 + 10);
        ctx.closePath();
        ctx.fill();
      }
      ctx.fillStyle = haz ? (front ? "#EF4444" : "#DC2626") : front ? "#334155" : "#475569";
      ctx.beginPath();
      ctx.moveTo(220 + Math.cos(a0) * 36, ry + Math.sin(a0) * 10);
      ctx.lineTo(220 + Math.cos(a0) * 148, ry + Math.sin(a0) * 34);
      ctx.lineTo(220 + Math.cos(a1) * 148, ry + Math.sin(a1) * 34);
      ctx.lineTo(220 + Math.cos(a1) * 36, ry + Math.sin(a1) * 10);
      ctx.closePath();
      ctx.fill();
    }
  }

  // Glossy bouncing ball with streak glow
  const by = s.ballY - s.camY + 22;
  const hot = s.streak >= 3;
  drawContactShadow(ctx, 220, by + 16, 13, 5, 0.25);
  if (hot) drawSpotlight(ctx, 220, by, 6, 30, "rgba(254, 240, 138, 0.7)");
  drawGlossyBall(ctx, 220, by, 13.5, hot ? "#FACC15" : "#F97316", hot ? "#EA580C" : "#9A3412", hot ? "#FEF08A" : "#7C2D12", hot ? 3 : 2);
  drawEdgeVignette(ctx, W, H, 0.14);
}

// ============================================================================
// #20 BRICK BALLZ (xt)
// ============================================================================
export function renderBrickBallz(ctx, s) {
  const W = 440, H = 600, cw = s.cellW;
  // Depth Plane 1: Obsidian board with faint optical grid
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#090D16");
  bg.addColorStop(1, "#111827");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "rgba(51, 65, 85, 0.35)";
  ctx.lineWidth = 1;
  for (let x = 12; x <= 428; x += cw) {
    ctx.beginPath(); ctx.moveTo(x, 56); ctx.lineTo(x, 568); ctx.stroke();
  }

  // Top & Bottom bevel bars
  drawBevelPanel(ctx, 0, 0, W, 56, 0, "#1E293B", "#0F172A", "#334155", 2, 3);
  drawBevelPanel(ctx, 0, 568, W, 32, 0, "#1E293B", "#090D16", "#334155", 2, 0);

  // Shaded crystal bricks
  for (const br of s.bricks) {
    const bx = 12 + br.col * cw + 3;
    const by = 56 + br.row * 44 + 3;
    const bw = 53.42857142857143;
    const hue = Math.max(0, 200 - br.hp * 8);
    if (br.flash > 0) {
      drawBevelPanel(ctx, bx, by, bw, 38, 7, "#FFFFFF", "#E2E8F0", "#FFFFFF", 1.5, 3);
    } else {
      drawBevelPanel(ctx, bx, by, bw, 38, 7, `hsl(${hue}, 86%, 62%)`, `hsl(${hue}, 82%, 40%)`, `hsl(${hue}, 90%, 30%)`, 1.5, 3);
    }
    ctx.fillStyle = "#0F172A";
    ctx.font = '800 15px "JetBrains Mono", monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(`${br.hp}`, bx + bw / 2, by + 20);
  }

  // +1 Pickups with halo
  for (const p of s.pickups) {
    const px = 12 + p.col * cw + cw / 2;
    const py = 56 + p.row * 44 + 22;
    drawSpotlight(ctx, px, py, 4, 20, "rgba(74, 222, 128, 0.35)");
    ctx.strokeStyle = "#4ADE80";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(px, py, 11, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#4ADE80";
    ctx.font = '800 11px "JetBrains Mono", monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("+1", px, py + 0.5);
  }

  // Aim sight & launch node
  if (s.phase === "aim") {
    ctx.fillStyle = "rgba(56, 189, 248, 0.85)";
    for (let d = 22; d < 240; d += 18) {
      const ax = s.launchX + Math.cos(s.aimAngle) * d;
      const ay = 561 + Math.sin(s.aimAngle) * d;
      if (ax < 10 || ax > 430 || ay < 56) break;
      ctx.beginPath();
      ctx.arc(ax, ay, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
    drawGlossyBall(ctx, s.launchX, 561, 8, "#38BDF8", "#0284C7", "#FFFFFF", 1.5);
    ctx.fillStyle = "#38BDF8";
    ctx.font = '800 12px "JetBrains Mono", monospace';
    ctx.textAlign = "center";
    ctx.fillText(`×${s.ballCount}`, s.launchX, 586);
  }

  for (const b of s.balls) {
    if (!b.active) continue;
    drawGlossyBall(ctx, b.x, b.y, 7.5, "#F8FAFC", "#94A3B8", "#38BDF8", 1);
  }
  drawEdgeVignette(ctx, W, H, 0.16);
}

// ============================================================================
// #21 SLICE FLIP (St)
// ============================================================================
export function renderSliceFlip(ctx, s) {
  const W = 580, H = 400;
  // Depth Plane 1: Sunlit warm tatami kitchen backdrop & window glow
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#FFE4E6");
  sky.addColorStop(0.65, "#FFF1F2");
  sky.addColorStop(1, "#FECDD3");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);
  drawSpotlight(ctx, 180, 90, 20, 240, "rgba(255,255,255,0.65)");

  ctx.save();
  ctx.translate(-s.camX, 0);

  // Parallax shoji screen bars
  ctx.strokeStyle = "rgba(244, 63, 94, 0.12)";
  ctx.lineWidth = 4;
  for (let gx = Math.floor(s.camX / 160) * 160; gx < s.camX + W + 160; gx += 160) {
    ctx.strokeRect(gx + 16, 40, 120, 240);
  }

  // Depth Plane 2: Butcher-block oak table
  drawBevelPanel(ctx, s.camX - 20, 326, 620, 76, 0, "#F59E0B", "#B45309", "#78350F", 2, 0);
  ctx.fillStyle = "#FEF3C7";
  ctx.fillRect(s.camX - 20, 326, 620, 7);

  // Finish Multiplier Towers
  for (const b of [
    { y: 258, h: 70, label: "×2", t: "#60A5FA", bt: "#1D4ED8", bd: "#1E3A8A" },
    { y: 188, h: 70, label: "×3", t: "#FBBF24", bt: "#D97706", bd: "#92400E" },
    { y: 98, h: 90, label: "×5", t: "#F472B6", bt: "#BE185D", bd: "#831843" },
  ]) {
    drawBevelPanel(ctx, s.goalX, b.y, 48, b.h, 6, b.t, b.bt, b.bd, 2, 3);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = '800 18px "Bricolage Grotesque", sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(b.label, s.goalX + 24, b.y + b.h / 2);
  }

  // Shaded fruits, crates & hazard spikes
  for (const o of s.objs) {
    if (o.kind === "spike") {
      drawContactShadow(ctx, o.x + o.w / 2, o.y + o.h, o.w * 0.55, 5, 0.25);
      const sg = ctx.createLinearGradient(o.x, o.y, o.x + o.w, o.y + o.h);
      sg.addColorStop(0, "#F87171");
      sg.addColorStop(0.5, "#DC2626");
      sg.addColorStop(1, "#7F1D1D");
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.moveTo(o.x, o.y + o.h);
      ctx.lineTo(o.x + o.w / 2, o.y);
      ctx.lineTo(o.x + o.w, o.y + o.h);
      ctx.closePath();
      ctx.fill();
    } else {
      const half = o.w / 2, sp = o.splitOffset;
      if (sp === 0) drawContactShadow(ctx, o.x + half, o.y + o.h, half * 0.9, 5, 0.28);
      const dc = mixHex(o.color, "#0F172A", 0.32);
      drawBevelPanel(ctx, o.x - sp, o.y + sp * 0.2, half, o.h, 6, mixHex(o.color, "#FFFFFF", 0.2), dc, "#0F172A", 1.5, 0);
      drawBevelPanel(ctx, o.x + half + sp, o.y + sp * 0.2, half, o.h, 6, o.color, dc, "#0F172A", 1.5, 0);
      if (o.kind === "melon") {
        ctx.fillStyle = "#EF4444";
        ctx.fillRect(o.x - sp + 4, o.y + sp * 0.2 + 6, half - 6, o.h - 12);
        ctx.fillRect(o.x + half + sp + 2, o.y + sp * 0.2 + 6, half - 6, o.h - 12);
      }
    }
  }

  for (const p of s.sparks) {
    ctx.globalAlpha = Math.max(0, p.life * 2.2);
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x - 3, p.y - 3, 6, 6);
  }
  ctx.globalAlpha = 1;

  // Glossy rotating chef blade
  ctx.save();
  ctx.translate(s.kx, s.ky);
  ctx.rotate(s.angle);
  drawBevelPanel(ctx, -32, -6, 28, 12, 4, "#334155", "#0F172A", "#020617", 1.5, 0);
  const bg2 = ctx.createLinearGradient(-4, -9, 36, 9);
  bg2.addColorStop(0, "#FFFFFF");
  bg2.addColorStop(0.55, "#E2E8F0");
  bg2.addColorStop(1, "#94A3B8");
  ctx.fillStyle = bg2;
  ctx.beginPath();
  ctx.moveTo(-4, -9); ctx.lineTo(38, -5); ctx.lineTo(27, 9); ctx.lineTo(-4, 9);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#475569";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
  ctx.restore();

  const pr = Math.min(1, s.kx / s.goalX);
  drawBevelPanel(ctx, 186, 12, 208, 14, 7, "#1E293B", "#0F172A", "#F43F5E", 1.5, 2);
  ctx.fillStyle = "#FB7185";
  ctx.beginPath();
  ctx.roundRect(190, 14, 200 * pr, 10, 5);
  ctx.fill();
}
