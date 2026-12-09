// Tapcade 112 — Stage 1 Visual Beauty Pass Renderers (presentation only; zero gameplay mutation)

export const STAGE1_IDS = new Set([
  "gate-blaster",
  "fruit-merge",
  "star-invaders",
  "sports-penalty-kick",
  "sports-bowling",
  "arch-pinball",
]);

export const BEAUTY_THUMBS = {
  "gate-blaster": "./assets/thumbs/gate-blaster.png",
  "mob-cannon": "./assets/thumbs/mob-cannon.jpg",
  "tall-runner": "./assets/thumbs/tall-runner.jpg",
  "hole-swallow": "./assets/thumbs/hole-swallow.jpg",
  "paper-turf": "./assets/thumbs/paper-turf.jpg",
  "water-sort": "./assets/thumbs/water-sort.jpg",
  "parking-jam": "./assets/thumbs/parking-jam.jpg",
  "hero-tower": "./assets/thumbs/hero-tower.jpg",
  "pin-pull": "./assets/thumbs/pin-pull.jpg",
  "save-pup": "./assets/thumbs/save-pup.jpg",
  "screw-jam": "./assets/thumbs/screw-jam.jpg",
  "block-blast": "./assets/thumbs/block-blast.jpg",
  "fruit-merge": "./assets/thumbs/fruit-merge.png",
  "chain-2048": "./assets/thumbs/chain-2048.jpg",
  "tile-triple": "./assets/thumbs/tile-triple.jpg",
  "knife-hit": "./assets/thumbs/knife-hit.jpg",
  "stack-tower": "./assets/thumbs/stack-tower.jpg",
  "helix-drop": "./assets/thumbs/helix-drop.jpg",
  "brick-ballz": "./assets/thumbs/brick-ballz.jpg",
  "slice-flip": "./assets/thumbs/slice-flip.jpg",
  "star-invaders": "./assets/thumbs/star-invaders.png",
  "sports-penalty-kick": "./assets/thumbs/sports-penalty-kick.png",
  "sports-bowling": "./assets/thumbs/sports-bowling.png",
  "arch-pinball": "./assets/thumbs/arch-pinball.png",
  "maze-chomp": "./assets/thumbs/maze-chomp.jpg",
  "tetro-drop": "./assets/thumbs/tetro-drop.jpg",
  "hopper-crossing": "./assets/thumbs/hopper-crossing.jpg",
  "barrel-climb": "./assets/thumbs/barrel-climb.jpg",
  "paddle-break": "./assets/thumbs/paddle-break.jpg",
  "neon-snake": "./assets/thumbs/neon-snake.jpg",
  "astro-rocks": "./assets/thumbs/astro-rocks.jpg",
  "bug-blaster": "./assets/thumbs/bug-blaster.jpg",
  "highway-turbo": "./assets/thumbs/highway-turbo.jpg",
  "sky-ace": "./assets/thumbs/sky-ace.jpg",
  "bubble-pop": "./assets/thumbs/bubble-pop.jpg",
  "mine-sweep": "./assets/thumbs/mine-sweep.jpg",
  "bomb-maze": "./assets/thumbs/bomb-maze.jpg",
  "super-hop": "./assets/thumbs/super-hop.jpg",
  "ring-dash": "./assets/thumbs/ring-dash.jpg",
  "fighter-duel": "./assets/thumbs/fighter-duel.jpg",
  "pill-drop": "./assets/thumbs/pill-drop.jpg",
  "neon-rally": "./assets/thumbs/neon-rally.jpg",
  "dungeon-blade": "./assets/thumbs/dungeon-blade.jpg",
  "sports-soccer-2v2": "./assets/thumbs/sports-soccer-2v2.jpg",
  "sports-bball-2v2": "./assets/thumbs/sports-bball-2v2.jpg",
  "sports-slam-dunk": "./assets/thumbs/sports-slam-dunk.jpg",
  "sports-3pt-shootout": "./assets/thumbs/sports-3pt-shootout.jpg",
  "sports-blitz-2v2": "./assets/thumbs/sports-blitz-2v2.jpg",
  "sports-kickoff-return": "./assets/thumbs/sports-kickoff-return.jpg",
  "sports-field-goal": "./assets/thumbs/sports-field-goal.jpg",
  "sports-hr-derby": "./assets/thumbs/sports-hr-derby.jpg",
  "sports-pitch-batter": "./assets/thumbs/sports-pitch-batter.jpg",
  "sports-hockey-2v2": "./assets/thumbs/sports-hockey-2v2.jpg",
  "sports-air-hockey": "./assets/thumbs/sports-air-hockey.jpg",
  "sports-dodgeball": "./assets/thumbs/sports-dodgeball.jpg",
  "sports-beach-volley": "./assets/thumbs/sports-beach-volley.jpg",
  "sports-arcade-tennis": "./assets/thumbs/sports-arcade-tennis.jpg",
  "sports-table-tennis": "./assets/thumbs/sports-table-tennis.jpg",
  "sports-badminton": "./assets/thumbs/sports-badminton.jpg",
  "sports-frisbee-duel": "./assets/thumbs/sports-frisbee-duel.jpg",
  "sports-wall-ball": "./assets/thumbs/sports-wall-ball.jpg",
  "sports-car-ball": "./assets/thumbs/sports-car-ball.jpg",
  "sports-bumper-cars": "./assets/thumbs/sports-bumper-cars.jpg",
  "sports-drift-racing": "./assets/thumbs/sports-drift-racing.jpg",
  "sports-drag-race": "./assets/thumbs/sports-drag-race.jpg",
  "sports-100m-sprint": "./assets/thumbs/sports-100m-sprint.jpg",
  "sports-long-jump": "./assets/thumbs/sports-long-jump.jpg",
  "sports-110m-hurdles": "./assets/thumbs/sports-110m-hurdles.jpg",
  "sports-javelin": "./assets/thumbs/sports-javelin.jpg",
  "sports-pole-vault": "./assets/thumbs/sports-pole-vault.jpg",
  "sports-50m-swim": "./assets/thumbs/sports-50m-swim.jpg",
  "sports-archery": "./assets/thumbs/sports-archery.jpg",
  "sports-fencing": "./assets/thumbs/sports-fencing.jpg",
  "sports-sumo": "./assets/thumbs/sports-sumo.jpg",
  "sports-pro-wrestling": "./assets/thumbs/sports-pro-wrestling.jpg",
  "sports-reflex-boxing": "./assets/thumbs/sports-reflex-boxing.jpg",
  "sports-mma-cage": "./assets/thumbs/sports-mma-cage.jpg",
  "sports-mini-golf": "./assets/thumbs/sports-mini-golf.jpg",
  "sports-closest-pin": "./assets/thumbs/sports-closest-pin.jpg",
  "sports-darts": "./assets/thumbs/sports-darts.jpg",
  "sports-curling": "./assets/thumbs/sports-curling.jpg",
  "sports-8ball-pool": "./assets/thumbs/sports-8ball-pool.jpg",
  "sports-skate-halfpipe": "./assets/thumbs/sports-skate-halfpipe.jpg",
  "sports-snow-slope": "./assets/thumbs/sports-snow-slope.jpg",
  "sports-ski-slalom": "./assets/thumbs/sports-ski-slalom.jpg",
  "sports-bmx-trials": "./assets/thumbs/sports-bmx-trials.jpg",
  "sports-surfing": "./assets/thumbs/sports-surfing.jpg",
  "sports-hacky-sack": "./assets/thumbs/sports-hacky-sack.jpg",
  "sports-roller-derby": "./assets/thumbs/sports-roller-derby.jpg",
  "sports-tug-of-war": "./assets/thumbs/sports-tug-of-war.jpg",
  "sports-cricket-over": "./assets/thumbs/sports-cricket-over.jpg",
  "sports-rugby-run": "./assets/thumbs/sports-rugby-run.jpg",
  "sports-speed-fishing": "./assets/thumbs/sports-speed-fishing.jpg",
  "arch-horde-survivor": "./assets/thumbs/arch-horde-survivor.jpg",
  "arch-dynamic-td": "./assets/thumbs/arch-dynamic-td.jpg",
  "arch-artillery-collapse": "./assets/thumbs/arch-artillery-collapse.jpg",
  "arch-grapple-swing": "./assets/thumbs/arch-grapple-swing.jpg",
  "arch-gravity-wave": "./assets/thumbs/arch-gravity-wave.jpg",
  "arch-stealth-heist": "./assets/thumbs/arch-stealth-heist.jpg",
  "arch-falling-sand": "./assets/thumbs/arch-falling-sand.jpg",
  "arch-line-sled": "./assets/thumbs/arch-line-sled.jpg",
  "arch-beat-runner": "./assets/thumbs/arch-beat-runner.jpg",
  "arch-escort-diggers": "./assets/thumbs/arch-escort-diggers.jpg",
  "arch-orbital-slingshot": "./assets/thumbs/arch-orbital-slingshot.jpg",
  "arch-laser-optics": "./assets/thumbs/arch-laser-optics.jpg",
  "arch-sticky-katamari": "./assets/thumbs/arch-sticky-katamari.jpg",
  "arch-cell-arena": "./assets/thumbs/arch-cell-arena.jpg",
  "arch-sokoban": "./assets/thumbs/arch-sokoban.jpg",
  "arch-word-blaster": "./assets/thumbs/arch-word-blaster.jpg",
  "arch-minimax-blitz": "./assets/thumbs/arch-minimax-blitz.jpg",
  "arch-kitchen-dash": "./assets/thumbs/arch-kitchen-dash.jpg",
  "arch-micro-metroidvania": "./assets/thumbs/arch-micro-metroidvania.jpg",
};

function mixHex(hex, targetHex, t) {
  const parse = (h) => {
    const s = h.replace("#", "");
    return [
      parseInt(s.slice(0, 2), 16),
      parseInt(s.slice(2, 4), 16),
      parseInt(s.slice(4, 6), 16),
    ];
  };
  const a = parse(hex);
  const b = parse(targetHex);
  const c = a.map((v, i) => Math.round(v + (b[i] - v) * t));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}

