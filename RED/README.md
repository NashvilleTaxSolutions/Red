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
