// Tapcade 112 — 80s/90s Classics Visual Beauty Pass Renderers
// Respectful scanline-free arcade glow-up: 3-tone lit pixel/tile shading, phosphor bloom, multi-plane cabinet depth, grounded shadows.
import {
  mixHex,
  drawContactShadow,
  drawEdgeVignette,
  drawSpotlight,
  drawStarfield,
} from "./beauty-shared.js";

function drawRetroBrick(ctx, x, y, w, h, color, alpha = 1, glow = false) {
  ctx.save();
  ctx.globalAlpha = alpha;
  if (glow) {
    ctx.shadowColor = color;
    ctx.shadowBlur = 10;
  }
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
  ctx.shadowBlur = 0;
  // Crisp top & left light edge + bottom & right shadow bevel (classic 16-bit tile relief)
  ctx.fillStyle = "rgba(255,255,255,0.42)";
  ctx.fillRect(x, y, w, Math.max(2, h * 0.16));
  ctx.fillRect(x, y, Math.max(2, w * 0.14), h);
  ctx.fillStyle = "rgba(5,8,22,0.42)";
  ctx.fillRect(x, y + h - Math.max(2, h * 0.18), w, Math.max(2, h * 0.18));
  ctx.fillRect(x + w - Math.max(2, w * 0.14), y, Math.max(2, w * 0.14), h);
  // Corner glint pixel
  ctx.fillStyle = "rgba(255,255,255,0.75)";
  ctx.fillRect(x + 2, y + 2, 3, 3);
  ctx.restore();
}

function drawCabinetFrame(ctx, W, H, accent = "#38BDF8") {
  drawEdgeVignette(ctx, W, H, 0.24, "4, 6, 18");
  ctx.save();
  ctx.strokeStyle = accent;
  ctx.globalAlpha = 0.24;
  ctx.lineWidth = 2;
  ctx.strokeRect(2, 2, W - 4, H - 4);
  ctx.restore();
}

// ============================================================================
// #22 MAZE CHOMP (wt) — 510x510
// ============================================================================
export function renderMazeChomp(ctx, s) {
  const rows = s.rows, cols = s.cols, W = s.w, H = s.h, t = s.time || 0;
  // Depth Plane 1: Deep midnight cabinet grid chamber
  const bg = ctx.createRadialGradient(W * 0.5, H * 0.45, 30, W * 0.5, H * 0.5, W * 0.72);
  bg.addColorStop(0, "#0F172A");
  bg.addColorStop(1, "#050712");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "rgba(37, 99, 235, 0.08)";
  ctx.lineWidth = 1;
  for (let i = 0; i <= cols; i++) {
    ctx.beginPath(); ctx.moveTo(i * 34, 0); ctx.lineTo(i * 34, H); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i * 34); ctx.lineTo(W, i * 34); ctx.stroke();
  }

  // Maze walls (lit neon pipe relief + inner bevel) & phosphor pellets
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const ch = s.grid[r][c], x = c * 34, y = r * 34;
      if (ch === "#") {
        ctx.fillStyle = "rgba(3, 7, 18, 0.55)";
        ctx.beginPath(); ctx.roundRect(x + 4, y + 6, 28, 28, 6); ctx.fill();
        const wg = ctx.createLinearGradient(x + 3, y + 3, x + 31, y + 31);
        wg.addColorStop(0, "#2563EB");
        wg.addColorStop(1, "#1E3A8A");
        ctx.fillStyle = wg;
        ctx.beginPath(); ctx.roundRect(x + 3, y + 3, 28, 28, 6); ctx.fill();
        ctx.strokeStyle = "#60A5FA";
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.fillStyle = "rgba(147, 197, 253, 0.32)";
        ctx.fillRect(x + 7, y + 5, 18, 3);
      } else if (ch === ".") {
        ctx.fillStyle = "rgba(254, 240, 138, 0.22)";
        ctx.beginPath(); ctx.arc(x + 17, y + 17, 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#FEF08A";
        ctx.beginPath(); ctx.arc(x + 17, y + 17, 3, 0, Math.PI * 2); ctx.fill();
      } else if (ch === "o") {
        const pr = 7.5 + Math.sin(s.mouthT) * 1.4;
        drawSpotlight(ctx, x + 17, y + 17, 2, 16, "rgba(250, 204, 21, 0.45)");
        ctx.fillStyle = "#FDE047";
        ctx.beginPath(); ctx.arc(x + 17, y + 17, pr, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath(); ctx.arc(x + 14.5, y + 14.5, 2.2, 0, Math.PI * 2); ctx.fill();
      }
    }
  }

  // Hero Chomper with cast floor shadow & phosphor rim glow
  const px = s.px * 34 + 17, py = s.py * 34 + 17;
  const ang = Math.atan2(s.dy, s.dx);
  const mouth = 0.22 + Math.abs(Math.sin(s.mouthT)) * 0.35;
  drawContactShadow(ctx, px, py + 11, 13, 5, 0.45);
  const heroBlink = s.invuln > 0 && Math.floor(s.invuln * 12) % 2 === 0;
  drawSpotlight(ctx, px, py, 4, 24, "rgba(250, 204, 21, 0.24)");
  ctx.fillStyle = heroBlink ? "#FFFFFF" : "#FACC15";
  ctx.beginPath();
  ctx.moveTo(px, py);
  ctx.arc(px, py, 13.5, ang + mouth, ang + Math.PI * 2 - mouth);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#CA8A04";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Shaded arcade ghosts with tracking pupils & ground shadows
  for (const g of s.ghosts) {
    const gx = g.x * 34 + 17, gy = g.y * 34 + 17;
    drawContactShadow(ctx, gx, gy + 11, 12, 4.5, 0.45);
    const bodyCol = s.fright > 0 ? (s.fright < 2 && Math.floor(s.fright * 8) % 2 === 0 ? "#FFFFFF" : "#2563EB") : g.color;
    const gg = ctx.createLinearGradient(gx - 10, gy - 12, gx + 10, gy + 10);
    gg.addColorStop(0, mixHex(bodyCol, "#FFFFFF", 0.25));
    gg.addColorStop(1, bodyCol);
    ctx.fillStyle = gg;
    ctx.beginPath();
    ctx.arc(gx, gy - 2, 12.5, Math.PI, 0);
    ctx.lineTo(gx + 12.5, gy + 11);
    ctx.lineTo(gx + 6, gy + 7);
    ctx.lineTo(gx, gy + 11);
    ctx.lineTo(gx - 6, gy + 7);
    ctx.lineTo(gx - 12.5, gy + 11);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath(); ctx.arc(gx - 4, gy - 3, 3.2, 0, Math.PI * 2); ctx.arc(gx + 4, gy - 3, 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#0F172A";
    ctx.beginPath(); ctx.arc(gx - 4 + g.dx * 1.2, gy - 3 + g.dy * 1.2, 1.7, 0, Math.PI * 2); ctx.arc(gx + 4 + g.dx * 1.2, gy - 3 + g.dy * 1.2, 1.7, 0, Math.PI * 2); ctx.fill();
  }
  drawCabinetFrame(ctx, W, H, "#3B82F6");
}

// ============================================================================
// #23 TETRO DROP (Nt) — 396x544
// ============================================================================
export function renderTetroDrop(ctx, s) {
  const W = 396, H = 544, t = s.time || 0;
  // Depth Plane 1: Dark arcade cabinet bay + twinkling cyber-grid accents
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#090D1E");
  bg.addColorStop(1, "#111830");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  drawStarfield(ctx, W, H, t, 36, false);

  // Depth Plane 2: Recessed illuminated well frame
  ctx.fillStyle = "rgba(0,0,0,0.45)";
  ctx.fillRect(8, 8, 268, 528);
  const wellG = ctx.createLinearGradient(12, 12, 272, 532);
  wellG.addColorStop(0, "#0F172A");
  wellG.addColorStop(1, "#1E293B");
  ctx.fillStyle = wellG;
  ctx.fillRect(12, 12, 260, 520);
  ctx.strokeStyle = "rgba(56, 189, 248, 0.35)";
  ctx.lineWidth = 2;
  ctx.strokeRect(11, 11, 262, 522);

  ctx.strokeStyle = "rgba(71, 85, 105, 0.25)";
  ctx.lineWidth = 1;
  for (let x = 1; x < 10; x++) {
    ctx.beginPath(); ctx.moveTo(12 + x * 26, 12); ctx.lineTo(12 + x * 26, 532); ctx.stroke();
  }
  for (let y = 1; y < 20; y++) {
    ctx.beginPath(); ctx.moveTo(12, 12 + y * 26); ctx.lineTo(272, 12 + y * 26); ctx.stroke();
  }

  for (let y = 0; y < 20; y++) {
    for (let x = 0; x < 10; x++) {
      const col = s.board[y][x];
      if (col) drawRetroBrick(ctx, 13 + x * 26, 13 + y * 26, 24, 24, col, 1, false);
    }
  }

  // Ghost landing outline + active lit piece
  for (let r = 0; r < s.curr.shape.length; r++) {
    for (let c = 0; c < s.curr.shape[r].length; c++) {
      if (!s.curr.shape[r][c]) continue;
      ctx.strokeStyle = s.curr.color;
      ctx.globalAlpha = 0.38;
      ctx.lineWidth = 2;
      ctx.strokeRect(14 + (s.cx + c) * 26, 14 + (s.ghostY + r) * 26, 22, 22);
      ctx.globalAlpha = 1;
      drawRetroBrick(ctx, 13 + (s.cx + c) * 26, 13 + (s.cy + r) * 26, 24, 24, s.curr.color, 1, true);
    }
  }

  // Sleek illuminated cabinet side modules
  ctx.fillStyle = "#94A3B8";
  ctx.font = '700 11px "JetBrains Mono", monospace';
  ctx.textAlign = "left";
  ctx.fillText("NEXT", 286, 34);
  ctx.fillStyle = "#1E293B";
  ctx.beginPath(); ctx.roundRect(284, 44, 96, 88, 8); ctx.fill();
  ctx.strokeStyle = "#334155"; ctx.lineWidth = 2; ctx.stroke();
  for (let r = 0; r < s.next.shape.length; r++) {
    for (let c = 0; c < s.next.shape[r].length; c++) {
      if (s.next.shape[r][c]) drawRetroBrick(ctx, 298 + c * 18, 62 + r * 18, 17, 17, s.next.color, 1, true);
    }
  }
  ctx.fillStyle = "#94A3B8";
  ctx.fillText("SPEED", 286, 162);
  ctx.fillStyle = "#38BDF8";
  ctx.font = '800 22px "JetBrains Mono", monospace';
  ctx.fillText(`LV ${s.level}`, 286, 190);
  drawCabinetFrame(ctx, W, H, "#38BDF8");
}

