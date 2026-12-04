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
