## ADDED Requirements

### Requirement: Persistent Meta Progression Data
The system SHALL persist ship selection, unlocked ships, unlocked secondary weapons, and a schema version in localStorage independently from language preference.

#### Scenario: Store new meta schema
- **WHEN** the system saves meta progression data
- **THEN** the system stores the current schema with `version: 1`, `selectedShip`, `unlockedShips`, `unlockedSecondaries`, `runs`, `victories`, `bestScore`, and `vectorCore`

#### Scenario: Handle missing or invalid meta on load
- **WHEN** the application loads and current-schema meta data is missing or invalid
- **THEN** the system uses default meta data with Sigma selected and unlocked

#### Scenario: Save language preference independently
- **WHEN** the system saves meta progression data
- **THEN** language preference saved by `i18n.ts` remains unchanged

### Requirement: Ship Definitions
The system SHALL define three ships with readable identifiers and starting stats.

#### Scenario: Sigma ship exists
- **WHEN** the system references a ship by the id `'sigma'`
- **THEN** the ship has `maxHp: 100`, `speed: 300`, is always unlocked without a Vector Core cost

#### Scenario: Aegis ship exists
- **WHEN** the system references a ship by the id `'aegis'`
- **THEN** the ship has `maxHp: 140`, `speed: 250`, and a Vector Core unlock cost

#### Scenario: Comet ship exists
- **WHEN** the system references a ship by the id `'comet'`
- **THEN** the ship has `maxHp: 80`, `speed: 360`, and a Vector Core unlock cost

### Requirement: Ship Selection and Unlock Spending
The system SHALL allow the player to select any unlocked ship and to spend Vector Core to unlock locked ships from the main menu.

#### Scenario: Select unlocked ship
- **WHEN** the player clicks a ship that is already unlocked
- **THEN** the system sets `selectedShip` to that ship id and persists immediately

#### Scenario: Unlock locked ship with sufficient Vector Core
- **WHEN** the player clicks the unlock action on a locked ship and `vectorCore` meets or exceeds the ship's cost
- **THEN** the system deducts the cost, adds the ship to `unlockedShips`, persists immediately, and updates the UI

#### Scenario: Attempt unlock with insufficient Vector Core
- **WHEN** the player clicks the unlock action on a locked ship and `vectorCore` is less than the ship's cost
- **THEN** the system does not deduct Vector Core and shows that the unlock is not affordable

#### Scenario: Prevent duplicate unlock
- **WHEN** the player unlocks a ship that is already in `unlockedShips`
- **THEN** the unlock action has no effect

### Requirement: Secondary Weapon Unlock Spending
The system SHALL allow the player to spend Vector Core to unlock Orbit Blade and Nova Drone as persistent out-of-run upgrades.

#### Scenario: Unlock secondary weapon with sufficient Vector Core
- **WHEN** the player clicks the unlock action on a secondary weapon and `vectorCore` meets or exceeds the weapon's cost
- **THEN** the system deducts the cost, adds the weapon id to `unlockedSecondaries`, persists immediately, and updates the UI

#### Scenario: Attempt unlock with insufficient Vector Core
- **WHEN** the player clicks the unlock action on a secondary weapon and `vectorCore` is less than the weapon's cost
- **THEN** the system does not deduct Vector Core and shows that the unlock is not affordable

#### Scenario: Prevent duplicate secondary unlock
- **WHEN** the player unlocks a secondary weapon that is already in `unlockedSecondaries`
- **THEN** the unlock action has no effect

### Requirement: New Run Uses Selected Ship
The system SHALL initialize a new run's player stats using the selected ship's defined stats.

#### Scenario: Start run with Sigma
- **WHEN** the player starts a run and `selectedShip` is `'sigma'`
- **THEN** the player starts with `maxHp: 100` and `speed: 300`

#### Scenario: Start run with Aegis
- **WHEN** the player starts a run and `selectedShip` is `'aegis'`
- **THEN** the player starts with `maxHp: 140` and `speed: 250`

#### Scenario: Start run with Comet
- **WHEN** the player starts a run and `selectedShip` is `'comet'`
- **THEN** the player starts with `maxHp: 80` and `speed: 360`

### Requirement: Main Menu Meta Progression UI
The system SHALL display Vector Core count, ship selection, and secondary weapon unlock status in the main menu using localized text.

#### Scenario: Display Vector Core count
- **WHEN** the main menu is visible
- **THEN** the UI shows the current total Vector Core in the selected language

#### Scenario: Display ship list
- **WHEN** the main menu is visible
- **THEN** the UI lists each ship with name, description, selected indicator, unlock status, and unlock cost

#### Scenario: Display secondary weapon unlocks
- **WHEN** the main menu is visible
- **THEN** the UI lists each secondary weapon with name, unlock status, and unlock cost

#### Scenario: Refresh UI after purchase or selection
- **WHEN** the player selects a ship or spends Vector Core on an unlock
- **THEN** the meta progression UI refreshes immediately to reflect updated Vector Core, unlock, and selection state

#### Scenario: Refresh UI after language change
- **WHEN** the player changes language from the main menu language selector
- **THEN** the meta progression UI text refreshes to the selected language without resetting meta state