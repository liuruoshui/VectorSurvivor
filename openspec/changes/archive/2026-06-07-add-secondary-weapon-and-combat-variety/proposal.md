## Why

The current Web MVP has a working survival loop, but its run-to-run build depth is still centered on a single Pulse Cannon path. Adding a first secondary weapon will validate the multi-weapon Roguelite direction from the GDD and create a concrete reason to evolve the combat and weapon systems beyond one hardcoded weapon.

## What Changes

- Add a secondary weapon capability for the browser MVP, starting with an Orbit Blade-style weapon that damages enemies near the player and blocks enemy bullets through rotating blade entities or equivalent vector primitives.
- Allow the secondary weapon to appear in level-up choices, be acquired without replacing Pulse Cannon, and receive simple level upgrades.
- Track secondary weapon ownership and level in run state so both Pulse Cannon and the defensive secondary weapon can contribute during the same run.
- Render the secondary weapon and its hit feedback using the existing neon vector Canvas2D style.
- Update HUD/upgrade text so the player can understand when the secondary weapon is acquired and upgraded.
- Preserve the existing 120-second MVP loop, Pulse Cannon progression, Supernova Pulse evolution, boss segment, persistence behavior, and PC keyboard/mouse control scheme.
- Do not add new dependencies, ECS architecture, renderer migration, mobile controls, or a full weapon inventory UI in this change.

## Capabilities

### New Capabilities
- `secondary-weapon-combat`: Defines acquiring, upgrading, simulating, rendering, and presenting a first defensive secondary weapon that coexists with Pulse Cannon and can block enemy bullets during MVP runs.

### Modified Capabilities
- `web-mvp-gameplay`: Level-up choices, HUD weapon display, and combat rendering are expanded to include the secondary weapon while preserving existing MVP behavior.

## Impact

- Affects TypeScript runtime modules under `src/`, especially state/types, upgrades, simulation, renderer, UI/HUD, and game orchestration where needed.
- May introduce focused weapon-related helpers or modules if useful, but should keep the current simple data-oriented runtime.
- No new npm dependencies or build script changes are expected.
- Existing localStorage meta stats should remain compatible because this change only affects in-run combat state.
