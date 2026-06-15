## ADDED Requirements

### Requirement: Permanent Talent Run Effects
The system SHALL apply purchased permanent talents only when starting a new run and SHALL keep those effects stable for the duration of that run.

#### Scenario: Apply XP gain talent
- **WHEN** the player starts a new run after purchasing Combat Adaptation
- **THEN** XP gained from collected XP gems is increased by 5% for that run

#### Scenario: Apply damage talent
- **WHEN** the player starts a new run after purchasing Firepower Boost
- **THEN** player-sourced damage against regular enemies and Core Matrix Lite is increased by 10% for that run

#### Scenario: Apply survivability talent
- **WHEN** the player starts a new run after purchasing Survival Instinct
- **THEN** the player's starting maximum HP and current HP are increased by 20 for that run

#### Scenario: Apply reward talent
- **WHEN** a run ends after the player started that run with Resource Optimization purchased
- **THEN** the Vector Core reward shown on the result screen and saved to meta progression is increased by 10%

#### Scenario: Apply critical hit talent
- **WHEN** the player starts a new run after purchasing Precision Strike and deals player-sourced damage to a regular enemy or Core Matrix Lite
- **THEN** that damage has a 5% chance to become a critical hit that deals 2x damage

#### Scenario: Apply rapid fire talent
- **WHEN** the player starts a new run after purchasing Rapid Fire
- **THEN** the player's primary weapon firing cadence is increased by approximately 10% without producing zero or negative firing intervals

### Requirement: Permanent Talent Upgrade Flow Effects
The system SHALL allow purchased permanent talents to modify level-up choice presentation at run start and during regular level-up pauses.

#### Scenario: Present extra upgrade choice
- **WHEN** the player reaches a level-up choice after starting a run with Extra Choice purchased
- **THEN** the system presents up to four unique upgrade choices while preserving existing eligibility rules

#### Scenario: Limit choices by availability
- **WHEN** fewer than four unique upgrade choices are eligible while Extra Choice is active
- **THEN** the system presents only the available unique choices without duplicating cards

#### Scenario: Offer opening free upgrade
- **WHEN** the player starts a new run with Opening Advantage purchased
- **THEN** the system presents one free upgrade choice using the existing level-up choice UI before normal gameplay proceeds

#### Scenario: Prevent repeated opening upgrade
- **WHEN** the player has already resolved the Opening Advantage free choice in the current run
- **THEN** the system does not trigger another Opening Advantage free choice until a new run starts
