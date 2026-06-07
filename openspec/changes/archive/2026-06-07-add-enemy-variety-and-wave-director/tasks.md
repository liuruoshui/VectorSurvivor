## 1. Enemy Data Model

- [x] 1.1 Extend shared enemy typing to represent Shard, Sniper, Spreader, and Boss enemy kinds.
- [x] 1.2 Update enemy creation and pooled enemy defaults so each spawned enemy has a valid kind and archetype-specific stats.
- [x] 1.3 Preserve existing enemy defeat, score, XP drop, boss defeat, and particle feedback paths for all enemy kinds.

## 2. Wave Director and Spawning

- [x] 2.1 Replace the single regular enemy spawn selection with a time-based wave director for 0-30s, 30-60s, 60-90s, and 90-120s segments.
- [x] 2.2 Add conservative spawn weighting or selection rules so early waves favor Shards and later waves include Snipers and Spreaders.
- [x] 2.3 Keep boss spawning at the existing boss time and ensure regular wave spawning continues without blocking boss behavior.

## 3. Enemy Behaviors and Bullet Patterns

- [x] 3.1 Implement Shard movement as direct collision pressure with no bullet firing.
- [x] 3.2 Implement Sniper movement and aimed bullet firing toward the player's current position.
- [x] 3.3 Implement Spreader movement and spread-pattern volley firing.
- [x] 3.4 Ensure aimed and spread enemy bullets use existing player hit, graze, Orbit Blade blocking, and bullet rendering behavior.

## 4. Rendering and Presentation

- [x] 4.1 Update enemy rendering so Shard, Sniper, Spreader, and Boss enemies are visually distinguishable while preserving neon vector style.
- [x] 4.2 Verify mixed enemy waves remain readable when player bullets, enemy bullets, XP gems, particles, and Orbit Blade visuals are active.

## 5. Verification

- [x] 5.1 Run `npm run typecheck` and fix any TypeScript errors.
- [x] 5.2 Run `npm run lint` and fix any reported issues.
- [x] 5.3 Run `npm run build` and verify the production build succeeds.
- [x] 5.4 Perform a browser smoke test: start a run, observe Shard-only early pressure, Sniper introduction, Spreader introduction, mixed final segment with boss, XP drops, graze, Orbit Blade blocking, and unchanged victory/defeat flow.
