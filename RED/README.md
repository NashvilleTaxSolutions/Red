# RED

## Getting started

Requires Node.js and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. To create a production build, run:

```sh
npm run build
```

To serve the production build locally, run `npm run preview` after building.

## Mobile controls implementation notes

### Files changed

- `src/ui/UI.ts` — class-aware mobile actions, held-button cleanup, and persisted control settings.
- `src/core/InputManager.ts` — joystick resizing/orientation cleanup while keeping movement in the existing input path.
- `src/game/Game.ts` — exposes existing action cooldown/readiness state to the HUD.
- `src/player/Player.ts` — exposes dodge recovery and equips the Mage's configured staff after its rig loads.
- `src/styles.css` — landscape-first touch layout, safe-area spacing, portrait hint, and responsive fantasy control styling.
- `README.md` — setup and test notes.

### Emulated checks

Tested with Playwright Chromium touch emulation (not physical devices) at:

- 640 × 360 — compact phone landscape
- 844 × 390 — phone landscape
- 932 × 430 — wide phone landscape
- 1024 × 768 — tablet landscape
- 390 × 844 — portrait, then rotated back to landscape without reloading

The emulated checks verified visible controls and non-overlapping touch targets, responsive rotation, simultaneous joystick/action input and joystick recentering, one-tap attack dispatch, held-block release on focus loss, persisted settings, Mage spell casting (mana spent), the Knight ultimate appearing after equipping its required weapon, and hidden touch controls in a desktop mouse viewport.

### Remaining limitations

- Physical touch hardware and real notch/gesture safe-area insets were unavailable. Safe-area CSS is applied, but device-specific inset behavior still needs physical-device verification.
- Ranger, Assassin, and Paladin remain unavailable in character selection because their combat kits are not implemented. Their requested class-specific actions are therefore not exposed.
- Dwarf is a race using the existing Knight combat kit, not a separate class. Axe labels appear when a Dwarf equips an axe; no new combat ability is added.
- Mage currently has one implemented arcane bolt, so there is no spell-selection control. Ranged aiming, bow draw/release, and arrow selection are not implemented.

## Gameplay attachment and companion fixes

### Files changed

- `src/player/WeaponMount.ts` — replaces the generic bounds-centered weapon transform with a grip-origin mount and a real grip-to-tip blade axis.
- `src/player/Player.ts` — resolves the Knight to `hand_R`, Dwarf to `RightHand`, and Mage to `ElfWeaponSocket`; clears and sequences weapon loads, prevents duplicate/replaced models, and rotates the player toward movement.
- `src/game/Game.ts` — passes the player-facing yaw into the companion system.
- `src/creatures/Creature.ts` — adds a dedicated companion-follow target, distance-based walk/run/catch-up movement, and an explicit sane teleport fallback.
- `src/creatures/CreatureSystem.ts` — calculates a right-side, slightly behind-player follow offset in world space and supplies it to the tamed wolf.

### Root causes fixed

The sword was being mounted with a generic world-oriented transform and was not cleared consistently at the beginning of re-equips. This could leave stale or duplicate weapon roots while the procedural and imported Knight rigs swapped asynchronously. The mount also used a fixed grip offset instead of placing the modeled grip directly at the selected animated socket.

The companion was following the player's exact collider position and separating/catch-up logic was split across an unconditional translation and the normal creature AI update. This could place the wolf in the player's center, fight the physics controller, or look inconsistent during movement. The companion now receives one player-facing world-space follow target beside and behind the player, moves with delta-frame-scaled speed, rotates toward that target, and only uses a distant rescue teleport at an extreme separation.

### Local verification

`npm run build` passes. Browser verification was performed with Playwright Chromium touch emulation at 844×390 and 640×360. Evidence captures were taken for standing, walking, and the equipped Buster Sword; the Knight showed no runtime weapon socket errors after the socket correction. Knight movement and companion state updates were exercised, and the companion remained separate while following. Mage staff casting was retested after the attachment change.

Additional browser checks verified:

- the Knight action buttons dispatch attack, dodge, and held block cleanup;
- Buster Sword and axe equipment update the mobile action cluster;
- Buster Sword remains equipped after a browser reload and Continue;
- Dwarf Axe labels and the Buster ERUPTION control appear correctly;
- Mage casting spends 22 mana with no runtime weapon or staff errors;
- sustained player movement allows the wolf to catch up and return to following/exploring beside the player;
- no companion or sword runtime errors occurred in the final verification run.

Physical touch hardware and a real mobile GPU/browser were not available. Uneven-terrain and obstacle-clipping behavior may need a final physical-device pass. No commit, push, or deployment was made for this fix.

## Knight weapon grip, auto-run, and portal transitions

### Root causes and implementation

