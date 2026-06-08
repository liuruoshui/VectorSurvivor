## ADDED Requirements

### Requirement: Focused Simulation System Modules
The system SHALL organize in-run gameplay simulation into focused TypeScript system modules that own distinct simulation responsibilities while preserving the shared `GameState` runtime model.

#### Scenario: Simulation responsibilities are separated
- **WHEN** a developer opens the simulation source layout
- **THEN** player movement and damage, weapon behavior, enemy behavior, boss behavior, bullet/combat behavior, XP gem behavior, particle behavior, and run resolution are implemented in focused modules instead of one monolithic simulation file

#### Scenario: Shared state remains centralized
- **WHEN** simulation system modules need to read or update gameplay entities and run values
- **THEN** they use the existing shared `GameState` and shared domain types rather than redefining incompatible local state shapes

### Requirement: Stable Simulation Orchestration Entry Point
The system SHALL keep a stable simulation orchestration entry point for the game loop while delegating subsystem behavior to focused modules.

#### Scenario: Game loop advances simulation
- **WHEN** gameplay is in the active playing state
- **THEN** the game loop can continue advancing simulation through a single orchestration function that updates time, player, weapons, enemies, bullets, XP gems, particles, boss timing, and run resolution in the intended order

#### Scenario: Subsystems do not own rendering or DOM
- **WHEN** simulation systems update gameplay state
- **THEN** they do not perform Canvas drawing, DOM overlay updates, or localStorage persistence directly

### Requirement: Simulation Refactor Behavior Preservation
The system SHALL preserve existing Web MVP gameplay behavior while changing simulation module boundaries.

#### Scenario: Existing run behavior still works after split
- **WHEN** the refactored simulation is built and run in a desktop browser
- **THEN** menu start, keyboard and mouse controls, Pulse Cannon firing, Orbit Blade behavior, enemy waves, enemy bullets, XP collection, level-up pause, graze, boss segment, victory, defeat, rendering, and result persistence continue to function

#### Scenario: No dependency change for simulation split
- **WHEN** simulation systems are split into focused modules
- **THEN** the project continues to use the existing TypeScript and Vite dependency set without adding a gameplay framework, ECS library, or renderer dependency
