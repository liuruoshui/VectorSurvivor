## 1. State and Upgrade Model

- [x] 1.1 Extend shared types to represent Orbit Blade ownership, level, orbit timing, and any hit cooldown state needed for repeat-hit control.
- [x] 1.2 Initialize and reset Orbit Blade run state alongside existing player, Pulse Cannon, run stats, and entity arrays.
- [x] 1.3 Extend upgrade kinds and option generation so Orbit Blade can be acquired before ownership and upgraded while below its MVP maximum level.
- [x] 1.4 Apply Orbit Blade acquisition and upgrade effects without changing existing Pulse Cannon, capacitor, evolution, or generic stat upgrade behavior.

## 2. Simulation and Combat

- [x] 2.1 Add Orbit Blade simulation updates during active gameplay after acquisition, including orbit angle progression and derived blade damage positions.
- [x] 2.2 Implement Orbit Blade enemy overlap damage and enemy bullet blocking with a simple repeat-hit limiter so enemies are not damaged every rendered frame.
- [x] 2.3 Reuse existing enemy defeat, score, XP gem, boss defeat, and particle feedback paths when Orbit Blade kills or hits enemies.
- [x] 2.4 Verify Pulse Cannon still fires from mouse input while Orbit Blade is owned.

## 3. Rendering and UI

- [x] 3.1 Render Orbit Blade as neon vector Canvas2D primitives around the player when owned.
- [x] 3.2 Update HUD weapon text to include Pulse Cannon state and owned Orbit Blade level concisely.
- [x] 3.3 Ensure level-up cards clearly distinguish Orbit Blade acquisition from Orbit Blade upgrades.

## 4. Verification

- [x] 4.1 Run `npm run typecheck` and fix any TypeScript errors.
- [x] 4.2 Run `npm run lint` and fix any reported issues.
- [x] 4.3 Run `npm run build` and verify the production build succeeds.
- [x] 4.4 Perform a browser smoke test: start a run, level up, acquire Orbit Blade, confirm it renders, damages enemies, blocks enemy bullets, upgrades, and Pulse Cannon still works.
