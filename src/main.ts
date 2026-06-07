import './style.css';
import { createGame } from './game';

const canvas = document.querySelector<HTMLCanvasElement>('#game-canvas');
const context = canvas?.getContext('2d');

if (!canvas || !context) throw new Error('Canvas not available');

createGame(canvas, context).start();
