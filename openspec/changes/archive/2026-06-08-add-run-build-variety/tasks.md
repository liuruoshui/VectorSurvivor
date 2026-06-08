## 1. Runtime State and Upgrade Model

- [x] 1.1 Extend shared domain types for Nova Drone state, named run passive state, and expanded upgrade kinds.
- [x] 1.2 Initialize and reset Nova Drone and named passive run state with each new run.
- [x] 1.3 Update upgrade card data so Nova Drone acquisition/upgrades and named passive cards have clear titles and descriptions.

## 2. Upgrade Drafting and Effects

- [x] 2.1 Add eligible Nova Drone acquisition and upgrade choices to the level-up option pool.
- [x] 2.2 Add Magnet Matrix, Graze Reactor, and Shield Plating passive choices and current-run effects.
- [x] 2.3 Update draft composition so at least one build-defining choice appears when eligible while preserving recovery and generic stat choices.
- [x] 2.4 Ensure selected secondary weapon and passive upgrades apply correctly and resume gameplay.

## 3. Nova Drone Combat Behavior

- [x] 3.1 Implement Nova Drone update behavior that periodically targets eligible enemies without extra player input.
- [x] 3.2 Apply Nova Drone damage through existing combat/defeat flow so score, XP drops, particles, and boss defeat handling remain consistent.
- [x] 3.3 Tune Nova Drone level scaling for MVP damage, cadence, targeting range, or projectile count.

## 4. Passive Gameplay Behavior

- [x] 4.1 Implement Magnet Matrix pickup effectiveness for XP gems during the current run.
- [x] 4.2 Implement Graze Reactor's additional current-run graze reward or combat benefit.
- [x] 4.3 Implement Shield Plating's current-run survivability benefit without changing localStorage meta progression.

## 5. Presentation

- [x] 5.1 Render Nova Drone and its attack feedback with distinguishable neon vector-style Canvas2D visuals.
- [x] 5.2 Update HUD weapon/build text to include owned secondary weapons and relevant named passive state concisely.
- [x] 5.3 Verify level-up cards for Nova Drone and named passives are readable and consistent with existing card styling.

## 6. Verification

- [x] 6.1 Run typecheck and lint scripts.
- [x] 6.2 Run production build.
- [x] 6.3 Smoke test a run covering Nova Drone acquisition, Nova Drone upgrade, named passive selection, level-up draft composition, HUD display, and existing Pulse Cannon/Orbit Blade behavior.