The Knight GLB has an animated `hand_R` bone in the `clavicle_R` → `upperarm_R` → `forearm_R` → `hand_R` hierarchy, but no dedicated weapon socket. The earlier mount treated the weapon as a bounds-centered model with a generic axis. That did not use the imported hand's orientation or the modeled palm location; the Broadsword's grip is at the maximum-Z end, while the Buster Sword's length axis is diagonal in its source geometry.

`src/player/WeaponMount.ts` now measures each weapon along its configured source axis, derives its grip-to-tip vector from mesh geometry, and exposes a shared placement helper. The helper resolves the palm center from vertices weighted to the actual hand bone and expresses the placement in that bone's local space. `src/player/Player.ts` mounts the weapon to the loaded animated bone and recalculates placement when the procedural rig is replaced by the imported rig. `src/player/WeaponConfig.ts` contains the per-weapon grip end, axis, offset, and scale settings. Mage staff placement continues through its existing `ElfWeaponSocket` path. The browser animation preview uses the same helper as gameplay.

Auto-run is enabled by default and composes forward movement with the existing keyboard or joystick steering vector. It uses the character's configured run speed without draining stamina. Opening a game panel, death/respawn, eruption, or a floor transition pauses normal movement. The auto-run setting is persisted with the existing mobile-control settings under `red-mobile-controls-v1`.

Portals now activate when the player enters the existing world-space trigger volume; interaction remains available for other objects. A per-entry guard prevents repeated activation, locked floors retain their boss requirement and explain why they are sealed, and the existing short transition fade is used before changing floors. The physical staircase progression code was not changed.

### Files changed

- `src/player/WeaponMount.ts` — geometry-derived grip axis and shared hand/palm placement.
- `src/player/Player.ts` — applies the grip placement to the current animated rig and adds the auto-run locomotion mode.
- `src/player/WeaponConfig.ts` — correct Broadsword grip end and Buster Sword diagonal axis, plus per-weapon grip data.
- `src/animation-preview.ts` — uses the gameplay grip helper for the imported Knight and Broadsword.
- `src/game/Game.ts` — auto-run input composition and automatic portal entry/locking.
- `src/ui/UI.ts` — persisted auto-run setting and portal transition overlay.
- `src/styles.css` — portal fade styling.
- `docs/evidence/knight-weapon-*.png` — front, side, and rear browser captures.
- `README.md` — implementation and verification notes.

### Verification

- `npm run build` passes. Vite reports the existing large-chunk warning; there is no separate `test` script in `package.json`.
- Chromium browser captures of the actual imported Knight GLB with the gameplay Broadsword were taken at 1600 × 900 in front, side, and rear views. These show the weapon attached at the right hand in the preview using the same placement helper as gameplay:

  ![Knight holding the Broadsword, front view](docs/evidence/knight-weapon-front.png)
  ![Knight holding the Broadsword, side view](docs/evidence/knight-weapon-side.png)
  ![Knight holding the Broadsword, rear view](docs/evidence/knight-weapon-rear.png)

- Headless Chromium gameplay checks at 960 × 540 and 1280 × 720 confirmed default auto-run input `(0, -1)`, `Run` locomotion, and 2.90 m/s reported controller velocity. Keyboard steering changed the input to `(-0.707, -0.707)`.
- Touch emulation at 844 × 390 confirmed the joystick steers while auto-run supplies forward input; releasing it returned input to `(0, -1)`.
- The auto-run setting was checked as enabled by default, disabled in Settings, and remained disabled after browser reload and Continue. Opening Settings paused movement.
- Runtime controls dispatched block, dodge, light attack, and heavy attack. Runtime equipment checks mounted both the Buster Sword and Amber Crescent Axe to `hand_R`; the Mage Crystal Staff remained available and spell casting consumed the expected 22 mana.
- Portal integration was exercised in the running browser by placing the player at the actual portal coordinates through a temporary test-only browser hook and calling the game's entry-volume handler. The locked Ashen Sanctuary displayed its boss-lock explanation without transitioning; entering the unlocked Floor 1 portal showed the fade, transitioned to Floor 1 once, and settled with no active transition.
- No browser page errors were reported during these checks.

### Remaining limitations

- Browser rendering used headless Chromium with SwiftShader, not a physical phone or a hardware-accelerated browser. The portal integration check exercised the real trigger and transition code at the portal coordinates, but did not physically walk the full route from spawn into the trigger; software-rendered gameplay advanced too slowly for that route test.
- The angle screenshots show the imported Knight in its bind pose. Gameplay movement and combat inputs were exercised, but a screenshot sequence of the sword through every individual idle, run, attack, block, and dodge animation was not captured.
- The physical staircase was left unchanged and was not independently traversed in this final verification.
