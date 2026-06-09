## 1. Meta Data and Registries

- [x] 1.1 Extend `MetaStats` in `src/types.ts` with `version`, `selectedShip`, `unlockedShips`, and `unlockedSecondaries`.
- [x] 1.2 Add typed ship and secondary weapon ids plus static definitions for Sigma, Aegis, Comet, Orbit Blade, and Nova Drone including stats, costs, and localization keys.
- [x] 1.3 Update `src/persistence.ts` to load and validate only the current meta schema, falling back to defaults when missing or invalid.
- [x] 1.4 Add meta progression helper functions for selecting ships, unlocking ships, unlocking secondaries, affordability checks, and duplicate-unlock prevention.

## 2. Run Initialization and Upgrade Gating

- [x] 2.1 Update player creation/reset flow in `src/state.ts` so new runs apply the selected ship's `maxHp` and `speed`.
- [x] 2.2 Ensure invalid or locked `selectedShip` values fall back to Sigma before a run starts.
- [x] 2.3 Update `src/upgrades.ts` so Orbit Blade acquisition appears only when Orbit Blade is meta-unlocked.
- [x] 2.4 Update `src/upgrades.ts` so Nova Drone acquisition appears only when Nova Drone is meta-unlocked.
- [x] 2.5 Verify existing upgrade behavior remains unchanged for Pulse Cannon, Energy Capacitor, Supernova Pulse, named passives, generic stats, repair, and already-owned secondary weapon upgrades.

## 3. Main Menu UI

- [x] 3.1 Add main menu markup in `index.html` for a meta progression panel with Vector Core, ship cards, and secondary unlock cards.
- [x] 3.2 Extend `src/ui.ts` element bindings to include the new meta progression panel elements.
- [x] 3.3 Render current Vector Core, ship names, descriptions, HP/speed stats, selected state, unlock state, and unlock costs.
- [x] 3.4 Render secondary weapon unlock state and costs for Orbit Blade and Nova Drone.
- [x] 3.5 Wire ship selection and unlock buttons so they persist changes, prevent invalid purchases, and refresh the menu immediately.
- [x] 3.6 Style the meta progression panel in `src/style.css` using the existing overlay/card visual language.

## 4. Localization

- [x] 4.1 Add translation keys for meta progression headings, Vector Core, ship selection, weapon unlocks, selected/select/unlock/unlocked/locked/not enough, HP, Speed, and Cost.
- [x] 4.2 Add localized ship names and descriptions for Sigma, Aegis, and Comet.
- [x] 4.3 Add localized secondary weapon unlock names and descriptions for Orbit Blade and Nova Drone.
- [x] 4.4 Ensure language changes refresh the new main menu panel without resetting unlock or selection state.

## 5. Result Flow and Economy Verification

- [x] 5.1 Confirm run result flow still increments runs, victories, bestScore, and vectorCore correctly.
- [x] 5.2 Confirm result screen continues to show Vector Core earned for the run.
- [x] 5.3 Adjust Vector Core reward tuning only if existing rewards are too low to manually verify unlocks.
- [x] 5.4 Confirm purchases deduct Vector Core and persist across page reloads.

## 6. Validation

- [x] 6.1 Manually verify a fresh profile shows Sigma unlocked and selected, locked paid options, and correct Vector Core display.
- [x] 6.2 Manually verify unlocking and selecting Aegis persists across reload and starts a run with 140 HP and 250 speed.
- [x] 6.3 Manually verify selecting Comet starts a run with 80 HP and 360 speed.
- [x] 6.4 Manually verify locked Nova Drone and Orbit Blade do not appear in level-up choices before unlock.
- [x] 6.5 Manually verify unlocked Nova Drone and Orbit Blade can appear as acquisition choices in new runs.
- [x] 6.6 Run `npm run lint`.
- [x] 6.7 Run `npm run build`.
