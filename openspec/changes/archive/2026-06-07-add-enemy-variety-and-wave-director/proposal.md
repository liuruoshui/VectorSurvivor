## Why

The current MVP combat loop has strong player progression through Pulse Cannon, Supernova Pulse, and Orbit Blade, but regular enemy pressure is still mostly a single chase-and-shoot behavior. Adding a small set of distinct enemy archetypes and a time-based wave director will make the 120-second run feel more varied, better support existing weapon choices, and create a clearer difficulty curve before the boss segment.

## What Changes

- Add multiple regular enemy archetypes for the MVP run:
  - Shard: fast collision-focused pressure enemy with no bullets.
  - Sniper: ranged enemy that keeps distance and fires aimed bullets.
  - Spreader: mid-range enemy that fires spread-pattern bullets.
- Replace the single regular enemy spawn behavior with a lightweight wave director that selects enemy types based on elapsed run time.
- Add normal-enemy bullet pattern support for aimed shots and spread shots.
- Update enemy presentation so different archetypes are visually distinguishable with neon vector-style shapes or colors.
- Preserve existing boss timing, victory condition, player weapons, upgrades, graze, Orbit Blade blocking, XP drops, scoring, and local persistence behavior.

## Capabilities

### New Capabilities

- `enemy-wave-combat`: Enemy archetypes, time-based wave selection, and regular-enemy bullet pattern variety for the 120-second MVP run.

### Modified Capabilities

- `web-mvp-gameplay`: Enemy combat loop behavior changes from a single generic regular enemy to a wave-directed mix of distinct enemy archetypes while preserving existing MVP run flow.

## Impact

- Affected runtime systems:
  - `src/types.ts` for enemy archetype/state representation.
  - `src/state.ts` if enemy defaults need to include archetype-specific fields.
  - `src/simulation.ts` for spawn selection, enemy behavior, bullet pattern firing, damage/death handling integration, and boss preservation.
  - `src/renderer.ts` for distinct enemy visuals.
- No new npm dependencies are expected.
- No persistence format changes are expected.
- No breaking public API changes are expected.
