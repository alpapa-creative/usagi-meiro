import { Point } from './types';

export const CANVAS_WIDTH = 350;
export const CANVAS_HEIGHT = 500;

// Colors optimized for nature theme (Dirt road, Grass)
export const COLORS = {
  background: '#ecfccb', // lime-100 (Grass)
  pathBase: '#d6c0a6',   // Dirt/Sand color
  pathBorder: '#a3e635', // lime-400 (Grassy edge)
  trace: '#fbbf24',      // amber-400 (Bright crayon)
  start: '#4ade80',      // green-400
  goal: '#f87171',       // red-400
  text: '#3f6212',       // lime-900 (Dark green text)
  warning: 'rgba(255, 87, 87, 0.3)', // Red overlay for OOB
};

// Gameplay configuration
export const MAZE_CONFIG = {
  pathWidth: 70,        // Slightly wider for dirt road look
  traceWidth: 25,       // The user's drawing width
  tolerance: 40,        // How far from center line is allowed
  nodeRadius: 30,       // Start/Goal circle size
};

// Helper to center X
const cx = CANVAS_WIDTH / 2;

export const LEVELS: Point[][] = [
  // Level 1: Straight (直線)
  [
    { x: cx, y: 80 },
    { x: cx, y: 420 }
  ],
  // Level 2: Simple Angle (くの字)
  [
    { x: 80, y: 80 },
    { x: 270, y: 250 },
    { x: 80, y: 420 }
  ],
  // Level 3: ZigZag (ギザギザ)
  [
    { x: 80, y: 80 },
    { x: 270, y: 165 },
    { x: 80, y: 250 },
    { x: 270, y: 335 },
    { x: 80, y: 420 }
  ],
  // Level 4: Curve approximation (曲線)
  [
    { x: 80, y: 80 },
    { x: 120, y: 80 },
    { x: 270, y: 150 },
    { x: 270, y: 350 },
    { x: 120, y: 420 },
    { x: 80, y: 420 }
  ],
  // Level 5: Long Winding (うねうね)
  [
    { x: 50, y: 80 },
    { x: 300, y: 80 },
    { x: 300, y: 200 },
    { x: 50, y: 200 },
    { x: 50, y: 320 },
    { x: 300, y: 320 },
    { x: 300, y: 420 },
    { x: 175, y: 420 } // Goal in center bottom
  ]
];