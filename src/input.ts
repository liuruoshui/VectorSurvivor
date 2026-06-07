import type { GameMode } from './types';

export type InputState = {
  keys: Set<string>;
  mouse: { x: number; y: number; down: boolean };
};

export function createInput(canvas: HTMLCanvasElement, getMode: () => GameMode, setMode: (mode: GameMode) => void): InputState {
  const input: InputState = { keys: new Set<string>(), mouse: { x: 0, y: 0, down: false } };

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      const mode = getMode();
      if (mode === 'playing') setMode('paused');
      else if (mode === 'paused') setMode('playing');
    }
    input.keys.add(event.key.toLowerCase());
  });
  window.addEventListener('keyup', (event) => input.keys.delete(event.key.toLowerCase()));
  canvas.addEventListener('mousemove', (event) => {
    const rect = canvas.getBoundingClientRect();
    input.mouse.x = event.clientX - rect.left;
    input.mouse.y = event.clientY - rect.top;
  });
  canvas.addEventListener('mousedown', () => (input.mouse.down = true));
  window.addEventListener('mouseup', () => (input.mouse.down = false));

  return input;
}
