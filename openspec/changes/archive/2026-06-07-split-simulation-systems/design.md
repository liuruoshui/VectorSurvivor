## Context

The current browser MVP runtime is already modular at the top level, but most in-run simulation behavior remains concentrated in `src/simulation.ts`. That file owns player movement, primary and secondary weapon behavior, enemy wave selection, regular enemy behavior, boss behavior, bullet movement and collisions, XP gem pickup, level-up triggering, particle updates, damage, graze, and run resolution.

The project is now prioritizing richer single-run content before the out-of-run progression loop. That makes simulation boundaries more important: future weapons, enemies, and boss patterns should have clear homes without requiring unrelated edits in one large file.

## Goals / Non-Goals

**Goals:**
- Split gameplay simulation into focused modules while keeping the existing game-loop contract stable.
- Preserve current MVP behavior during the refactor.
- Keep the data-oriented `GameState` approach and existing object pooling style.
- Add the low-health recovery upgrade option through the existing upgrade choice flow.
- Brighten XP gem rendering without changing XP mechanics.
- Keep the implementation dependency-free and framework-free.

**Non-Goals:**
- Do not introduce ECS, a physics engine, a renderer framework, or a dependency injection layer.
- Do not add the out-of-run Vector Core upgrade loop in this change.
- Do not redesign the full upgrade economy or add new weapons beyond the requested recovery option.
- Do not change localStorage persistence schema.
- Do not change the 120-second MVP timing, enemy wave timings, boss timing, or victory condition.

## Decisions

### Keep `updateSimulation` as the public orchestration entry point

`game.ts` should continue importing and calling `updateSimulation(state, input, dt, callbacks)`. The refactor should move responsibilities behind that entry point rather than changing the game loop.

Alternative considered: call every system directly from `game.ts`. This would make orchestration visible, but it would spread simulation sequencing into the application layer and make future changes less contained.

### Split by gameplay responsibility, not by entity type alone

Use focused modules aligned with the existing responsibilities:
- `playerSystem.ts`: movement, bounds, player damage/invulnerability.
- `weaponSystem.ts`: Pulse Cannon, Orbit Blade, weapon stats, player-fired projectiles.
- `enemySystem.ts`: wave selection, regular enemy spawning, regular enemy behavior.
- `bossSystem.ts`: boss spawn and boss patterns.
- `bulletSystem.ts`: bullet movement, bullet lifetime, player/enemy bullet collision routing.
- `combatSystem.ts`: shared damage helpers, enemy defeat, explosions, graze, bullet blocking, gem drops where combat-owned.
- `xpSystem.ts`: XP gem attraction, pickup, XP totals, level-up callback triggering.
- `particleSystem.ts`: burst creation and particle lifetime.
- `runSystem.ts`: run timer, boss timing trigger, victory/defeat resolution checks.

Alternative considered: split into many tiny files for every function. That would reduce file size but increase import noise and make the small MVP harder to follow.

### Preserve shared mutable `GameState`

Systems should continue receiving and mutating the shared `GameState`. This matches the current runtime and avoids broad data model migration.

Alternative considered: return immutable state changes from each system. That would be cleaner for testing but excessive for the current Canvas action game MVP.

### Centralize shared cross-system helpers where needed

Some behavior crosses boundaries: bullets need combat resolution, Orbit Blade blocks bullets, enemy defeat drops XP gems, evolved Pulse explosions damage multiple enemies. Shared helpers should live in a small combat-oriented module rather than duplicating logic.

Alternative considered: keep all cross-system behavior in the old simulation file. That would reduce initial movement but fail the purpose of splitting simulation responsibilities.

### Add recovery as an upgrade kind

Add a new upgrade kind for HP recovery and include it in `buildUpgradeOptions` only when `player.hp < player.maxHp * 0.5`. Applying it restores 30% of max HP, clamped to max HP.

Alternative considered: make recovery automatic at level-up. That would remove choice and reduce build tension, so it does not fit the current upgrade-choice pattern.

### Brighten XP gems only at presentation level

The XP gem visibility fix should primarily update the renderer color/glow values. XP values, pickup radius, attraction, and drop frequency stay unchanged.

Alternative considered: increase gem size. That might improve visibility but could imply a larger pickup object; color/glow is a lower-risk visual polish.

## Risks / Trade-offs

- Refactor can accidentally change simulation order → Keep `updateSimulation` sequencing equivalent and verify with manual smoke testing plus build/typecheck.
- Cross-system imports can become circular → Keep shared combat/particle helpers dependency-light and avoid importing orchestration modules from leaf systems.
- Too many files can make the MVP harder to navigate → Split only by the responsibilities listed above, not by every helper function.
- Recovery option can crowd upgrade choices → Include it only under 50% HP and keep the existing three-card choice limit.
- Visual brightening can become too noisy → Adjust gem fill/glow while preserving the existing neon green identity.
