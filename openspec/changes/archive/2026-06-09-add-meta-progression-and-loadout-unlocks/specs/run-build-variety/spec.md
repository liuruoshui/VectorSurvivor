## MODIFIED Requirements

### Requirement: Additional Run Secondary Weapon

#### Scenario: Offer Nova Drone before acquisition
- **WHEN** the player reaches a level-up choice, does not own Nova Drone in the current run, and Nova Drone is unlocked in meta progression
- **THEN** the system can include Nova Drone acquisition as one of the selectable upgrade choices

### Requirement: Build-Aware Upgrade Drafting

#### Scenario: Offer Orbit Blade acquisition only when unlocked
- **WHEN** the player reaches a level-up choice, does not own Orbit Blade in the current run, and Orbit Blade is unlocked in meta progression
- **THEN** the system can include Orbit Blade acquisition as one of the selectable upgrade choices

#### Scenario: Avoid metadata-gated acquisition choice when locked
- **WHEN** the player reaches a level-up choice and Orbit Blade or Nova Drone is not unlocked in meta progression
- **THEN** the system does not include that secondary weapon acquisition as a selectable upgrade choice