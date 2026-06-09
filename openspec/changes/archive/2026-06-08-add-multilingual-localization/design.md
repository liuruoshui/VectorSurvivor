## Context

Vector Survivor is a TypeScript + Vite browser MVP that renders gameplay with Canvas2D and uses HTML/CSS overlays for menu, HUD, level-up, pause, and result UI. User-facing text is currently distributed across `index.html`, `src/ui.ts`, `src/upgrades.ts`, and runtime systems that write warning strings into `GameState`.

The localization change is cross-cutting because text appears in static DOM, dynamic UI rendering, upgrade generation, HUD composition, and runtime warning state. The implementation should preserve the existing no-framework architecture and avoid adding a heavy localization dependency.

## Goals / Non-Goals

**Goals:**

- Provide a centralized, typed localization module for English, Chinese, and French.
- Make player-facing text switchable at runtime from menu, pause, and result overlays.
- Persist language selection independently from existing meta progression.
- Keep gameplay rules and upgrade effects independent from translated strings.
- Support parameterized text for dynamic labels such as levels, combo counts, rewards, and boolean values.
- Make adding a new language primarily a matter of adding one translation resource object and language metadata.

**Non-Goals:**

- Add a full i18n framework or runtime dependency.
- Localize internal type names, variable names, debug-only strings, or non-visible implementation constants.
- Add locale-specific number/date formatting beyond current MVP display needs.
- Redesign the UI layout beyond adding compact language selectors.
- Change gameplay balancing, upgrade eligibility, enemy behavior, or progression rules.

## Decisions

### Centralized TypeScript translation dictionary

Use a new `src/i18n.ts` module containing:

- `LanguageCode` union type, initially `en | zh-CN | fr`.
- Language metadata for selector labels.
- A typed translation dictionary keyed by stable string keys.
- A `t(key, params?)` helper for static and parameterized strings.
- `getLanguage`, `setLanguage`, `loadLanguage`, and `saveLanguage` helpers.

Rationale: this fits the current TypeScript-only architecture, avoids dependencies, and keeps all translation coverage auditable in one place.

Alternative considered: introduce `i18next` or similar. Rejected because the project is a small Canvas MVP and does not need pluralization, async resource loading, or framework integration yet.

### Store identifiers, not translated display strings, in game state where practical

Runtime warning state should avoid storing final localized text. Existing `warningText` can be replaced or supplemented with a warning key such as `warningKey`, and UI can translate that key during rendering. Upgrade objects should continue to use `UpgradeKind` and numeric state; display labels should be generated at UI render time.

Rationale: if final display strings are stored in state, switching language mid-run leaves stale text until the next gameplay event. Stable identifiers allow immediate rerender in the selected language.

Alternative considered: keep current display strings and remap them on language change. Rejected because it is brittle and couples localization to English source strings.

### UI owns rerendering visible text

`createUi` should track enough display context to refresh the current visible UI after language changes:

- Latest meta stats shown in the menu.
- Latest upgrade options and selection callback while level-up is open.
- Latest result state and outcome while result is open.
- Current language selector values.

When the language changes, UI should update document metadata, static overlay text, selector values, HUD labels/content, upgrade cards if visible, menu stats if visible, and result stats if visible.

Rationale: most user-visible text is already assembled in `src/ui.ts`; centralizing refresh there minimizes gameplay-system changes.

Alternative considered: rebuild the entire game state or reload the page. Rejected because language switching must be immediate and must not reset the run.

### Keep `index.html` minimal and use IDs for dynamic localization

Static HTML text should either be replaced on initialization by `src/ui.ts` or marked with stable IDs. The language selectors should be present in the menu, pause, and result sections so the UI can bind them consistently.

Rationale: `index.html` remains simple while avoiding duplicated hardcoded strings in markup and TypeScript.

### Upgrade display generation should be localized at presentation time

Upgrade choice logic should keep using `UpgradeKind` and current state to decide eligibility and effects. The display title/description should be derived from the kind and relevant level at render time, or the `Upgrade` object should carry localization keys/params rather than final English text.

Rationale: upgrade effects must not depend on translated text, and the current level-up choices must be rerenderable in another language without redrafting choices.

## Risks / Trade-offs

- [Risk] Some hardcoded user-visible strings may be missed because text is spread across multiple files. → Mitigation: search the codebase for string literals and manually verify each visible UI path.
- [Risk] Language changes during level-up could accidentally reroll upgrade options. → Mitigation: cache current upgrade option objects and only rerender their labels/descriptions.
- [Risk] Longer French or Chinese labels could overflow compact overlay/HUD areas. → Mitigation: use concise translations and existing responsive CSS; adjust only minimal selector/card styling if needed.
- [Risk] Type-safe translation keys can become verbose. → Mitigation: keep a flat key namespace grouped by prefixes such as `menu.*`, `hud.*`, `upgrade.*`, and `warning.*`.
- [Risk] Persisted invalid language values from localStorage could break startup. → Mitigation: validate loaded language and fall back to the default language.
