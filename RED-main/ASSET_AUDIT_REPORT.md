# R.E.D. Asset Audit Report

## Scope and evidence

This report combines the earlier source/archive inventory with a visual and isolated Three.js compatibility review. No assets were downloaded, re-extracted, moved, deleted, or integrated. The original ZIP files remain intact. No gameplay, character configuration, save data, or asset manifest was changed. The visual review added generated previews and loader diagnostics under `asset-review-previews/`; the original model and archive files were not edited.

The audit parsed GLB/GLTF JSON, accessors, skins, animation definitions, embedded image data, and archive member lists. The follow-up review rendered the actual local candidates through the project's Three.js `GLTFLoader` in an isolated Chromium scene, using lighting based on `src/asset-preview.ts`. Animation clips were played with `AnimationMixer` and checked for changed bones. These checks verify asset parsing, rendering, materials, and clip playback in the isolated preview only; they are not a full R.E.D. gameplay test.

## Project and asset locations

- Git root: `/workspaces/RED`
- Branch: `main`
- Vite application root: `/workspaces/RED/RED-restore/RED-main/RED`
- A second restored copy exists at `/workspaces/RED/RED-restore/RED-main/RED-restore/RED-main/RED`. Its `package.json` and `index.html` matched the first copy. It is a duplicate staging tree, not a second independent game.
- Prepared source assets: `/workspaces/RED/source-assets/`
- Existing game asset manifest: `RED-restore/RED-main/RED/public/assets/ASSET_MANIFEST.md`
- Generated visual-review outputs: `/workspaces/RED/asset-review-previews/`

The checkout already contained a large staged restoration before this audit. That state was left untouched. The only file created by this audit is this report.

## Archives inspected

Each archive was listed before its contents were assessed. No archive was extracted during this audit.

| Archive | Compressed bytes | Members | Uncompressed bytes | Contents / finding |
| --- | ---: | ---: | ---: | --- |
| `RED-main (2).zip` | 155,400,115 | 229 | 208,450,704 | Game snapshot: 30 GLBs, 9 GLTFs, 4 FBXs, 9 GLTF buffers, source, and project files. |
| `free-dark-fantasy-weapons-3d-glb.zip` | 519,352,146 | 54 | 537,223,544 | 52 GLBs (26 designs, standard and `-raw` variants), README, and CC0 license. |
| `source-assets/noobozkurt-dark-fantasy-weapons/anime-axe-kit_fbx.zip` | 6,483,219 | 24 | 6,651,697 | Four axe FBXs, 19 PNGs (textures/previews), and one JSON manifest. No license/attribution statement was found in the archive. |
| `source-assets/noobozkurt-dark-fantasy-weapons/anime-greatsword-kit_fbx (1).zip` | 8,631,711 | 27 | 8,836,487 | Four greatsword FBXs, 22 PNGs (textures/previews), and one JSON manifest. No license/attribution statement was found in the archive. |

SHA-256 values recorded during inspection:

| Archive | SHA-256 |
| --- | --- |
| `RED-main (2).zip` | `07eb213f25ffd6a3a1a775adf9bc4cb3145330f5ba0ed4e818f1f2ea27a80e79` |
| `free-dark-fantasy-weapons-3d-glb.zip` | `9f71b873d63fca5ab72b0097a7c3a35d54caf41510191e2d4418e09233eabbe1` |
| `anime-axe-kit_fbx.zip` | `b3c28b660a0f0303742051912350be61c172fee8f7fcf4efc6cac3b0467677a9` |
| `anime-greatsword-kit_fbx (1).zip` | `5612f23a074676f4b0eafb75daf74f4b0b85a729d1ca26cd2bea3e244d25abed` |

The project archive is the restored game source, not a new game asset pack. The two nested weapon-kit archives were inspected in place. The main 519 MB weapon ZIP was not copied into the game or extracted again.

## Inventory totals and counting rules

- **Four ZIP archives** were found in the audited workspace: one game snapshot and three weapon-source archives.
- **69 distinct source-pack model contents** were identified: 61 GLB contents and 8 FBX contents. This counts the 26 Noobozkurt designs once each (their raw/standard pairs are variants), the other source GLBs, and the eight kit FBXs. It excludes restored game models.
- `source-assets/` contains 62 GLB file paths. Two `anime-greatsword-kit` GLBs are byte-identical, so those paths represent one model content.
- Across the workspace, staging/restored copies, and archive members, the broad inventory counted **319 model-file occurrences** and **106 unique exact-content models** (85 GLB, 9 GLTF, and 12 FBX). The occurrence count includes duplicates and archive copies; it is not a count of distinct designs.
- The user-requested candidate counts below count distinct designs, not raw/optimized variants or duplicate paths.

## 1. Playable-character models

There are nine humanoid model files relevant to current or proposed playable characters. The first six are in the restored application; Dwarf and Paladin candidates are source-only. Ranger and Assassin character models were not found.

