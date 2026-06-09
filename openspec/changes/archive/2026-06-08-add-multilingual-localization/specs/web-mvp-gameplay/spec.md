## MODIFIED Requirements

### Requirement: Browser MVP Application
The system SHALL provide a desktop browser-playable web MVP for Vector Survivor with player-facing application metadata displayed in the selected supported language.

#### Scenario: Start from main menu
- **WHEN** the player opens the web application
- **THEN** the system displays a main menu with an option to start a run and all menu text in the active language

#### Scenario: Start a run
- **WHEN** the player starts a run from the main menu
- **THEN** the system enters gameplay with a 120-second survival timer, the Sigma ship, and the Pulse Cannon equipped

#### Scenario: Display localized document metadata
- **WHEN** the application initializes or the active language changes
- **THEN** the document language, page title, and canvas accessibility label match the selected language

### Requirement: HTML Overlay UI
The system SHALL use HTML and CSS overlays for non-gameplay-canvas interface elements, including clear presentation of expanded run build choices, and SHALL display all overlay text in the selected supported language.

#### Scenario: Display HUD
- **WHEN** a run is active
- **THEN** the system displays localized labels for time, HP, level, XP progress, score, graze count, primary and owned secondary weapon state, relevant named passive state, and boss warning when relevant

#### Scenario: Display modal states
- **WHEN** the player levels up or the run ends
- **THEN** the system displays the localized level-up choices or localized result screen as an HTML overlay while gameplay simulation is paused

#### Scenario: Display expanded upgrade cards
- **WHEN** the level-up overlay presents a Nova Drone or named passive choice
- **THEN** the card displays a localized readable title and concise effect description consistent with existing upgrade cards

#### Scenario: Display language selectors on overlays
- **WHEN** the main menu, pause overlay, or result overlay is visible
- **THEN** the system displays a language selector on that overlay with the current language selected

#### Scenario: Refresh visible overlay after language change
- **WHEN** the player changes language from any visible language selector
- **THEN** currently visible HUD, menu, pause, level-up, result, and warning text refreshes to the selected language without resetting gameplay state

### Requirement: Lightweight Boss Segment
The system SHALL introduce a lightweight boss pressure segment near the end of the run with readable localized attack peaks and recovery windows.

#### Scenario: Boss appears
- **WHEN** the run timer reaches 90 seconds
- **THEN** the system spawns Core Matrix Lite and displays a localized boss-specific warning or boss HUD state

#### Scenario: Boss attacks
- **WHEN** Core Matrix Lite is active
- **THEN** the boss uses at least two bullet patterns that can be dodged by the player

#### Scenario: Boss pressure peak warning
- **WHEN** Core Matrix Lite is about to begin a stronger pressure pattern
- **THEN** the system provides a localized readable boss-pattern warning or telegraph before the pattern becomes dangerous

#### Scenario: Boss recovery window
- **WHEN** Core Matrix Lite finishes a stronger pressure pattern
- **THEN** the system provides a lower-pressure recovery window before the next major pressure peak

#### Scenario: Boss defeat is optional
- **WHEN** the player defeats Core Matrix Lite before 120 seconds
- **THEN** the system awards bonus score or rewards but does not require boss defeat for victory

### Requirement: Local MVP Persistence
The system SHALL persist minimal meta progress in browser localStorage and SHALL persist language preference without corrupting or replacing meta progress.

#### Scenario: Save run results
- **WHEN** a run ends in victory or defeat
- **THEN** the system updates localStorage with runs played, victories, best score, and Vector Core earned

#### Scenario: Load saved stats
- **WHEN** the player returns to the main menu after opening the web application
- **THEN** the system displays or has access to the previously saved MVP statistics

#### Scenario: Save language preference separately
- **WHEN** the player changes the selected language
- **THEN** the system saves the language preference without changing runs played, victories, best score, or Vector Core earned
