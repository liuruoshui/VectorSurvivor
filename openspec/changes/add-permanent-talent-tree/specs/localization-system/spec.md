## MODIFIED Requirements

### Requirement: Meta Progression Translation Coverage
The system SHALL route all new meta progression, ship, unlock, loadout, and permanent talent tree text through the existing centralized localization system.

#### Scenario: Localize meta progression panel text
- **WHEN** the main menu displays the meta progression panel
- **THEN** the Vector Core label, ship names, ship descriptions, unlock buttons, selected indicator, weapon unlock labels, permanent talent tree title, talent names, talent descriptions, talent costs, purchase buttons, purchase states, and prerequisite labels appear in the selected language

#### Scenario: Localize meta progression dynamic values
- **WHEN** the meta progression panel shows Vector Core count, unlock costs, talent costs, or talent prerequisite names
- **THEN** the numeric values and referenced names appear in the selected language format

#### Scenario: Refresh meta progression text on language change
- **WHEN** the player changes language while the main menu is visible
- **THEN** the meta progression panel and permanent talent tree text refresh to the selected language without resetting unlock state, purchased talent state, or ship selection
