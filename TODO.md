# CleanFrame setup on my own Frame TV (started 2026-12-20)

Plan: CleanFrame + Samsung tracking off + Pi-hole. Fallback: Apple TV 4K box if not satisfying.
Apps wanted: Netflix, YouTube, Spotify, Apple TV, Prime Video, Disney+.
Guide: docs/agent-tv-setup-guide.md

## Done
- [x] Fix local pnpm 12 (native binary link via install.js)
- [x] Read setup guide; research alternatives

- [x] Short "Spotify" label (app/device.js SHORT_NAMES), reinstalled + relaunched 2026-12-20

- [x] Dock: centre 6 apps without scrolling; no "remembered" app highlight when focus is in top controls (app/main.js); checks + 633 browser checks pass; installed 2026-12-20

- [x] TV Settings → org.tizen.menu on Tizen 9 (verified visible on this TV); test updated; installed 2026-12-20

- [x] New build confirmed on TV (controls, centring, highlight, TV Settings)
- [x] Home controls reduced to Settings + Inputs (Art Mode, All apps hidden; browser harness re-enables them); 633 checks pass; installed 2026-12-20

- [x] Return to CF (Home) closes panels and focuses last app opened from CF; checks 634 pass; installed 2026-12-20

- [x] Date and time setting (Date and time / Time only / Date only / None), 24h clock; own panel; settings rows 54px; 634 checks pass; installed 2026-12-20

- [x] Wider gap between date and time (.clock-gap); 634 checks pass; installed 2026-12-20

## Next (as of 2026-12-20)
- [x] TV restart after interrupted debug launch; no leftover sdb debug process
- [x] Personal defaults: app/defaults.js (first-run only: Forest mist, hourly rotation, Clear tint, hide controls 20 s, idle 70%, app order) from tmp/sc12.png; harness sets {}; 634 checks pass; verified in preview. Not yet installed on TV (no effect on existing saved prefs anyway).
- [x] Committed 2026-12-20 (4 semantic commits + TODO/package-lock). Owner always pushes himself — never push.
- [x] Full mains restart test 2026-12-20: Power -> Art Mode; Home -> Samsung Home; Home -> CF (startup still CF). Expected Power from Art Mode -> CF directly (verified earlier from standby); Power x2 after mains cut -> CF confirmed by owner
- [ ] 2nd Frame later: needs its own DUID added to a distributor cert (regenerate with both DUIDs, same author cert), own Developer Mode/IP; native Home helper must be re-checked for that model/firmware (do not reuse original.json).
- [x] TV privacy: Viewing Information Services + Interest-Based Ads off. Voice: no built-in mic on LS03F (far-field N/A per spec sheet), no Voice Wake-up/Voice Recognition setting; only remote push-to-talk mic, consent never given — don't press the mic button; optionally block Samsung voice/Bixby domains in Pi-hole
- [x] Stage 1: record model, firmware, TV IP, Mac IP (private record in .local/)
- [x] Stage 2 (2025 path: Apps tab → very bottom → App Settings gear → 123 → 12345): Developer Mode (Apps → App Settings → 12345, Host PC IP = Mac IP)
- [x] Stage 3: SDB connect (port 26101), capabilities, installed-app list
- [x] Stage 4 (profile cleanframe-home; app id vsSN2WrznA.CleanFrame; signing.json done; author cert backed up in vault): own Samsung certificate profile (author + distributor with TV DUID)
- [x] Stage 5 (0.9.0 installed + launched 2026-12-20; visual check pending): .local/signing.json, build, sign, install CleanFrame
- [x] Stage 6 (shortcuts edited, Stremio removed, Spotify added): test shortcuts + route back to Samsung Home
- [x] Stage 7 prep: route open, inspection OK, helper adapted (.local/native-home), original.json saved, recovery copy ~/CleanFrame-recovery (query tested)
- [x] Stage 8: APPLIED 2026-12-20 (Home op + home_appid = vsSN2WrznA.CleanFrame); Home from apps+Samsung screens OK; Power from Art Mode → CF OK; Home from Art Mode → Samsung Home first (2 presses, known PR #36); full mains restart test pending native Home + autostart, only if compatible; needs explicit approval
- [ ] Pi-hole on TV network (after all apps are installed); manual DNS on TV
