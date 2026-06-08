## MODIFIED Requirements

### Requirement: Secondary Weapon Acquisition
The system SHALL allow the player to acquire secondary weapons during a run through level-up choices, including Orbit Blade and Nova Drone.

#### Scenario: Offer secondary weapon before acquisition
- **WHEN** the player reaches a level-up choice and an eligible secondary weapon is not owned
- **THEN** the system can include that secondary weapon acquisition as one of the selectable upgrade choices

#### Scenario: Acquire secondary weapon
- **WHEN** the player selects a secondary weapon acquisition choice
- **THEN** the system records that secondary weapon as owned and resumes gameplay with Pulse Cannon still available

#### Scenario: Own multiple secondary weapons
- **WHEN** the player acquires more than one secondary weapon during a run
- **THEN** each owned secondary weapon remains active according to its own combat behavior while Pulse Cannon remains available

### Requirement: Secondary Weapon Upgrades
The system SHALL allow owned secondary weapons to receive level upgrades after acquisition.

#### Scenario: Offer secondary weapon upgrade
- **WHEN** the player reaches a level-up choice while owning a secondary weapon below its MVP maximum level
- **THEN** the system can include an upgrade choice for that owned secondary weapon

#### Scenario: Apply secondary weapon upgrade
- **WHEN** the player selects an owned secondary weapon upgrade choice
- **THEN** the system increases that secondary weapon's effectiveness according to MVP tuning and resumes gameplay

### Requirement: Secondary Weapon Presentation
The system SHALL present secondary weapon state through existing gameplay visuals and UI.

#### Scenario: Render secondary weapon
- **WHEN** gameplay is active and the player owns one or more secondary weapons
- **THEN** the system renders each owned secondary weapon using distinguishable neon vector-style Canvas2D primitives

#### Scenario: Display secondary weapon state
- **WHEN** the HUD displays weapon state during a run
- **THEN** the system includes owned secondary weapons and their levels in a concise form
