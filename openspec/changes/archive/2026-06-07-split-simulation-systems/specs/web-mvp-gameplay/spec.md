## MODIFIED Requirements

### Requirement: Canvas Gameplay Rendering
The system SHALL render the gameplay field with Canvas2D using neon vector-style primitives with clear readability for core gameplay pickups.

#### Scenario: Render core gameplay entities
- **WHEN** gameplay is active
- **THEN** the system renders the arena grid, player ship, player bullets, enemies, enemy bullets, bright XP gems, boss, owned secondary weapon visuals, and basic particle feedback on the canvas

### Requirement: XP and Level-Up Choices
The system SHALL support XP gem pickup and paused level-up choices, including eligible primary weapon, secondary weapon, stat upgrade choices, and conditional recovery choices.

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
