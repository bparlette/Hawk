// Tapcade 112 — Micro-Sports Deck Visual Beauty Pass Renderers (52 Sports across 8 Factories)
// Dramatic stadium floodlights, crowd tiers, textured surfaces, contact & flight shadows, Moth sprite preservation.
import {
  mixHex,
  drawContactShadow,
  drawEdgeVignette,
  drawSpotlight,
  drawGlossyBall,
  drawBevelPanel,
  drawParallaxClouds,
} from "./beauty-shared.js";

function drawCrowdStands(ctx, w, topH, baseCol = "#1E293B", t = 0) {
  ctx.fillStyle = baseCol;
  ctx.fillRect(0, 0, w, topH);
  const cols = ["#EF4444", "#38BDF8", "#FACC15", "#F8FAFC", "#4ADE80", "#F472B6"];
  for (let r = 0; r < 2; r++) {
    const cy = 11 + r * 11;
    for (let x = 8 + r * 7; x < w - 8; x += 15) {
      const bob = Math.sin(t * 5 + x * 0.4 + r * 2) * 1.2;
      ctx.fillStyle = cols[(Math.floor(x / 15) + r * 3) % cols.length];
      ctx.beginPath();
      ctx.arc(x, cy + bob, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.fillStyle = "#0F172A";
  ctx.fillRect(0, topH - 4, w, 4);
}

function drawStadiumBeams(ctx, w, h, leftX = 80, rightX = w - 80) {
  ctx.save();
  for (const bx of [leftX, rightX]) {
    const beam = ctx.createLinearGradient(bx, 0, w * 0.5, h * 0.72);
    beam.addColorStop(0, "rgba(254, 249, 195, 0.16)");
    beam.addColorStop(1, "rgba(254, 249, 195, 0)");
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(bx - 18, 0);
    ctx.lineTo(bx + 18, 0);
    ctx.lineTo(w * 0.5 + 150, h * 0.75);
    ctx.lineTo(w * 0.5 - 150, h * 0.75);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function drawBanner(ctx, text, cx, cy, col = "#FACC15") {
  drawBevelPanel(ctx, cx - 135, cy - 19, 270, 38, 10, "#1E293B", "#0F172A", col, 2, 4);
  ctx.fillStyle = col;
  ctx.font = 'bold 15px monospace';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, cx, cy);
}

// ============================================================================
// FACTORY 1: vn (En — 9 Team Ball & Derby Sports, preserving Moth pixel sprites)
// ============================================================================
export function renderTeamSports(ctx, s) {
  const W = 600, H = 380, v = s.variant, t = s.time || 0;
  const isHockey = v === "sports-hockey-2v2";
  const isBball = v === "sports-bball-2v2";
  const isBumper = v === "sports-bumper-cars";
  const isDerby = v === "sports-roller-derby";
  const isDodge = v === "sports-dodgeball";
  const isCarBall = v === "sports-car-ball";
  const isEndzone = v === "sports-blitz-2v2" || v === "sports-rugby-run";

  // Depth Plane 1 & 2: Bespoke Stadium / Rink / Court / Oval per variant
  if (isHockey) {
    drawCrowdStands(ctx, W, 24, "#0F172A", t);
    ctx.fillStyle = "#1E293B";
    ctx.fillRect(0, 24, W, H - 24);
    const ice = ctx.createLinearGradient(0, 24, 0, H - 14);
    ice.addColorStop(0, "#E0F2FE");
    ice.addColorStop(0.5, "#F0F9FF");
    ice.addColorStop(1, "#BAE6FD");
    ctx.fillStyle = ice;
    ctx.beginPath(); ctx.roundRect(14, 24, W - 28, H - 36, 26); ctx.fill();
    ctx.strokeStyle = "#EF4444"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(300, 24); ctx.lineTo(300, H - 12); ctx.stroke();
    ctx.strokeStyle = "#3B82F6"; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(300, 198, 52, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(190, 24); ctx.lineTo(190, H - 12); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(410, 24); ctx.lineTo(410, H - 12); ctx.stroke();
    drawBevelPanel(ctx, 2, 136, 14, 108, 4, "#3B82F6", "#1D4ED8", "#1E3A8A", 2, 2);
    drawBevelPanel(ctx, 584, 136, 14, 108, 4, "#F87171", "#DC2626", "#7F1D1D", 2, 2);
    drawStadiumBeams(ctx, W, H, 100, 500);
  } else if (isBball) {
    drawCrowdStands(ctx, W, 24, "#1E293B", t);
    ctx.fillStyle = "#334155"; ctx.fillRect(0, 24, W, H - 24);
    const wood = ctx.createLinearGradient(24, 24, 24, 356);
    wood.addColorStop(0, "#D97706");
    wood.addColorStop(0.5, "#F59E0B");
    wood.addColorStop(1, "#B45309");
    ctx.fillStyle = wood; ctx.fillRect(24, 24, 552, 332);
    ctx.strokeStyle = "rgba(120, 53, 15, 0.2)"; ctx.lineWidth = 1;
    for (let y = 36; y < 356; y += 14) {
      ctx.beginPath(); ctx.moveTo(24, y); ctx.lineTo(576, y); ctx.stroke();
    }
    ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 2.5;
    ctx.strokeRect(24, 24, 552, 332);
    ctx.beginPath(); ctx.moveTo(300, 24); ctx.lineTo(300, 356); ctx.stroke();
    ctx.beginPath(); ctx.arc(300, 190, 42, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(554, 190, 120, Math.PI * 0.5, Math.PI * 1.5); ctx.stroke();
    ctx.beginPath(); ctx.arc(46, 190, 120, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke();
    ctx.strokeStyle = "#EF4444"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(554, 190, 14, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(46, 190, 14, 0, Math.PI * 2); ctx.stroke();
    drawStadiumBeams(ctx, W, H, 120, 480);
  } else if (isBumper) {
    const sky = ctx.createRadialGradient(300, 190, 20, 300, 190, 320);
    sky.addColorStop(0, "#1E1B4B");
    sky.addColorStop(1, "#090D16");
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    drawContactShadow(ctx, 300, 196, s.ringR + 8, s.ringR + 8, 0.55);
    const plat = ctx.createRadialGradient(270, 150, 10, 300, 190, s.ringR);
    plat.addColorStop(0, "#334155");
    plat.addColorStop(1, "#0F172A");
    ctx.fillStyle = plat;
    ctx.beginPath(); ctx.arc(300, 190, s.ringR, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#F43F5E"; ctx.lineWidth = 5; ctx.stroke();
    ctx.strokeStyle = "rgba(56, 189, 248, 0.2)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(300, 190, s.ringR * 0.58, 0, Math.PI * 2); ctx.stroke();
  } else if (isDerby) {
    drawCrowdStands(ctx, W, 22, "#1E1B4B", t);
    ctx.fillStyle = "#1E1B4B"; ctx.fillRect(0, 22, W, H - 22);
    ctx.fillStyle = "#334155";
    ctx.beginPath(); ctx.ellipse(300, 196, 260, 154, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#F472B6"; ctx.lineWidth = 4; ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,0.22)"; ctx.lineWidth = 2; ctx.setLineDash([12, 12]);
    ctx.beginPath(); ctx.ellipse(300, 196, 195, 110, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "#0F172A";
    ctx.beginPath(); ctx.ellipse(300, 196, 130, 62, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#FACC15"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(300, 258); ctx.lineTo(300, 348); ctx.stroke();
  } else if (isDodge) {
    drawCrowdStands(ctx, W, 24, "#1E293B", t);
    ctx.fillStyle = "#92400E"; ctx.fillRect(0, 24, W, H - 24);
    const gym = ctx.createLinearGradient(24, 24, 24, 356);
    gym.addColorStop(0, "#FEF3C7");
    gym.addColorStop(1, "#FDE68A");
    ctx.fillStyle = gym; ctx.fillRect(24, 24, 552, 332);
    ctx.strokeStyle = "rgba(180, 83, 9, 0.22)"; ctx.lineWidth = 1;
    for (let y = 38; y < 356; y += 18) { ctx.beginPath(); ctx.moveTo(24, y); ctx.lineTo(576, y); ctx.stroke(); }
    ctx.strokeStyle = "#DC2626"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(300, 24); ctx.lineTo(300, 356); ctx.stroke();
    ctx.strokeStyle = "#3B82F6"; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(300, 190, 44, 0, Math.PI * 2); ctx.stroke();
  } else {
    drawCrowdStands(ctx, W, 24, isCarBall ? "#090D16" : "#14532D", t);
    ctx.fillStyle = isCarBall ? "#0F172A" : "#14532D"; ctx.fillRect(0, 24, W, H - 24);
    ctx.fillStyle = isCarBall ? "#1E293B" : "#16A34A"; ctx.fillRect(24, 24, 552, 332);
    ctx.fillStyle = isCarBall ? "rgba(56,189,248,0.06)" : "rgba(255,255,255,0.08)";
    for (let x = 24; x < 576; x += 60) ctx.fillRect(x, 24, 30, 332);
    ctx.strokeStyle = "rgba(255,255,255,0.8)"; ctx.lineWidth = 2.5;
    ctx.strokeRect(24, 24, 552, 332);
    ctx.beginPath(); ctx.moveTo(300, 24); ctx.lineTo(300, 356); ctx.stroke();
    ctx.beginPath(); ctx.arc(300, 190, 48, 0, Math.PI * 2); ctx.stroke();
    if (isEndzone) {
      ctx.fillStyle = "rgba(37,99,235,0.38)"; ctx.fillRect(24, 24, 36, 332);
      ctx.fillStyle = "rgba(220,38,38,0.38)"; ctx.fillRect(540, 24, 36, 332);
    } else {
      drawBevelPanel(ctx, 6, 136, 18, 108, 4, "#3B82F6", "#1D4ED8", "#1E3A8A", 2, 2);
      drawBevelPanel(ctx, 576, 136, 18, 108, 4, "#F87171", "#DC2626", "#7F1D1D", 2, 2);
    }
    drawStadiumBeams(ctx, W, H, 90, 510);
  }

  // Entities: glossy race/bumper cars OR Moth's preserved pixel-art athletes!
  for (let i = 0; i < s.players.length; i++) {
    const p = s.players[i];
    if (!p.alive) continue;
    ctx.save();
    ctx.translate(p.x, p.y);
    if (s.isVehicle) {
      ctx.rotate(p.angle);
      drawContactShadow(ctx, 0, 5, 21, 13, 0.36);
      drawBevelPanel(ctx, -18, -12, 36, 24, 6, p.team === "blue" ? "#60A5FA" : "#F87171", p.team === "blue" ? "#1D4ED8" : "#B91C1C", "#0F172A", 2, 0);
      ctx.fillStyle = "#E0F2FE";
      ctx.beginPath(); ctx.roundRect(3, -8, 9, 16, 2); ctx.fill();
      ctx.fillStyle = "#FEF08A";
      ctx.fillRect(15, -9, 3, 5);
      ctx.fillRect(15, 4, 3, 5);
      if (p.isPlayer) {
        ctx.strokeStyle = "#FACC15"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(0, 0, p.r + 5, 0, Math.PI * 2); ctx.stroke();
      }
    } else if (s.hasSprites) {
      const sp = s.getSprite(p, i);
      const frame = Math.hypot(p.vx, p.vy) < 25 ? sp.idle : Math.floor(p.phase ?? 0) % 2 === 0 ? sp.runA : sp.runB;
      if (p.isPlayer) {
        ctx.strokeStyle = "#FACC15"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.ellipse(0, 12, p.r + 6, 7, 0, 0, Math.PI * 2); ctx.stroke();
      }
      if (p.shield > 0) {
        ctx.strokeStyle = "#38BDF8"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.ellipse(0, 12, p.r + 11, 10, 0, 0, Math.PI * 2); ctx.stroke();
      }
      drawContactShadow(ctx, 0, 12, p.r * 1.05, p.r * 0.42, 0.34);
      ctx.save();
      ctx.scale(p.face ?? 1, 1);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(frame, -18, -31, 36, 44);
      ctx.restore();
    } else {
      drawContactShadow(ctx, 0, p.r * 0.75, p.r, p.r * 0.45, 0.32);
      drawGlossyBall(ctx, 0, 0, p.r, p.team === "blue" ? "#3B82F6" : "#EF4444", p.team === "blue" ? "#1E3A8A" : "#991B1B", "#FFFFFF", 1.8);
    }
    ctx.restore();
  }

  if (s.hasBall) {
    const b = s.ball;
    drawContactShadow(ctx, b.x + 1, b.y + b.r * 0.85, b.r * 1.1, b.r * 0.48, 0.34);
    const bc = isHockey ? "#1E293B" : isBball ? "#F97316" : isDodge ? "#DC2626" : isEndzone ? "#B45309" : "#F8FAFC";
    drawGlossyBall(ctx, b.x, b.y, b.r, bc, mixHex(bc, "#090D16", 0.55), "#0F172A", 1.8);
  }

  // Scoreboard HUD + boost bar
  drawBevelPanel(ctx, 198, 4, 204, 24, 8, "#1E293B", "#0F172A", "#475569", 1.5, 2);
  ctx.fillStyle = "#F8FAFC"; ctx.font = "bold 12px monospace"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(`BLUE ${s.scoreBlue} - ${s.scoreRed} RED · ${Math.ceil(s.timer)}s`, 300, 16);
  drawBevelPanel(ctx, 26, 360, 94, 10, 5, "#1E293B", "#0F172A", "#475569", 1, 1);
  ctx.fillStyle = "#FACC15"; ctx.beginPath(); ctx.roundRect(28, 362, 90 * (s.boost / 100), 6, 3); ctx.fill();
  if (s.bannerT > 0 && s.banner) drawBanner(ctx, s.banner, 300, 190);
}

// ============================================================================
// FACTORY 2: yn (Dn — 7 Net / Paddle / Court Sports)
// ============================================================================
export function renderNetPaddle(ctx, s) {
  const W = 600, H = 380, v = s.variant, t = s.time || 0;
  const isSide = v === "sports-beach-volley" || v === "sports-badminton";
  const isWall = v === "sports-wall-ball";
  const isTopDown = v === "sports-arcade-tennis" || v === "sports-table-tennis";

  if (isSide) {
    const isBeach = v === "sports-beach-volley";
    const sky = ctx.createLinearGradient(0, 0, 0, 336);
    sky.addColorStop(0, isBeach ? "#0284C7" : "#090D18");
    sky.addColorStop(1, isBeach ? "#7DD3FC" : "#1E293B");
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    if (isBeach) {
      drawSpotlight(ctx, 90, 64, 14, 120, "rgba(254, 240, 138, 0.6)");
      drawParallaxClouds(ctx, W, H, t, 4, "rgba(255,255,255,0.55)");
      ctx.fillStyle = "#0369A1"; ctx.fillRect(0, 290, W, 46);
    } else {
      drawStadiumBeams(ctx, W, H, 110, 490);
    }
    const floorG = ctx.createLinearGradient(0, 336, 0, H);
    floorG.addColorStop(0, isBeach ? "#FEF08A" : "#14B8A6");
    floorG.addColorStop(1, isBeach ? "#D97706" : "#0F766E");
    ctx.fillStyle = floorG; ctx.fillRect(0, 336, W, 44);
    // Net with tension mesh
    const netTop = v === "sports-badminton" ? 226 : 210;
    drawBevelPanel(ctx, 295, netTop, 10, 336 - netTop, 3, "#FFFFFF", "#CBD5E1", "#475569", 1.5, 2);
    // Contact shadows & athletes
    drawContactShadow(ctx, s.px, 338, 18, 5, 0.35);
    drawGlossyBall(ctx, s.px, s.py - 16, 16, "#3B82F6", "#1E3A8A", "#FFFFFF", 2);
    if (isBeach) {
      drawContactShadow(ctx, s.mateX, 336, 14, 4, 0.28);
      drawGlossyBall(ctx, s.mateX, 306, 14, "#60A5FA", "#1D4ED8", "#FFFFFF", 1.6);
    }
    drawContactShadow(ctx, s.cx, 338, 18, 5, 0.35);
    drawGlossyBall(ctx, s.cx, s.cy - 16, 16, "#EF4444", "#991B1B", "#FFFFFF", 2);
  } else if (isTopDown) {
    const isTennis = v === "sports-arcade-tennis";
    ctx.fillStyle = isTennis ? "#14532D" : "#0F172A";
    ctx.fillRect(0, 0, W, H);
    const ctG = ctx.createLinearGradient(0, 14, 0, 366);
    ctG.addColorStop(0, isTennis ? "#16A34A" : "#1D4ED8");
    ctG.addColorStop(1, isTennis ? "#15803D" : "#1E3A8A");
    ctx.fillStyle = ctG; ctx.fillRect(30, 14, 540, 352);
    ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 3;
    ctx.strokeRect(30, 14, 540, 352);
    ctx.beginPath(); ctx.moveTo(30, 190); ctx.lineTo(570, 190); ctx.stroke();
    drawBevelPanel(ctx, s.px - 38, s.py - 7, 76, 14, 6, s.swing > 0 ? "#FACC15" : "#38BDF8", s.swing > 0 ? "#CA8A04" : "#0284C7", "#0F172A", 1.5, 4);
    drawBevelPanel(ctx, s.cx - 38, s.cy - 7, 76, 14, 6, "#FB7185", "#BE123C", "#0F172A", 1.5, 4);
  } else if (isWall) {
    ctx.fillStyle = "#1E293B"; ctx.fillRect(0, 0, W, H);
    drawBevelPanel(ctx, 0, 14, 20, 352, 4, "#F472B6", "#BE185D", "#831843", 2, 3);
    drawBevelPanel(ctx, s.px - 6, s.py - 34, 12, 68, 5, "#38BDF8", "#0284C7", "#0F172A", 1.5, 3);
    drawBevelPanel(ctx, s.cx - 6, s.cy - 34, 12, 68, 5, "#FB7185", "#E11D48", "#0F172A", 1.5, 3);
  } else {
    const isAir = v === "sports-air-hockey";
    ctx.fillStyle = isAir ? "#F1F5F9" : "#14532D"; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = isAir ? "#EF4444" : "#86EFAC"; ctx.lineWidth = 4;
    ctx.strokeRect(12, 12, 576, 356);
    ctx.beginPath(); ctx.moveTo(300, 12); ctx.lineTo(300, 368); ctx.stroke();
    ctx.beginPath(); ctx.arc(300, 190, 52, 0, Math.PI * 2); ctx.stroke();
    if (isAir) {
      drawBevelPanel(ctx, 2, 122, 14, 136, 4, "#1E293B", "#020617", "#EF4444", 2, 0);
      drawBevelPanel(ctx, 584, 122, 14, 136, 4, "#1E293B", "#020617", "#EF4444", 2, 0);
    }
    drawContactShadow(ctx, s.px, s.py + 5, 20, 15, 0.3);
    drawGlossyBall(ctx, s.px, s.py, 20, "#3B82F6", "#1D4ED8", "#FFFFFF", 2);
    drawContactShadow(ctx, s.cx, s.cy + 5, 20, 15, 0.3);
    drawGlossyBall(ctx, s.cx, s.cy, 20, "#EF4444", "#991B1B", "#FFFFFF", 2);
  }

  // Ball / Birdie / Frisbee + shadow
  const br = v === "sports-frisbee-duel" ? 12 : 9.5;
  const bc = v === "sports-arcade-tennis" ? "#BEF264" : v === "sports-frisbee-duel" ? "#A855F7" : v === "sports-air-hockey" ? "#EF4444" : "#FFFFFF";
  drawContactShadow(ctx, s.bx, isSide ? 342 : s.by + 6, br, br * 0.45, 0.28);
  drawGlossyBall(ctx, s.bx, s.by, br, bc, mixHex(bc, "#0F172A", 0.4), "#0F172A", 1.8);

  drawBevelPanel(ctx, 222, 6, 156, 24, 8, "#1E293B", "#0F172A", "#475569", 1.5, 2);
  ctx.fillStyle = "#F8FAFC"; ctx.font = "bold 12px monospace"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(`YOU ${s.pScore} - ${s.cScore} CPU · R${s.rally}`, 300, 18);
}

// ============================================================================
// FACTORY 3: bn (On — remaining 5 Aim Sports; penalty kick stays Stage 1)
// ============================================================================
export function renderAimSportsRest(ctx, s) {
  const W = 560, H = 400, v = s.variant, t = s.time || 0;
  if (v === "sports-3pt-shootout") {
    drawCrowdStands(ctx, W, 38, "#0F172A", t);
    drawStadiumBeams(ctx, W, H, 100, 460);
    ctx.fillStyle = "#1E293B"; ctx.fillRect(0, 38, W, 242);
    const wood = ctx.createLinearGradient(0, 280, 0, H);
    wood.addColorStop(0, "#D97706"); wood.addColorStop(1, "#92400E");
    ctx.fillStyle = wood; ctx.fillRect(0, 280, W, 120);
    // Illuminated Glass Backboard & Rim
    drawBevelPanel(ctx, 222, 66, 116, 72, 6, "#FFFFFF", "#CBD5E1", "#64748B", 3, 5);
    ctx.strokeStyle = "#EF4444"; ctx.lineWidth = 3; ctx.strokeRect(258, 92, 44, 34);
    drawBevelPanel(ctx, 254, 124, 52, 8, 4, "#FB923C", "#EA580C", "#7C2D12", 1.5, 2);
    const money = (s.shots + 1) % 5 === 0;
    ctx.fillStyle = money ? "#FACC15" : "#E2E8F0";
    ctx.font = "bold 12px monospace"; ctx.textAlign = "center";
    ctx.fillText(money ? "NEXT: MONEY BALL (2x)" : `RACK ${Math.min(5, Math.floor(s.shots / 5) + 1)} OF 5`, 280, 49);
  } else if (v === "sports-field-goal") {
    const sky = ctx.createLinearGradient(0, 0, 0, 240);
    sky.addColorStop(0, "#1D4ED8"); sky.addColorStop(1, "#7DD3FC");
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, 240);
    drawCrowdStands(ctx, W, 34, "#1E293B", t);
    const turf = ctx.createLinearGradient(0, 240, 0, H);
    turf.addColorStop(0, "#22C55E"); turf.addColorStop(1, "#14532D");
    ctx.fillStyle = turf; ctx.fillRect(0, 240, W, 160);
    ctx.strokeStyle = "#FACC15"; ctx.lineWidth = 9; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(280, 240); ctx.lineTo(280, 185);
    ctx.moveTo(215, 185); ctx.lineTo(345, 185);
    ctx.moveTo(215, 185); ctx.lineTo(215, 62);
    ctx.moveTo(345, 185); ctx.lineTo(345, 62);
    ctx.stroke();
  } else if (v === "sports-archery" || v === "sports-darts") {
    const isDart = v === "sports-darts";
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, isDart ? "#1E293B" : "#BAE6FD");
    bg.addColorStop(1, isDart ? "#090D16" : "#86EFAC");
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    drawContactShadow(ctx, 286, 182, 104, 104, 0.35);
    const rings = isDart
      ? [{ r: 100, c: "#1E293B" }, { r: 84, c: "#F8FAFC" }, { r: 58, c: "#16A34A" }, { r: 34, c: "#EF4444" }, { r: 14, c: "#FACC15" }]
      : [{ r: 96, c: "#F8FAFC" }, { r: 76, c: "#0F172A" }, { r: 56, c: "#38BDF8" }, { r: 36, c: "#EF4444" }, { r: 16, c: "#FACC15" }];
    for (const rg of rings) {
      ctx.fillStyle = rg.c; ctx.beginPath(); ctx.arc(280, 175, rg.r, 0, Math.PI * 2); ctx.fill();
    }
    for (const st of s.marks) {
      drawContactShadow(ctx, st.x + 2, st.y + 3, 5, 3, 0.3);
      drawGlossyBall(ctx, st.x, st.y, 4.5, "#334155", "#090D16", "#F8FAFC", 1);
    }
  } else {
    const sea = ctx.createLinearGradient(0, 0, 0, H);
    sea.addColorStop(0, "#0284C7"); sea.addColorStop(1, "#0369A1");
    ctx.fillStyle = sea; ctx.fillRect(0, 0, W, H);
    drawContactShadow(ctx, 285, 156, 94, 94, 0.3);
    ctx.fillStyle = "#FDE68A"; ctx.beginPath(); ctx.arc(280, 150, 92, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#22C55E"; ctx.beginPath(); ctx.arc(280, 150, 76, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#0F172A"; ctx.beginPath(); ctx.arc(280, 150, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#FFFFFF"; ctx.fillRect(279, 108, 2, 42);
    ctx.fillStyle = "#EF4444"; ctx.beginPath(); ctx.moveTo(281, 108); ctx.lineTo(304, 116); ctx.lineTo(281, 124); ctx.closePath(); ctx.fill();
    for (const b of s.marks) drawGlossyBall(ctx, b.x, b.y, 4.5, "#FFFFFF", "#94A3B8");
  }

  if (v === "sports-field-goal" || v === "sports-archery" || v === "sports-closest-pin") {
    drawBevelPanel(ctx, 14, 12, 168, 24, 6, "#1E293B", "#0F172A", "#38BDF8", 1.5, 2);
    ctx.fillStyle = "#38BDF8"; ctx.font = "bold 12px monospace"; ctx.textAlign = "left"; ctx.textBaseline = "middle";
    const arrow = s.wind >= 0 ? "→" : "←";
    ctx.fillText(`WIND ${Math.abs(s.wind).toFixed(1)} ${arrow}${v === "sports-closest-pin" ? ` · L${s.club}` : ""}`, 22, 24);
  }
  if (s.phase === "aim" && v !== "sports-3pt-shootout") {
    ctx.strokeStyle = "#EF4444"; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(s.aimX, s.aimY, 13, 0, Math.PI * 2);
    ctx.moveTo(s.aimX - 18, s.aimY); ctx.lineTo(s.aimX + 18, s.aimY);
    ctx.moveTo(s.aimX, s.aimY - 18); ctx.lineTo(s.aimX, s.aimY + 18); ctx.stroke();
  }
  if (v !== "sports-darts") {
    drawBevelPanel(ctx, 168, 370, 224, 18, 9, "#1E293B", "#0F172A", "#475569", 1.5, 2);
    if (v === "sports-3pt-shootout") { ctx.fillStyle = "#22C55E"; ctx.fillRect(306.4, 372, 44, 14); }
    ctx.fillStyle = "#FACC15"; ctx.beginPath(); ctx.roundRect(170, 372, 220 * s.power, 14, 7); ctx.fill();
  }
  if (s.phase === "flight") {
    const k = s.flightT, bx = s.sx + (s.tx - s.sx) * k, groundY = s.sy + (s.ty - s.sy) * k;
    const arc = Math.sin(k * Math.PI) * 95, by = groundY - arc, r = Math.max(5, 13 * (1 - k * 0.45));
    drawContactShadow(ctx, bx, groundY, r * 1.1, r * 0.45, 0.26);
    const col = v === "sports-3pt-shootout" ? "#F97316" : v === "sports-field-goal" ? "#92400E" : "#FFFFFF";
    drawGlossyBall(ctx, bx, by, r, col, mixHex(col, "#0F172A", 0.4), "#0F172A", 1.8);
  }
  if (s.phase === "result" && s.result) drawBanner(ctx, s.result, 280, 335);
}

// ============================================================================
// FACTORY 4: xn (kn — 3 Bat & Timing Stadiums)
// ============================================================================
export function renderBatTiming(ctx, s) {
  const W = 580, H = 380, t = s.time || 0;
  const isCricket = s.isCricket;
  const sky = ctx.createLinearGradient(0, 0, 0, 130);
  sky.addColorStop(0, isCricket ? "#0284C7" : "#0F172A");
  sky.addColorStop(1, isCricket ? "#BAE6FD" : "#1E3A8A");
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, 130);
  if (!isCricket) drawStadiumBeams(ctx, W, H, 100, 480);

  // Outfield stripes & padded wall
  const turf = ctx.createLinearGradient(0, 130, 0, H);
  turf.addColorStop(0, "#16A34A"); turf.addColorStop(1, "#14532D");
  ctx.fillStyle = turf; ctx.fillRect(0, 130, W, 250);
  drawBevelPanel(ctx, 0, 114, W, 26, 0, "#1E40AF", "#1E3A8A", "#FACC15", 2, 2);

  ctx.fillStyle = isCricket ? "#E7C99C" : "#B45309";
  ctx.beginPath(); ctx.moveTo(268, 138); ctx.lineTo(312, 138); ctx.lineTo(368, 380); ctx.lineTo(212, 380); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.8)"; ctx.lineWidth = 2.5;
  ctx.strokeRect(246, 282, 88, 48);

  // Pitcher & shaded batter + swing bat
  drawContactShadow(ctx, 290, 152, 14, 5, 0.35);
  drawBevelPanel(ctx, 280, 126, 20, 24, 4, "#F87171", "#DC2626", "#7F1D1D", 1.5, 0);
  drawGlossyBall(ctx, 290, 119, 8, "#FED7AA", "#EA580C");

  ctx.save(); ctx.translate(226, 308);
  drawContactShadow(ctx, 0, 18, 18, 6, 0.38);
  drawBevelPanel(ctx, -12, -26, 24, 42, 6, "#60A5FA", "#1D4ED8", "#1E3A8A", 1.5, 0);
  drawGlossyBall(ctx, 0, -36, 11, "#FED7AA", "#EA580C");
  ctx.rotate(s.swingT > 0 ? 1.15 : -0.6);
  drawBevelPanel(ctx, 8, -6, 64, 11, 4, "#FEF3C7", "#D97706", "#78350F", 1.5, 0);
  ctx.restore();

  if (s.phase === "pitch" || s.phase === "hit") {
    const br = s.phase === "pitch" ? 4 + s.pitchT * 9 : Math.max(3, 10 - (1.25 - s.pauseT) * 5);
    drawContactShadow(ctx, s.bx + 2, s.by + br + 4, br, br * 0.5, 0.25);
    drawGlossyBall(ctx, s.bx, s.by, br, isCricket ? "#DC2626" : "#FFFFFF", isCricket ? "#7F1D1D" : "#94A3B8", "#0F172A", 1.5);
  }

  drawBevelPanel(ctx, 14, 12, 234, 26, 7, "#1E293B", "#0F172A", "#FACC15", 1.5, 2);
  ctx.fillStyle = "#FACC15"; ctx.font = "bold 12px monospace"; ctx.textAlign = "left"; ctx.textBaseline = "middle";
  ctx.fillText(isCricket ? `${s.pitchKind} · AIM ${s.aimDir === -1 ? "OFF" : s.aimDir === 1 ? "LEG" : "STRAIGHT"}` : `${s.pitchKind} · PITCH ${s.pitches}/${s.maxPitches}`, 22, 25);
  if ((s.phase === "hit" || s.phase === "miss") && s.result) drawBanner(ctx, s.result, 290, 73, s.phase === "hit" ? "#4ADE80" : "#FDA4AF");
}

// ============================================================================
// FACTORY 5: Sn (An — 8 Track, Swim, Drag, Jump, Pull Sports)
// ============================================================================
export function renderTrackField(ctx, s) {
  const W = 600, H = 370, v = s.variant, t = s.time || 0;
  if (s.isDrag) {
    drawCrowdStands(ctx, W, 90, "#090D16", t);
    ctx.fillStyle = "#1E293B"; ctx.fillRect(0, 90, W, 280);
    ctx.fillStyle = "#334155"; ctx.fillRect(0, 120, W, 150);
    ctx.strokeStyle = "#FACC15"; ctx.setLineDash([14, 14]); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, 195); ctx.lineTo(W, 195); ctx.stroke(); ctx.setLineDash([]);
    const px = 40 + (s.pPos / s.dist) * 490, cx = 40 + (s.cPos / s.dist) * 490;
    drawContactShadow(ctx, cx + 24, 166, 26, 8, 0.35);
    drawBevelPanel(ctx, cx, 140, 48, 24, 7, "#F87171", "#B91C1C", "#7F1D1D", 1.5, 0);
    drawContactShadow(ctx, px + 24, 250, 26, 8, 0.35);
    drawBevelPanel(ctx, px, 224, 48, 24, 7, "#38BDF8", "#0284C7", "#0C4A6E", 1.5, 0);
    drawBevelPanel(ctx, 98, 302, 404, 30, 8, "#1E293B", "#0F172A", "#475569", 1.5, 2);
    ctx.fillStyle = "#22C55E"; ctx.fillRect(404, 304, 56, 26);
    ctx.fillStyle = "#EF4444"; ctx.fillRect(460, 304, 40, 26);
    ctx.fillStyle = "#FACC15"; ctx.fillRect(100, 308, 400 * s.rpm, 18);
    ctx.fillStyle = "#FFFFFF"; ctx.font = "bold 13px monospace"; ctx.textAlign = "center";
    ctx.fillText(`GEAR ${s.gear}/5 · SHIFT IN GREEN ZONE`, 300, 294);
  } else if (s.isTug) {
    const sky = ctx.createLinearGradient(0, 0, 0, 240);
    sky.addColorStop(0, "#BAE6FD"); sky.addColorStop(1, "#DCFCE7");
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, 240);
    drawParallaxClouds(ctx, W, 240, t, 4, "rgba(255,255,255,0.65)");
    ctx.fillStyle = "#16A34A"; ctx.fillRect(0, 240, W, 130);
    ctx.fillStyle = "#FFFFFF"; ctx.fillRect(297, 190, 6, 120);
    const rx = 300 + s.ropePos * 1.7;
    ctx.strokeStyle = "#78350F"; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(rx - 160, 224); ctx.lineTo(rx + 160, 224); ctx.stroke();
    drawBevelPanel(ctx, rx - 6, 212, 12, 28, 3, "#F87171", "#DC2626", "#7F1D1D", 1, 2);
    drawBevelPanel(ctx, rx - 150, 194, 30, 56, 7, "#60A5FA", "#1D4ED8", "#1E3A8A", 2, 4);
    drawBevelPanel(ctx, rx + 120, 194, 30, 56, 7, "#F87171", "#B91C1C", "#7F1D1D", 2, 4);
    const pulse = (Math.sin(s.pulseT) + 1) / 2;
    drawBevelPanel(ctx, 148, 60, 304, 24, 6, "#1E293B", "#0F172A", "#475569", 1.5, 2);
    ctx.fillStyle = "#22C55E"; ctx.fillRect(375, 62, 75, 20);
    ctx.fillStyle = "#FACC15"; ctx.fillRect(150 + pulse * 290, 58, 10, 28);
    ctx.fillStyle = "#334155"; ctx.fillRect(150, 102, 300, 14);
    ctx.fillStyle = s.stamina > 25 ? "#38BDF8" : "#EF4444"; ctx.fillRect(150, 102, (s.stamina / 100) * 300, 14);
  } else if (s.isSwim) {
    drawCrowdStands(ctx, W, 76, "#0C4A6E", t);
    ctx.fillStyle = "#0369A1"; ctx.fillRect(0, 76, W, 294);
    const pool = ctx.createLinearGradient(24, 96, 24, 272);
    pool.addColorStop(0, "#38BDF8"); pool.addColorStop(1, "#0284C7");
    ctx.fillStyle = pool; ctx.fillRect(24, 96, 552, 176);
    ctx.strokeStyle = "#FACC15"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(24, 184); ctx.lineTo(576, 184); ctx.stroke();
    const lapX = (d) => (d <= 25 ? 48 + (d / 25) * 504 : 552 - ((d - 25) / 25) * 504);
    drawContactShadow(ctx, lapX(s.cPos), 146, 22, 10, 0.25);
    drawGlossyBall(ctx, lapX(s.cPos), 140, 14, "#EF4444", "#991B1B", "#FFFFFF", 1.5);
    drawContactShadow(ctx, lapX(s.pPos), 234, 22, 10, 0.25);
    drawGlossyBall(ctx, lapX(s.pPos), 228, 14, "#3B82F6", "#1D4ED8", "#FFFFFF", 1.5);
  } else if (s.isField) {
    const sky = ctx.createLinearGradient(0, 0, 0, 250);
    sky.addColorStop(0, "#0284C7"); sky.addColorStop(1, "#BAE6FD");
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, 250);
    drawParallaxClouds(ctx, W, 250, t, 4, "rgba(255,255,255,0.65)");
    ctx.fillStyle = "#15803D"; ctx.fillRect(0, 250, W, 120);
    ctx.fillStyle = "#B45309"; ctx.fillRect(0, 280, 250, 32);
    if (v === "sports-long-jump") { ctx.fillStyle = "#FDE68A"; ctx.fillRect(250, 280, 330, 32); }
    const ax = s.fieldPhase === "flight" ? s.fx : 40 + (s.pPos / 32) * 200;
    const ay = s.fieldPhase === "flight" ? s.fy : 272;
    drawContactShadow(ctx, ax, 294, 14, 5, 0.32);
    drawGlossyBall(ctx, ax, ay, 13, "#3B82F6", "#1D4ED8", "#FFFFFF", 1.8);
    if (s.fieldPhase === "angle") {
      const ang = ((20 + s.ang * 50) * Math.PI) / 180;
      ctx.strokeStyle = "#FACC15"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(240, 272); ctx.lineTo(240 + Math.cos(ang) * 85, 272 - Math.sin(ang) * 85); ctx.stroke();
    }
  } else {
    drawCrowdStands(ctx, W, 92, "#451A03", t);
    ctx.fillStyle = "#7C2D12"; ctx.fillRect(0, 92, W, 278);
    const trk = ctx.createLinearGradient(0, 110, 0, 280);
    trk.addColorStop(0, "#EA580C"); trk.addColorStop(1, "#C2410C");
    ctx.fillStyle = trk; ctx.fillRect(0, 110, W, 170);
    ctx.strokeStyle = "rgba(255,255,255,0.75)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 195); ctx.lineTo(W, 195); ctx.stroke();
    if (s.isHurdles) {
      for (const h of s.hurdles) {
        const hx = 40 + (h / s.dist) * 512;
        drawBevelPanel(ctx, hx, 224, 6, 28, 2, "#FFFFFF", "#CBD5E1", "#475569", 1, 2);
      }
    }
    ctx.fillStyle = "#FFFFFF"; ctx.fillRect(556, 110, 8, 170);
    const px = 40 + (Math.min(s.dist, s.pPos) / s.dist) * 512;
    const cx = 40 + (Math.min(s.dist, s.cPos) / s.dist) * 512;
    drawContactShadow(ctx, cx, 165, 14, 5, 0.35);
    drawGlossyBall(ctx, cx, 152, 13, "#EF4444", "#991B1B", "#FFFFFF", 1.8);
    drawContactShadow(ctx, px, 250, 14, 5, 0.35);
    drawGlossyBall(ctx, px, 238 - s.jumpH * 14, 13, "#38BDF8", "#0284C7", "#FFFFFF", 1.8);
  }
  if (!s.started || (s.bannerT > 0 && s.banner)) {
    drawBanner(ctx, s.started ? s.banner : s.readyT > 0.35 ? `SET... ${s.readyT.toFixed(1)}` : "GO!!", 300, 34, s.started ? "#4ADE80" : "#FACC15");
  }
}

// ============================================================================
// FACTORY 6: Cn (jn — 5 Spotlit Combat Rings / Piste / Dohyo / Octagon)
// ============================================================================
export function renderCombatArena(ctx, s) {
  const W = 600, H = 370, v = s.variant, t = s.time || 0;
  drawCrowdStands(ctx, W, 56, v === "sports-sumo" ? "#451A03" : "#090D16", t);
  const bg = ctx.createLinearGradient(0, 56, 0, H);
  bg.addColorStop(0, v === "sports-sumo" ? "#FEF3C7" : v === "sports-fencing" ? "#1E1B4B" : "#111827");
  bg.addColorStop(1, v === "sports-sumo" ? "#FDE68A" : "#090D16");
  ctx.fillStyle = bg; ctx.fillRect(0, 56, W, 314);
  drawStadiumBeams(ctx, W, H, 150, 450);

  // Arena Ring / Mat / Piste
  drawBevelPanel(
    ctx,
    74,
    276,
    452,
    48,
    8,
    v === "sports-sumo" ? "#F59E0B" : v === "sports-pro-wrestling" ? "#3B82F6" : v === "sports-fencing" ? "#94A3B8" : "#475569",
    v === "sports-sumo" ? "#B45309" : v === "sports-pro-wrestling" ? "#1D4ED8" : "#1E293B",
    "#0F172A",
    2,
    6
  );
  if (s.ringOut) {
    ctx.fillStyle = "#EF4444"; ctx.fillRect(74, 276, 12, 46); ctx.fillRect(514, 276, 12, 46);
  }

  // Health bars
  drawBevelPanel(ctx, 24, 16, 224, 20, 6, "#1E293B", "#0F172A", "#475569", 1.5, 2);
  ctx.fillStyle = "#22C55E"; ctx.fillRect(26, 18, (s.hp / 100) * 220, 16);
  drawBevelPanel(ctx, 352, 16, 224, 20, 6, "#1E293B", "#0F172A", "#475569", 1.5, 2);
  ctx.fillStyle = "#EF4444"; ctx.fillRect(354 + 220 * (1 - s.cHp / 100), 18, (s.cHp / 100) * 220, 16);

  const px = s.isBoxing ? 300 + (s.act === "dodgeL" ? -56 : s.act === "dodgeR" ? 56 : 0) : s.px;
  const py = s.isBoxing ? 295 : 276;
  const cx = s.isBoxing ? 300 : s.cx;
  const cy = s.isBoxing ? 170 : 276;

  drawContactShadow(ctx, cx, cy + 4, 26, 7, 0.4);
  drawBevelPanel(ctx, cx - 22, cy - 82, 44, 82, 8, s.cStun > 0 ? "#FDE047" : "#F87171", s.cStun > 0 ? "#CA8A04" : "#B91C1C", "#0F172A", 2, 0);
  drawGlossyBall(ctx, cx, cy - 96, 16, "#FED7AA", "#EA580C", "#0F172A", 1.5);

  if (s.teleT > 0) {
    ctx.fillStyle = "#FACC15"; ctx.font = "bold 14px monospace"; ctx.textAlign = "center";
    ctx.fillText(s.teleKind === "takedown" ? "! TAKEDOWN — GUARD [S] !" : "! INCOMING — DODGE / GUARD !", 300, 64);
  }

  drawContactShadow(ctx, px, py + 4, 26, 7, 0.4);
  const pCol = s.act === "guard" ? "#38BDF8" : "#3B82F6";
  drawBevelPanel(ctx, px - 20, py - 78, 40, 78, 8, mixHex(pCol, "#FFFFFF", 0.25), mixHex(pCol, "#090D16", 0.35), "#0F172A", 2, 0);
  drawGlossyBall(ctx, px, py - 92, 15, "#FED7AA", "#EA580C", "#0F172A", 1.5);

  if (v === "sports-fencing") {
    ctx.strokeStyle = "#F8FAFC"; ctx.lineWidth = 4;
    const len = s.act === "strike" || s.act === "heavy" ? 86 : 48;
    ctx.beginPath(); ctx.moveTo(px + 16, py - 54); ctx.lineTo(px + 16 + len, py - 54); ctx.stroke();
  } else if (s.act === "strike" || s.act === "heavy") {
    const ix = px + (s.isBoxing ? 0 : 42), iy = py - (s.isBoxing ? 110 : 54);
    drawSpotlight(ctx, ix, iy, 4, 28, "rgba(250, 204, 21, 0.7)");
    ctx.fillStyle = "#FACC15"; ctx.beginPath(); ctx.arc(ix, iy, 16, 0, Math.PI * 2); ctx.fill();
  }
  if (s.bannerT > 0 && s.banner) drawBanner(ctx, s.banner, 300, 103, "#4ADE80");
}

// ============================================================================
// FACTORY 7: wn (Mn — remaining 3 Cue / Ice Sports; bowling stays Stage 1)
// ============================================================================
export function renderCueLaneRest(ctx, s) {
  const W = 520, H = 440, v = s.variant;
  if (v === "sports-curling") {
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, "#BAE6FD"); sky.addColorStop(1, "#0284C7");
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    drawBevelPanel(ctx, 100, 18, 320, 404, 12, "#F8FAFC", "#E0F2FE", "#94A3B8", 3, 6);
    for (const rg of [{ r: 76, c: "#2563EB" }, { r: 50, c: "#FFFFFF" }, { r: 26, c: "#EF4444" }, { r: 10, c: "#FFFFFF" }]) {
      ctx.fillStyle = rg.c; ctx.beginPath(); ctx.arc(260, 116, rg.r, 0, Math.PI * 2); ctx.fill();
    }
  } else {
    const isPool = v === "sports-8ball-pool";
    drawBevelPanel(ctx, 0, 0, W, H, 0, "#78350F", "#451A03", "#291002", 0, 0);
    const felt = ctx.createRadialGradient(260, 220, 20, 260, 220, 250);
    felt.addColorStop(0, isPool ? "#16A34A" : "#4ADE80");
    felt.addColorStop(1, isPool ? "#14532D" : "#15803D");
    ctx.fillStyle = felt; ctx.fillRect(42, 42, 436, 356);
    ctx.strokeStyle = "rgba(255,255,255,0.2)"; ctx.lineWidth = 2; ctx.strokeRect(44, 44, 432, 352);
    if (v === "sports-mini-golf") {
      const bx = 260 + Math.sin(s.animT) * 115;
      drawBevelPanel(ctx, bx - 46, 212, 92, 16, 4, "#F87171", "#B91C1C", "#7F1D1D", 1.5, 4);
      ctx.fillStyle = "#0F172A"; ctx.beginPath(); ctx.arc(s.hole.x, s.hole.y, 14, 0, Math.PI * 2); ctx.fill();
    } else {
      for (const p of s.pockets) {
        ctx.fillStyle = "#020617"; ctx.beginPath(); ctx.arc(p.x, p.y, 17, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#B45309"; ctx.lineWidth = 2.5; ctx.stroke();
      }
    }
  }

  if (s.phase === "aim" && s.items[0]) {
    const it = s.items[0];
    ctx.strokeStyle = "rgba(15,23,42,0.7)"; ctx.setLineDash([5, 5]); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(it.x, it.y);
    ctx.lineTo(it.x + Math.cos(s.aimAngle) * (50 + s.power * 95), it.y + Math.sin(s.aimAngle) * (50 + s.power * 95));
    ctx.stroke(); ctx.setLineDash([]);
  }
  for (const it of s.items) {
    if (!it.active) continue;
    drawContactShadow(ctx, it.x + 2, it.y + 4, it.r, it.r * 0.72, 0.34);
    drawGlossyBall(ctx, it.x, it.y, it.r, it.color, mixHex(it.color, "#090D16", 0.45), "#0F172A", 1.8);
    if (v === "sports-curling") {
      ctx.fillStyle = "#FACC15"; ctx.fillRect(it.x - 4, it.y - 4, 8, 8);
    }
  }
  if (s.phase === "pause" && s.result) drawBanner(ctx, s.result, 260, 220);
}

// ============================================================================
// FACTORY 8: Tn (Nn — 10 Action, Slope, Surfing, Fishing & Trick Sports)
// ============================================================================
export function renderActionSlope(ctx, s) {
  const W = 580, H = 380, v = s.variant, t = s.time || 0;
  if (v === "sports-speed-fishing") {
    const sea = ctx.createLinearGradient(0, 0, 0, H);
    sea.addColorStop(0, "#7DD3FC"); sea.addColorStop(0.22, "#0284C7"); sea.addColorStop(1, "#0C4A6E");
    ctx.fillStyle = sea; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "#BAE6FD"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(s.fishX, s.fishY, 22 + Math.sin(t * 8) * 6, 0, Math.PI * 2); ctx.stroke();
    drawBevelPanel(ctx, 220, 342, 140, 38, 8, "#D97706", "#78350F", "#451A03", 2, 0);
    if (s.fishPhase === "reel") {
      const fy = 100 + (s.fishDist / 100) * 180;
      ctx.strokeStyle = "#E2E8F0"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(290, 342); ctx.lineTo(s.fishX, fy); ctx.stroke();
      drawGlossyBall(ctx, s.fishX, fy, 15, s.fighting ? "#EF4444" : "#FACC15", s.fighting ? "#991B1B" : "#B45309");
      drawBevelPanel(ctx, 140, 22, 300, 18, 6, "#1E293B", "#0F172A", "#475569", 1.5, 2);
      ctx.fillStyle = s.tension > 75 ? "#EF4444" : "#22C55E"; ctx.fillRect(142, 24, (s.tension / 100) * 296, 14);
      ctx.fillStyle = "#FFFFFF"; ctx.font = "bold 12px monospace"; ctx.textAlign = "center";
      ctx.fillText(s.fighting ? "FISH FIGHTING — EASE OFF!" : "SAFE — HOLD TO REEL!", 290, 56);
    }
  } else if (v === "sports-drift-racing") {
    ctx.fillStyle = "#15803D"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#334155"; ctx.beginPath(); ctx.ellipse(290, 190, 248, 152, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#EF4444"; ctx.lineWidth = 4; ctx.stroke();
    ctx.fillStyle = "#15803D"; ctx.beginPath(); ctx.ellipse(290, 190, 130, 68, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#FFFFFF"; ctx.fillRect(286, 258, 8, 84);
    ctx.save(); ctx.translate(s.cx, s.cy); ctx.rotate(s.cAng);
    drawContactShadow(ctx, 0, 4, 18, 11, 0.35);
    drawBevelPanel(ctx, -16, -10, 32, 20, 5, "#F87171", "#DC2626", "#7F1D1D", 1.5, 0);
    ctx.fillStyle = "#38BDF8"; ctx.fillRect(4, -7, 7, 14);
    ctx.restore();
  } else if (v === "sports-kickoff-return" || v === "sports-ski-slalom") {
    ctx.fillStyle = v === "sports-ski-slalom" ? "#F0F9FF" : "#15803D"; ctx.fillRect(0, 0, W, H);
    for (const o of s.obs) {
      if (o.y < -30 || o.y > 410) continue;
      drawContactShadow(ctx, o.x, o.y + 8, 14, 5, 0.3);
      const col = o.kind === "red" ? "#EF4444" : o.kind === "blue" ? "#2563EB" : "#38BDF8";
      drawGlossyBall(ctx, o.x, o.y, 14, col, mixHex(col, "#0F172A", 0.45), "#FFFFFF", 1.5);
    }
    drawContactShadow(ctx, s.px, s.py + 12, 16, 6, 0.35);
    drawGlossyBall(ctx, s.px, s.py, 15, "#FACC15", "#CA8A04", "#0F172A", 2);
  } else if (v === "sports-hacky-sack") {
    const sky = ctx.createLinearGradient(0, 0, 0, 346);
    sky.addColorStop(0, "#38BDF8"); sky.addColorStop(1, "#E0F2FE");
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, 346);
    drawParallaxClouds(ctx, W, 346, t, 4, "rgba(255,255,255,0.68)");
    ctx.fillStyle = "#16A34A"; ctx.fillRect(0, 346, W, 34);
    drawContactShadow(ctx, s.px, 344, 28, 6, 0.32);
    drawBevelPanel(ctx, s.px - 28, 324, 56, 18, 8, "#3B82F6", "#1D4ED8", "#1E3A8A", 1.5, 2);
    drawContactShadow(ctx, s.hx, 346, 13, 4, 0.25);
    drawGlossyBall(ctx, s.hx, s.hy, 13, "#E879F9", "#A21CAF", "#FACC15", 2);
  } else if (v === "sports-slam-dunk") {
    drawCrowdStands(ctx, W, 64, "#0F172A", t);
    ctx.fillStyle = "#1E293B"; ctx.fillRect(0, 64, W, 246);
    drawStadiumBeams(ctx, W, H, 120, 460);
    ctx.fillStyle = "#D97706"; ctx.fillRect(0, 310, W, 70);
    ctx.fillStyle = "#94A3B8"; ctx.fillRect(512, 130, 12, 180);
    drawBevelPanel(ctx, 496, 120, 18, 66, 3, "#FFFFFF", "#CBD5E1", "#475569", 1.5, 2);
    ctx.fillStyle = "#EF4444"; ctx.fillRect(454, 166, 44, 6);
    drawContactShadow(ctx, s.px, 314, 18, 5, 0.35);
    ctx.save(); ctx.translate(s.px, s.py); ctx.rotate(s.spin);
    drawBevelPanel(ctx, -12, -26, 24, 34, 5, "#60A5FA", "#1D4ED8", "#1E3A8A", 1.5, 0);
    drawGlossyBall(ctx, 14, -22, 10, "#F97316", "#9A3412", "#0F172A", 1.5);
    ctx.restore();
  } else {
    const isSurf = v === "sports-surfing";
    const isSnow = v === "sports-snow-slope";
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, isSurf ? "#0284C7" : "#38BDF8");
    sky.addColorStop(1, isSurf ? "#7DD3FC" : "#BAE6FD");
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    drawParallaxClouds(ctx, W, 240, t, 4, "rgba(255,255,255,0.6)");
    ctx.fillStyle = isSurf ? "#0369A1" : isSnow ? "#F8FAFC" : "#475569";
    ctx.beginPath(); ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 20) {
      const y = v === "sports-skate-halfpipe" ? 300 - ((x - 290) / 210) ** 2 * 150 : isSurf ? 230 + Math.sin((s.scroll + x - 180) * 0.015) * 42 : 288 - Math.max(0, Math.sin((s.scroll + x - 180) * 0.014)) * 70;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
    drawContactShadow(ctx, s.px, s.py + 8, 18, 5, 0.3);
    ctx.save(); ctx.translate(s.px, s.py - 14); ctx.rotate(s.spin);
    drawBevelPanel(ctx, -18, 6, 36, 7, 3, "#F87171", "#DC2626", "#7F1D1D", 1, 0);
    drawGlossyBall(ctx, 0, -8, 12, "#3B82F6", "#1D4ED8", "#FFFFFF", 1.5);
    ctx.restore();
  }
  if (s.bannerT > 0 && s.banner) drawBanner(ctx, s.banner, 290, 34);
}
