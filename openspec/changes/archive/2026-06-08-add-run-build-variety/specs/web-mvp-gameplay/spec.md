## MODIFIED Requirements

### Requirement: XP and Level-Up Choices
The system SHALL support XP gem pickup and paused level-up choices, including eligible primary weapon, multiple secondary weapon, named passive, stat upgrade, and conditional recovery choices.

#### Scenario: Pick up XP gems
- **WHEN** the player moves within pickup range of XP gems
- **THEN** the system collects the gems and adds XP to the current run

#### Scenario: Level up
- **WHEN** accumulated XP reaches the next level threshold
- **THEN** the system pauses gameplay and presents three upgrade choices from the currently eligible upgrade pool

#### Scenario: Offer low-health recovery
- **WHEN** the player reaches a level-up choice while current HP is below 50% of maximum HP
- **THEN** the system can include a recovery upgrade choice that restores 30% of maximum HP

#### Scenario: Apply low-health recovery
- **WHEN** the player selects the recovery upgrade choice
- **THEN** the system restores 30% of maximum HP without exceeding maximum HP and resumes gameplay

#### Scenario: Select upgrade
- **WHEN** the player selects one upgrade choice
- **THEN** the system applies that upgrade and resumes gameplay

#### Scenario: Offer build-variety choices
- **WHEN** the player reaches a level-up choice and additional secondary weapon or named passive upgrades are eligible
- **THEN** the system can include those run-only build choices in the three upgrade cards while preserving existing primary weapon, evolution, recovery, and stat upgrade behavior

### Requirement: HTML Overlay UI
The system SHALL use HTML and CSS overlays for non-gameplay-canvas interface elements, including clear presentation of expanded run build choices.

#### Scenario: Display HUD
- **WHEN** a run is active
- **THEN** the system displays time, HP, level, XP progress, score, graze count, primary and owned secondary weapon state, relevant named passive state, and boss warning when relevant

#### Scenario: Display modal states
- **WHEN** the player levels up or the run ends
- **THEN** the system displays the level-up choices or result screen as an HTML overlay while gameplay simulation is paused

#### Scenario: Display expanded upgrade cards
- **WHEN** the level-up overlay presents a Nova Drone or named passive choice
- **THEN** the card displays a readable title and concise effect description consistent with existing upgrade cards

### Requirement: Canvas Gameplay Rendering
The system SHALL render the gameplay field with Canvas2D using neon vector-style primitives with clear readability for core gameplay pickups and owned run build effects.

#### Scenario: Render core gameplay entities
- **WHEN** gameplay is active
- **THEN** the system renders the arena grid, player ship, player bullets, enemies, enemy bullets, bright XP gems, boss, owned secondary weapon visuals, named passive visual effects where applicable, and basic particle feedback on the canvas
