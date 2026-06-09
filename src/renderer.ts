import { GRAZE_RADIUS } from './combatSystem';
import type { GameState } from './types';
import type { InputState } from './input';

export function resizeCanvas(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, state: GameState): void {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  state.width = window.innerWidth;
  state.height = window.innerHeight;
  canvas.width = Math.floor(state.width * dpr);
  canvas.height = Math.floor(state.height * dpr);
  canvas.style.width = `${state.width}px`;
  canvas.style.height = `${state.height}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

export function render(ctx: CanvasRenderingContext2D, state: GameState, input: InputState): void {
  ctx.clearRect(0, 0, state.width, state.height);
  renderGrid(ctx, state);
  renderGems(ctx, state);
  renderBullets(ctx, state);
  renderEnemies(ctx, state);
  renderOrbitBlade(ctx, state);
  renderNovaDrone(ctx, state);
  renderPlayer(ctx, state, input);
  renderParticles(ctx, state);
}

function renderGrid(ctx: CanvasRenderingContext2D, state: GameState): void {
  ctx.fillStyle = '#050510';
  ctx.fillRect(0, 0, state.width, state.height);
  ctx.strokeStyle = 'rgba(26, 26, 64, 0.8)';
  ctx.lineWidth = 1;
  const grid = 48;
  for (let x = 0; x < state.width; x += grid) line(ctx, x, 0, x, state.height);
  for (let y = 0; y < state.height; y += grid) line(ctx, 0, y, state.width, y);
}

function renderPlayer(ctx: CanvasRenderingContext2D, state: GameState, input: InputState): void {
  const { player } = state;
  player.aimAngle = Math.atan2(input.mouse.y - player.y, input.mouse.x - player.x);
  renderGrazeZone(ctx, state);
  const shipId = state.meta.selectedShip;
  const color = shipId === 'aegis' ? '#44aaff' : shipId === 'comet' ? '#ff6644' : '#00d4ff';
  const invulnColor = '#ffffff';
  ctx.save();
  ctx.translate(player.x, player.y);
  ctx.rotate(player.aimAngle);
  glow(ctx, color, 16);
  ctx.strokeStyle = player.invuln > 0 ? invulnColor : color;
  ctx.lineWidth = shipId === 'aegis' ? 3 : 2;
  if (shipId === 'aegis') {
    renderShipAegis(ctx);
  } else if (shipId === 'comet') {
    renderShipComet(ctx);
  } else {
    renderShipSigma(ctx);
  }
  ctx.restore();
  glow(ctx, invulnColor, 10);
  circle(ctx, player.x, player.y, player.hitRadius, invulnColor);
  glow(ctx, 'transparent', 0);
}

function renderShipSigma(ctx: CanvasRenderingContext2D): void {
  ctx.beginPath();
  ctx.moveTo(20, 0);
  ctx.lineTo(-12, -13);
  ctx.lineTo(-6, 0);
  ctx.lineTo(-12, 13);
  ctx.closePath();
  ctx.stroke();
}

function renderShipAegis(ctx: CanvasRenderingContext2D): void {
  ctx.beginPath();
  ctx.moveTo(18, 0);
  ctx.lineTo(8, -10);
  ctx.lineTo(-4, -16);
  ctx.lineTo(-14, -16);
  ctx.lineTo(-10, -6);
  ctx.lineTo(-10, 6);
  ctx.lineTo(-14, 16);
  ctx.lineTo(-4, 16);
  ctx.lineTo(8, 10);
  ctx.closePath();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-6, -10);
  ctx.lineTo(-6, 10);
  ctx.stroke();
}

function renderShipComet(ctx: CanvasRenderingContext2D): void {
  ctx.beginPath();
  ctx.moveTo(24, 0);
  ctx.lineTo(-6, -8);
  ctx.lineTo(-16, -4);
  ctx.lineTo(-10, 0);
  ctx.lineTo(-16, 4);
  ctx.lineTo(-6, 8);
  ctx.closePath();
  ctx.stroke();
}

function renderGrazeZone(ctx: CanvasRenderingContext2D, state: GameState): void {
  const { player } = state;
  const flash = state.run.grazeComboFlashTimer > 0;
  glow(ctx, state.passives.grazeReactor ? '#44ffdd' : '#ffd700', flash ? 18 : 12);
  ctx.strokeStyle = state.passives.grazeReactor ? 'rgba(68,255,221,0.7)' : 'rgba(255,215,0,0.62)';
  ctx.lineWidth = flash ? 4 : 2;
  ctx.setLineDash(flash ? [] : [6, 6]);
  ctx.beginPath();
  ctx.arc(player.x, player.y, GRAZE_RADIUS, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  glow(ctx, 'transparent', 0);
}

function renderEnemies(ctx: CanvasRenderingContext2D, state: GameState): void {
  for (const enemy of state.enemies) {
    if (!enemy.active) continue;
    const color = enemyColor(enemy.kind);
    glow(ctx, color, enemy.kind === 'boss' ? 24 : 12);
    ctx.strokeStyle = color;
    ctx.lineWidth = enemy.kind === 'boss' ? 3 : 2;
    polygon(ctx, enemy.x, enemy.y, enemy.radius, enemySides(enemy.kind), state.run.time * enemyRotationSpeed(enemy.kind));
    if (enemy.kind === 'sniper') renderReticle(ctx, enemy.x, enemy.y, enemy.radius + 6, color);
    if (enemy.kind === 'spreader') renderSpreaderWings(ctx, enemy.x, enemy.y, state.run.time, color);
    if (enemy.kind === 'boss') {
      ctx.strokeStyle = 'rgba(255,255,255,0.75)';
      ctx.strokeRect(enemy.x - 70, enemy.y - 70, 140 * (enemy.hp / enemy.maxHp), 5);
    }
  }
  glow(ctx, 'transparent', 0);
}

function enemyColor(kind: string): string {
  if (kind === 'boss') return '#ffd700';
  if (kind === 'sniper') return '#ff44aa';
  if (kind === 'spreader') return '#ff8844';
  return '#ff4444';
}

function enemySides(kind: string): number {
  if (kind === 'boss') return 8;
  if (kind === 'sniper') return 4;
  if (kind === 'spreader') return 5;
  return 3;
}

function enemyRotationSpeed(kind: string): number {
  if (kind === 'sniper') return -0.8;
  if (kind === 'spreader') return 1.4;
  return 1;
}

function renderReticle(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number, color: string): void {
  ctx.strokeStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.stroke();
  line(ctx, x - radius - 4, y, x - radius + 4, y);
  line(ctx, x + radius - 4, y, x + radius + 4, y);
}

function renderSpreaderWings(ctx: CanvasRenderingContext2D, x: number, y: number, time: number, color: string): void {
  ctx.strokeStyle = color;
  const spread = 18 + Math.sin(time * 4) * 3;
  line(ctx, x - spread, y - 8, x - spread - 10, y + 8);
  line(ctx, x + spread, y - 8, x + spread + 10, y + 8);
}

function renderBullets(ctx: CanvasRenderingContext2D, state: GameState): void {
  for (const bullet of state.bullets) {
    if (!bullet.active) continue;
    glow(ctx, bullet.owner === 'player' ? '#80eeff' : '#ff44aa', bullet.owner === 'player' ? 10 : 8);
    circle(ctx, bullet.x, bullet.y, bullet.radius, bullet.owner === 'player' ? '#80eeff' : '#ff6644');
  }
  glow(ctx, 'transparent', 0);
}

function renderOrbitBlade(ctx: CanvasRenderingContext2D, state: GameState): void {
  const { orbitBlade, player } = state;
  if (!orbitBlade.owned) return;
  const count = orbitBlade.level;
  const orbitRadius = 52 + orbitBlade.level * 6;
  const bladeRadius = 11 + orbitBlade.level;
  glow(ctx, '#b366ff', 16);
  ctx.strokeStyle = 'rgba(179,102,255,0.35)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(player.x, player.y, orbitRadius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#b366ff';
  ctx.lineWidth = 2;
  for (let i = 0; i < count; i += 1) {
    const angle = orbitBlade.angle + (Math.PI * 2 * i) / count;
    polygon(ctx, player.x + Math.cos(angle) * orbitRadius, player.y + Math.sin(angle) * orbitRadius, bladeRadius, 4, -angle);
  }
  glow(ctx, 'transparent', 0);
}

function renderNovaDrone(ctx: CanvasRenderingContext2D, state: GameState): void {
  const { novaDrone, player } = state;
  if (!novaDrone.owned) return;
  const orbitRadius = 34;
  const x = player.x + Math.cos(novaDrone.angle) * orbitRadius;
  const y = player.y + Math.sin(novaDrone.angle) * orbitRadius;
  glow(ctx, '#44ffdd', 14);
  ctx.strokeStyle = '#44ffdd';
  ctx.lineWidth = 2;
  polygon(ctx, x, y, 9 + novaDrone.level, 6, novaDrone.angle);
  ctx.strokeStyle = 'rgba(68,255,221,0.35)';
  line(ctx, player.x, player.y, x, y);
  if (novaDrone.beamTimer > 0) {
    ctx.strokeStyle = 'rgba(68,255,221,0.8)';
    ctx.lineWidth = 3;
    line(ctx, x, y, novaDrone.beamX, novaDrone.beamY);
  }
  glow(ctx, 'transparent', 0);
}

function renderGems(ctx: CanvasRenderingContext2D, state: GameState): void {
  glow(ctx, '#7cff7c', 14);
  ctx.strokeStyle = '#7cff7c';
  ctx.lineWidth = 2;
  for (const gem of state.gems) if (gem.active) polygon(ctx, gem.x, gem.y, gem.radius, 4, state.run.time * 2);
  glow(ctx, 'transparent', 0);
}

function renderParticles(ctx: CanvasRenderingContext2D, state: GameState): void {
  for (const particle of state.particles) {
    if (!particle.active) continue;
    ctx.globalAlpha = Math.max(0, particle.life / particle.maxLife);
    glow(ctx, particle.color, 8);
    circle(ctx, particle.x, particle.y, particle.radius, particle.color);
    ctx.globalAlpha = 1;
  }
  glow(ctx, 'transparent', 0);
}

function line(ctx: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number): void {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function circle(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number, color: string): void {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

function polygon(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number, sides: number, rotation: number): void {
  ctx.beginPath();
  for (let i = 0; i <= sides; i += 1) {
    const angle = rotation + (Math.PI * 2 * i) / sides;
    const px = x + Math.cos(angle) * radius;
    const py = y + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();
}

function glow(ctx: CanvasRenderingContext2D, color: string, blur: number): void {
  ctx.shadowColor = color;
  ctx.shadowBlur = blur;
}
