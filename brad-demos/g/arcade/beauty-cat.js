// Cat Arcade Visual Beauty Helpers (presentation-only; zero mutations to _vendor/* or game simulation)
// Used by all 31 Cat Arcade titles via `import * as BC from '../arcade/beauty-cat.js';`

export function mixHex(hex, target, t) {
  const s = (hex || "#38BDF8").replace("#", "");
  const u = (target || "#000000").replace("#", "");
  const a = [parseInt(s.slice(0, 2), 16) || 0, parseInt(s.slice(2, 4), 16) || 0, parseInt(s.slice(4, 6), 16) || 0];
  const b = [parseInt(u.slice(0, 2), 16) || 0, parseInt(u.slice(2, 4), 16) || 0, parseInt(u.slice(4, 6), 16) || 0];
  return `rgb(${Math.round(a[0] + (b[0] - a[0]) * t)},${Math.round(a[1] + (b[1] - a[1]) * t)},${Math.round(a[2] + (b[2] - a[2]) * t)})`;
}

export function drawContactShadow(c, x, y, rx, ry, alpha = 0.32) {
  c.save();
  const g = c.createRadialGradient(x, y, Math.max(1, rx * 0.12), x, y, Math.max(2, rx));
  g.addColorStop(0, `rgba(7, 11, 24, ${alpha})`);
  g.addColorStop(0.65, `rgba(7, 11, 24, ${alpha * 0.45})`);
  g.addColorStop(1, "rgba(7, 11, 24, 0)");
  c.fillStyle = g;
  c.translate(x, y);
  c.scale(1, ry / Math.max(1, rx));
  c.beginPath();
  c.arc(0, 0, Math.max(2, rx), 0, Math.PI * 2);
  c.fill();
  c.restore();
}

export function drawSkyBackdrop(c, W, H, t = 0, {
  skyTop = "#1D4ED8",
  skyMid = "#60A5FA",
  skyBot = "#E0F2FE",
  hillFar = "#1E3A8A",
  hillNear = "#15803D",
  sunX = 0.78,
  sunY = 0.16,
  sunCol = "rgba(254, 240, 138, 0.78)",
  cloudCol = "rgba(255, 255, 255, 0.75)",
  horizonY = 0.72,
  clouds = 5,
  stars = 0,
} = {}) {
  c.save();
  const sky = c.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, skyTop);
  sky.addColorStop(0.55, skyMid);
  sky.addColorStop(1, skyBot);
  c.fillStyle = sky;
  c.fillRect(0, 0, W, H);

  if (stars > 0) {
    for (let i = 0; i < stars; i++) {
      const sx = ((i * 197 + 43) % 1000) / 1000 * W;
      const sy = ((i * 313 + 71) % 1000) / 1000 * H * 0.65;
      const r = 1 + (i % 3) * 0.65;
      const tw = 0.45 + 0.55 * Math.sin(t * 2.5 + i * 1.7);
      c.fillStyle = `rgba(255, 255, 255, ${tw.toFixed(2)})`;
      c.beginPath(); c.arc(sx, sy, r, 0, Math.PI * 2); c.fill();
    }
  }

  // Sun / Moon ambient glow
  if (sunCol) {
    const sx = W * sunX, sy = H * sunY;
    const sg = c.createRadialGradient(sx, sy, 6, sx, sy, W * 0.28);
    sg.addColorStop(0, "#FFFFFF");
    sg.addColorStop(0.2, sunCol);
    sg.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = sg;
    c.fillRect(sx - W * 0.3, sy - W * 0.3, W * 0.6, W * 0.6);
  }

  // Drifting Parallax Clouds (Frame-0 alive!)
  c.fillStyle = cloudCol;
  for (let i = 0; i < clouds; i++) {
    const spd = 10 + (i % 3) * 6;
    const cx = ((i * 185 - t * spd) % (W + 180) + (W + 180)) % (W + 180) - 90;
    const cy = H * (0.1 + ((i * 37) % 18) * 0.014);
    const sc = 0.72 + (i % 3) * 0.28;
    c.beginPath();
    c.arc(cx - 28 * sc, cy + 5 * sc, 22 * sc, 0, Math.PI * 2);
    c.arc(cx, cy - 8 * sc, 28 * sc, 0, Math.PI * 2);
    c.arc(cx + 28 * sc, cy + 4 * sc, 21 * sc, 0, Math.PI * 2);
    c.fill();
  }

  const hy = H * horizonY;
  // Distant Silhouette Ridge
  if (hillFar) {
    c.fillStyle = hillFar;
    c.globalAlpha = 0.34;
    c.beginPath();
    c.moveTo(0, H);
    for (let x = 0; x <= W; x += 24) {
      const n = Math.sin(x * 0.011 + 1.2) * 32 + Math.cos(x * 0.023) * 16;
      c.lineTo(x, hy - 36 + n);
    }
    c.lineTo(W, H); c.closePath(); c.fill();
    c.globalAlpha = 1;
  }

  // Near Rolling Hills / Horizon Band
  if (hillNear) {
    c.fillStyle = hillNear;
    c.globalAlpha = 0.52;
    c.beginPath();
    c.moveTo(0, H);
    for (let x = 0; x <= W; x += 24) {
      const n = Math.cos(x * 0.014 + 0.5) * 22 + Math.sin(x * 0.031) * 10;
      c.lineTo(x, hy + 8 + n);
    }
    c.lineTo(W, H); c.closePath(); c.fill();
    c.globalAlpha = 1;
  }
  c.restore();
}

