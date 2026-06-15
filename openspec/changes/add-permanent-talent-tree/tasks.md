## 1. Talent Data and Meta Persistence

- [x] 1.1 Add permanent talent ID/types and static definitions for all eight talents with costs and prerequisite IDs.
- [x] 1.2 Extend meta progression types with purchased permanent talent IDs.
- [x] 1.3 Update meta progression loading to migrate older saves without talent data and normalize invalid or duplicate talent IDs.
- [x] 1.4 Add purchase/status helpers for purchased, purchasable, unaffordable, prerequisite-blocked, and duplicate purchase cases.
- [x] 1.5 Ensure saving meta progression preserves existing ship, secondary unlock, run stat, Vector Core, and language preference behavior.

## 2. Menu UI and Localization

- [x] 2.1 Add English, Simplified Chinese, and French translations for talent tree title, talent names, descriptions, costs, purchase actions, states, and prerequisite text.
- [x] 2.2 Add a main-menu permanent talent tree panel that displays all eight talents and current Vector Core.
- [x] 2.3 Wire talent purchase interactions so valid purchases deduct Vector Core, persist immediately, and refresh the UI.
- [x] 2.4 Display blocked purchase reasons for already purchased, insufficient Vector Core, and missing prerequisites.
- [x] 2.5 Refresh the talent tree text and state correctly after language changes without resetting meta progression.

## 3. Run-Scoped Talent Effects

- [x] 3.1 Derive run-scoped talent effects from purchased talent IDs when starting a new run.
- [x] 3.2 Apply Survival Instinct to new-run maximum HP and current HP.
- [x] 3.3 Apply Combat Adaptation to XP gained from collected gems.
- [x] 3.4 Apply Firepower Boost to player-sourced damage against regular enemies and Core Matrix Lite.
- [x] 3.5 Apply Precision Strike critical hit chance and 2x critical damage to player-sourced damage.
- [x] 3.6 Apply Rapid Fire to primary weapon firing cadence without invalid firing intervals.
- [x] 3.7 Apply Resource Optimization to both displayed and saved Vector Core rewards at run end.

## 4. Upgrade Draft Flow Effects

- [x] 4.1 Update upgrade drafting to support a run-scoped maximum choice count of three by default or four with Extra Choice.
- [x] 4.2 Preserve existing build-aware, recovery, evolution, secondary weapon, named passive, and generic upgrade eligibility behavior with larger drafts.
- [x] 4.3 Implement Opening Advantage as one free upgrade choice at new-run start using the existing level-up UI and apply-upgrade logic.
- [x] 4.4 Add a per-run guard so Opening Advantage cannot trigger more than once per run.
- [x] 4.5 Ensure language changes during the opening or regular upgrade overlay refresh text without rerolling choices.

## 5. Validation

- [x] 5.1 Manually verify fresh-save and old-save loading behavior, including no `purchasedTalents` field.
- [x] 5.2 Manually verify purchasing order, insufficient Vector Core, duplicate purchase prevention, and prerequisite blocking.
- [x] 5.3 Manually verify each talent's visible or gameplay effect in a new run.
- [x] 5.4 Run `npm run typecheck`.
- [x] 5.5 Run `npm run lint`.
- [x] 5.6 Run `npm run build`.
