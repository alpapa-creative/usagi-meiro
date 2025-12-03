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
  pathWidth: 50,        
  traceWidth: 20,       
  tolerance: 35,        
  nodeRadius: 25,       
};

// Helper to center X
const cx = CANVAS_WIDTH / 2;

export const LEVELS: Point[][] = [
  // Level 1: Straight (直線)
  [
    { x: cx, y: 80 },
    { x: cx, y: 420 }
  ],
  // Level 2: Simple Curve (ゆるやかなカーブ)
  [
    { x: 80, y: 80 },
    { x: 120, y: 80 },
    { x: 270, y: 250 },
    { x: 120, y: 420 },
    { x: 80, y: 420 }
  ],
  // Level 3: ZigZag (ギザギザ - 間隔広め)
  // 道が絶対にくっつかないように縦の間隔を確保 (Y軸の差分を大きく)
  [
    { x: 80, y: 80 },
    { x: 270, y: 200 }, // 120px down
    { x: 80, y: 320 },  // 120px down
    { x: 270, y: 440 }  // 120px down
  ],
  // Level 4: Square 'C' (四角いCの字)
  [
    { x: 60, y: 100 },
    { x: 290, y: 100 },
    { x: 290, y: 400 },
    { x: 60, y: 400 } 
  ],
  // Level 5: Triangle (三角山)
  [
    { x: 60, y: 400 },   
    { x: cx, y: 80 },    
    { x: 290, y: 400 }   
  ],
  // Level 6: Winding Road (うねうね道)
  // Yの間隔を広げてくっつき防止 (Y差分 100px以上確保)
  [
    { x: 60, y: 80 },
    { x: 290, y: 80 },
    { x: 290, y: 200 },
    { x: 60, y: 200 },
    { x: 60, y: 320 },
    { x: 290, y: 320 },
    { x: 290, y: 440 }
  ],
  // Level 7: Spiral-ish (ぐるっと回る)
  // 内側の道と外側の道がくっつかないよう間隔調整
  [
    { x: 40, y: 50 },
    { x: 310, y: 50 },
    { x: 310, y: 450 },
    { x: 40, y: 450 },
    { x: 40, y: 150 },
    { x: 220, y: 150 }, // 内側へ
    { x: 220, y: 350 },
    { x: 130, y: 350 } 
  ],
  // Level 8: The Snake (ぐにゃぐにゃ超難関)
  // 縦方向の間隔を広げて(60pxくらい)、絶対にくっつかないようにする
  [
    { x: cx, y: 40 },
    { x: 40, y: 90 },   // Y+50
    { x: 310, y: 150 }, // Y+60 (間隔広め)
    { x: 40, y: 210 },  // Y+60
    { x: 310, y: 270 }, // Y+60
    { x: 40, y: 330 },  // Y+60
    { x: 310, y: 390 }, // Y+60
    { x: cx, y: 450 }   // Y+60
  ]
];
