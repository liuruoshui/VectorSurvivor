## MODIFIED Requirements

### Requirement: Time-Based Wave Director
The system SHALL choose regular enemy archetypes and readable pressure rhythm according to elapsed run time during the MVP survival run.

#### Scenario: Early wave uses Shards
- **WHEN** gameplay is active before 30 seconds of run time
- **THEN** regular enemy spawns are limited to Shard enemies

#### Scenario: Mid wave introduces Snipers
- **WHEN** gameplay is active from 30 seconds through before 60 seconds of run time
- **THEN** regular enemy spawns can include both Shard and Sniper enemies

#### Scenario: Late pre-boss wave introduces Spreaders
- **WHEN** gameplay is active from 60 seconds through before the boss segment
- **THEN** regular enemy spawns can include Shard, Sniper, and Spreader enemies

#### Scenario: Scheduled pressure peak
- **WHEN** gameplay reaches a configured mid-run or late-run pressure peak window
- **THEN** the wave director increases pressure through readable enemy or bullet-pattern behavior and provides a context-aware regular pressure warning or visual telegraph before the peak becomes dangerous

#### Scenario: Scheduled recovery window
- **WHEN** a configured pressure peak window ends
- **THEN** the wave director reduces pressure compared with the peak window so the player has a clear recovery opportunity

#### Scenario: Boss segment preserves mixed regular pressure
- **WHEN** Core Matrix Lite is active during the final segment
- **THEN** the wave director continues to spawn regular enemies from the available mixed enemy pool without preventing boss behavior

### Requirement: Regular Enemy Bullet Patterns
The system SHALL support aimed and spread bullet patterns from regular enemies using existing enemy bullet interactions and pressure-rhythm pacing.

#### Scenario: Sniper fires aimed bullet
- **WHEN** a Sniper enemy fires
- **THEN** the system spawns an enemy bullet traveling toward the player's current position

#### Scenario: Spreader fires spread volley
- **WHEN** a Spreader enemy fires
- **THEN** the system spawns multiple enemy bullets in a fan pattern that can be dodged by the player

#### Scenario: Enemy pattern bullets interact with defenses
- **WHEN** an aimed or spread enemy bullet overlaps an active Orbit Blade damage zone after movement
- **THEN** the system removes that bullet before it can hit the player and provides the normal block feedback

#### Scenario: Enemy pattern bullets can be grazed
- **WHEN** an aimed or spread enemy bullet passes within graze distance of the player hitbox without hitting the player
- **THEN** the system counts the graze once for that bullet using the existing graze behavior and updates graze combo state

#### Scenario: Pressure pattern remains readable
- **WHEN** enemy bullets are emitted as part of a pressure peak
- **THEN** the system uses bullet directions, timing, or spacing that gives the player visible dodge lanes or readable movement choices
