## ADDED Requirements

### Requirement: Modular Runtime Source Layout
The system SHALL organize the browser MVP runtime into focused TypeScript modules with clear ownership instead of keeping core gameplay, UI, rendering, input, persistence, and utility logic in a single entry file.

#### Scenario: Bootstrap remains thin
- **WHEN** a developer opens the application entry module
- **THEN** it initializes the game application and imports stylesheet/runtime modules without containing the full gameplay simulation or rendering implementation

#### Scenario: Shared types are centralized
- **WHEN** gameplay, UI, rendering, and persistence modules need domain shapes such as player, weapon, enemy, bullet, gem, particle, run stats, or meta stats
- **THEN** those modules import shared TypeScript types from a common type module rather than redefining incompatible local shapes

#### Scenario: Constants are centralized
- **WHEN** runtime systems need shared timing or storage constants such as run duration, boss spawn time, or the localStorage key
- **THEN** those values are read from a common constants module

### Requirement: Separated Input, UI, Simulation, Rendering, and Persistence
The system SHALL separate runtime responsibilities so each major system can evolve without owning unrelated behavior.

#### Scenario: Input module tracks controls
- **WHEN** keyboard or mouse events occur
- **THEN** the input module updates input state that simulation systems can read without directly registering duplicate DOM listeners

#### Scenario: UI module owns overlays
- **WHEN** the game changes mode, presents upgrade choices, updates HUD values, shows menu stats, or displays result stats
- **THEN** the UI module updates DOM overlays while game orchestration decides state transitions

#### Scenario: Simulation module advances gameplay
- **WHEN** gameplay is in the active playing state
- **THEN** simulation modules update player movement, weapons, enemies, bullets, XP gems, particles, upgrades, boss behavior, damage, graze, and run resolution without performing Canvas drawing

#### Scenario: Renderer module draws current state
- **WHEN** a frame is rendered
- **THEN** the renderer reads current game state and draws Canvas2D primitives for the arena, player, enemies, bullets, gems, boss, and particles without owning gameplay decisions

#### Scenario: Persistence module owns localStorage access
- **WHEN** meta stats are loaded or saved
- **THEN** persistence logic uses the existing MVP storage key through a dedicated module rather than scattered localStorage calls

### Requirement: Behavior Preservation During Refactor
The system SHALL preserve the existing browser MVP gameplay behavior while changing internal module boundaries.

#### Scenario: Existing Web MVP scenarios still work
- **WHEN** the modularized runtime is built and run in a desktop browser
- **THEN** the existing Web MVP scenarios for menu start, keyboard/mouse controls, Canvas rendering, HUD/modals, enemy combat, HP failure, XP level-up, Pulse Cannon progression, graze, boss segment, survival victory, and local persistence continue to function

#### Scenario: No new dependencies are required
- **WHEN** the modularization is implemented
- **THEN** the project continues to use the existing Vite and TypeScript dependency set without adding a new gameplay framework or renderer dependency
