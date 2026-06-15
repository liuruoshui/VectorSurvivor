## MODIFIED Requirements

### Requirement: Build-Aware Upgrade Drafting
The system SHALL compose level-up choices to improve build variety while preserving the paused level-up interaction and allowing purchased permanent talents to increase the maximum number of presented choices.

#### Scenario: Avoid all-generic draft when build choices are available
- **WHEN** the player reaches a level-up choice and eligible weapon, secondary weapon, evolution, or named passive choices exist
- **THEN** the system presents at least one build-defining choice among the upgrade cards

#### Scenario: Preserve recovery priority
- **WHEN** the player reaches a level-up choice while current HP is below 50% of maximum HP
- **THEN** the system can include the recovery upgrade without preventing other eligible build choices from appearing in the remaining card slots

#### Scenario: Preserve generic stat availability
- **WHEN** the player reaches a level-up choice and generic stat upgrades are eligible
- **THEN** the system can still include generic damage, fire rate, or speed upgrades as selectable choices

#### Scenario: Increase draft size from permanent talent
- **WHEN** the player reaches a level-up choice during a run started with the Extra Choice permanent talent purchased
- **THEN** the system can present up to four unique upgrade cards instead of the default three

#### Scenario: Preserve default draft size without talent
- **WHEN** the player reaches a level-up choice during a run started without the Extra Choice permanent talent purchased
- **THEN** the system preserves the existing three-choice upgrade draft behavior
