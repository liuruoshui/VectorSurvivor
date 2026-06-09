## Why

Vector Survivor currently presents all player-facing text as hardcoded English across HTML overlays, UI rendering code, upgrade definitions, HUD state, and runtime warning systems. Adding a centralized localization capability makes the MVP usable in multiple languages now and creates a maintainable foundation for future language additions without scattering conditional text logic through gameplay systems.

## What Changes

- Add a lightweight TypeScript localization system with centralized translation resources and typed supported language codes.
- Support Chinese (`zh-CN`), English (`en`), and French (`fr`) by default.
- Add language selectors to the main menu, pause screen, and result screen.
- Persist the selected language in browser localStorage and restore it on page load.
- Replace all current user-visible hardcoded text with localized strings, including HTML labels, HUD labels, menu/result stats, upgrade titles and descriptions, weapon/build state text, graze combo text, Yes/No values, and boss/pressure warnings.
- Ensure switching language refreshes the currently visible UI immediately without restarting the run or changing gameplay state.
- Keep gameplay logic independent from translated display strings.
- No new framework or heavy localization dependency will be introduced.

## Capabilities

### New Capabilities
- `localization-system`: Defines language selection, language persistence, translation coverage, and runtime UI refresh behavior for player-facing text.

### Modified Capabilities
- `web-mvp-gameplay`: Existing HTML overlay UI, HUD, upgrade card, boss warning, and result screen requirements are extended so displayed text follows the selected language.
- `run-build-variety`: Existing run build presentation and upgrade description requirements are extended so secondary weapon and named passive display text is localized.

## Impact

- Affected code: `index.html`, `src/ui.ts`, `src/upgrades.ts`, `src/types.ts`, `src/state.ts`, `src/game.ts`, `src/bossSystem.ts`, `src/enemySystem.ts`, and persistence/localStorage-related code as needed.
- New code: likely a small `src/i18n.ts` or equivalent localization module containing supported language metadata, translation dictionaries, formatting helpers, and language persistence helpers.
- Data model impact: user-visible warning text may shift from storing final display strings to storing localization keys or warning identifiers.
- UI impact: language selector controls are added to menu, pause, and result overlays.
- Dependencies: no new runtime dependency is expected.
