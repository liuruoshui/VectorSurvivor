## Context

Vector Survivor already has a browser MVP with localStorage-backed meta progression, Vector Core rewards, ship selection, secondary weapon unlocks, localized menu UI, and run-only upgrade drafting. The new permanent talent tree extends the existing meta loop rather than introducing a separate progression system.

The change is cross-cutting because purchased talents are managed from the main menu, persisted with meta progression, displayed through localization, and applied to new-run simulation behavior. Talent effects should be computed from purchased talent IDs when a run starts so in-progress runs remain stable and save data stays compact.

## Goals / Non-Goals

**Goals:**

- Add eight fixed permanent talent definitions with costs, prerequisites, localized display text, and gameplay effects.
- Persist purchased talent IDs in the existing meta progression data with safe migration from older saves.
- Add a localized main-menu talent tree panel with clear purchase states and immediate refresh after purchase or language change.
- Apply purchased talents to new runs only, affecting XP gain, player damage, starting HP, Vector Core rewards, critical hits, primary fire cadence, upgrade choice count, and one opening free upgrade choice.
- Preserve existing ship unlocks, secondary unlocks, language preference, run results, and build-choice behavior.
- Continue using the current TypeScript/Vite dependency set.

**Non-Goals:**

- No procedural or configurable talent editor.
- No complex graphical node-link tree renderer; a readable card/list/tree layout is sufficient.
- No infinite talent ranks; each MVP talent is purchased once.
- No account/cloud sync or server-side persistence.
- No mid-run live reapplication when a talent is purchased outside the run.

## Decisions

### Talent definitions are static data

Define the eight talent nodes as a typed static list or record containing `id`, `cost`, `prerequisites`, and effect metadata. Localized names and descriptions should be referenced by translation keys rather than stored as hardcoded display strings in gameplay logic.

Rationale: the MVP tree is fixed, small, and does not need a dynamic content pipeline. Static data keeps prerequisite checks and UI rendering simple while still being data-driven enough to avoid scattered switch statements.

Alternative considered: encode each talent directly in UI and simulation branches. This would be faster initially but would duplicate costs, names, and prerequisite logic across modules.

### Purchased talents live inside existing meta progression

Extend the existing meta progression data with a purchased talent ID list, such as `purchasedTalents`, and normalize it on load. Older saves without the field should load with an empty purchased list. Invalid or duplicate IDs should be ignored or deduplicated during normalization.

Rationale: talents are part of the same Vector Core spending loop as ships and secondary weapon unlocks. Keeping them in one meta object makes purchase logic, UI refresh, and result saving consistent.

Alternative considered: store talents under a separate localStorage key. This would reduce migration changes but would split one progression model across multiple persistence paths and make atomic Vector Core spending harder to reason about.

### Purchase validation is centralized

Create reusable helpers for checking whether a talent is purchased, whether prerequisites are met, whether Vector Core is sufficient, and for applying a purchase. UI should call those helpers instead of reimplementing validation locally.

Rationale: the same rules are needed for display state and click handling. Centralized validation prevents mismatches where a button appears purchasable but purchase fails for a different reason.

Alternative considered: validate only in click handlers. That would reduce helper code but make state labels and disabled reasons more fragile.

### New-run talent effects are derived once

When a run starts, derive a compact talent effect object from purchased IDs and attach it to run/game state or apply its values during initialization. Effects that alter ongoing calculations, such as XP multiplier, damage multiplier, crit chance, fire cadence multiplier, Vector Core reward multiplier, and upgrade choice count, should be read from this run-scoped state.

Rationale: purchased talents should affect only new runs. Deriving once avoids repeated prerequisite or purchase-list checks in hot simulation paths and prevents language/UI changes from affecting gameplay state.

Alternative considered: query meta progression directly inside XP, combat, weapon, and result systems. This is simpler to wire initially but couples simulation systems to persistence-oriented state and risks mid-run mutation.

### Critical hit is implemented in player damage calculation

Precision Strike should apply only to player-sourced damage against enemies and the boss. The best insertion point is the common player damage helper or combat path used by bullets and secondary weapons. If the codebase has multiple damage paths, the implementation should at minimum cover Pulse Cannon damage to regular enemies and boss, then reuse the same helper where practical.

Rationale: critical hits are a damage rule, not a rendering-only effect. Keeping them in combat logic ensures actual outcomes match the talent description.

Alternative considered: simulate crits by increasing average damage by 5%. That is easier but does not satisfy the explicit crit behavior and is less testable as a distinct talent.

### Opening Advantage reuses upgrade-choice flow

Opening Advantage should trigger one free upgrade choice after a new run starts and before normal active gameplay proceeds. The existing upgrade modal and apply-upgrade logic should be reused. The free choice should not require XP and should be guarded by run state so it cannot retrigger in the same run.

Rationale: reuse preserves existing card presentation, localization, and upgrade application behavior while minimizing bespoke UI.

Alternative considered: directly grant a random upgrade at run start. That would be easier but removes player agency and does not exercise the existing upgrade-choice UI.

## Risks / Trade-offs

- Save migration mistakes could erase existing meta progression → Normalize only the new field and preserve existing known fields during load/save.
- Talent effects may be applied inconsistently across damage sources → Add a shared player damage/effect helper where feasible and explicitly verify Pulse Cannon versus enemies and boss.
- Extra Choice could duplicate upgrade cards or request more choices than available → Use existing draft uniqueness rules and cap display count by available candidates.
- Opening Advantage could create a pause loop at run start → Add a per-run boolean such as `openingUpgradeOffered` or equivalent guard.
- Localized talent UI could drift from gameplay definitions → Use stable talent IDs and translation keys derived from the same definitions.
- More menu content can crowd the existing main menu → Use compact cards/list layout and avoid complex visuals for this MVP.

## Migration Plan

1. Extend the meta progression type/schema with purchased talent IDs.
2. Update load normalization so old saves without talent data become valid current saves with no purchased talents.
3. Update save logic to preserve existing meta fields and language preference separation.
4. Add talent purchase helpers and UI display.
5. Apply new-run talent effects and verify old saves, fresh saves, and corrupted saves still reach a safe menu state.

Rollback is straightforward because the feature only adds a field to meta progression. If disabled later, existing saves can ignore `purchasedTalents` while preserving other fields.