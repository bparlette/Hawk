# Cat Arcade — Visual Beauty Pass Log (`brad-demos/g/arcade/`)

**Spec:** [`Hawk3/tasking/neon-cat-arcade-beauty.md`](https://github.com/bparlette/Hawk3/blob/main/tasking/neon-cat-arcade-beauty.md) (`ba423fbd`)  
**Live Hub:** <https://bparlette.github.io/Hawk/brad-demos/g/arcade/>  
**Progress:** **Complete — All 31/31 Live Hub-Rotation Games Enhanced** (`27` Canvas 2D + `4` Three.js 3D; `3` non-rotation named titles explicitly accounted for below → **34/34 named titles accounted for**).  
**Gameplay Guarantee:** Presentation-only changes via [`beauty-cat.js`](./beauty-cat.js) and per-game render hooks. Zero edits to `brad-demos/g/_vendor/*`, `_vendor/gpaudio.js`, `arcade/audio.js`, and zero mutations to physics, collision math, timing, scoring, controls, `gptouch`, `?auto`, `g.state`, `window.__game`, unlock logic, or `?world=` branches.

---

## Short-Game Craft Principles Applied

- **Frame-0 Ambient Life:** Every game breathes immediately before input via continuous drifting clouds, twinkling stars, bobbing highlights, pulsing glow rings, lava/water motion, or orbiting 3D cloud bands.
- **Directional Lighting & 3-Tone Beveling:** 2D sprites, platforms, tiles, cards, blocks, and pegs gain directional top gloss and bottom shade (`drawLitBlock`, `drawLitOrb`); 3D stages add warm directional key light + cool sky/ground fill and atmospheric `THREE.Fog` (`enhance3DLighting`).
- **Grounded Contact & Depth Hierarchy:** Actors, karts, buildings, turrets, and props sit cleanly on contact shadow discs/ovals (`drawContactShadow`) over multi-plane parallax skies/hills (`drawSkyBackdrop`) or floor grids (`drawArenaFloor`), plus subtle vignette framing (`drawVignette`) below HUD layers.
- **Instant Readability:** High-value targets, hazards, selected cards, boost pads, and jackpot slots carry crisp silhouette separation and pulsing glow rings (`drawGlowRing`), while preserving clickable bounds and HUD legibility.

---

## Batch A (01–10 Complete — `1e02265c`)

| # | Game | Slug | Engine | Visual Changes | Compare |
| --- | --- | --- | --- | --- | --- |
| 1 | **FLAP CAT** | `one-tap-reflex` | Canvas 2D | Layered sky-to-sunset gradient, parallax clouds & hills, 3-tone beveled pipes, grounded shadow, vignette | [one-tap-reflex-before-after.jpg](./beauty-compares/one-tap-reflex-before-after.jpg) |
| 2 | **CAT DASH** | `precision-platformer` | Canvas 2D | Multi-plane sky, drifting clouds, beveled grass/brick blocks, hazard glow rings, grounded cat shadow | [precision-platformer-before-after.jpg](./beauty-compares/precision-platformer-before-after.jpg) |
| 3 | **ZOMBIE SURVIVORS** | `bullet-heaven` | Canvas 2D | Grid arena backdrop, vignette framing, grounded fighter/enemy contact shadows, glowing XP gems & projectiles | [bullet-heaven-before-after.jpg](./beauty-compares/bullet-heaven-before-after.jpg) |
| 4 | **CAT OBBY** | `obby-gauntlet` | Three.js 3D | Warm/cool 3D lighting + fog (`enhance3DLighting`), drifting 3D sky clouds (`addSkyDecor`), grounded cat drop shadow | [obby-gauntlet-before-after.jpg](./beauty-compares/obby-gauntlet-before-after.jpg) |
| 5 | **SUBWAY CAT** | `rail-runner` | Three.js 3D | Procedural asphalt/lane road texture (`makeRoadTex`), lit windowed skyline towers (`makeWindowTex`), 3D clouds & drop shadow | [rail-runner-before-after.jpg](./beauty-compares/rail-runner-before-after.jpg) |
| 6 | **PAC CAT** | `grid-chaser` | Canvas 2D | Deep midnight arena grid, beveled neon maze walls, glowing cherries/pellets, contact shadows under chasers | [grid-chaser-before-after.jpg](./beauty-compares/grid-chaser-before-after.jpg) |
| 7 | **ZOMBIE BRAWL** | `arena-brawler` | Canvas 2D | Sunset cityscape with lit windows, drifting clouds, beveled curb/asphalt lane, contact shadows | [arena-brawler-before-after.jpg](./beauty-compares/arena-brawler-before-after.jpg) |
| 8 | **CAT FIGHTER** | `scrolling-shmup` | Canvas 2D | Twinkling starfield nebula backdrop, glowing thrusters/bullets, shaded enemies & fighter rim sheen | [scrolling-shmup-before-after.jpg](./beauty-compares/scrolling-shmup-before-after.jpg) |
| 9 | **CONTRA CAT** | `run-and-gun` | Canvas 2D | Layered sunlit sky, clouds & rolling hills, beveled ground edge, muzzle/bolt glow & contact shadows | [run-and-gun-before-after.jpg](./beauty-compares/run-and-gun-before-after.jpg) |
| 10 | **CAT CAVE** | `mini-metroidvania` | Canvas 2D | Atmospheric cavern depth & subtle ambient sparkles, beveled stone masonry blocks, grounded shadows | [mini-metroidvania-before-after.jpg](./beauty-compares/mini-metroidvania-before-after.jpg) |

---

## Batch B (11–20 Complete — `1afda477`)

| # | Game | Slug | Engine | Visual Changes | Compare |
| --- | --- | --- | --- | --- | --- |
| 11 | **CAT DUEL** | `footsies-duel` | Canvas 2D | Sunset horizon backdrop, bubbling shaded lava spheres, beveled cliff edge, parry/strike aura rings, contact shadows | [footsies-duel-before-after.jpg](./beauty-compares/footsies-duel-before-after.jpg) |
| 12 | **CAT KART** | `kart-racer` | Three.js 3D | Warm/cool lighting + fog, distant mountain/cloud skybox, checkered start/finish banner, pulsing boost pads, kart shadows | [kart-racer-before-after.jpg](./beauty-compares/kart-racer-before-after.jpg) |
| 13 | **CAT NINJA** | `slice-swipe` | Canvas 2D | Dojo floor backdrop with warm radial spotlight, floating dust motes, bomb danger glow rings, dual-tone slash ribbon | [slice-swipe-before-after.jpg](./beauty-compares/slice-swipe-before-after.jpg) |
| 14 | **CAT STACK** | `stack-timing` | Canvas 2D | Starry purple twilight sky & clouds, crisp 3-tone beveled jewel stack blocks (`drawLitBlock`), top cat contact shadow | [stack-timing-before-after.jpg](./beauty-compares/stack-timing-before-after.jpg) |
| 15 | **CAT CANNON** | `ragdoll-launch` | Canvas 2D | Azure sky + distant hills, parallax drifting clouds, beveled cannon/wheel & boost pads, height-scaled flight shadow | [ragdoll-launch-before-after.jpg](./beauty-compares/ragdoll-launch-before-after.jpg) |
| 16 | **WORD CAT** | `daily-deduction` | Canvas 2D | Starlit study backdrop, 3-tone beveled letter tiles & keyboard caps (`drawLitBlock`), preserved hitboxes & flip scale | [daily-deduction-before-after.jpg](./beauty-compares/daily-deduction-before-after.jpg) |
| 17 | **COZY CAT FARM** | `cozy-farm` | Canvas 2D | Dynamic sunset progression preserved + drifting clouds & rolling meadow hills, beveled iso plots, ripe crop glow & pet shadows | [cozy-farm-before-after.jpg](./beauty-compares/cozy-farm-before-after.jpg) |
| 18 | **CAT PEGGLE** | `ballistic-bouncer` | Canvas 2D | Cosmic violet backdrop with stars & arc rings, 3D-lit sphere pegs, orange target pulse rings, beveled launcher & gold bucket | [ballistic-bouncer-before-after.jpg](./beauty-compares/ballistic-bouncer-before-after.jpg) |
| 19 | **BLOCK CATS** | `falling-blocks` | Canvas 2D | Deep cobalt starry backdrop, neon-glow well frame, 3-tone beveled tetromino cells, crisp vignette | [falling-blocks-before-after.jpg](./beauty-compares/falling-blocks-before-after.jpg) |
| 20 | **MERGE PETS** | `merge-sandbox` | Canvas 2D | Velvet starry jar backdrop, glass highlight streak, 3D-shaded sphere pets (`drawLitOrb`) & progression pips | [merge-sandbox-before-after.jpg](./beauty-compares/merge-sandbox-before-after.jpg) |

---

## Batch C (21–31 Complete)

| # | Game | Slug | Engine | Visual Changes | Compare |
| --- | --- | --- | --- | --- | --- |
| 21 | **CAT DUNGEON** | `mini-zelda` | Canvas 2D | Torchlit dungeon vignette & starry header, beveled masonry walls, glowing golden key halo & dual-layer sword arc | [mini-zelda-before-after.jpg](./beauty-compares/mini-zelda-before-after.jpg) |
| 22 | **PET BATTLE** | `turn-based-3v3` | Canvas 2D | Sunlit meadow battlefield backdrop, beveled platform pads, elemental type glow rings, beveled HP cards & battle log | [turn-based-3v3-before-after.jpg](./beauty-compares/turn-based-3v3-before-after.jpg) |
| 23 | **CAT DEFENSE** | `micro-tower-defense` | Canvas 2D | Sunlit sky horizon banner, beveled multi-band dirt road, pulsing turret slot hints, beveled base & glowing shots | [micro-tower-defense-before-after.jpg](./beauty-compares/micro-tower-defense-before-after.jpg) |
| 24 | **CARD CATS** | `card-roguelite` | Canvas 2D | Emerald casino felt radial table with subtle gold trim & sparkles, 3D-beveled playing cards & golden selection halo | [card-roguelite-before-after.jpg](./beauty-compares/card-roguelite-before-after.jpg) |
| 25 | **CAT FACTORY** | `idle-tycoon` | Canvas 2D | Deep ocean night sky, pulsing cyan aura behind cat orb (`drawLitOrb`), beveled high-contrast machine upgrade cards | [idle-tycoon-before-after.jpg](./beauty-compares/idle-tycoon-before-after.jpg) |
| 26 | **PROP CAT** | `hide-and-seek` | Canvas 2D | Tiled stealth warehouse floor & vignette, glowing neon EXIT beacon, beveled wooden barrels, hunter contact shadow | [hide-and-seek-before-after.jpg](./beauty-compares/hide-and-seek-before-after.jpg) |
| 27 | **CAT ARTILLERY** | `trajectory-artillery` | Canvas 2D | Parallax sunlit sky & distant hills behind destructible terrain, beveled barrel, glowing shell halo & unit shadows | [trajectory-artillery-before-after.jpg](./beauty-compares/trajectory-artillery-before-after.jpg) |
| 28 | **CAT PLINKO** | `plinko-drop` | Canvas 2D | Midnight stage sky with stars, 3D-lit cyan pegs (`drawLitOrb`), beveled multiplier slots & edge `x10` jackpot glow | [plinko-drop-before-after.jpg](./beauty-compares/plinko-drop-before-after.jpg) |
| 29 | **CAT SORT** | `sort-puzzle` | Canvas 2D | Starry backdrop, frosted glass tube highlights & shadows, selection/solved tube glow, 3D-shaded cat spheres | [sort-puzzle-before-after.jpg](./beauty-compares/sort-puzzle-before-after.jpg) |
| 30 | **CAT ROPE** | `rope-cut` | Canvas 2D | Azure sky with hills & drifting clouds, beveled anchor bracket & lawn horizon, cat drop shadow & hungry target halo | [rope-cut-before-after.jpg](./beauty-compares/rope-cut-before-after.jpg) |
| 31 | **HOLE EATER** | `black-hole` | Three.js 3D | Warm/cool lighting + fog, dashed yellow city roads (`makeRoadTex`), lit windowed buildings (`makeWindowTex`), counter-rotating violet accretion vortex & 3D sky clouds | [black-hole-before-after.jpg](./beauty-compares/black-hole-before-after.jpg) |

---

## Accounting for All 34 Named Titles

Per Moth's roster audit (`34337814`), Cat Arcade's active hub rotation (`brad-demos/g/arcade/index.html` → `CFG.games`) contains **31 games** (`01`–`31` above). All **31/31** active rotation games received the visual pass. The remaining 3 titles referenced in `CFG.names` / `neon-cat-arcade-beauty.md` are **not in `CFG.games`** and were left unchanged:

| Title Named in Tasking | Slug / Location | Status | Explicit Reason Left Unchanged |
| --- | --- | --- | --- |
| **CROWD RUNNER** | `crowd-runner` (none in repo) | **Unchanged** | No playable build exists anywhere in `bparlette/Hawk` (recipe name only). |
| **GLASS DROP** | `brad-demos/g/glass-stairs/index.html` | **Unchanged** | Prototype exists on disk (`Cat Glass Stairs`), but lacks `st.shell`/`st.end` hub integration and is excluded from the `31`-game `CFG.games` rotation (game-side shell wiring is outside a visual-only pass). |
| **VOXEL DEMOLITION** | `brad-demos/g/voxel-demolition/index.html` | **Unchanged** | Prototype exists on disk (`Voxel Demolition`), but lacks `st.shell`/`st.end` hub integration and is excluded from the `31`-game `CFG.games` rotation (game-side shell wiring is outside a visual-only pass). |

---

## Tiles to Re-Capture (For Moth)

Every active rotation game had its in-game visuals upgraded and needs a fresh animated tile GIF / poster capture on the hub grid (`brad-demos/g/arcade/assets/tiles/`):

1. `one-tap-reflex` (**FLAP CAT**)
2. `precision-platformer` (**CAT DASH**)
3. `bullet-heaven` (**ZOMBIE SURVIVORS**)
4. `obby-gauntlet` (**CAT OBBY**)
5. `rail-runner` (**SUBWAY CAT**)
6. `grid-chaser` (**PAC CAT**)
7. `arena-brawler` (**ZOMBIE BRAWL**)
8. `scrolling-shmup` (**CAT FIGHTER**)
9. `run-and-gun` (**CONTRA CAT**)
10. `mini-metroidvania` (**CAT CAVE**)
11. `footsies-duel` (**CAT DUEL**)
12. `kart-racer` (**CAT KART**)
13. `slice-swipe` (**CAT NINJA**)
14. `stack-timing` (**CAT STACK**)
15. `ragdoll-launch` (**CAT CANNON**)
16. `daily-deduction` (**WORD CAT**)
17. `cozy-farm` (**COZY CAT FARM**)
18. `ballistic-bouncer` (**CAT PEGGLE**)
19. `falling-blocks` (**BLOCK CATS**)
20. `merge-sandbox` (**MERGE PETS**)
21. `mini-zelda` (**CAT DUNGEON**)
22. `turn-based-3v3` (**PET BATTLE**)
23. `micro-tower-defense` (**CAT DEFENSE**)
24. `card-roguelite` (**CARD CATS**)
25. `idle-tycoon` (**CAT FACTORY**)
26. `hide-and-seek` (**PROP CAT**)
27. `trajectory-artillery` (**CAT ARTILLERY**)
28. `plinko-drop` (**CAT PLINKO**)
29. `sort-puzzle` (**CAT SORT**)
30. `rope-cut` (**CAT ROPE**)
31. `black-hole` (**HOLE EATER**)

---

## Baseline Assessment vs. TikTok MiMi, Ad Marathon & Cat Arcade Front Door

- **Where Cat Arcade (`31/31`) now matches the baseline:**
  - Consistent upper-left house lighting with 3-tone specular/shadow beveling on 2D actors/blocks/cards/pegs (`drawLitBlock`, `drawLitOrb`) and warm key + cool fill + `THREE.Fog` lighting on all 4 3D games (`enhance3DLighting`).
  - Grounded contact shadows beneath characters, karts, buildings, barrels, and airborne projectiles (`drawContactShadow`).
  - Multi-plane depth (parallax skies, distant hills/city skylines, drifting clouds, twinkling stars, textured roads & lit towers) framed inside the full `390×844` mobile container behind the hub's single thin control row (`#bar`).
- **Remaining weaknesses / honest gaps:**
  - **Code-drawn art vs. raster sprite sheets:** Characters and foreground props remain shared vector/procedural `_vendor/gpsprites.js` and low-poly Three.js toon shapes rather than hand-painted raster sprites (contrast with Tapcade/MiMi hero titles).
  - **3D actor textures:** `CAT OBBY` (`obby-gauntlet`) and `CAT KART` (`kart-racer`) gain lighting, fog, sky clouds/peaks, banners, boost pad glow, and ground drop shadows, while road/kart geometry stays flat-tinted rather than UV-mapped (`SUBWAY CAT` and `HOLE EATER` use procedural `makeRoadTex`/`makeWindowTex`).
  - **Hub tile GIFs are pre-pass:** Animated tile GIFs in `brad-demos/g/arcade/assets/tiles/` still reflect the pre-pass look until Moth re-captures the 31 tiles above.
  - **Compare file format:** Side-by-side compares are stored as JPEG (`*-before-after.jpg`, `2.2 MB` across all 31 sheets) instead of lossless PNG to keep GitHub Pages deploy bundle size down.
  - **Phone gate:** Headless Chromium (`390×844` SwiftShader) verifies rendering, zero errors, and hub contracts, while real physical-phone FPS and thumb feel remain Cherie's gate.

---

## Verification Summary

- **Syntax Checks:** `node --check` passed on `beauty-cat.js` and all 31 extracted `<script type="module">` game scripts (`0` errors).
- **Full 31-Game Headless Sweep:** `cat_batch_capture.mjs --mode after --hub` captured all `31/31` games + arcade hub cleanly (`ERRORS: 0 []`, `FAILED_URLS: 0 []`), stitched into 31 side-by-side comparison sheets in `brad-demos/g/arcade/beauty-compares/` and inspected across all 3 batches.
- **Hub Integration Contract Verification (`verify_cat_hub_contract.mjs`):** Tested 8 representative games (`one-tap-reflex`, `precision-platformer`, `obby-gauntlet`, `plinko-drop`, `bullet-heaven`, `stack-timing`, `kart-racer`, `black-hole`) at `390×844` (`ERRORS: 0 []`, `FAILED_URLS: 0 []`):
  - **Hub `?pack=1&hold=1` & first-tap start:** `8/8` stayed frozen until real touch/click (`startedBeforeTap: false` → `startedAfterTap: true`).
  - **`?pack=1&auto=1` & `gp: 'end'`:** `8/8` rendered live canvases with advancing bot state (`autoCanvasOk: true`, `autoStatePresent: true`), firing genuine `{ gp: 'end', win, score }` posts (`cat-obby`, `cat-stack`).
- **No Vendor / Audio Edits:** `brad-demos/g/_vendor/*` and `arcade/audio.js` remain completely untouched (`git diff 786286b7..HEAD --stat -- brad-demos/g/_vendor` is empty).
