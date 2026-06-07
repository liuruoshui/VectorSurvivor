## 1. Project Setup

- [x] 1.1 Create a Vite + TypeScript web application structure in the repository.
- [x] 1.2 Add npm scripts for development, build, preview, lint, and typecheck where supported by the chosen setup.
- [x] 1.3 Create the base HTML, CSS, and canvas layout for a full-window desktop browser game.

## 2. Core Runtime Architecture

- [x] 2.1 Implement the main game state machine for menu, playing, levelUp, paused, victory, and defeat states.
- [x] 2.2 Implement the requestAnimationFrame game loop with delta clamping and simulation updates only during playing state.
- [x] 2.3 Implement keyboard and mouse input tracking for movement, aiming, and shooting.
- [x] 2.4 Define core TypeScript data structures for player, weapons, enemies, bullets, gems, boss, particles, upgrades, and run stats.
- [x] 2.5 Implement reusable pools or active/inactive arrays for bullets, enemies, gems, and particles.

## 3. Canvas Rendering and UI

- [x] 3.1 Implement Canvas2D rendering for the arena grid and neon vector-style entities.
- [x] 3.2 Implement visual feedback for shooting, hits, enemy death, XP pickup, graze, player damage, and weapon evolution.
- [x] 3.3 Implement HTML/CSS overlays for main menu, HUD, level-up choices, pause state, boss warning, and result screen.
- [x] 3.4 Wire UI overlays to game state transitions without advancing simulation during modal states.

## 4. Player and Combat

- [x] 4.1 Implement Sigma player movement with arena bounds, HP, hitbox, invulnerability timing, and damage feedback.
- [x] 4.2 Implement Pulse Cannon firing toward the mouse with MVP weapon levels and configurable fire rate, damage, projectile count, and projectile speed.
- [x] 4.3 Implement player bullet movement, lifetime, enemy collision, damage application, and cleanup.
- [x] 4.4 Implement enemy bullet movement, player collision, damage application, and cleanup.

## 5. Enemies, Waves, and XP

- [x] 5.1 Implement the MVP enemy type with HP, movement pressure, collision damage, and aimed bullet firing.
- [x] 5.2 Implement timed enemy spawning and basic difficulty ramping across the 120-second run.
- [x] 5.3 Implement enemy defeat scoring and XP gem drops.
- [x] 5.4 Implement XP gem pickup radius, XP accumulation, level thresholds, and level-up triggering.

## 6. Upgrade, Evolution, and Graze Systems

- [x] 6.1 Implement three-choice level-up generation from available Pulse Cannon, Energy Capacitor, and stat upgrade options.
- [x] 6.2 Implement upgrade selection effects and resume gameplay after selection.
- [x] 6.3 Implement Supernova Pulse evolution availability when Pulse Cannon and Energy Capacitor conditions are met.
- [x] 6.4 Implement evolved Pulse Cannon explosion damage and distinct visual feedback.
- [x] 6.5 Implement graze detection so each enemy bullet can award graze score at most once.

## 7. Boss and Run Resolution

- [x] 7.1 Implement Core Matrix Lite spawning at 90 seconds with boss HUD/warning.
- [x] 7.2 Implement at least two dodgeable boss bullet patterns.
- [x] 7.3 Implement optional boss HP, damage intake, defeat reward, and cleanup.
- [x] 7.4 Implement victory when the player survives to 120 seconds.
- [x] 7.5 Implement defeat when player HP reaches zero.
- [x] 7.6 Implement result screen stats for outcome, time, score, level, kills, graze count, boss defeated, and Vector Core earned.

## 8. Persistence and Verification

- [x] 8.1 Implement localStorage persistence for runs played, victories, best score, and Vector Core earned.
- [x] 8.2 Load persisted stats on startup and expose them in the menu or result flow.
- [x] 8.3 Run lint and typecheck commands if available and fix reported issues.
- [x] 8.4 Run a production build and fix build errors.
- [x] 8.5 Manually verify a full 120-second victory run, a defeat run, a level-up selection, a graze event, a weapon evolution, boss spawn, and persisted stats.
