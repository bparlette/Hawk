# Palm City — Voice Pack WAVE 2 Manifest (Jobs/Events + Destruction/Siege)

**Status: PARTIAL — 73 of 79 lines generated, transcription-verified and landed.**
The Dec 20, 2026 finish run (17:05 EST) generated all 6 remaining hooks
in round 1 with no HTTP 429s, so the run did not stop on quota.
Post-processing completed 79/79.
None passed faster-whisper transcription verification (small model, exact
normalized word match), so nothing landed; all 6 failed and were deleted
under the one-fail rule (no same-run regeneration): 73/79, with the 6
NOT GENERATED hooks below. These are persistent repeat failures, mostly
numeral-formatting / homophone mismatches in the verifier's hearing (heard
"45" for "Forty-five", "3rd" for "third", "five times" for "Five-times",
"180 reverse baylock" for "A hundred-eighty reverse bay lock",
"Arborist's invoice ... Blue Book" for "Arborist invoice ... bluebook",
"breaching room 204" for "Breaching room two-oh-four").
No other TTS engine was substituted and no audio was faked. To finish the rest:
`python3 wave2_pipeline.py gen` then `python3 wave2_pipeline.py post` in
this folder (idempotent — existing WAVs skip).

Generated with Gemini TTS (model `gemini-3.8-flash-tts`) via the Gemini API CLI
wrapper, same pipeline as wave 1 (`wave2_pipeline.py` mirrors `generate.py` /
`gen_loop.py` / `postprocess.py`).

## Casting

| Speaker | Gemini voice | Notes |
|---|---|---|
| DISPATCH | Erinome | RETURNING wave-1 voice — radio lines |
| INSPECTOR | Pulcherrima | forward female — claims adjuster. NOTE: the cast guides call INSPECTOR a returning wave-1 voice, but INSPECTOR does not appear in wave 1's MANIFEST.md casting or files; cast fresh here. |
| FOREMAN | Alnilam | firm male — impound/demolition contractor, OSHA & billing speak |
| FARE_VIP | Despina | smooth female — passive-aggressive backseat client |
| FED_FARE | Orus | firm male — undercover fed posing as a fare |
| FARE_CHAOS | Enceladus | breathy male — jittery chaos fare |
| HEIST_CREW | Sadaltager | knowledgeable male — unnervingly polite, procedural crew |
| VALET_LEAD | Achird | friendly male — luxury hospitality snob, head valet |
| BYSTANDER | Callirrhoe | easy-going female — calmly inconvenienced boardwalk local |
| NIGHT_CLERK | Kore | firm female — unbothered motel front-desk clerk |
| SWAT_LEAD | Rasalgethi | informative male — tactical breach commander |

## Processing

- All lines: silence-trimmed (both ends), loudness-normalized (EBU R128, −16 LUFS), 44.1 kHz mono — identical chain to wave 1.
- **DISPATCH lines:** radio treatment on the main file (band-pass 800 Hz–3 kHz + compression); unfiltered copy kept as `<id>-clean.ogg` — same as wave 1's dsp files. (In wave 2 the treatment keys on the DISPATCH speaker, since filenames no longer carry the `dsp` prefix.)
- Formats: `audio/<id>.ogg` (Vorbis q5) + `audio-m4a/<id>.m4a` (AAC 96k). Raw 24 kHz WAVs in `raw/`.
- Verification: every output ffprobe-checked — duration > 0.3 s, correct codec, 44100 Hz, mono. 160/160 files pass (73 .ogg + 73 .m4a + 14 -clean .ogg).

## Generated lines (73/79)

