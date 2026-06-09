## Requirements

### Requirement: Supported Language Selection
The system SHALL support player-selectable English (`en`), Chinese (`zh-CN`), and French (`fr`) display languages through a centralized localization capability.

#### Scenario: Available languages are shown
- **WHEN** the player opens a screen with a language selector
- **THEN** the selector presents English, Chinese, and French as available choices

#### Scenario: Select language at runtime
- **WHEN** the player selects a different supported language
- **THEN** the system changes the active display language without reloading the page or restarting the current run

#### Scenario: Reject unsupported saved language
- **WHEN** the saved language value is missing or not one of the supported languages
- **THEN** the system falls back to the default supported language

### Requirement: Language Persistence
The system SHALL persist the selected language in browser localStorage independently from MVP meta progression.

#### Scenario: Save selected language
- **WHEN** the player selects a supported language
- **THEN** the system saves that language selection for future sessions

#### Scenario: Restore selected language
- **WHEN** the player opens the application after previously selecting a language
- **THEN** the system displays player-facing text in the previously selected language

#### Scenario: Preserve meta progression
- **WHEN** the system saves or loads the selected language
- **THEN** existing run statistics, victories, best score, and Vector Core persistence remain unchanged

### Requirement: Translation Coverage
The system SHALL route all current player-facing text through the localization system.

#### Scenario: Localize static interface text
- **WHEN** the application displays static UI elements
- **THEN** page title, canvas accessibility label, game title, menu subtitle, control hint, buttons, overlay headings, and language labels appear in the selected language

#### Scenario: Localize dynamic interface text
- **WHEN** the application displays runtime UI elements
- **THEN** HUD labels, menu stats, result stats, Yes/No values, outcome labels, weapon/build state text, graze combo text, upgrade cards, and warning messages appear in the selected language

#### Scenario: Add language resource
- **WHEN** a developer adds a new supported language resource with all required translation keys and language metadata
- **THEN** existing UI rendering and gameplay logic do not require language-specific conditional branches for that language

### Requirement: Parameterized Translations
The system SHALL support parameterized localized strings for display text that includes runtime values.

#### Scenario: Display level-based text
- **WHEN** the system displays text containing a weapon level, upgrade level, or player level
- **THEN** the localized string includes the current numeric value in the selected language format used by the MVP

#### Scenario: Display combo reward text
- **WHEN** the system displays graze combo progress
- **THEN** the localized string includes the current combo count and next reward threshold in the selected language

#### Scenario: Display boolean result text
- **WHEN** the result screen displays whether the boss was defeated
- **THEN** the true or false value appears as a localized Yes or No equivalent

### Requirement: Meta Progression Translation Coverage
The system SHALL route all new meta progression, ship, unlock, and loadout text through the existing centralized localization system.

#### Scenario: Localize meta progression panel text
- **WHEN** the main menu displays the meta progression panel
- **THEN** the Vector Core label, ship names, ship descriptions, unlock buttons, selected indicator, and weapon unlock labels appear in the selected language

#### Scenario: Localize meta progression dynamic values
- **WHEN** the meta progression panel shows Vector Core count or unlock costs
- **THEN** the numeric values appear in the selected language format

#### Scenario: Refresh meta progression text on language change
- **WHEN** the player changes language while the main menu is visible
- **THEN** the meta progression panel text refreshes to the selected language without resetting unlock state or ship selection
