## Why

Vector Survivor already has core combat, enemy variety, secondary weapons, and run build choices, but the moment-to-moment bullet-hell layer still offers limited explicit reward for skilled near-miss play. Strengthening graze combo rewards and late-run pressure rhythm will make each run feel more deliberate, tense, and differentiated before investing in out-of-run progression.

## What Changes

- Add an in-run graze combo system that tracks short-window consecutive grazes and exposes the combo state through the HUD.
- Add clear risk-reward outcomes for sustained graze play, such as score scaling, XP reward bursts, or temporary combat acceleration.
- Expand Graze Reactor from a simple passive bonus into a recognizable graze-focused build amplifier.
- Add more readable pressure rhythm during the mid/late run and boss segment so bullet density has intentional peaks, warnings, and recovery windows.
- Preserve the existing 120-second MVP run length, keyboard/mouse controls, level-up flow, and local-only MVP scope.
- Do not add out-of-run upgrades, unlock shops, new meta currencies, or persistent build progression in this change.

## Capabilities

### New Capabilities
- `graze-combo-pressure`: Covers graze combo tracking, graze reward thresholds, Graze Reactor synergy, pressure-wave pacing, and presentation of these in-run systems.

### Modified Capabilities
- `web-mvp-gameplay`: The HUD and graze mechanic requirements will include combo/reward presentation and pressure-rhythm readability during active gameplay.
- `enemy-wave-combat`: Enemy and boss bullet pressure requirements will include readable pressure peaks and recovery windows rather than only time-based archetype availability.
- `run-build-variety`: Graze Reactor passive behavior will be clarified as a graze-combo amplifier within the current run.

## Impact

- Affected gameplay systems: combat/graze handling, run state, enemy wave timing, boss attack timing, UI/HUD presentation, and upgrade passive effects.
- Affected files are expected to include `src/types.ts`, `src/state.ts`, `src/combatSystem.ts`, `src/enemySystem.ts`, `src/bossSystem.ts`, `src/upgrades.ts`, `src/ui.ts`, and rendering/feedback code as needed.
- No new runtime dependency is expected.
- No breaking changes to save data are expected; any new run-only state should reset when a run starts.