export function drawArenaFloor(c, W, H, t = 0, {
  topCol = "#16A34A",
  botCol = "#14532D",
  gridCol = "rgba(255, 255, 255, 0.08)",
  step = 48,
  camX = 0,
  camY = 0,
  vignette = 0.25,
} = {}) {
  c.save();
  const bg = c.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, topCol);
  bg.addColorStop(1, botCol);
  c.fillStyle = bg;
  c.fillRect(0, 0, W, H);

  if (gridCol && step > 0) {
    c.strokeStyle = gridCol;
    c.lineWidth = 1.5;
    const ox = -((camX % step + step) % step);
    const oy = -((camY % step + step) % step);
    c.beginPath();
    for (let x = ox; x < W; x += step) { c.moveTo(x, 0); c.lineTo(x, H); }
    for (let y = oy; y < H; y += step) { c.moveTo(0, y); c.lineTo(W, y); }
    c.stroke();
  }
  if (vignette > 0) drawVignette(c, W, H, vignette);
  c.restore();
}

export function drawLitBlock(c, x, y, w, h, color, {
  radius = 8,
  border = "#0F172A",
  lw = 2.5,
  gloss = true,
  shadowY = 5,
} = {}) {
  c.save();
  if (shadowY > 0) {
    c.fillStyle = "rgba(7, 11, 24, 0.28)";
    c.beginPath(); c.roundRect(x + 1, y + shadowY, w, h, radius); c.fill();
  }
  const g = c.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, mixHex(color, "#FFFFFF", 0.22));
  g.addColorStop(0.55, color);
  g.addColorStop(1, mixHex(color, "#090D16", 0.34));
  c.fillStyle = g;
  c.beginPath(); c.roundRect(x, y, w, h, radius); c.fill();
  if (gloss && w > 12 && h > 10) {
    c.fillStyle = "rgba(255, 255, 255, 0.28)";
    c.beginPath(); c.roundRect(x + 3, y + 2, w - 6, Math.min(8, h * 0.26), Math.max(2, radius - 3)); c.fill();
  }
  if (lw > 0) {
    c.strokeStyle = border; c.lineWidth = lw;
    c.beginPath(); c.roundRect(x, y, w, h, radius); c.stroke();
  }
  c.restore();
}

export function drawLitOrb(c, x, y, r, color, {
  border = "#0F172A",
  lw = 2,
  rimCol = "#FFFFFF",
} = {}) {
  c.save();
  const g = c.createRadialGradient(x - r * 0.34, y - r * 0.36, Math.max(0.5, r * 0.08), x, y, Math.max(1, r));
  g.addColorStop(0, mixHex(color, rimCol, 0.65));
  g.addColorStop(0.42, color);
  g.addColorStop(1, mixHex(color, "#090D16", 0.52));
  c.fillStyle = g;
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
  if (lw > 0) {
    c.strokeStyle = border; c.lineWidth = lw; c.stroke();
  }
  c.fillStyle = "rgba(255, 255, 255, 0.72)";
  c.beginPath(); c.arc(x - r * 0.32, y - r * 0.34, Math.max(1.2, r * 0.2), 0, Math.PI * 2); c.fill();
  c.restore();
}

export function drawGlowRing(c, x, y, r, color, t = 0, lw = 2.5) {
  c.save();
  const pulse = 1 + 0.08 * Math.sin(t * 5);
  const gr = c.createRadialGradient(x, y, r * 0.3, x, y, r * 1.9 * pulse);
  gr.addColorStop(0, "rgba(255,255,255,0)");
  gr.addColorStop(0.5, color);
  gr.addColorStop(1, "rgba(255,255,255,0)");
  c.globalAlpha = 0.32;
  c.fillStyle = gr;
  c.beginPath(); c.arc(x, y, r * 1.9 * pulse, 0, Math.PI * 2); c.fill();
  c.globalAlpha = 0.9;
  c.strokeStyle = color; c.lineWidth = lw;
  c.beginPath(); c.arc(x, y, r * pulse, 0, Math.PI * 2); c.stroke();
  c.restore();
}

export function drawVignette(c, W, H, strength = 0.22) {
  c.save();
  const g = c.createRadialGradient(W * 0.5, H * 0.48, Math.min(W, H) * 0.35, W * 0.5, H * 0.5, Math.max(W, H) * 0.75);
  g.addColorStop(0, "rgba(4, 7, 18, 0)");
  g.addColorStop(1, `rgba(4, 7, 18, ${strength})`);
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
  c.restore();
}

