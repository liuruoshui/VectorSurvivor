## 1. Module Foundation

- [x] 1.1 Extract shared domain types from `src/main.ts` into a common types module.
- [x] 1.2 Extract shared constants such as run duration, boss time, and storage key into a constants module.
- [x] 1.3 Extract math helpers and collision helpers into a utility module.
- [x] 1.4 Extract reusable active/inactive entity pool logic into a pool module.
- [x] 1.5 Extract player, weapon, run stats, and world-state creation/reset helpers into a state module.

## 2. Runtime System Extraction

- [x] 2.1 Extract keyboard and mouse tracking plus event listener setup into an input module.
- [x] 2.2 Extract localStorage meta-stat loading and saving into a persistence module while preserving the existing storage key.
- [x] 2.3 Extract upgrade option generation and upgrade application into an upgrades module.
- [x] 2.4 Extract gameplay update systems for player movement, weapon firing, spawning, enemies, bullets, gems, particles, damage, XP, graze, boss behavior, and run resolution into simulation modules or a simulation module.
- [x] 2.5 Extract Canvas2D drawing functions into a renderer module that reads state without owning simulation decisions.
- [x] 2.6 Extract DOM lookup, overlay visibility, HUD updates, menu stats, result stats, and upgrade card rendering into a UI module.

## 3. Game Orchestration

- [x] 3.1 Create a game orchestration module that wires state, input, UI callbacks, simulation updates, rendering, resize handling, and the animation frame loop.
- [x] 3.2 Reduce `src/main.ts` to stylesheet import, canvas lookup, game creation, and startup.
- [x] 3.3 Ensure game mode transitions still pause simulation during menu, pause, level-up, victory, and defeat states.
- [x] 3.4 Ensure UI callbacks for start, resume, retry, main menu, and upgrade selection invoke the same state transitions and effects as before.

## 4. Behavior Preservation

- [x] 4.1 Verify the main menu starts a 120-second Sigma/Pulse Cannon run.
- [x] 4.2 Verify keyboard movement, mouse aiming, mouse firing, and Esc pause still work.
- [x] 4.3 Verify enemy spawning, enemy bullets, player damage, enemy defeat, XP gem pickup, level-up choices, and upgrade application still work.
- [x] 4.4 Verify Supernova Pulse evolution, explosion damage, graze scoring, boss spawn at 90 seconds, boss patterns, victory, defeat, and result stats still work.
- [x] 4.5 Verify localStorage meta stats still load and save using the existing key.

## 5. Verification

- [x] 5.1 Run `npm run typecheck` and fix reported issues.
- [x] 5.2 Run `npm run lint` and fix reported issues.
- [x] 5.3 Run `npm run build` and fix build errors.
- [x] 5.4 Run a browser smoke test covering start, play, level-up, pause/resume, boss appearance, run end, and menu stats.
