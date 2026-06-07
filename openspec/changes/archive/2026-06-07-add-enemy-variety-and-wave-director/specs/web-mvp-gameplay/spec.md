## MODIFIED Requirements

### Requirement: Enemy Combat Loop
The system SHALL spawn enemies that pressure the player through time-directed movement and bullet-pattern variety.

#### Scenario: Enemy spawn and behavior
- **WHEN** a run is active
- **THEN** the system periodically spawns enemies from the currently eligible wave pool, including collision-focused enemies, aimed-shot enemies, and spread-shot enemies as the run progresses

#### Scenario: Enemy defeat
- **WHEN** player damage reduces an enemy's HP to zero
- **THEN** the system removes the enemy, awards score, and drops XP gems