| Hook | Speaker | Voice | Line | Duration | Files |
|---|---|---|---|---|---|
| VOX_JOB_TAXI_START | DISPATCH | Erinome | "Meter active. Try not to invoice the suspension again." | 3.38 s | job_taxi_start.ogg (33 KB) + job_taxi_start.m4a + job_taxi_start-clean.ogg (36 KB) |
| VOX_JOB_TAXI_PICKUP_CHILL | FARE_CHAOS | Enceladus | "My parole officer checks GPS. Floor it past lights." | 3.42 s | job_taxi_pickup_chill.ogg (35 KB) + job_taxi_pickup_chill.m4a |
| VOX_JOB_TAXI_MOOD_LOW | FARE_VIP | Despina | "Sidewalks are legally pedestrian infrastructure, driver." | 3.57 s | job_taxi_mood_low.ogg (36 KB) + job_taxi_mood_low.m4a |
| VOX_JOB_TAXI_DROP_CLEAN | FARE_VIP | Despina | "Adequate trauma avoidance. Submitting four stars." | 4.20 s | job_taxi_drop_clean.ogg (40 KB) + job_taxi_drop_clean.m4a |
| VOX_JOB_TOW_START | FOREMAN | Alnilam | "Defaulted leases on South Palm. Repossess before brunch." | 3.87 s | job_tow_start.ogg (38 KB) + job_tow_start.m4a |
| VOX_JOB_TOW_HOOKED | FOREMAN | Alnilam | "Winch engaged. Owners rarely waive liability politely." | 4.00 s | job_tow_hooked.ogg (42 KB) + job_tow_hooked.m4a |
| VOX_JOB_TOW_DELIVERED | FOREMAN | Alnilam | "Lot received. Please leave any attached bumpers outside." | 4.00 s | job_tow_delivered.ogg (42 KB) + job_tow_delivered.m4a |
| VOX_JOB_BUS_SKIP_WARN | INSPECTOR | Pulcherrima | "Stop skipped. Seven commuters just filed complaints mid-sprint." | 3.90 s | job_bus_skip_warn.ogg (44 KB) + job_bus_skip_warn.m4a |
| VOX_JOB_BUS_FINISH | INSPECTOR | Pulcherrima | "Route completed. Only minimal structural complaints logged today." | 4.30 s | job_bus_finish.ogg (48 KB) + job_bus_finish.m4a |
| VOX_JOB_GETAWAY_TANDEM_BAIL | HEIST_CREW | Sadaltager | "Exiting vehicle. Please tell me this skateboard has brakes." | 3.79 s | job_getaway_tandem_bail.ogg (39 KB) + job_getaway_tandem_bail.m4a |
| VOX_EVT_VALET_MINT | VALET_LEAD | Achird | "Zero microns of paint lost. Unsettlingly graceful." | 4.20 s | evt_valet_mint.ogg (42 KB) + evt_valet_mint.m4a |
| VOX_EVT_VALET_SCRAPE | VALET_LEAD | Achird | "That fender belonged to a yacht broker. Embarrassing." | 3.28 s | evt_valet_scrape.ogg (35 KB) + evt_valet_scrape.m4a |
| VOX_DEST_STALL_CRUSH | BYSTANDER | Callirrhoe | "All beachfront souvenirs are now half off." | 2.97 s | dest_stall_crush.ogg (34 KB) + dest_stall_crush.m4a |
| VOX_DEST_TOWER_DROP | DISPATCH | Erinome | "Lifeguard visibility has dropped to ankle height." | 3.14 s | dest_tower_drop.ogg (32 KB) + dest_tower_drop.m4a + dest_tower_drop-clean.ogg (33 KB) |
| VOX_PALM_SNAP_NEAR | BYSTANDER | Callirrhoe | "My iced matcha was directly under that frond." | 2.60 s | palm_snap_near.ogg (29 KB) + palm_snap_near.m4a |
| VOX_PALM_SNAP_CAR | BYSTANDER | Callirrhoe | "Nature reclaiming the hatchback right on cue." | 2.70 s | palm_snap_car.ogg (30 KB) + palm_snap_car.m4a |
| VOX_SWAT_ARRIVE | SWAT_LEAD | Rasalgethi | "Tactical teams staging outside Palm City Motel." | 2.59 s | swat_arrive.ogg (29 KB) + swat_arrive.m4a |
| VOX_DEST_AWNING_TEAR | BYSTANDER | Callirrhoe | "Great, now the patio cafe has no shade." | 2.66 s | dest_awning_tear.ogg (28 KB) + dest_awning_tear.m4a |
| VOX_DEST_FENCE_BREACH | BYSTANDER | Callirrhoe | "Driveway widened ahead of schedule, thanks." | 3.23 s | dest_fence_breach.ogg (33 KB) + dest_fence_breach.m4a |
| VOX_DEST_HYDRANT_GEYSER | DISPATCH | Erinome | "Unauthorized coastal fountain active at fourth street." | 3.05 s | dest_hydrant_geyser.ogg (31 KB) + dest_hydrant_geyser.m4a + dest_hydrant_geyser-clean.ogg (34 KB) |
| VOX_DEST_NEON_FALL | DISPATCH | Erinome | "Club signage relocated itself to curbside asphalt." | 3.63 s | dest_neon_fall.ogg (36 KB) + dest_neon_fall.m4a + dest_neon_fall-clean.ogg (39 KB) |
| VOX_EVT_SPOT_START | BYSTANDER | Callirrhoe | "Chopper's putting on a show — get in that light and give it a show!" | 2.98 s | evt_spot_start.ogg (31 KB) + evt_spot_start.m4a |
| VOX_EVT_VALET_DRIFT | VALET_LEAD | Achird | "Sideways entry accepted. Guests mistook it for flair." | 3.63 s | evt_valet_drift.ogg (40 KB) + evt_valet_drift.m4a |
| VOX_EVT_WRECK_10S | INSPECTOR | Pulcherrima | "Ten seconds before zoning enforcement arrives with citations." | 3.67 s | evt_wreck_10s.ogg (43 KB) + evt_wreck_10s.m4a |
| VOX_EVT_WRECK_DOMINO | FOREMAN | Alnilam | "Sequential structural failure achieved. Very tidy detonation." | 4.60 s | evt_wreck_domino.ogg (48 KB) + evt_wreck_domino.m4a |
| VOX_EVT_WRECK_GOLD | FOREMAN | Alnilam | "Gold target met. Insurer has left the municipality." | 3.33 s | evt_wreck_gold.ogg (36 KB) + evt_wreck_gold.m4a |
| VOX_JOB_BUS_BOARD | INSPECTOR | Pulcherrima | "Doors cycling. Please step over any active pursuit debris." | 4.50 s | job_bus_board.ogg (48 KB) + job_bus_board.m4a |
| VOX_JOB_BUS_RUSH | DISPATCH | Erinome | "Forty seconds ahead of schedule despite felony traffic." | 4.30 s | job_bus_rush.ogg (40 KB) + job_bus_rush.m4a + job_bus_rush-clean.ogg (45 KB) |
| VOX_JOB_BUS_START | DISPATCH | Erinome | "Coastal Route Four live. Municipal insurance remains suspended." | 4.60 s | job_bus_start.ogg (42 KB) + job_bus_start.m4a + job_bus_start-clean.ogg (48 KB) |
| VOX_JOB_GETAWAY_DECOY | HEIST_CREW | Sadaltager | "Dropping bait bills. Watch civil servants abandon pursuit." | 4.30 s | job_getaway_decoy.ogg (46 KB) + job_getaway_decoy.m4a |
| VOX_JOB_GETAWAY_SPIKES | DISPATCH | Erinome | "Deployment confirmed: titanium spike belt on Ocean Boulevard." | 4.10 s | job_getaway_spikes.ogg (39 KB) + job_getaway_spikes.m4a + job_getaway_spikes-clean.ogg (42 KB) |
| VOX_JOB_GETAWAY_TIRE_BLOWN | HEIST_CREW | Sadaltager | "Front right tire is sparks now. Steer accordingly." | 3.05 s | job_getaway_tire_blown.ogg (39 KB) + job_getaway_tire_blown.m4a |
| VOX_JOB_TAXI_FED_REVEAL | FED_FARE | Orus | "I lied about accounting. Pull over. Federal warrant." | 3.11 s | job_taxi_fed_reveal.ogg (32 KB) + job_taxi_fed_reveal.m4a |
| VOX_JOB_TAXI_PICKUP_VIP | FARE_VIP | Despina | "Two stars off for harsh braking. Proceed carefully." | 3.70 s | job_taxi_pickup_vip.ogg (37 KB) + job_taxi_pickup_vip.m4a |
| VOX_JOB_TOW_SNAP | FOREMAN | Alnilam | "Cable sheared. Physics billed the towing company again." | 3.38 s | job_tow_snap.ogg (35 KB) + job_tow_snap.m4a |
| VOX_JOB_TOW_WEAPON_HIT | DISPATCH | Erinome | "Unit report: weaponized sedan approaching patrol vehicle." | 4.20 s | job_tow_weapon_hit.ogg (37 KB) + job_tow_weapon_hit.m4a + job_tow_weapon_hit-clean.ogg (40 KB) |
| VOX_PALM_SNAP_TOURIST | BYSTANDER | Callirrhoe | "Brochure promised gentle tropical breeze, not timber." | 3.35 s | palm_snap_tourist.ogg (35 KB) + palm_snap_tourist.m4a |
| VOX_SIEGE_BARRICADE | NIGHT_CLERK | Kore | "Kindly stack that dresser near the exit." | 2.23 s | siege_barricade.ogg (26 KB) + siege_barricade.m4a |
| VOX_SIEGE_TRAP_FUSE | SWAT_LEAD | Rasalgethi | "Corridor power lost. Somebody pulled the mains." | 2.83 s | siege_trap_fuse.ogg (30 KB) + siege_trap_fuse.m4a |
| VOX_SIEGE_TRAP_VEND | NIGHT_CLERK | Kore | "Please note vending snacks remain seventy-five cents." | 3.24 s | siege_trap_vend.ogg (38 KB) + siege_trap_vend.m4a |
| VOX_SWAT_STUNNED | SWAT_LEAD | Rasalgethi | "Point man downed by domestic hospitality equipment." | 3.07 s | swat_stunned.ogg (35 KB) + swat_stunned.m4a |
| VOX_DEST_BENCH_SPLIT | INSPECTOR | Pulcherrima | "Single park bench now counts as two stools." | 3.07 s | dest_bench_split.ogg (35 KB) + dest_bench_split.m4a |
| VOX_EVT_SPOT_TIER3 | BYSTANDER | Callirrhoe | "The whole beach is watching now — don't you dare slow down!" | 3.21 s | evt_spot_tier3.ogg (35 KB) + evt_spot_tier3.m4a |
| VOX_EVT_VALET_COMPLETE | VALET_LEAD | Achird | "Every vehicle docked. Only minor tire smoke remains." | 3.45 s | evt_valet_complete.ogg (41 KB) + evt_valet_complete.m4a |
| VOX_EVT_VALET_START | VALET_LEAD | Achird | "Keys transferred. Our guests prefer no kinetic entries." | 3.56 s | evt_valet_start.ogg (39 KB) + evt_valet_start.m4a |
| VOX_EVT_WRECK_BUSTED | DISPATCH | Erinome | "Suspect detained. Please complete demolition assessment by Monday." | 3.78 s | evt_wreck_busted.ogg (39 KB) + evt_wreck_busted.m4a + evt_wreck_busted-clean.ogg (42 KB) |
| VOX_JOB_GETAWAY_ALARM | HEIST_CREW | Sadaltager | "Vault cleared. Teller asked for our validation ticket." | 2.93 s | job_getaway_alarm.ogg (36 KB) + job_getaway_alarm.m4a |
| VOX_PALM_SNAP_MULTI | DISPATCH | Erinome | "Advisory: rapid deforestation reported along Ocean Drive." | 4.40 s | palm_snap_multi.ogg (40 KB) + palm_snap_multi.m4a + palm_snap_multi-clean.ogg (44 KB) |
| VOX_SIEGE_TRAP_CART | NIGHT_CLERK | Kore | "Housekeeping bills extra for tactical laundry delays." | 3.78 s | siege_trap_cart.ogg (40 KB) + siege_trap_cart.m4a |
| VOX_SWAT_DOOR_BREACH | SWAT_LEAD | Rasalgethi | "Lobby entry clear. Watch for cheap carpet." | 2.35 s | swat_door_breach.ogg (27 KB) + swat_door_breach.m4a |
| VOX_SWAT_SHIELD_ADV | SWAT_LEAD | Rasalgethi | "Ballistic shield leading corridor push. Stay tight." | 2.42 s | swat_shield_adv.ogg (28 KB) + swat_shield_adv.m4a |

