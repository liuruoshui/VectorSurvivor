## Context

The current MVP has a 120-second browser run with keyboard/mouse movement, mouse aiming, XP level-up choices, three regular enemy archetypes, a lightweight boss segment, secondary weapons, and named run passives. Graze currently increments a run counter, awards score, triggers small feedback, and gives Graze Reactor a modest cooldown benefit.

This change keeps the focus inside the run. It should make near-miss bullet play more rewarding and make later pressure feel intentionally paced without adding out-of-run progression.

## Goals / Non-Goals

**Goals:**
- Track short-window graze combo state as run-only data.
- Reward sustained graze play with clear score, XP, or temporary combat benefits.
- Make Graze Reactor a distinct graze-combo build amplifier.
- Add readable mid/late pressure waves and boss pressure pacing with warnings and recovery windows.
- Present combo and pressure feedback clearly in the existing HUD/canvas style.

**Non-Goals:**
- No persistent meta upgrades, unlock shops, or new saved progression.
- No new input scheme, control remapping, or mobile-specific implementation.
- No increase to the MVP run duration.
- No major rewrite of the simulation architecture.
- No external runtime dependency.

## Decisions

### Decision: Store graze combo as run-only state

Add transient graze combo fields to current run/game state rather than to persistent meta state. The combo should reset when starting a run and expire if no graze happens within a short combo window.

Rationale: graze combo is moment-to-moment combat state. Keeping it in run state avoids save migration and keeps implementation aligned with existing run-only stats.

Alternative considered: derive combo entirely from recent bullet events without state. This would avoid fields but makes HUD, threshold rewards, and expiry feedback harder to reason about.

### Decision: Use a visible circular graze zone

Graze detection should use a circular zone centered on the player's small bright core, and that zone should be rendered on the canvas during gameplay. The player ship should keep the original compact arrow silhouette for clearer control readability, while the visible circular ring communicates the exact graze range.

Rationale: the silhouette-based graze zone was visually subtle and mechanically difficult to use. A visible circle is easier to read during dense bullet patterns while still making the actual damage core distinct.

Alternative considered: use the player ship silhouette as the graze zone. That supports future ship-shape tuning, but in the current MVP it made the graze affordance less obvious and harder to operate.

### Decision: Use threshold rewards instead of every-graze heavy rewards

Each graze can still update score and combo, but meaningful rewards should happen at clear combo thresholds or during a maintained combo window. Rewards can include bonus score, XP gem drops, or short pulse cooldown acceleration.

Rationale: threshold rewards make the player understand why sustained risk matters without turning every individual bullet graze into noisy reward spam.

Alternative considered: grant XP on every graze. This risks overwhelming progression and makes dense bullet patterns too valuable.

### Decision: Make Graze Reactor amplify the same combo system

Graze Reactor should not introduce a separate parallel mechanic. It should improve graze combo rewards, extend the combo window, reduce threshold spacing, or strengthen temporary combat benefits.

Rationale: using one graze-combo model keeps the UI and player mental model simple while still supporting a recognizable build identity.

Alternative considered: Graze Reactor could fire automatic retaliation bullets on graze. That is more visually flashy but risks adding another weapon-like system before the core graze loop is tuned.

### Decision: Add pressure rhythm through scheduled peaks and recovery windows

Pressure rhythm should be implemented as simple time-based wave/boss modifiers layered on existing enemy and boss systems. Peaks should add readable bullet patterns or higher pressure for short windows, followed by recovery periods where the player can reposition and collect XP.

Rationale: this builds on the current time-based wave director and boss pattern timers without introducing a new director architecture.

Alternative considered: build a full encounter scripting system. That may be useful later, but it is too broad for this focused in-run improvement.

### Decision: Prefer readable warnings over hidden difficulty spikes

Pressure peaks should have visual or HUD warnings before they become dangerous, especially for boss or arena-wide pressure. Warning text should be context-aware so regular pressure waves, boss arrival, and boss attack peaks do not reuse misleading copy.

Rationale: bullet-hell difficulty feels fairer when players can read intent and react. The goal is better rhythm, not surprise damage.

Alternative considered: only increase spawn rates or bullet counts. That is simpler but would not improve readability or perceived design quality.

## Risks / Trade-offs

- Graze rewards could accelerate leveling too much → keep XP rewards threshold-based and tune values conservatively.
- Extra HUD state could clutter the MVP overlay → show only compact combo count/timer and highlight meaningful thresholds.
- Pressure peaks could feel unfair on weak builds → include warnings and recovery windows, and avoid mandatory boss defeat.
- Graze Reactor could become mandatory if overtuned → keep baseline graze combo useful and Graze Reactor as an amplifier, not the only way to benefit.
- More bullets can affect performance → use existing pooled bullets and avoid large permanent increases to bullet density.
