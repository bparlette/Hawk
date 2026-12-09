// Tapcade 112 — Batch 4 Visual Beauty Pass: Archetypes Deck (19 remaining -> 20/20 complete; arch-pinball is in beauty-renderers.js)
// Strictly presentation-only. Zero mutations to game physics, timing, inputs, or scoring.

import {
  mixHex,
  drawContactShadow,
  drawEdgeVignette,
  drawSpotlight,
  drawGlossyBall,
  drawBevelPanel,
  drawParallaxClouds,
  drawStarfield,
} from "./beauty-shared.js";

function drawHudPill(ctx, text, cx, y, bg = "#0F172A", fg = "#F8FAFC", border = "#38BDF8") {
  ctx.save();
  ctx.font = "bold 12px monospace";
  const w = Math.max(120, ctx.measureText(text).width + 24);
  drawBevelPanel(ctx, cx - w * 0.5, y - 14, w, 28, 8, mixHex(bg, "#FFFFFF", 0.08), bg, border, 1.5, 3);
  ctx.fillStyle = fg;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, cx, y + 1);
  ctx.restore();
}

// ============================================================================
// #93 arch-horde-survivor (lr — preserves Moth's pixel sprites!)
// ============================================================================
export function renderHordeSurvivor(ctx, s) {
  const W = 720, H = 480, t = s.time || 0;
  const biomeTop = ["#0F172A", "#1E1B4B", "#2C0A14"][s.biomeIdx] || "#0F172A";
  const biomeBot = ["#172554", "#311042", "#450A0A"][s.biomeIdx] || "#172554";
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, biomeTop); g.addColorStop(1, biomeBot);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

  // World-space dungeon tiles & stone details
  const ox = -((s.camX % 48 + 48) % 48), oy = -((s.camY % 48 + 48) % 48);
  ctx.strokeStyle = "rgba(148, 163, 184, 0.12)"; ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = ox; x < W; x += 48) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
  for (let y = oy; y < H; y += 48) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
  ctx.stroke();

  const tx0 = Math.floor(s.camX / 48), ty0 = Math.floor(s.camY / 48);
  for (let gx = 0; gx <= 15; gx++) {
    for (let gy = 0; gy <= 10; gy++) {
      const wx = tx0 + gx, wy = ty0 + gy;
      let h = Math.imul(wx, 374761393) + Math.imul(wy, 668265263) ^ 1542469173;
      h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16;
      const u = h >>> 0, sx = ox + gx * 48, sy = oy + gy * 48;
      if (u % 11 === 0) {
        ctx.fillStyle = "rgba(2, 6, 23, 0.28)";
        ctx.beginPath(); ctx.arc(sx + 24, sy + 24, 10, 0, Math.PI * 2); ctx.fill();
      } else if (u % 5 === 0) {
        ctx.fillStyle = "rgba(148, 163, 184, 0.07)";
        ctx.fillRect(sx + 6, sy + 6, 36, 36);
      }
    }
  }

  // Hero spotlight halo (Plane 1)
  drawSpotlight(ctx, s.pxScreen, s.pyScreen, 16, 230, "rgba(56, 189, 248, 0.16)");

  // XP Gems
  for (const gem of s.gems) {
    const sx = gem.x - s.camX, sy = gem.y - s.camY;
    if (sx < -12 || sx > W + 12 || sy < -12 || sy > H + 12) continue;
    drawContactShadow(ctx, sx, sy + 5, 5, 2.5, 0.25);
    if (gem.magnet) {
      const dx = gem.x - s.player.x, dy = gem.y - s.player.y, d = Math.hypot(dx, dy) || 1;
      ctx.save(); ctx.globalAlpha = 0.4; ctx.fillStyle = "#38BDF8";
      ctx.beginPath(); ctx.arc(sx + (dx / d) * 6, sy + (dy / d) * 6, 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = "#38BDF8";
    ctx.beginPath();
    ctx.moveTo(sx, sy - 5.5); ctx.lineTo(sx + 4.5, sy); ctx.lineTo(sx, sy + 5.5); ctx.lineTo(sx - 4.5, sy);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#E0F2FE"; ctx.fillRect(sx - 1, sy - 3, 2, 2);
  }

  // Monsters — preserve Moth's pixel sprites!
  const sp = s.sprites;
  for (const m of s.monsters) {
    const sx = m.x - s.camX, sy = m.y - s.camY;
    if (sx < -24 || sx > W + 24 || sy < -24 || sy > H + 24) continue;
    drawContactShadow(ctx, sx, sy + m.r * 0.72, m.r * 0.95, m.r * 0.4, 0.34);
    const kind = m.r > 9 ? sp.tank : m.maxHp >= 2 ? sp.chaser : sp.skitter;
    const alt = ((t * 7 + m.id) | 0) % 2 === 1;
    const img = m.flash > 0 ? (alt ? kind.bf : kind.af) : (alt ? kind.b : kind.a);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(img, Math.round(sx - kind.size / 2), Math.round(sy - kind.size / 2), kind.size, kind.size);
  }

  // Particles
  for (let i = 0; i < s.parts.length; i++) {
    const p = s.parts[i];
    if (p.life <= 0) continue;
    const sx = p.x - s.camX, sy = p.y - s.camY;
    if (sx < -8 || sx > W + 8 || sy < -8 || sy > H + 8) continue;
    ctx.save(); ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
    ctx.fillStyle = p.color;
    ctx.beginPath(); ctx.arc(sx, sy, p.size * 0.65, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // Orbiting Blades / Energy Orbs
  const oc = Math.min(5, 1 + Math.floor(s.player.lvl / 2)), or = 54 + s.player.lvl * 3;
  for (let i = 0; i < oc; i++) {
    const ang = s.player.orbitAngle + (i * Math.PI * 2) / oc;
    const oxp = s.pxScreen + Math.cos(ang) * or, oyp = s.pyScreen + Math.sin(ang) * or;
    drawSpotlight(ctx, oxp, oyp, 2, 16, "rgba(245, 158, 11, 0.45)");
    drawGlossyBall(ctx, oxp, oyp, 7.5, "#FBBF24", "#B45309", "#FEF08A", 1.5);
  }

  // Player Bullets
  for (const b of s.bullets) {
    const sx = b.x - s.camX, sy = b.y - s.camY;
    drawSpotlight(ctx, sx, sy, 1, 12, "rgba(253, 224, 71, 0.45)");
    drawGlossyBall(ctx, sx, sy, 4.5, "#FEF08A", "#CA8A04");
  }

  // Hero Player Sprite + Ring
  drawContactShadow(ctx, s.pxScreen, s.pyScreen + s.player.r * 0.85, s.player.r * 1.1, s.player.r * 0.45, 0.42);
  ctx.strokeStyle = "rgba(56, 189, 248, 0.85)"; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(s.pxScreen, s.pyScreen, s.player.r + 1, 0, Math.PI * 2); ctx.stroke();
  const pKind = sp.player, pAlt = ((t * 8) | 0) % 2 === 1;
  const pImg = s.player.invuln > 0 ? (pAlt ? pKind.bf : pKind.af) : (pAlt ? pKind.b : pKind.a);
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(pImg, Math.round(s.pxScreen - pKind.size / 2), Math.round(s.pyScreen - pKind.size / 2), pKind.size, pKind.size);

  // Top XP Progress Bar
  drawEdgeVignette(ctx, W, H, 0.28);
  drawBevelPanel(ctx, 16, 10, W - 32, 14, 7, "#1E293B", "#0F172A", "#475569", 1.5, 2);
  const xpFrac = Math.min(1, s.player.xp / s.player.nextXp);
  if (xpFrac > 0) {
    const barG = ctx.createLinearGradient(18, 0, 18 + (W - 36) * xpFrac, 0);
    barG.addColorStop(0, "#0EA5E9"); barG.addColorStop(1, "#38BDF8");
    ctx.fillStyle = barG;
    ctx.beginPath(); ctx.roundRect(18, 12, Math.max(8, (W - 36) * xpFrac), 10, 5); ctx.fill();
  }
}

// ============================================================================
// #94 arch-dynamic-td (ur — Top-Down A* Tower Defense)
// ============================================================================
export function renderDynamicTD(ctx, s) {
  const W = 720, H = 480, t = s.time || 0;
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#090D16"); bg.addColorStop(1, "#131C31");
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

  // Top Turret Toolbar
  drawBevelPanel(ctx, 30, 10, 220, 38, 8,
    s.tool === "pulse" ? "#0EA5E9" : "#334155",
    s.tool === "pulse" ? "#0369A1" : "#1E293B",
    s.tool === "pulse" ? "#7DD3FC" : "#475569", 2, 3);
  drawBevelPanel(ctx, 264, 10, 220, 38, 8,
    s.tool === "sniper" ? "#F59E0B" : "#334155",
    s.tool === "sniper" ? "#B45309" : "#1E293B",
    s.tool === "sniper" ? "#FDE047" : "#475569", 2, 3);

  ctx.fillStyle = "#FFFFFF"; ctx.font = "bold 13px Plus Jakarta Sans, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText("[1] Pulse Turret (35g)", 140, 29);
  ctx.fillText("[2] Lead Sniper (55g)", 374, 29);

  drawBevelPanel(ctx, 498, 10, 194, 38, 8, "#1E293B", "#0F172A", s.blockWarn > 0 ? "#F87171" : "#334155", 1.5, 2);
  ctx.textAlign = "center";
  ctx.fillStyle = s.blockWarn > 0 ? "#F87171" : "#94A3B8";
  ctx.fillText(s.blockWarn > 0 ? "Cannot block A* exit!" : `Path Length: ${s.path.length}`, 595, 29);

  // Board Deck Frame
  drawBevelPanel(ctx, 24, 58, 672, 408, 12, "#1E293B", "#0F172A", "#334155", 2, 4);

  // 15x9 Tactical Grid
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 15; c++) {
      const x = 30 + c * 44, y = 64 + r * 44;
      const isSpawn = c === s.spawn.c && r === s.spawn.r;
      const isGoal = c === s.goal.c && r === s.goal.r;
      if (isSpawn) {
        drawBevelPanel(ctx, x + 1, y + 1, 42, 42, 6, "#10B981", "#065F46", "#6EE7B7", 1.5, 0);
      } else if (isGoal) {
        drawBevelPanel(ctx, x + 1, y + 1, 42, 42, 6, "#EF4444", "#7F1D1D", "#FCA5A5", 1.5, 0);
      } else {
        const checker = (c + r) % 2 === 0;
        ctx.fillStyle = checker ? "#1E293B" : "#162033";
        ctx.beginPath(); ctx.roundRect(x + 1, y + 1, 42, 42, 4); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,0.03)";
        ctx.fillRect(x + 2, y + 2, 40, 2);
      }
    }
  }

  // Animated A* Holo Path
  if (s.path.length > 1) {
    ctx.save();
    ctx.strokeStyle = "rgba(56, 189, 248, 0.55)"; ctx.lineWidth = 4;
    ctx.setLineDash([7, 6]); ctx.lineDashOffset = -t * 28;
    ctx.beginPath();
    s.path.forEach((pt, idx) => {
      const cx = 30 + pt.c * 44 + 22, cy = 64 + pt.r * 44 + 22;
      if (idx === 0) ctx.moveTo(cx, cy); else ctx.lineTo(cx, cy);
    });
    ctx.stroke(); ctx.restore();
  }

  // Towers with depth + turret barrel
  for (const tw of s.towers) {
    const cx = 30 + tw.c * 44 + 22, cy = 64 + tw.r * 44 + 22;
    drawContactShadow(ctx, cx, cy + 12, 18, 6, 0.42);
    const isPulse = tw.kind === "pulse";
    drawBevelPanel(ctx, cx - 16, cy - 16, 32, 32, 7,
      isPulse ? "#38BDF8" : "#FBBF24", isPulse ? "#0369A1" : "#B45309", "#0F172A", 2, 0);
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(tw.angle);
    drawBevelPanel(ctx, -2, -4, 21, 8, 3, "#F8FAFC", "#94A3B8", "#0F172A", 1.5, 0);
    ctx.restore();
    drawGlossyBall(ctx, cx, cy, 6.5, isPulse ? "#7DD3FC" : "#FEF08A", "#0F172A");
  }

  // Enemies with shadows & crisp HP bars
  for (const e of s.enemies) {
    drawContactShadow(ctx, e.x, e.y + 8, 11, 5, 0.36);
    drawGlossyBall(ctx, e.x, e.y, 10, "#FB7185", "#9F1239", "#FFE4E6", 1.5);
    drawBevelPanel(ctx, e.x - 12, e.y - 19, 24, 5, 2, "#0F172A", "#020617", "#334155", 1, 0);
    ctx.fillStyle = "#22C55E";
    ctx.fillRect(e.x - 11, e.y - 18, 22 * Math.max(0, e.hp / e.maxHp), 3);
  }

  // Projectiles
  for (const b of s.bullets) {
    drawSpotlight(ctx, b.x, b.y, 2, 12, "rgba(56, 189, 248, 0.45)");
    drawGlossyBall(ctx, b.x, b.y, 4.5, b.color, mixHex(b.color, "#FFFFFF", 0.35));
  }
}

