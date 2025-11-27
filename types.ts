export interface Point {
  x: number;
  y: number;
}

export interface Level {
  id: number;
  name: string;
  path: Point[]; // Key points defining the path segments
}

export enum GameStatus {
  IDLE = 'IDLE',
  PLAYING = 'PLAYING',
  WON = 'WON',
  LOST = 'LOST'
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  color: string;
}