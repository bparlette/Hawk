# Tapcade 112 — Visual Beauty Pass Log (`games/tapcade-20/`)

**Spec:** [`Hawk3/tasking/neon-tapcade-beauty.md`](https://github.com/bparlette/Hawk3/blob/main/tasking/neon-tapcade-beauty.md)  
**Stage:** **Stage 1 Complete (6 Sample Games + Arcade Shell / Picker / Play Frame)** — **PAUSED awaiting Cherie's verdict before Stage 2 (remaining 106 games).**  
**Gameplay Guarantee:** Presentation/rendering only (`assets/beauty-renderers.js` + `assets/beauty-shell.css` + `assets/index-beauty.js`). Zero modifications to gameplay physics, hitboxes, controls, `gptouch` virtual pad mechanics, timing, or scoring across any of the 112 games.

---

## Stage 1 Samples & Shell Compares (`390×844` Before vs After)

| Deck | Game / Surface | Method | Visual Changes (Lighting, Shadows, Depth, Readability) | Compare |
| --- | --- | --- | --- | --- |
| **Shell / Picker** | Lobby + 2-Col Picker + Play Frame | Hybrid raster banner (`og-card.jpg` / `tapcade-masthead.png`) + semantic CSS | Replaced cramped multi-paragraph text header & stacked deck list with compact framed **Tapcade 112** marquee, golden **Play Now** CTA, horizontal scrollable Deck Pills (plus `Stage 1 (6)` filter), real cropped 16:10 gameplay preview cards in a 2-column grid starting **above the fold** on `390×844`, scanline removal, OG/Twitter share card (`og-card.jpg`, `1200×630`), slim single `44px` Play Frame header (`z-index: 1100`), fleeting bottom control pill (`z-index: 1100`), and `z-index: 1150` Pause/Result modals. | [shell-home-before-after.png](./beauty-compares/shell-home-before-after.png) |
| **Ad (`mobile`)** | **#01 Gate Blaster** (`gate-blaster`) | Procedural Canvas 2D multi-plane renderer | Added coastal azure sky & parallax drifting clouds on bridge flanks, shaded concrete viaduct & guardrail cast shadows, asphalt chevrons, glossy translucent glass multiplier panels with chrome cap posts & floor shadows, radial top-left shaded enemies/barrels/troopers with white catchlights & soft grounded ellipse contact shadows, plus energy glow halos. | [mobile-gate-blaster-before-after.png](./beauty-compares/mobile-gate-blaster-before-after.png) |
| **Ad (`mobile`)** | **#13 Melon Drop** (`fruit-merge`) | Procedural Canvas 2D multi-plane renderer | Added warm sunlit orchard hills & diagonal window light rays, oak counter surface with cast base shadow, frosted beveled crystal jar with inner wall shadow & glass specular streak, wooden/glass `NEXT` medallion, and 3D radial-shaded fruits with stems/leaves/rind stripes, contact shadows, and expressive kawaii eyes. | [mobile-fruit-merge-before-after.png](./beauty-compares/mobile-fruit-merge-before-after.png) |
| **Classics (`retro`)** | **#23 Star Invaders** (`star-invaders`) | Scanline-free lit pixel-art glow-up | Removed CRT scanlines; added deep cosmic gradient + distant nebula ribbon + twinkling parallax pixel stars, lit cyber baseline deck, 3-tone beveled 2-frame animated pixel-art invaders with soft phosphor halos, stepped 16×7 pixel-brick shield arches with pixel erosion damage, and lit pixel command UFO & starfighter. | [retro-star-invaders-before-after.png](./beauty-compares/retro-star-invaders-before-after.png) |
| **Micro-Sports (`sports`)** | **#42 Soccer Penalty Kick** (`sports-penalty-kick`) | Procedural Canvas 2D stadium renderer | Added night stadium skyline with twin floodlight towers & volumetric light beams, tiered spectators & LED perimeter boards, perspective striped lush turf with 6-yard & 18-yard chalk lines, 3D shaded goalposts casting turf shadows, diamond net depth, detailed goalkeeper character with gloves/contact shadow, spinning pentagon ball, and height-responsive projected turf shadow in flight. | [sports-penalty-kick-before-after.png](./beauty-compares/sports-penalty-kick-before-after.png) |
| **Micro-Sports (`sports`)** | **#76 10-Pin Bowling** (`sports-bowling`) | Procedural Canvas 2D alley renderer | Added dark arcade bowling hall with flanking neighboring lanes & overhead `STRIKE ZONE · LANE 07` neon pit sign, concave shaded gutters with chrome rails, honey-maple wood lane planks with inlaid approach dots/chevrons & overhead oil sheen, sculpted crimson-necked 3D pins with soft maple cast shadows, and marbled sapphire ball with rotating finger holes. | [sports-bowling-before-after.png](./beauty-compares/sports-bowling-before-after.png) |
| **Archetypes (`archetypes`)** | **#96 Arcade Pinball Table** (`arch-pinball`) | Procedural Canvas 2D lacquered cabinet | Added lacquered indigo underglass starburst artwork & animated bonus chevrons, brushed metal side trim & steel rails with playfield drop shadows + anchor bolts, ambient light-bloom drop targets & chrome-ringed 3D pop bumpers, tapered rubber/ivory flippers with shadows, mirror-chrome steel ball with speed trail, and diagonal glass glare. | [archetypes-arch-pinball-before-after.png](./beauty-compares/archetypes-arch-pinball-before-after.png) |

---

## Baseline Assessment vs. TikTok MiMi, Ad Marathon & Cat Arcade

- **Where Tapcade 112 Stage 1 now matches the baseline:**
  - Compact marquee masthead + full `og:image` / `twitter:image` (`1200×630`) social share card.
  - 2-column mobile grid with crisp number badges and dark-on-white name bars starting **above the fold** at `390×844`.
  - Real gameplay thumbnails on all 6 Stage 1 cards (with automatic `onError` React fallback to `<_e>` SVG art).
  - Edge-to-edge phone canvas play frame with ONE slim `44px` control bar (`z-index: 1100`), fleeting hint pill (`z-index: 1100`), `touch-action: none` / blocked zoom, untouched `gptouch` virtual pad, and instant Prev/Next straight game swaps without interstitials.
- **What still lags honestly (Stage 1 scope + physical constraints):**
  - The remaining **106 games** still use their original draw code and vector `<_e>` picker thumbnails until Stage 2 approves rolling out decks one by one.
  - Landscape canvas games (`560×400` Penalty Kick, `520×440` Bowling) fill 100% of phone width (`390px`) with matching vertical margins above/below inside `390×844` so untouched pointer/touch physics coordinates remain 1:1 exact.
  - Verified headless in Chrome at `390×844` (`ERRORS: 0`, `FAILED_URLS: 0`, interactive touch/key inputs verified); real physical-phone feel check awaits Cherie's review.
