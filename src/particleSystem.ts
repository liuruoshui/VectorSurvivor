import type { GameState } from './types';
import { getInactive } from './pool';

export function burst(state: GameState, x: number, y: number, color: string, count: number): void {
  for (let i = 0; i < count; i += 1) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 40 + Math.random() * 160;
    const particle = getInactive(state.particles, () => ({ active: false, x: 0, y: 0, vx: 0, vy: 0, radius: 2, life: 0, maxLife: 0, color: '#fff' }));
    Object.assign(particle, { active: true, x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, radius: 1 + Math.random() * 3, life: 0.25 + Math.random() * 0.45, maxLife: 0.7, color });
  }
}

export function updateParticles(state: GameState, dt: number): void {
  for (const particle of state.particles) {
    if (!particle.active) continue;
    particle.x += particle.vx * dt;
    particle.y += particle.vy * dt;
    particle.life -= dt;
    if (particle.life <= 0) particle.active = false;
  }
}
