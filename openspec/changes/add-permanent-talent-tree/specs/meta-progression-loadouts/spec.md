## MODIFIED Requirements

### Requirement: Persistent Meta Progression Data
The system SHALL persist ship selection, unlocked ships, unlocked secondary weapons, purchased permanent talents, and a schema version in localStorage independently from language preference.

#### Scenario: Store new meta schema
- **WHEN** the system saves meta progression data
- **THEN** the system stores the current schema with `version`, `selectedShip`, `unlockedShips`, `unlockedSecondaries`, `purchasedTalents`, `runs`, `victories`, `bestScore`, and `vectorCore`

#### Scenario: Handle missing or invalid meta on load
- **WHEN** the application loads and current-schema meta data is missing or invalid
- **THEN** the system uses default meta data with Sigma selected and unlocked, no purchased permanent talents, and safe default run statistics

#### Scenario: Migrate old meta without talents
- **WHEN** the application loads valid older meta progression data that does not include purchased permanent talent data
- **THEN** the system preserves existing runs, victories, best score, Vector Core, selected ship, unlocked ships, and unlocked secondary weapons while adding an empty purchased permanent talent list

#### Scenario: Normalize invalid purchased talents
- **WHEN** the application loads meta progression data with invalid, unknown, or duplicate purchased permanent talent ids
- **THEN** the system saves or exposes a normalized purchased talent list containing only unique known permanent talent ids

#### Scenario: Save language preference independently
- **WHEN** the system saves meta progression data
- **THEN** language preference saved by `i18n.ts` remains unchanged