// ============================================================================
// #25 HOPPER CROSSING (Ft) — 484x528
// ============================================================================
export function renderHopperCrossing(ctx, s) {
  const W = 484, H = 528, t = s.time || 0;
  // Depth Plane 1: Shimmering retro river bands + ripples
  const rivG = ctx.createLinearGradient(0, 0, 0, 220);
  rivG.addColorStop(0, "#0C4A6E");
  rivG.addColorStop(0.5, "#0369A1");
  rivG.addColorStop(1, "#0284C7");
  ctx.fillStyle = rivG;
  ctx.fillRect(0, 0, W, 220);
  ctx.strokeStyle = "rgba(186, 230, 253, 0.2)";
  ctx.lineWidth = 2;
  for (let y = 58; y < 216; y += 22) {
    for (let x = ((t * 18 + y * 3) % 90) - 40; x < W; x += 90) {
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 26, y); ctx.stroke();
    }
  }

  // Lush pixel meadow banks & lily pad bays
  const bankG = ctx.createLinearGradient(0, 0, 0, 44);
  bankG.addColorStop(0, "#14532D");
  bankG.addColorStop(1, "#16A34A");
  ctx.fillStyle = bankG;
  ctx.fillRect(0, 0, W, 44);
  ctx.fillRect(0, 220, W, 44);
  ctx.fillRect(0, 484, W, 44);
  ctx.fillStyle = "#4ADE80";
  ctx.fillRect(0, 220, W, 5);
  ctx.fillRect(0, 484, W, 5);

  for (const col of s.homeCols) {
    const done = s.filled.has(col);
    ctx.fillStyle = done ? "#22C55E" : "#0C4A6E";
    ctx.beginPath(); ctx.roundRect(col * 44 + 4, 5, 36, 34, 8); ctx.fill();
    ctx.strokeStyle = done ? "#FEF08A" : "#38BDF8";
    ctx.lineWidth = 2; ctx.stroke();
    if (done) {
      ctx.fillStyle = "#86EFAC";
      ctx.beginPath(); ctx.arc(col * 44 + 22, 22, 9, 0, Math.PI * 2); ctx.fill();
    }
  }

  // Depth Plane 2: Textured retro highway asphalt + lane dividers
  ctx.fillStyle = "#1E293B";
  ctx.fillRect(0, 264, W, 220);
  ctx.fillStyle = "#F59E0B";
  ctx.fillRect(0, 264, W, 3);
  ctx.fillRect(0, 481, W, 3);
  ctx.strokeStyle = "rgba(255,255,255,0.28)";
  ctx.setLineDash([12, 12]);
  ctx.lineWidth = 2;
  for (let r = 7; r <= 10; r++) {
    ctx.beginPath(); ctx.moveTo(0, r * 44); ctx.lineTo(W, r * 44); ctx.stroke();
  }
  ctx.setLineDash([]);

  // Logs, turtles & retro pixel-lit vehicles with ground shadows
  for (const lane of s.lanes) {
    const y = lane.row * 44 + 6;
    for (const o of lane.objs) {
      if (lane.kind === "river") {
        ctx.fillStyle = "rgba(3, 7, 18, 0.35)";
        ctx.beginPath(); ctx.roundRect(o.x + 2, y + 4, o.w, 32, 12); ctx.fill();
        const lg = ctx.createLinearGradient(o.x, y, o.x, y + 32);
        lg.addColorStop(0, mixHex(o.color, "#FFFFFF", 0.25));
        lg.addColorStop(1, mixHex(o.color, "#050712", 0.35));
        ctx.fillStyle = lg;
        ctx.beginPath(); ctx.roundRect(o.x, y, o.w, 32, 12); ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,0.25)"; ctx.lineWidth = 1.5; ctx.stroke();
      } else {
        drawContactShadow(ctx, o.x + o.w * 0.5, y + 28, o.w * 0.52, 8, 0.42);
        drawRetroBrick(ctx, o.x, y + 1, o.w, 30, o.color, 1, false);
        ctx.fillStyle = "#BAE6FD";
        ctx.fillRect(o.x + o.w * 0.24, y + 6, o.w * 0.52, 20);
        // Directional headlights glow
        const hx = lane.speed > 0 ? o.x + o.w - 3 : o.x;
        ctx.fillStyle = "rgba(254, 240, 138, 0.5)";
        ctx.fillRect(hx, y + 5, 4, 6);
        ctx.fillRect(hx, y + 21, 4, 6);
      }
    }
  }

  // Lit Retro Frog Sprite with grounded shadow
  const fy = s.frogRow * 44 + 22;
  drawContactShadow(ctx, s.frogX, fy + 10, 15, 6, 0.4);
  ctx.fillStyle = "#22C55E";
  ctx.beginPath(); ctx.arc(s.frogX, fy, 14, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#052E16"; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.fillStyle = "#86EFAC";
  ctx.beginPath(); ctx.arc(s.frogX - 3, fy - 3, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#111827";
  ctx.beginPath(); ctx.arc(s.frogX - 5, fy - 6, 2.6, 0, Math.PI * 2); ctx.arc(s.frogX + 5, fy - 6, 2.6, 0, Math.PI * 2); ctx.fill();
  drawCabinetFrame(ctx, W, H, "#22C55E");
}

// ============================================================================
// #26 BARREL CLIMB (It) — 480x560
// ============================================================================
export function renderBarrelClimb(ctx, s) {
  const W = 480, H = 560;
  // Depth Plane 1: Dark industrial foundry bay with steel scaffolding silhouettes
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#090D16");
  bg.addColorStop(1, "#1E1B4B");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  drawSpotlight(ctx, 240, 140, 20, 240, "rgba(249, 115, 22, 0.14)");

  // Ladders with cast shadow
  for (const lad of s.ladders) {
    ctx.strokeStyle = "#38BDF8";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(lad.x - 10, lad.yTop); ctx.lineTo(lad.x - 10, lad.yBot);
    ctx.moveTo(lad.x + 10, lad.yTop); ctx.lineTo(lad.x + 10, lad.yBot);
    for (let y = lad.yTop + 10; y < lad.yBot; y += 14) {
      ctx.moveTo(lad.x - 10, y); ctx.lineTo(lad.x + 10, y);
    }
    ctx.stroke();
  }

  // Riveted 3-tone steel girders
  for (const g of s.girders) {
    drawRetroBrick(ctx, g.x1, g.y, g.x2 - g.x1, 14, "#DC2626", 1, false);
    ctx.fillStyle = "#FCA5A5";
    for (let rx = g.x1 + 12; rx < g.x2 - 12; rx += 28) {
      ctx.fillRect(rx, g.y + 5, 3, 4);
    }
  }

  // Top ape/barrel hopper + gleaming crown beacon
  drawRetroBrick(ctx, 38, 138, 44, 46, "#92400E", 1, false);
  ctx.fillStyle = "#FACC15";
  ctx.fillRect(48, 148, 24, 14);
  drawSpotlight(ctx, 285, 76, 4, 34, "rgba(250, 204, 21, 0.45)");
  ctx.fillStyle = "#FDE047";
  ctx.beginPath();
  ctx.moveTo(270, 88); ctx.lineTo(274, 64); ctx.lineTo(285, 76); ctx.lineTo(296, 64); ctx.lineTo(300, 88);
  ctx.closePath(); ctx.fill();

  // Rolling barrels with iron bands & shadows
  for (const br of s.barrels) {
    drawContactShadow(ctx, br.x, br.y + 11, 12, 4, 0.45);
    const rG = ctx.createRadialGradient(br.x - 4, br.y - 4, 2, br.x, br.y, 13);
    rG.addColorStop(0, "#FBBF24");
    rG.addColorStop(0.6, "#D97706");
    rG.addColorStop(1, "#451A03");
    ctx.fillStyle = rG;
    ctx.beginPath(); ctx.arc(br.x, br.y, 12.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#451A03"; ctx.lineWidth = 2; ctx.stroke();
  }

  // Lit pixel climber hero
  if (s.invuln <= 0 || Math.floor(s.invuln * 12) % 2 === 0) {
    drawContactShadow(ctx, s.px, s.py + 16, 12, 4, 0.4);
    drawRetroBrick(ctx, s.px - 10, s.py - 6, 20, 22, "#2563EB", 1, false);
    ctx.fillStyle = "#EF4444";
    ctx.beginPath(); ctx.arc(s.px, s.py - 11, 9.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#FED7AA";
    ctx.fillRect(s.px - 5, s.py - 11, 10, 6);
  }
  drawCabinetFrame(ctx, W, H, "#EF4444");
}

// ============================================================================
// #27 PADDLE BREAK (Lt) — 480x560
// ============================================================================
export function renderPaddleBreak(ctx, s) {
  const W = 480, H = 560, t = s.time || 0;
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#050712");
  bg.addColorStop(1, "#0F172A");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  drawStarfield(ctx, W, H, t, 42, true);

  for (const br of s.bricks) {
    const col = br.hp > 1 ? "#E2E8F0" : br.color;
    drawRetroBrick(ctx, br.x, br.y, br.w, br.h, col, 1, br.hp === 1);
  }
  for (const pw of s.powerups) {
    const col = pw.kind === "wide" ? "#22C55E" : "#38BDF8";
    drawSpotlight(ctx, pw.x, pw.y, 4, 22, pw.kind === "wide" ? "rgba(34,197,94,0.35)" : "rgba(56,189,248,0.35)");
    drawRetroBrick(ctx, pw.x - 18, pw.y - 8, 36, 16, col, 1, true);
    ctx.fillStyle = "#0F172A";
    ctx.font = '800 10px "JetBrains Mono", monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(pw.kind === "wide" ? "WIDE" : "×3", pw.x, pw.y + 0.5);
  }

  // Shaded Vaus-style metallic paddle with side thruster caps
  drawSpotlight(ctx, s.px, 523, 8, s.pw * 0.7, "rgba(59, 130, 246, 0.28)");
  drawRetroBrick(ctx, s.px - s.pw / 2, 515, s.pw, 15, "#3B82F6", 1, true);
  drawRetroBrick(ctx, s.px - s.pw / 2, 515, 10, 15, "#F97316", 1, false);
  drawRetroBrick(ctx, s.px + s.pw / 2 - 10, 515, 10, 15, "#F97316", 1, false);

  for (const b of s.balls) {
    drawSpotlight(ctx, b.x, b.y, 2, 16, "rgba(248, 250, 252, 0.4)");
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath(); ctx.arc(b.x, b.y, 8, 0, Math.PI * 2); ctx.fill();
  }
  drawCabinetFrame(ctx, W, H, "#38BDF8");
}

// ============================================================================
// #28 NEON SNAKE (Rt) — 520x520
// ============================================================================
export function renderNeonSnake(ctx, s) {
  const S = 520, t = s.time || 0;
  ctx.fillStyle = "#060914";
  ctx.fillRect(0, 0, S, S);
  for (let y = 0; y < 20; y++) {
    for (let x = 0; x < 20; x++) {
      ctx.fillStyle = (x + y) % 2 === 0 ? "#0F172A" : "#151E32";
      ctx.fillRect(x * 26, y * 26, 26, 26);
    }
  }

  // Faceted glowing apple & golden bonus fruit
  const fx = s.food.x * 26 + 13, fy = s.food.y * 26 + 13;
  drawSpotlight(ctx, fx, fy, 2, 22, "rgba(239, 68, 68, 0.42)");
  ctx.fillStyle = "#EF4444";
  ctx.beginPath(); ctx.arc(fx, fy, 9.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#FCA5A5";
  ctx.beginPath(); ctx.arc(fx - 3, fy - 3, 3, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#4ADE80";
  ctx.fillRect(fx - 2, fy - 12, 4, 5);

  if (s.bonus) {
    const bx = s.bonus.x * 26 + 13, by = s.bonus.y * 26 + 13;
    drawSpotlight(ctx, bx, by, 2, 24, "rgba(250, 204, 21, 0.55)");
    ctx.fillStyle = "#FACC15";
    ctx.beginPath(); ctx.arc(bx, by, 10 + Math.sin(t * 8) * 1.2, 0, Math.PI * 2); ctx.fill();
  }

  // Lit pixel-beveled snake segments with soft underglow
  s.snake.forEach((seg, idx) => {
    const isHead = idx === 0;
    const x = seg.x * 26 + 2, y = seg.y * 26 + 2;
    drawContactShadow(ctx, x + 11, y + 14, 11, 6, 0.35);
    drawRetroBrick(ctx, x, y, 22, 22, isHead ? "#34D399" : "#10B981", 1, isHead);
    if (isHead) {
      ctx.fillStyle = "#022C22";
      ctx.beginPath();
      ctx.arc(x + 7, y + 9, 2.3, 0, Math.PI * 2);
      ctx.arc(x + 15, y + 9, 2.3, 0, Math.PI * 2);
      ctx.fill();
    }
  });
  drawCabinetFrame(ctx, S, S, "#10B981");
}

// ============================================================================
// #29 ASTRO ROCKS (K) — 560x520
// ============================================================================
export function renderAstroRocks(ctx, s) {
  const W = 560, H = 520, t = s.time || 0;
  // Depth Plane 1: Deep cosmic nebula + parallax stars
  const bg = ctx.createRadialGradient(W * 0.3, H * 0.3, 20, W * 0.5, H * 0.5, 420);
  bg.addColorStop(0, "#1E1B4B");
  bg.addColorStop(0.5, "#0B1024");
  bg.addColorStop(1, "#04060F");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  drawStarfield(ctx, W, H, t, 72, true);

  // Shaded polygonal asteroids with lit facet & crisp neon rim
  for (const r of s.rocks) {
    ctx.save();
    ctx.translate(r.x, r.y);
    ctx.rotate(r.angle);
    ctx.beginPath();
    r.verts.forEach((v, idx) => {
      const a = (idx / r.verts.length) * Math.PI * 2;
      const px = Math.cos(a) * r.r * v, py = Math.sin(a) * r.r * v;
      idx === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
    });
    ctx.closePath();
    const rg = ctx.createLinearGradient(-r.r, -r.r, r.r, r.r);
    rg.addColorStop(0, "#64748B");
    rg.addColorStop(1, "#1E293B");
    ctx.fillStyle = rg;
    ctx.fill();
    ctx.strokeStyle = "#E2E8F0";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }

  for (const b of s.bullets) {
    drawSpotlight(ctx, b.x, b.y, 1, 10, "rgba(56, 189, 248, 0.7)");
    ctx.fillStyle = "#7DD3FC";
    ctx.beginPath(); ctx.arc(b.x, b.y, 3.2, 0, Math.PI * 2); ctx.fill();
  }

  if (s.invuln <= 0 || Math.floor(s.invuln * 10) % 2 === 0) {
    ctx.save();
    ctx.translate(s.sx, s.sy);
    ctx.rotate(s.angle);
    ctx.fillStyle = "#334155";
    ctx.beginPath(); ctx.moveTo(16, 0); ctx.lineTo(-12, -10); ctx.lineTo(-7, 0); ctx.lineTo(-12, 10); ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#F8FAFC";
    ctx.lineWidth = 2.4;
    ctx.stroke();
    if (s.thrust) {
      drawSpotlight(ctx, -15, 0, 2, 18, "rgba(249, 115, 22, 0.7)");
      ctx.strokeStyle = "#FACC15";
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(-9, -4); ctx.lineTo(-21, 0); ctx.lineTo(-9, 4); ctx.stroke();
    }
    ctx.restore();
  }
  drawCabinetFrame(ctx, W, H, "#38BDF8");
}

// ============================================================================
// #30 BUG BLASTER (zt) — 432x528
// ============================================================================
export function renderBugBlaster(ctx, s) {
  const W = 432, H = 528, t = s.time || 0;
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#050714");
  bg.addColorStop(0.75, "#0F172A");
  bg.addColorStop(1, "#14261E");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  drawStarfield(ctx, W, 380, t, 32, true);

  ctx.strokeStyle = "rgba(217, 70, 239, 0.35)";
  ctx.setLineDash([6, 6]);
  ctx.beginPath(); ctx.moveTo(0, 404); ctx.lineTo(W, 404); ctx.stroke();
  ctx.setLineDash([]);

  for (let r = 0; r < 22; r++) {
    for (let c = 0; c < 18; c++) {
      const hp = s.mush[r][c];
      if (hp <= 0) continue;
      const mx = c * 24 + 12, my = r * 24 + 12;
      ctx.fillStyle = "#F8FAFC";
      ctx.fillRect(mx - 3, my - 2, 6, 8);
      const col = hp === 3 ? "#22C55E" : hp === 2 ? "#84CC16" : "#FACC15";
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.arc(mx, my - 2, 9, Math.PI, 0); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.4)";
      ctx.beginPath(); ctx.arc(mx - 3, my - 5, 2.5, 0, Math.PI * 2); ctx.fill();
    }
  }

  for (const seg of s.bugs) {
    const bx = seg.col * 24 + 12, by = seg.row * 24 + 12;
    drawSpotlight(ctx, bx, by, 2, 16, "rgba(236, 72, 153, 0.35)");
    ctx.fillStyle = seg.isHead ? "#F472B6" : "#D946EF";
    ctx.beginPath(); ctx.arc(bx, by, 10, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#701A75"; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = "#FEF08A";
    ctx.beginPath(); ctx.arc(bx + seg.dir * 3, by - 2, 2.5, 0, Math.PI * 2); ctx.fill();
  }

  for (const b of s.shots) {
    drawSpotlight(ctx, b.x, b.y, 1, 10, "rgba(56, 189, 248, 0.7)");
    ctx.fillStyle = "#7DD3FC";
    ctx.fillRect(b.x - 2, b.y - 8, 4, 12);
  }

  drawSpotlight(ctx, s.px, s.py, 4, 24, "rgba(56, 189, 248, 0.25)");
  ctx.fillStyle = "#F8FAFC";
  ctx.beginPath(); ctx.moveTo(s.px, s.py - 12); ctx.lineTo(s.px + 12, s.py + 10); ctx.lineTo(s.px - 12, s.py + 10); ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#EC4899";
  ctx.fillRect(s.px - 3, s.py + 2, 6, 8);
  drawCabinetFrame(ctx, W, H, "#D946EF");
}

// ============================================================================
// #31 HIGHWAY TURBO (Bt) — 540x480
// ============================================================================
export function renderHighwayTurbo(ctx, s) {
  const W = 540, H = 480;
  // Depth Plane 1: Outrun sunset sky + glowing sun + retro silhouette mountains
  const sky = ctx.createLinearGradient(0, 0, 0, 175);
  sky.addColorStop(0, "#1E1B4B");
  sky.addColorStop(0.55, "#BE185D");
  sky.addColorStop(1, "#F97316");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 175);
  drawSpotlight(ctx, 270, 148, 30, 110, "rgba(253, 224, 71, 0.5)");
  ctx.fillStyle = "#FDE047";
  ctx.beginPath(); ctx.arc(270, 148, 46, 0, Math.PI * 2); ctx.fill();

  // Mountain horizon silhouette
  ctx.fillStyle = "#311038";
  ctx.beginPath();
  ctx.moveTo(0, 175);
  for (let x = 0; x <= W; x += 60) {
    ctx.lineTo(x + 30, 142 + ((x * 7) % 24));
    ctx.lineTo(x + 60, 175);
  }
  ctx.closePath(); ctx.fill();

  // Warm desert plain & perspective striped highway
  const sandG = ctx.createLinearGradient(0, 175, 0, H);
  sandG.addColorStop(0, "#FB923C");
  sandG.addColorStop(1, "#D97706");
  ctx.fillStyle = sandG;
  ctx.fillRect(0, 175, W, 305);

  const curve = Math.sin(s.dist * 0.0025) * 48;
  for (let i = 0; i < 36; i++) {
    const n0 = i / 36, n1 = (i + 1) / 36, a0 = n0 * n0, a1 = n1 * n1;
    const y0 = 175 + a0 * 305, y1 = 175 + a1 * 305;
    const w0 = 32 + a0 * 240, w1 = 32 + a1 * 240;
    const x0 = 270 + curve * (1 - a0) * (1 - a0), x1 = 270 + curve * (1 - a1) * (1 - a1);
    const band = Math.floor((n0 * 8 - s.stripe * 4 + 100) % 2);
    ctx.fillStyle = band === 0 ? "#EF4444" : "#FFFFFF";
    ctx.beginPath(); ctx.moveTo(x0 - w0 * 1.12, y0); ctx.lineTo(x0 + w0 * 1.12, y0); ctx.lineTo(x1 + w1 * 1.12, y1); ctx.lineTo(x1 - w1 * 1.12, y1); ctx.closePath(); ctx.fill();
    ctx.fillStyle = band === 0 ? "#334155" : "#1E293B";
    ctx.beginPath(); ctx.moveTo(x0 - w0, y0); ctx.lineTo(x0 + w0, y0); ctx.lineTo(x1 + w1, y1); ctx.lineTo(x1 - w1, y1); ctx.closePath(); ctx.fill();
    if (band === 0) {
      ctx.fillStyle = "rgba(255,255,255,0.65)";
      ctx.fillRect(x0 - w0 * 0.34, y0, 3, Math.max(2, y1 - y0));
      ctx.fillRect(x0 + w0 * 0.34, y0, 3, Math.max(2, y1 - y0));
    }
  }

  // Traffic & hero sports coupe with taillights + ground shadows
  const sorted = [...s.traffic].sort((a, b) => a.z - b.z);
  for (const c of sorted) {
    const a = c.z * c.z, ry = 175 + a * 305, rw = 32 + a * 240;
    const rx = 270 + curve * (1 - a) * (1 - a) + c.lane * 0.66 * rw;
    const cw = 14 + a * 74, ch = 10 + a * 44;
    drawContactShadow(ctx, rx, ry + 2, cw * 0.55, 6, 0.35);
    drawRetroBrick(ctx, rx - cw / 2, ry - ch, cw, ch, c.color, 1, false);
    ctx.fillStyle = "#0F172A";
    ctx.fillRect(rx - cw * 0.34, ry - ch * 0.78, cw * 0.68, ch * 0.32);
  }

  const hx = 270 + s.steer * 195;
  drawContactShadow(ctx, hx, 438, 44, 9, 0.45);
  const flash = s.hitTimer > 0 && Math.floor(s.hitTimer * 14) % 2 === 0;
  drawRetroBrick(ctx, hx - 38, 400, 76, 36, flash ? "#FFFFFF" : "#F43F5E", 1, true);
  ctx.fillStyle = "#0F172A";
  ctx.fillRect(hx - 26, 406, 52, 12);
  ctx.fillStyle = "#FDE047";
  ctx.fillRect(hx - 32, 422, 12, 6);
  ctx.fillRect(hx + 20, 422, 12, 6);

  ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
  ctx.beginPath(); ctx.roundRect(14, 14, 120, 30, 7); ctx.fill();
  ctx.strokeStyle = "#FACC15"; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.fillStyle = "#FACC15";
  ctx.font = '800 14px "JetBrains Mono", monospace';
  ctx.textAlign = "left"; ctx.textBaseline = "middle";
  ctx.fillText(`${Math.round(s.speed)} MPH`, 24, 29);
}

// ============================================================================
// #32 SKY ACE (Vt) — 440x560
// ============================================================================
export function renderSkyAce(ctx, s) {
  const W = 440, H = 560;
  // Depth Plane 1: Shimmering ocean & island atolls
  const seaG = ctx.createLinearGradient(0, 0, 0, H);
  seaG.addColorStop(0, "#075985");
  seaG.addColorStop(1, "#0284C7");
  ctx.fillStyle = seaG;
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "rgba(186, 230, 253, 0.16)";
  ctx.lineWidth = 2;
  for (let y = (s.scroll % 40) - 40; y < H; y += 40) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }
  for (const isl of s.islands) {
    const ny = ((isl.y + s.scroll) % 700) - 70;
    ctx.fillStyle = "#FDE68A";
    ctx.beginPath(); ctx.arc(isl.x, ny, isl.r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#16A34A";
    ctx.beginPath(); ctx.arc(isl.x - 4, ny - 3, isl.r * 0.72, 0, Math.PI * 2); ctx.fill();
  }

  for (const pw of s.powerups) {
    const col = pw.kind === "spread" ? "#F59E0B" : "#10B981";
    drawSpotlight(ctx, pw.x, pw.y, 4, 22, "rgba(255,255,255,0.45)");
    drawRetroBrick(ctx, pw.x - 13, pw.y - 13, 26, 26, col, 1, true);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = 'bold 13px monospace';
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(pw.kind === "spread" ? "S" : "+", pw.x, pw.y + 1);
  }

  // Offset ocean shadow under planes + detailed shaded sprites
  for (const en of s.enemies) {
    drawContactShadow(ctx, en.x + 14, en.y + 22, en.kind === "bomber" ? 24 : 14, 10, 0.28);
    ctx.save();
    ctx.translate(en.x, en.y);
    if (en.kind === "bomber") {
      drawRetroBrick(ctx, -30, -8, 60, 12, "#475569", 1, false);
      drawRetroBrick(ctx, -10, -20, 20, 38, "#DC2626", 1, false);
      ctx.fillStyle = "#E2E8F0";
      ctx.fillRect(-20, -14, 6, 16);
      ctx.fillRect(14, -14, 6, 16);
    } else {
      ctx.fillStyle = en.kind === "ace" ? "#F97316" : "#EF4444";
      ctx.beginPath(); ctx.moveTo(0, 18); ctx.lineTo(-18, -8); ctx.lineTo(0, -16); ctx.lineTo(18, -8); ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#7F1D1D"; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = "#0F172A";
      ctx.fillRect(-3, -4, 6, 9);
    }
    ctx.restore();
  }

  if (s.invuln <= 0 || Math.floor(s.timeMs / 70) % 2 === 0) {
    drawContactShadow(ctx, s.px + 14, s.py + 22, 18, 12, 0.3);
    ctx.save();
    ctx.translate(s.px, s.py);
    drawRetroBrick(ctx, -24, -4, 48, 10, "#E2E8F0", 1, false);
    ctx.fillStyle = "#F8FAFC";
    ctx.fillRect(-14, -18, 6, 30);
    ctx.fillRect(8, -18, 6, 30);
    ctx.fillStyle = "#2563EB";
    ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(-7, 6); ctx.lineTo(7, 6); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#38BDF8";
    ctx.fillRect(-3, -10, 6, 8);
    if (s.spreadT > 0) {
      ctx.strokeStyle = "#FDE047"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(0, 0, 28, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();
  }

  for (const b of s.bullets) {
    drawSpotlight(ctx, b.x, b.y, 1, 10, b.fromEnemy ? "rgba(251,113,133,0.65)" : "rgba(254,240,138,0.65)");
    ctx.fillStyle = b.fromEnemy ? "#FDA4AF" : "#FEF08A";
    ctx.beginPath(); ctx.arc(b.x, b.y, b.fromEnemy ? 4.5 : 3.5, 0, Math.PI * 2); ctx.fill();
  }
  for (const sp of s.sparks) {
    ctx.globalAlpha = Math.max(0, sp.life * 2);
    ctx.fillStyle = sp.color;
    ctx.fillRect(sp.x - 3, sp.y - 3, 6, 6);
  }
  ctx.globalAlpha = 1;

  ctx.fillStyle = "rgba(15,23,42,0.78)";
  ctx.fillRect(0, 0, W, 30);
  ctx.fillStyle = "#F8FAFC";
  ctx.font = 'bold 12px monospace';
  ctx.textAlign = "left"; ctx.textBaseline = "middle";
  ctx.fillText(`HP: ${"♥".repeat(Math.max(0, s.hp))}`, 12, 15);
  ctx.textAlign = "right";
  ctx.fillText(s.spreadT > 0 ? `SPREAD ${s.spreadT.toFixed(1)}s` : `TARGETS ${s.kills}/${s.targetKills}`, 428, 15);
}

// ============================================================================
// #33 BUBBLE POP (Ut) — 420x560
// ============================================================================
function drawOrb(ctx, x, y, col) {
  drawContactShadow(ctx, x + 1, y + 5, 17, 15, 0.25);
  const g = ctx.createRadialGradient(x - 6, y - 6, 2, x, y, 18.5);
  g.addColorStop(0, "#FFFFFF");
  g.addColorStop(0.28, mixHex(col, "#FFFFFF", 0.35));
  g.addColorStop(0.75, col);
  g.addColorStop(1, mixHex(col, "#090D16", 0.5));
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, 18.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.6)";
  ctx.beginPath(); ctx.arc(x - 6, y - 6, 4.5, 0, Math.PI * 2); ctx.fill();
}

export function renderBubblePop(ctx, s) {
  const W = 420, H = 560, t = s.time || 0;
  ctx.fillStyle = "#090D16";
  ctx.fillRect(0, 0, W, H);
  drawStarfield(ctx, W, H, t, 30, false);

  const bayG = ctx.createLinearGradient(30, 34, 30, H);
  bayG.addColorStop(0, "#1E293B");
  bayG.addColorStop(1, "#0F172A");
  ctx.fillStyle = bayG;
  ctx.fillRect(30, 34, 360, 526);
  ctx.strokeStyle = "#475569"; ctx.lineWidth = 3;
  ctx.strokeRect(30, 34, 360, 526);

  ctx.strokeStyle = "rgba(239,68,68,0.5)";
  ctx.setLineDash([6, 6]); ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(30, 425.6); ctx.lineTo(390, 425.6); ctx.stroke();
  ctx.strokeStyle = "rgba(56,189,248,0.45)";
  ctx.beginPath(); ctx.moveTo(210, 502); ctx.lineTo(210 + Math.cos(s.aim) * 180, 502 + Math.sin(s.aim) * 180); ctx.stroke();
  ctx.setLineDash([]);

  for (let r = 0; r < 13; r++) {
    const rowLen = r % 2 === 1 ? 8 : 9;
    for (let c = 0; c < rowLen; c++) {
      const col = s.grid[r][c];
      if (!col) continue;
      const p = s.cellPos(r, c);
      drawOrb(ctx, p.x, p.y, col);
    }
  }
  if (s.shot) drawOrb(ctx, s.shot.x, s.shot.y, s.shot.color);

  ctx.save();
  ctx.translate(210, 514);
  ctx.rotate(s.aim + Math.PI / 2);
  drawRetroBrick(ctx, -7, -34, 14, 34, "#94A3B8", 1, false);
  ctx.restore();
  drawOrb(ctx, 210, 514, s.curr);

  ctx.fillStyle = "#94A3B8";
  ctx.font = "bold 11px monospace";
  ctx.textAlign = "left";
  ctx.fillText("NEXT", 22, 495);
  drawOrb(ctx, 36, 520, s.next);
  ctx.fillStyle = "#E2E8F0";
  ctx.textAlign = "right";
  ctx.fillText(`DROP IN ${7 - (s.shots % 7)}`, 400, 22);
}

// ============================================================================
// #35 BOMB MAZE (Yt) — 462x462
// ============================================================================
export function renderBombMaze(ctx, s) {
  const S = 462;
  ctx.fillStyle = "#14532D";
  ctx.fillRect(0, 0, S, S);
  for (let r = 0; r < 11; r++) {
    for (let c = 0; c < 11; c++) {
      const x = c * 42, y = r * 42;
      ctx.fillStyle = (r + c) % 2 === 0 ? "#16A34A" : "#15803D";
      ctx.fillRect(x, y, 42, 42);
      const cell = s.grid[r][c];
      if (cell === "steel") {
        ctx.fillStyle = "rgba(5,8,22,0.38)";
        ctx.fillRect(x + 3, y + 5, 40, 40);
        drawRetroBrick(ctx, x + 1, y + 1, 40, 40, "#475569", 1, false);
      } else if (cell === "crate") {
        ctx.fillStyle = "rgba(5,8,22,0.34)";
        ctx.fillRect(x + 4, y + 6, 38, 38);
        drawRetroBrick(ctx, x + 2, y + 2, 38, 38, "#B45309", 1, false);
        ctx.fillStyle = "#F59E0B";
        ctx.fillRect(x + 6, y + 16, 30, 5);
      }
    }
  }
  for (const p of s.pickups) {
    const x = (p.c + 0.5) * 42, y = (p.r + 0.5) * 42;
    drawContactShadow(ctx, x, y + 11, 11, 4, 0.35);
    const col = p.kind === "range" ? "#F59E0B" : "#38BDF8";
    drawRetroBrick(ctx, x - 11, y - 11, 22, 22, col, 1, true);
    ctx.fillStyle = "#0F172A"; ctx.font = "bold 12px monospace"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(p.kind === "range" ? "F" : "+B", x, y + 1);
  }
  for (const b of s.bombs) {
    const x = (b.c + 0.5) * 42, y = (b.r + 0.5) * 42;
    const sc = 1 + Math.sin(s.timeMs / 70) * 0.1;
    drawContactShadow(ctx, x, y + 12, 13, 5, 0.4);
    ctx.fillStyle = "#0F172A"; ctx.beginPath(); ctx.arc(x, y, 13 * sc, 0, Math.PI * 2); ctx.fill();
    drawSpotlight(ctx, x + 6, y - 11, 1, 12, "rgba(249,115,22,0.7)");
    ctx.fillStyle = "#F97316"; ctx.beginPath(); ctx.arc(x + 6, y - 11, 4, 0, Math.PI * 2); ctx.fill();
  }
  for (const fl of s.flames) {
    drawSpotlight(ctx, fl.c * 42 + 21, fl.r * 42 + 21, 4, 28, "rgba(251, 146, 60, 0.65)");
    ctx.fillStyle = "#F97316"; ctx.fillRect(fl.c * 42 + 2, fl.r * 42 + 2, 38, 38);
    ctx.fillStyle = "#FEF08A"; ctx.fillRect(fl.c * 42 + 9, fl.r * 42 + 9, 24, 24);
  }
  for (const bot of s.bots) {
    const x = bot.x * 42, y = bot.y * 42;
    drawContactShadow(ctx, x, y + 13, 13, 5, 0.35);
    ctx.fillStyle = "#EF4444"; ctx.beginPath(); ctx.arc(x, y, 14, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#7F1D1D"; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = "#FFFFFF"; ctx.fillRect(x - 7, y - 5, 5, 5); ctx.fillRect(x + 2, y - 5, 5, 5);
    ctx.fillStyle = "#0F172A"; ctx.fillRect(x - 5, y - 3, 2, 2); ctx.fillRect(x + 4, y - 3, 2, 2);
  }
  const hx = s.px * 42, hy = s.py * 42;
  drawContactShadow(ctx, hx, hy + 13, 14, 5, 0.4);
  ctx.fillStyle = "#F8FAFC"; ctx.beginPath(); ctx.arc(hx, hy, 14, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.fillStyle = "#2563EB"; ctx.fillRect(hx - 8, hy - 5, 16, 7);
  ctx.fillStyle = "#FEF08A"; ctx.fillRect(hx - 5, hy - 3, 3, 3); ctx.fillRect(hx + 2, hy - 3, 3, 3);
  drawCabinetFrame(ctx, S, S, "#22C55E");
}

// ============================================================================
// #36 SUPER HOP (Xt) — 600x380
// ============================================================================
export function renderSuperHop(ctx, s) {
  const W = 600, H = 380;
  // Depth Plane 1: Bright 16-bit sky + distant emerald hills + layered clouds
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#2563EB");
  sky.addColorStop(0.55, "#60A5FA");
  sky.addColorStop(1, "#BAE6FD");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = "#34D399";
  for (let i = 0; i < 6; i++) {
    const hx = (((i * 260 - s.camX * 0.2) % 900) + 900) % 900 - 150;
    ctx.beginPath(); ctx.arc(hx, 340, 120, Math.PI, 0); ctx.fill();
  }
  ctx.fillStyle = "rgba(255,255,255,0.88)";
  for (let i = 0; i < 6; i++) {
    const cx = (((i * 340 - s.camX * 0.35) % 780) + 780) % 780 - 90;
    const cy = 66 + (i % 2) * 26;
    ctx.beginPath(); ctx.arc(cx, cy, 24, 0, Math.PI * 2); ctx.arc(cx + 22, cy - 4, 20, 0, Math.PI * 2); ctx.arc(cx - 20, cy + 2, 18, 0, Math.PI * 2); ctx.fill();
  }

  ctx.save();
  ctx.translate(-s.camX, 0);
  for (const b of s.blocks) {
    if (b.x + b.w < s.camX - 40 || b.x > s.camX + W + 40) continue;
    if (b.kind === "ground") {
      ctx.fillStyle = "#92400E"; ctx.fillRect(b.x, b.y, b.w, b.h);
      ctx.fillStyle = "#16A34A"; ctx.fillRect(b.x, b.y, b.w, 12);
      ctx.fillStyle = "#4ADE80"; ctx.fillRect(b.x, b.y, b.w, 4);
    } else if (b.kind === "pipe") {
      drawRetroBrick(ctx, b.x + 4, b.y + 14, b.w - 8, b.h - 14, "#16A34A", 1, false);
      drawRetroBrick(ctx, b.x, b.y, b.w, 16, "#22C55E", 1, false);
    } else if (b.kind === "qblock") {
      drawRetroBrick(ctx, b.x, b.y, b.w, b.h, b.used ? "#78350F" : "#F59E0B", 1, !b.used);
      if (!b.used) {
        ctx.fillStyle = "#FEF3C7"; ctx.font = "bold 20px monospace"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText("?", b.x + b.w / 2, b.y + b.h / 2 + 1);
      }
    } else {
      drawRetroBrick(ctx, b.x, b.y, b.w, b.h, "#C2410C", 1, false);
    }
  }
  for (const c of s.coins) {
    if (c.taken) continue;
    drawSpotlight(ctx, c.x, c.y, 2, 18, "rgba(250,204,21,0.45)");
    ctx.fillStyle = "#FACC15"; ctx.beginPath(); ctx.ellipse(c.x, c.y, 9, 12, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#B45309"; ctx.lineWidth = 2; ctx.stroke();
  }
  for (const go of s.goombas) {
    if (!go.alive) continue;
    drawContactShadow(ctx, go.x + 13, go.y + 26, 13, 4, 0.35);
    ctx.fillStyle = "#78350F"; ctx.beginPath(); ctx.arc(go.x + 13, go.y + 13, 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#FDE68A"; ctx.fillRect(go.x + 6, go.y + 15, 14, 9);
    ctx.fillStyle = "#0F172A"; ctx.fillRect(go.x + 7, go.y + 8, 4, 4); ctx.fillRect(go.x + 15, go.y + 8, 4, 4);
  }
  // Goal flagpole & player
  ctx.fillStyle = "#E2E8F0"; ctx.fillRect(s.goalX, 90, 6, 234);
  ctx.fillStyle = "#EF4444"; ctx.beginPath(); ctx.moveTo(s.goalX + 6, 98); ctx.lineTo(s.goalX + 52, 114); ctx.lineTo(s.goalX + 6, 130); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#FACC15"; ctx.beginPath(); ctx.arc(s.goalX + 3, 88, 7, 0, Math.PI * 2); ctx.fill();
  drawRetroBrick(ctx, s.px, s.py, 24, 10, "#EF4444", 1, false);
  ctx.fillStyle = "#FED7AA"; ctx.fillRect(s.px + 2, s.py + 10, 20, 9);
  drawRetroBrick(ctx, s.px + 2, s.py + 19, 20, 13, "#2563EB", 1, false);
  ctx.restore();

  const p = Math.max(0, Math.min(1, s.px / s.goalX));
  ctx.fillStyle = "rgba(15,23,42,0.55)"; ctx.fillRect(14, 12, 160, 8);
  ctx.fillStyle = "#FACC15"; ctx.fillRect(14, 12, 160 * p, 8);
}

// ============================================================================
// #37 RING DASH (Zt) — 600x380
// ============================================================================
export function renderRingDash(ctx, s) {
  const W = 600, H = 380;
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#1D4ED8");
  sky.addColorStop(0.6, "#38BDF8");
  sky.addColorStop(1, "#0EA5E9");
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
  // Parallax peaks + ocean horizon
  ctx.fillStyle = "#0369A1";
  for (let i = 0; i < 6; i++) {
    const px = (((i * 220 - s.camX * 0.2) % 820) + 820) % 820 - 110;
    ctx.beginPath(); ctx.moveTo(px - 90, 380); ctx.lineTo(px, 165 + (i % 2) * 28); ctx.lineTo(px + 90, 380); ctx.closePath(); ctx.fill();
  }

  ctx.save();
  ctx.translate(-s.camX, 0);
  const startX = Math.floor(s.camX / 24) * 24;
  for (let x = startX; x < s.camX + W + 48; x += 24) {
    const gy = s.groundY(x);
    ctx.fillStyle = "#22C55E"; ctx.fillRect(x, gy, 25, 12);
    ctx.fillStyle = "#86EFAC"; ctx.fillRect(x, gy, 25, 3);
    for (let r = 0; r < 5; r++) {
      const dark = (Math.floor(x / 24) + r) % 2 === 0;
      ctx.fillStyle = dark ? "#92400E" : "#D97706";
      ctx.fillRect(x, gy + 12 + r * 24, 25, 25);
    }
  }
  for (const sp of s.springs) {
    if (sp.x < s.camX - 40 || sp.x > s.camX + W + 40) continue;
    drawRetroBrick(ctx, sp.x - 10, sp.y - 6, 20, 6, "#FACC15", 1, false);
    drawRetroBrick(ctx, sp.x - 16, sp.y - 14, 32, 8, "#EF4444", 1, false);
  }
  const drawRing = (rx, ry) => {
    drawSpotlight(ctx, rx, ry, 2, 16, "rgba(250,204,21,0.45)");
    ctx.strokeStyle = "#FACC15"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(rx, ry, 8 + Math.sin(s.timeMs * 0.008) * 2, 10, 0, 0, Math.PI * 2); ctx.stroke();
  };
  for (const r of s.rings) if (!r.taken && r.x >= s.camX - 30 && r.x <= s.camX + W + 30) drawRing(r.x, r.y);
  for (const r of s.spilled) if (Math.floor(s.timeMs / 60) % 2 === 0) drawRing(r.x, r.y);
  for (const b of s.badniks) {
    if (!b.alive || b.x < s.camX - 40 || b.x > s.camX + W + 40) continue;
    drawContactShadow(ctx, b.x, b.y + 10, 16, 5, 0.35);
    ctx.fillStyle = "#DC2626"; ctx.beginPath(); ctx.arc(b.x, b.y, 16, Math.PI, 0); ctx.fill();
    drawRetroBrick(ctx, b.x - 16, b.y, 32, 10, "#1E293B", 1, false);
    ctx.fillStyle = "#FEF08A"; ctx.beginPath(); ctx.arc(b.x - 7, b.y - 4, 3, 0, Math.PI * 2); ctx.arc(b.x + 7, b.y - 4, 3, 0, Math.PI * 2); ctx.fill();
  }
  const gy = s.groundY(s.goalX);
  ctx.fillStyle = "#94A3B8"; ctx.fillRect(s.goalX - 3, gy - 64, 6, 64);
  drawRetroBrick(ctx, s.goalX - 22, gy - 96, 44, 34, "#2563EB", 1, true);
  ctx.strokeStyle = "#FACC15"; ctx.lineWidth = 3; ctx.strokeRect(s.goalX - 22, gy - 96, 44, 34);
  ctx.fillStyle = "#FFFFFF"; ctx.font = "bold 12px monospace"; ctx.textAlign = "center";
  ctx.fillText("GOAL", s.goalX, gy - 75);

  if (s.invuln <= 0 || Math.floor(s.timeMs / 65) % 2 === 0) {
    drawContactShadow(ctx, s.px, s.py + 16, 15, 5, 0.3);
    ctx.save(); ctx.translate(s.px, s.py);
    ctx.fillStyle = "#2563EB"; ctx.beginPath(); ctx.arc(0, 0, 17, 0, Math.PI * 2); ctx.fill();
    if (s.rolling) {
      ctx.strokeStyle = "#93C5FD"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(0, 0, 12, s.timeMs * 0.02, s.timeMs * 0.02 + Math.PI * 1.2); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.moveTo(-10, -12); ctx.lineTo(-24, -6); ctx.lineTo(-14, 2); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#FFFFFF"; ctx.fillRect(4, -7, 7, 8);
      ctx.fillStyle = "#0F172A"; ctx.fillRect(8, -5, 3, 5);
      ctx.fillStyle = "#EF4444"; ctx.fillRect(-6, 12, 14, 6);
    }
    ctx.restore();
  }
  ctx.restore();

  ctx.fillStyle = "rgba(15,23,42,0.65)"; ctx.fillRect(12, 12, 176, 24);
  ctx.fillStyle = "#FACC15"; ctx.font = "bold 13px monospace"; ctx.textAlign = "left"; ctx.textBaseline = "middle";
  ctx.fillText(`RINGS ${s.ringsLeft} · ${Math.min(100, Math.round((s.px / s.goalX) * 100))}%`, 20, 24);
}

// ============================================================================
// #38 FIGHTER DUEL (Qt) — 600x370
// ============================================================================
export function renderFighterDuel(ctx, s) {
  const W = 600, H = 370;
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#2E0E07");
  sky.addColorStop(0.55, "#C2410C");
  sky.addColorStop(1, "#F59E0B");
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
  drawSpotlight(ctx, 300, 165, 30, 140, "rgba(254, 240, 138, 0.45)");
  ctx.fillStyle = "#FEF08A"; ctx.beginPath(); ctx.arc(300, 165, 58, 0, Math.PI * 2); ctx.fill();

  // Temple silhouettes on skyline
  ctx.fillStyle = "rgba(46, 14, 7, 0.55)";
  ctx.fillRect(30, 245, 70, 65);
  ctx.fillRect(500, 245, 70, 65);
  ctx.beginPath(); ctx.moveTo(20, 245); ctx.lineTo(65, 220); ctx.lineTo(110, 245); ctx.fill();
  ctx.beginPath(); ctx.moveTo(490, 245); ctx.lineTo(535, 220); ctx.lineTo(580, 245); ctx.fill();

  // Dojo wood planks floor with perspective grain
  ctx.fillStyle = "#78350F"; ctx.fillRect(0, 310, W, 60);
  ctx.fillStyle = "#B45309"; ctx.fillRect(0, 310, W, 6);
  ctx.strokeStyle = "rgba(46, 14, 7, 0.35)"; ctx.lineWidth = 1.5;
  for (let x = 0; x <= W; x += 60) {
    ctx.beginPath(); ctx.moveTo(x, 310); ctx.lineTo(x + (x - 300) * 0.25, H); ctx.stroke();
  }

  const drawBar = (bx, hp, rev, lbl) => {
    drawRetroBrick(ctx, bx, 18, 224, 22, "#0F172A", 1, false);
    const w = (220 * Math.max(0, hp)) / 100;
    const col = hp > 30 ? "#FACC15" : "#EF4444";
    ctx.fillStyle = col;
    rev ? ctx.fillRect(bx + 2 + (220 - w), 20, w, 18) : ctx.fillRect(bx + 2, 20, w, 18);
    ctx.fillStyle = "#FFFFFF"; ctx.font = "bold 12px monospace"; ctx.textAlign = rev ? "right" : "left";
    ctx.fillText(lbl, rev ? bx + 224 : bx, 54);
  };
  drawBar(24, s.p1.hp, true, `KENJI  ${"●".repeat(s.p1Wins)}${"○".repeat(2 - s.p1Wins)}`);
  drawBar(352, s.p2.hp, false, `${"●".repeat(s.p2Wins)}${"○".repeat(2 - s.p2Wins)}  RIVAL`);
  ctx.fillStyle = "#FFFFFF"; ctx.font = "bold 16px monospace"; ctx.textAlign = "center";
  ctx.fillText("VS", 300, 34);

  const drawFighter = (f, giCol, accentCol) => {
    ctx.save(); ctx.translate(f.x, f.y); ctx.scale(f.facing, 1);
    drawContactShadow(ctx, 0, 0, 26, 7, 0.42);
    const hurt = f.hurtTimer > 0 && Math.floor(s.timeMs / 50) % 2 === 0;
    const c = hurt ? "#FCA5A5" : giCol;
    drawRetroBrick(ctx, -14, -30, 11, 30, c, 1, false);
    f.attackKind === "kick" ? drawRetroBrick(ctx, 4, -38, 36, 11, c, 1, true) : drawRetroBrick(ctx, 3, -30, 11, 30, c, 1, false);
    drawRetroBrick(ctx, -16, -68, 32, 40, c, 1, false);
    ctx.fillStyle = "#0F172A"; ctx.fillRect(-16, -34, 32, 6);
    ctx.fillStyle = "#FED7AA";
    if (f.attackKind === "punch") {
      ctx.fillRect(10, -58, 34, 10);
      drawSpotlight(ctx, 42, -53, 4, 22, "rgba(255,255,255,0.55)");
      ctx.fillStyle = accentCol; ctx.fillRect(36, -60, 10, 14);
    } else if (f.blocking) ctx.fillRect(6, -66, 12, 26);
    else ctx.fillRect(8, -56, 16, 10);
    ctx.fillStyle = "#FED7AA"; ctx.beginPath(); ctx.arc(0, -80, 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = accentCol; ctx.fillRect(-13, -86, 26, 6); ctx.fillRect(-24, -85, 11, 4);
    ctx.restore();
  };
  drawFighter(s.p1, "#F8FAFC", "#EF4444");
  drawFighter(s.p2, "#1E293B", "#38BDF8");

  for (const fb of s.fireballs) {
    const col = fb.owner === "player" ? "#38BDF8" : "#F43F5E";
    drawSpotlight(ctx, fb.x, fb.y, 4, 28, fb.owner === "player" ? "rgba(56,189,248,0.65)" : "rgba(244,63,94,0.65)");
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(fb.x, fb.y, 15, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(fb.x, fb.y, 7, 0, Math.PI * 2); ctx.fill();
  }
  if (s.bannerT > 0) {
    drawRetroBrick(ctx, 160, 157, 280, 56, "#0F172A", 0.85, true);
    ctx.fillStyle = "#FACC15"; ctx.font = "bold 20px monospace"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(s.banner, 300, 185);
  }
}

// ============================================================================
// #39 PILL DROP (en) — 360x536
// ============================================================================
export function renderPillDrop(ctx, s) {
  const W = 360, H = 536;
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#090D18");
  bg.addColorStop(1, "#111827");
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  // Illuminated clinic glass bottle
  drawRetroBrick(ctx, 130, 36, 92, 24, "#64748B", 1, false);
  ctx.fillStyle = "rgba(15, 23, 42, 0.7)";
  ctx.fillRect(62, 62, 228, 452);
  ctx.strokeStyle = "#94A3B8"; ctx.lineWidth = 4;
  ctx.strokeRect(60, 60, 232, 456);
  // Glass specular highlight bar
  ctx.fillStyle = "rgba(255,255,255,0.06)";
  ctx.fillRect(68, 66, 12, 444);

  ctx.strokeStyle = "rgba(148,163,184,0.1)"; ctx.lineWidth = 1;
  for (let r = 1; r < 16; r++) {
    ctx.beginPath(); ctx.moveTo(64, 64 + r * 28); ctx.lineTo(288, 64 + r * 28); ctx.stroke();
  }

  const drawUnit = (r, c, col, isV) => {
    const x = 64 + c * 28 + 3, y = 64 + r * 28 + 3;
    if (isV) {
      drawSpotlight(ctx, x + 11, y + 11, 2, 16, `${col}44`);
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x + 11, y + 11, 11, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#0F172A"; ctx.fillRect(x + 5, y + 7, 4, 4); ctx.fillRect(x + 13, y + 7, 4, 4); ctx.fillRect(x + 6, y + 14, 10, 3);
    } else {
      drawRetroBrick(ctx, x, y, 22, 22, col, 1, false);
    }
  };
  for (let r = 0; r < 16; r++) {
    for (let c = 0; c < 8; c++) {
      const cell = s.board[r][c];
      if (cell) drawUnit(r, c, cell.color, cell.isVirus);
    }
  }
  for (const seg of s.activeCells) if (seg.r >= 0) drawUnit(seg.r, seg.c, seg.color, false);

  ctx.fillStyle = "#CBD5E1"; ctx.font = "bold 11px monospace"; ctx.textAlign = "left";
  ctx.fillText("NEXT", 302, 84);
  drawRetroBrick(ctx, 302, 94, 22, 22, s.next.c1, 1, true);
  drawRetroBrick(ctx, 326, 94, 22, 22, s.next.c2, 1, true);
  drawCabinetFrame(ctx, W, H, "#38BDF8");
}

// ============================================================================
// #40 NEON RALLY (tn) — 600x380
// ============================================================================
export function renderNeonRally(ctx, s) {
  const W = 600, H = 380;
  const bg = ctx.createRadialGradient(300, 190, 30, 300, 190, 360);
  bg.addColorStop(0, "#172554");
  bg.addColorStop(1, "#050712");
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = "rgba(56,189,248,0.45)"; ctx.lineWidth = 3;
  ctx.strokeRect(10, 10, 580, 360);
  ctx.setLineDash([10, 10]);
  ctx.beginPath(); ctx.moveTo(300, 10); ctx.lineTo(300, 370); ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath(); ctx.arc(300, 190, 46, 0, Math.PI * 2); ctx.stroke();

  ctx.fillStyle = "rgba(248,250,252,0.16)";
  ctx.font = "bold 64px monospace"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(String(s.pScore), 192, 86);
  ctx.fillText(String(s.cpuScore), 408, 86);

  for (let i = 0; i < s.trail.length; i++) {
    ctx.globalAlpha = (i + 1) / (s.trail.length * 2.5);
    ctx.fillStyle = s.hot ? "#F97316" : "#38BDF8";
    ctx.beginPath(); ctx.arc(s.trail[i].x, s.trail[i].y, 6, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;

  drawRetroBrick(ctx, 24, s.py - 37, 12, 74, s.dash > 0 ? "#FACC15" : "#38BDF8", 1, true);
  drawRetroBrick(ctx, 564, s.cy - 37, 12, 74, "#F43F5E", 1, true);

  drawSpotlight(ctx, s.bx, s.by, 3, 20, s.hot ? "rgba(250,204,21,0.75)" : "rgba(56,189,248,0.55)");
  ctx.fillStyle = s.hot ? "#FEF08A" : "#FFFFFF";
  ctx.beginPath(); ctx.arc(s.bx, s.by, 8, 0, Math.PI * 2); ctx.fill();
}

// ============================================================================
// #41 DUNGEON BLADE (nn) — 480x400
// ============================================================================
export function renderDungeonBlade(ctx, s) {
  const W = 480, H = 400;
  ctx.fillStyle = "#1E293B"; ctx.fillRect(0, 0, W, H);
  // Torchlit stone dungeon room interior
  const rmG = ctx.createRadialGradient(s.px, s.py, 20, 240, 200, 260);
  rmG.addColorStop(0, s.room === 2 ? "#312E81" : "#334155");
  rmG.addColorStop(1, s.room === 2 ? "#1E1B4B" : "#0F172A");
  ctx.fillStyle = rmG; ctx.fillRect(40, 40, 400, 320);

  // Wall stone relief blocks around room
  for (let x = 0; x < W; x += 40) {
    drawRetroBrick(ctx, x + 1, 1, 38, 38, "#334155", 1, false);
    drawRetroBrick(ctx, x + 1, 361, 38, 38, "#334155", 1, false);
  }
  for (let y = 40; y < 360; y += 40) {
    drawRetroBrick(ctx, 1, y + 1, 38, 38, "#334155", 1, false);
    drawRetroBrick(ctx, 441, y + 1, 38, 38, "#334155", 1, false);
  }

  ctx.strokeStyle = "rgba(148,163,184,0.14)"; ctx.lineWidth = 1;
  for (let x = 40; x < 440; x += 40) for (let y = 40; y < 360; y += 40) ctx.strokeRect(x, y, 40, 40);

  if (s.room === 0) {
    ctx.fillStyle = "#0F172A"; ctx.fillRect(440, 170, 40, 60);
    ctx.fillStyle = s.hasKey || s.unlocked ? "#0F172A" : "#B45309"; ctx.fillRect(210, 0, 60, 40);
    if (!s.hasKey && !s.unlocked) {
      ctx.fillStyle = "#FEF08A"; ctx.font = "bold 12px monospace"; ctx.textAlign = "center";
      ctx.fillText("LOCK", 240, 24);
    }
  } else if (s.room === 1) {
    ctx.fillStyle = "#0F172A"; ctx.fillRect(0, 170, 40, 60);
  } else if (s.room === 2) {
    ctx.fillStyle = "#0F172A"; ctx.fillRect(210, 360, 60, 40);
  }

  if (s.room === 1 && !s.hasKey) {
    drawSpotlight(ctx, s.key.x, s.key.y, 2, 22, "rgba(250,204,21,0.5)");
    ctx.fillStyle = "#FACC15"; ctx.beginPath(); ctx.arc(s.key.x, s.key.y - 6, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(s.key.x - 2, s.key.y + 2, 4, 14); ctx.fillRect(s.key.x + 2, s.key.y + 10, 6, 3);
  }
  if (s.room === 2) {
    const guarded = s.enemies.some((e) => e.room === 2);
    if (!guarded) drawSpotlight(ctx, s.relic.x, s.relic.y, 4, 34, "rgba(250,204,21,0.6)");
    ctx.fillStyle = guarded ? "rgba(250,204,21,0.35)" : "#FACC15";
    ctx.beginPath(); ctx.moveTo(s.relic.x, s.relic.y - 18); ctx.lineTo(s.relic.x - 18, s.relic.y + 14); ctx.lineTo(s.relic.x + 18, s.relic.y + 14); ctx.closePath(); ctx.fill();
  }

  for (const en of s.enemies) {
    if (en.room !== s.room) continue;
    drawContactShadow(ctx, en.x, en.y + 14, 14, 5, 0.4);
    if (en.kind === "slime") {
      ctx.fillStyle = "#10B981"; ctx.beginPath(); ctx.arc(en.x, en.y, 14, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#0F172A"; ctx.fillRect(en.x - 6, en.y - 4, 4, 4); ctx.fillRect(en.x + 2, en.y - 4, 4, 4);
    } else {
      drawRetroBrick(ctx, en.x - 14, en.y - 14, 28, 28, "#DC2626", 1, false);
      ctx.fillStyle = "#E2E8F0"; ctx.fillRect(en.x - 10, en.y - 8, 20, 6);
    }
  }
  for (const sh of s.bolts) {
    drawSpotlight(ctx, sh.x, sh.y, 2, 12, "rgba(56,189,248,0.65)");
    ctx.fillStyle = "#38BDF8"; ctx.beginPath(); ctx.arc(sh.x, sh.y, 6, 0, Math.PI * 2); ctx.fill();
  }
  if (s.invuln <= 0 || Math.floor(s.timeMs / 70) % 2 === 0) {
    drawContactShadow(ctx, s.px, s.py + 14, 14, 5, 0.4);
    ctx.fillStyle = "#059669"; ctx.beginPath(); ctx.arc(s.px, s.py, 14, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#FACC15"; ctx.fillRect(s.px - 6, s.py - 14, 12, 6);
    ctx.fillStyle = "#2563EB"; ctx.fillRect(s.px - 14, s.py - 4, 6, 12);
  }
  if (s.slashT > 0) {
    drawSpotlight(ctx, s.px + s.fx * 28, s.py + s.fy * 28, 2, 24, "rgba(248,250,252,0.55)");
    ctx.strokeStyle = "#F8FAFC"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(s.px + s.fx * 10, s.py + s.fy * 10); ctx.lineTo(s.px + s.fx * 42, s.py + s.fy * 42); ctx.stroke();
  }

  ctx.fillStyle = "#F8FAFC"; ctx.font = "bold 12px monospace"; ctx.textAlign = "left";
  ctx.fillText(`HP ${"♥".repeat(Math.max(0, s.hp))}`, 14, 22);
  ctx.textAlign = "right";
  const hint = s.room === 0 && !s.hasKey ? "GO EAST FOR KEY →" : s.room === 1 && !s.hasKey ? "GRAB THE GOLD KEY" : s.room === 0 && s.hasKey ? "UNLOCK NORTH VAULT ↑" : "CLEAR VAULT & CLAIM RELIC";
  ctx.fillText(hint, 466, 22);
}
