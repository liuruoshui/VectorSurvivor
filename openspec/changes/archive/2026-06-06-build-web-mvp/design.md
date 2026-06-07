## Context

Vector Survivor has a detailed GDD but no playable implementation. The MVP should be a browser-playable PC prototype that validates the moment-to-moment feel and the full gameplay loop in a deliberately small scope: 2 minutes, Canvas2D rendering, keyboard/mouse controls, HTML overlay UI, one ship, one core weapon, one passive, one enemy archetype, a lightweight boss pressure segment, and minimal local persistence.

The user explicitly chose Canvas2D for initial validation with the expectation that the renderer may later move to PixiJS. The design therefore separates gameplay simulation from rendering details where practical.

## Goals / Non-Goals

**Goals:**

- Build a Vite + TypeScript browser game that runs locally in a desktop browser.
- Use Canvas2D for the game field and HTML/CSS for menus, HUD, level-up choices, and results.
- Implement a deterministic-enough fixed-step gameplay loop with delta clamping to avoid unstable collision behavior after tab stalls.
- Keep gameplay systems data-driven enough for adding more weapons, enemies, and upgrades later.
- Use object pools for frequently spawned entities such as bullets, enemies, gems, and particles.
- Implement circular collision checks for player/enemy/bullet/gem interactions and graze checks.
- Persist minimal run/meta statistics in localStorage.

**Non-Goals:**

- No mobile/touch controls in this change.
- No PixiJS/WebGL migration in this change.
- No full GDD content set, full 30-minute mode, complete talent tree, complete weapon roster, complete enemy roster, or full boss phase design.
- No multiplayer, backend, cloud save, account system, or online leaderboard.
- No production-grade asset pipeline; the visual style should be generated with Canvas primitives and CSS.

## Decisions

### Use Vite + TypeScript

Vite gives a minimal web app setup with fast local iteration and simple build scripts. TypeScript helps keep game state, entity data, and upgrade definitions explicit as systems grow.

Alternatives considered:

- Plain JavaScript: lower setup cost, but poorer maintainability once gameplay systems expand.
- React-heavy app: useful for complex UI, but unnecessary for the MVP and can distract from the game loop.

### Use Canvas2D behind a renderer boundary

Canvas2D is the chosen prototype renderer. The implementation should avoid spreading raw Canvas API calls across gameplay systems. A small render layer should read simulation state and draw primitives, so later PixiJS migration can replace drawing code without rewriting core movement, combat, spawning, XP, and upgrade logic.

Alternatives considered:

- PixiJS now: better for final performance and glow/particles, but the user wants Canvas2D first.
- Phaser: convenient game framework, but heavier and more opinionated than needed for validating a custom bullet-survivor loop.

### Use HTML/CSS overlay UI

The game canvas should focus on gameplay visuals. Menus, HUD, upgrade cards, pause overlays, and result panels should be HTML/CSS because the MVP needs fast iteration on layout and readability.

Alternatives considered:

- Canvas-drawn UI: unified rendering, but slower to build and harder to style.
- Full UI framework: not necessary unless menus become complex.

### Use a simple state machine

Game state should be explicit: `menu`, `playing`, `levelUp`, `paused`, `victory`, and `defeat`. Gameplay simulation runs only in `playing`. Level-up and result states freeze gameplay and show HTML UI.

### Use pooled arrays for high-churn entities

Bullets, enemies, gems, and particles should be managed by pools or reusable arrays. MVP scale is modest, but this establishes the right performance pattern for future bullet density.

### Keep content definitions data-oriented

Weapon levels, passive effects, upgrade options, enemy stats, boss stats, and wave timings should live in plain TypeScript configuration objects. This keeps the MVP easy to tune without deep code changes.

### MVP content and timing

The run lasts 120 seconds. Regular enemies spawn from the start. A lightweight boss appears at 90 seconds and acts as the final pressure segment. Victory is awarded for surviving until 120 seconds. The boss can be killable for score/reward, but killing it is not required for MVP victory.

## Risks / Trade-offs

- Canvas2D performance may limit high bullet counts → Keep MVP entity counts modest, use pooling, avoid expensive per-frame allocations, and keep a PixiJS migration path.
- HTML UI and canvas simulation can desync state → Treat the game state store as the single source of truth and render UI from state transitions.
- Weapon evolution may feel meaningless with only one weapon/passive → Make the evolution visibly different by adding small explosion damage and distinct visual feedback.
- Boss balance may be rough in a 2-minute prototype → Make survival the victory condition and use boss HP/kill as bonus rather than mandatory success.
- Graze feedback can be noisy → Count each enemy bullet as grazed at most once and provide clear HUD feedback without overloading the screen.