// ============================================================================
// #95 arch-artillery-collapse (dr — Physics Siege Valley)
// ============================================================================
export function renderArtilleryCollapse(ctx, s) {
  const W = 720, H = 480, t = s.time || 0;
  // Depth Plane 1: Coastal sky + clouds + distant mountains
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#38BDF8"); sky.addColorStop(0.6, "#BAE6FD"); sky.addColorStop(1, "#F0F9FF");
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
  drawParallaxClouds(ctx, W, 280, t, 4, "rgba(255,255,255,0.7)");

  // Distant foothills
  ctx.fillStyle = "#64748B";
  ctx.beginPath(); ctx.moveTo(0, 420);
  ctx.lineTo(140, 290); ctx.lineTo(290, 355); ctx.lineTo(480, 260); ctx.lineTo(660, 320); ctx.lineTo(720, 295);
  ctx.lineTo(720, 480); ctx.lineTo(0, 480); ctx.closePath();
  ctx.globalAlpha = 0.22; ctx.fill(); ctx.globalAlpha = 1;

  // Heightmap Terrain + Grass Lip
  const hG = ctx.createLinearGradient(0, 360, 0, H);
  hG.addColorStop(0, "#22C55E"); hG.addColorStop(0.25, "#15803D"); hG.addColorStop(1, "#14532D");
  ctx.fillStyle = hG;
  ctx.beginPath(); ctx.moveTo(0, H);
  for (let x = 0; x < 720; x += 2) ctx.lineTo(x, s.heights[x]);
  ctx.lineTo(720, H); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "#86EFAC"; ctx.lineWidth = 3;
  ctx.beginPath();
  for (let x = 0; x < 720; x += 2) { if (x === 0) ctx.moveTo(x, s.heights[x]); else ctx.lineTo(x, s.heights[x]); }
  ctx.stroke();

  // Trajectory dots
  if (!s.proj.active && s.ammo > 0) {
    for (let k = 1; k <= 14; k++) {
      const dt = k * 0.08, px = s.cannon.x + s.aim.vx * dt, py = s.cannon.y + s.aim.vy * dt + 210 * dt * dt;
      if (py > 480) break;
      ctx.fillStyle = `rgba(15, 23, 42, ${0.55 - k * 0.03})`;
      ctx.beginPath(); ctx.arc(px, py, 3.6, 0, Math.PI * 2); ctx.fill();
    }
  }

  // Cannon + Carriage + Wheel
  drawContactShadow(ctx, s.cannon.x, s.cannon.y + 18, 22, 7, 0.35);
  ctx.save(); ctx.translate(s.cannon.x, s.cannon.y); ctx.rotate(Math.atan2(s.aim.vy, s.aim.vx));
  drawBevelPanel(ctx, -6, -9, 36, 18, 5, "#475569", "#1E293B", "#0F172A", 2, 0);
  ctx.fillStyle = "#FACC15"; ctx.fillRect(26, -7, 4, 14);
  ctx.restore();
  drawGlossyBall(ctx, s.cannon.x, s.cannon.y + 4, 13.5, "#EF4444", "#991B1B", "#7F1D1D", 2);
  drawGlossyBall(ctx, s.cannon.x, s.cannon.y + 4, 5, "#E2E8F0", "#64748B");

  // Fortress Blocks
  for (const b of s.blocks) {
    if (!b.alive) continue;
    drawContactShadow(ctx, b.x + b.w / 2, b.y + b.h + 2, b.w * 0.55, 4, 0.28);
    const dmg = b.hp < b.maxHp * 0.6;
    if (b.kind === "stone") {
      drawBevelPanel(ctx, b.x, b.y, b.w, b.h, 3, "#94A3B8", "#475569", dmg ? "#FDE047" : "#1E293B", 2, 0);
    } else if (b.kind === "wood") {
      drawBevelPanel(ctx, b.x, b.y, b.w, b.h, 3, "#D97706", "#92400E", dmg ? "#FEF08A" : "#451A03", 2, 0);
    } else {
      const pulse = 0.7 + 0.3 * Math.sin(t * 7);
      drawSpotlight(ctx, b.x + b.w / 2, b.y + b.h / 2, 4, 24, `rgba(239, 68, 68, ${0.38 * pulse})`);
      drawBevelPanel(ctx, b.x, b.y, b.w, b.h, 6, "#F87171", "#DC2626", dmg ? "#FEF08A" : "#7F1D1D", 2, 0);
    }
  }

  // Active Shell & Explosions
  if (s.proj.active) {
    drawContactShadow(ctx, s.proj.x, s.heights[Math.max(0, Math.min(719, Math.round(s.proj.x)))] || 410, 9, 4, 0.25);
    drawGlossyBall(ctx, s.proj.x, s.proj.y, 7.5, "#334155", "#020617", "#F8FAFC", 1.5);
  }
  for (const ex of s.explosions) {
    drawSpotlight(ctx, ex.x, ex.y, 3, ex.r * (1.25 - ex.life), `rgba(249, 115, 22, ${ex.life * 2})`);
  }
}

