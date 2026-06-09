## MODIFIED Requirements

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
