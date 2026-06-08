## MODIFIED Requirements

### Requirement: Run Passive Build Options
The system SHALL provide named run-only passive upgrade options that create build variety within the current run without persisting as meta progression, including Graze Reactor as a graze-combo amplifier.

#### Scenario: Offer named passive upgrade
- **WHEN** the player reaches a level-up choice and a named passive is eligible
- **THEN** the system can include that passive as one of the selectable upgrade choices

#### Scenario: Apply Magnet Matrix
- **WHEN** the player selects Magnet Matrix
- **THEN** the system increases XP gem pickup effectiveness for the current run and resumes gameplay

#### Scenario: Apply Graze Reactor
- **WHEN** the player selects Graze Reactor
- **THEN** the system enables an additional current-run reward or combat benefit from successful graze events and graze combo play, then resumes gameplay

#### Scenario: Graze Reactor amplifies combo rewards
- **WHEN** the player owns Graze Reactor and triggers graze combo behavior
- **THEN** the system improves the graze-combo benefit compared with the baseline combo behavior available without Graze Reactor

#### Scenario: Apply Shield Plating
- **WHEN** the player selects Shield Plating
- **THEN** the system improves current-run survivability through increased maximum HP, damage reduction, or equivalent MVP tuning and resumes gameplay

### Requirement: Run Build Presentation
The system SHALL present newly acquired run build choices through existing gameplay visuals and HUD/card UI, including readable graze-combo passive state when relevant.

#### Scenario: Render Nova Drone state
- **WHEN** gameplay is active and the player owns Nova Drone
- **THEN** the system renders a neon vector-style drone or drone attack visual that is distinguishable from Orbit Blade and player bullets

#### Scenario: Display run build state
- **WHEN** the HUD displays weapon and build state during a run
- **THEN** the system includes owned secondary weapons, relevant named passive state, and active graze-combo passive state in a concise form

#### Scenario: Describe upgrade effects
- **WHEN** the system displays a Nova Drone or named passive upgrade card
- **THEN** the card title and description communicate the upgrade effect clearly enough for the player to choose between builds, including the main Graze Reactor combo benefits when that card is offered
