## ADDED Requirements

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