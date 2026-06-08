## MODIFIED Requirements

### Requirement: HTML Overlay UI
The system SHALL use HTML and CSS overlays for non-gameplay-canvas interface elements, including clear presentation of expanded run build choices and active graze combo state.

#### Scenario: Display HUD
- **WHEN** a run is active
- **THEN** the system displays time, HP, level, XP progress, score, graze count, active graze combo state when relevant, primary and owned secondary weapon state, relevant named passive state, and boss warning when relevant

#### Scenario: Display modal states
- **WHEN** the player levels up or the run ends
- **THEN** the system displays the level-up choices or result screen as an HTML overlay while gameplay simulation is paused

#### Scenario: Display expanded upgrade cards
- **WHEN** the level-up overlay presents a Nova Drone or named passive choice
- **THEN** the card displays a readable title and concise effect description consistent with existing upgrade cards

### Requirement: Graze Mechanic
The system SHALL count enemy bullets that enter and then leave the visible circular graze zone around the player's bright center core without hitting that core as graze events and SHALL support active combo feedback for consecutive graze play.

#### Scenario: Graze enemy bullet
- **WHEN** an enemy bullet enters and then exits the visible circular graze zone without hitting the bright center core
- **THEN** the system increments the graze count, updates the active graze combo, awards graze score for that bullet once, and provides visible graze feedback

#### Scenario: Display graze combo feedback
- **WHEN** the active graze combo is above its baseline value or near expiry
- **THEN** the system presents the current combo state clearly enough for the player to understand whether continued grazing will preserve or improve the combo

### Requirement: Lightweight Boss Segment
The system SHALL introduce a lightweight boss pressure segment near the end of the run with readable attack peaks and recovery windows.

#### Scenario: Boss appears
- **WHEN** the run timer reaches 90 seconds
- **THEN** the system spawns Core Matrix Lite and displays a boss-specific warning or boss HUD state

#### Scenario: Boss attacks
- **WHEN** Core Matrix Lite is active
- **THEN** the boss uses at least two bullet patterns that can be dodged by the player

#### Scenario: Boss pressure peak warning
- **WHEN** Core Matrix Lite is about to begin a stronger pressure pattern
- **THEN** the system provides a readable boss-pattern warning or telegraph before the pattern becomes dangerous

#### Scenario: Boss recovery window
- **WHEN** Core Matrix Lite finishes a stronger pressure pattern
- **THEN** the system provides a lower-pressure recovery window before the next major pressure peak

#### Scenario: Boss defeat is optional
- **WHEN** the player defeats Core Matrix Lite before 120 seconds
- **THEN** the system awards bonus score or rewards but does not require boss defeat for victory
