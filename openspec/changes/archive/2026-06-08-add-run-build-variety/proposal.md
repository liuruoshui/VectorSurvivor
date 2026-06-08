## Why

The current 120-second run has a complete MVP loop, but upgrade choices can converge quickly because the player has only one primary weapon line, one secondary weapon, and a small set of generic stat upgrades. Adding a focused set of run-only build options will make each run feel more varied before expanding into broader meta progression.

## What Changes

- Add a new run build variety capability covering additional in-run weapons, passives, and upgrade draft rules.
- Introduce one additional secondary weapon option with distinct automatic combat behavior from Orbit Blade.
- Introduce new passive upgrade options that change moment-to-moment run behavior rather than only increasing generic damage, fire rate, or speed.
- Improve level-up draft composition so eligible build-defining choices appear reliably and upgrade selections avoid offering only generic stat cards when build choices are available.
- Preserve the existing 120-second MVP flow, Pulse Cannon, Orbit Blade, enemy waves, boss segment, persistence, and PC-first control model.

## Capabilities

### New Capabilities
- `run-build-variety`: Additional run-only build choices, including a new secondary weapon, passive upgrade options, and draft composition rules that increase build variety during a single run.

### Modified Capabilities
- `web-mvp-gameplay`: Level-up choices expand beyond the current Pulse Cannon, Orbit Blade, Energy Capacitor, recovery, and generic stat upgrades while preserving paused three-choice selection behavior.
- `secondary-weapon-combat`: Secondary weapon acquisition and presentation expand from a single Orbit Blade option to multiple distinct secondary weapon options.

## Impact

- Affected gameplay systems: upgrade option generation and application, weapon simulation, combat interactions, rendering, HUD weapon/passive display, and shared `GameState` domain types.
- Affected files are expected around `src/types.ts`, `src/upgrades.ts`, `src/weaponSystem.ts`, `src/combatSystem.ts`, `src/renderer.ts`, `src/ui.ts`, and potentially small orchestration updates in `src/simulation.ts`.
- No new runtime dependencies, gameplay framework, renderer, or persistence schema migration is required for this run-only change.
