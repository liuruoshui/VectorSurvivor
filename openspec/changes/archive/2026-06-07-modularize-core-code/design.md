## Context

The current browser MVP is implemented primarily in `src/main.ts`. That file owns domain types, constants, DOM lookup, input listeners, state transitions, update systems, spawning, collision handling, upgrades, persistence, rendering, and UI updates.

This was appropriate for the first playable MVP, but it creates friction for the next stage of development. The game needs more weapons, enemies, upgrades, meta progression, and possibly mobile/PixiJS work later. Those changes will be easier if core systems have clear ownership and the entry file is only responsible for bootstrapping.

The refactor must preserve the existing Web MVP behavior defined by `web-mvp-gameplay`.

## Goals / Non-Goals

**Goals:**

- Split the runtime into focused TypeScript modules.
- Keep `src/main.ts` small and limited to application startup.
- Preserve the existing player-facing MVP behavior and localStorage data key.
- Separate simulation state from Canvas2D drawing code enough that rendering can evolve independently.
- Keep modules simple and explicit; avoid introducing a framework or complex architecture.
- Keep current Vite/TypeScript dependency footprint unchanged.

**Non-Goals:**

- No new gameplay content.
- No balance changes except incidental preservation fixes required by extraction.
- No PixiJS/WebGL migration.
- No mobile/touch controls.
- No save-data migration.
- No UI redesign.

## Decisions

### Use feature-oriented modules under `src/`

The implementation should introduce modules with clear responsibilities:

- `types.ts`: domain types shared across systems.
- `constants.ts`: run timing, boss timing, storage key, and tuning constants currently embedded in the entry file.
- `math.ts`: clamp, circle collision, and vector/math helpers.
- `pool.ts`: reusable active/inactive entity pool helper.
- `state.ts`: player, weapon, run, meta, and world-state creation/reset helpers.
- `input.ts`: keyboard and mouse tracking plus listener registration.
- `persistence.ts`: localStorage load/save for MVP meta stats.
- `upgrades.ts`: upgrade option generation and upgrade application.
- `simulation.ts`: update loop systems for player, weapons, spawning, enemies, bullets, gems, particles, damage, XP, boss, and run resolution.
- `renderer.ts`: Canvas2D drawing for grid, player, enemies, bullets, gems, particles.
- `ui.ts`: DOM lookup, overlay state, HUD updates, level-up cards, menu/result rendering.
- `game.ts`: orchestration class or factory that wires state, input, UI, simulation, rendering, and requestAnimationFrame.
- `main.ts`: bootstrap only.

Alternatives considered:

- Keep one file and add sections: simplest short term, but does not solve future growth.
- Split by individual entity classes: more object-oriented than needed for the current data-oriented arrays.
- Introduce an ECS: powerful for scale, but too much architecture for this MVP.

### Preserve the current data-oriented runtime

The MVP already uses plain objects and arrays for bullets, enemies, gems, and particles. The refactor should preserve this model rather than converting to classes everywhere.

Alternatives considered:

- Class-per-entity: can clarify behavior, but would add unnecessary churn and risk behavior differences.
- Full immutable state updates: cleaner in UI apps, but not ideal for high-frequency gameplay updates.

### Extract rendering as a read-only view of game state

Canvas drawing should read state and draw primitives. It should not own gameplay decisions or mutate simulation state beyond Canvas context operations. This keeps the future PixiJS path viable without making PixiJS part of this change.

Alternatives considered:

- Leave draw functions beside simulation functions: fewer files, but keeps renderer coupled to gameplay internals.
- Introduce an abstract renderer interface now: useful later, but unnecessary until there is a second renderer.

### Keep UI as DOM overlay module

The UI module should own DOM elements, overlay visibility, HUD text, upgrade card creation, menu stats, and result stats. It should expose callbacks for start, resume, retry, menu, and upgrade selection rather than directly owning simulation logic.

Alternatives considered:

- Move UI into Canvas: contradicts current MVP design and makes menus harder to maintain.
- Add a UI framework: unnecessary for the current small overlay set.

### Verify by behavior, not visual perfection

Because this is a refactor, the primary acceptance criteria are typecheck/build success and preservation of existing Web MVP scenarios. Pixel-perfect rendering equivalence is not required, but visible entity rendering and overlay behavior must remain recognizable and functional.

## Risks / Trade-offs

- Refactor can accidentally change gameplay timing or balance → Keep constants and formulas equivalent, extract in small steps, and verify with `npm run typecheck`, `npm run build`, and a manual smoke test.
- Cross-module circular dependencies can emerge → Keep shared types/constants in leaf modules and make `game.ts` the orchestrator.
- Too many tiny modules can reduce readability → Use focused modules only where there is clear ownership; avoid premature abstractions.
- DOM callbacks can become tangled with simulation → UI should emit callbacks and render state; game orchestration should decide state transitions.
- Rendering extraction can drift from simulation state → Renderer should consume a single world/app state object each frame.
