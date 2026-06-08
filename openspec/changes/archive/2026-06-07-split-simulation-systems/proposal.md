## Why

The single-run MVP now has enough weapon, enemy, boss, bullet, XP, upgrade, and run-resolution behavior that `src/simulation.ts` is becoming the main bottleneck for adding more in-run content safely. Splitting simulation responsibilities now keeps the project ready for more weapons, enemies, and boss behavior while preserving the current playable MVP.

Two small in-run polish issues should be handled in the same pass: low-health players need a recovery option during level-up choices, and XP gems should read more brightly against the dark arena.

## What Changes

- Split the monolithic gameplay simulation into focused TypeScript system modules for player, weapons, enemies, boss behavior, bullets/combat, XP, particles, and run resolution.
- Keep `updateSimulation` as the orchestration entry point used by the game loop, but move subsystem behavior out of the large central file.
- Preserve current 120-second MVP behavior, including controls, combat, enemy waves, boss segment, Orbit Blade, Pulse Cannon evolution, XP collection, level-up pause, graze, victory/defeat, rendering, and persistence.
- Add a conditional level-up option that appears only when the player's current HP is below 50% of maximum HP and restores 30% of max HP when selected.
- Brighten XP gem presentation so dropped XP gems are easier to see while retaining the neon vector visual style.
- No new runtime dependencies or gameplay framework changes.

## Capabilities

### New Capabilities
- `simulation-system-architecture`: Defines the expected internal organization and behavior-preservation constraints for focused simulation system modules.

### Modified Capabilities
- `web-mvp-gameplay`: Adds the low-health recovery level-up option and brighter XP gem presentation requirements.

## Impact

- Affected source areas: `src/simulation.ts`, likely new simulation system modules under `src/`, `src/upgrades.ts`, `src/types.ts`, and `src/renderer.ts`.
- Existing public runtime entry points should remain stable: `game.ts` should continue calling `updateSimulation(...)` and `burst(...)` or equivalent exported simulation helpers.
- Build/test impact: TypeScript module boundaries and imports must be updated; `npm run typecheck`, `npm run lint`, and `npm run build` should pass.
- No localStorage schema change is required.