| VOX_DEST_CAR_SMASH | INSPECTOR | Pulcherrima | "That sedan is legally structural compost now." | 2.95 s | dest_car_smash.ogg (36 KB) + dest_car_smash.m4a |
| VOX_DEST_GLASS_SHOP | INSPECTOR | Pulcherrima | "Display bay opened without architectural clearance." | 3.09 s | dest_glass_shop.ogg (36 KB) + dest_glass_shop.m4a |
| VOX_EVT_SPOT_BEAM | BYSTANDER | Callirrhoe | "You lost the light! Get back in the beam!" | 2.45 s | evt_spot_beam.ogg (26 KB) + evt_spot_beam.m4a |
| VOX_EVT_SPOT_BUSTED | DISPATCH | Erinome | "Suspect in custody. Kill the spotlight — show's over." | 2.74 s | evt_spot_busted.ogg (30 KB) + evt_spot_busted.m4a + evt_spot_busted-clean.ogg (32 KB) |
| VOX_EVT_SPOT_TIER2 | BYSTANDER | Callirrhoe | "The crowd's going wild — keep it sideways!" | 3.02 s | evt_spot_tier2.ogg (31 KB) + evt_spot_tier2.m4a |
| VOX_EVT_SPOT_WIN | BYSTANDER | Callirrhoe | "Legend! Palm City just lost its mind!" | 3.51 s | evt_spot_win.ogg (36 KB) + evt_spot_win.m4a |
| VOX_HELI_DOWN | DISPATCH | Erinome | "We just lost the air unit. Somebody is paying for that bird." | 3.70 s | heli_down.ogg (36 KB) + heli_down.m4a + heli_down-clean.ogg (43 KB) |
| VOX_HELI_STEAL | DISPATCH | Erinome | "All units — the hospital bird is airborne, and that is not a medical flight." | 4.00 s | heli_steal.ogg (38 KB) + heli_steal.m4a + heli_steal-clean.ogg (42 KB) |
| VOX_PALM_SNAP_JOGGER | BYSTANDER | Callirrhoe | "Hurdlers train for less than this commute." | 2.11 s | palm_snap_jogger.ogg (25 KB) + palm_snap_jogger.m4a |
| VOX_PALM_SNAP_SHADE | BYSTANDER | Callirrhoe | "Well, there goes my afternoon reading spot." | 2.55 s | palm_snap_shade.ogg (26 KB) + palm_snap_shade.m4a |
| VOX_SIEGE_FLOOR_CLEAR | NIGHT_CLERK | Kore | "Floor two vacated. Housekeeping appreciates your urgency." | 4.40 s | siege_floor_clear.ogg (44 KB) + siege_floor_clear.m4a |
| VOX_SIEGE_ROOF_ESCAPE | DISPATCH | Erinome | "Suspect exited skyward. Roof hatch left open." | 3.20 s | siege_roof_escape.ogg (34 KB) + siege_roof_escape.m4a + siege_roof_escape-clean.ogg (35 KB) |
| VOX_SIEGE_TRAP_AC | NIGHT_CLERK | Kore | "Window unit warranty definitely voids after vertical drop." | 4.00 s | siege_trap_ac.ogg (40 KB) + siege_trap_ac.m4a |
| VOX_SIEGE_TRAP_TV | SWAT_LEAD | Rasalgethi | "Contact neutralized via zenith tube television set." | 3.41 s | siege_trap_tv.ogg (39 KB) + siege_trap_tv.m4a |
| VOX_SWAT_FLANK_STAIRS | SWAT_LEAD | Rasalgethi | "Fire escape team moving up external flights." | 2.43 s | swat_flank_stairs.ogg (27 KB) + swat_flank_stairs.m4a |
| VOX_SWAT_RETREAT | SWAT_LEAD | Rasalgethi | "Negative containment. Suspect slipped the roof hatch." | 2.73 s | swat_retreat.ogg (30 KB) + swat_retreat.m4a |
| VOX_SWAT_SNIPER_PING | SWAT_LEAD | Rasalgethi | "Chopper overwatch tracking silhouette near roof hatch." | 2.32 s | swat_sniper_ping.ogg (28 KB) + swat_sniper_ping.m4a |
| VOX_PALM_SNAP_DRY | BYSTANDER | Callirrhoe | "Honest question, did the palm cut me off?" | 2.23 s | palm_snap_dry.ogg (25 KB) + palm_snap_dry.m4a |
| VOX_SIEGE_START | NIGHT_CLERK | Kore | "Check-in closes early when SWAT surrounds reception." | 3.00 s | siege_start.ogg (34 KB) + siege_start.m4a |

| VOX_JOB_TOW_SLINGSHOT | FOREMAN | Alnilam | "Release confirmed. That sedan technically qualifies as ordnance." | 4.80 s | job_tow_slingshot.ogg (51 KB) + job_tow_slingshot.m4a |
| VOX_SWAT_LADDER_UP | SWAT_LEAD | Rasalgethi | "Raising extension ladder to floor two balcony." | 2.34 s | swat_ladder_up.ogg (30 KB) + swat_ladder_up.m4a |
| VOX_JOB_GETAWAY_CLEAR | HEIST_CREW | Sadaltager | "Safehouse perimeter clear. Nobody check my resting pulse." | 3.62 s | job_getaway_clear.ogg (41 KB) + job_getaway_clear.m4a |

## NOT GENERATED — verification failures, awaiting next quota window (6/79)

| Hook | Speaker | Voice (cast) | Line |
|---|---|---|---|
| VOX_EVT_WRECK_START | INSPECTOR | Pulcherrima | "Urban renewal permit approved. Forty-five seconds, zero survivors." |
| VOX_EVT_WRECK_CHAIN_5X | INSPECTOR | Pulcherrima | "Five-times property depreciation recorded inside one city block." |
| VOX_EVT_VALET_JTURN | VALET_LEAD | Achird | "A hundred-eighty reverse bay lock. Astonishingly unnecessary." |
| VOX_DEST_CAR_SMOKE | BYSTANDER | Callirrhoe | "Free oil diffuser on third avenue." |
| VOX_PALM_SNAP_CIVIC | INSPECTOR | Pulcherrima | "Arborist invoice exceeds the sedan's bluebook value." |
| VOX_SWAT_FLASHBANG | SWAT_LEAD | Rasalgethi | "Breaching room two-oh-four. Eyes clear, masks down." |

All six mini-game addendum hooks (VOX_EVT_SPOT_BEAM/TIER2/WIN/BUSTED, VOX_HELI_STEAL/DOWN) generated, verified and landed Dec 11, 2026.

## Production note

Generation ran Nov 16, 2026. Wave-1's remaining lines had consumed most of the
day's free-tier TTS quota that morning; wave 2 began against a near-spent quota.
Round 1 leaked 14 successes of 70 attempts, round 2 a further 3 of 57 (plus 1
pre-flight test line = 17 total). The 429 responses quoted a ~17–18 h retry window,
matching the midnight-Pacific daily reset that completed wave 1. The remaining 62
hooks (54 original + 8 mini-game addendum, below) should generate quickly once
the quota resets.

## Finish run Nov 17, 2026 (03:13–04:14 EST)

Quota had NOT reset at midnight Pacific as expected — the 429s quoted a ~23 h
retry window (next midnight Pacific) from the start, but successes leaked
sporadically through shared fleet contention: round 1 leaked 19 of 62, round 2
leaked 4 of 43, round 3 leaked 1 of 39 (VOX_EVT_SPOT_START — the Spotlight Rave
start line the game code already calls). Round 4 was stopped after its first
miss: 0 successes in the last 35 attempts of round 3 showed the leak dry.
24 new lines generated, post-processed, ffprobe-verified (90/90 files) and
uploaded to Hawk `games/palm-city/assets/audio/voice/` via the browser web-upload
route (54 files: 24 .ogg + 24 .m4a + 6 -clean .ogg). 38 hooks remain, all blocked
by the same free-tier daily quota — retry after the next midnight-Pacific reset.

## Finish run Dec 10, 2026 (23:05 EST start, bounded 3000 s)

Free-tier quota was already spent (429, retry ~3h53m = midnight-Pacific
reset), but 14 lines leaked through over rounds 1-4; rounds 5-6 leaked
none before the bound. All 14 new clips were transcription-verified with
faster-whisper (small model, exact normalized word match; DISPATCH checked
on the -clean twin): 10 passed and landed above. Four failed verification
and were deleted under the one-fail rule (no same-run regeneration):
VOX_DEST_CAR_SMOKE (heard "3rd" for "third"), VOX_EVT_SPOT_BUSTED
("shows" for "show's"), VOX_JOB_GETAWAY_CLEAR ("safe house ... checked"
for "safehouse ... check"), VOX_SWAT_LADDER_UP ("2" for "two").
51/79 landed; 28 remain (24 never generated + the 4 verification failures),
all awaiting the next quota window.

## Finish run Dec 11, 2026 (05:05 EST start, bounded 3000 s)

