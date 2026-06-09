## Why

Vector Survivor currently has a strong in-run MVP loop, but completed runs only feed back into basic statistics and stored Vector Core totals. Adding a lightweight out-of-run progression loop will make Vector Core meaningful, let players make pre-run choices, and provide a clear cross-system development target for expanding the MVP.

## What Changes

- Add persistent meta progression data for selected ship, unlocked ships, and unlocked secondary weapons.
- Add three selectable ships with distinct starting stats:
  - Sigma: default balanced ship.
  - Aegis: unlockable high-HP, low-speed ship.
  - Comet: unlockable low-HP, high-speed ship.
- Add Vector Core spending from the main menu to unlock ships and secondary weapons.
- Gate Orbit Blade and Nova Drone acquisition choices behind out-of-run unlock state.
- Extend the main menu with localized meta progression UI for Vector Core, ship selection, and weapon unlocks.
- Preserve existing run statistics, language preference persistence, level-up behavior, and result flow.
- Keep the implementation local to the existing TypeScript/Vite MVP with no new framework or backend dependency.

## Capabilities

### New Capabilities
- `meta-progression-loadouts`: Persistent Vector Core spending, ship selection, ship unlocks, and secondary weapon unlocks that affect future runs.

### Modified Capabilities
- `web-mvp-gameplay`: Starting a run uses the selected unlocked ship rather than always using Sigma defaults, and the main menu includes localized meta progression controls.
- `run-build-variety`: Secondary weapon acquisition choices are available only when the matching secondary weapon has been unlocked through meta progression.
- `localization-system`: New meta progression, ship, unlock, and loadout UI text is covered by the centralized localization system.

## Impact

- Affected source areas:
  - `src/types.ts` for meta progression, ship, and unlock types.
  - `src/persistence.ts` for current-schema meta loading, validation, and saving.
  - `src/state.ts` for applying selected ship stats to new runs.
  - `src/upgrades.ts` for filtering Orbit Blade and Nova Drone acquisition choices by unlock state.
  - `src/ui.ts`, `index.html`, and `src/style.css` for main menu meta progression controls.
  - `src/i18n.ts` for new localized text.
  - `src/runSystem.ts` if Vector Core reward display or calculation needs adjustment.
- No external dependencies or backend APIs are introduced.
- This new project does not require legacy save migration; invalid or missing meta data falls back to a fresh default schema while language preference remains independent.
