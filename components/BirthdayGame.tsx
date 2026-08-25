'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Timer, Trophy, RotateCcw, Gift, Sparkles, Zap, Flame } from 'lucide-react';
import { playPopSound, playChimeSound, playFanfare } from '@/lib/audio';
import { fireCelebrationConfetti, fireBurstAt } from '@/lib/confetti';

interface BirthdayGameProps {
  onClaimPrize: () => void;
}

interface FloatingScore {
  id: number;
  x: number;
  y: number;
  text: string;
}

export default function BirthdayGame({ onClaimPrize }: BirthdayGameProps) {
  const TOTAL_TIME = 15;
  const [gameState, setGameState] = useState<'intro' | 'playing' | 'ended'>('intro');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);
  const [cakePos, setCakePos] = useState({ x: 50, y: 50 });
  const [floatingScores, setFloatingScores] = useState<FloatingScore[]>([]);
  const [highScore, setHighScore] = useState(0);
  const gameAreaRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Generate random position within safety bounds (10% to 90%)
  const moveCake = useCallback(() => {
    const newX = Math.floor(Math.random() * 75) + 12; // 12% to 87%
    const newY = Math.floor(Math.random() * 70) + 15; // 15% to 85%
    setCakePos({ x: newX, y: newY });
  }, []);

  // Start game
  const startGame = () => {
    setScore(0);
    setTimeLeft(TOTAL_TIME);
    setGameState('playing');
    setFloatingScores([]);
    moveCake();
    playPopSound();
  };

  // Timer loop
  useEffect(() => {
    if (gameState === 'playing') {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            if (timerRef.current) clearInterval(timerRef.current);
            setGameState('ended');
            playFanfare();
            fireCelebrationConfetti();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [gameState]);

  // Handle Cake Click / Tap
  const handleCakeClick = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (gameState !== 'playing') return;

    const newScore = score + 1;
    setScore(newScore);
    playChimeSound(newScore);

    // Get click coords for floating score & burst
    let clientX = 0;
    let clientY = 0;
    if ('touches' in e && e.touches.length > 0) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else if ('clientX' in e) {
      clientX = (e as React.MouseEvent).clientX;
      clientY = (e as React.MouseEvent).clientY;
    }

    if (clientX && clientY && gameAreaRef.current) {
      const rect = gameAreaRef.current.getBoundingClientRect();
      const relativeX = clientX - rect.left;
      const relativeY = clientY - rect.top;

      const scoreId = Date.now() + Math.random();
      const praises = ['+1 ⭐', '+1 🎂', '+1 ✨', 'Fast! ⚡', '+1 🔥'];
      const text = praises[newScore % praises.length];

      setFloatingScores((prev) => [...prev.slice(-6), { id: scoreId, x: relativeX, y: relativeY, text }]);

      setTimeout(() => {
        setFloatingScores((prev) => prev.filter((item) => item.id !== scoreId));
      }, 800);

      fireBurstAt(clientX, clientY);
    }

    moveCake();
  };

  // Evaluation outcome message
  const getEndMessage = () => {
    if (score < 7) {
      return {
        badge: 'Beginner Taster 🍰',
        title: 'Hmm... ShriLaxmi, I expected better 😂😂',
        color: 'text-amber-600',
        bg: 'bg-amber-50 border-amber-200',
      };
    } else if (score <= 13) {
      return {
        badge: 'Party Qualified 🥳',
        title: 'Not bad! You are officially qualified to celebrate your birthday 😎🎉',
        color: 'text-purple-600',
        bg: 'bg-purple-50 border-purple-200',
      };
    } else {
      return {
        badge: 'Birthday Legend 👑',
        title: 'WOW! Birthday level: LEGENDARY 🔥🎂👑',
        color: 'text-pink-600',
        bg: 'bg-pink-50 border-pink-200',
      };
    }
  };

  const evalResult = getEndMessage();

  return (
    <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-6 text-center max-w-2xl mx-auto w-full">
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full bg-white/40 backdrop-blur-lg rounded-3xl p-5 sm:p-8 border border-white/60 shadow-xl relative flex flex-col items-center overflow-hidden"
      >
        {/* Header Title */}
        <div className="flex items-center gap-2 mb-2">
          <Zap className="w-5 h-5 text-amber-500 fill-amber-400" />
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-amber-500 tracking-tight py-1">
            Catch the Birthday Cake! 🎂
          </h2>
          <Zap className="w-5 h-5 text-amber-500 fill-amber-400" />
        </div>
        <p className="text-sm sm:text-base text-purple-950 font-medium mb-5">
          Tap the cake as many times as you can before the 15-second timer runs out!
        </p>

        {/* Status bar (Score + Timer) */}
        <div className="grid grid-cols-2 gap-3 w-full max-w-md mb-4">
          <div className="flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/60 border border-white shadow-xs backdrop-blur-sm">
            <Trophy className="w-5 h-5 text-pink-500" />
            <div className="text-left">
              <div className="text-[11px] uppercase tracking-wider text-purple-800/80 font-bold">Score</div>
              <div className="text-xl sm:text-2xl font-black text-pink-600">{score}</div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/60 border border-white shadow-xs backdrop-blur-sm">
            <Timer className="w-5 h-5 text-purple-600" />
            <div className="text-left">
              <div className="text-[11px] uppercase tracking-wider text-purple-800/80 font-bold">Timer</div>
              <div className={`text-xl sm:text-2xl font-black ${timeLeft <= 5 && gameState === 'playing' ? 'text-red-500 animate-pulse' : 'text-purple-600'}`}>
                {timeLeft}s
              </div>
            </div>
          </div>
        </div>

        {/* Timer progress bar */}
        {gameState === 'playing' && (
          <div className="w-full max-w-md bg-purple-200/50 rounded-full h-2.5 mb-4 overflow-hidden border border-white/40">
            <motion.div
              className="h-full bg-gradient-to-r from-purple-600 via-pink-500 to-amber-400"
              initial={{ width: '100%' }}
              animate={{ width: `${(timeLeft / TOTAL_TIME) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        )}

        {/* Game Play Canvas / Box */}
              {/* Game Play Canvas / Box */}
        <motion.div
          layout
          transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
          id="game-canvas-area"
          ref={gameAreaRef}
          className={`relative w-full min-h-72 sm:min-h-80 bg-gradient-to-b from-purple-900/5 via-pink-500/5 to-amber-500/5 rounded-3xl border-2 border-dashed border-pink-300/80 select-none touch-none cursor-crosshair flex items-center justify-center py-6 ${
            gameState === 'playing' ? 'overflow-hidden' : 'overflow-visible'
          }`}
        >
          {/* Background grid dots */}
          <div className="absolute inset-0 bg-[radial-gradient(#ec4899_1px,transparent_1px)] [background-size:16px_16px] opacity-25" />

          {/* Intro Overlay */}
          {gameState === 'intro' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="z-20 flex flex-col items-center justify-center p-6 bg-white/90 rounded-3xl border border-white shadow-xl backdrop-blur-md max-w-xs"
            >
              <div className="text-5xl mb-3 animate-bounce">🎂</div>
              <h3 className="font-display text-xl font-bold text-purple-900 mb-1">Ready, ShriLaxmi?</h3>
              <p className="text-xs text-purple-700 font-medium mb-4">You have 15 seconds to catch the fleeing cakes!</p>
              <button
                id="start-game-btn"
                onClick={startGame}
                className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-500 to-amber-500 text-white font-bold shadow-md hover:shadow-lg hover:scale-105 active:scale-95 transition-transform text-sm cursor-pointer"
              >
                Start Challenge 🚀
              </button>
            </motion.div>
          )}

          {/* Active Game: The Target Birthday Cake */}
          {gameState === 'playing' && (
            <motion.button
              id="target-cake-btn"
              onClick={handleCakeClick}
              onTouchStart={handleCakeClick}
              key={`${cakePos.x}-${cakePos.y}`}
              initial={{ scale: 0, rotate: -25 }}
              animate={{
                scale: [0, 1.2, 1],
                rotate: [-25, 10, 0],
              }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              style={{
                left: `${cakePos.x}%`,
                top: `${cakePos.y}%`,
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 p-3 text-4xl sm:text-5xl cursor-pointer select-none active:scale-90 hover:scale-110 transition-transform filter drop-shadow-md z-10 touch-none focus:outline-none"
              aria-label="Catch cake"
            >
              🎂
            </motion.button>
          )}

          {/* Floating Point Indicators */}
          {floatingScores.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 1, y: 0, scale: 0.8 }}
              animate={{ opacity: 0, y: -45, scale: 1.25 }}
              transition={{ duration: 0.75, ease: 'easeOut' }}
              style={{ left: item.x, top: item.y }}
              className="absolute pointer-events-none font-display font-black text-lg text-pink-600 drop-shadow-sm z-30"
            >
              {item.text}
            </motion.div>
          ))}

          {/* Game Ended Overlay */}
          {gameState === 'ended' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, type: 'spring' }}
              className="z-20 flex flex-col items-center justify-center p-6 bg-white/95 rounded-3xl border-2 border-pink-300 shadow-2xl backdrop-blur-lg max-w-md w-11/12"
            >
              <span className={`px-4 py-1.5 rounded-full text-xs font-black border mb-2 shadow-xs ${evalResult.bg} ${evalResult.color}`}>
                {evalResult.badge}
              </span>

              <div className="text-3xl sm:text-4xl font-black text-purple-950 mb-1">
                Final Score: <span className="text-pink-600">{score} Cakes</span>!
              </div>

              <p className={`text-base sm:text-lg font-bold my-3 leading-snug ${evalResult.color}`}>
                {evalResult.title}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 mt-4 w-full">
                <button
                  id="play-again-btn"
                  onClick={startGame}
                  onMouseEnter={playPopSound}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition-all hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Play Again 🔄</span>
                </button>

                <motion.button
                  id="claim-prize-btn"
                  onClick={() => {
                    playFanfare();
                    fireCelebrationConfetti();
                    onClaimPrize();
                  }}
                  onMouseEnter={playPopSound}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-500 to-amber-500 text-white font-bold text-sm sm:text-base shadow-lg shadow-pink-500/25 hover:shadow-pink-500/40 transition-all cursor-pointer border border-white/30"
                >
                  <Gift className="w-4 h-4 text-yellow-200" />
                  <span>Claim Your Birthday Prize 🎁</span>
                </motion.button>
              </div>
            </motion.div>
          )}
          </motion.div>

        {/* Footer tip */}
        <div className="mt-4 text-xs text-purple-700/80 font-medium flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span>Tap fast! Works on touchscreens & mouse</span>
        </div>
      </motion.div>
    </div>
  );
}
