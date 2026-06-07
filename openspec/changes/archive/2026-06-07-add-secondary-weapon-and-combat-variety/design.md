## Context

The browser MVP already has a complete 120-second run loop with Pulse Cannon progression, Supernova Pulse evolution, enemy pressure, graze scoring, boss pressure, Canvas2D rendering, HTML overlays, and localStorage meta stats. The runtime has also been split into focused TypeScript modules, but combat content is still modeled around one primary weapon path.

The next step should add build variety without changing the core MVP contract or introducing a larger architecture than the project currently needs. The secondary weapon should exercise real multi-weapon state, simulation, rendering, and upgrade behavior while staying small enough to remain understandable in the current data-oriented runtime.

## Goals / Non-Goals

**Goals:**

- Add the first secondary weapon as an in-run acquisition and upgrade path.
- Let the secondary weapon coexist with Pulse Cannon rather than replacing mouse-aimed shooting.
- Keep weapon behavior readable, deterministic enough for gameplay tuning, and compatible with the existing object-array state model.
- Render the weapon using the existing neon vector Canvas2D style.
- Preserve existing MVP behavior and localStorage meta stats.

**Non-Goals:**

- No full weapon inventory screen or loadout selection.
- No additional player ships, new stages, meta shop, or permanent unlock economy.
- No mobile/touch controls.
- No ECS, physics engine, renderer migration, or new npm dependency.
- No broad simulation module split unless the implementation naturally needs a small focused helper.

## Decisions

### Use Orbit Blade as the first secondary weapon

Orbit Blade will be an automatically active weapon that creates one or more rotating defensive damage points around the player once acquired. It gives the first secondary weapon a clear identity for this bullet-heavy game: Pulse Cannon rewards aiming at range, while Orbit Blade rewards positioning by both damaging nearby enemies and cutting down enemy bullets that intersect the blades.

Alternatives considered:

- Arc Laser: compelling but needs target selection and chaining rules that are more ambiguous for the first multi-weapon slice.
- Gravity Mine: useful for area control but introduces delayed objects, arming rules, and placement behavior.
- Another projectile gun: easiest technically, but too similar to Pulse Cannon to validate a distinct build style.

### Represent secondary weapon state explicitly in run state

The game state should track whether Orbit Blade is owned, its level, angle/timing state, and any cooldown or hit interval data needed to avoid damaging the same enemy every frame. Enemy bullet blocking can use the same derived blade positions each simulation tick and deactivate intersecting enemy bullets. This keeps acquisition and upgrade behavior explicit and avoids overloading the existing Pulse Cannon `Weapon` shape with unrelated fields.

Alternatives considered:

- Add generic weapon inventory immediately: more scalable long term, but too much abstraction before the second weapon's needs are proven.
- Store Orbit Blade as particles or bullets only: simple visually, but makes upgrade/HUD state and repeat-hit rules harder to reason about.

### Keep Pulse Cannon as the primary input-driven weapon

Mouse input should continue controlling Pulse Cannon only. Orbit Blade should operate automatically once acquired so the PC-first control scheme remains unchanged and the player can feel both weapons contributing at once.

Alternatives considered:

- Switch active weapon with a key: adds UI/control complexity and weakens the survival-style multi-weapon fantasy.
- Make Orbit Blade aim toward the mouse: makes it less distinct from Pulse Cannon.

### Integrate through existing upgrade choices

Orbit Blade should appear as a level-up choice when not owned, then appear as upgrade choices while below its MVP maximum level. Existing generic stat upgrades should remain valid, and Pulse Cannon evolution should continue to work.

Alternatives considered:

- Grant Orbit Blade at run start: easier to test, but does not validate acquisition choice pressure.
- Add a separate weapon chest/drop system: useful later, but outside this focused proposal.

### Render weapon primitives directly from state

The renderer should draw Orbit Blade positions as neon vector shapes derived from player position, orbit angle, radius, and level. Simulation owns hit logic; rendering only visualizes current state.

Alternatives considered:

- Model blades as bullets rendered by the existing bullet renderer: reduces renderer changes, but orbiting persistent damage zones are not really bullets.
- Add a renderer abstraction now: unnecessary until there is a second rendering backend.

## Risks / Trade-offs

- Orbit Blade can trivialize close-range enemy pressure or erase too much bullet pressure → Keep initial damage/range conservative, require blade overlap for bullet blocking, and limit level count for MVP tuning.
- Per-frame overlap damage can melt enemies unpredictably → Use a simple hit interval or cooldown rule per enemy/weapon tick instead of applying enemy damage every rendered frame; bullet blocking can remain immediate because bullets are removed once.
- State shape may become awkward if more weapons are added later → Keep the first implementation explicit but avoid naming that prevents later generalization.
- HUD text can become crowded → Use concise weapon summary text rather than adding a full weapon panel in this change.
- Simulation may grow further → Allow small focused extraction only if it directly clarifies weapon behavior; avoid a broad refactor during content addition.
