import React, { useRef, useState, useEffect, useCallback } from 'react';
import { Point, GameStatus, Particle } from '../types';
import { COLORS, MAZE_CONFIG, CANVAS_WIDTH, CANVAS_HEIGHT } from '../constants';
import { getDistance, isPointOnPath } from '../utils/math';
import { createFireworks, updateParticles, drawParticles } from '../utils/fireworks';

interface MazeGameProps {
  path: Point[];
  onComplete: () => void;
}

const MazeGame: React.FC<MazeGameProps> = ({ path, onComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState<GameStatus>(GameStatus.IDLE);
  const [userPath, setUserPath] = useState<Point[]>([]);
  const [isWarning, setIsWarning] = useState(false);
  
  // Game Loop References
  const particlesRef = useRef<Particle[]>([]);
  const animationFrameRef = useRef<number>(0);
  const isDrawingRef = useRef(false);

  // --------------------------------------------------------------------------
  // Drawing Logic
  // --------------------------------------------------------------------------
  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    // Clear Canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Fill Grass Background
    ctx.fillStyle = COLORS.background;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 1. Draw Background Path (Dirt Road)
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    
    // Grassy Edge (Border)
    ctx.lineWidth = MAZE_CONFIG.pathWidth + 10;
    ctx.strokeStyle = COLORS.pathBorder; // Slightly darker grass
    ctx.beginPath();
    path.forEach((p, i) => {
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.stroke();

    // Main Dirt Road
    ctx.lineWidth = MAZE_CONFIG.pathWidth;
    ctx.strokeStyle = COLORS.pathBase;
    ctx.beginPath();
    path.forEach((p, i) => {
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.stroke();

    // Texture/Pebbles on road (Simple dashes)
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#c2a687'; // Darker dirt
    ctx.setLineDash([5, 20]);
    ctx.beginPath();
    // Draw two offset lines for texture
    path.forEach((p, i) => {
      if (i === 0) ctx.moveTo(p.x - 10, p.y);
      else ctx.lineTo(p.x - 10, p.y);
    });
    ctx.stroke();
    ctx.beginPath();
    path.forEach((p, i) => {
      if (i === 0) ctx.moveTo(p.x + 10, p.y);
      else ctx.lineTo(p.x + 10, p.y);
    });
    ctx.stroke();
    ctx.setLineDash([]); // Reset dash

    // 2. Draw User Trace (Under the characters, but over the road)
    if (userPath.length > 0) {
      ctx.lineWidth = MAZE_CONFIG.traceWidth;
      ctx.strokeStyle = COLORS.trace;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.shadowBlur = 0;
      
      ctx.beginPath();
      userPath.forEach((p, i) => {
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      ctx.stroke();
      
      // Draw brush tip
      const lastP = userPath[userPath.length - 1];
      ctx.fillStyle = COLORS.trace;
      ctx.beginPath();
      ctx.arc(lastP.x, lastP.y, MAZE_CONFIG.traceWidth / 2, 0, Math.PI * 2);
      ctx.fill();

      // Resume Indicator (Pulse) if paused/idle and incomplete
      if (status === GameStatus.IDLE && userPath.length > 0) {
         const time = Date.now() / 300; // Speed of pulse
         const scale = 1 + Math.sin(time) * 0.2; // Pulse size
         
         ctx.save();
         ctx.fillStyle = COLORS.trace;
         ctx.globalAlpha = 0.4;
         ctx.beginPath();
         ctx.arc(lastP.x, lastP.y, (MAZE_CONFIG.traceWidth) * scale, 0, Math.PI * 2);
         ctx.fill();
         ctx.restore();
         
         // Draw small "Resume" text or dot
         ctx.fillStyle = '#ffffff';
         ctx.font = '12px Arial';
         ctx.textAlign = 'center';
         ctx.textBaseline = 'middle';
         // ctx.fillText('ここから', lastP.x, lastP.y - 25);
      }
    }

    // 3. Draw Start and Goal (Characters on TOP)
    const startPoint = path[0];
    const endPoint = path[path.length - 1];

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Start (Rabbit)
    ctx.font = '50px Arial';
    ctx.shadowColor = 'rgba(0,0,0,0.2)';
    ctx.shadowBlur = 5;
    ctx.fillText('🐰', startPoint.x, startPoint.y + 2); 

    // Goal (Carrot)
    ctx.fillText('🥕', endPoint.x, endPoint.y + 2);
    
    ctx.shadowBlur = 0; // Reset shadow

    // 4. Warning Effect (Red Flash)
    if (isWarning) {
        ctx.fillStyle = COLORS.warning;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    // 5. Draw Fireworks
    if (status === GameStatus.WON) {
       particlesRef.current = updateParticles(particlesRef.current);
       drawParticles(ctx, particlesRef.current);
    }

  }, [path, userPath, status, isWarning]);

  // --------------------------------------------------------------------------
  // Game Loop
  // --------------------------------------------------------------------------
  useEffect(() => {
    const loop = () => {
      draw();
      animationFrameRef.current = requestAnimationFrame(loop);
    };
    loop();
    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [draw]);

  // --------------------------------------------------------------------------
  // Interaction Handlers
  // --------------------------------------------------------------------------
  const getTouchPos = (e: React.TouchEvent | React.MouseEvent): Point => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    
    let clientX, clientY;
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = (e as React.MouseEvent).clientX;
      clientY = (e as React.MouseEvent).clientY;
    }

    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  };

  const triggerWarning = () => {
      setIsWarning(true);
      // Vibrate if supported
      if (typeof navigator !== 'undefined' && navigator.vibrate) {
          navigator.vibrate(100);
      }
      setTimeout(() => setIsWarning(false), 300);
  };

  const handleStart = (e: React.TouchEvent | React.MouseEvent) => {
    if (status === GameStatus.WON) return;
    
    const pos = getTouchPos(e);
    const startNode = path[0];
    
    // 1. New Game / Reset: Touch Start (Rabbit)
    // Allow resetting even if mid-game if they go back to start
    if (getDistance(pos, startNode) < MAZE_CONFIG.nodeRadius + 20) {
      isDrawingRef.current = true;
      setStatus(GameStatus.PLAYING);
      setUserPath([startNode]); 
      return;
    }

    // 2. Resume: Touch endpoint of current path
    if (userPath.length > 0) {
        const lastPoint = userPath[userPath.length - 1];
        // Allow a generous hit area for toddlers
        if (getDistance(pos, lastPoint) < MAZE_CONFIG.nodeRadius + 20) {
            isDrawingRef.current = true;
            setStatus(GameStatus.PLAYING);
            // Continue from existing path
            return;
        }
    }
  };

  const handleMove = (e: React.TouchEvent | React.MouseEvent) => {
    if (!isDrawingRef.current || status !== GameStatus.PLAYING) return;

    const pos = getTouchPos(e);
    
    // Check if connection is reasonable (prevent teleporting across map if resuming wildly)
    if (userPath.length > 0) {
        const lastP = userPath[userPath.length - 1];
        if (getDistance(pos, lastP) > 60) {
            // Too far jumped, probably accidentally touched elsewhere or went wildly out
            // Don't add point, maybe stop drawing or just ignore
            return;
        }
    }

    // 1. Bounds Check: Is the user still on the road?
    const isOnRoad = isPointOnPath(pos, path, MAZE_CONFIG.tolerance);
    
    if (!isOnRoad) {
      triggerWarning();
      // Stop adding points to the path, effectively blocking movement
      return; 
    }

    setUserPath(prev => [...prev, pos]);

    // 2. Goal Check
    const goalNode = path[path.length - 1];
    if (getDistance(pos, goalNode) < MAZE_CONFIG.nodeRadius) {
      handleWin();
    }
  };

  const handleEnd = () => {
    isDrawingRef.current = false;
    
    if (status !== GameStatus.WON) {
       // Set to IDLE (Paused) but DO NOT clear userPath
       setStatus(GameStatus.IDLE);
    }
  };

  const handleWin = () => {
    isDrawingRef.current = false;
    setStatus(GameStatus.WON);
    // Trigger fireworks
    const goal = path[path.length - 1];
    particlesRef.current = [
        ...createFireworks(goal.x, goal.y, 60),
        ...createFireworks(CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2, 60)
    ];
    onComplete();
  };

  return (
    <div className="relative touch-none select-none flex justify-center">
      <canvas
        ref={canvasRef}
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
        className="bg-[#ecfccb] rounded-3xl shadow-xl border-4 border-[#a3e635] cursor-crosshair"
        onTouchStart={handleStart}
        onTouchMove={handleMove}
        onTouchEnd={handleEnd}
        onMouseDown={handleStart}
        onMouseMove={handleMove}
        onMouseUp={handleEnd}
        onMouseLeave={handleEnd}
      />
      
      {status === GameStatus.WON && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
           <h1 className="text-6xl font-black text-[#facc15] drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)] animate-bounce stroke-black" style={{WebkitTextStroke: "2px #s845300"}}>
             できた！
           </h1>
        </div>
      )}
      
       {status === GameStatus.IDLE && userPath.length === 0 && (
        <div className="absolute top-24 w-full text-center pointer-events-none opacity-80 z-10">
           <p className="text-xl font-bold text-[#3f6212] animate-pulse bg-white/70 py-2 inline-block px-4 rounded-full">
             うさぎさんを<br/>タッチしてね！
           </p>
        </div>
      )}
    </div>
  );
};

export default MazeGame;