// ============================================================================
// #97 arch-grapple-swing (pr — Skyline Pendulum Swinger)
// ============================================================================
export function renderGrappleSwing(ctx, s) {
  const W = 720, H = 460, t = s.time || 0;
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#082F49"); sky.addColorStop(0.55, "#0C4A6E"); sky.addColorStop(1, "#0284C7");
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
  drawParallaxClouds(ctx, W, 240, t, 4, "rgba(186, 230, 253, 0.22)");

  // Distant Harbor City Skyline
  ctx.fillStyle = "rgba(15, 23, 42, 0.42)";
  const pxOff = (s.camX * 0.25) % 160;
  for (let x = -160; x < W + 160; x += 80) {
    const bh = 65 + ((Math.abs(x + 320) * 19) % 70);
    ctx.fillRect(x - pxOff, 410 - bh, 66, bh);
  }

  // Shimmering Ocean Hazard Band
  const sea = ctx.createLinearGradient(0, 410, 0, H);
  sea.addColorStop(0, "#0284C7"); sea.addColorStop(1, "#0F172A");
  ctx.fillStyle = sea; ctx.fillRect(0, 410, W, 50);
  ctx.fillStyle = "rgba(186, 230, 253, 0.35)";
  ctx.fillRect(0, 410, W, 3);

  // Grapple Anchors
  for (const a of s.anchors) {
    const sx = a.x - s.camX;
    if (sx < -30 || sx > W + 30) continue;
    const active = s.grapple && s.grapple.x === a.x;
    ctx.strokeStyle = active ? "rgba(253, 224, 71, 0.55)" : "rgba(255, 255, 255, 0.2)";
    ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(sx, a.y, 18 + Math.sin(t * 4) * 1.5, 0, Math.PI * 2); ctx.stroke();
    drawGlossyBall(ctx, sx, a.y, active ? 9.5 : 7.5, active ? "#FDE047" : "#E2E8F0", active ? "#CA8A04" : "#64748B", "#0F172A", 1.5);
  }

  // Gold Coins
  for (const c of s.coins) {
    if (c.taken) continue;
    const sx = c.x - s.camX;
    if (sx < -20 || sx > W + 20) continue;
    drawSpotlight(ctx, sx, c.y, 2, 16, "rgba(245, 158, 11, 0.35)");
    drawGlossyBall(ctx, sx, c.y, 10, "#FACC15", "#B45309", "#FEF08A", 1.5);
  }

  // Tether Cable & Hero Orb
  const px = s.player.x - s.camX;
  if (s.grapple) {
    ctx.strokeStyle = "#FDE047"; ctx.lineWidth = 3.5; ctx.beginPath();
    ctx.moveTo(px, s.player.y); ctx.lineTo(s.grapple.x - s.camX, s.grapple.y); ctx.stroke();
  }
  drawContactShadow(ctx, px, 416, s.player.r, 4, 0.28);
  drawGlossyBall(ctx, px, s.player.y, s.player.r, "#FB7185", "#BE123C", "#FFFFFF", 2.5);
}