function drawContactShadow(ctx, x, y, rx, ry, alpha = 0.32) {
  ctx.save();
  const g = ctx.createRadialGradient(x, y, rx * 0.1, x, y, rx);
  g.addColorStop(0, `rgba(7, 11, 24, ${alpha})`);
  g.addColorStop(0.65, `rgba(7, 11, 24, ${alpha * 0.55})`);
  g.addColorStop(1, "rgba(7, 11, 24, 0)");
  ctx.fillStyle = g;
  ctx.translate(x, y);
  ctx.scale(1, ry / rx);
  ctx.beginPath();
  ctx.arc(0, 0, rx, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawEdgeVignette(ctx, w, h, strength = 0.24) {
  ctx.save();
  const g = ctx.createRadialGradient(
    w * 0.5,
    h * 0.45,
    Math.min(w, h) * 0.35,
    w * 0.5,
    h * 0.5,
    Math.max(w, h) * 0.78
  );
  g.addColorStop(0, "rgba(5, 8, 22, 0)");
  g.addColorStop(1, `rgba(5, 8, 22, ${strength})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}

// ============================================================================
// 1. AD DECK — #01 GATE BLASTER (chunky, soft glossy sky-bridge runner)
// ============================================================================
export function renderGateBlaster(ctx, s) {
  const W = 440;
  const H = 640;
  const t = s.time || 0;
  const scroll = s.scroll || 0;

  ctx.save();
  if (s.shake > 0.2) {
    ctx.translate((Math.random() - 0.5) * s.shake, (Math.random() - 0.5) * s.shake);
  }

  // Depth Plane 1: Sunlit azure-cyan coastal sky & distant pastel vista flanking bridge
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#0EA5E9");
  sky.addColorStop(0.45, "#38BDF8");
  sky.addColorStop(1, "#BAE6FD");
  ctx.fillStyle = sky;
  ctx.fillRect(-10, -10, W + 20, H + 20);

  // Soft sunlit distant clouds drifting along Z/Y parallax
  const cloudDrift = (t * 28) % 240;
  for (let i = -1; i < 4; i++) {
    const cy = i * 210 + cloudDrift;
    // Left flank clouds
    ctx.fillStyle = "rgba(255,255,255,0.55)";
    ctx.beginPath();
    ctx.arc(14, cy, 22, 0, Math.PI * 2);
    ctx.arc(32, cy + 12, 16, 0, Math.PI * 2);
    ctx.fill();
    // Right flank clouds
    ctx.beginPath();
    ctx.arc(W - 12, cy + 95, 24, 0, Math.PI * 2);
    ctx.arc(W - 34, cy + 108, 17, 0, Math.PI * 2);
    ctx.fill();
  }

  // Distant sunlit sea shimmer / viaduct shadow stripes under outer abyss
  ctx.fillStyle = "rgba(15, 23, 42, 0.22)";
  ctx.fillRect(0, 0, 42, H);
  ctx.fillRect(398, 0, 42, H);
  for (let y = -64 + ((scroll * 1.33) % 64); y < H; y += 64) {
    ctx.fillStyle = "rgba(2, 132, 199, 0.35)";
    ctx.fillRect(4, y, 28, 12);
    ctx.fillRect(W - 32, y + 26, 28, 12);
  }

  // Depth Plane 2: Elevated Skyway Viaduct deck
  // Cast drop shadow under bridge deck edges
  ctx.fillStyle = "rgba(7, 14, 34, 0.45)";
  ctx.fillRect(34, 0, 10, H);
  ctx.fillRect(396, 0, 10, H);

  // Asphalt deck with subtle top-left directional wash
  const roadGrad = ctx.createLinearGradient(52, 0, 388, 0);
  roadGrad.addColorStop(0, "#243044");
  roadGrad.addColorStop(0.35, "#334155");
  roadGrad.addColorStop(0.75, "#3B4A62");
  roadGrad.addColorStop(1, "#273347");
  ctx.fillStyle = roadGrad;
  ctx.fillRect(52, 0, 336, H);

  // Subtle horizontal expansion joints + glowing direction chevrons
  for (let y = -48 + scroll; y < H + 48; y += 48) {
    ctx.fillStyle = "rgba(15, 23, 42, 0.22)";
    ctx.fillRect(52, y, 336, 2);
    // Center dashed lane marker with subtle glow
    ctx.fillStyle = "rgba(241, 245, 249, 0.34)";
    ctx.beginPath();
    ctx.roundRect(216, y + 6, 8, 22, 4);
    ctx.fill();
  }

  // Left and right lane subtle sheen chevrons
  ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
  ctx.lineWidth = 3;
  for (let y = -96 + ((scroll * 2) % 96); y < H + 96; y += 96) {
    for (const cx of [136, 304]) {
      ctx.beginPath();
      ctx.moveTo(cx - 18, y + 12);
      ctx.lineTo(cx, y);
      ctx.lineTo(cx + 18, y + 12);
      ctx.stroke();
    }
  }

  // Chunky 3D concrete bridge guardrails (top-left lit bevel + right cast shadow)
  // Left curb cast shadow on asphalt
  ctx.fillStyle = "rgba(7, 11, 24, 0.34)";
  ctx.fillRect(52, 0, 10, H);
  // Left curb body
  const curbL = ctx.createLinearGradient(36, 0, 54, 0);
  curbL.addColorStop(0, "#64748B");
  curbL.addColorStop(0.45, "#CBD5E1");
  curbL.addColorStop(0.85, "#F8FAFC");
  curbL.addColorStop(1, "#94A3B8");
  ctx.fillStyle = curbL;
  ctx.fillRect(38, 0, 16, H);

  // Right curb cast shadow + curb body
  ctx.fillStyle = "rgba(7, 11, 24, 0.18)";
  ctx.fillRect(382, 0, 6, H);
  const curbR = ctx.createLinearGradient(386, 0, 404, 0);
  curbR.addColorStop(0, "#CBD5E1");
  curbR.addColorStop(0.45, "#F8FAFC");
  curbR.addColorStop(0.85, "#64748B");
  curbR.addColorStop(1, "#475569");
  ctx.fillStyle = curbR;
  ctx.fillRect(386, 0, 16, H);

  // Guardrail warning stripes scrolling along inner rail trim
  for (let y = -48 + scroll; y < H + 48; y += 48) {
    ctx.fillStyle = "#F59E0B";
    ctx.fillRect(41, y + 4, 4, 16);
    ctx.fillRect(395, y + 4, 4, 16);
  }

  // Multiplier Gates (chunky translucent glossy arcade glass panels + chrome posts)
  for (const g of s.gates) {
    if (g.used) continue;
    const gx = g.lane === 0 ? 56 : 224;
    const gw = 160;
    const gy = g.y - 22;
    const gh = 44;
    const good = g.op === "+" || g.op === "×";

    // Cast road glow & contact shadow beneath gate bottom
    drawContactShadow(ctx, gx + gw / 2, gy + gh + 7, gw * 0.46, 8, 0.36);

    // Translucent glossy glass body
    const panelG = ctx.createLinearGradient(gx, gy, gx, gy + gh);
    if (good) {
      panelG.addColorStop(0, "rgba(96, 165, 250, 0.92)");
      panelG.addColorStop(0.5, "rgba(37, 99, 235, 0.88)");
      panelG.addColorStop(1, "rgba(29, 78, 216, 0.94)");
    } else {
      panelG.addColorStop(0, "rgba(248, 113, 113, 0.92)");
      panelG.addColorStop(0.5, "rgba(220, 38, 38, 0.88)");
      panelG.addColorStop(1, "rgba(153, 27, 27, 0.94)");
    }
    ctx.fillStyle = panelG;
    ctx.beginPath();
    ctx.roundRect(gx, gy, gw, gh, 10);
    ctx.fill();

    // Top-left glossy glass diagonal catchlight band
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(gx + 2, gy + 2, gw - 4, gh - 4, 8);
    ctx.clip();
    ctx.fillStyle = "rgba(255, 255, 255, 0.22)";
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx + gw * 0.72, gy);
    ctx.lineTo(gx + gw * 0.48, gy + gh * 0.55);
    ctx.lineTo(gx, gy + gh * 0.55);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Bright rim + crisp underside depth border
    ctx.strokeStyle = good ? "#BFDBFE" : "#FECACA";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(gx, gy, gw, gh, 10);
    ctx.stroke();

    // Twin metallic gate posts left & right with spherical caps
    for (const px of [gx + 4, gx + gw - 4]) {
      const postG = ctx.createLinearGradient(px - 6, 0, px + 6, 0);
      postG.addColorStop(0, "#F8FAFC");
      postG.addColorStop(0.55, "#CBD5E1");
      postG.addColorStop(1, "#475569");
      ctx.fillStyle = postG;
      ctx.beginPath();
      ctx.roundRect(px - 6, gy - 4, 12, gh + 8, 5);
      ctx.fill();
      ctx.strokeStyle = "#0F172A";
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }

    // Crisp bold gate operation text with clean shadow
    ctx.font = '900 24px "Bricolage Grotesque", system-ui, sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "rgba(15, 23, 42, 0.55)";
    ctx.fillText(`${g.op}${g.value}`, gx + gw / 2 + 1.5, g.y + 3);
    ctx.fillStyle = "#FFFFFF";
    ctx.fillText(`${g.op}${g.value}`, gx + gw / 2, g.y + 1);
  }

  // Reward Barrels (3D metallic cylinder drums with gold/cyan bands & contact shadows)
  for (const b of s.barrels) {
    drawContactShadow(ctx, b.x + 2, b.y + 19, 22, 8, 0.36);
    const isRapid = b.reward === "rapid";
    const baseC = isRapid ? "#F59E0B" : "#0EA5E9";
    const lightC = isRapid ? "#FEF08A" : "#BAE6FD";
    const darkC = isRapid ? "#92400E" : "#0369A1";

    const bg = ctx.createRadialGradient(b.x - 7, b.y - 7, 3, b.x, b.y, 22);
    if (b.flash > 0) {
      bg.addColorStop(0, "#FFFFFF");
      bg.addColorStop(1, "#F8FAFC");
    } else {
      bg.addColorStop(0, lightC);
      bg.addColorStop(0.45, baseC);
      bg.addColorStop(1, darkC);
    }

    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.roundRect(b.x - 19, b.y - 19, 38, 38, 12);
    ctx.fill();
    ctx.strokeStyle = "#0F172A";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Glossy rim band & top-left catchlight
    ctx.strokeStyle = "rgba(255,255,255,0.45)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(b.x - 14, b.y - 8);
    ctx.lineTo(b.x + 14, b.y - 8);
    ctx.moveTo(b.x - 14, b.y + 9);
    ctx.lineTo(b.x + 14, b.y + 9);
    ctx.stroke();

    ctx.fillStyle = "rgba(15, 23, 42, 0.78)";
    ctx.beginPath();
    ctx.roundRect(b.x - 12, b.y - 8, 24, 16, 6);
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.font = '800 12px "JetBrains Mono", monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(`${Math.ceil(b.hp)}`, b.x, b.y + 0.5);
  }

  // Enemies (chunky radial-shaded bots/monsters with contact shadow, horns on brutes, expressive eyes)
  for (const en of s.enemies) {
    const r = en.radius;
    drawContactShadow(ctx, en.x + 2, en.y + r * 0.85, r * 1.05, r * 0.42, 0.35);

    const bob = Math.sin(t * 10 + en.x * 0.08) * 1.4;
    const ey = en.y + bob;

    const palette =
      en.kind === "brute"
        ? ["#F87171", "#B91C1C", "#450A0A"]
        : en.kind === "runner"
        ? ["#FDBA74", "#F97316", "#7C2D12"]
        : ["#FCA5A5", "#EF4444", "#7F1D1D"];

    const eg = ctx.createRadialGradient(en.x - r * 0.35, ey - r * 0.35, r * 0.12, en.x, ey, r * 1.05);
    if (en.flash > 0) {
      eg.addColorStop(0, "#FFFFFF");
      eg.addColorStop(1, "#E2E8F0");
    } else {
      eg.addColorStop(0, palette[0]);
      eg.addColorStop(0.55, palette[1]);
      eg.addColorStop(1, palette[2]);
    }
    ctx.fillStyle = eg;
    ctx.beginPath();
    ctx.arc(en.x, ey, r, 0, Math.PI * 2);
    ctx.fill();

    // Specular pill highlight top-left
    ctx.fillStyle = "rgba(255, 255, 255, 0.38)";
    ctx.beginPath();
    ctx.ellipse(en.x - r * 0.32, ey - r * 0.36, r * 0.28, r * 0.16, -0.5, 0, Math.PI * 2);
    ctx.fill();

    // Brute horned shoulders
    if (en.kind === "brute") {
      ctx.fillStyle = "#F8FAFC";
      for (const dir of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(en.x + dir * (r * 0.55), ey - r * 0.55);
        ctx.lineTo(en.x + dir * (r * 1.05), ey - r * 1.08);
        ctx.lineTo(en.x + dir * (r * 0.2), ey - r * 0.85);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "#450A0A";
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    }

    ctx.strokeStyle = "#450A0A";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(en.x, ey, r, 0, Math.PI * 2);
    ctx.stroke();

    // Angry glowing eyes
    ctx.fillStyle = "#FEF08A";
    ctx.beginPath();
    ctx.ellipse(en.x - r * 0.3, ey - 1, r * 0.2, r * 0.16, 0.2, 0, Math.PI * 2);
    ctx.ellipse(en.x + r * 0.3, ey - 1, r * 0.2, r * 0.16, -0.2, 0, Math.PI * 2);
    ctx.fill();

    // Brute shaded HP bar
    if (en.kind === "brute") {
      const ratio = Math.max(0, en.hp / en.maxHp);
      ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
      ctx.beginPath();
      ctx.roundRect(en.x - 18, ey - r - 12, 36, 7, 3.5);
      ctx.fill();
      const hg = ctx.createLinearGradient(en.x - 17, 0, en.x + 17, 0);
      hg.addColorStop(0, "#FB7185");
      hg.addColorStop(1, "#DC2626");
      ctx.fillStyle = hg;
      ctx.beginPath();
      ctx.roundRect(en.x - 17, ey - r - 11, Math.max(4, 34 * ratio), 5, 2.5);
      ctx.fill();
    }
  }

  // Tapered energy bullets with warm glow halo
  for (const bl of s.bullets) {
    const halo = ctx.createRadialGradient(bl.x, bl.y, 1, bl.x, bl.y, 10);
    halo.addColorStop(0, s.rapid > 0 ? "rgba(251, 191, 36, 0.65)" : "rgba(56, 189, 248, 0.6)");
    halo.addColorStop(1, "rgba(56, 189, 248, 0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(bl.x, bl.y, 10, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = s.rapid > 0 ? "#FEF08A" : "#E0F2FE";
    ctx.beginPath();
    ctx.roundRect(bl.x - 2.6, bl.y - 9, 5.2, 16, 2.6);
    ctx.fill();
  }

  // Squad formations (grounded cluster shadows + chunky visor troopers)
  const cap = Math.min(18, s.squad);
  const troopers = [];
  for (let i = 0; i < cap; i++) {
    const ring = i === 0 ? 0 : i <= 6 ? 1 : 2;
    const ang = ring === 0 ? 0 : ((i - (ring === 1 ? 1 : 7)) / (ring === 1 ? 6 : 12)) * Math.PI * 2;
    const rad = ring * 13;
    troopers.push({
      x: s.px + Math.cos(ang) * rad,
      y: 544 + Math.sin(ang) * rad * 0.72,
      idx: i,
    });
  }
  troopers.sort((a, b) => a.y - b.y);

  for (const tp of troopers) {
    drawContactShadow(ctx, tp.x + 1.5, tp.y + 8.5, 9, 4.2, 0.35);
  }
  for (const tp of troopers) {
    const stride = Math.sin(t * 15 + tp.idx * 1.1) * 1.4;
    const ty = tp.y + stride;
    const tg = ctx.createRadialGradient(tp.x - 3, ty - 4, 1.5, tp.x, ty, 9.5);
    tg.addColorStop(0, "#93C5FD");
    tg.addColorStop(0.5, "#2563EB");
    tg.addColorStop(1, "#1E3A8A");
    ctx.fillStyle = tg;
    ctx.beginPath();
    ctx.arc(tp.x, ty, 8.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#EFF6FF";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Cute tactical visor facing up-forward + top highlight speck
    ctx.fillStyle = "#0F172A";
    ctx.beginPath();
    ctx.roundRect(tp.x - 4.5, ty - 5.2, 9, 3.6, 1.8);
    ctx.fill();
    ctx.fillStyle = "#38BDF8";
    ctx.fillRect(tp.x - 3, ty - 4.3, 4, 1.4);
  }

  // Glossy squad count badge
  drawContactShadow(ctx, s.px, 588, 26, 6, 0.32);
  const badgeG = ctx.createLinearGradient(s.px - 24, 566, s.px - 24, 589);
  badgeG.addColorStop(0, "#1E293B");
  badgeG.addColorStop(1, "#090D16");
  ctx.fillStyle = badgeG;
  ctx.beginPath();
  ctx.roundRect(s.px - 24, 566, 48, 23, 11);
  ctx.fill();
  ctx.strokeStyle = "#38BDF8";
  ctx.lineWidth = 1.8;
  ctx.stroke();
  ctx.fillStyle = "#FFFFFF";
  ctx.font = '800 13px "JetBrains Mono", monospace';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(`${s.squad}`, s.px, 578);

  // Soft-edged particle bursts & floating comic pop text
  for (const pt of s.particles) {
    ctx.globalAlpha = Math.max(0, pt.life * 2);
    ctx.fillStyle = pt.color;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, pt.size * 0.65, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  for (const fl of s.floats) {
    ctx.globalAlpha = Math.min(1, fl.life * 1.6);
    ctx.font = '800 19px "Bricolage Grotesque", system-ui, sans-serif';
    ctx.textAlign = "center";
    ctx.fillStyle = "#0F172A";
    ctx.fillText(fl.text, fl.x + 1.5, fl.y + 1.5);
    ctx.fillStyle = fl.color;
    ctx.fillText(fl.text, fl.x, fl.y);
  }
  ctx.globalAlpha = 1;

  // Depth Plane 3: Atmospheric edge vignette + glossy HUD pills
  drawEdgeVignette(ctx, W, H, 0.22);

  ctx.fillStyle = "rgba(15, 23, 42, 0.84)";
  ctx.beginPath();
  ctx.roundRect(12, 12, 92, 30, 10);
  ctx.fill();
  ctx.strokeStyle = "rgba(56, 189, 248, 0.45)";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = "#F8FAFC";
  ctx.font = '800 12px "JetBrains Mono", monospace';
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(`WAVE ${s.wave}`, 23, 27);

  if (s.rapid > 0) {
    ctx.fillStyle = "#F59E0B";
    ctx.beginPath();
    ctx.roundRect(314, 12, 114, 30, 10);
    ctx.fill();
    ctx.strokeStyle = "#FEF08A";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = "#0F172A";
    ctx.fillText(`RAPID ${s.rapid.toFixed(1)}s`, 324, 27);
  }
  ctx.restore();
}

// ============================================================================
// 2. AD DECK — #13 FRUIT MERGE / MELON DROP (tactile sunlit orchard glass jar)
// ============================================================================
function drawStyledFruit(ctx, x, y, tierIdx, tier, time) {
  const r = tier.r;
  ctx.save();

  // Tactile soft 3D sphere shading from consistent top-left warm sun
  const rimDark = mixHex(tier.color, "#0F172A", 0.38);
  const hiLight = mixHex(tier.color, "#FFFFFF", 0.55);
  const grad = ctx.createRadialGradient(
    x - r * 0.34,
    y - r * 0.34,
    r * 0.1,
    x,
    y,
    r
  );
  grad.addColorStop(0, hiLight);
  grad.addColorStop(0.55, tier.color);
  grad.addColorStop(1, rimDark);

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();

  // Watermelon / Melon subtle organic rind stripes clipped to fruit interior
  if (tier.name === "Watermelon" || tier.name === "Melon") {
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, r - 1, 0, Math.PI * 2);
    ctx.clip();
    ctx.strokeStyle = tier.name === "Watermelon" ? "rgba(5, 46, 22, 0.38)" : "rgba(255, 255, 255, 0.22)";
    ctx.lineWidth = Math.max(3, r * 0.11);
    for (let sx = -0.65; sx <= 0.65; sx += 0.33) {
      ctx.beginPath();
      ctx.moveTo(x + sx * r, y - r);
      ctx.quadraticCurveTo(x + sx * r * 1.15 + 6, y, x + sx * r, y + r);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Citrus/Berry speckles
  if (tier.name === "Berry" || tier.name === "Orange") {
    ctx.fillStyle = tier.name === "Berry" ? "rgba(254, 240, 138, 0.5)" : "rgba(154, 52, 18, 0.16)";
    for (let i = 0; i < 6; i++) {
      const a = i * 1.05 + 0.4;
      const dist = r * 0.52;
      ctx.beginPath();
      ctx.arc(x + Math.cos(a) * dist, y + Math.sin(a) * dist, Math.max(1.2, r * 0.05), 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Outer outline for crisp mobile readability
  ctx.strokeStyle = tier.rim;
  ctx.lineWidth = Math.max(2, Math.min(3.5, r * 0.08));
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();

  // Cute stem & leaf cap on top for orchard charm (tier 0, 1, 4, 5, 6, 8)
  if (r >= 16) {
    ctx.strokeStyle = "#78350F";
    ctx.lineWidth = Math.max(2, r * 0.08);
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x, y - r + 2);
    ctx.quadraticCurveTo(x + r * 0.12, y - r - r * 0.22, x + r * 0.24, y - r - r * 0.14);
    ctx.stroke();

    if (r >= 22) {
      ctx.fillStyle = "#22C55E";
      ctx.beginPath();
      ctx.ellipse(x - r * 0.16, y - r - r * 0.06, r * 0.18, r * 0.09, -0.45, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Top-left glossy curved catchlight bean
  ctx.fillStyle = "rgba(255, 255, 255, 0.48)";
  ctx.beginPath();
  ctx.ellipse(x - r * 0.34, y - r * 0.36, r * 0.24, r * 0.13, -0.6, 0, Math.PI * 2);
  ctx.fill();

  // Expressive kawaii face (eye catchlights + rosy cheeks + smile)
  const eyeSep = Math.max(4.5, r * 0.24);
  const eyeR = Math.max(2.1, r * 0.08);
  const eyeY = y + r * 0.04;
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.arc(x - eyeSep, eyeY, eyeR, 0, Math.PI * 2);
  ctx.arc(x + eyeSep, eyeY, eyeR, 0, Math.PI * 2);
  ctx.fill();
  // Sparkle inside each eye
  if (eyeR >= 2.2) {
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(x - eyeSep - eyeR * 0.28, eyeY - eyeR * 0.28, eyeR * 0.35, 0, Math.PI * 2);
    ctx.arc(x + eyeSep - eyeR * 0.28, eyeY - eyeR * 0.28, eyeR * 0.35, 0, Math.PI * 2);
    ctx.fill();
  }
  if (r >= 24) {
    ctx.fillStyle = "rgba(244, 63, 94, 0.35)";
    ctx.beginPath();
    ctx.ellipse(x - eyeSep * 1.45, eyeY + eyeR * 1.4, eyeR * 1.1, eyeR * 0.65, 0, 0, Math.PI * 2);
    ctx.ellipse(x + eyeSep * 1.45, eyeY + eyeR * 1.4, eyeR * 1.1, eyeR * 0.65, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#0F172A";
    ctx.lineWidth = Math.max(1.5, r * 0.04);
    ctx.beginPath();
    ctx.arc(x, eyeY + eyeR * 0.8, eyeR * 1.1, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  }

  ctx.restore();
}

export function renderFruitMerge(ctx, s) {
  const W = 420;
  const H = 580;

  // Depth Plane 1: Sunlit orchard café window backdrop
  const bg = ctx.createLinearGradient(0, 0, W * 0.4, H);
  bg.addColorStop(0, "#FEF3C7");
  bg.addColorStop(0.45, "#FFFBEB");
  bg.addColorStop(1, "#FDE68A");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Soft sunlit rolling orchard silhouettes behind the jar
  ctx.fillStyle = "rgba(132, 204, 22, 0.14)";
  ctx.beginPath();
  ctx.moveTo(0, 420);
  ctx.quadraticCurveTo(110, 355, 230, 405);
  ctx.quadraticCurveTo(335, 345, W, 395);
  ctx.lineTo(W, H);
  ctx.lineTo(0, H);
  ctx.closePath();
  ctx.fill();

  // Warm diagonal top-left sunbeams
  ctx.save();
  const beamG = ctx.createLinearGradient(0, 0, 260, 420);
  beamG.addColorStop(0, "rgba(255, 255, 255, 0.55)");
  beamG.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = beamG;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(190, 0);
  ctx.lineTo(350, 480);
  ctx.lineTo(80, 480);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Warm café oak table counter under the jar + rich cast contact shadow
  const wood = ctx.createLinearGradient(0, 548, 0, H);
  wood.addColorStop(0, "#D97706");
  wood.addColorStop(0.25, "#B45309");
  wood.addColorStop(1, "#78350F");
  ctx.fillStyle = wood;
  ctx.fillRect(0, 548, W, H - 548);
  ctx.fillStyle = "rgba(254, 243, 199, 0.45)";
  ctx.fillRect(0, 548, W, 3);
  drawContactShadow(ctx, 214, 560, 192, 14, 0.42);

  // Depth Plane 2: Frosted glass fruit jar body (x:34..386, y:128..556)
  const jarInner = ctx.createLinearGradient(34, 128, 386, 556);
  jarInner.addColorStop(0, "rgba(255, 255, 255, 0.72)");
  jarInner.addColorStop(0.55, "rgba(254, 243, 199, 0.66)");
  jarInner.addColorStop(1, "rgba(253, 230, 138, 0.85)");
  ctx.fillStyle = jarInner;
  ctx.beginPath();
  ctx.roundRect(34, 126, 352, 430, [6, 6, 18, 18]);
  ctx.fill();

  // Soft interior glass wall shadows
  ctx.fillStyle = "rgba(217, 119, 6, 0.12)";
  ctx.fillRect(34, 128, 16, 426);
  ctx.fillRect(374, 128, 12, 426);

  // Danger spill line (glows softly red if warning p > 0.2)
  ctx.save();
  ctx.strokeStyle = s.danger > 0.2 ? "#EF4444" : "rgba(220, 38, 38, 0.34)";
  ctx.lineWidth = s.danger > 0.2 ? 3 : 2;
  ctx.setLineDash([8, 6]);
  ctx.beginPath();
  ctx.moveTo(38, 128);
  ctx.lineTo(382, 128);
  ctx.stroke();
  ctx.restore();

  // Drop guide beam (subtle frosted plumb line + shadow disc)
  const beamDrop = ctx.createLinearGradient(s.dropX, 82, s.dropX, 550);
  beamDrop.addColorStop(0, "rgba(100, 116, 139, 0.45)");
  beamDrop.addColorStop(1, "rgba(100, 116, 139, 0.08)");
  ctx.strokeStyle = beamDrop;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(s.dropX, 82);
  ctx.lineTo(s.dropX, 550);
  ctx.stroke();

  // Held fruit ready to drop
  if (s.cooldown <= 0.1) {
    drawContactShadow(ctx, s.dropX, 114, s.tiers[s.tier].r * 0.72, 4, 0.16);
    drawStyledFruit(ctx, s.dropX, 74, s.tier, s.tiers[s.tier]);
  }

  // Polished wooden/glass NEXT badge top right
  drawContactShadow(ctx, 378, 69, 26, 5, 0.2);
  const nextCard = ctx.createLinearGradient(346, 12, 346, 68);
  nextCard.addColorStop(0, "#FFFBEB");
  nextCard.addColorStop(1, "#FDE68A");
  ctx.fillStyle = nextCard;
  ctx.beginPath();
  ctx.roundRect(344, 10, 66, 58, 14);
  ctx.fill();
  ctx.strokeStyle = "#D97706";
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.fillStyle = "#92400E";
  ctx.font = '800 10px "JetBrains Mono", monospace';
  ctx.textAlign = "center";
  ctx.fillText("NEXT", 377, 23);
  drawStyledFruit(ctx, 377, 46, s.nextTier, { ...s.tiers[s.nextTier], r: 14 });

  // Grounded contact shadows under fruits + dropped fruits
  for (const fr of s.fruits) {
    const r = s.tiers[fr.tier].r;
    drawContactShadow(ctx, fr.x + 2, fr.y + r * 0.86, r * 0.88, r * 0.34, 0.25);
  }
  for (const fr of s.fruits) {
    drawStyledFruit(ctx, fr.x, fr.y, fr.tier, s.tiers[fr.tier]);
  }

  // Juicy merge splash rings
  for (const pop of s.pops) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, pop.life * 3);
    ctx.strokeStyle = pop.color;
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.arc(pop.x, pop.y, pop.r * (1.5 - pop.life), 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // Depth Plane 3: Foreground crystal jar walls, thick bottom glass base & top specular streak
  ctx.save();
  // Diagonal glass shine streak
  const streak = ctx.createLinearGradient(52, 140, 145, 530);
  streak.addColorStop(0, "rgba(255, 255, 255, 0.22)");
  streak.addColorStop(1, "rgba(255, 255, 255, 0.02)");
  ctx.fillStyle = streak;
  ctx.beginPath();
  ctx.roundRect(44, 142, 14, 392, 7);
  ctx.fill();

  // Jar rim U-border with amber-glass highlight + crisp dark rim edge
  ctx.strokeStyle = "#B45309";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(34, 128);
  ctx.lineTo(34, 540);
  ctx.quadraticCurveTo(34, 556, 50, 556);
  ctx.lineTo(370, 556);
  ctx.quadraticCurveTo(386, 556, 386, 540);
  ctx.lineTo(386, 128);
  ctx.stroke();

  ctx.strokeStyle = "rgba(255, 255, 255, 0.65)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
}

// ============================================================================
// 3. CLASSICS DECK — #23 STAR INVADERS (scanline-free lit pixel-art glow-up)
// ============================================================================
const ALIEN_SPRITES = [
  // Row 0: Squid (8x8)
  [
    [
      "...XX...",
      "..XXXX..",
      ".XXXXXX.",
      "XX.XX.XX",
      "XXXXXXXX",
      "..X..X..",
      ".X.XX.X.",
      "X.X..X.X",
    ],
    [
      "...XX...",
      "..XXXX..",
      ".XXXXXX.",
      "XX.XX.XX",
      "XXXXXXXX",
      ".X.XX.X.",
      "X......X",
      ".X....X.",
    ],
  ],
  // Row 1: Crab (11x8)
  [
    [
      "..X.....X..",
      "...X...X...",
      "..XXXXXXX..",
      ".XX.XXX.XX.",
      "XXXXXXXXXXX",
      "X.XXXXXXX.X",
      "X.X.....X.X",
      "...XX.XX...",
    ],
    [
      "..X.....X..",
      "X..X...X..X",
      "X.XXXXXXX.X",
      "XXX.XXX.XXX",
      "XXXXXXXXXXX",
      ".XXXXXXXXX.",
      "..X.....X..",
      ".X.......X.",
    ],
  ],
  // Row 2: Octopus (12x8)
  [
    [
      "....XXXX....",
      ".XXXXXXXXXX.",
      "XXXXXXXXXXXX",
      "XXX..XX..XXX",
      "XXXXXXXXXXXX",
      "...XX..XX...",
      "..XX.XX.XX..",
      "XX........XX",
    ],
    [
      "....XXXX....",
      ".XXXXXXXXXX.",
      "XXXXXXXXXXXX",
      "XXX..XX..XXX",
      "XXXXXXXXXXXX",
      "..XXX..XXX..",
      ".XX..XX..XX.",
      "..XX....XX..",
    ],
  ],
];

function drawPixelMatrix(ctx, rows, cx, cy, px, lightC, baseC, darkC) {
  const h = rows.length;
  const w = rows[0].length;
  const ox = Math.round(cx - (w * px) / 2);
  const oy = Math.round(cy - (h * px) / 2);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (rows[y][x] !== "X") continue;
      const topEmpty = y === 0 || rows[y - 1][x] !== "X";
      const leftEmpty = x === 0 || rows[y][x - 1] !== "X";
      const botEmpty = y === h - 1 || rows[y + 1][x] !== "X";
      const rightEmpty = x === w - 1 || rows[y][x + 1] !== "X";
      ctx.fillStyle = topEmpty || leftEmpty ? lightC : botEmpty || rightEmpty ? darkC : baseC;
      ctx.fillRect(ox + x * px, oy + y * px, px, px);
    }
  }
}

export function renderStarInvaders(ctx, s) {
  const W = 500;
  const H = 560;
  const t = s.time || 0;
  const frame = Math.floor(t * 2.6) % 2;

  // Depth Plane 1: Crisp deep-space obsidian trench + distant nebula ribbon + parallax pixel stars
  const space = ctx.createLinearGradient(0, 0, 0, H);
  space.addColorStop(0, "#040712");
  space.addColorStop(0.55, "#081024");
  space.addColorStop(1, "#0B1633");
  ctx.fillStyle = space;
  ctx.fillRect(0, 0, W, H);

  // Subtle nebula horizon bloom
  const neb = ctx.createRadialGradient(W * 0.25, H * 0.35, 20, W * 0.35, H * 0.45, 280);
  neb.addColorStop(0, "rgba(168, 85, 247, 0.14)");
  neb.addColorStop(0.5, "rgba(56, 189, 248, 0.08)");
  neb.addColorStop(1, "rgba(4, 7, 18, 0)");
  ctx.fillStyle = neb;
  ctx.fillRect(0, 0, W, H);

  // Clean twinkling pixel starfield (NO scanlines!)
  for (let i = 0; i < 64; i++) {
    const sx = ((i * 197 + 43) % (W - 12)) + 6;
    const sy = (((i * 311 + 19 + Math.floor(t * (i % 3 === 0 ? 12 : 5))) % (H - 56)) + 8);
    const twinkle = 0.28 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.5 + i));
    ctx.fillStyle = i % 5 === 0 ? `rgba(56, 189, 248, ${twinkle})` : `rgba(226, 232, 240, ${twinkle})`;
    const sz = i % 7 === 0 ? 2 : 1.5;
    ctx.fillRect(sx, sy, sz, sz);
  }

  // Depth Plane 2: Subtle cyber defense deck baseline + perimeter cabinet accent
  const deckGrad = ctx.createLinearGradient(0, 526, 0, H);
  deckGrad.addColorStop(0, "rgba(30, 58, 138, 0.5)");
  deckGrad.addColorStop(1, "#050814");
  ctx.fillStyle = deckGrad;
  ctx.fillRect(0, 528, W, H - 528);
  ctx.fillStyle = "rgba(56, 189, 248, 0.65)";
  ctx.fillRect(10, 528, W - 20, 2);

  // Command UFO with glowing neon red aura & pixel dome lights
  if (s.ufo) {
    const ux = s.ufo.x;
    const uy = 36;
    const glow = ctx.createRadialGradient(ux, uy, 4, ux, uy, 32);
    glow.addColorStop(0, "rgba(239, 68, 68, 0.45)");
    glow.addColorStop(1, "rgba(239, 68, 68, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(ux, uy, 32, 0, Math.PI * 2);
    ctx.fill();

    const ufoSprite = [
      ".....XXXXXX.....",
      "...XXXXXXXXXX...",
      "..XXXXXXXXXXXX..",
      ".XX.XX.XX.XX.XX.",
      "XXXXXXXXXXXXXXXX",
      "..XXX..XX..XXX..",
      "...X........X...",
    ];
    drawPixelMatrix(ctx, ufoSprite, ux, uy, 2.5, "#FCA5A5", "#EF4444", "#991B1B");
    // Blinking gold dome lights
    for (let lx = -12; lx <= 12; lx += 8) {
      ctx.fillStyle = (Math.floor(t * 8 + lx) % 2 === 0) ? "#FACC15" : "#38BDF8";
      ctx.fillRect(ux + lx - 1, uy - 1, 3, 3);
    }
  }

  // Row color palettes (light bevel, main fill, shadow edge, glow)
  const rowCols = [
    ["#F9A8D4", "#EC4899", "#9D174D", "rgba(236, 72, 153, 0.26)"],
    ["#D8B4FE", "#A855F7", "#6B21A8", "rgba(168, 85, 247, 0.24)"],
    ["#BAE6FD", "#38BDF8", "#0369A1", "rgba(56, 189, 248, 0.24)"],
    ["#86EFAC", "#22C55E", "#15803D", "rgba(34, 197, 94, 0.24)"],
  ];

  // Crisply shaded animated pixel-art invaders
  for (const al of s.aliens) {
    if (!al.alive) continue;
    const c = rowCols[al.row % rowCols.length];
    const spriteSet = al.row === 0 ? ALIEN_SPRITES[0] : al.row <= 2 ? ALIEN_SPRITES[1] : ALIEN_SPRITES[2];
    const rows = spriteSet[frame];

    // Soft phosphor glow halo behind each invader
    const halo = ctx.createRadialGradient(al.x, al.y, 2, al.x, al.y, 21);
    halo.addColorStop(0, c[3]);
    halo.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(al.x, al.y, 21, 0, Math.PI * 2);
    ctx.fill();

    drawPixelMatrix(ctx, rows, al.x, al.y, 2.5, c[0], c[1], c[2]);

    // Glowing dark visor eyes
    ctx.fillStyle = "#040712";
    ctx.fillRect(al.x - 6, al.y - 3, 3, 3);
    ctx.fillRect(al.x + 3, al.y - 3, 3, 3);
  }

  // Pixel Shield Bunkers rendered as stepped 16x7 pixel fortress arches matching invader aesthetic
  const BUNKER_MASK = [
    "..XXXXXXXXXXXX..",
    ".XXXXXXXXXXXXXX.",
    "XXXXXXXXXXXXXXXX",
    "XXXXXXXXXXXXXXXX",
    "XXXXX......XXXXX",
    "XXXX........XXXX",
    "XXXX........XXXX",
  ];
  for (const bk of s.bunkers) {
    if (bk.hp <= 0) continue;
    const dmgRatio = bk.hp / 8;
    drawContactShadow(ctx, bk.x, bk.y + 18, 28, 6, 0.35);

    ctx.save();
    ctx.globalAlpha = 0.45 + dmgRatio * 0.55;
    const px = 3.1;
    const ox = Math.round(bk.x - (16 * px) / 2);
    const oy = Math.round(bk.y - (7 * px) / 2);
    const eroded = Math.max(0, 8 - bk.hp) * 4;
    for (let py = 0; py < 7; py++) {
      for (let qx = 0; qx < 16; qx++) {
        if (BUNKER_MASK[py][qx] !== "X") continue;
        // Deterministic pixel erosion notches when hit
        const chipHash = ((qx * 17 + py * 31) % 32);
        if (eroded > 0 && chipHash < eroded) continue;
        const topE = py === 0 || BUNKER_MASK[py - 1][qx] !== "X";
        const botE = py === 6 || BUNKER_MASK[py + 1][qx] !== "X";
        ctx.fillStyle = topE ? "#86EFAC" : botE ? "#15803D" : "#22C55E";
        ctx.fillRect(ox + qx * px, oy + py * px, px + 0.2, px + 0.2);
      }
    }
    ctx.restore();
  }

  // Player Starfighter Cannon (pixel matrix + thruster + deck shadow)
  drawContactShadow(ctx, s.px, 530, 26, 5, 0.45);
  const shipGlow = ctx.createRadialGradient(s.px, 518, 3, s.px, 518, 30);
  shipGlow.addColorStop(0, "rgba(56, 189, 248, 0.35)");
  shipGlow.addColorStop(1, "rgba(56, 189, 248, 0)");
  ctx.fillStyle = shipGlow;
  ctx.beginPath();
  ctx.arc(s.px, 518, 30, 0, Math.PI * 2);
  ctx.fill();

  const playerShip = [
    "......XX......",
    ".....XXXX.....",
    ".....XXXX.....",
    "..XXXXXXXXXX..",
    ".XXXXXXXXXXXX.",
    "XXXXXXXXXXXXXX",
    "XXXXXXXXXXXXXX",
    "XXXX..XX..XXXX",
  ];
  drawPixelMatrix(ctx, playerShip, s.px, 516, 2.8, "#E0F2FE", "#38BDF8", "#0369A1");
  // Cockpit visor highlight
  ctx.fillStyle = "#FEF08A";
  ctx.fillRect(s.px - 2, 510, 4, 4);
  // Thruster exhaust flicker
  ctx.fillStyle = frame === 0 ? "#FACC15" : "#F97316";
  ctx.fillRect(s.px - 9, 527, 4, 4);
  ctx.fillRect(s.px + 5, 527, 4, 4);

  // Luminous Plasma Bolts
  for (const bl of s.bullets) {
    const col = bl.fromPlayer ? "#FACC15" : "#F43F5E";
    const glowC = bl.fromPlayer ? "rgba(250, 204, 21, 0.55)" : "rgba(244, 63, 94, 0.55)";
    const bg = ctx.createRadialGradient(bl.x, bl.y, 1, bl.x, bl.y, 10);
    bg.addColorStop(0, glowC);
    bg.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.arc(bl.x, bl.y, 10, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(bl.x - 1.5, bl.y - 7, 3, 14);
    ctx.fillStyle = col;
    ctx.fillRect(bl.x - 2.5, bl.y - 5, 5, 10);
  }

  // Crisp Mini Starfighter Life Icons bottom-left
  for (let i = 0; i < s.lives; i++) {
    drawPixelMatrix(
      ctx,
      ["...XX...", ".XXXXXX.", "XXXXXXXX"],
      24 + i * 28,
      544,
      2,
      "#E0F2FE",
      "#38BDF8",
      "#0369A1"
    );
  }

  // Depth Plane 3: Subtle arcade monitor bezel inner frame
  drawEdgeVignette(ctx, W, H, 0.28);
  ctx.strokeStyle = "rgba(56, 189, 248, 0.25)";
  ctx.lineWidth = 2;
  ctx.strokeRect(4, 4, W - 8, H - 8);
}

// ============================================================================
// 4. MICRO-SPORTS DECK — #42 PENALTY KICK (floodlit night stadium drama)
// ============================================================================
export function renderPenaltyKick(ctx, s) {
  const W = 560;
  const H = 400;
  const t = s.time || 0;

  // Depth Plane 1: Dramatic floodlit stadium twilight sky
  const sky = ctx.createLinearGradient(0, 0, 0, 222);
  sky.addColorStop(0, "#071024");
  sky.addColorStop(0.55, "#0F224A");
  sky.addColorStop(1, "#1D4ED8");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 222);

  // Twin Stadium Floodlight Towers left & right + diagonal light cones + lens halo
  for (const tx of [74, 486]) {
    ctx.fillStyle = "#334155";
    ctx.fillRect(tx - 3, 46, 6, 95);
    const lampHalo = ctx.createRadialGradient(tx, 38, 4, tx, 38, 42);
    lampHalo.addColorStop(0, "rgba(254, 249, 195, 0.55)");
    lampHalo.addColorStop(1, "rgba(254, 249, 195, 0)");
    ctx.fillStyle = lampHalo;
    ctx.beginPath();
    ctx.arc(tx, 38, 42, 0, Math.PI * 2);
    ctx.fill();
    // Floodlight lamp bank
    ctx.fillStyle = "#0F172A";
    ctx.fillRect(tx - 16, 28, 32, 20);
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 4; c++) {
        ctx.fillStyle = "#FEF9C3";
        ctx.fillRect(tx - 13 + c * 7, 31 + r * 8, 5, 5);
      }
    }
    // Volumetric floodlight beam onto pitch
    const beam = ctx.createRadialGradient(tx, 38, 8, tx > 280 ? 340 : 220, 260, 320);
    beam.addColorStop(0, "rgba(254, 249, 195, 0.24)");
    beam.addColorStop(0.5, "rgba(224, 242, 254, 0.08)");
    beam.addColorStop(1, "rgba(224, 242, 254, 0)");
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(tx - 14, 48);
    ctx.lineTo(tx + 14, 48);
    ctx.lineTo(tx < 280 ? 440 : 560, 340);
    ctx.lineTo(tx < 280 ? 0 : 120, 340);
    ctx.closePath();
    ctx.fill();
  }

  // Depth Plane 2: Tiered stadium grandstand silhouettes + colorful crowd spectators + LED boards
  ctx.fillStyle = "#0B1328";
  ctx.fillRect(0, 124, W, 96);
  ctx.fillStyle = "#162447";
  ctx.fillRect(0, 154, W, 66);

  const crowdColors = ["#FACC15", "#38BDF8", "#F43F5E", "#F8FAFC", "#A855F7"];
  const goalFlash = s.phase === "result" && s.result && s.result.includes("GOAL");
  for (let row = 0; row < 4; row++) {
    for (let cx = 10; cx < W; cx += 13) {
      const bounce = goalFlash ? Math.abs(Math.sin(t * 14 + cx)) * 4 : 0;
      ctx.fillStyle = crowdColors[(cx + row * 7) % crowdColors.length];
      ctx.globalAlpha = 0.65;
      ctx.beginPath();
      ctx.arc(cx + (row % 2) * 6, 134 + row * 14 - bounce, 3.3, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;

  // Perimeter LED boards behind goal line
  ctx.fillStyle = "#090D16";
  ctx.fillRect(0, 200, W, 20);
  const led = ctx.createLinearGradient(0, 200, W, 200);
  led.addColorStop(0, "#1D4ED8");
  led.addColorStop(0.5, "#0EA5E9");
  led.addColorStop(1, "#1D4ED8");
  ctx.fillStyle = led;
  ctx.fillRect(0, 202, W, 16);
  ctx.fillStyle = "rgba(255,255,255,0.6)";
  ctx.font = '800 9px "JetBrains Mono", monospace';
  ctx.textAlign = "center";
  ctx.fillText("TAPCADE STADIUM · PENALTY SHOOTOUT · FLOODLIT FINALS", 280, 213);

  // Play Plane: Perspective striped lush turf pitch (y:220..400)
  const grassGrad = ctx.createLinearGradient(0, 220, 0, H);
  grassGrad.addColorStop(0, "#15803D");
  grassGrad.addColorStop(1, "#166534");
  ctx.fillStyle = grassGrad;
  ctx.fillRect(0, 220, W, 180);

  // Perspective alternating light/dark turf stripes converging toward center horizon
  for (let i = -5; i < 6; i++) {
    if (i % 2 !== 0) continue;
    const xTop0 = 280 + i * 52;
    const xTop1 = xTop0 + 52;
    const xBot0 = 280 + i * 86;
    const xBot1 = xBot0 + 86;
    ctx.fillStyle = "rgba(34, 197, 94, 0.25)";
    ctx.beginPath();
    ctx.moveTo(xTop0, 220);
    ctx.lineTo(xTop1, 220);
    ctx.lineTo(xBot1, H);
    ctx.lineTo(xBot0, H);
    ctx.closePath();
    ctx.fill();
  }

  // Stadium center pitch spotlight pool
  const spotG = ctx.createRadialGradient(280, 275, 20, 280, 290, 260);
  spotG.addColorStop(0, "rgba(187, 247, 208, 0.2)");
  spotG.addColorStop(1, "rgba(21, 128, 61, 0)");
  ctx.fillStyle = spotG;
  ctx.fillRect(0, 220, W, 180);

  // Crisp white chalk pitch lines: goal line, 6-yard box, 18-yard box & penalty spot
  ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 220);
  ctx.lineTo(W, 220);
  ctx.moveTo(165, 220);
  ctx.lineTo(140, 282);
  ctx.lineTo(420, 282);
  ctx.lineTo(395, 220);
  ctx.moveTo(95, 220);
  ctx.lineTo(42, 396);
  ctx.moveTo(465, 220);
  ctx.lineTo(518, 396);
  ctx.stroke();

  // Penalty spot circle at (280, 354)
  ctx.fillStyle = "#F8FAFC";
  ctx.beginPath();
  ctx.ellipse(280, 356, 7, 3.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Goal Net Interior & Back Stanchion Depth (exact frame 130..430, y:82..220)
  ctx.fillStyle = "rgba(15, 23, 42, 0.36)";
  ctx.fillRect(130, 82, 300, 138);
  // Perspective net back wall box
  ctx.strokeStyle = "rgba(226, 232, 240, 0.35)";
  ctx.lineWidth = 1.2;
  for (let x = 138; x <= 424; x += 18) {
    ctx.beginPath();
    ctx.moveTo(x, 82);
    ctx.lineTo(280 + (x - 280) * 0.9, 212);
    ctx.stroke();
  }
  for (let y = 96; y < 220; y += 18) {
    ctx.beginPath();
    ctx.moveTo(130, y);
    ctx.lineTo(430, y);
    ctx.stroke();
  }

  // Cast shadow of goalposts onto turf & net
  ctx.fillStyle = "rgba(7, 11, 24, 0.32)";
  ctx.fillRect(134, 218, 298, 6);

  // 3D-shaded white cylindrical Goalposts & Crossbar
  const drawPost = (x1, y1, x2, y2) => {
    ctx.strokeStyle = "#94A3B8";
    ctx.lineWidth = 9;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x1 + 1.5, y1 + 1.5);
    ctx.lineTo(x2 + 1.5, y2 + 1.5);
    ctx.stroke();

    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 6.5;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  };
  drawPost(130, 220, 130, 82);
  drawPost(430, 220, 430, 82);
  drawPost(130, 82, 430, 82);

  // Chunky Athletic Goalkeeper at exact center x = s.keeperX
  const kx = s.keeperX;
  drawContactShadow(ctx, kx + 3, 218, 24, 6, 0.42);
  ctx.save();
  const lean = s.phase === "flight" ? Math.max(-0.22, Math.min(0.22, (s.targetX - kx) * 0.002)) : 0;
  ctx.translate(kx, 214);
  ctx.rotate(lean);

  // Legs & cleats
  ctx.fillStyle = "#FED7AA";
  ctx.fillRect(-10, -22, 6, 18);
  ctx.fillRect(4, -22, 6, 18);
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.roundRect(-12, -6, 9, 6, 2);
  ctx.roundRect(3, -6, 9, 6, 2);
  ctx.fill();

  // Navy shorts
  ctx.fillStyle = "#1E293B";
  ctx.fillRect(-13, -32, 26, 12);

  // Keeper jersey (lit gold top-left, amber right shadow)
  const jg = ctx.createLinearGradient(-16, -64, 16, -30);
  jg.addColorStop(0, "#FEF08A");
  jg.addColorStop(0.45, "#FACC15");
  jg.addColorStop(1, "#CA8A04");
  ctx.fillStyle = jg;
  ctx.beginPath();
  ctx.roundRect(-17, -64, 34, 34, 7);
  ctx.fill();
  ctx.strokeStyle = "#713F12";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Outstretched padded gloves
  for (const dir of [-1, 1]) {
    ctx.fillStyle = "#CA8A04";
    ctx.beginPath();
    ctx.roundRect(dir < 0 ? -30 : 16, -60, 14, 9, 4);
    ctx.fill();
    ctx.fillStyle = "#F8FAFC";
    ctx.beginPath();
    ctx.arc(dir * 30, -56, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#0F172A";
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }

  // Head + hair + eyes
  const headG = ctx.createRadialGradient(-3, -78, 2, 0, -75, 13);
  headG.addColorStop(0, "#FFEDD5");
  headG.addColorStop(1, "#EA9F6D");
  ctx.fillStyle = headG;
  ctx.beginPath();
  ctx.arc(0, -75, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#7C2D12";
  ctx.lineWidth = 1.6;
  ctx.stroke();
  // Hair cap
  ctx.fillStyle = "#3B2F2F";
  ctx.beginPath();
  ctx.arc(0, -78, 12, Math.PI * 1.05, Math.PI * -0.05);
  ctx.fill();
  ctx.fillStyle = "#0F172A";
  ctx.fillRect(-4, -76, 2.5, 3);
  ctx.fillRect(2, -76, 2.5, 3);
  ctx.restore();

  // Helper: 3D shaded pentagon soccer ball
  const drawSoccerBall = (bx, by, rad, spin = 0) => {
    const bg = ctx.createRadialGradient(bx - rad * 0.35, by - rad * 0.35, rad * 0.1, bx, by, rad);
    bg.addColorStop(0, "#FFFFFF");
    bg.addColorStop(0.65, "#E2E8F0");
    bg.addColorStop(1, "#64748B");
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.arc(bx, by, rad, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#0F172A";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Rotating pentagon patches
    ctx.save();
    ctx.beginPath();
    ctx.arc(bx, by, rad - 1, 0, Math.PI * 2);
    ctx.clip();
    ctx.translate(bx, by);
    ctx.rotate(spin);
    ctx.fillStyle = "#1E293B";
    ctx.beginPath();
    ctx.arc(0, 0, rad * 0.32, 0, Math.PI * 2);
    ctx.fill();
    for (let i = 0; i < 5; i++) {
      const a = (i * Math.PI * 2) / 5;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * rad * 0.78, Math.sin(a) * rad * 0.78, rad * 0.25, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  };

  // Aim mode: resting ball on penalty spot + glowing reticle + curve preview
  if (s.phase === "aim") {
    drawContactShadow(ctx, 283, 366, 15, 5, 0.45);
    drawSoccerBall(280, 354, 14, 0.2);

    // Sleek target reticle
    const glow = ctx.createRadialGradient(s.aimX, s.aimY, 3, s.aimX, s.aimY, 22);
    glow.addColorStop(0, "rgba(250, 204, 21, 0.42)");
    glow.addColorStop(1, "rgba(250, 204, 21, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(s.aimX, s.aimY, 22, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#FACC15";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(s.aimX, s.aimY, 14, 0, Math.PI * 2);
    ctx.moveTo(s.aimX - 20, s.aimY);
    ctx.lineTo(s.aimX + 20, s.aimY);
    ctx.moveTo(s.aimX, s.aimY - 20);
    ctx.lineTo(s.aimX, s.aimY + 20);
    ctx.stroke();
  }

  // Flight mode: projected ground shadow along turf + arcing 3D ball
  if (s.phase === "flight") {
    const e = s.flightT;
    const gx = s.startX + (s.targetX - s.startX) * e;
    const gyGround = s.startY + (222 - s.startY) * e;
    const arc = Math.sin(e * Math.PI) * 95;
    const by = s.startY + (s.targetY - s.startY) * e - arc;
    const rad = Math.max(5.5, 14 * (1 - e * 0.45));

    // Dynamic ground shadow scaling with height
    const sScale = Math.max(0.38, 1 - arc / 150);
    drawContactShadow(ctx, gx + 4, gyGround, rad * 1.4 * sScale, rad * 0.48 * sScale, 0.42 * sScale);

    // Subtle motion trail behind ball
    for (let k = 1; k <= 3; k++) {
      const te = Math.max(0, e - k * 0.045);
      const tx = s.startX + (s.targetX - s.startX) * te;
      const ty = s.startY + (s.targetY - s.startY) * te - Math.sin(te * Math.PI) * 95;
      ctx.fillStyle = `rgba(255, 255, 255, ${0.18 - k * 0.04})`;
      ctx.beginPath();
      ctx.arc(tx, ty, rad * (1 - k * 0.12), 0, Math.PI * 2);
      ctx.fill();
    }
    drawSoccerBall(gx, by, rad, e * 14);
  }

  // Result broadcast banner
  if (s.phase === "result" && s.result) {
    const isGoal = s.result.includes("GOAL");
    drawContactShadow(ctx, 280, 356, 130, 8, 0.4);
    const bg = ctx.createLinearGradient(145, 312, 145, 354);
    bg.addColorStop(0, isGoal ? "#15803D" : "#1E293B");
    bg.addColorStop(1, "#090D16");
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.roundRect(145, 312, 270, 42, 12);
    ctx.fill();
    ctx.strokeStyle = isGoal ? "#4ADE80" : "#FACC15";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.fillStyle = isGoal ? "#FEF08A" : "#F8FAFC";
    ctx.font = '900 17px "JetBrains Mono", monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(s.result, 280, 333);
  }

  // Depth Plane 3: Stadium edge vignette
  drawEdgeVignette(ctx, W, H, 0.24);
}

// ============================================================================
// 5. MICRO-SPORTS DECK — #76 10-PIN BOWLING (warm floodlit neon bowling alley)
// ============================================================================
function drawBowlingPin(ctx, x, y, scale = 1, wobbling = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Soft cast + contact shadow on polished maple wood
  drawContactShadow(ctx, 2.5, 4, 11, 4.5, 0.34);

  if (wobbling) ctx.rotate(0.16);

  // Sculpted 3D bowling pin silhouette (standing upward from base center (0, 2))
  const pinG = ctx.createLinearGradient(-8, -22, 8, 4);
  pinG.addColorStop(0, "#FFFFFF");
  pinG.addColorStop(0.55, "#F1F5F9");
  pinG.addColorStop(1, "#94A3B8");
  ctx.fillStyle = pinG;

  ctx.beginPath();
  ctx.moveTo(-5, 4);
  ctx.bezierCurveTo(-9.5, -2, -8.5, -10, -4.5, -15);
  ctx.bezierCurveTo(-3.2, -17, -4.8, -20.5, -4.5, -22.5);
  ctx.arc(0, -22.5, 4.5, Math.PI, 0);
  ctx.bezierCurveTo(4.8, -20.5, 3.2, -17, 4.5, -15);
  ctx.bezierCurveTo(8.5, -10, 9.5, -2, 5, 4);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "#0F172A";
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Iconic twin crimson collar rings around neck
  ctx.fillStyle = "#EF4444";
  ctx.fillRect(-4.1, -18, 8.2, 1.9);
  ctx.fillRect(-4.3, -15.3, 8.6, 1.9);

  // Top-left studio highlight gleam
  ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
  ctx.beginPath();
  ctx.ellipse(-3, -6, 1.6, 4.5, -0.15, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export function renderBowling(ctx, s) {
  const W = 520;
  const H = 440;

  // Depth Plane 1: Dark cosmic-neon bowling alley hall + backwall pit
  const hall = ctx.createLinearGradient(0, 0, 0, H);
  hall.addColorStop(0, "#090E21");
  hall.addColorStop(0.35, "#151F3D");
  hall.addColorStop(1, "#0F172A");
  ctx.fillStyle = hall;
  ctx.fillRect(0, 0, W, H);

  // Flanking neighboring lanes dimmed in outer wings with glowing side gutters
  ctx.fillStyle = "rgba(30, 41, 59, 0.65)";
  ctx.fillRect(14, 18, 86, 404);
  ctx.fillRect(420, 18, 86, 404);
  for (const lx of [26, 432]) {
    const wg = ctx.createLinearGradient(lx, 26, lx + 62, 414);
    wg.addColorStop(0, "rgba(180, 123, 43, 0.22)");
    wg.addColorStop(1, "rgba(217, 155, 67, 0.14)");
    ctx.fillStyle = wg;
    ctx.fillRect(lx, 26, 62, 388);
    ctx.fillStyle = "rgba(250, 204, 21, 0.16)";
    for (let r = 0; r < 3; r++) {
      ctx.fillRect(lx + 14 + r * 14, 26, 1, 388);
    }
  }

  // Overhead neon alley pit masking hood (top backwall y=0..22 so pins below have generous headroom)
  ctx.fillStyle = "#080D1B";
  ctx.fillRect(108, 0, 304, 22);
  ctx.strokeStyle = "#29E6FF";
  ctx.lineWidth = 1.8;
  ctx.strokeRect(114, 2, 292, 18);
  ctx.fillStyle = "#FACC15";
  ctx.font = '800 10px "JetBrains Mono", monospace';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("STRIKE ZONE · LANE 07", 260, 11);

  // Deep dark concave gutters with brushed steel edge bumpers (110..130, 390..410)
  for (const gx of [110, 390]) {
    const gg = ctx.createLinearGradient(gx, 0, gx + 20, 0);
    gg.addColorStop(0, "#050814");
    gg.addColorStop(0.5, "#1E293B");
    gg.addColorStop(1, "#090D16");
    ctx.fillStyle = gg;
    ctx.fillRect(gx, 28, 20, 394);
    ctx.fillStyle = "#64748B";
    ctx.fillRect(gx === 110 ? 110 : 408, 28, 2, 394);
  }

  // Depth Plane 2: Rich lacquered honey-maple wood lane planks (x:130..390, y:28..422)
  const wood = ctx.createLinearGradient(130, 28, 390, 422);
  wood.addColorStop(0, "#D99B43");
  wood.addColorStop(0.35, "#FCD38D");
  wood.addColorStop(0.7, "#F5B85B");
  wood.addColorStop(1, "#B47B2B");
  ctx.fillStyle = wood;
  ctx.fillRect(130, 28, 260, 394);

  // Perspective plank joints & alternating board tones
  for (let i = 0; i < 12; i++) {
    const x0 = 130 + (i * 260) / 12;
    const bw = 260 / 12;
    ctx.fillStyle = i % 2 === 0 ? "rgba(146, 64, 14, 0.08)" : "rgba(255, 251, 235, 0.08)";
    ctx.fillRect(x0, 28, bw, 394);
    ctx.fillStyle = "rgba(120, 53, 15, 0.16)";
    ctx.fillRect(x0, 28, 1, 394);
  }

  // Overhead warm lane oil reflection streak down middle
  const shine = ctx.createRadialGradient(240, 220, 12, 260, 240, 160);
  shine.addColorStop(0, "rgba(255, 255, 255, 0.28)");
  shine.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = shine;
  ctx.fillRect(130, 28, 260, 394);

  // Pin deck dark contrast backdrop behind pins (y:28..146) + foul line
  ctx.fillStyle = "rgba(15, 23, 42, 0.14)";
  ctx.fillRect(130, 28, 260, 118);

  // Foul line + inlaid dark approach dots + guide chevrons
  ctx.fillStyle = "#0F172A";
  ctx.fillRect(130, 362, 260, 3);
  for (let i = -3; i <= 3; i++) {
    const ax = 260 + i * 26;
    const ay = 278 - (3 - Math.abs(i)) * 7;
    ctx.fillStyle = "rgba(120, 53, 15, 0.52)";
    ctx.beginPath();
    ctx.moveTo(ax, ay - 6);
    ctx.lineTo(ax - 5, ay + 4);
    ctx.lineTo(ax + 5, ay + 4);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.arc(ax, 344, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Sort pins back-to-front by Y so overlapping pins layer cleanly below neon sign!
  const pins = s.items.slice(1).filter((p) => p.active).sort((a, b) => a.y - b.y);
  for (const pin of pins) {
    const moving = Math.hypot(pin.vx, pin.vy) > 6;
    drawBowlingPin(ctx, pin.x, pin.y, 0.85, moving);
  }

  // Aim reticle & hook indicator
  const ball = s.items[0];
  if (s.phase === "aim" && ball && ball.active) {
    const len = 55 + s.power * 95;
    const tx = ball.x + Math.cos(s.aimAngle) * len;
    const ty = ball.y + Math.sin(s.aimAngle) * len;
    ctx.save();
    ctx.strokeStyle = "rgba(14, 165, 233, 0.8)";
    ctx.setLineDash([7, 5]);
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(ball.x, ball.y);
    ctx.quadraticCurveTo(ball.x + s.hook * 28, (ball.y + ty) * 0.5, tx, ty);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "#38BDF8";
    ctx.beginPath();
    ctx.arc(tx, ty, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Bowling ball with grounded drop shadow, marbled metallic shine & finger holes
  if (ball && ball.active) {
    drawContactShadow(ctx, ball.x + 3.5, ball.y + 5.5, ball.r * 1.08, ball.r * 0.55, 0.45);
    const bg = ctx.createRadialGradient(
      ball.x - ball.r * 0.35,
      ball.y - ball.r * 0.35,
      ball.r * 0.1,
      ball.x,
      ball.y,
      ball.r
    );
    bg.addColorStop(0, "#93C5FD");
    bg.addColorStop(0.45, "#2563EB");
    bg.addColorStop(1, "#172554");
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#0F172A";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Specular highlight & finger holes rotating with motion
    ctx.fillStyle = "rgba(255, 255, 255, 0.55)";
    ctx.beginPath();
    ctx.ellipse(ball.x - ball.r * 0.32, ball.y - ball.r * 0.34, ball.r * 0.24, ball.r * 0.13, -0.5, 0, Math.PI * 2);
    ctx.fill();

    const rollAng = (ball.y * 0.08 + ball.x * 0.04);
    ctx.fillStyle = "#0F172A";
    for (const [dx, dy] of [
      [-3, -3],
      [3, -4],
      [0, 3],
    ]) {
      const rx = dx * Math.cos(rollAng) - dy * Math.sin(rollAng);
      const ry = dx * Math.sin(rollAng) + dy * Math.cos(rollAng);
      ctx.beginPath();
      ctx.arc(ball.x + rx, ball.y + ry, 1.9, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Depth Plane 3: Bottom alley apron + edge vignette + broadcast result banner
  drawEdgeVignette(ctx, W, H, 0.28);

  if (s.phase === "pause" && s.result) {
    drawContactShadow(ctx, 260, 244, 136, 8, 0.45);
    const isStrike = s.result.includes("STRIKE");
    const rbg = ctx.createLinearGradient(135, 198, 135, 242);
    rbg.addColorStop(0, isStrike ? "#1E3A8A" : "#1E293B");
    rbg.addColorStop(1, "#090D16");
    ctx.fillStyle = rbg;
    ctx.beginPath();
    ctx.roundRect(130, 198, 260, 44, 12);
    ctx.fill();
    ctx.strokeStyle = isStrike ? "#FACC15" : "#38BDF8";
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.fillStyle = "#FACC15";
    ctx.font = '900 17px "JetBrains Mono", monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(s.result, 260, 220);
  }
}

// ============================================================================
// 6. ARCHETYPE DECK — #96 ARCADE PINBALL (lacquered glowing cabinet + chrome)
// ============================================================================
export function renderPinball(ctx, s) {
  const W = 440;
  const H = 560;
  const t = s.time || 0;

  // Depth Plane 1: Recessed indigo lacquered wooden cabinet + starburst underglass art
  const cab = ctx.createLinearGradient(0, 0, W, H);
  cab.addColorStop(0, "#0B1124");
  cab.addColorStop(0.5, "#111A36");
  cab.addColorStop(1, "#070B18");
  ctx.fillStyle = cab;
  ctx.fillRect(0, 0, W, H);

  // Etched playfield geometric art & radiating amber/cyan bonus lanes under the clearcoat
  ctx.save();
  ctx.translate(220, 270);
  for (let i = 0; i < 12; i++) {
    ctx.rotate((Math.PI * 2) / 12);
    ctx.fillStyle = i % 2 === 0 ? "rgba(56, 189, 248, 0.04)" : "rgba(244, 63, 94, 0.035)";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-22, -240);
    ctx.lineTo(22, -240);
    ctx.closePath();
    ctx.fill();
  }
  ctx.strokeStyle = "rgba(250, 204, 21, 0.14)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, -85, 86, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 80, 62, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Illuminated playfield bonus chevrons pointing toward upper bumpers
  for (let i = 0; i < 3; i++) {
    const pulse = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(t * 5 - i * 1.2));
    const cy = 395 - i * 32;
    ctx.fillStyle = `rgba(250, 204, 21, ${pulse})`;
    ctx.beginPath();
    ctx.moveTo(220, cy - 11);
    ctx.lineTo(205, cy + 5);
    ctx.lineTo(235, cy + 5);
    ctx.closePath();
    ctx.fill();
  }

  // Depth Plane 2: Drop Targets with recessed light-bloom pools
  for (const tg of s.targets) {
    const color = tg.lit ? "#22C55E" : "#F59E0B";
    const glow = ctx.createRadialGradient(
      tg.x + tg.w / 2,
      tg.y + tg.h / 2,
      2,
      tg.x + tg.w / 2,
      tg.y + tg.h / 2,
      26
    );
    glow.addColorStop(0, tg.lit ? "rgba(34, 197, 94, 0.45)" : "rgba(245, 158, 11, 0.28)");
    glow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(tg.x + tg.w / 2, tg.y + tg.h / 2, 26, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "rgba(5, 8, 22, 0.65)";
    ctx.fillRect(tg.x + 3, tg.y + 3, tg.w, tg.h);

    const barG = ctx.createLinearGradient(tg.x, tg.y, tg.x + tg.w, tg.y + tg.h);
    barG.addColorStop(0, mixHex(color, "#FFFFFF", 0.55));
    barG.addColorStop(0.6, color);
    barG.addColorStop(1, mixHex(color, "#000000", 0.4));
    ctx.fillStyle = barG;
    ctx.beginPath();
    ctx.roundRect(tg.x, tg.y, tg.w, tg.h, 4);
    ctx.fill();
    ctx.strokeStyle = "#0F172A";
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  // Steel guide rails with cast floor shadows & chrome highlights
  ctx.lineCap = "round";
  for (const w of s.walls) {
    // Drop shadow onto deck
    ctx.strokeStyle = "rgba(5, 8, 20, 0.58)";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(w.x1 + 3, w.y1 + 5);
    ctx.lineTo(w.x2 + 3, w.y2 + 5);
    ctx.stroke();

    // Brushed steel body
    ctx.strokeStyle = "#94A3B8";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(w.x1, w.y1);
    ctx.lineTo(w.x2, w.y2);
    ctx.stroke();

    // Top-left bright specular rail core
    ctx.strokeStyle = "#F8FAFC";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(w.x1 - 0.8, w.y1 - 0.8);
    ctx.lineTo(w.x2 - 0.8, w.y2 - 0.8);
    ctx.stroke();
  }

  // Rail anchor bolts
  for (const [bx, by] of [
    [44, 50],
    [220, 18],
    [396, 50],
    [44, 430],
    [396, 430],
  ]) {
    const bg = ctx.createRadialGradient(bx - 2, by - 2, 1, bx, by, 7);
    bg.addColorStop(0, "#FFFFFF");
    bg.addColorStop(0.6, "#CBD5E1");
    bg.addColorStop(1, "#334155");
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.arc(bx, by, 6.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Lit 3D Pop Bumpers with radial halo + skirt ring + dome catchlight
  for (const bm of s.bumpers) {
    const r = bm.r + (bm.flash > 0 ? 3.5 : 0);
    // Floor light bloom pool
    const glow = ctx.createRadialGradient(bm.x, bm.y, r * 0.4, bm.x, bm.y, r * 2.1);
    glow.addColorStop(0, bm.flash > 0 ? "rgba(255,255,255,0.68)" : `${bm.color}55`);
    glow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(bm.x, bm.y, r * 2.1, 0, Math.PI * 2);
    ctx.fill();

    // Bumper shadow on playfield deck
    drawContactShadow(ctx, bm.x + 4, bm.y + 6, r * 1.1, r * 1.05, 0.5);

    // Chrome skirt base ring
    ctx.fillStyle = "#CBD5E1";
    ctx.beginPath();
    ctx.arc(bm.x, bm.y, r + 2, 0, Math.PI * 2);
    ctx.fill();

    // Domed colored top cap
    const capG = ctx.createRadialGradient(bm.x - r * 0.35, bm.y - r * 0.35, r * 0.1, bm.x, bm.y, r);
    if (bm.flash > 0) {
      capG.addColorStop(0, "#FFFFFF");
      capG.addColorStop(1, bm.color);
    } else {
      capG.addColorStop(0, mixHex(bm.color, "#FFFFFF", 0.6));
      capG.addColorStop(0.55, bm.color);
      capG.addColorStop(1, mixHex(bm.color, "#050814", 0.45));
    }
    ctx.fillStyle = capG;
    ctx.beginPath();
    ctx.arc(bm.x, bm.y, r - 2, 0, Math.PI * 2);
    ctx.fill();

    // Inner ring + star point badge
    ctx.strokeStyle = "rgba(255,255,255,0.65)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(bm.x, bm.y, r * 0.58, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "#FFFFFF";
    ctx.font = '900 11px "JetBrains Mono", monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(`${bm.pts}`, bm.x, bm.y + 0.5);
  }

  // Tapered Rubber Flippers with playfield shadows & steel pivot bolts
  const drawFlipper = (fx, fy, ang) => {
    const ex = fx + Math.cos(ang) * 74;
    const ey = fy + Math.sin(ang) * 74;
    const nx = -Math.sin(ang);
    const ny = Math.cos(ang);

    // Playfield shadow
    ctx.save();
    ctx.fillStyle = "rgba(5, 8, 22, 0.52)";
    ctx.beginPath();
    ctx.moveTo(fx + 3 + nx * 9, fy + 6 + ny * 9);
    ctx.lineTo(ex + 3 + nx * 5.5, ey + 6 + ny * 5.5);
    ctx.lineTo(ex + 3 - nx * 5.5, ey + 6 - ny * 5.5);
    ctx.lineTo(fx + 3 - nx * 9, fy + 6 - ny * 9);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Tapered flipper body (red rubber rim + bright inner highlight bar)
    const fg = ctx.createLinearGradient(fx, fy - 8, ex, ey + 8);
    fg.addColorStop(0, "#FB7185");
    fg.addColorStop(0.5, "#EF4444");
    fg.addColorStop(1, "#991B1B");
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.arc(fx, fy, 9, ang + Math.PI / 2, ang - Math.PI / 2, false);
    ctx.arc(ex, ey, 5.5, ang - Math.PI / 2, ang + Math.PI / 2, false);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#FECACA";
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Inner white ivory flipper core
    ctx.strokeStyle = "#FFF1F2";
    ctx.lineWidth = 4.2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(fx, fy);
    ctx.lineTo(ex, ey);
    ctx.stroke();

    // Brushed steel pivot cap
    const pg = ctx.createRadialGradient(fx - 2, fy - 2, 1, fx, fy, 6.5);
    pg.addColorStop(0, "#FFFFFF");
    pg.addColorStop(1, "#475569");
    ctx.fillStyle = pg;
    ctx.beginPath();
    ctx.arc(fx, fy, 6.2, 0, Math.PI * 2);
    ctx.fill();
  };
  drawFlipper(132, 492, s.leftFlip);
  drawFlipper(308, 492, s.rightFlip);

  // Mirror-Chrome Pinball with motion wake & cast deck shadow
  const ball = s.ball;
  drawContactShadow(ctx, ball.x + 3.5, ball.y + 5.5, ball.r * 1.15, ball.r * 0.9, 0.52);
  const spd = Math.hypot(ball.vx, ball.vy);
  if (spd > 260) {
    for (let k = 1; k <= 3; k++) {
      ctx.fillStyle = `rgba(186, 230, 253, ${0.18 - k * 0.05})`;
      ctx.beginPath();
      ctx.arc(ball.x - (ball.vx * 0.008 * k), ball.y - (ball.vy * 0.008 * k), ball.r * (1 - k * 0.14), 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const ballG = ctx.createRadialGradient(
    ball.x - ball.r * 0.35,
    ball.y - ball.r * 0.38,
    1,
    ball.x,
    ball.y,
    ball.r
  );
  ballG.addColorStop(0, "#FFFFFF");
  ballG.addColorStop(0.35, "#E2E8F0");
  ballG.addColorStop(0.75, "#64748B");
  ballG.addColorStop(1, "#1E293B");
  ctx.fillStyle = ballG;
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#0F172A";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Depth Plane 3: Cabinet glass diagonal specular glare & brushed chrome bezel
  ctx.save();
  const glare = ctx.createLinearGradient(0, 0, W * 0.65, H * 0.55);
  glare.addColorStop(0, "rgba(255, 255, 255, 0.09)");
  glare.addColorStop(0.45, "rgba(255, 255, 255, 0.02)");
  glare.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = glare;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(W * 0.72, 0);
  ctx.lineTo(W * 0.25, H);
  ctx.lineTo(0, H);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  drawEdgeVignette(ctx, W, H, 0.26);

  // Brushed metallic arcade pinball side trim framing cabinet depth
  ctx.strokeStyle = "rgba(148, 163, 184, 0.35)";
  ctx.lineWidth = 5;
  ctx.strokeRect(3, 3, W - 6, H - 6);
  ctx.strokeStyle = "rgba(56, 189, 248, 0.22)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(8, 8, W - 16, H - 16);
}

export * from "./beauty-mobile.js";
export * from "./beauty-retro.js";
export * from "./beauty-sports.js";
export * from "./beauty-archetypes.js";
