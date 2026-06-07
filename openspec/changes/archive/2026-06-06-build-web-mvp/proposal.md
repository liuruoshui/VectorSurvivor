## Why

Vector Survivor currently has a complete GDD but no playable prototype. A small browser-based MVP will validate the core feel of movement, aiming, shooting, bullet dodging, XP pickup, level-up choices, weapon evolution, and a boss pressure moment before committing to a larger engine or full-content build.

## What Changes

- Create a PC-first web MVP playable in the browser.
- Use Canvas2D for the prototype renderer, with the architecture kept renderer-agnostic enough to later migrate to PixiJS/WebGL.
- Implement a 2-minute survival run loop with main menu, gameplay, level-up pause, HUD, victory/failure, and results screen.
- Implement the minimum content needed to exercise each major system:
  - One player ship: Sigma.
  - One primary weapon: Pulse Cannon with basic levels.
  - One passive: Energy Capacitor.
  - One weapon evolution: Pulse Cannon evolves into Supernova Pulse when conditions are met.
  - One enemy type that chases the player and fires aimed bullets.
  - One lightweight boss encounter during the final segment.
- Implement graze scoring for near-miss enemy bullets.
- Persist minimal meta data in localStorage, such as best score, runs played, victories, and Vector Core earned.

## Capabilities

### New Capabilities
- `web-mvp-gameplay`: Defines the browser MVP gameplay loop, including input, combat, enemies, XP, level-up choices, weapon evolution, graze, boss pressure, victory/failure, and persistence expectations.

### Modified Capabilities

None.

## Impact

- Adds a new web game application to the repository.
- Introduces frontend dependencies for a Vite + TypeScript browser project.
- Uses Canvas2D rendering for the MVP with HTML/CSS overlay UI.
- Establishes runtime systems for game state, input, entities, collisions, spawning, upgrades, and persistence.
- Does not implement the full GDD content set, mobile controls, PixiJS rendering, complete meta progression, or all weapons/enemies/boss phases in this change.