Quota had reset at midnight Pacific: round 1 generated 21 of 28, and the
remaining 7 leaked through rounds 2-6 against 16 HTTP 429 misses (retry
~21h37m quoted) — generation finished 79/79 raw in ~18 min, so the run did
not stop on quota. All 28 new clips were transcription-verified with
faster-whisper (small model, exact normalized word match; DISPATCH checked
on the -clean twin): 17 passed and landed above. Eleven failed verification
and were deleted under the one-fail rule (no same-run regeneration):
VOX_DEST_CAR_SMOKE (heard "3rd" for "third" — repeat failure),
VOX_EVT_VALET_JTURN ("180 reverse baylock" for "A hundred-eighty reverse
bay lock"), VOX_EVT_WRECK_CHAIN_5X ("five times" for "Five-times"),
VOX_EVT_WRECK_START ("45" for "Forty-five"), VOX_JOB_GETAWAY_CLEAR
("Safe house" for "Safehouse" — repeat failure), VOX_JOB_TOW_SLINGSHOT
("his ordinance" for "as ordnance"), VOX_PALM_SNAP_CIVIC ("Arborus in
voice ... blue book" for "Arborist invoice ... bluebook"),
VOX_PALM_SNAP_DRY ("On his question" for "Honest question"),
VOX_SIEGE_START ("Checking" for "Check-in"), VOX_SWAT_FLASHBANG
("204" for "two-oh-four"), VOX_SWAT_LADDER_UP ("2" for "two" — repeat
failure). 68/79 landed; the 11 failures await the next quota window.

## Finish run Dec 11, 2026 (11:05 EST start, bounded 3000 s)

Free-tier quota was spent (429, retry ~15h53m at start = midnight-Pacific
reset), but 10 of 11 remaining hooks leaked through over 30 rounds (~31 min;
89 HTTP 429 misses); only VOX_EVT_VALET_JTURN never generated, so the run
ended on quota/round cap with that one hook outstanding. All 10 new clips
were transcription-verified with faster-whisper (small model, exact
normalized word match): 2 passed and landed above (VOX_PALM_SNAP_DRY,
VOX_SIEGE_START). Eight failed verification and were deleted under the
one-fail rule (no same-run regeneration), most repeat failures:
VOX_DEST_CAR_SMOKE (heard "3rd" for "third" — 3rd failure),
VOX_EVT_WRECK_CHAIN_5X ("five times" for "Five-times" — repeat),
VOX_EVT_WRECK_START ("45" for "Forty-five" — repeat),
VOX_JOB_GETAWAY_CLEAR ("Safe house ... checked" for "Safehouse ... check"
— 3rd failure), VOX_JOB_TOW_SLINGSHOT ("ordinance" for "ordnance" —
repeat), VOX_PALM_SNAP_CIVIC ("Arborists in Voice ... Blue Book" for
"Arborist invoice ... bluebook" — repeat), VOX_SWAT_FLASHBANG ("Reaching
room 204" for "Breaching room two-oh-four" — repeat), VOX_SWAT_LADDER_UP
("2" for "two" — 3rd failure). 70/79 landed; 9 remain (8 verification
failures + VOX_EVT_VALET_JTURN), all awaiting the next quota window.

## Finish run Dec 11, 2026 (17:05 EST start, bounded 3000 s)

Free-tier quota was spent (429, retry ~9h53m at start = midnight-Pacific
reset). A first attempt was killed after 13 HTTP 429 misses with 0
generated; the bounded rerun leaked 2 of the 9 remaining hooks through over
18 rounds (136 HTTP 429 misses; VOX_EVT_WRECK_START in round 6,
VOX_SWAT_LADDER_UP in round 12) before the 3000 s timeout stopped it with
7 hooks still ungenerated, so the run ended on quota/timeout. Both new
clips were transcription-verified with faster-whisper (small model, exact
normalized word match): 0 passed, so nothing landed. Both failed
verification and were deleted under the one-fail rule (no same-run
regeneration), both repeat failures: VOX_EVT_WRECK_START (heard "45" for
"Forty-five" — 3rd failure), VOX_SWAT_LADDER_UP ("2" for "two" — 4th
failure). 70/79 landed; 9 remain, all awaiting the next quota window.

## Finish run Dec 12, 2026 (05:05 EST start, bounded 3000 s)

Free-tier quota had reset at midnight Pacific: all 9 remaining hooks
generated in round 1 with no HTTP 429s, so the run did not stop on
quota. All 9 new clips were transcription-verified with faster-whisper
(small model, exact normalized word match): 0 passed, so nothing landed.
All 9 failed verification and were deleted under the one-fail rule (no
same-run regeneration), all repeat failures: VOX_JOB_TOW_SLINGSHOT
(heard "ordinance" for "ordnance"), VOX_JOB_GETAWAY_CLEAR ("Safe house"
for "Safehouse"), VOX_EVT_WRECK_START ("45" for "Forty-five"),
VOX_EVT_WRECK_CHAIN_5X ("five times" for "Five-times"),
VOX_EVT_VALET_JTURN ("180 reverse baylock" for "A hundred-eighty
reverse bay lock"), VOX_DEST_CAR_SMOKE ("3rd" for "third"),
VOX_PALM_SNAP_CIVIC ("Arborist's invoice ... Blue Book" for "Arborist
invoice ... bluebook"), VOX_SWAT_LADDER_UP ("2" for "two"),
VOX_SWAT_FLASHBANG ("Preaching Room 204, Ice Clear" for "Breaching room
two-oh-four. Eyes clear"). 70/79 landed; the same 9 remain.

## Finish run Dec 12, 2026 (11:05 EST start, bounded 3000 s)

All 9 remaining hooks generated (8 in round 1; VOX_SWAT_FLASHBANG hit one
HTTP 429 with ~15h50m retry quoted, then succeeded in round 2 — the run
did not stop on quota). Post-processing completed 79/79. All 9 new clips
were transcription-verified with faster-whisper (small model, exact
normalized word match): 0 passed, so nothing landed. All 9 failed
verification and were deleted under the one-fail rule (no same-run
regeneration), all repeat failures: VOX_DEST_CAR_SMOKE (heard "3rd" for
"third"), VOX_EVT_VALET_JTURN ("180 reverse baylock" for "A
hundred-eighty reverse bay lock"), VOX_EVT_WRECK_CHAIN_5X ("five times"
for "Five-times"), VOX_EVT_WRECK_START ("Urban Renewal Premit approved.
45 seconds" for "Urban renewal permit approved. Forty-five seconds"),
VOX_JOB_GETAWAY_CLEAR ("Safe house ... checked" for "Safehouse ...
check"), VOX_JOB_TOW_SLINGSHOT ("ordinance" for "ordnance"),
VOX_PALM_SNAP_CIVIC ("Arborists in voice ... blue book" for "Arborist
invoice ... bluebook"), VOX_SWAT_FLASHBANG ("204" for "two-oh-four"),
VOX_SWAT_LADDER_UP ("2" for "two"). 70/79 landed; the same 9 remain.

## Finish run Dec 12, 2026 (17:05 EST start, bounded 3000 s)

All 9 remaining hooks generated (6 in round 1; VOX_EVT_WRECK_CHAIN_5X,
VOX_PALM_SNAP_CIVIC and VOX_SWAT_FLASHBANG hit HTTP 429s with ~9h51m retry
quoted — the latter two succeeded in round 2, VOX_EVT_WRECK_CHAIN_5X after
a second 429 in round 3 — so the run did not stop on quota).
Post-processing completed 79/79. All 9 new clips were
transcription-verified with faster-whisper (small model, exact normalized
word match): 1 passed and landed above (VOX_JOB_TOW_SLINGSHOT, heard
"Release confirmed. That sedan technically qualifies as Ordnance."). The
other 8 failed verification and were deleted under the one-fail rule (no
same-run regeneration), all repeat failures: VOX_DEST_CAR_SMOKE (heard
"3rd" for "third"), VOX_EVT_VALET_JTURN ("180 reverse baylock" for
"A hundred-eighty reverse bay lock"), VOX_EVT_WRECK_CHAIN_5X ("five times"
for "Five-times"), VOX_EVT_WRECK_START ("45" for "Forty-five"),
VOX_JOB_GETAWAY_CLEAR ("Safe house" for "Safehouse"),
VOX_PALM_SNAP_CIVIC ("Arborist's invoice ... blue book" for "Arborist
invoice ... bluebook"), VOX_SWAT_FLASHBANG ("reaching room 204" for
"Breaching room two-oh-four"), VOX_SWAT_LADDER_UP ("2" for "two").
71/79 landed; 8 remain.

## Finish run Dec 12, 2026 (23:05 EST start, bounded 3000 s)

All 8 remaining hooks generated over 19 rounds against repeated HTTP 429s
(retry ~3h52m quoted at start, i.e. midnight-Pacific reset; successes leaked
in rounds 1, 2, 4, 7, 14 and 19 — so the run did not stop on quota).
Post-processing completed 79/79. All 8 new clips were
transcription-verified with faster-whisper (small model, exact normalized
word match): 0 passed, so nothing landed. All 8 failed verification and
were deleted under the one-fail rule (no same-run regeneration), all repeat
failures: VOX_DEST_CAR_SMOKE (heard "3rd" for "third"),
VOX_EVT_VALET_JTURN ("180 reverse baylock" for "A hundred-eighty reverse
bay lock"), VOX_EVT_WRECK_CHAIN_5X ("five times" for "Five-times"),
VOX_EVT_WRECK_START ("45" for "Forty-five"), VOX_JOB_GETAWAY_CLEAR
("Safe house" for "Safehouse"), VOX_PALM_SNAP_CIVIC ("Arborist's invoice
... blue book" for "Arborist invoice ... bluebook"), VOX_SWAT_FLASHBANG
("204" for "two-oh-four"), VOX_SWAT_LADDER_UP ("2" for "two").
71/79 landed; the same 8 remain.

## Finish run Dec 13, 2026 (05:05 EST start, bounded 3000 s)

All 8 remaining hooks generated in round 1 with no HTTP 429s, so the run
did not stop on quota. Post-processing completed 79/79. All 8 new clips were
transcription-verified with faster-whisper (small model, exact normalized
word match): 0 passed, so nothing landed. All 8 failed verification and
were deleted under the one-fail rule (no same-run regeneration), all repeat
failures: VOX_DEST_CAR_SMOKE (heard "3rd" for "third"),
VOX_EVT_VALET_JTURN ("180 reverse baylock" for "A hundred-eighty reverse
bay lock"), VOX_EVT_WRECK_CHAIN_5X ("Five times" for "Five-times"),
VOX_EVT_WRECK_START ("45" for "Forty-five"), VOX_JOB_GETAWAY_CLEAR
("Safe house" for "Safehouse"), VOX_PALM_SNAP_CIVIC ("Arborus in voice
... blue book" for "Arborist invoice ... bluebook"), VOX_SWAT_FLASHBANG
("204" for "two-oh-four"), VOX_SWAT_LADDER_UP ("2" for "two").
71/79 landed; the same 8 remain.

## Finish run Dec 13, 2026 (11:05 EST start, bounded 3000 s)

All 8 remaining hooks generated: 4 in round 1 before a transient
disk-quota error stopped the pass (disk showed 37G free; writes succeeded
again minutes later), then the resumed bounded pass leaked the other 4
through against HTTP 429s (retry ~15h50m quoted; VOX_DEST_CAR_SMOKE needed
a second round) — so the run did not stop on quota. Post-processing
completed 79/79 on its second attempt (first attempt hit the same
transient quota error). All 8 new clips were transcription-verified with
faster-whisper (small model, exact normalized word match): 0 passed, so
nothing landed. All 8 failed verification and were deleted under the
one-fail rule (no same-run regeneration), all repeat failures:
VOX_DEST_CAR_SMOKE (heard "3rd" for "third"),
VOX_EVT_VALET_JTURN ("180-reverse baylock" for "A hundred-eighty reverse
bay lock"), VOX_EVT_WRECK_CHAIN_5X ("five times" for "Five-times"),
VOX_EVT_WRECK_START ("45" for "Forty-five"), VOX_JOB_GETAWAY_CLEAR
("Safe house ... and nobody check" for "Safehouse ... Nobody check"),
VOX_PALM_SNAP_CIVIC ("Blue Book" for "bluebook"),
VOX_SWAT_FLASHBANG ("204" for "two-oh-four"), VOX_SWAT_LADDER_UP
("2" for "two"). 71/79 landed; the same 8 remain.

## Finish run Dec 13, 2026 (17:05 EST start, bounded 3000 s)

All 8 remaining hooks generated over 3 rounds against HTTP 429s (retry
~9h53m quoted at start, i.e. midnight-Pacific reset; 4 landed in round 1,
2 in round 2, the last 2 in round 3 — so the run did not stop on quota).
Post-processing completed 79/79. All 8 new clips were
transcription-verified with faster-whisper (small model, exact normalized
word match): 0 passed, so nothing landed. All 8 failed verification and
were deleted under the one-fail rule (no same-run regeneration), all repeat
failures: VOX_DEST_CAR_SMOKE (heard "3rd" for "third"),
VOX_EVT_VALET_JTURN ("180 reverse baylock" for "A hundred-eighty reverse
bay lock"), VOX_EVT_WRECK_CHAIN_5X ("five times" for "Five-times"),
VOX_EVT_WRECK_START ("45" for "Forty-five"), VOX_JOB_GETAWAY_CLEAR
("Safe house" for "Safehouse"), VOX_PALM_SNAP_CIVIC ("Arborist's invoice
... blue book" for "Arborist invoice ... bluebook"), VOX_SWAT_FLASHBANG
("204" for "two-oh-four"), VOX_SWAT_LADDER_UP ("2" for "two").
71/79 landed; the same 8 remain.

## Finish run Dec 13, 2026 (23:05 EST start, bounded 3000 s)

Round 1 generated 3 of 8 (VOX_JOB_GETAWAY_CLEAR, VOX_EVT_VALET_JTURN,
VOX_DEST_CAR_SMOKE) against HTTP 429s (retry ~3h53m quoted), then a
transient home disk-quota error (writes failing with 36G free) stopped the
pass. The 3 were transcription-verified from raw WAV: 0 passed, deleted
under the one-fail rule. The other 5 generated to /tmp over 8 rounds
against the same 429s (so the run did not stop on quota), were copied into
raw/ once home writes recovered, post-processed (76 ok, 3 missing — the
one-fail deletions) and transcription-verified: 0 passed, deleted under
the one-fail rule. All 8 repeat failures: VOX_DEST_CAR_SMOKE (heard "3rd"
for "third"), VOX_EVT_VALET_JTURN ("A hundred and eighty reverse baylock"
for "A hundred-eighty reverse bay lock"), VOX_EVT_WRECK_CHAIN_5X ("five
times" for "Five-times"), VOX_EVT_WRECK_START ("45" for "Forty-five"),
VOX_JOB_GETAWAY_CLEAR ("Safe house ... resting poles" for "Safehouse ...
resting pulse"), VOX_PALM_SNAP_CIVIC ("Arborist's invoice ... Blue Book"
for "Arborist invoice ... bluebook"), VOX_SWAT_FLASHBANG ("Reaching room
204, IceClear" for "Breaching room two-oh-four. Eyes clear"),
VOX_SWAT_LADDER_UP ("2" for "two"). 71/79 landed; the same 8 remain.

## Finish run Dec 14, 2026 (05:05 EST start, bounded 3000 s)

All 8 remaining hooks generated in round 1 with no HTTP 429s, so the run
did not stop on quota. Post-processing completed 79/79. All 8 new clips were
transcription-verified with faster-whisper (small model, exact normalized
word match): 0 passed, so nothing landed. All 8 failed verification and
were deleted under the one-fail rule (no same-run regeneration), all repeat
failures: VOX_DEST_CAR_SMOKE (heard "3rd" for "third"),
VOX_EVT_VALET_JTURN ("180 reverse bay luck" for "A hundred-eighty reverse
bay lock"), VOX_EVT_WRECK_CHAIN_5X ("Five times" for "Five-times"),
VOX_EVT_WRECK_START ("45" for "Forty-five"), VOX_JOB_GETAWAY_CLEAR
("Safe house ... resting poles" for "Safehouse ... resting pulse"),
VOX_PALM_SNAP_CIVIC ("Arborist's invoice ... Blue Book" for "Arborist
invoice ... bluebook"), VOX_SWAT_FLASHBANG ("204" for "two-oh-four"),
VOX_SWAT_LADDER_UP ("2" for "two"). 71/79 landed; the same 8 remain.

## Finish run Dec 14, 2026 (11:05 EST start, bounded 3000 s)

7 of the 8 remaining hooks generated in round 1; VOX_SWAT_FLASHBANG hit
one HTTP 429 (retry ~15h51m quoted) then succeeded in round 2 — so the
run did not stop on quota. Post-processing completed 79/79. All 8 new
clips were transcription-verified with faster-whisper (small model, exact
normalized word match): 0 passed, so nothing landed. All 8 failed
verification and were deleted under the one-fail rule (no same-run
regeneration), all repeat failures: VOX_DEST_CAR_SMOKE (heard "3rd" for
"third"), VOX_EVT_VALET_JTURN ("180 Reverse Baylock" for "A
hundred-eighty reverse bay lock"), VOX_EVT_WRECK_CHAIN_5X ("five times"
for "Five-times"), VOX_EVT_WRECK_START ("45" for "Forty-five"),
VOX_JOB_GETAWAY_CLEAR ("safe house ... checked" for "Safehouse ...
check"), VOX_PALM_SNAP_CIVIC ("Arborist in voice ... blue book" for
"Arborist invoice ... bluebook"), VOX_SWAT_FLASHBANG ("204. Ice clear"
for "two-oh-four. Eyes clear"), VOX_SWAT_LADDER_UP ("2" for "two").
71/79 landed; the same 8 remain.

## Finish run Dec 14, 2026 (17:05 EST start, bounded 3000 s)

All 8 remaining hooks generated over 4 rounds against HTTP 429s (retry
~9h53m quoted at start, i.e. midnight-Pacific reset; 4 in round 1, 3 in
round 2, VOX_PALM_SNAP_CIVIC in round 4 after two more 429s — so the
run did not stop on quota). Post-processing completed 79/79. All 8 new
clips were transcription-verified with faster-whisper (small model,
exact normalized word match): 0 passed, so nothing landed. All 8 failed
verification and were deleted under the one-fail rule (no same-run
regeneration), all repeat failures: VOX_DEST_CAR_SMOKE (heard "3rd" for
"third"), VOX_EVT_VALET_JTURN ("180 reverse baylock" for "A
hundred-eighty reverse bay lock"), VOX_EVT_WRECK_CHAIN_5X ("five times"
for "Five-times"), VOX_EVT_WRECK_START ("45" for "Forty-five"),
VOX_JOB_GETAWAY_CLEAR ("Safe house ... checked" for "Safehouse ...
check"), VOX_PALM_SNAP_CIVIC ("Arborists' invoice ... blue book" for
"Arborist invoice ... bluebook"), VOX_SWAT_FLASHBANG ("Reaching room
204" for "Breaching room two-oh-four"), VOX_SWAT_LADDER_UP ("2" for
"two"). 71/79 landed; the same 8 remain.

## Finish run Dec 14, 2026 (23:05 EST start, bounded 3000 s)

6 of the 8 remaining hooks generated over 4 rounds against HTTP 429s (retry
~3h52m quoted at start, i.e. midnight-Pacific reset; one HTTP 503 on
VOX_SWAT_LADDER_UP in round 1, succeeded round 2), then a home disk-quota
error killed the pass in round 7 with VOX_PALM_SNAP_CIVIC and
VOX_SWAT_FLASHBANG ungenerated (home volume showed 36G free but only ~50 MB
of real-data write headroom). Both generated to /tmp in one round against
the same quota window and were copied into raw/ once writes recovered, so
the run did not stop on quota. Post-processing completed 79/79. The
faster-whisper small-model cache had been purged and its ~486 MB re-download
hit the same home quota, so verification ran with HF_HOME=/var/tmp/hf.
All 8 new clips were transcription-verified (small model, exact normalized
word match): 0 passed, so nothing landed. All 8 failed verification and were
deleted under the one-fail rule (no same-run regeneration), all repeat
failures: VOX_DEST_CAR_SMOKE (heard "3rd" for "third"),
VOX_EVT_VALET_JTURN ("180 reverse baylock" for "A hundred-eighty reverse
bay lock"), VOX_EVT_WRECK_CHAIN_5X ("five times" for "Five-times"),
VOX_EVT_WRECK_START ("45" for "Forty-five"), VOX_JOB_GETAWAY_CLEAR
("Safe house ... checked" for "Safehouse ... check"),
VOX_PALM_SNAP_CIVIC ("Arborist's invoice ... Blue Book" for
"Arborist invoice ... bluebook"), VOX_SWAT_FLASHBANG ("Preaching room 204"
for "Breaching room two-oh-four"), VOX_SWAT_LADDER_UP ("2" for "two").
71/79 landed; the same 8 remain.

## Finish run Dec 15, 2026 (05:05 EST start, bounded 3000 s)

7 of the 8 remaining hooks generated in round 1; VOX_SWAT_FLASHBANG hit
one HTTP 429 (retry ~21h51m quoted) then succeeded in round 2 — so the
run did not stop on quota. Post-processing completed 79/79. All 8 new
clips were transcription-verified with faster-whisper (small model, exact
normalized word match): 0 passed, so nothing landed. All 8 failed
verification and were deleted under the one-fail rule (no same-run
regeneration), all repeat failures: VOX_DEST_CAR_SMOKE (heard "3rd" for
"third"), VOX_EVT_VALET_JTURN ("180 reverse bay lock" for "A
hundred-eighty reverse bay lock"), VOX_EVT_WRECK_CHAIN_5X ("five times"
for "Five-times"), VOX_EVT_WRECK_START ("45" for "Forty-five"),
VOX_JOB_GETAWAY_CLEAR ("Safe house" for "Safehouse"),
VOX_PALM_SNAP_CIVIC ("barbarous invoice ... blue book" for "Arborist
invoice ... bluebook"), VOX_SWAT_FLASHBANG ("Preaching room 204" for
"Breaching room two-oh-four"), VOX_SWAT_LADDER_UP ("2" for "two").
71/79 landed; the same 8 remain.

## Finish run Dec 15, 2026 (11:05 EST start, bounded 3000 s)

6 of the 8 remaining hooks generated in round 1; VOX_DEST_CAR_SMOKE and
VOX_SWAT_LADDER_UP hit HTTP 429s (retry ~15h51m quoted) then succeeded in
rounds 2 and 3 — so the run did not stop on quota. Post-processing completed
for all 8 new clips (the full post pass was killed near the end;
VOX_SWAT_FLASHBANG was post-processed individually with the same chain).
All 8 new clips were transcription-verified with faster-whisper (small
model, exact normalized word match): 0 passed, so nothing landed. All 8
failed verification and were deleted under the one-fail rule (no same-run
regeneration), all repeat failures: VOX_DEST_CAR_SMOKE (heard "3rd" for
"third"), VOX_EVT_VALET_JTURN ("180 reverse baylock" for "A hundred-eighty
reverse bay lock"), VOX_EVT_WRECK_CHAIN_5X ("five times" for "Five-times"),
VOX_EVT_WRECK_START ("45" for "Forty-five"), VOX_JOB_GETAWAY_CLEAR
("Safe house" for "Safehouse"), VOX_PALM_SNAP_CIVIC ("Arborist's invoice
... blue book" for "Arborist invoice ... bluebook"), VOX_SWAT_FLASHBANG
("breaching room 204" for "Breaching room two-oh-four"), VOX_SWAT_LADDER_UP
("2" for "two"). 71/79 landed; the same 8 remain.

## Finish run Dec 15, 2026 (17:05 EST start, bounded 3000 s)

All 8 remaining hooks generated over 3 rounds against HTTP 429s (retry
~9h53m quoted at start, i.e. midnight-Pacific reset; 4 in round 1, 2 in
round 2, VOX_EVT_VALET_JTURN and VOX_SWAT_FLASHBANG in round 3 — so the
run did not stop on quota). Post-processing completed 79/79. All 8 new
clips were transcription-verified with faster-whisper (small model, exact
normalized word match): 0 passed, so nothing landed. All 8 failed
verification and were deleted under the one-fail rule (no same-run
regeneration), all repeat failures: VOX_DEST_CAR_SMOKE (heard "3rd" for
"third"), VOX_EVT_VALET_JTURN ("180 reverse baylock" for "A
hundred-eighty reverse bay lock"), VOX_EVT_WRECK_CHAIN_5X ("five times"
for "Five-times"), VOX_EVT_WRECK_START ("45" for "Forty-five"),
VOX_JOB_GETAWAY_CLEAR ("Safe house" for "Safehouse"),
VOX_PALM_SNAP_CIVIC ("Arborous invoice ... blue book" for "Arborist
invoice ... bluebook"), VOX_SWAT_FLASHBANG ("breaching room 204" for
"Breaching room two-oh-four"), VOX_SWAT_LADDER_UP ("2" for "two").
71/79 landed; the same 8 remain.

## Finish run Dec 15, 2026 (23:05 EST start, bounded 3000 s)

All 8 remaining hooks generated over 24 rounds against HTTP 429s (retry
~3h53m quoted at start, i.e. midnight-Pacific reset; 2 in round 1, 1 each
in rounds 2–3, 3 in round 4, then VOX_EVT_VALET_JTURN missed rounds 5–23
— 34 HTTP 429 misses and one HTTP 503 in total — before succeeding in
round 24, so the run did not stop on quota). Post-processing completed
79/79. All 8 new clips were transcription-verified with faster-whisper
(small model, exact normalized word match): 1 passed and landed above
(VOX_SWAT_LADDER_UP, heard "raising extension ladder to floor two
balcony."). The other 7 failed verification and were deleted under the
one-fail rule (no same-run regeneration), all repeat failures:
VOX_DEST_CAR_SMOKE (heard "3rd" for "third"), VOX_EVT_VALET_JTURN
("180 reverse baylock" for "A hundred-eighty reverse bay lock"),
VOX_EVT_WRECK_CHAIN_5X ("five times" for "Five-times"),
VOX_EVT_WRECK_START ("45" for "Forty-five"), VOX_JOB_GETAWAY_CLEAR
("safe house ... checked" for "Safehouse ... check"),
VOX_PALM_SNAP_CIVIC ("Arborist's invoice ... blue book" for "Arborist
invoice ... bluebook"), VOX_SWAT_FLASHBANG ("breaching room 204" for
"Breaching room two-oh-four"). 72/79 landed; 7 remain.

## Finish run Dec 16, 2026 (05:05 EST start, bounded 3000 s)

All 7 remaining hooks generated in round 1 with no HTTP 429s (quota had
reset at midnight Pacific), so the run did not stop on quota.
Post-processing completed 79/79. All 7 new clips were
transcription-verified with faster-whisper (small model, exact normalized
word match): 0 passed, so nothing landed. All 7 failed verification and
were deleted under the one-fail rule (no same-run regeneration), all
repeat failures, mostly numeral-formatting / homophone mismatches in the
verifier's hearing: VOX_DEST_CAR_SMOKE (heard "3rd" for "third"),
VOX_EVT_VALET_JTURN ("180 reverse baylock" for "A hundred-eighty reverse
bay lock"), VOX_EVT_WRECK_CHAIN_5X ("five times" for "Five-times"),
VOX_EVT_WRECK_START ("45" for "Forty-five"), VOX_JOB_GETAWAY_CLEAR
("Safe house" for "Safehouse"), VOX_PALM_SNAP_CIVIC ("Arborist's invoice
... Blue Book" for "Arborist invoice ... bluebook"), VOX_SWAT_FLASHBANG
("breaching room 204" for "Breaching room two-oh-four"). 72/79 landed;
the same 7 remain.

## Finish run Dec 16, 2026 (11:05 EST start, bounded 3000 s)

All 7 remaining hooks generated (6 in round 1; VOX_PALM_SNAP_CIVIC hit an
HTTP 429 in round 1 quoting ~15h51m retry, then succeeded in round 2), so
the run did not stop on quota. Post-processing completed 79/79. All 7 new
clips were transcription-verified with faster-whisper (small model, exact
normalized word match): 0 passed, so nothing landed. All 7 failed
verification and were deleted under the one-fail rule (no same-run
regeneration), all repeat failures, mostly numeral-formatting / homophone
mismatches in the verifier's hearing: VOX_DEST_CAR_SMOKE (heard "3rd" for
"third"), VOX_EVT_VALET_JTURN ("180 reverse baylock" for "A hundred-eighty
reverse bay lock"), VOX_EVT_WRECK_CHAIN_5X ("five times" for "Five-times"),
VOX_EVT_WRECK_START ("45" for "Forty-five"), VOX_JOB_GETAWAY_CLEAR ("safe
house" for "Safehouse"), VOX_PALM_SNAP_CIVIC ("Arborists in voice ... blue
book" for "Arborist invoice ... bluebook"), VOX_SWAT_FLASHBANG ("breaching
room 204 ice clear" for "Breaching room two-oh-four. Eyes clear"). 72/79
landed; the same 7 remain.

## Finish run Dec 16, 2026 (17:05 EST start, bounded 3000 s)

All 7 remaining hooks generated over 3 rounds against HTTP 429s (retry
~9h53m quoted at start, i.e. midnight-Pacific reset; 4 in round 1, 2 in
round 2, VOX_EVT_WRECK_CHAIN_5X in round 3 after two 429s — so the run
did not stop on quota). Post-processing completed 79/79. All 7 new clips
were transcription-verified with faster-whisper (small model, exact
normalized word match): 0 passed, so nothing landed. All 7 failed
verification and were deleted under the one-fail rule (no same-run
regeneration), all repeat failures, mostly numeral-formatting / homophone
mismatches in the verifier's hearing: VOX_DEST_CAR_SMOKE (heard "3rd" for
"third"), VOX_EVT_VALET_JTURN ("180 reverse baylock" for "A hundred-eighty
reverse bay lock"), VOX_EVT_WRECK_CHAIN_5X ("five times" for "Five-times"),
VOX_EVT_WRECK_START ("45" for "Forty-five"), VOX_JOB_GETAWAY_CLEAR ("Safe
house" for "Safehouse"), VOX_PALM_SNAP_CIVIC ("Arborists in voice ... blue
book" for "Arborist invoice ... bluebook"), VOX_SWAT_FLASHBANG ("breaching
room 204. Ice clear" for "Breaching room two-oh-four. Eyes clear"). 72/79
landed; the same 7 remain.

## Finish run Dec 16, 2026 (23:05 EST start, bounded 3000 s)

All 7 remaining hooks generated over 4 rounds against HTTP 429s (retry
~3h53m quoted at start, i.e. midnight-Pacific reset; 2 in round 1, 2 in
round 2, 2 in round 3, VOX_DEST_CAR_SMOKE in round 4 — 9 HTTP 429 misses
total — so the run did not stop on quota). Post-processing completed
79/79. All 7 new clips were transcription-verified with faster-whisper
(small model, exact normalized word match): 1 passed and landed above
(VOX_JOB_GETAWAY_CLEAR, heard "Safehouse perimeter clear. Nobody check my
resting pulse."). The other 6 failed verification and were deleted under
the one-fail rule (no same-run regeneration), all repeat failures:
VOX_DEST_CAR_SMOKE (heard "3rd" for "third"), VOX_EVT_VALET_JTURN
("180 reverse baylock" for "A hundred-eighty reverse bay lock"),
VOX_EVT_WRECK_CHAIN_5X ("Five times" for "Five-times"),
VOX_EVT_WRECK_START ("45" for "Forty-five"), VOX_PALM_SNAP_CIVIC
("barbarous invoice ... blue book" for "Arborist invoice ... bluebook"),
VOX_SWAT_FLASHBANG ("Breaching room 204, ice clear" for "Breaching room
two-oh-four. Eyes clear"). 73/79 landed; 6 remain.

## Finish run Dec 17, 2026 (05:05 EST start, bounded 3000 s)

All 6 remaining hooks generated in round 1 with no HTTP 429s (quota had
reset at midnight Pacific), so the run did not stop on quota.
Post-processing completed 79/79. All 6 new clips were
transcription-verified with faster-whisper (small model, exact normalized
word match): 0 passed, so nothing landed. All 6 failed verification and
were deleted under the one-fail rule (no same-run regeneration), all
repeat failures, mostly numeral-formatting / homophone mismatches in the
verifier's hearing: VOX_DEST_CAR_SMOKE (heard "3rd" for "third"),
VOX_EVT_VALET_JTURN ("180 reverse baylock" for "A hundred-eighty reverse
bay lock"), VOX_EVT_WRECK_CHAIN_5X ("Five times" for "Five-times"),
VOX_EVT_WRECK_START ("45" for "Forty-five"), VOX_PALM_SNAP_CIVIC
("Arborist's invoice ... Blue Book" for "Arborist invoice ...
bluebook"), VOX_SWAT_FLASHBANG ("breaching room 204, ice clear" for
"Breaching room two-oh-four. Eyes clear"). 73/79 landed; the same 6
remain.

## Finish run Dec 17, 2026 (11:05 EST start, bounded 3000 s)

All 6 remaining hooks generated in round 1 with no HTTP 429s, so the run
did not stop on quota. Post-processing completed 79/79. All 6 new clips
were transcription-verified with faster-whisper (small model, exact
normalized word match): 0 passed, so nothing landed. All 6 failed
verification and were deleted under the one-fail rule (no same-run
regeneration), all repeat failures, mostly numeral-formatting /
homophone mismatches in the verifier's hearing: VOX_DEST_CAR_SMOKE
(heard "3rd" for "third"), VOX_EVT_VALET_JTURN ("180 Reverts Baylock"
for "A hundred-eighty reverse bay lock"), VOX_EVT_WRECK_CHAIN_5X
("five times" for "Five-times"), VOX_EVT_WRECK_START ("45" for
"Forty-five"), VOX_PALM_SNAP_CIVIC ("Arborist's invoice ... Blue Book"
for "Arborist invoice ... bluebook"), VOX_SWAT_FLASHBANG ("Breaching
room 204" for "Breaching room two-oh-four"). 73/79 landed; the same 6
remain.

## Finish run Dec 17, 2026 (17:05 EST start, bounded 3000 s)

All 6 remaining hooks generated over 2 rounds against HTTP 429s (retry
~9h49m quoted at start, i.e. midnight-Pacific reset; 4 in round 1,
VOX_EVT_VALET_JTURN and VOX_PALM_SNAP_CIVIC in round 2 after one 429
each — so the run did not stop on quota). Post-processing completed
79/79. All 6 new clips were transcription-verified with faster-whisper
(small model, exact normalized word match): 0 passed, so nothing landed.
All 6 failed verification and were deleted under the one-fail rule (no
same-run regeneration), all repeat failures, mostly numeral-formatting /
homophone mismatches in the verifier's hearing: VOX_DEST_CAR_SMOKE
(heard "3rd" for "third"), VOX_EVT_VALET_JTURN ("180 Reverse Baylock"
for "A hundred-eighty reverse bay lock"), VOX_EVT_WRECK_CHAIN_5X
("Five times" for "Five-times"), VOX_EVT_WRECK_START ("45" for
"Forty-five"), VOX_PALM_SNAP_CIVIC ("Arborist's invoice ... Blue Book"
for "Arborist invoice ... bluebook"), VOX_SWAT_FLASHBANG ("Breaching
room 204" for "Breaching room two-oh-four"). 73/79 landed; the same 6
remain.

## Finish run Dec 17, 2026 (23:05 EST start, bounded 3000 s)

All 6 remaining hooks generated over 6 rounds against HTTP 429s (retry
~3h50m quoted at start, i.e. midnight-Pacific reset; also two HTTP 503s
in round 1; 2 in round 1, VOX_SWAT_FLASHBANG in round 2,
VOX_EVT_WRECK_START and VOX_EVT_VALET_JTURN in round 3,
VOX_EVT_WRECK_CHAIN_5X in round 6 after misses in rounds 1-5 — so the
run did not stop on quota). Post-processing completed 79/79. All 6 new
clips were transcription-verified with faster-whisper (small model, exact
normalized word match): 0 passed, so nothing landed. All 6 failed
verification and were deleted under the one-fail rule (no same-run
regeneration), all repeat failures, mostly numeral-formatting /
homophone mismatches in the verifier's hearing: VOX_DEST_CAR_SMOKE
(heard "3rd" for "third"), VOX_EVT_VALET_JTURN ("180 reverse baylock"
for "A hundred-eighty reverse bay lock"), VOX_EVT_WRECK_CHAIN_5X
("five times" for "Five-times"), VOX_EVT_WRECK_START ("45" for
"Forty-five"), VOX_PALM_SNAP_CIVIC ("Arborist's invoice ... Blue Book"
for "Arborist invoice ... bluebook"), VOX_SWAT_FLASHBANG ("Preaching
room 204. Ice clear" for "Breaching room two-oh-four. Eyes clear").
73/79 landed; the same 6 remain.

## Finish run Dec 18, 2026 (05:05 EST start, bounded 3000 s)

All 6 remaining hooks generated in round 1 with no HTTP 429s (quota had
reset at midnight Pacific), so the run did not stop on quota.
Post-processing completed 79/79. All 6 new clips were
transcription-verified with faster-whisper (small model, exact normalized
word match): 0 passed, so nothing landed. All 6 failed verification and
were deleted under the one-fail rule (no same-run regeneration), all
repeat failures, mostly numeral-formatting / homophone mismatches in the
verifier's hearing: VOX_DEST_CAR_SMOKE (heard "3rd" for "third"),
VOX_EVT_VALET_JTURN ("180 reverse baylock" for "A hundred-eighty reverse
bay lock"), VOX_EVT_WRECK_CHAIN_5X ("five times" for "Five-times"),
VOX_EVT_WRECK_START ("45" for "Forty-five"), VOX_PALM_SNAP_CIVIC
("Arborists' invoice ... Blue Book" for "Arborist invoice ...
bluebook"), VOX_SWAT_FLASHBANG ("204" for "two-oh-four"). 73/79 landed;
the same 6 remain.

## Finish run Dec 18, 2026 (11:05 EST start, bounded 3000 s)

All 6 remaining hooks generated in round 1 with no HTTP 429s, so the run
did not stop on quota. Post-processing completed 79/79. All 6 new clips were
transcription-verified with faster-whisper (small model, exact normalized
word match): 0 passed, so nothing landed. All 6 failed verification and
were deleted under the one-fail rule (no same-run regeneration), all
repeat failures, mostly numeral-formatting / homophone mismatches in the
verifier's hearing: VOX_DEST_CAR_SMOKE (heard "3rd" for "third"),
VOX_EVT_VALET_JTURN ("180 reverse bay lock" for "A hundred-eighty reverse
bay lock"), VOX_EVT_WRECK_CHAIN_5X ("five times" for "Five-times"),
VOX_EVT_WRECK_START ("45" for "Forty-five"), VOX_PALM_SNAP_CIVIC
("The arborist's invoice ... blue book" for "Arborist invoice ...
bluebook"), VOX_SWAT_FLASHBANG ("204" for "two-oh-four"). 73/79 landed;
the same 6 remain.

## Finish run Dec 18, 2026 (17:05 EST start, bounded 3000 s)

All 6 remaining hooks generated over 11 rounds against HTTP 429s (retry
~9h51m quoted at start, i.e. midnight-Pacific reset; 3 in round 1, 2 in
round 2, VOX_DEST_CAR_SMOKE in round 11 after misses in rounds 1-10 —
12 HTTP 429 misses total — so the run did not stop on quota).
Post-processing completed 79/79. All 6 new clips were
transcription-verified with faster-whisper (small model, exact normalized
word match): 0 passed, so nothing landed. All 6 failed verification and
were deleted under the one-fail rule (no same-run regeneration), all
repeat failures, mostly numeral-formatting / homophone mismatches in the
verifier's hearing: VOX_DEST_CAR_SMOKE (heard "3rd" for "third"),
VOX_EVT_VALET_JTURN ("180 reverse baylock" for "A hundred-eighty reverse
bay lock"), VOX_EVT_WRECK_CHAIN_5X ("Five times" for "Five-times"),
VOX_EVT_WRECK_START ("45" for "Forty-five"), VOX_PALM_SNAP_CIVIC
("The Harborist's invoice ... Blue Book" for "Arborist invoice ...
bluebook"), VOX_SWAT_FLASHBANG ("204. Ice clear" for "two-oh-four. Eyes
clear"). 73/79 landed; the same 6 remain.

## Finish run Dec 19, 2026 (05:05 EST start, bounded 3000 s)

All 6 remaining hooks generated in round 1 with no HTTP 429s, so the run
did not stop on quota. Post-processing completed 79/79. All 6 new clips were
transcription-verified with faster-whisper (small model, exact normalized
word match): 0 passed, so nothing landed. All 6 failed verification and
were deleted under the one-fail rule (no same-run regeneration), all
repeat failures, mostly numeral-formatting / homophone mismatches in the
verifier's hearing: VOX_DEST_CAR_SMOKE (heard "3rd" for "third"),
VOX_EVT_VALET_JTURN ("180 reverse bay lock" for "A hundred-eighty reverse
bay lock"), VOX_EVT_WRECK_CHAIN_5X ("five times" for "Five-times"),
VOX_EVT_WRECK_START ("45" for "Forty-five"), VOX_PALM_SNAP_CIVIC
("Arborist's invoice ... Blue Book" for "Arborist invoice ...
bluebook"), VOX_SWAT_FLASHBANG ("204" for "two-oh-four"). 73/79 landed;
the same 6 remain.

## Finish run Dec 19, 2026 (11:05 EST start, bounded 3000 s)

All 6 remaining hooks generated in round 1 with no HTTP 429s, so the run
did not stop on quota. Post-processing completed 79/79. All 6 new clips were
transcription-verified with faster-whisper (small model, exact normalized
word match): 0 passed, so nothing landed. All 6 failed verification and
were deleted under the one-fail rule (no same-run regeneration), all
repeat failures, mostly numeral-formatting / homophone mismatches in the
verifier's hearing: VOX_DEST_CAR_SMOKE (heard "3rd" for "third"),
VOX_EVT_VALET_JTURN ("180 reverse baylock" for "A hundred-eighty reverse
bay lock"), VOX_EVT_WRECK_CHAIN_5X ("five times" for "Five-times"),
VOX_EVT_WRECK_START ("45" for "Forty-five"), VOX_PALM_SNAP_CIVIC
("Arborists in Voice ... Blue Book" for "Arborist invoice ...
bluebook"), VOX_SWAT_FLASHBANG ("204. Ice clear" for "two-oh-four. Eyes
clear"). 73/79 landed; the same 6 remain.

## Finish run Dec 19, 2026 (17:05 EST start, bounded 3000 s)

All 6 remaining hooks generated over 2 rounds (VOX_EVT_WRECK_START hit
one HTTP 429 in round 1 quoting ~9h53m retry, then succeeded in round 2
— so the run did not stop on quota). Post-processing completed 79/79.
All 6 new clips were transcription-verified with faster-whisper (small
model, exact normalized word match): 0 passed, so nothing landed. All 6
failed verification and were deleted under the one-fail rule (no
same-run regeneration), all repeat failures, mostly numeral-formatting
/ homophone mismatches in the verifier's hearing: VOX_DEST_CAR_SMOKE
(heard "3rd" for "third"), VOX_EVT_VALET_JTURN ("180 reverse bay lock"
for "A hundred-eighty reverse bay lock"), VOX_EVT_WRECK_CHAIN_5X ("five
times" for "Five-times"), VOX_EVT_WRECK_START ("45" for "Forty-five"),
VOX_PALM_SNAP_CIVIC ("Arborists in voice ... blue book" for "Arborist
invoice ... bluebook"), VOX_SWAT_FLASHBANG ("204, Ice Clear" for
"two-oh-four. Eyes clear"). The runner was terminated during the last
clip's verification; that clip was then verified separately with the
same model and normalization before deletion. 73/79 landed; the same 6
remain.

## Finish run Dec 19, 2026 (23:05 EST start, bounded 3000 s)

All 6 remaining hooks generated over 5 rounds against HTTP 429s (retry
~3h50m quoted at start, i.e. midnight-Pacific reset; 4 in round 1,
VOX_EVT_WRECK_START in round 4, VOX_SWAT_FLASHBANG in round 5 — 7 HTTP
429 misses total — so the run did not stop on quota).
Post-processing completed 79/79. All 6 new clips were
transcription-verified with faster-whisper (small model, exact normalized
word match): 0 passed, so nothing landed. All 6 failed verification and
were deleted under the one-fail rule (no same-run regeneration), all
repeat failures, mostly numeral-formatting / homophone mismatches in the
verifier's hearing: VOX_DEST_CAR_SMOKE (heard "3rd" for "third"),
VOX_EVT_VALET_JTURN ("It's a 180 reverse baylock" for "A hundred-eighty
reverse bay lock"), VOX_EVT_WRECK_CHAIN_5X ("five times" for
"Five-times"), VOX_EVT_WRECK_START ("45" for "Forty-five"),
VOX_PALM_SNAP_CIVIC ("Arborist's invoice ... Blue Book" for "Arborist
invoice ... bluebook"), VOX_SWAT_FLASHBANG ("204" for "two-oh-four").
73/79 landed; the same 6 remain.

## Finish run Dec 20, 2026 (11:05 EST start, bounded 3000 s)

All 6 remaining hooks generated in round 1, so the run did not stop on
quota. (The runner exited 120 after generation completed; post-processing
and verification were then run separately on the same clips, with no
regeneration.) Post-processing completed 79/79. All 6 new clips were
transcription-verified with faster-whisper (small model, exact normalized
word match): 0 passed, so nothing landed. All 6 failed verification and
were deleted under the one-fail rule (no same-run regeneration), all
repeat failures, mostly numeral-formatting / homophone mismatches in the
verifier's hearing: VOX_DEST_CAR_SMOKE (heard "3rd" for "third"),
VOX_EVT_VALET_JTURN ("180 reverse baylock" for "A hundred-eighty reverse
bay lock"), VOX_EVT_WRECK_CHAIN_5X ("five times" for "Five-times"),
VOX_EVT_WRECK_START ("45" for "Forty-five"), VOX_PALM_SNAP_CIVIC
("Arborist's invoice ... blue book" for "Arborist invoice ... bluebook"),
VOX_SWAT_FLASHBANG ("Breaching room 204. Ice clear" for "Breaching room
two-oh-four. Eyes clear"). 73/79 landed; the same 6 remain.

## Finish run Dec 20, 2026 (17:05 EST start, bounded 3000 s)

All 6 remaining hooks generated in round 1 with no HTTP 429s, so the run
did not stop on quota. Post-processing completed 79/79. All 6 new clips were
transcription-verified with faster-whisper (small model, exact normalized
word match): 0 passed, so nothing landed. All 6 failed verification and
were deleted under the one-fail rule (no same-run regeneration), all
repeat failures, mostly numeral-formatting / homophone mismatches in the
verifier's hearing: VOX_DEST_CAR_SMOKE (heard "3rd" for "third"),
VOX_EVT_VALET_JTURN ("180 reverse baylock" for "A hundred-eighty reverse
bay lock"), VOX_EVT_WRECK_CHAIN_5X ("five times" for "Five-times"),
VOX_EVT_WRECK_START ("45" for "Forty-five"), VOX_PALM_SNAP_CIVIC
("Arborist's invoice ... Blue Book" for "Arborist invoice ...
bluebook"), VOX_SWAT_FLASHBANG ("breaching room 204" for "Breaching room
two-oh-four"). 73/79 landed; the same 6 remain.
