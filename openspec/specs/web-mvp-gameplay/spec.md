## Requirements

### Requirement: Browser MVP Application
The system SHALL provide a desktop browser-playable web MVP for Vector Survivor with player-facing application metadata displayed in the selected supported language.

#### Scenario: Start from main menu
- **WHEN** the player opens the web application
- **THEN** the system displays a main menu with an option to start a run and all menu text in the active language

#### Scenario: Start a run
- **WHEN** the player starts a run from the main menu
- **THEN** the system enters gameplay with a 120-second survival timer, the selected unlocked ship, and the Pulse Cannon equipped

#### Scenario: Display localized document metadata
- **WHEN** the application initializes or the active language changes
- **THEN** the document language, page title, and canvas accessibility label match the selected language

### Requirement: PC Keyboard and Mouse Controls
The system SHALL support PC-first keyboard and mouse controls for movement, aiming, and shooting.

#### Scenario: Move with keyboard
- **WHEN** the player presses WASD or arrow keys during gameplay
- **THEN** the Sigma ship moves in the corresponding direction while staying inside the arena bounds

#### Scenario: Aim and shoot with mouse
- **WHEN** the player points the mouse and holds the primary mouse button during gameplay
- **THEN** the Pulse Cannon fires toward the mouse position according to its current weapon stats

### Requirement: Canvas Gameplay Rendering
The system SHALL render the gameplay field with Canvas2D using neon vector-style primitives with clear readability for core gameplay pickups and owned run build effects.

#### Scenario: Render core gameplay entities
- **WHEN** gameplay is active
- **THEN** the system renders the arena grid, player ship, player bullets, enemies, enemy bullets, bright XP gems, boss, owned secondary weapon visuals, named passive visual effects where applicable, and basic particle feedback on the canvas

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

### Requirement: Enemy Combat Loop
The system SHALL spawn enemies that pressure the player through time-directed movement and bullet-pattern variety.

#### Scenario: Enemy spawn and behavior
- **WHEN** a run is active
- **THEN** the system periodically spawns enemies from the currently eligible wave pool, including collision-focused enemies, aimed-shot enemies, and spread-shot enemies as the run progresses

#### Scenario: Enemy defeat
- **WHEN** player damage reduces an enemy's HP to zero
- **THEN** the system removes the enemy, awards score, and drops XP gems

### Requirement: Player Health and Failure
The system SHALL track player HP and end the run when HP reaches zero.

#### Scenario: Take damage from enemies or bullets
- **WHEN** the player collides with an enemy or enemy bullet outside invulnerability timing
- **THEN** the system reduces player HP and applies brief hit feedback

#### Scenario: Defeat condition
- **WHEN** player HP reaches zero before the survival timer completes
- **THEN** the system ends the run in defeat and displays the result screen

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

### Requirement: Pulse Cannon Progression and Evolution
The system SHALL include Pulse Cannon upgrades, Energy Capacitor, and a Supernova Pulse evolution.

#### Scenario: Upgrade Pulse Cannon
- **WHEN** the player selects a Pulse Cannon upgrade
- **THEN** the system increases the Pulse Cannon level and updates its damage, fire rate, projectile count, or projectile behavior according to MVP tuning

#### Scenario: Acquire Energy Capacitor
- **WHEN** the player selects Energy Capacitor
- **THEN** the system records the passive and increases area damage effectiveness for applicable effects

#### Scenario: Evolve Pulse Cannon
- **WHEN** the player has the required Pulse Cannon level and Energy Capacitor condition during an upgrade selection
- **THEN** the system can offer Supernova Pulse and, when selected, evolves Pulse Cannon so its shots create visible explosion damage on hit

### Requirement: Graze Mechanic
The system SHALL count near-misses between enemy bullets and the player hitbox as graze events.

#### Scenario: Graze enemy bullet
- **WHEN** an enemy bullet passes within the graze distance of the player hitbox without hitting the player
- **THEN** the system increments the graze count and awards graze score for that bullet once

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

### Requirement: Survival Victory
The system SHALL treat surviving the full MVP duration as victory.

#### Scenario: Survive to timer end
- **WHEN** the player is alive when the timer reaches 120 seconds
- **THEN** the system ends the run in victory and displays the result screen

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
