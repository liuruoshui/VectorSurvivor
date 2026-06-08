## Context

The Web MVP already supports a complete 120-second run with Pulse Cannon progression, Energy Capacitor evolution, Orbit Blade, generic stat upgrades, enemy waves, boss pressure, and local result persistence. The next single-run improvement is to increase build variety without introducing meta progression or a large weapon framework.

Current runtime state is centralized in `GameState`, with focused TypeScript systems for weapons, combat, rendering, UI, XP, enemies, boss, and run resolution. This change should preserve that structure and add the smallest data model expansion needed for additional run-only choices.

## Goals / Non-Goals

**Goals:**
- Add one additional secondary weapon with combat behavior distinct from Orbit Blade.
- Add run-only passive upgrades that create noticeable build differences during the current run.
- Improve upgrade draft composition so players regularly see build-defining choices while still allowing stat upgrades and recovery.
- Display owned secondary weapons and relevant passive state clearly in existing HUD/card UI.
- Preserve the existing 120-second MVP structure, PC controls, rendering approach, and localStorage result persistence.

**Non-Goals:**
- No局外成长、permanent upgrades, unlock shop, or Vector Core spending.
- No new primary weapon family or character selection.
- No new external dependencies, ECS framework, renderer, or asset pipeline.
- No major balance overhaul of enemy waves or boss behavior beyond supporting the new build options.

## Decisions

### Add one new secondary weapon: Nova Drone

Introduce `Nova Drone` as a second secondary weapon option. Orbit Blade is defensive/close-range and blocks bullets; Nova Drone should be offensive/ranged and periodically auto-fires at nearby enemies without blocking bullets.

Rationale:
- It creates a clear playstyle contrast without needing new input controls.
- It reuses existing bullet/combat primitives where possible.
- It makes secondary weapon selection meaningful: defensive orbit coverage versus ranged autonomous damage.

Alternative considered: adding a second primary weapon. Rejected for this change because primary weapons would require broader aiming, evolution, and UI decisions, while a secondary weapon can add variety with less disruption.

### Represent secondary weapons as explicit run state

Extend the current single `orbitBlade` state with a simple additional secondary weapon state rather than replacing everything with a generic weapon registry immediately.

Rationale:
- The MVP only needs two secondary weapons.
- Explicit state keeps implementation readable and avoids premature abstraction.
- A later larger weapon proposal can generalize once there are more weapon families.

Alternative considered: introduce a generic `secondaryWeapons[]` runtime model now. Rejected as over-engineering for one additional weapon.

### Add passive upgrades as named run modifiers

Add a small passive state object for run-only modifiers, such as:
- `Magnet Matrix`: increases pickup radius more substantially than the generic speed card.
- `Graze Reactor`: rewards graze-focused play with a run benefit.
- `Shield Plating`: improves survivability through max HP or damage mitigation.

Rationale:
- Passives should change how a run feels, not only multiply existing damage/fire-rate/speed.
- Named passives make upgrade cards more memorable and help future build language.

Alternative considered: only add more generic stat cards. Rejected because it would not meaningfully solve build sameness.

### Draft rules should favor build-defining choices

Update upgrade generation to classify choices into build-defining options, weapon upgrades, passives, recovery, and generic stats. When eligible build-defining options exist, the three-card draft should avoid becoming all generic stat cards.

Rationale:
- The current random shuffle can produce low-interest choices.
- A small composition rule improves perceived build agency without requiring complex rarity systems.

Alternative considered: full rarity/weight system. Deferred until more content exists.

## Risks / Trade-offs

- New weapon could crowd the HUD → Keep HUD text concise and only show owned secondary/passive summaries.
- Additional choices could delay Pulse Cannon evolution too much → Draft rules should still keep Pulse Cannon upgrades and Energy Capacitor eligible.
- Nova Drone could trivialize ranged enemies → Tune cooldown, damage, and target count conservatively for MVP.
- Passive effects could overlap generic stat upgrades → Give named passives distinct behavior or stronger identity than generic cards.
