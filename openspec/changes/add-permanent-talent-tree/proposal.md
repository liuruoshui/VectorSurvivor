## Why

Vector Survivor currently has basic meta progression through Vector Core, ship selection, and unlock spending, but lacks a persistent long-term upgrade path that changes future runs. Adding a permanent talent tree gives Vector Core a deeper sink and creates meaningful cross-run progression that affects XP gain, damage, survivability, rewards, upgrade drafting, and run starts.

## What Changes

- Add a permanent talent tree with eight purchasable nodes: Combat Adaptation, Firepower Boost, Survival Instinct, Resource Optimization, Precision Strike, Rapid Fire, Extra Choice, and Opening Advantage.
- Persist purchased talent IDs as part of existing meta progression while preserving compatibility with older saves and keeping language preference separate.
- Add main-menu talent tree UI with localized names, descriptions, costs, purchase states, prerequisite states, and purchase actions.
- Apply purchased talents only when starting a new run:
  - increased XP gain
  - increased player damage
  - increased starting max/current HP
  - increased Vector Core rewards
  - player critical hits
  - faster primary weapon firing
  - up to four upgrade choices
  - one free opening upgrade choice per run
- Route all new player-facing talent text through the existing localization system for English, Simplified Chinese, and French.
- No new dependencies or gameplay framework changes.

## Capabilities

### New Capabilities
- `permanent-talent-tree`: Persistent talent definitions, purchase rules, save data, localized menu presentation, and new-run gameplay effects.

### Modified Capabilities
- `meta-progression-loadouts`: Meta progression persistence expands to include purchased talent IDs and safe migration from older save data.
- `web-mvp-gameplay`: New runs apply purchased talent effects to player stats, XP gain, damage, upgrade choices, opening upgrade flow, and Vector Core result rewards.
- `localization-system`: New talent tree UI, talent names, effect descriptions, purchase states, and prerequisite text must be localized and refresh on language change.
- `run-build-variety`: Upgrade drafting may present up to four choices when the Extra Choice talent is purchased, while preserving existing build-choice behavior.

## Impact

- Affected runtime modules likely include `src/types.ts`, `src/state.ts`, `src/persistence.ts`, `src/metaProgression.ts`, `src/i18n.ts`, `src/ui.ts`, `src/game.ts`, `src/upgrades.ts`, `src/weaponSystem.ts`, `src/combatSystem.ts`, `src/xpSystem.ts`, and `src/runSystem.ts`.
- Existing localStorage meta data requires compatible loading so older saves without talent fields continue to work.
- Existing language preference storage remains independent from meta progression.
- Build and validation continue to use the existing TypeScript and Vite dependency set.