## Context

Vector Survivor is a single-player browser MVP using TypeScript, Vite, and Canvas2D. The codebase is split into focused systems (`playerSystem.ts`, `weaponSystem.ts`, `enemySystem.ts`, etc.) orchestrated by `simulation.ts` and `game.ts`. Persistence uses `localStorage` with two independent namespaces: one for language and one for meta stats.

The current meta schema stores `version`, `runs`, `victories`, `bestScore`, `vectorCore`, selected ship, unlocked ships, and unlocked secondary weapons. Language preference is stored separately by `i18n.ts` and must not be corrupted.

Upgrade choices are composed in `src/upgrades.ts` which builds a pool of eligible upgrades each level-up and selects three. Acquisition choices for Orbit Blade and Nova Drone appear when the player does not yet own them in the current run. This logic must be gated by global unlock state.

## Goals / Non-Goals

**Goals:**
- Persistent current meta schema with `version`, `selectedShip`, `unlockedShips`, `unlockedSecondaries`, and existing stats.
- Simple current-schema validation that falls back to default meta data when saved data is missing or invalid.
- Three ships with distinct `maxHp` and `speed`: Sigma (default, always unlocked), Aegis, Comet.
- Vector Core spending from main menu to unlock ships and secondary weapons.
- Orbit Blade and Nova Drone level-up acquisition choices gated by meta unlock state.
- Localized main menu meta progression UI showing Vector Core, ship selection, and weapon unlocks.
- All new text covered by the existing `i18n.ts` localization system.

**Non-Goals:**
- No new external dependencies, state management libraries, or backend.
- No legacy save migration; this is a new project and old save compatibility is not required.
- No meta progression beyond unlocks (no stat upgrades, perk trees, or character levels).
- No animation or particle effects for the meta progression UI.
- No integration with boss defeat or achievement-based unlocks.

## Decisions

### Current Meta Schema Validation
- Keep a `version` field set to `1` for current schema identification.
- `loadMeta` accepts only valid current-schema data and otherwise returns the default meta data.
- No legacy migration is implemented because this is a new project and old save compatibility is not required.

### Ship Data as a Static Registry
- Define a static `SHIPS` record in `src/metaProgression.ts` that maps ship IDs to `{ id, nameKey, descriptionKey, maxHp, speed, cost }`.
- This avoids switch statements and makes adding future ships mostly data-driven.

### Unlock Cost Location
- Cost data lives in the ship/secondary weapon registry definitions rather than in UI code.
- The UI reads cost from the registry and checks `vectorCore >= cost` plus unlock state to decide button state.

### UI Placement
- Meta progression UI lives in the existing main menu overlay, not as a separate modal or page.
- The `meta-panel` in `index.html` stays inside `#menu`, styled with existing CSS variables. It shows Vector Core count, ship grid, and weapon unlock list.
- Language selectors already work: the `refreshLocalizedText` pattern extends to the new panel.

### Upgrade Pool Gating
- `src/upgrades.ts` reads unlock state from `state.meta`.
- Before adding `orbit` or `nova` acquisition choices, check if `unlockedSecondaries` includes the weapon id.
- This keeps gating logic centralized in upgrades.ts.

### Persistence Module Changes
- `src/persistence.ts` exports `saveMeta` and `loadMeta` for the current schema only.
- `loadMeta` validates stored data and falls back to `createDefaultMeta()` when data is missing or invalid.
- `src/metaProgression.ts` wraps progression business logic: `unlockShip`, `unlockSecondary`, `selectShip`, and `canAfford`.

## Risks / Trade-offs

- **[Risk] Missing or invalid meta localStorage data** → `loadMeta` ignores it and uses fresh default meta data.
- **[Risk] Player selects an unlocked ship then spends all Vector Core** → No issue; selection and unlock are independent operations.
- **[Risk] UI button events bound multiple times** → Use one-time event attachment with event delegation or clear-and-rebind pattern in the render function.
- **[Trade-off] Ship/secondary data hardcoded rather than fetched** → Acceptable for a single-player MVP. Future expansion can extract to a data file.
- **[Trade-off] metaProgression.ts as a thin module** → Keeps business logic out of ui.ts and persistence.ts, making each module testable independently.
