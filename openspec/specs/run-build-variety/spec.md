## Requirements

### Requirement: Additional Run Secondary Weapon
The system SHALL provide Nova Drone as an additional run-only secondary weapon option with ranged autonomous combat behavior distinct from Orbit Blade.

#### Scenario: Offer Nova Drone before acquisition
- **WHEN** the player reaches a level-up choice, does not own Nova Drone in the current run, and Nova Drone is unlocked in meta progression
- **THEN** the system can include Nova Drone acquisition as one of the selectable upgrade choices

#### Scenario: Acquire Nova Drone
- **WHEN** the player selects the Nova Drone acquisition choice
- **THEN** the system records Nova Drone as owned and resumes gameplay with Pulse Cannon still available

#### Scenario: Nova Drone attacks enemies
- **WHEN** gameplay is active, the player owns Nova Drone, and at least one enemy is within the drone targeting rules
- **THEN** the system periodically fires or applies ranged drone damage toward eligible enemies without requiring player input

#### Scenario: Upgrade Nova Drone
- **WHEN** the player reaches a level-up choice while owning Nova Drone below its MVP maximum level
- **THEN** the system can include a Nova Drone upgrade choice that improves its damage, firing cadence, projectile count, or targeting effectiveness

### Requirement: Run Passive Build Options
The system SHALL provide named run-only passive upgrade options that create build variety within the current run without persisting as meta progression.

#### Scenario: Offer named passive upgrade
- **WHEN** the player reaches a level-up choice and a named passive is eligible
- **THEN** the system can include that passive as one of the selectable upgrade choices

#### Scenario: Apply Magnet Matrix
- **WHEN** the player selects Magnet Matrix
- **THEN** the system increases XP gem pickup effectiveness for the current run and resumes gameplay

#### Scenario: Apply Graze Reactor
- **WHEN** the player selects Graze Reactor
- **THEN** the system enables an additional current-run reward or combat benefit from successful graze events and resumes gameplay

#### Scenario: Apply Shield Plating
- **WHEN** the player selects Shield Plating
- **THEN** the system improves current-run survivability through increased maximum HP, damage reduction, or equivalent MVP tuning and resumes gameplay

### Requirement: Build-Aware Upgrade Drafting
The system SHALL compose level-up choices to improve build variety while preserving the paused three-choice level-up interaction.

#### Scenario: Avoid all-generic draft when build choices are available
- **WHEN** the player reaches a level-up choice and eligible weapon, secondary weapon, evolution, or named passive choices exist
- **THEN** the system presents at least one build-defining choice among the three upgrade cards

#### Scenario: Preserve recovery priority
- **WHEN** the player reaches a level-up choice while current HP is below 50% of maximum HP
- **THEN** the system can include the recovery upgrade without preventing other eligible build choices from appearing in the remaining card slots

#### Scenario: Preserve generic stat availability
- **WHEN** the player reaches a level-up choice and generic stat upgrades are eligible
- **THEN** the system can still include generic damage, fire rate, or speed upgrades as selectable choices

### Requirement: Run Build Presentation
The system SHALL present newly acquired run build choices through existing gameplay visuals and localized HUD/card UI, including readable graze-combo passive state when relevant.

#### Scenario: Render Nova Drone state
- **WHEN** gameplay is active and the player owns Nova Drone
- **THEN** the system renders a neon vector-style drone or drone attack visual that is distinguishable from Orbit Blade and player bullets

#### Scenario: Display run build state
- **WHEN** the HUD displays weapon and build state during a run
- **THEN** the system includes localized owned secondary weapon names, relevant named passive state, and active graze-combo passive state in a concise form

#### Scenario: Describe upgrade effects
- **WHEN** the system displays a Nova Drone or named passive upgrade card
- **THEN** the card title and description communicate the upgrade effect in the selected language clearly enough for the player to choose between builds, including the main Graze Reactor combo benefits when that card is offered

#### Scenario: Preserve current upgrade draft on language change
- **WHEN** the player changes language while the level-up overlay is showing upgrade choices
- **THEN** the system updates the displayed upgrade titles and descriptions without replacing or rerolling the current three selectable upgrade choices
