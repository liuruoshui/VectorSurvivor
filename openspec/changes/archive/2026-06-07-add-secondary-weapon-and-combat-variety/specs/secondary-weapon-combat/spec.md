## ADDED Requirements

### Requirement: Secondary Weapon Acquisition
The system SHALL allow the player to acquire a secondary weapon during a run through level-up choices.

#### Scenario: Offer secondary weapon before acquisition
- **WHEN** the player reaches a level-up choice and does not own the secondary weapon
- **THEN** the system can include the secondary weapon acquisition as one of the selectable upgrade choices

#### Scenario: Acquire secondary weapon
- **WHEN** the player selects the secondary weapon acquisition choice
- **THEN** the system records the secondary weapon as owned and resumes gameplay with Pulse Cannon still available

### Requirement: Orbit Blade Combat Behavior
The system SHALL provide an Orbit Blade secondary weapon that automatically damages enemies near the player and blocks enemy bullets after acquisition.

#### Scenario: Orbit Blade attacks while owned
- **WHEN** gameplay is active and the player owns Orbit Blade
- **THEN** the system updates one or more orbiting blade damage zones around the player without requiring additional input

#### Scenario: Orbit Blade hits enemy
- **WHEN** an active enemy overlaps an Orbit Blade damage zone according to the weapon hit rules
- **THEN** the system damages that enemy, allows normal enemy defeat handling, and provides visible hit feedback

#### Scenario: Orbit Blade blocks enemy bullet
- **WHEN** an active enemy bullet overlaps an Orbit Blade damage zone after bullet movement
- **THEN** the system removes that enemy bullet before it can hit the player and provides visible block feedback

#### Scenario: Pulse Cannon remains active
- **WHEN** the player owns Orbit Blade and holds the primary mouse button during gameplay
- **THEN** Pulse Cannon still fires toward the mouse according to its current stats

### Requirement: Secondary Weapon Upgrades
The system SHALL allow the secondary weapon to receive level upgrades after acquisition.

#### Scenario: Offer secondary weapon upgrade
- **WHEN** the player reaches a level-up choice while owning Orbit Blade below its MVP maximum level
- **THEN** the system can include an Orbit Blade upgrade choice

#### Scenario: Apply secondary weapon upgrade
- **WHEN** the player selects an Orbit Blade upgrade choice
- **THEN** the system increases Orbit Blade effectiveness according to MVP tuning and resumes gameplay

### Requirement: Secondary Weapon Presentation
The system SHALL present secondary weapon state through existing gameplay visuals and UI.

#### Scenario: Render secondary weapon
- **WHEN** gameplay is active and the player owns Orbit Blade
- **THEN** the system renders Orbit Blade using neon vector-style Canvas2D primitives around the player

#### Scenario: Display secondary weapon state
- **WHEN** the HUD displays weapon state during a run
- **THEN** the system includes the owned secondary weapon and its level in a concise form
