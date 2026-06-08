## 1. Run State and Graze Combo Core

- [x] 1.1 Add run-only graze combo fields to the game state and initialize/reset them when a run starts
- [x] 1.2 Update active gameplay simulation to expire the graze combo when the combo window elapses
- [x] 1.3 Update graze handling so each valid enemy bullet graze increments total graze once, updates combo count, and refreshes the combo window
- [x] 1.4 Track combo threshold rewards so the same threshold is not granted repeatedly within one active combo
- [x] 1.5 Change graze detection to count only after a bullet enters and then exits the larger visible circular graze zone without hitting the player core

## 2. Graze Rewards and Graze Reactor

- [x] 2.1 Implement baseline graze combo threshold rewards with conservative current-run benefits
- [x] 2.2 Update Graze Reactor behavior so it amplifies the shared graze combo system rather than acting as an unrelated bonus
- [x] 2.3 Update Graze Reactor upgrade title or description if needed so the card communicates its combo-focused effect
- [x] 2.4 Add distinct particle or HUD feedback when each graze and combo threshold reward triggers

## 3. Pressure Rhythm

- [x] 3.1 Add simple time-window helpers or constants for mid-run and late-run pressure peaks and recovery windows
- [x] 3.2 Update the regular wave director to apply readable pressure changes during configured peak windows
- [x] 3.3 Add context-aware warning or telegraph feedback before regular pressure peaks become dangerous
- [x] 3.4 Update boss attack pacing to include stronger pressure peaks and lower-pressure recovery windows
- [x] 3.5 Add boss-specific pressure warnings or visual telegraphs before stronger boss patterns

## 4. Presentation

- [x] 4.1 Update HUD rendering to show active graze combo count/timer only when relevant
- [x] 4.2 Update run build HUD and card presentation so Graze Reactor's active combo role is visible when owned or offered
- [x] 4.3 Ensure combo reward feedback remains readable and does not obscure core combat information
- [x] 4.4 Render a visible dashed circular graze zone around the player while keeping the original compact arrow silhouette

## 5. Verification

- [x] 5.1 Verify a new run starts with combo state reset and no persisted combo data
- [x] 5.2 Verify consecutive grazes continue combo and delayed grazes start a new combo
- [x] 5.3 Verify lowered combo threshold rewards are easy to trigger and granted once per threshold per active combo
- [x] 5.4 Verify Graze Reactor improves combo behavior compared with baseline combo behavior
- [x] 5.5 Verify pressure peak warnings, peak windows, and recovery windows occur during gameplay and boss segment
- [x] 5.6 Run project lint/typecheck/build commands and fix any issues
