import React, { useState, useEffect, useCallback } from 'react';
import { Point, Direction } from '../types';
import { motion, AnimatePresence } from 'motion/react';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Direction = 'UP';
const GAME_SPEED = 120;

export const SnakeGame: React.FC<{ onScoreUpdate: (score: number) => void }> = ({ onScoreUpdate }) => {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [score, setScore] = useState(0);
  
  const moveSnake = useCallback(() => {
    if (gameOver || isPaused) return;

    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      // Check wall collision
      if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
        setGameOver(true);
        return prevSnake;
      }

      // Check self collision
      if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food collision
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore((s) => {
          const newScore = s + 10;
          onScoreUpdate(newScore);
          return newScore;
        });
        generateFood(newSnake);
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, gameOver, isPaused, onScoreUpdate]);

  const generateFood = (currentSnake: Point[]) => {
    let newFood: Point;
    do {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
    } while (currentSnake.some((s) => s.x === newFood.x && s.y === newFood.y));
    setFood(newFood);
  };

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
        case ' ': setIsPaused((p) => !p); break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [direction]);

  useEffect(() => {
    const interval = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(interval);
  }, [moveSnake]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setGameOver(false);
    setScore(0);
    onScoreUpdate(0);
    setIsPaused(false);
    generateFood(INITIAL_SNAKE);
  };

  return (
    <div className="relative flex flex-col items-center w-full h-full border-4 border-cyan bg-glitch-bg/80">
      <div 
        className="relative grid overflow-hidden"
        style={{
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          width: '100%',
          aspectRatio: '1/1',
        }}
      >
        {/* Snake body */}
        <AnimatePresence>
          {snake.map((segment, i) => (
            <motion.div
              key={`${i}-${segment.x}-${segment.y}`}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className={`absolute ${i === 0 ? 'bg-white z-10' : 'bg-cyan'}`}
              style={{
                width: `${100 / GRID_SIZE}%`,
                height: `${100 / GRID_SIZE}%`,
                left: `${(segment.x * 100) / GRID_SIZE}%`,
                top: `${(segment.y * 100) / GRID_SIZE}%`,
              }}
            />
          ))}
        </AnimatePresence>

        {/* Food */}
        <motion.div
          animate={{ 
            scale: [0.8, 1.2, 1],
            opacity: [1, 0.5, 1],
            rotate: [0, 90, 180, 270, 0]
          }}
          transition={{ repeat: Infinity, duration: 0.4 }}
          className="absolute bg-magenta"
          style={{
            width: `${100 / GRID_SIZE}%`,
            height: `${100 / GRID_SIZE}%`,
            left: `${(food.x * 100) / GRID_SIZE}%`,
            top: `${(food.y * 100) / GRID_SIZE}%`,
          }}
        />

        {/* Overlays */}
        {(gameOver || isPaused) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 z-20 overflow-hidden">
            {gameOver ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center"
              >
                <h2 className="text-xl font-pixel text-magenta glitch-text mb-6 uppercase" data-text="CRITICAL_FAIL">CRITICAL_FAIL</h2>
                <div className="space-y-2 mb-8">
                  <p className="text-cyan font-mono text-sm tracking-widest">DATA_LOST: 0x{score.toString(16).toUpperCase()}</p>
                  <p className="text-white font-mono text-[10px] opacity-40">MEM_DUMP_COMPLETE</p>
                </div>
                <button
                  onClick={resetGame}
                  className="btn-pixel bg-magenta-low"
                >
                  HARD_REBOOT
                </button>
              </motion.div>
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center p-4 border-2 border-dashed border-cyan"
              >
                <p className="text-xs font-pixel text-cyan mb-8 animate-pulse">AWAITING_INPUT: SPACE</p>
                <div className="grid grid-cols-2 gap-4 text-[10px] font-mono text-white/50 uppercase">
                  <div className="flex flex-col gap-1 border border-white/10 p-2">
                    <span className="text-white">ARROWS</span>
                    <span>NAVIGATE</span>
                  </div>
                  <div className="flex flex-col gap-1 border border-white/10 p-2">
                    <span className="text-white">SPACE</span>
                    <span>EXECUTE</span>
                  </div>
                </div>
              </motion.div>
            )}
            
            {/* Screen tearing simulation in overlay */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="h-[2px] w-full bg-magenta/20 absolute top-1/4 animate-ping opacity-20" />
              <div className="h-[2px] w-full bg-cyan/20 absolute top-3/4 animate-pulse opacity-20" />
            </div>
          </div>
        )}
      </div>
      
      <div className="w-full bg-cyan text-black px-2 py-1 flex justify-between items-center text-[10px] font-pixel">
        <span>CORE.SIM_RUNNING</span>
        <span className="animate-pulse">_</span>
      </div>
    </div>
  );
};