// ============================================================================
// 3D Three.js Presentation Helpers (THREE passed in directly — zero CDN imports)
// ============================================================================
export function enhance3DLighting(THREE, scene, {
  fogColor = 0xbfe6ff,
  fogNear = 45,
  fogFar = 195,
  sunColor = 0xfff5d6,
  hemiSky = 0x99d9ff,
  hemiGround = 0x3b2f4a,
} = {}) {
  if (!scene.fog) scene.fog = new THREE.Fog(fogColor, fogNear, fogFar);
  const hemi = new THREE.HemisphereLight(hemiSky, hemiGround, 0.55);
  scene.add(hemi);
  const rim = new THREE.DirectionalLight(sunColor, 0.42);
  rim.position.set(-18, 26, -14);
  scene.add(rim);
  return { hemi, rim };
}

export function makeRoadTex(THREE, { road = "#343b4a", stripe = "#ffd34d", curbA = "#e63946", curbB = "#ffffff" } = {}) {
  const cv = document.createElement("canvas");
  cv.width = 256; cv.height = 256;
  const c = cv.getContext("2d");
  c.fillStyle = road; c.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 600; i++) {
    c.fillStyle = i % 2 ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.06)";
    c.fillRect((i * 73) % 256, (i * 41) % 256, 3, 3);
  }
  c.fillStyle = "#ffffff";
  c.fillRect(14, 0, 6, 256);
  c.fillRect(236, 0, 6, 256);
  c.fillStyle = stripe;
  for (let y = 8; y < 256; y += 64) c.fillRect(123, y, 10, 36);
  for (let y = 0; y < 256; y += 32) {
    c.fillStyle = (y / 32) % 2 === 0 ? curbA : curbB;
    c.fillRect(0, y, 12, 32);
    c.fillRect(244, y, 12, 32);
  }
  const tex = new THREE.CanvasTexture(cv);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}

export function makeWindowTex(THREE, { base = "#334155", win = "#fde68a", cols = 4, rows = 6 } = {}) {
  const cv = document.createElement("canvas");
  cv.width = 128; cv.height = 192;
  const c = cv.getContext("2d");
  c.fillStyle = base; c.fillRect(0, 0, 128, 192);
  c.fillStyle = "rgba(255,255,255,0.08)"; c.fillRect(0, 0, 128, 8);
  const cw = 128 / cols, ch = 192 / rows;
  for (let r = 0; r < rows; r++) {
    for (let k = 0; k < cols; k++) {
      c.fillStyle = (r * 7 + k * 11) % 3 === 0 ? win : "#64748b";
      c.fillRect(k * cw + 5, r * ch + 5, cw - 10, ch - 10);
    }
  }
  const tex = new THREE.CanvasTexture(cv);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

export function addSkyDecor(THREE, scene, {
  clouds = 10,
  peaks = 12,
  radius = 85,
  yMin = 14,
  yMax = 30,
  peakColor = 0x5c7ea8,
} = {}) {
  const grp = new THREE.Group();
  const cMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.88 });
  for (let i = 0; i < clouds; i++) {
    const cg = new THREE.Group();
    const ang = (i / clouds) * Math.PI * 2;
    const rad = radius * (0.75 + (i % 3) * 0.2);
    for (const [ox, oy, oz, s] of [[-1.6, -0.2, 0, 1.3], [0, 0.4, 0, 1.8], [1.7, -0.1, 0.2, 1.25]]) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(s, 8, 6), cMat);
      m.position.set(ox, oy, oz);
      cg.add(m);
    }
    cg.position.set(Math.cos(ang) * rad, yMin + ((i * 7) % (yMax - yMin)), Math.sin(ang) * rad);
    cg.userData = { ang, rad, spd: 0.015 + (i % 3) * 0.008 };
    grp.add(cg);
  }
  const pMat = new THREE.MeshLambertMaterial({ color: peakColor, flatShading: true });
  for (let i = 0; i < peaks; i++) {
    const ang = ((i + 0.5) / peaks) * Math.PI * 2;
    const dist = radius + 28 + (i % 3) * 12;
    const px = Math.cos(ang) * dist;
    const pz = Math.sin(ang) * dist;
    if (Math.abs(px) < 45) continue;
    const h = 14 + (i % 4) * 7, w = 13 + (i % 3) * 5;
    const cone = new THREE.Mesh(new THREE.ConeGeometry(w, h, 6), pMat);
    cone.position.set(px, h * 0.45 - 8, pz);
    grp.add(cone);
  }
  scene.add(grp);
  return {
    group: grp,
    tick(dt) {
      for (const ch of grp.children) {
        if (!ch.userData.spd) continue;
        ch.userData.ang += ch.userData.spd * dt;
        ch.position.x = Math.cos(ch.userData.ang) * ch.userData.rad;
        ch.position.z = Math.sin(ch.userData.ang) * ch.userData.rad;
      }
    },
  };
}