// ============================================================================
// #98 arch-gravity-wave (mr — Flappy Coastal Flight)
// ============================================================================
export function renderGravityWave(ctx, s) {
  const W = 720, H = 460, t = s.time || 0;
  const sky = ctx.createLinearGradient(0, 0, 0, 436);
  sky.addColorStop(0, "#0EA5E9"); sky.addColorStop(0.65, "#7DD3FC"); sky.addColorStop(1, "#E0F2FE");
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, 436);
  drawSpotlight(ctx, 110, 74, 16, 120, "rgba(254, 240, 138, 0.55)");
  drawParallaxClouds(ctx, W, 250, t, 5, "rgba(255,255,255,0.72)");

  // Shaded Emerald Pillars with Specular Cylinders & Lip Caps
  for (const p of s.pipes) {
    const topH = p.gapY - s.gap / 2, botY = p.gapY + s.gap / 2, botH = 436 - botY;
    for (const [py, ph, capY] of [[0, topH, topH - 18], [botY, botH, botY]]) {
      if (ph <= 0) continue;
      const pg = ctx.createLinearGradient(p.x, 0, p.x + 56, 0);
      pg.addColorStop(0, "#22C55E"); pg.addColorStop(0.28, "#86EFAC"); pg.addColorStop(0.75, "#16A34A"); pg.addColorStop(1, "#14532D");
      ctx.fillStyle = pg; ctx.fillRect(p.x, py, 56, ph);
      ctx.strokeStyle = "#14532D"; ctx.lineWidth = 2; ctx.strokeRect(p.x, py, 56, ph);
      drawBevelPanel(ctx, p.x - 4, capY, 64, 18, 4, "#4ADE80", "#15803D", "#14532D", 2, 0);
    }
  }

  // Sunlit Grass Verge
  const gr = ctx.createLinearGradient(0, 436, 0, H);
  gr.addColorStop(0, "#4ADE80"); gr.addColorStop(1, "#15803D");
  ctx.fillStyle = gr; ctx.fillRect(0, 436, W, 24);
  ctx.fillStyle = "#DCFCE7"; ctx.fillRect(0, 436, W, 3);

  // Bird Avatar with Ground Shadow
  drawContactShadow(ctx, s.player.x, 444, 14, 4.5, 0.3);
  ctx.save(); ctx.translate(s.player.x, s.player.y);
  ctx.rotate(Math.max(-0.5, Math.min(0.85, s.player.vy / 420)));
  drawGlossyBall(ctx, 0, 0, s.player.r, "#FBBF24", "#D97706", "#78350F", 1.8);
  ctx.fillStyle = "#FEF3C7"; ctx.beginPath(); ctx.ellipse(-3, 2, 7, 4.5, -0.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(5, -4, 4.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#0F172A"; ctx.beginPath(); ctx.arc(6.5, -4, 2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#EF4444"; ctx.beginPath(); ctx.moveTo(11, -1); ctx.lineTo(20, 3); ctx.lineTo(11, 7); ctx.closePath(); ctx.fill();
  ctx.restore();

  if (!s.started) {
    drawHudPill(ctx, "Tap or Press Space to Pulse Up", 360, 400, "#0F172A", "#FACC15", "#38BDF8");
  }
}

// ============================================================================
// #99 arch-stealth-heist (hr — 2D Raycast Vault Infiltration)
// ============================================================================
export function renderStealthHeist(ctx, s) {
  const W = 720, H = 460, t = s.time || 0;
  ctx.fillStyle = "#0B1120"; ctx.fillRect(0, 0, W, H);
  // Museum floor marble grid
  ctx.strokeStyle = "rgba(56, 189, 248, 0.08)"; ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = 0; x < W; x += 40) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
  for (let y = 0; y < H; y += 40) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
  ctx.stroke();

  // Guard raycast FOV cones
  for (const g of s.guards) {
    const cg = ctx.createRadialGradient(g.x, g.y, 6, g.x, g.y, 185);
    if (g.alertMeter > 0.1) {
      cg.addColorStop(0, `rgba(239, 68, 68, ${0.42 + g.alertMeter * 0.25})`);
      cg.addColorStop(1, "rgba(239, 68, 68, 0.04)");
    } else {
      cg.addColorStop(0, "rgba(250, 204, 21, 0.34)");
      cg.addColorStop(1, "rgba(250, 204, 21, 0.02)");
    }
    ctx.fillStyle = cg;
    ctx.beginPath(); ctx.moveTo(g.x, g.y);
    for (let k = 0; k <= 34; k++) {
      const ang = g.angle - 0.56 + (k / 34) * 1.12;
      const pt = s.castRay(g.x, g.y, ang, 185);
      ctx.lineTo(pt.x, pt.y);
    }
    ctx.closePath(); ctx.fill();
  }

  // Vault Exit Zone
  const ready = s.gems.every((g) => g.taken);
  drawSpotlight(ctx, s.exit.x, s.exit.y, 6, s.exit.r * 1.6, ready ? "rgba(34, 197, 94, 0.45)" : "rgba(148, 163, 184, 0.18)");
  ctx.strokeStyle = ready ? "#4ADE80" : "#64748B"; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(s.exit.x, s.exit.y, s.exit.r, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = ready ? "#4ADE80" : "#94A3B8";
  ctx.font = "bold 11px Plus Jakarta Sans, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(ready ? "EXIT" : "LOCKED", s.exit.x, s.exit.y);

  // Museum Walls with Bevel Relief + Shadow
  for (const w of s.walls) {
    drawContactShadow(ctx, w.x + w.w * 0.5, w.y + w.h + 3, w.w * 0.52, 6, 0.35);
    drawBevelPanel(ctx, w.x, w.y, w.w, w.h, 5, "#475569", "#1E293B", "#64748B", 1.8, 0);
  }

  // Vault Sapphires
  for (const gem of s.gems) {
    if (gem.taken) continue;
    drawSpotlight(ctx, gem.x, gem.y, 3, 22, "rgba(56, 189, 248, 0.45)");
    drawContactShadow(ctx, gem.x, gem.y + 10, 9, 4, 0.32);
    ctx.fillStyle = "#38BDF8";
    ctx.beginPath(); ctx.moveTo(gem.x, gem.y - 11); ctx.lineTo(gem.x + 9, gem.y); ctx.lineTo(gem.x, gem.y + 11); ctx.lineTo(gem.x - 9, gem.y); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#E0F2FE"; ctx.beginPath(); ctx.arc(gem.x - 2, gem.y - 3, 2.5, 0, Math.PI * 2); ctx.fill();
  }

  // Guards & Stealth Player
  for (const g of s.guards) {
    drawContactShadow(ctx, g.x, g.y + 9, 12, 5, 0.38);
    drawGlossyBall(ctx, g.x, g.y, 11.5, g.state === "alert" ? "#EF4444" : "#F59E0B", g.state === "alert" ? "#991B1B" : "#B45309", "#0F172A", 1.8);
  }
  drawContactShadow(ctx, s.player.x, s.player.y + 9, 12, 5, 0.4);
  drawGlossyBall(ctx, s.player.x, s.player.y, s.player.r, "#22C55E", "#15803D", "#FFFFFF", 2.2);
}

// ============================================================================
// #100 arch-falling-sand (gr — Alchemist Cellular Lab)
// ============================================================================
const SAND_PAL = { 1: "#FBBF24", 2: "#38BDF8", 3: "#F97316", 4: "#84CC16", 5: "#64748B", 6: "#92400E", 7: "#CBD5E1" };
export function renderFallingSand(ctx, s) {
  const W = 720, H = 480;
  ctx.fillStyle = "#090D16"; ctx.fillRect(0, 0, W, H);
  // Top Toolbar Pills
  const bw = W / s.tools.length;
  s.tools.forEach((tool, idx) => {
    const sel = s.activeTool === tool.id;
    drawBevelPanel(ctx, idx * bw + 4, 6, bw - 8, 38, 8,
      sel ? "#475569" : "#1E293B", sel ? "#334155" : "#0F172A",
      sel ? "#FACC15" : "#334155", sel ? 2 : 1.2, 2);
    drawGlossyBall(ctx, idx * bw + 18, 25, 7, tool.color, mixHex(tool.color, "#0F172A", 0.45));
    ctx.fillStyle = "#F8FAFC"; ctx.font = "bold 11.5px Plus Jakarta Sans, sans-serif";
    ctx.textAlign = "left"; ctx.textBaseline = "middle";
    ctx.fillText(tool.name, idx * bw + 30, 26);
  });

  // Reaction Chamber Backdrop
  drawBevelPanel(ctx, 4, 48, W - 8, H - 52, 10, "#111827", "#090D16", "#334155", 2, 0);
  // Crisp Cellular Grid
  for (let gy = 0; gy < 86; gy++) {
    for (let gx = 0; gx < 144; gx++) {
      const val = s.grid[gy * 144 + gx];
      if (!val) continue;
      ctx.fillStyle = SAND_PAL[val] || "#FFFFFF";
      ctx.fillRect(gx * 5, 50 + gy * 5, 5, 5);
    }
  }
  drawEdgeVignette(ctx, W, H, 0.22);
}

// ============================================================================
// #101 arch-line-sled (_r — Architectural Slope Sketcher)
// ============================================================================
export function renderLineSled(ctx, s) {
  const W = 720, H = 480, t = s.time || 0;
  // Crisp Drafting Sheet Paper + Coordinate Grid
  ctx.fillStyle = "#F8FAFC"; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "#E2E8F0"; ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = 0; x < W; x += 28) { ctx.moveTo(x, 44); ctx.lineTo(x, H); }
  for (let y = 68; y < H; y += 28) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
  ctx.stroke();

  // Top Controls Bar
  ctx.fillStyle = "#0F172A"; ctx.fillRect(0, 0, W, 46);
  drawBevelPanel(ctx, 10, 7, 154, 32, 7,
    s.sled.riding ? "#EF4444" : "#22C55E", s.sled.riding ? "#B91C1C" : "#15803D", "#0F172A", 1.5, 2);
  drawBevelPanel(ctx, 174, 7, 140, 32, 7, "#475569", "#1E293B", "#64748B", 1.5, 2);
  ctx.fillStyle = "#FFFFFF"; ctx.font = "bold 12px Plus Jakarta Sans, sans-serif";
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(s.sled.riding ? "[Space] Stop & Edit" : "[Space] Ride Sled", 87, 23);
  ctx.fillText("[C] Clear Ink", 244, 23);
  ctx.textAlign = "right"; ctx.fillStyle = "#CBD5E1";
  ctx.fillText("Drag anywhere to draw slope colliders", 706, 23);

  // Drawn Ink Lines with Soft Shadow
  ctx.lineCap = "round";
  ctx.strokeStyle = "rgba(15, 23, 42, 0.14)"; ctx.lineWidth = 6;
  for (const ln of s.lines) { ctx.beginPath(); ctx.moveTo(ln.x1, ln.y1 + 4); ctx.lineTo(ln.x2, ln.y2 + 4); ctx.stroke(); }
  ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 4.5;
  for (const ln of s.lines) { ctx.beginPath(); ctx.moveTo(ln.x1, ln.y1); ctx.lineTo(ln.x2, ln.y2); ctx.stroke(); }

  // Stars & Goal Ring
  for (const st of s.stars) {
    if (st.taken) continue;
    drawSpotlight(ctx, st.x, st.y, 2, 18, "rgba(245, 158, 11, 0.4)");
    drawGlossyBall(ctx, st.x, st.y, 11, "#FACC15", "#B45309", "#FEF08A", 1.5);
  }
  drawSpotlight(ctx, s.goal.x, s.goal.y, 6, s.goal.r * 1.4, "rgba(34, 197, 94, 0.28)");
  ctx.strokeStyle = "#16A34A"; ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.arc(s.goal.x, s.goal.y, s.goal.r + Math.sin(t * 4) * 1.5, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = "#15803D"; ctx.font = "bold 12px Plus Jakarta Sans, sans-serif"; ctx.textAlign = "center";
  ctx.fillText("GOAL", s.goal.x, s.goal.y + 1);

  // Sled & Rider
  drawContactShadow(ctx, s.sled.x, s.sled.y + 12, 16, 5, 0.25);
  ctx.save(); ctx.translate(s.sled.x, s.sled.y); ctx.rotate(s.sled.angle);
  ctx.strokeStyle = "#2563EB"; ctx.lineWidth = 4.5;
  ctx.beginPath(); ctx.moveTo(-15, 7); ctx.lineTo(14, 7); ctx.lineTo(19, 1); ctx.stroke();
  drawGlossyBall(ctx, 0, -4, 7.5, "#FB7185", "#BE123C");
  ctx.restore();
}

// ============================================================================
// #102 arch-beat-runner (vr — Synthwave Pulse Dance Grid)
// ============================================================================
export function renderBeatRunner(ctx, s) {
  const W = 720, H = 460;
  const bg = ctx.createRadialGradient(360, 210, 40, 360, 230, 460);
  bg.addColorStop(0, "#1E1B4B"); bg.addColorStop(1, "#090D16");
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

  const frac = (s.timer % s.beatPeriod) / s.beatPeriod;
  const pulse = Math.max(0, 1 - frac * 3);

  // 9x5 Illuminated Beat Floor Pads
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 9; c++) {
      const even = (c + r + s.beatIdx) % 2 === 0;
      const px = 99 + c * 58 + 2, py = 58 + r * 58 + 2;
      drawBevelPanel(ctx, px, py, 54, 54, 8,
        even ? "#334155" : "#4338CA", even ? "#1E293B" : "#1E1B4B",
        even ? "#475569" : "#6366F1", 1.5, 0);
    }
  }

  for (const gem of s.gems) {
    const gx = 99 + gem.c * 58 + 29, gy = 58 + gem.r * 58 + 29;
    drawContactShadow(ctx, gx, gy + 12, 12, 5, 0.35);
    drawGlossyBall(ctx, gx, gy, 12, "#FBBF24", "#B45309", "#FEF08A", 1.5);
  }
  for (const e of s.enemies) {
    const ex = 99 + e.c * 58 + 29, ey = 58 + e.r * 58 + 29 - pulse * 6;
    drawContactShadow(ctx, ex, 58 + e.r * 58 + 42, 16, 6, 0.38);
    drawGlossyBall(ctx, ex, ey, 16, "#F472B6", "#BE185D", "#FDF2F8", 2);
  }

  // Hero Dancer Cube
  const hx = 99 + s.player.c * 58 + 13, hy = 58 + s.player.r * 58 + 13 - pulse * 5;
  drawContactShadow(ctx, hx + 16, 58 + s.player.r * 58 + 44, 18, 6, 0.42);
  drawBevelPanel(ctx, hx, hy, 32, 32, 7, "#4ADE80", "#16A34A", "#DCFCE7", 2, 0);

  // Lower Metronome Beat Bar
  drawBevelPanel(ctx, 80, 394, 560, 24, 8, "#1E293B", "#0F172A", "#475569", 1.5, 2);
  ctx.fillStyle = pulse > 0.35 ? "#F43F5E" : "#FFFFFF";
  ctx.fillRect(356, 388, 8, 36);
  const offset = (1 - frac) * 280;
  ctx.fillStyle = "#38BDF8";
  ctx.fillRect(360 - offset - 3, 396, 6, 20);
  ctx.fillRect(360 + offset - 3, 396, 6, 20);

  drawHudPill(ctx, s.msg, 360, 28, "#0F172A", s.msgColor, "#4F46E5");
}

