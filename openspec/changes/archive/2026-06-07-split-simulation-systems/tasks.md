## 1. Simulation System Split

- [x] 1.1 Map current `src/simulation.ts` functions to focused system modules according to the design responsibilities.
- [x] 1.2 Create focused simulation system modules for player, weapons, enemies, boss, bullets, combat, XP, particles, and run resolution.
- [x] 1.3 Move player movement and player damage/invulnerability behavior into the player system.
- [x] 1.4 Move Pulse Cannon, Orbit Blade, weapon stat, and player projectile behavior into the weapon system.
- [x] 1.5 Move regular enemy spawning, wave selection, and regular enemy behavior into the enemy system.
- [x] 1.6 Move boss spawning and boss attack pattern behavior into the boss system.
- [x] 1.7 Move bullet movement, bullet lifetime, collision routing, shared combat resolution, enemy defeat, explosion, graze, blocking, and gem-drop helpers into bullet/combat systems.
- [x] 1.8 Move XP gem attraction, pickup, XP gain, level-up triggering, particle lifetime, and run-resolution checks into their focused systems.
- [x] 1.9 Keep `updateSimulation` as the single game-loop orchestration entry point and preserve the current update order.

## 2. In-Run Gameplay Polish

- [x] 2.1 Add a recovery upgrade kind and upgrade option text for restoring 30% of maximum HP.
- [x] 2.2 Include the recovery option only when current HP is below 50% of maximum HP during level-up option generation.
- [x] 2.3 Apply the recovery upgrade by healing 30% of maximum HP without exceeding maximum HP and then resuming gameplay normally.
- [x] 2.4 Brighten XP gem rendering color and/or glow while preserving the neon vector visual style and existing XP mechanics.

## 3. Verification

- [x] 3.1 Run `npm run typecheck` and fix any TypeScript errors.
- [x] 3.2 Run `npm run lint` and fix any lint/typecheck errors.
- [x] 3.3 Run `npm run build` and confirm the production build succeeds.
- [x] 3.4 Smoke test a browser run: start menu, movement, shooting, enemy waves, Orbit Blade, XP pickup, low-health recovery option, boss segment, victory/defeat, and result screen.
