## ADDED Requirements

### Requirement: Graze Combo Tracking
The system SHALL track a short-window graze combo during active gameplay as run-only state, using a visible circular graze zone around the player's bright center core.

#### Scenario: Start graze combo
- **WHEN** an enemy bullet exits the visible circular graze zone after previously entering it without hitting the center core and no active graze combo exists
- **THEN** the system starts a graze combo, sets the combo count to one, and starts the combo expiry window

#### Scenario: Continue graze combo
- **WHEN** an enemy bullet exits the visible circular graze zone after previously entering it without hitting the center core before the active graze combo expires
- **THEN** the system increments the combo count and refreshes the combo expiry window

#### Scenario: Expire graze combo
- **WHEN** the graze combo expiry window elapses without another graze
- **THEN** the system ends the active combo while preserving the total run graze count

#### Scenario: Reset combo on new run
- **WHEN** a new run starts
- **THEN** the system resets graze combo count, combo timer, and combo reward progress for that run

### Requirement: Graze Combo Rewards
The system SHALL provide clear current-run rewards for sustained graze combo play without requiring out-of-run progression.

#### Scenario: Award combo threshold reward
- **WHEN** the active graze combo reaches a low MVP playtest reward threshold
- **THEN** the system grants a visible current-run reward such as bonus score, XP gem value, XP gem drop, or temporary combat acceleration

#### Scenario: Avoid duplicate threshold rewards
- **WHEN** the graze combo remains active after a threshold reward has already been granted for that threshold
- **THEN** the system does not grant the same threshold reward again for the same active combo

#### Scenario: Communicate combo reward
- **WHEN** the system grants a graze combo reward
- **THEN** the system provides readable HUD or particle feedback that distinguishes the reward from a normal single graze

### Requirement: Graze Reactor Combo Synergy
The system SHALL make Graze Reactor amplify the graze combo system during the current run.

#### Scenario: Amplify combo while Graze Reactor is owned
- **WHEN** the player owns Graze Reactor and grazes enemy bullets
- **THEN** the system improves graze combo effectiveness through stronger rewards, easier reward thresholds, a longer combo window, or stronger temporary combat acceleration

#### Scenario: Preserve baseline combo without Graze Reactor
- **WHEN** the player does not own Graze Reactor and grazes enemy bullets
- **THEN** the system still tracks graze combo and can grant baseline combo rewards

### Requirement: Visible Circular Graze Zone
The system SHALL render and use an easy-to-read circular graze zone around the player's bright center core while keeping the original compact arrow silhouette for the player ship. The zone SHALL be large and bright enough for MVP playtesting to reliably verify graze and combo behavior.

#### Scenario: Render graze zone
- **WHEN** gameplay is active
- **THEN** the system renders a readable circular graze zone around the player center core without obscuring bullets or the ship silhouette

#### Scenario: Enter and exit circular zone
- **WHEN** an enemy bullet overlaps the circular graze zone, later no longer overlaps it, and never overlaps the center core during that pass
- **THEN** the system counts one graze for that bullet

#### Scenario: Stay inside circular zone
- **WHEN** an enemy bullet overlaps the circular graze zone but has not yet exited it
- **THEN** the system does not count the graze yet

#### Scenario: Hit core instead of graze
- **WHEN** an enemy bullet overlaps the player center core
- **THEN** the system applies damage and does not grant a graze for that bullet

### Requirement: Pressure Rhythm
The system SHALL provide readable pressure peaks and recovery windows during the mid/late run and boss segment.

#### Scenario: Warn before pressure peak
- **WHEN** a scheduled pressure peak is about to begin
- **THEN** the system presents a readable warning through HUD text, boss warning state, or visual telegraphing before the dangerous pattern begins

#### Scenario: Run pressure peak
- **WHEN** a scheduled pressure peak is active
- **THEN** the system increases bullet or enemy pressure using readable patterns that remain dodgeable with the current movement rules

#### Scenario: Enter recovery window
- **WHEN** a scheduled pressure peak ends
- **THEN** the system enters a recovery window with reduced pressure so the player can reposition, collect XP, and resume normal combat flow