// ============================================================================
// #103 arch-escort-diggers (yr — Lemmings Cavern Rescue)
// ============================================================================
export function renderEscortDiggers(ctx, s) {
  const W = 720, H = 480;
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#090D16"); bg.addColorStop(1, "#1E293B");
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

  // Top Role Toolbar
  const rw = W / s.roles.length;
  s.roles.forEach((role, idx) => {
    const sel = s.activeRole === role.id;
    drawBevelPanel(ctx, idx * rw + 5, 6, rw - 10, 36, 8,
      sel ? mixHex(role.color, "#FFFFFF", 0.2) : "#1E293B",
      sel ? role.color : "#0F172A",
      sel ? "#FFFFFF" : "#334155", sel ? 2 : 1.2, 2);
    ctx.fillStyle = "#FFFFFF"; ctx.font = "bold 12.5px Plus Jakarta Sans, sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(role.label, idx * rw + rw / 2, 24);
  });

  // Terrain Grid (dirt & green bridges)
  for (let r = 0; r < 107; r++) {
    for (let c = 0; c < 180; c++) {
      const val = s.grid[r * 180 + c];
      if (!val) continue;
      ctx.fillStyle = val === 1 ? ((c + r) % 3 === 0 ? "#92400E" : "#78350F") : "#22C55E";
      ctx.fillRect(c * 4, 50 + r * 4, 4, 4);
    }
  }

  // Spawn & Exit Portals
  drawBevelPanel(ctx, s.spawn.tx * 4 - 13, 50 + s.spawn.ty * 4 - 15, 26, 12, 3, "#7DD3FC", "#0284C7", "#E0F2FE", 1.5, 2);
  drawBevelPanel(ctx, s.exit.tx * 4 - 13, 50 + s.exit.ty * 4 - 23, 26, 28, 4, "#4ADE80", "#15803D", "#DCFCE7", 1.5, 2);

  // Explorer Lemmings
  for (const w of s.walkers) {
    if (!w.alive || w.saved) continue;
    const wx = w.x * 4, wy = 50 + w.y * 4;
    drawContactShadow(ctx, wx, wy + 1, 5, 2, 0.35);
    const col = w.role === "block" ? "#EF4444" : w.role === "dig" ? "#F59E0B" : w.role === "build" ? "#4ADE80" : "#38BDF8";
    ctx.fillStyle = col; ctx.fillRect(wx - 4, wy - 11, 8, 11);
    ctx.fillStyle = "#FEF08A"; ctx.beginPath(); ctx.arc(wx, wy - 13, 3.8, 0, Math.PI * 2); ctx.fill();
  }
}

