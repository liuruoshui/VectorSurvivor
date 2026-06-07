## Why

The current Web MVP has validated the core loop, but most gameplay, rendering, input, UI, persistence, and tuning logic now live in a single `src/main.ts` file. Splitting the core code into focused modules will make the prototype safer to extend with more weapons, enemies, progression, and platform support without changing player-facing MVP behavior.

## What Changes

- Refactor the existing TypeScript game runtime into focused modules while preserving current gameplay behavior.
- Move shared domain types and constants out of the entry file.
- Separate input handling, UI bindings, simulation systems, rendering, entity pooling, collision/math helpers, upgrades, persistence, and game orchestration.
- Keep `src/main.ts` as a thin bootstrap that wires the canvas, UI, and game app together.
- Preserve the existing browser MVP feature set: 120-second run, Sigma, Pulse Cannon, upgrades, Supernova Pulse, enemies, graze, boss, victory/defeat, and localStorage stats.
- No gameplay balance expansion, no new content, no renderer migration, and no UI redesign in this change.

## Capabilities

### New Capabilities
- `modular-runtime-architecture`: Defines the maintainability expectations for the browser MVP runtime after splitting the single-file implementation into modules.

### Modified Capabilities

None.

## Impact

- Affects the TypeScript source layout under `src/`.
- Does not require new runtime dependencies.
- Does not change public UI controls, saved localStorage key, build scripts, or gameplay tuning except where needed to preserve behavior during extraction.
- Requires lint/typecheck/build verification after implementation.
