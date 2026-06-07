## MODIFIED Requirements

### Requirement: Canvas Gameplay Rendering
The system SHALL render the gameplay field with Canvas2D using neon vector-style primitives.

#### Scenario: Render core gameplay entities
- **WHEN** gameplay is active
- **THEN** the system renders the arena grid, player ship, player bullets, enemies, enemy bullets, XP gems, boss, owned secondary weapon visuals, and basic particle feedback on the canvas

### Requirement: HTML Overlay UI
The system SHALL use HTML and CSS overlays for non-gameplay-canvas interface elements.

#### Scenario: Display HUD
- **WHEN** a run is active
- **THEN** the system displays time, HP, level, XP progress, score, graze count, primary and owned secondary weapon state, and boss warning when relevant

#### Scenario: Display modal states
- **WHEN** the player levels up or the run ends
- **THEN** the system displays the level-up choices or result screen as an HTML overlay while gameplay simulation is paused

### Requirement: XP and Level-Up Choices
The system SHALL support XP gem pickup and paused level-up choices, including eligible primary weapon, secondary weapon, and stat upgrade choices.

#### Scenario: Pick up XP gems
- **WHEN** the player moves within pickup range of XP gems
- **THEN** the system collects the gems and adds XP to the current run

#### Scenario: Level up
- **WHEN** accumulated XP reaches the next level threshold
- **THEN** the system pauses gameplay and presents three upgrade choices from the currently eligible upgrade pool

#### Scenario: Select upgrade
- **WHEN** the player selects one upgrade choice
- **THEN** the system applies that upgrade and resumes gameplay