// ============================================================================
// #104 arch-orbital-slingshot (br — Gravity Well Space Navigator)
// ============================================================================
export function renderOrbitalSlingshot(ctx, s) {
  const W = 720, H = 480, t = s.time || 0;
  ctx.fillStyle = "#020617"; ctx.fillRect(0, 0, W, H);
  drawStarfield(ctx, W, H, t, 75, true);

  // Planets + Gravity Contour Rings
  for (const pl of s.planets) {
    ctx.strokeStyle = "rgba(99, 102, 241, 0.22)"; ctx.lineWidth = 1.5;
    for (const mult of [1.8, 2.7, 3.6]) {
      ctx.beginPath(); ctx.arc(pl.x, pl.y, pl.r * mult, 0, Math.PI * 2); ctx.stroke();
    }
    drawSpotlight(ctx, pl.x, pl.y, pl.r * 0.8, pl.r * 1.8, "rgba(56, 189, 248, 0.25)");
    drawGlossyBall(ctx, pl.x, pl.y, pl.r, pl.color, mixHex(pl.color, "#020617", 0.65), "#E0E7FF", 1.5);
  }

  // Orbit Trail
  if (s.trail.length > 1) {
    ctx.strokeStyle = "rgba(56, 189, 248, 0.55)"; ctx.lineWidth = 2.5;
    ctx.beginPath();
    s.trail.forEach((pt, idx) => { if (idx === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y); });
    ctx.stroke();
  }

  for (const st of s.stars) {
    if (st.taken) continue;
    drawSpotlight(ctx, st.x, st.y, 2, 16, "rgba(245, 158, 11, 0.45)");
    drawGlossyBall(ctx, st.x, st.y, 9, "#FACC15", "#B45309", "#FEF08A", 1.2);
  }

  // Docking Ring
  drawSpotlight(ctx, s.dock.x, s.dock.y, 6, s.dock.r * 1.5, "rgba(34, 197, 94, 0.35)");
  ctx.strokeStyle = "#4ADE80"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(s.dock.x, s.dock.y, s.dock.r + Math.sin(t * 4) * 1.5, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = "#86EFAC"; ctx.font = "bold 11px Plus Jakarta Sans, sans-serif";
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText("DOCK", s.dock.x, s.dock.y);

  // Delta Ship + Thrust Plume
  ctx.save(); ctx.translate(s.ship.x, s.ship.y); ctx.rotate(s.ship.angle);
  if (s.thrusting && s.ship.fuel > 0) {
    ctx.fillStyle = "#F97316";
    ctx.beginPath(); ctx.moveTo(-7, -5); ctx.lineTo(-22 - (t % 0.1) * 50, 0); ctx.lineTo(-7, 5); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = "#F8FAFC"; ctx.strokeStyle = "#0F172A"; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(-9, -8); ctx.lineTo(-5, 0); ctx.lineTo(-9, 8); ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.restore();
}

// ============================================================================
// #105 arch-laser-optics (xr — Optics Prism & Mirror Lab)
// ============================================================================
export function renderLaserOptics(ctx, s) {
  const W = 720, H = 460;
  ctx.fillStyle = "#090D16"; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "rgba(148, 163, 184, 0.12)"; ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = 40; x < W; x += 40) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
  for (let y = 40; y < H; y += 40) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
  ctx.stroke();

  // Dual-pass glowing Laser Beams
  for (const b of s.beams) {
    ctx.strokeStyle = b.color; ctx.lineWidth = 7; ctx.globalAlpha = 0.28;
    ctx.beginPath(); ctx.moveTo(b.x1, b.y1); ctx.lineTo(b.x2, b.y2); ctx.stroke();
    ctx.globalAlpha = 1; ctx.strokeStyle = b.color; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(b.x1, b.y1); ctx.lineTo(b.x2, b.y2); ctx.stroke();
    ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(b.x1, b.y1); ctx.lineTo(b.x2, b.y2); ctx.stroke();
  }

  // Interior Steel Baffles
  for (const w of s.walls) {
    ctx.strokeStyle = "#64748B"; ctx.lineWidth = 9; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(w.x1, w.y1); ctx.lineTo(w.x2, w.y2); ctx.stroke();
    ctx.strokeStyle = "#94A3B8"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(w.x1, w.y1); ctx.lineTo(w.x2, w.y2); ctx.stroke();
  }

  // Emitter Turret
  drawBevelPanel(ctx, s.emitter.x - 20, s.emitter.y - 14, 24, 28, 5, "#FB7185", "#BE123C", "#881337", 2, 3);

  // Rotating Mirrors & Prisms
  for (const m of s.mirrors) {
    const ang = (m.angleIdx * Math.PI) / 4;
    drawSpotlight(ctx, m.x, m.y, 4, 34, m.kind === "prism" ? "rgba(56, 189, 248, 0.2)" : "rgba(226, 232, 240, 0.14)");
    ctx.strokeStyle = "rgba(255,255,255,0.12)"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(m.x, m.y, 32, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = m.kind === "prism" ? "#38BDF8" : "#F8FAFC"; ctx.lineWidth = 6.5; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(m.x - Math.cos(ang) * 26, m.y - Math.sin(ang) * 26);
    ctx.lineTo(m.x + Math.cos(ang) * 26, m.y + Math.sin(ang) * 26); ctx.stroke();
    ctx.fillStyle = "#94A3B8"; ctx.font = "bold 10px Plus Jakarta Sans, sans-serif";
    ctx.textAlign = "center"; ctx.fillText(m.kind === "prism" ? "PRISM" : "MIRROR", m.x, m.y + 44);
  }

  // Optical Receivers
  for (const tg of s.targets) {
    const hit = s.hitIds.includes(tg.id);
    if (hit) drawSpotlight(ctx, tg.x, tg.y, 4, 32, "rgba(34, 197, 94, 0.45)");
    drawBevelPanel(ctx, tg.x - 16, tg.y - 16, 32, 32, 6,
      hit ? "#4ADE80" : "#475569", hit ? "#16A34A" : "#1E293B", hit ? "#DCFCE7" : "#94A3B8", 2.5, 3);
  }
}

// ============================================================================
// #106 arch-sticky-katamari (Sr — Clutter Roll-Up Studio Floor)
// ============================================================================
export function renderStickyKatamari(ctx, s) {
  const W = 720, H = 480;
  ctx.fillStyle = "#ECFDF5"; ctx.fillRect(0, 0, W, H);
  const camX = s.ball.x - 360, camY = s.ball.y - 240;
  const ox = -((camX % 60 + 60) % 60), oy = -((camY % 60 + 60) % 60);
  ctx.strokeStyle = "#A7F3D0"; ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (let x = ox; x < W; x += 60) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
  for (let y = oy; y < H; y += 60) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
  ctx.stroke();

  // Loose Props
  for (const it of s.items) {
    if (it.stuck) continue;
    const sx = it.x - camX, sy = it.y - camY;
    if (sx < -60 || sx > W + 60 || sy < -60 || sy > H + 60) continue;
    drawContactShadow(ctx, sx, sy + it.size * 0.72, it.size * 0.95, it.size * 0.45, 0.25);
    const tooBig = it.size > s.ball.r * 0.92;
    drawGlossyBall(ctx, sx, sy, it.size, it.color, mixHex(it.color, "#0F172A", 0.42), tooBig ? "#0F172A" : "#FFFFFF", tooBig ? 2.2 : 1.2);
  }

  // Rolling Katamari Core + Stuck Clutter
  drawContactShadow(ctx, 360, 240 + s.ball.r * 0.78, s.ball.r * 1.15, s.ball.r * 0.45, 0.34);
  drawGlossyBall(ctx, 360, 240, s.ball.r, "#34D399", "#065F46", "#064E3B", 3);
  for (const it of s.items) {
    if (!it.stuck) continue;
    const ang = it.localAngle + s.ball.rot;
    const sx = 360 + Math.cos(ang) * it.localDist, sy = 240 + Math.sin(ang) * it.localDist;
    drawGlossyBall(ctx, sx, sy, it.size * 0.72, it.color, mixHex(it.color, "#0F172A", 0.4));
  }
}

// ============================================================================
// #107 arch-cell-arena (Cr — Petri Agar Dish Arena)
// ============================================================================
export function renderCellArena(ctx, s) {
  const W = 720, H = 480;
  ctx.fillStyle = "#F0F9FF"; ctx.fillRect(0, 0, W, H);
  const cx = s.myCells.length ? s.myCells.reduce((a, c) => a + c.x, 0) / s.myCells.length : 0;
  const cy = s.myCells.length ? s.myCells.reduce((a, c) => a + c.y, 0) / s.myCells.length : 0;
  const camX = cx - 360, camY = cy - 240;

  ctx.strokeStyle = "#BAE6FD"; ctx.lineWidth = 1;
  const ox = -((camX % 48 + 48) % 48), oy = -((camY % 48 + 48) % 48);
  ctx.beginPath();
  for (let x = ox; x < W; x += 48) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
  for (let y = oy; y < H; y += 48) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
  ctx.stroke();

  for (const fd of s.foods) {
    const sx = fd.x - camX, sy = fd.y - camY;
    if (sx < -10 || sx > W + 10 || sy < -10 || sy > H + 10) continue;
    drawGlossyBall(ctx, sx, sy, 5.5, fd.color, mixHex(fd.color, "#0F172A", 0.35));
  }

  for (const b of s.bots) {
    const sx = b.x - camX, sy = b.y - camY, r = s.massR(b.mass);
    drawContactShadow(ctx, sx, sy + r * 0.72, r * 0.95, r * 0.4, 0.22);
    drawGlossyBall(ctx, sx, sy, r, b.color, mixHex(b.color, "#0F172A", 0.42), "#FFFFFF", 1.8);
    ctx.fillStyle = "#FFFFFF"; ctx.font = "bold 11px JetBrains Mono, monospace";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(String(Math.round(b.mass)), sx, sy);
  }

  for (const p of s.myCells) {
    const sx = p.x - camX, sy = p.y - camY, r = s.massR(p.mass);
    drawContactShadow(ctx, sx, sy + r * 0.72, r * 0.98, r * 0.42, 0.28);
    drawGlossyBall(ctx, sx, sy, r, "#22D3EE", "#0E7490", "#CFFAFE", 2.5);
    ctx.fillStyle = "#FFFFFF"; ctx.font = "bold 12px JetBrains Mono, monospace";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(String(Math.round(p.mass)), sx, sy);
  }
}

// ============================================================================
// #108 arch-sokoban (Er — Warehouse Crate Dock)
// ============================================================================
export function renderSokoban(ctx, s) {
  const W = 720, H = 460;
  ctx.fillStyle = "#1E293B"; ctx.fillRect(0, 0, W, H);
  // Top Controls Bar
  ctx.fillStyle = "#0F172A"; ctx.fillRect(0, 0, W, 48);
  drawBevelPanel(ctx, 14, 9, 134, 30, 7, "#475569", "#1E293B", "#64748B", 1.5, 2);
  drawBevelPanel(ctx, 158, 9, 134, 30, 7, "#475569", "#1E293B", "#64748B", 1.5, 2);
  ctx.fillStyle = "#FFFFFF"; ctx.font = "bold 12px Plus Jakarta Sans, sans-serif";
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(`[Z] Undo (${s.undoLen})`, 81, 24);
  ctx.fillText("[R] Reset Floor", 225, 24);

  const bx = (720 - s.state.cols * 56) / 2, by = 62 + (398 - s.state.rows * 56) / 2;
  let hasDeadlock = false;

  for (let r = 0; r < s.state.rows; r++) {
    for (let c = 0; c < s.state.cols; c++) {
      const x = bx + c * 56, y = by + r * 56, key = `${c},${r}`;
      if (s.state.walls.has(key)) {
        drawBevelPanel(ctx, x + 1, y + 1, 54, 54, 6, "#64748B", "#334155", "#94A3B8", 1.8, 2);
      } else {
        ctx.fillStyle = "#0F172A";
        ctx.beginPath(); ctx.roundRect(x + 1, y + 1, 54, 54, 4); ctx.fill();
      }
      if (s.state.goals.has(key)) {
        drawSpotlight(ctx, x + 28, y + 28, 3, 20, "rgba(34, 197, 94, 0.35)");
        drawGlossyBall(ctx, x + 28, y + 28, 10, "#4ADE80", "#15803D");
      }
      if (s.state.crates.has(key)) {
        const onGoal = s.state.goals.has(key), dead = s.isDeadlock(s.state, c, r);
        if (dead) hasDeadlock = true;
        drawContactShadow(ctx, x + 28, y + 48, 20, 6, 0.4);
        const top = dead ? "#F87171" : onGoal ? "#34D399" : "#F59E0B";
        const bot = dead ? "#B91C1C" : onGoal ? "#047857" : "#B45309";
        drawBevelPanel(ctx, x + 7, y + 7, 42, 42, 7, top, bot, "#FEF3C7", 2, 2);
        ctx.strokeStyle = "rgba(255,255,255,0.28)"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(x + 12, y + 12); ctx.lineTo(x + 44, y + 44); ctx.stroke();
      }
    }
  }

  const px = bx + s.state.player.c * 56 + 28, py = by + s.state.player.r * 56 + 28;
  drawContactShadow(ctx, px, py + 14, 15, 6, 0.42);
  drawGlossyBall(ctx, px, py, 16, "#38BDF8", "#0369A1", "#FFFFFF", 2);

  ctx.textAlign = "right"; ctx.fillStyle = hasDeadlock ? "#F87171" : "#94A3B8";
  ctx.fillText(hasDeadlock ? "Corner Deadlock Detected — Press Z to Undo!" : "Push all crates onto green pads", 704, 24);
}

// ============================================================================
// #109 arch-word-blaster (Or — Trie Word Fleet Interceptor)
// ============================================================================
export function renderWordBlaster(ctx, s) {
  const W = 720, H = 480, t = s.time || 0;
  ctx.fillStyle = "#020617"; ctx.fillRect(0, 0, W, H);
  drawStarfield(ctx, W, H, t, 85, true);

  for (const l of s.lasers) {
    ctx.strokeStyle = "rgba(56, 189, 248, 0.45)"; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(360, 424); ctx.lineTo(l.x, l.y); ctx.stroke();
    ctx.strokeStyle = "#E0F2FE"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(360, 424); ctx.lineTo(l.x, l.y); ctx.stroke();
  }

  ctx.font = "bold 16px JetBrains Mono, monospace"; ctx.textBaseline = "middle";
  for (const w of s.words) {
    const locked = w.id === s.lockId;
    const tw = ctx.measureText(w.word).width;
    const boxW = tw + 24;
    if (locked) drawSpotlight(ctx, w.x, w.y, 4, boxW * 0.7, "rgba(56, 189, 248, 0.25)");
    drawBevelPanel(ctx, w.x - boxW / 2, w.y - 16, boxW, 30, 8,
      locked ? "#1D4ED8" : "#334155", locked ? "#1E3A8A" : "#0F172A",
      locked ? "#38BDF8" : "#475569", 2, 3);
    const done = w.word.slice(0, w.typed), rest = w.word.slice(w.typed), sx = w.x - tw / 2;
    ctx.textAlign = "left";
    ctx.fillStyle = "#4ADE80"; ctx.fillText(done, sx, w.y - 1);
    ctx.fillStyle = "#F8FAFC"; ctx.fillText(rest, sx + ctx.measureText(done).width, w.y - 1);
  }

  // Player Defense Ship + Thruster
  drawSpotlight(ctx, 360, 444, 3, 28, "rgba(56, 189, 248, 0.4)");
  ctx.fillStyle = "#3B82F6"; ctx.strokeStyle = "#BAE6FD"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(360, 415); ctx.lineTo(340, 448); ctx.lineTo(380, 448); ctx.closePath();
  ctx.fill(); ctx.stroke();

  ctx.fillStyle = s.prefix ? "#38BDF8" : "#94A3B8";
  ctx.font = "bold 12px Plus Jakarta Sans, sans-serif"; ctx.textAlign = "center";
  ctx.fillText(s.prefix ? `LOCKED: ${s.prefix.toUpperCase()}` : "Type any starting letter to Trie-lock target", 360, 468);
}

// ============================================================================
// #110 arch-minimax-blitz (kr — Studio Connect-4 Upright Rack)
// ============================================================================
export function renderMinimaxBlitz(ctx, s) {
  const W = 720, H = 480;
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#E2E8F0"); bg.addColorStop(1, "#CBD5E1");
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  // Subtle Tabletop Surface
  ctx.fillStyle = "#94A3B8"; ctx.fillRect(0, 442, W, 38);

  if (s.turn === 1 && !s.over) {
    drawGlossyBall(ctx, 143 + s.hoverCol * 62 + 31, 38, 21, "#F87171", "#B91C1C", "#7F1D1D", 1.5);
  }

  // Blue Rack Extrusion & Shadow
  drawBevelPanel(ctx, 131, 64, 458, 396, 16, "#2563EB", "#1E3A8A", "#172554", 2.5, 8);
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 7; c++) {
      const cx = 143 + c * 62 + 31, cy = 76 + r * 62 + 31;
      const cell = s.board[r * 7 + c];
      const fallingHere = s.falling && s.falling.c === c && s.falling.r === r;
      if (cell === 0 || fallingHere) {
        ctx.fillStyle = "#CBD5E1"; ctx.beginPath(); ctx.arc(cx, cy, 23, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#1E3A8A"; ctx.lineWidth = 2; ctx.stroke();
      } else if (cell === 1) {
        drawGlossyBall(ctx, cx, cy, 23, "#F87171", "#B91C1C", "#991B1B", 2);
      } else {
        drawGlossyBall(ctx, cx, cy, 23, "#FDE047", "#CA8A04", "#854D0E", 2);
      }
    }
  }
  if (s.falling) {
    const fc = s.falling.p === 1 ? "#F87171" : "#FDE047", fd = s.falling.p === 1 ? "#B91C1C" : "#CA8A04";
    drawGlossyBall(ctx, 143 + s.falling.c * 62 + 31, s.falling.y, 23, fc, fd);
  }
}

// ============================================================================
// #111 arch-kitchen-dash (Ar — Bistro Order Prep Counter)
// ============================================================================
export function renderKitchenDash(ctx, s) {
  const W = 720, H = 480;
  // Bistro Checkered Warm Tile Floor
  ctx.fillStyle = "#FEF3C7"; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#FDE68A";
  for (let y = 96; y < H; y += 32) {
    for (let x = ((y / 32) % 2) * 32; x < W; x += 64) ctx.fillRect(x, y, 32, 32);
  }

  // Anodized Order Rail
  ctx.fillStyle = "#0F172A"; ctx.fillRect(0, 0, W, 94);
  s.orders.forEach((ord, idx) => {
    const ox = 16 + idx * 172, deluxe = ord.want === "deluxe_burger";
    drawBevelPanel(ctx, ox, 10, 160, 74, 7, "#FFFFFF", "#F1F5F9", "#334155", 1.5, 3);
    ctx.fillStyle = deluxe ? "#8B5CF6" : "#EA580C"; ctx.fillRect(ox + 1, 11, 158, 12);
    ctx.fillStyle = "#0F172A"; ctx.font = "bold 12px Plus Jakarta Sans, sans-serif"; ctx.textAlign = "left"; ctx.textBaseline = "alphabetic";
    ctx.fillText(`#${ord.id} ${ord.label}`, ox + 8, 39);
    ctx.fillStyle = "#64748B"; ctx.font = "11px Plus Jakarta Sans, sans-serif";
    ctx.fillText(deluxe ? "Bun + Patty + Tom." : "Bun + Cooked Patty", ox + 8, 56);
    ctx.fillStyle = "#E2E8F0"; ctx.fillRect(ox + 8, 66, 144, 8);
    ctx.fillStyle = ord.time < 7 ? "#EF4444" : "#22C55E";
    ctx.fillRect(ox + 8, 66, 144 * Math.max(0, ord.time / ord.maxTime), 8);
  });

  // Workstations
  for (const st of s.stations) {
    drawContactShadow(ctx, st.x + st.w / 2, st.y + st.h + 4, st.w * 0.5, 6, 0.28);
    drawBevelPanel(ctx, st.x, st.y, st.w, st.h, 8, mixHex(st.color, "#FFFFFF", 0.2), st.color, "#0F172A", 2, 3);
    ctx.fillStyle = "#FFFFFF"; ctx.font = "bold 12px Plus Jakarta Sans, sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
    ctx.fillText(st.label, st.x + st.w / 2, st.y + 22);
    if (st.id === "chop" && s.chop.item) {
      ctx.fillStyle = "#0F172A"; ctx.fillRect(st.x + 10, st.y + 34, st.w - 20, 10);
      ctx.fillStyle = "#4ADE80"; ctx.fillRect(st.x + 10, st.y + 34, (st.w - 20) * Math.min(1, s.chop.prog), 10);
    }
    if (st.id === "grill" && s.grill.item) {
      ctx.fillStyle = "#0F172A"; ctx.fillRect(st.x + 10, st.y + 34, st.w - 20, 10);
      ctx.fillStyle = s.grill.item === "burnt" ? "#111827" : s.grill.item === "cooked_patty" ? "#22C55E" : "#FACC15";
      ctx.fillRect(st.x + 10, st.y + 34, (st.w - 20) * Math.min(1, s.grill.prog), 10);
    }
    if (st.id === "plate" && s.plated.length > 0) {
      ctx.fillStyle = "#FEF08A"; ctx.font = "10px Plus Jakarta Sans, sans-serif";
      ctx.fillText(s.plated.map((x) => x.slice(0, 3)).join("+"), st.x + st.w / 2, st.y + 42);
    }
  }

  // Chef Player + Holding Badge
  drawContactShadow(ctx, s.chef.x, s.chef.y + 14, 17, 6, 0.34);
  drawGlossyBall(ctx, s.chef.x, s.chef.y, s.chef.r, "#334155", "#090D16", "#FFFFFF", 1.5);
  drawGlossyBall(ctx, s.chef.x, s.chef.y - 3, 10, "#FFFFFF", "#CBD5E1");
  ctx.fillStyle = "#0F172A"; ctx.font = "bold 11px Plus Jakarta Sans, sans-serif";
  ctx.textAlign = "center"; ctx.fillText(`Holding: ${s.itemLabel(s.chef.holding)}`, s.chef.x, s.chef.y - 24);
}

// ============================================================================
// #112 arch-micro-metroidvania (Mr — 4-Room Ruin Exploration)
// ============================================================================
export function renderMicroMetroidvania(ctx, s) {
  const W = 720, H = 460, t = s.time || 0;
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, mixHex(s.room.bg, "#020617", 0.35)); g.addColorStop(1, s.room.bg);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

  // Parallax Ruin Columns
  ctx.fillStyle = "rgba(255, 255, 255, 0.04)";
  for (let x = 70; x < W; x += 145) ctx.fillRect(x, 0, 32, 410);

  // Platforms & Phase Gates
  for (const pf of s.room.platforms) {
    if (pf.gate === "dash") {
      drawSpotlight(ctx, pf.x + pf.w * 0.5, pf.y + pf.h * 0.5, 4, 34, "rgba(244, 63, 94, 0.4)");
      drawBevelPanel(ctx, pf.x, pf.y, pf.w, pf.h, 4, "#FB7185", "#BE123C", "#FDA4AF", 1.5, 0);
    } else {
      drawBevelPanel(ctx, pf.x, pf.y, pf.w, pf.h, 4, "#64748B", "#334155", "#1E293B", 1.5, 0);
    }
  }

  // Hovering Ability Relic
  if (s.room.item && !s.relics[s.room.item.id]) {
    const it = s.room.item, bob = Math.sin(t * 4) * 4;
    drawSpotlight(ctx, it.x, it.y + bob, 4, 28, "rgba(250, 204, 21, 0.4)");
    drawGlossyBall(ctx, it.x, it.y + bob, 13, it.color, mixHex(it.color, "#0F172A", 0.45), "#FFFFFF", 2);
    ctx.fillStyle = "#FFFFFF"; ctx.font = "bold 11px Plus Jakarta Sans, sans-serif";
    ctx.textAlign = "center"; ctx.fillText(it.label, it.x, it.y + bob - 19);
  }

  // Agile Explorer + Visor
  drawContactShadow(ctx, s.player.x + s.player.w * 0.5, s.player.y + s.player.h + 2, 13, 4, 0.35);
  const col = s.player.dashTimer > 0 ? "#F59E0B" : "#22C55E";
  drawBevelPanel(ctx, s.player.x, s.player.y, s.player.w, s.player.h, 5, mixHex(col, "#FFFFFF", 0.25), col, "#0F172A", 1.5, 0);
  ctx.fillStyle = "#E0F2FE"; ctx.fillRect(s.player.facing > 0 ? s.player.x + 12 : s.player.x + 4, s.player.y + 6, 6, 6);

  // Top-Right 4-Room Minimap & Guidance Pill
  drawBevelPanel(ctx, 628, 10, 74, 52, 6, "#1E293B", "#0F172A", "#475569", 1.5, 2);
  for (const [rid, [mx, my]] of Object.entries({ upper: [0, 0], vault: [1, 0], hub: [0, 1], east: [1, 1] })) {
    ctx.fillStyle = rid === s.roomId ? "#38BDF8" : "rgba(255,255,255,0.22)";
    ctx.beginPath(); ctx.roundRect(634 + mx * 34, 14 + my * 22, 28, 18, 3); ctx.fill();
  }
  ctx.fillStyle = "#E2E8F0"; ctx.font = "bold 12px Plus Jakarta Sans, sans-serif";
  ctx.textAlign = "left"; ctx.fillText(s.msg, 16, 28);
}
