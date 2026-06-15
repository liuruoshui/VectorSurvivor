## ADDED Requirements

### Requirement: Permanent Talent Definitions
The system SHALL define a fixed permanent talent tree with readable talent identifiers, Vector Core costs, prerequisite relationships, localized display metadata, and one-time purchase behavior.

#### Scenario: Define root talent
- **WHEN** the system references the permanent talent id `combat-adaptation`
- **THEN** the talent has no prerequisites, costs 100 Vector Core, and grants increased XP gain for future runs

#### Scenario: Define first-tier talents
- **WHEN** the system references `firepower-boost`, `survival-instinct`, or `resource-optimization`
- **THEN** each talent requires `combat-adaptation`, has its configured Vector Core cost, and grants its documented future-run effect

#### Scenario: Define advanced talents
- **WHEN** the system references `precision-strike`, `rapid-fire`, `extra-choice`, or `opening-advantage`
- **THEN** each talent has its configured prerequisite talent, cost, and documented future-run effect

### Requirement: Permanent Talent Purchase Rules
The system SHALL allow the player to spend Vector Core on an unpurchased permanent talent only when all prerequisites are satisfied and sufficient Vector Core is available.

#### Scenario: Purchase available talent
- **WHEN** the player purchases an unpurchased permanent talent with satisfied prerequisites and enough Vector Core
- **THEN** the system deducts the talent cost, records the talent as purchased, persists meta progression immediately, and refreshes the menu UI

#### Scenario: Prevent duplicate purchase
- **WHEN** the player attempts to purchase a permanent talent that is already purchased
- **THEN** the system does not deduct Vector Core and does not add a duplicate purchased talent record

#### Scenario: Block unaffordable purchase
- **WHEN** the player attempts to purchase an unpurchased permanent talent without enough Vector Core
- **THEN** the system does not deduct Vector Core and presents the talent as unaffordable

#### Scenario: Block prerequisite purchase
- **WHEN** the player attempts to purchase an unpurchased permanent talent while any prerequisite talent is not purchased
- **THEN** the system does not deduct Vector Core and presents the missing prerequisite state

### Requirement: Permanent Talent Menu Presentation
The system SHALL present the permanent talent tree from the main menu with localized names, descriptions, costs, prerequisite information, and purchase state.

#### Scenario: Display talent tree panel
- **WHEN** the main menu is visible
- **THEN** the UI displays the permanent talent tree panel, current Vector Core count, and all eight talent nodes

#### Scenario: Display purchased talent
- **WHEN** a permanent talent has already been purchased
- **THEN** the UI shows that talent as purchased and does not present it as a spendable purchase

#### Scenario: Display purchasable talent
- **WHEN** a permanent talent is unpurchased, all prerequisites are purchased, and Vector Core is sufficient
- **THEN** the UI shows that talent as available to purchase with its cost

#### Scenario: Display blocked talent
- **WHEN** a permanent talent is unpurchased but prerequisites are missing or Vector Core is insufficient
- **THEN** the UI shows the specific blocked state without allowing a successful purchase