| Character / file | Measured structure | License / status | Compatibility findings |
| --- | --- | --- | --- |
| Knight — `public/assets/characters/patch-knight/animatedKnightInPlateArmour.glb` | 9,711,192 bytes; 59,281 triangles; one skinned mesh; 22 joints; one material; embedded base-color, normal, and metallic/roughness maps. Clips: `Idle`, `Walk`, `Walk_Root`, `Run`, `Run_Root`, `Attack`, `Hit`, `Jump`, `Kick`. | Patch / anymove, CC0 1.0; local credits and license are present. | Current configured Knight foundation. `hand_R` is used for weapon attachment. Existing model and combat should be preserved. In-game appearance/grip was not browser-tested in this audit. |
| Knight preview — `public/assets/characters/preview/knight-in-armor.glb` | 3,482,140 bytes; preview model; skin/rig data is present, but no animation clips. | Creator/license/source not verified. | Preview-only, not a playable replacement. |
| Knight preview — `public/assets/characters/preview/nordic-knight.glb` | 2,839,900 bytes; skin/rig data is present, but no animation clips. | Creator/license/source not verified. | Preview-only, not a playable replacement. |
| Knight preview — `public/assets/characters/preview/nordic-knight-v2.glb` | 3,308,644 bytes; skin/rig data is present, but no animation clips. | Creator/license/source not verified. | Preview-only; do not replace Knight V2 without provenance and clip/retarget validation. |
| Elf Mage runtime — project-root `elf-rigged.glb` | 5,368,084 bytes; 79,999 triangles; one skinned mesh; 23 joints; no embedded clips. | Source/author/license are not verified in the local project. | Current configured Elf model. Runtime animation is code-driven rather than authored in this GLB. |
| Elf static — project-root `elf.glb` | 28,673,716 bytes; 800,000 triangles; one static mesh; no skeleton or clips. | Source/author/license are not verified. | Not the runtime Elf and not a rigged replacement. |
| Dwarf static — `source-assets/noobozkurt-dark-fantasy-weapons/dwarf (1).glb` | 28,933,676 bytes; 800,000 triangles; one mesh/material; no skin or clips; three embedded 4096×4096 images. | Size and metadata match the [Grab3D Dwarf listing](https://grab3d.com/models/characters/dwarf/) in the separate local manifest, but this file has no checksum tying it to that listing. Treat attribution as a strong provenance inference, not a verified file identity. Grab3D listing is CC0 1.0 and discloses AI-assisted creation. | Static, very high polygon count, and not ready for the shared playable rig. |
| Dwarf rigged — `source-assets/third-party/grab3d/dwarf/dwarf-rigged.glb` | 14,249,348 bytes; 300,000 triangles; 24 joints; clips `walk`, `run`; three embedded 2048×2048 maps (base color, normal, metallic/roughness). | [Grab3D Dwarf](https://grab3d.com/models/characters/dwarf/), CC0 1.0; local license and manifest are included. Manifest discloses AI-assisted mesh/textures and auto-rigging. | **Best Dwarf technical starting candidate** because it is rigged and has locomotion, but it is a civilian/gem-cutter asset, lacks idle/attack/death clips, is still high-poly, and is not an armored warrior. Its civilian appearance is confirmed in the isolated preview; combat retargeting and live-game behavior remain unverified. |
| Paladin — `source-assets/noobozkurt-dark-fantasy-weapons/paladin.glb` | 2,892,324 bytes; 29,108 triangles; 13 rendered mesh objects; 17 joints; 13 materials; 12 embedded images (mostly 256×256, one 1024×512); clips `Idle`, `Walk`, `Run`. Skeleton has `Hand_L` and `Hand_R`, but no named weapon socket. | Embedded metadata: “Paladin” by `vinish.dev`, CC BY 4.0. Source: <https://vinish.dev/free-3d-models/>. Attribution required. | **Best Paladin model candidate found**, subject to class rig testing and attribution. Isolated renders show a visibly stylized white/blue/gold appearance, not the requested muted Nordic palette. The sword/shield are not demonstrated as independently swappable equipment; usable grip/socket and full-game animation remain unverified. |

### Playable character decision

- Keep the Patch Knight and existing Elf; no inspected alternative establishes a specific reason to replace either.
- The rigged Grab3D Dwarf is the best technical starting point, not an accepted finished warrior.
- The CC BY 4.0 Paladin is the strongest found model candidate, not an approved playable character: the isolated render shows a stylized appearance, while swappable gear, hand pose, and full-game animation remain unverified.
- No Ranger or Assassin humanoid model was found. A bow and dagger prop do not provide a playable character rig.

## 2. Animal companions and other creatures

Eight distinct model contents are companion candidates when the existing Direwolf, static references, and Phoenix variants are counted. The source Lynx, Black Leopard, Phoenix, and Griffin are rigged. Their clips were played and checked for bone changes in the isolated preview; this does not establish suitability for the game's companion behavior.

| Model / path | Geometry, rig, materials, maps | Embedded clips | License / compatibility |
| --- | --- | --- | --- |
| Direwolf runtime — `public/assets/monsters/bosses/ancient-wolf/rigged-wolf.glb` | 1,117,240 bytes; 2,576 triangles; 43 joints; 4 materials; two JPEGs; no normal map. | `Wolf_creep_cycle`, `Wolf_Idle_`, `Wolf_Run_Cycle_`, `Wolf_seat_`, `Wolf_Walk_cycle_`. No authored bite clip. | [Blend Swap #24800](https://www.blendswap.com/blends/view/24800), CC BY-NC 3.0; local manifest says author attribution is incomplete. Not cleared for public/commercial redistribution. Current companion config maps attack to the run cycle and uses code-driven offsets; this is not an authored attack. |
| Direwolf static reference — `public/assets/monsters/bosses/ancient-wolf/marsh-direwolf.glb` | 5,326,024 bytes; 39,798 triangles; static, no clips. | None. | Reference only; not a drop-in animated companion. |
| Lynx — `source-assets/noobozkurt-dark-fantasy-weapons/lynx.glb` | 2,941,624 bytes; 43,240 vertices / 68,924 triangles; one skinned mesh; 29 joints; 5 materials; two 512×512 images and three 256×256 images. Base-color and normal maps are present on fur/pads; no metallic/roughness texture was found in the material slots. | `Idle`, `Walk`, `Trot`, `Run`, `Sit`, `Roar`. No attack clip. | “Lynx” by vinish.dev, CC BY 4.0; attribution required. Source: <https://vinish.dev/free-3d-models/>. Technically the best requested Elf companion candidate found, pending appearance, animation playback, scale, and follow-system checks. |
| Black Leopard — `source-assets/noobozkurt-dark-fantasy-weapons/black-leopard.glb` | 2,530,644 bytes; 35,781 vertices / 61,767 triangles; one skinned mesh; 32 joints; 5 materials; two 512×512 images and three 256×256 images. Base-color and normal maps are present on fur/pads; no metallic/roughness texture was found in the material slots. | `Idle`, `Walk`, `Trot`, `Run`, `Sit`, `Roar`. No attack clip. | “Black Leopard” by vinish.dev, CC BY 4.0; attribution required. Source: <https://vinish.dev/free-3d-models/>. Best requested Paladin companion candidate found, pending visual/playback testing. |
| Source Phoenix — `source-assets/noobozkurt-dark-fantasy-weapons/phoenix.glb` | 2,909,748 bytes; 38,762 vertices / 58,999 triangles; one skinned mesh; 52 joints; 8 materials; seven 512/256-pixel images. | `Idle`, `Walk`, `Peck`, `Call`, `Fly`, `Glide`. `Peck` is present by name; it has not been tested as an attack. | “Phoenix” by vinish.dev, CC BY 4.0; attribution required. Source: <https://vinish.dev/free-3d-models/>. Rigged candidate, but not one of the requested class companions. |
| Project Phoenix — `public/assets/monsters/bosses/eternal-phoenix/phoenix.glb` | 28,655,980 bytes; approximately 800,000 triangles; static; no skeleton/clips. | None. | Project boss asset; not a companion. Existing manifest provenance should be consulted before redistribution. |
| Project Phoenix optimized — `public/assets/monsters/bosses/eternal-phoenix/phoenix-optimized-100k.glb` | 4,147,692 bytes; approximately 100,000 triangles; static; no skeleton/clips. | None. | A separate static optimized variant, not the rigged source Phoenix. |
| Griffin — `source-assets/noobozkurt-dark-fantasy-weapons/griffin.glb` | 3,419,440 bytes; 48,707 vertices / 79,867 triangles; one skinned mesh; 38 joints; 6 materials; seven 512/256-pixel images. | `Idle`, `Walk`, `Trot`, `Run`, `Sit`, `Flap`, `Roar`. No attack clip. | “Griffin” by vinish.dev, CC BY 4.0; attribution required. Source: <https://vinish.dev/free-3d-models/>. Potential companion, but not requested for the listed class roster. |

The app also contains Eastern/Fire/Ice Dragons, a Three-Headed Hydra, Ashfen Dragon, Tyrannosaurus, Gloom Stalker, and Hollow Warden GLBs. These are enemy/boss assets, not class companions. The source asset pack does **not** contain a second high-detail Direwolf or a suitable bear. No Mountain Bear model was found.

### Companion-system comparison

`CreatureAssetConfig.ts` defines a dedicated Direwolf companion asset and maps its existing clips. The registry inspected does not map a unique companion to each playable class. No runtime Lynx, Black Leopard, Phoenix, Griffin, or Bear companion entry was found. Isolated source-clip playback does not prove floor transitions, following, collision avoidance, combat, or duplicate-spawn handling.

## 3. Swords and melee weapons

### Noobozkurt Dark Fantasy Boss Weapons (26 designs)

The pack is from <https://noobozkurt.itch.io/free-dark-fantasy-weapons-3d>; the included README links the individual models at Stuffin3D. `LICENSE-CC0.txt` grants CC0 1.0, including commercial use and redistribution without attribution. The README discloses AI image-to-3D generation and processing in Blender.

Each design has a standard GLB and a `-raw.glb` variant. Every variant inspected is static (no skin/animation), one mesh and one material, with embedded 2048×2048 PBR image maps. Most have three images (base color, normal, and packed metallic/roughness/occlusion); Cursed Claymore and Divine Lightning Spear have four. The standard-file measurement rows below are from `weapon-inventory.csv` and parsed accessors; dimensions are GLB-space bounds, not proven hand-space measurements. `raw` sizes are shown exactly. The raw/standard pairs have essentially the same triangle counts and are **not** meaningful polygon LOD pairs; their vertex counts and file sizes differ slightly. Neither label verifies grip compatibility.

| Design / category | Standard GLB (bytes) | Raw GLB (bytes) | Vertices / triangles (standard) | Bounds X×Y×Z |
| --- | --- | --- | ---: | --- |
| Absolute Shadow Sword — sword | `absolute-shadow-sword.glb` (8,361,760) | `absolute-shadow-sword-raw.glb` (8,868,376) | 20,479 / 29,714 | 0.454×1.083×1.100 |
| Black Archer Bow — bow | `black-archer-bow.glb` (9,574,364) | `black-archer-bow-raw.glb` (10,119,064) | 22,464 / 30,000 | 0.122×1.687×1.800 |
| Boss War Hammer — blunt | `boss-war-hammer.glb` (14,153,812) | `boss-war-hammer-raw.glb` (14,727,364) | 26,493 / 29,229 | 0.494×1.100×0.759 |
| Chaos Glaive — polearm | `chaos-glaive.glb` (9,564,456) | `chaos-glaive-raw.glb` (10,073,896) | 20,243 / 29,958 | 2.160×2.200×0.176 |
| Chaos Katana — sword | `chaos-katana.glb` (9,788,236) | `chaos-katana-raw.glb` (10,317,524) | 21,442 / 29,992 | 1.000×0.969×0.197 |
| Colossal Rusted Greatsword — greatsword | `colossal-rusted-greatsword.glb` (11,762,448) | `colossal-rusted-greatsword-raw.glb` (12,277,604) | 20,591 / 29,966 | 1.031×2.182×2.200 |
| Corrupted Greatsword — greatsword | `corrupted-greatsword.glb` (9,037,768) | `corrupted-greatsword-raw.glb` (9,511,932) | 20,221 / 28,730 | 0.716×1.565×1.600 |
| Cracked Exile Blade — sword | `cracked-exile-blade.glb` (9,896,144) | `cracked-exile-blade-raw.glb` (10,418,288) | 21,009 / 29,984 | 0.122×1.300×1.213 |
| Crimson Shadow Greatsword — greatsword | `crimson-shadow-greatsword.glb` (8,265,752) | `crimson-shadow-greatsword-raw.glb` (8,776,388) | 20,727 / 29,706 | 0.708×1.600×1.600 |
| Crow Wing Lance — polearm | `crow-wing-lance.glb` (12,412,336) | `crow-wing-lance-raw.glb` (12,996,572) | 24,989 / 29,976 | 1.892×2.200×0.259 |
| Cursed Claymore — greatsword | `cursed-claymore.glb` (9,149,628) | `cursed-claymore-raw.glb` (8,750,920) | 20,593 / 29,910 | 0.766×1.500×0.119 |
| Dark Knight Halberd — polearm | `dark-knight-halberd.glb` (9,197,044) | `dark-knight-halberd-raw.glb` (9,710,040) | 20,633 / 29,918 | 1.349×2.200×0.184 |
| Death Goddess Blade — sword | `death-goddess-blade.glb` (10,907,364) | `death-goddess-blade-raw.glb` (11,452,444) | 22,549 / 29,892 | 0.563×0.144×1.600 |
| Divine Lightning Spear — polearm | `divine-lightning-spear.glb` (10,161,980) | `divine-lightning-spear-raw.glb` (9,987,952) | 21,420 / 29,994 | 0.141×2.200×1.086 |
| Dungeon Boss Halberd — polearm | `dungeon-boss-halberd.glb` (10,610,156) | `dungeon-boss-halberd-raw.glb` (11,161,992) | 22,874 / 29,984 | 1.410×2.400×0.305 |
| Exile Sword — sword | `exile-sword.glb` (9,250,528) | `exile-sword-raw.glb` (9,750,568) | 21,086 / 29,271 | 0.485×1.070×1.100 |
| Fallen Black Knight Shield — shield | `fallen-black-knight-shield.glb` (11,011,048) | `fallen-black-knight-shield-raw.glb` (11,530,444) | 22,647 / 28,349 | 0.721×0.750×0.391 |
| Giant Stone Club — blunt | `giant-stone-club.glb` (11,719,544) | `giant-stone-club-raw.glb` (12,267,428) | 23,040 / 29,597 | 0.445×1.299×1.300 |
| Giants Stone Hammer — blunt | `giants-stone-hammer.glb` (15,633,372) | `giants-stone-hammer-raw.glb` (16,222,232) | 25,752 / 29,890 | 1.144×1.800×1.161 |
| Holy War Halberd — polearm | `holy-war-halberd.glb` (9,464,732) | `holy-war-halberd-raw.glb` (10,012,096) | 22,925 / 29,918 | 1.153×2.200×0.225 |
| Inquisitor Mace — blunt | `inquisitor-mace.glb` (8,452,724) | `inquisitor-mace-raw.glb` (8,966,192) | 20,470 / 29,992 | 0.375×0.113×0.800 |
| Moonlight Greatsword — greatsword | `moonlight-greatsword.glb` (5,761,192) | `moonlight-greatsword-raw.glb` (6,271,192) | 20,236 / 29,990 | 1.490×1.600×0.125 |
| Rusted Estoc — sword | `rusted-estoc.glb` (9,585,836) | `rusted-estoc-raw.glb` (10,104,084) | 21,023 / 29,922 | 1.094×1.100×0.141 |
| Shadow Reaper Scythe — polearm | `shadow-reaper-scythe.glb` (10,484,120) | `shadow-reaper-scythe-raw.glb` (11,027,224) | 22,341 / 29,958 | 1.625×2.000×0.191 |
| Tomb Lord Sword — sword | `tomb-lord-sword.glb` (9,709,012) | `tomb-lord-sword-raw.glb` (10,233,192) | 21,198 / 29,908 | 0.614×1.599×1.600 |
| Void Shadow Greatsword — greatsword | `void-shadow-greatsword.glb` (8,631,824) | `void-shadow-greatsword-raw.glb` (9,137,392) | 20,521 / 29,578 | 0.685×1.600×1.591 |

The saved contact sheet `source-assets/noobozkurt-dark-fantasy-weapons/previews/weapon-contact-sheet.jpg` and the Absolute Shadow Sword close-up were visually inspected. The Absolute Shadow Sword reads as a slender one-handed sword, not a Buster Sword. The Colossal Rusted Greatsword is the strongest Buster silhouette/size candidate in this pack. Neither preview verifies socket orientation, two-hand grip, clipping, or actual game appearance.

### Other melee weapon models

The game also contains the CC BY 3.0 Blend Swap medieval pack: `broadsword.glb`, `ornate-sword.glb`, `dagger.glb`, `bow-preview.glb`, and `staff-preview.glb` under `public/assets/weapons/medieval-pack-1/`. The source is Smeagain, <https://www.blendswap.com/blends/view/73738>; attribution is required. Their in-game compatibility is not inferred from being present. `crystal-staff.glb` is imported from the project root and is configured for the existing Elf Mage.

Across source and runtime assets this yields **19 distinct sword designs** (13 Noobozkurt swords, four anime-kit greatswords, and the medieval Broadsword/Ornate Sword), **one standalone shield design**, and additional dagger, blunt weapons, and polearms. The Noobozkurt pack itself contains 13 swords, 7 polearms, 4 blunt weapons, 1 bow, and 1 shield.

### Buster Sword recommendation

`colossal-rusted-greatsword.glb` is the best available Buster candidate: 29,966 triangles, 20,591 vertices, one material, three embedded 2K PBR images, and measured bounds of 1.031×2.182×2.200. It is CC0, appears oversized in the inspected model preview, and is already the model path configured for the Knight Buster Sword. Its two-handed hand placement, animation alignment, collision, and in-game presentation were not tested in this audit.

## 4. Shields

Only one standalone shield design was found: `fallen-black-knight-shield.glb` plus its raw variant. It is a static, 28,349-triangle model with one material and three 2K PBR images; bounds are 0.721×0.750×0.391. The inspected preview suggests a rounded/curved shield, not the requested massive tower/kite silhouette. Its handle/backing attachment and Paladin forearm grip are not verified. It is not a suitable confirmed substitute for a large tower shield.

The Paladin GLB has `Shield_P`/`Shield_Back` material names, but it is one skinned mesh. No detachable shield prop or separate shield attachment node was identified.

## 5. Axes

No axe is present in the CC0 Noobozkurt pack. The only four axe designs are in the separate anime axe kit:

- `anime-axe-kit_amber-crescent.fbx` (217,516 bytes)
- `anime-axe-kit_halo-wing.fbx` (180,860 bytes)
- `anime-axe-kit_machine-hub.fbx` (182,988 bytes)
- `anime-axe-kit_dusk-serrated.fbx` (157,948 bytes)

An extracted aggregate, `source-assets/noobozkurt-dark-fantasy-weapons/anime-axe-kit.glb` (4,817,604 bytes), contains 183 mesh objects, 8 materials, 32,101 vertices / 25,040 triangles, no skeleton or animation, and embedded 1024×2048 images. The FBX archive also contains 19 PNG files: each axe has BaseColor, Normal, and ORM maps at 1024×2048, plus shared 1024×1024 MatCap maps and previews. Its manifest records meter units, `-Z` forward, `Y` up, OpenGL normal convention, and ORM channel order.

The archive's supplied previews look stylized/anime rather than grounded Nordic dark fantasy. The files are static weapon props, not a tested two-handed Dwarf setup. The archive and manifest provide no source author/license, so redistribution rights are unverified. **No axe found is suitable to approve for integration** under the requested style and licensing bar.

The archive contains four FBX files, but no FBX parser/Blender was available to measure each individual file's triangles, materials, dimensions, or grip geometry. Those per-model measurements are therefore unverified; the aggregate GLB measurements above do not establish the statistics of any one axe.

## 6. Greatsword kit

The four distinct FBX designs are `anime-greatsword-kit_radiant-feather.fbx` (188,396 bytes), `anime-greatsword-kit_mech-hub.fbx` (194,428 bytes), `anime-greatsword-kit_crimson-cleaver.fbx` (173,836 bytes), and `anime-greatsword-kit_crystal-leaf.fbx` (157,100 bytes). The combined `anime-greatsword-kit.glb` (5,552,624 bytes) contains 119 mesh objects, 13 materials, 33,202 vertices / 22,472 triangles, no skin/clips, and embedded 1024×2048 and 2048×2048 images. The FBX archive includes 22 PNGs: the first three designs have BaseColor/Normal/ORM maps at 1024×2048, Radiant Feather has 2048×2048 maps, and five shared MatCap images are 1024×1024. It has a coordinate/texture manifest but no source author or license.

Two extracted GLB paths, `anime-greatsword-kit.glb` and `anime-greatsword-kit (1).glb`, have identical SHA-256 content. They are an exact duplicate, not two versions. Their supplied previews indicate a stylized/anime design; the models are not a better verified Buster candidate than the CC0 Colossal Rusted Greatsword.

As with the axe archive, individual FBX geometry/material/grip measurements could not be established without an FBX-capable viewer/parser. The combined GLB statistics apply to the full four-weapon collection only.

## 7. Bows, staves, armor, environment, effects, and animation libraries

### Bows and staves

- Two bow designs: Noobozkurt `black-archer-bow.glb` (plus raw variant) and the medieval `bow-preview.glb`. The former is static, 30,000 triangles, one material, three 2K images; the latter is part of the CC BY 3.0 medieval pack.
- Two staff models: imported `crystal-staff.glb` and medieval `staff-preview.glb`. The Crystal Staff is the existing Mage weapon. No new staff combat or class compatibility is inferred.
- Bow presence does not make Ranger playable: no ranged combat/arrow implementation or compatible Ranger character was found in the class config.

### Armor, clothing, equipment

No standalone armor/clothing/equipment model pack was found in the newly added sources. Armor is part of the humanoid character meshes. The Paladin materials include plate, gilt, mail, cloth, and shield-named material slots, but their rendered appearance was not inspected.

### Environment and architecture

The active app contains nine GLTF assets with their external `.bin` buffers and referenced textures present:

- Architecture: Poly Haven Modular Fort 01, Large Castle Door, and Stone Fire Pit.
- Nature: Bush Common, Fern 1, Grass Common Tall, Pebble Round 1, Pine 1, and Rock Medium 1.

The app manifest records the three Poly Haven assets as CC0 1.0. Nature MegaKit has a local Standard license file. The project textures are 1K for architecture and approximately 512–2K for foliage. The separate original Nature MegaKit archive mentioned in older manifest text was not among the four ZIPs found in this workspace.

### Visual effects / spell effects

No standalone new VFX or spell-effect model library was found in the source directories or four ZIPs. Effects implemented procedurally in code are outside this asset inventory. No VFX behavior was tested.

### Animation libraries

The restored project has four MotionSmith FBX files at its root:

- `MotionSmith_bob_and_weave_take1.fbx`
- `MotionSmith_sword_combo_take1.fbx`
- `MotionSmith_sword_draw_take1.fbx`
- `MotionSmith_sword_slash_take1.fbx`

Their binary FBX data contains AnimationStack/AnimationLayer structures. The filenames suggest action categories, but exact clip names, rigs, licensing, and retargeting compatibility were not established by this inspection. The project also has `public/assets/animations/quaternius/knight-combat-clips.json`; it is a runtime clip mapping, not a separate animation archive.

The new Paladin/animal GLBs have the clip names listed above. The Noobozkurt weapons and both anime weapon-kit GLBs are static and contain no clips.

## 8. Duplicate, missing, and compatibility findings

- In the active app, root copies of Eastern, Fire, and Ice Dragon and Three-Headed Hydra are byte-identical to their corresponding `public/assets` copies. They are duplicate file paths, not separate models.
- The nested restored Vite tree duplicates the main restored tree. The game snapshot ZIP also contains another copy of project assets.
- The main Noobozkurt ZIP and its extracted folder contain the same 52 GLB contents. The GLB raw/standard pairs are variants, not exact duplicates; both generally retain about 29–30k triangles, so `raw` is not a low-poly/optimized LOD.
- The two anime greatsword aggregate GLBs are an exact byte-for-byte duplicate.
- Current `WeaponConfig.ts` marks Knight and Mage available; Ranger, Assassin, and Paladin are unavailable. Its six weapon configurations cover swords, dagger, Crystal Staff, Absolute Shadow Sword, and the Buster Sword; there is no Dwarf axe or shield-combat configuration. The Buster points at the Colossal Rusted Greatsword but attaches through `hand_R`; the two-hand grip is not verified by this asset audit.
- Current companion configuration maps the Direwolf only. New source companions have not been added to the class registry or tested against save/load and floor transitions.
- All 9 local GLTFs resolved their external buffers and images. No broken GLTF URI was found.
- No standalone Ranger, Assassin, Mountain Bear, realistic Dwarf battle axe, or large tower/kite shield was found.
- No `Dire_Wolf_Lite` or `dark-fantasy-knight-free` archive/model was found in the current global archive scan, despite legacy/older references in asset documentation. Those references are not treated as evidence that the files are present now.
- Source Lynx, Black Leopard, Phoenix, Griffin, Paladin, Dwarf, and weapon-kit models were not imported into the game during this audit.

## 9. License and redistribution status

| Asset group | Verified rights / required action |
| --- | --- |
| Noobozkurt Dark Fantasy Boss Weapons | Included CC0 1.0 license permits redistribution and commercial use without attribution. README discloses AI-assisted generation. Preserve the license and disclosure if integrating. |
| Grab3D Dwarf rigged GLB | Local license is CC0 1.0; no attribution required. Local manifest discloses AI-assisted model/textures and auto-rigging. |
| Paladin, Lynx, Black Leopard, Phoenix, Griffin | GLB extras state CC BY 4.0, author `vinish.dev`, source `https://vinish.dev/free-3d-models/`. Attribution required. Suggested credit from the embedded metadata: `"[Model title]" by vinish.dev (https://vinish.dev/free-3d-models/), CC BY 4.0`. Retain the license notice and credit if redistributed. |
| Anime axe and greatsword kits | No author, source URL, or license grant found in either archive/manifest. Do not redistribute publicly until provenance and permissions are established. |
| Medieval weapon pack | Blend Swap source `https://www.blendswap.com/blends/view/73738`, creator Smeagain, CC BY 3.0; attribution required, as recorded in the existing manifest. |
| Current Direwolf | Blend Swap #24800, CC BY-NC 3.0; local manifest says author attribution is incomplete. Not cleared for public/commercial redistribution. |
| Elf runtime, preview Knights, MotionSmith clips | Local source/license information is absent or unverified. Do not infer permission from their presence in the project snapshot. |

The report does not modify `ASSET_MANIFEST.md`; new candidates remain source-only and several are not yet cleared for use. Add manifest entries only when an asset is accepted for integration and its source/credit has been confirmed.

## 10. Visual asset review and isolated Three.js validation

### Contact sheets

Each sheet shows the actual local model from front, side, and back views, with the source filename captioned. They are generated previews, not screenshots from an asset website.

| Candidates | Preview |
| --- | --- |
| 9 humanoids | [humanoids.png](asset-review-previews/humanoids.png) |
| 8 companion candidates | [companions.png](asset-review-previews/companions.png) |
| 19 sword designs | [swords.png](asset-review-previews/swords.png) |
| 4 axe designs | [axes.png](asset-review-previews/axes.png) |
| Standalone shield | [shields.png](asset-review-previews/shields.png) |
| Existing Knight mount configurations | [attachments.png](asset-review-previews/attachments.png) |

Loader and clip diagnostics are in [load-results.json](asset-review-previews/load-results.json).

### Confirmed isolated loading and animation checks

- **41/41 candidate model entries loaded** through the project's Three.js `GLTFLoader` or the matching FBX loader, with no model-load failures and no browser console errors. The two additional Knight attachment configurations also rendered.
- Embedded PBR textures/materials rendered in the isolated scene; the candidates did not show a missing-texture or failed-reference condition in this test. This is not a guarantee of how every material looks under the full gameplay renderer.
- The scene used ACES filmic tone mapping, a `RoomEnvironment`, the gallery's hemisphere and directional lights, and a circular ground surface, following `src/asset-preview.ts`.
- Animation clips were played with `AnimationMixer`; the test measured bone transform changes. Patch Knight: 9 clips affected its 22-joint skeleton. Dwarf: `walk` and `run` affected 22–23 joints. Paladin: `Idle`, `Walk`, `Run` affected 11–15 joints. Direwolf: 5 clips affected 7–27 joints. Lynx and Black Leopard: 6 clips each affected 6–29 joints. Phoenix: 6 clips affected 34–47 joints. Griffin: 7 clips affected 12–35 joints.
- Clip playback confirms that the channels animate skeleton bones, not that the movement is polished, retargeted to R.E.D., grounded correctly, or suitable as combat. Lynx, Black Leopard, Direwolf, and Griffin have no authored attack clip. Phoenix's `Peck` clip plays but has not been validated as a combat attack. No follow/combat behavior was tested.
- All reviewed swords, axes, and shield are static props with no skeleton or animation. The contact sheets show their current standalone orientation, not a validated grip or pivot.

### Visual findings

**Humanoids**

| Model | Visual judgment from the rendered sheet | Rig/animation evidence | Recommendation |
| --- | --- | --- | --- |
| `animatedKnightInPlateArmour.glb` | Detailed dark plate silhouette and the strongest grounded armor look in this set; retain as the existing Knight. | 59,281 triangles, 22 joints, 9 clips; all 9 clips played and moved the skeleton. CC0 1.0. | **USE** as the existing Knight, not a replacement. |
| `knight-in-armor.glb` | Plain, lightly dressed figure rather than convincing armored Knight; insufficiently distinctive. | 49,352 triangles, 71 bones, no clips; source/license unverified. | **REJECT** as a playable replacement. |
| `nordic-knight.glb` | Silver/blue fantasy armor and round shield, but visibly stylized and comparatively simple. | 20,628 triangles, 40 bones, no clips; source/license unverified. | **REJECT** pending provenance and substantially better in-game validation. |
| `nordic-knight-v2.glb` | Mechanical/exosuit-like, brightly accented appearance does not read as grounded Nordic armor. | 50,456 triangles, 24 bones, no clips; source/license unverified. | **REJECT** as a new class model; preserve existing project files. |
| `elf-rigged.glb` | Cohesive leather/green-cloth fantasy Elf with acceptable full-body proportions; stylized rather than photoreal. | 79,999 triangles, 23 joints, no embedded clips; it is the existing runtime Elf. | **USE** only as the current Elf; authored movement clips were not found in this model. |
| `elf.glb` | Similar Elf appearance, but a static high-detail duplicate-style presentation. | 800,000 triangles; no skeleton or clips. | **REJECT** for runtime character use. |
| `dwarf (1).glb` | Distinct bearded, broad Dwarf appearance, but civilian clothing; not an armored warrior. | 800,000 triangles, no skeleton or clips, three 4K images. Grab3D provenance is inferred, not tied to this exact file by checksum. | **REJECT** for runtime use; retain as a visual/source reference. |
| `dwarf-rigged.glb` | Strong short, broad, bearded silhouette, but red civilian/gem-cutter clothing rather than heavy armor; visual style is more stylized than Knight V2. | 300,000 triangles, 24 joints, `walk`/`run` both played; CC0 1.0. | **CONDITIONAL** starting point only; needs licensed armor, optimization, and retargeted idle/combat animations. |
| `paladin.glb` | Clear cape-and-shield silhouette, but bright white/blue/gold, smooth/stylized, and not the requested muted steel Nordic look. The sword/shield are built into the character mesh/material setup, not demonstrated as independently swappable equipment. | 29,108 triangles, 17 joints, 13 materials, 12 images, 3 clips; all 3 clips played. CC BY 4.0 requires credit. | **CONDITIONAL** only if a deliberate visual overhaul and equipment/hand tests are acceptable; not ready as-is. |

**Companions**

| Model | Visual judgment from the rendered sheet | Rig/animation evidence | Recommendation |
| --- | --- | --- | --- |
| `rigged-wolf.glb` (Direwolf) | Recognizable but very low-detail wolf with a simple gray coat, not at the requested realism level. | 2,576 triangles, 43 joints, 5 clips played; no authored bite. CC BY-NC 3.0 and incomplete attribution in local manifest. | **REJECT** for public distribution and for the requested realistic companion. |
| `marsh-direwolf.glb` | More detailed, natural wolf silhouette than the runtime Direwolf. | 39,798 triangles, 31 joints but **no clips**; static in the contact-sheet pose. License/source not established here. | **CONDITIONAL** visual reference only; would need locomotion/companion animation and rights verification. |
| `lynx.glb` | Readable feline/lynx shape, but large-eyed, pale, and stylized rather than realistic fur/anatomy. | 68,924 triangles, 29 joints; 6 clips played (`Idle`, `Walk`, `Trot`, `Run`, `Sit`, `Roar`), no attack. CC BY 4.0; credit vinish.dev. | **CONDITIONAL** prototype candidate, not suitable for the requested realistic final look without visual approval. |
| `black-leopard.glb` | Feline silhouette is visible, but nearly featureless black shading obscures coat detail and anatomy; not a convincing realistic leopard in this render. | 61,767 triangles, 32 joints; same 6 locomotion/pose clips as Lynx, no attack. CC BY 4.0; credit vinish.dev. | **CONDITIONAL** prototype only; requires material/lighting review and class-runtime tests. |
| Source `phoenix.glb` | Bright, stylized fantasy bird with exaggerated fiery plumage, not a naturalistic companion. | 58,999 triangles, 52 joints; 6 clips played, including `Fly`, `Glide`, and `Peck`. CC BY 4.0; credit vinish.dev. | **REJECT** for requested class roles and realistic companion target. |
| Project `phoenix.glb` / `phoenix-optimized-100k.glb` | Stylized boss visuals; not a new animal companion. | Approximately 800k / 100k triangles respectively; both static with no skeleton or clips. | **REJECT** as companions. |
| `griffin.glb` | Stylized fantasy hybrid, not realistic bear or feline. | 79,867 triangles, 38 joints; 7 clips played, including `Flap`, but no attack. CC BY 4.0; credit vinish.dev. | **REJECT** for the listed class companions. |
| Mountain Bear | No candidate asset was found to render or inspect. | No rig, textures, or animation data available to assess. | **REJECT** substitution by any inspected model; a suitable bear remains missing. |

**Weapons and attachment**

- **Knight Buster candidate:** `colossal-rusted-greatsword.glb` is the strongest oversized silhouette in the 19-sword sheet. It has 29,966 triangles and embedded 2K PBR maps under CC0 1.0. The isolated attachment diagnostic applied the current one-hand `hand_R` normalization and shows a poor pose: the blade hangs down into/below the ground plane. This is not a two-hand grip test; do not treat the current attachment as game-ready.
- **Absolute Shadow Sword:** 29,714 triangles with 2K PBR maps and CC0 1.0. The sheet shows a slender, purple-accented one-hand sword, not a Buster Sword. Its current mount preview also needs hand-offset/orientation adjustment; it was not tested during combat.
- **Paladin one-hand choice:** `exile-sword.glb` is the more restrained dark-metal visual pairing; `absolute-shadow-sword.glb` is more ornate/purple. The sheet confirms appearance only. Neither has a named grip/pivot or verified Paladin socket transform.
- **Shield:** `fallen-black-knight-shield.glb` shows detailed, worn metal and a leather-backed, rounded/kite-like shape. At 28,349 triangles with embedded 2K PBR maps, it is the strongest found shield, but its measured bounds are only 0.721 × 0.750 × 0.391 m: it is not the requested massive tower shield. CC0 1.0. No hand grip, socket transform, or shield-block animation was tested.
- **Axes:** all four actual FBX designs rendered: `anime-axe-kit_amber-crescent.fbx` (7,796 triangles), `anime-axe-kit_halo-wing.fbx` (6,304), `anime-axe-kit_machine-hub.fbx` (5,676), and `anime-axe-kit_dusk-serrated.fbx` (5,264). They look ornate/anime or mechanical, with saturated gold/white or magenta/black forms rather than forged, weathered Nordic steel and wood. No verified license, named grip, or tested two-hand attachment was found. **Reject all four for public use** unless rights and visual suitability are independently established.
- For the Paladin, the best *available* visual pairing is the CC0 `exile-sword.glb` with the CC0 `fallen-black-knight-shield.glb`, but this is **CONDITIONAL**, not equipment-ready: neither has tested sockets, and the shield misses the requested tower-shield scale. The CC BY 4.0 Paladin model's built-in shield is not proven to be a separate equipable prop.

### Ranked recommendation table

| Rank | Asset / exact filename | Intended role | Visual quality | Rig / animation readiness | License compatibility | Required preparation | Recommendation |
| ---: | --- | --- | --- | --- | --- | --- | --- |
| 1 | Patch Knight — `animatedKnightInPlateArmour.glb` | Existing Knight | Best grounded armored human in reviewed set | 22 joints; 9 clips played | CC0 1.0 | Preserve; retain existing tested project configuration | **USE** (existing asset) |
| 2 | Colossal Rusted Greatsword — `colossal-rusted-greatsword.glb` | Knight Buster sword | Strongest oversized dark-fantasy silhouette | Static prop; current one-hand mount sinks into floor | CC0 1.0 | Correct grip transform, add second-hand support, inspect attack/block/dodge in game | **CONDITIONAL** |
| 3 | Exile Sword — `exile-sword.glb` | Paladin one-hand sword | Restrained dark-metal shape | Static prop; no grip/pivot | CC0 1.0 | Establish Paladin hand socket and check attack animations | **CONDITIONAL** |
| 4 | Fallen Black Knight Shield — `fallen-black-knight-shield.glb` | Paladin off-hand shield | Best shield material/detail in the available set; too small for tower-shield brief | Static prop; no validated hand attachment | CC0 1.0 | Scale/hand test; does not meet requested massive shield size | **CONDITIONAL** |
| 5 | Dwarf — `dwarf-rigged.glb` | Playable Dwarf foundation | Excellent broad/bearded silhouette, civilian styling | 24 joints; only walk/run clips | CC0 1.0 | Add licensed armor, optimize, retarget/add idle and combat actions, test grip | **CONDITIONAL** |
| 6 | Paladin — `paladin.glb` | Playable Paladin foundation | Distinct silhouette but too bright/stylized for grounded target | 17 joints; Idle/Walk/Run played; integrated equipment | CC BY 4.0; credit vinish.dev | Muted-material/armor revision, prove equipment separation and sockets, test in game | **CONDITIONAL** |
| 7 | Lynx — `lynx.glb` | Elf companion | Feline is identifiable, but visibly stylized | 29 joints; locomotion/pose clips played; no attack | CC BY 4.0; credit vinish.dev | Validate proportions/materials, map to companion system, implement combat behavior | **CONDITIONAL** (prototype only) |
| 8 | Black Leopard — `black-leopard.glb` | Paladin companion | Dark feline silhouette; coat detail/anatomy weak in render | 32 joints; locomotion/pose clips played; no attack | CC BY 4.0; credit vinish.dev | Improve material readability, validate companion/runtime combat, no attack clip | **CONDITIONAL** (prototype only) |
| 9 | Marsh Direwolf — `marsh-direwolf.glb` | Possible Direwolf visual replacement | Most naturalistic wolf silhouette reviewed | 31 joints but no clips | Source/license unverified | Verify rights; author and test locomotion/follow/combat clips | **CONDITIONAL** visual-only |
| 10 | Axe kit — `anime-axe-kit_amber-crescent.fbx`, `anime-axe-kit_halo-wing.fbx`, `anime-axe-kit_machine-hub.fbx`, `anime-axe-kit_dusk-serrated.fbx` | Dwarf two-handed axe | Stylized/anime/mechanical; not grounded Nordic | Static FBX props; no validated grips | License/source unknown | Do not redistribute or integrate without rights and an approved visual match | **REJECT** |
| 11 | Source Direwolf — `rigged-wolf.glb` | Knight companion | Too low-detail for target | 43 joints; 5 clips played; no authored attack | CC BY-NC 3.0; attribution incomplete | Public/commercial rights not cleared; no recommended preparation | **REJECT** |
| 12 | Mountain Bear | Dwarf companion | No model available | Not inspectable | Not applicable | Find a suitable licensed asset in a future, separately authorized asset search | **REJECT** substitution |

**Licensing summary for recommendations:** the Dark Fantasy Boss Weapons, including the reviewed sword and shield, have an included CC0 1.0 license permitting public redistribution and commercial use without attribution. The Grab3D rigged Dwarf has a local CC0 1.0 license. `paladin.glb`, `lynx.glb`, and `black-leopard.glb` are CC BY 4.0 by vinish.dev and require attribution. The Direwolf is CC BY-NC 3.0 and is not cleared for public/commercial distribution; its attribution is incomplete locally. The anime axe-kit archive has no verified source/license and must not be put in a public game repository on current evidence. These findings do not establish licenses for any other preview-only character or static model beyond the earlier license table.

### Explicit test boundary

This review did **not** launch or play the full Vite game, change live character/companion systems, or test a complete browser gameplay session. It did not verify attack/block/dodge, hand alignment, collision, ground contact in gameplay, follower AI, combat targeting, class switching, saves, floor transitions, or companion duplication. No build was run because no project code or gameplay asset configuration changed. The currently mounted weapon images are visual diagnostics only.

## 11. Ranked recommendations and unverified work

1. **Knight Buster Sword:** keep the CC0 Colossal Rusted Greatsword as the leading visual candidate. Its current one-hand attachment diagnostic sinks the blade below the ground and does not provide a second-hand grip; correct and test both hands and attacks in the actual game before claiming it is compatible.
2. **Knight character:** retain the Patch Knight (CC0, 22 joints, nine clips); it has the strongest verified runtime foundation.
3. **Paladin character:** consider the `vinish.dev` Paladin GLB (CC BY 4.0) only as a conditional base. Isolated playback confirmed locomotion, but its white/blue/gold stylization misses the requested palette and its sword/shield are not independently validated equipment.
4. **Elf companion:** the rigged Lynx (CC BY 4.0) has locomotion/pose clips confirmed in the isolated preview but is visibly stylized and lacks an attack clip; it is not tested in R.E.D.
5. **Paladin companion:** the rigged Black Leopard (CC BY 4.0) has locomotion/pose clips confirmed in the isolated preview but lacks an attack clip and does not read as realistic in the current render; it is not tested in R.E.D.
6. **Dwarf:** use the rigged Grab3D Dwarf only as a starting point if its civilian appearance can be suitably adapted with licensed armor and tested retargeting. The 800k static variant is a poor runtime candidate.
7. **Dwarf axe:** do not accept any current candidate. The four axe-kit designs are stylistically unsuitable for the stated grounded aesthetic and their license is unknown.
8. **Paladin shield:** no acceptable large tower/kite shield was found. The only standalone shield is a smaller rounded model; its attachment and license are not enough to satisfy the requirement.
9. **Companion system:** do not assume the class companion requirements are implemented. The current checked config maps only the Direwolf; new animal rigs need runtime loading, class switching, following, combat, save/load, and floor-transition tests.

### Inventory confidence and test status

- **Metadata verification:** GLB/GLTF structures, file sizes, geometry accessors, skins/joint counts, embedded image dimensions, animation names, ZIP members, duplicate hashes, and included license records were inspected.
- **Visual verification:** the six generated local-model sheets in Section 10 were inspected. Visual quality and class fit are judgments based on those isolated renders, not subjective marketing labels.
- **Isolated loader/animation verification:** detailed in Section 10; this does not equal gameplay verification.
- **Gameplay/browser verification:** not performed. No full-game character load, weapon grip, attack, block, dodge, companion behavior, save/load, or floor-transition behavior is claimed as tested.
- **Build verification:** not run for this inspection-only audit. The report makes no production-build or gameplay-regression claim.

## Final count summary

- Source-pack models: **69 distinct contents** (61 GLB + 8 FBX); the Noobozkurt ZIP contributes 26 designs / 52 raw-and-standard GLBs.
- Archives: **4 ZIPs**.
- Playable-character model candidates: **9** (six game-project character files plus Dwarf static/rigged and Paladin source models); no Ranger/Assassin character model.
- Animal companion model files: **8** under the companion-candidate counting rule above; no Mountain Bear.
- Standalone swords: **19 distinct designs**.
- Standalone shields: **1 design**, not a confirmed tower shield.
- Axe designs: **4**, all from the unlicensed stylized kit; none approved.
- Best Dwarf starting candidate: `source-assets/third-party/grab3d/dwarf/dwarf-rigged.glb`, conditional on armor, optimization, and animation work.
- Best Paladin candidate: `source-assets/noobozkurt-dark-fantasy-weapons/paladin.glb`, conditional on visual/rig review and CC BY attribution.
- Best Buster Sword candidate: `source-assets/noobozkurt-dark-fantasy-weapons/colossal-rusted-greatsword.glb`.
- Best currently found Lynx/Black Leopard candidates: `lynx.glb` and `black-leopard.glb`; both CC BY 4.0 with clips, but neither tested in R.E.D.

## 12. Knight Broadsword gameplay failure and repair

This follow-up investigation supersedes the earlier statement that full-game browser verification had not been performed. It investigated the existing Knight weapon path only; no new assets or character systems were integrated.

### Asset and reproduced failure

- Asset: `RED-restore/RED-main/RED/public/assets/weapons/medieval-pack-1/broadsword.glb` (configured as `Broadsword`).
- Inspection: 657,632 bytes; 34,880 triangles; five rendered meshes/materials; no external texture files; approximate source bounds `0.395 × 0.050 × 1.933` units. Its long axis is Z; the grip is at `min-z`, and the blade extends toward `max-z`.
- The baseline failure reproduced in the actual Vite game when entering gameplay as the Knight with the default Broadsword. The menu selection and model request succeeded; Player construction/equipment then logged: `Could not load equipped weapon "Broadsword". Error: Could not attach the equipped weapon: "hand_R" was not found.`
- The failure occurred during initial gameplay equipment mounting, not selection, asset download, or attacking. Broadsword `HEAD`/`GET` requests returned HTTP 200. The browser animation-frame counter continued to advance: the equipment mount failed and the weapon was absent, but the whole game/render loop did not stop. Headless software rendering was slow and should not be confused with a complete application freeze.

### Root cause and code change

`Player.createModel()` creates the procedural Knight rig and starts importing the animated rig at the same time that the initial equipment is loaded. The procedural rig has `WeaponSocket`; it does not yet have the imported skeleton's named `hand_R`. The configured `hand_R` lookup therefore failed in this startup race even though the imported Knight rig later provides that bone.

The repair in `RED-restore/RED-main/RED/src/player/Player.ts` resolves a requested `hand_R` to the procedural `WeaponSocket` only when the named hand is not present. When the imported rig becomes active, the existing mount path resolves the real `hand_R`. It also validates the destination before clearing the current weapon and enables cast/receive shadows on imported weapon meshes.

The Broadsword attachment in `RED-restore/RED-main/RED/src/player/WeaponConfig.ts` now uses:

| Setting | Value | Evidence |
| --- | --- | --- |
| Grip end / axis | `min-z` / `z` | Measured source geometry places the handle at min-Z and blade toward max-Z. |
| X rotation | `-π/2` | Aligns the measured blade axis to the Knight hand's up/down axis. |
| Target height | `0.85 m` | Sampled against the actual configured Knight runtime clips; at the former `0.95 m`, the walking clip's blade tip reached about `−0.039 m`. |
| Grip offset | `0.152 m` | Existing mount offset retained. |

At `0.85 m`, sampled minimum blade-tip heights were approximately `+0.181 m` idle, `+0.057 m` walking, `+0.334 m` jogging, `+0.217 m` light attack, `+0.205 m` heavy attack, `+0.177 m` block, and `+0.228 m` Dodge_Left. The full-body `Roll` clip still reached approximately `−0.371 m`; the existing animation swings the attached sword through the floor during that pose. This remains a known limitation and is not represented as fixed. Reducing the whole sword enough to clear that clip would make the Broadsword implausibly short; a dodge-specific animation/pose correction needs separate visual validation.

### Browser verification and remaining limitations

- Reproduced the missing-weapon exception before the fix using the normal Knight/Broadsword start route.
- After the fix, launched the Vite app, started a Knight with Broadsword, and checked browser console, page errors, failed requests, and weapon network responses. Broadsword `HEAD` and `GET` returned HTTP 200; no new console/page errors or failed requests were observed.
- The live development F8 combat diagnostic reported `Weapon sweep: hand_R blade ready` and `playing: true`. This confirms the actual gameplay Player had a weapon blade pose after startup, rather than only a menu preview.
- The Gear UI successfully changed the equipped weapon to Dagger; the panel marked it `EQUIPPED`, and the game displayed `Dagger equipped.` This verifies an in-game equipment update, but a complete repeated Broadsword/Dagger/Worn-sword cycle was not established.
- F8 diagnostics confirmed a live light-attack windup/hit window, heavy-attack hit window, `BLOCKING` state, and `Dodge forward` state. During each, the equipped blade diagnostic remained `hand_R blade ready`. These tests verify the action states and blade pose availability, not enemy damage or a visual hand-grip inspection.
- The new Knight save record contained `equipment: ["Broadsword"]`; after a browser reload, Continue was available and the actual gameplay diagnostic again reported `hand_R blade ready`. Broadsword asset requests remained HTTP 200, with no browser errors. Persistence after switching to another weapon was not tested.
- The hub has no active boss or enemy in this test (`Registered hits: 0`). A successful enemy hit/damage, floor transition, repeated equip/unequip leak check, or visual inspection of the in-game grip during each animation was not completed.
- A rendered gameplay screenshot could not be captured: Playwright's screenshot operation timed out while waiting for the headless page render. The separate Three.js mount diagnostics are not an in-game screenshot.
- `npm run build` passed from the actual application root with the existing large-chunk warning. `git diff --check` passed.

The implementation does not change combat rules, character selection, save format, or the Knight rig. Do not treat the forward Roll floor intersection or the untested combat/persistence cases above as verified.

## Follow-up: CC0 sword selection integration

The application root is `RED-restore/RED-main/RED/`. The public game now includes 13 CC0 GLBs from the inspected pack: `absolute-shadow-sword.glb`, `chaos-katana.glb`, `colossal-rusted-greatsword.glb`, `corrupted-greatsword.glb`, `cracked-exile-blade.glb`, `crimson-shadow-greatsword.glb`, `cursed-claymore.glb`, `death-goddess-blade.glb`, `exile-sword.glb`, `moonlight-greatsword.glb`, `rusted-estoc.glb`, `tomb-lord-sword.glb`, and `void-shadow-greatsword.glb`. The original 519 MB archive remains untouched; the other 13 designs were not copied. The included `public/assets/weapons/dark-fantasy/LICENSE-CC0.txt` and manifest record the source and redistribution rights.

The Knight's character-creation menu lists the 11 newly selectable swords alongside the existing Absolute Shadow Sword, Colossal Rusted Greatsword, and legacy equipment. Selecting an item routes the selection to the character preview and loads the selected model into an interactive Three.js preview with drag rotation. Model-specific attachment-axis, grip-end, and scale settings use a shared normalization helper in gameplay and the character preview. New saves receive the compatible Knight inventory; save normalization preserves valid selections. New greatswords are tagged two-handed, but **do not have a second-hand grip** and use the shared existing Knight sword animations. Their attachment orientations and complete combat behavior are not yet visually validated, so this is not evidence of a finished two-handed weapon system.

The four anime greatswords and four anime axes from separate source archives remain explicitly displayed as locked because their redistribution license is unverified. No axes were integrated. Dwarf is a heritage selection on the existing Knight setup, not a separate playable Dwarf class; there is no Dwarf axe combat or animation implementation. Paladin and shield equipment remain unavailable.

### Browser and build verification for this follow-up

- **PASS, character-selection browser check:** the default Broadsword preview reached its ready state; selecting Moonlight Greatsword changed the selected name and preview to `Moonlight Greatsword · drag to rotate`. Its public GLB returned HTTP 200.
- **PASS, actual-game equipment browser check:** started a Knight with Moonlight Greatsword, then equipped Exile Sword, Broadsword, Buster Sword, and Exile Sword again through the Gear UI. Each was marked `EQUIPPED`; the downloaded GLBs returned HTTP 200. After reload and Continue, Exile Sword remained equipped. The browser reported no console errors, page errors, or failed requests.
- **PASS, license gate display:** all four unlicensed anime greatswords were visible as `LOCKED · LICENSE NOT VERIFIED`; selecting Dwarf heritage also displayed all four unlicensed axes with the same locked status.
- **NOT VERIFIED:** visual hand grip/orientation during movement or attacks, enemy damage, performance/memory behavior after extensive switching, or GitHub Pages deployment. The equipment browser test established that the gameplay equip path loaded and equipped the models, but did not visually inspect the hand attachment or prove combat contact behavior.
- **PASS, build:** `npm run build` from the application root completed TypeScript and Vite production builds; the output contains all 13 dark-fantasy GLBs. Vite reports its existing large-chunk warning.

## Follow-up: anime weapon licensing and selection

The earlier audit treated the Anime Greatsword Kit and Anime Axe Kit as uncleared because their local FBX archives did not contain license statements. The official FreeGameUI listings were subsequently checked and both explicitly declare CC0 1.0: [Anime Greatsword Kit](https://3d.freegameui.net/en/models/anime-greatsword-kit) and [Anime Axe Kit](https://3d.freegameui.net/en/models/anime-axe-kit). This supersedes the earlier unverified-license and locked-status conclusions. The package does not identify an original author.

The public app now includes byte-identical copies of the inspected aggregate GLBs at `RED-restore/RED-main/RED/public/assets/weapons/anime/anime-greatsword-kit.glb` (5,552,624 bytes) and `RED-restore/RED-main/RED/public/assets/weapons/anime/anime-axe-kit.glb` (4,817,604 bytes). The greatsword bundle has 119 component meshes, 13 materials, 33,202 vertices / 22,472 triangles, embedded 1K/2K images, and no skeleton or clips. The axe bundle has 183 component meshes, eight materials, 32,101 vertices / 25,040 triangles, embedded 1K images, and no skeleton or clips. Both keep their original GLB materials and embedded texture/emissive data.

All eight variants are selectable by Knight: Radiant Feather (`WB`), Mech Hub (`GC`), Crimson Cleaver (`BR`), Crystal Leaf (`WG`), Amber Crescent (`AXE`), Halo Wing (`AXH`), Machine Hub (`AXM`), and Dusk Serrated (`AXD`). Runtime and preview discard unselected component meshes before fitting the model, so each choice mounts and renders as an individual weapon. They use the existing Knight melee animation, damage, and weapon-sweep pipeline; no new animation clips, bow combat, or second-hand grip were added. Attachment scale/orientation during live movement and attacks remains unverified.

- **PASS, build:** `npm run build` from `RED-restore/RED-main/RED` completed TypeScript and Vite production builds with the existing large-chunk warning.
- **NOT VERIFIED:** in-browser rendering, visual grip placement during attacks, and hit registration using each anime variant. The prior browser checks covered only the existing/dark-fantasy sword equipment.

## Follow-up: playable Dwarf uses the imported Grab3D rig

The Dwarf asset selected for runtime is the existing rigged source file `source-assets/third-party/grab3d/dwarf/dwarf-rigged.glb` (14,249,348 bytes). The separate `source-assets/noobozkurt-dark-fantasy-weapons/dwarf (1).glb` is a static 800k-triangle visual reference and is not used. The runtime derivative is `RED-restore/RED-main/RED/public/assets/characters/races/dwarf-rigged-75k.glb` (5,956,536 bytes), produced from the rigged source with glTF Transform simplification to 75k triangles and MikkTSpace tangent generation. The original source GLB and its CC0 license/manifest remain unchanged.

The runtime derivative retains one skinned mesh, the 24-joint `Hips`/`RightHand` skeleton, the embedded 2048px base-color, normal, and metallic-roughness JPEG maps, and both source clips (`walk`, `run`). Runtime scales it to 1.4m and maps `walk`, `run`, and `sprint` to those clips. Equipment configured for `hand_R` is routed to the asset's `RightHand` bone. The menu preview and gameplay Player now consume the same `GRAB3D_DWARF` configuration. New-game creation, save restore/Continue, and floor transitions all retain the character race; no alternate Dwarf actor path is selected. The source places its skinned mesh under an `Armature` node scaled to 0.01, which glTF Transform's validator reports as `NODE_SKINNED_MESH_NON_ROOT`; this same hierarchy is in the original GLB. Flattening introduces a skin-local-transform warning, so the verified Three.js-compatible source hierarchy is preserved.

The procedural Dwarf remains available in the generic `createCharacterRig` factory, but it is no longer constructed for the playable Dwarf: the Dwarf config explicitly disables procedural fallback and `Player` begins with an empty rig container until the GLB is accepted. If the GLB fails to load or validate, an error is logged and the placeholder is not shown. Human and Elf paths keep their prior behavior.

Compatibility limits are explicit. Grab3D's `Hips`, `LeftArm`, `RightHand`, etc. hierarchy differs in naming and proportions from the Knight's lowercase `pelvis`/`hand_R` skeleton. The asset's own `walk` and `run` clips target its own skeleton and are used directly; the Knight animation library is not retargeted onto it. It has no authored idle, attack, block, dodge, hit, or death clips. Idle leaves the imported rig at its rest pose; code-driven hit recoil still runs through `GLTFCharacterRig`; attacks retain legacy melee target selection instead of requiring a nonexistent animated blade sweep. The imported axe can mount to `RightHand`, but its two-handed grip is not rigged and no second hand is attached.

### Browser and build verification

- **PASS, selection preview:** selected Dwarf in Chromium; the preview requested `dwarf-rigged-75k.glb` with HTTP 200. No console/page errors or failed requests occurred.
- **PASS, new game and equipment:** started as Dwarf with Dusk Serrated Axe selected. The Dwarf GLB and anime axe kit returned HTTP 200; F8 reported `Weapon sweep: hand_R blade ready` after the import/attachment completed.
- **PASS, attack input:** a canvas attack reached the Dwarf's `WINDUP` state and exposed a timed hit window while the axe pose remained available. The hub had no target in range, so enemy damage/hit registration was not established.
- **PASS, movement:** F8 reported `PLAYER GROUNDED AND MOVING`, `movement state requested: Walk`, and the Player position advanced from the initial spawn during held forward input.
- **PASS, save and Continue:** opened a fresh page in the same browser context, observed `Continue ... Wayfarer · Dwarf`, continued, and the gameplay HUD reported `DWARF`; the Dwarf GLB was requested again with HTTP 200.
- **NOT VERIFIED, pixels/visual grip:** headless Chromium's screenshot operation timed out and direct WebGL `readPixels` returned a blank buffer, so pixel-level inspection of face/armor appearance, ground contact, and axe grip could not be completed. Runtime GLTF construction succeeded without fallback or console errors, but this is not a visual screenshot review.
- **PASS, build:** `npm run build` from `RED-restore/RED-main/RED` completed TypeScript and Vite production builds; only the project's existing large-chunk warning remains.
