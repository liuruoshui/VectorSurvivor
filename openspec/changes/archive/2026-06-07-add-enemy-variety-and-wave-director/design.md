## Context

The browser MVP already supports a 120-second run, player movement and aiming, Pulse Cannon progression, Supernova Pulse evolution, Orbit Blade acquisition/upgrades, enemy bullets, graze, XP drops, and a lightweight boss at 90 seconds. The remaining combat gap is that regular enemies are implemented as a single generic behavior, so the run does not yet create distinct pressure patterns before the boss segment.

This change adds a small enemy-archetype layer and a lightweight wave director while keeping the current Vite/TypeScript Canvas2D runtime and shared `GameState` architecture. It should build on the existing simulation loop rather than introducing ECS, a new renderer, or a broader simulation refactor.

## Goals / Non-Goals

**Goals:**

- Add three MVP regular enemy archetypes: Shard, Sniper, and Spreader.
- Use elapsed run time to choose which archetypes can spawn and how spawn pressure ramps.
- Support aimed and spread bullet patterns for regular enemies.
- Preserve existing boss behavior, run duration, upgrade flow, Orbit Blade blocking, XP/scoring, graze, and local persistence.
- Keep the implementation simple enough to fit the current module layout.

**Non-Goals:**

- Do not add the full GDD enemy roster in this change.
- Do not add lasers, bouncing bullets, homing bullets, bloom bullets, elite enemies, or split-on-death enemies.
- Do not change run duration, boss spawn time, victory conditions, or localStorage schema.
- Do not introduce ECS, external gameplay frameworks, or new dependencies.
- Do not perform a large `simulation.ts` system split as part of this gameplay change.

## Decisions

### Decision: Add an explicit enemy archetype field

Represent regular enemy type with a small discriminated value such as `kind: 'shard' | 'sniper' | 'spreader' | 'boss'` on the existing `Enemy` shape.

Rationale:
- The current `Enemy` object already carries movement, shooting, score, XP, and boss fields.
- Adding a kind preserves existing pooled-object behavior and avoids a larger inheritance or ECS design.
- Renderer and simulation can switch on one field to choose visuals and behavior.

Alternative considered: separate arrays per enemy type. This would make type-specific updates simple, but it would complicate existing shared collision, defeat, scoring, Orbit Blade, and rendering loops for little MVP benefit.

### Decision: Use a lightweight time-window wave director

Spawn selection should be based on elapsed run time within the 120-second MVP:

| Time | Spawn pool | Intent |
|------|------------|--------|
| 0-30s | Shard | Teach movement and collision pressure |
| 30-60s | Shard + Sniper | Introduce aimed bullet pressure |
| 60-90s | Shard + Sniper + Spreader | Introduce spread dodging before boss |
| 90-120s | Shard + Sniper + Spreader + Boss | Sustain mixed pressure during the boss segment |

Rationale:
- This matches the short MVP duration better than the full 30-minute GDD wave table.
- It creates a readable difficulty curve without requiring new UI or configuration systems.
- It keeps Boss timing at 90 seconds intact.

Alternative considered: random weighted spawning over the whole run. This would be easier to implement, but it could expose Spreader too early and make the run feel less intentionally paced.

### Decision: Keep bullet representation unchanged

Regular enemy patterns should continue using the existing `Bullet` type. Aimed shots and spread shots only differ in spawn angles, count, speed, radius, damage, and lifetime.

Rationale:
- Existing player damage, graze, Orbit Blade blocking, and rendering already work with enemy bullets.
- Avoiding bullet subtypes keeps this change focused on enemy variety.

Alternative considered: add bullet pattern or bullet kind fields now. That would be useful for future homing, laser, bloom, or bounce behavior, but it is unnecessary for simple aimed/spread bullets.

### Decision: Keep enemy tuning data close to simulation for this change

Use a small archetype stats table or helper functions in the current simulation module rather than adding a new data loading/configuration layer.

Rationale:
- The project currently uses source-level constants and simple TypeScript modules.
- A data-driven config layer would be premature for three enemies.
- Future work can extract `enemySystem.ts` or data tables when enemy count grows.

Alternative considered: create a dedicated enemy system module immediately. This aligns with the simulation follow-up memo, but this proposal is primarily gameplay-facing and should avoid bundling broad refactor work.

## Risks / Trade-offs

- Enemy and wave logic may increase `simulation.ts` complexity → Keep helpers small and avoid unrelated refactors; consider a later dedicated simulation-split proposal after this gameplay change lands.
- Spawn weighting may make the run too easy or too hard → Start with conservative enemy counts and preserve existing build/typecheck verification plus browser smoke testing.
- Spreader bullets may overwhelm early players → Gate Spreader to the 60-second mark and use modest spread count/speed for the MVP.
- Orbit Blade bullet blocking could become too strong against spread shots → Verify that Spreader still creates pressure while allowing Orbit Blade to feel useful.
