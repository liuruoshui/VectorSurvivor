## 1. Localization Foundation

- [x] 1.1 Add a lightweight `src/i18n.ts` module with typed supported languages, language metadata, translation dictionaries, parameterized translation helper, and language persistence helpers.
- [x] 1.2 Add English, Chinese, and French translation resources covering menu, HUD, overlays, stats, buttons, upgrades, weapons, passives, combo text, warnings, document metadata, and accessibility labels.
- [x] 1.3 Validate loaded language values from localStorage and fall back to the default language when missing or unsupported.

## 2. DOM and UI Integration

- [x] 2.1 Update `index.html` to expose localizable elements and add language selectors to the main menu, pause overlay, and result overlay.
- [x] 2.2 Update `src/ui.ts` to bind language selectors, synchronize selector values, update document metadata, and render static UI text from the localization module.
- [x] 2.3 Update menu stats, HUD labels/content, pause text, result title/stats, buttons, boolean values, and control hints to use localized text.
- [x] 2.4 Ensure changing language refreshes currently visible UI immediately without restarting the current run.

## 3. Gameplay Text Decoupling

- [x] 3.1 Refactor upgrade choice display so upgrade logic remains based on `UpgradeKind` while titles and descriptions are generated from localization keys and current upgrade state.
- [x] 3.2 Preserve current level-up upgrade choices when switching language and rerender only their localized titles/descriptions.
- [x] 3.3 Refactor boss and pressure warning state to store localization-friendly identifiers rather than final display strings.
- [x] 3.4 Localize weapon state, secondary weapon names, named passive state, graze combo text, and warning messages in HUD rendering.

## 4. Verification

- [x] 4.1 Search the codebase for remaining user-visible hardcoded English text and move all current player-facing text into localization resources.
- [x] 4.2 Manually verify language switching from main menu, pause overlay, result overlay, and level-up overlay behavior.
- [x] 4.3 Verify language preference persists across page reload while existing meta stats persist unchanged.
- [x] 4.4 Run `npm run typecheck`.
- [x] 4.5 Run `npm run lint`.
- [x] 4.6 Run `npm run build`.
