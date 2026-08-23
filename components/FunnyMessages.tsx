'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Swords, Laugh, Sparkles, AlertCircle, ArrowRight } from 'lucide-react';
import { playPopSound, playChimeSound, playFanfare } from '@/lib/audio';
import { fireBurstAt } from '@/lib/confetti';

interface FunnyMessagesProps {
  onNext: () => void;
}

export default function FunnyMessages({ onNext }: FunnyMessagesProps) {
  // Step tracker: 0: initial, 1: completed year, 2: your reward is..., 3: MORE RESPONSIBILITIES!, 4: Just kidding!
  const [step, setStep] = useState(0);

  useEffect(() => {
    // Automated comedic reveals
    const timer1 = setTimeout(() => {
      setStep(1);
      playPopSound();
    }, 1200);

    const timer2 = setTimeout(() => {
      setStep(2);
      playPopSound();
    }, 2800);

    const timer3 = setTimeout(() => {
      setStep(3);
      playFanfare();
      // burst confetti on the joke reveal
      if (typeof window !== 'undefined') {
        fireBurstAt(window.innerWidth / 2, window.innerHeight * 0.45);
      }
    }, 4500);

    const timer4 = setTimeout(() => {
      setStep(4);
      playChimeSound(2);
    }, 6600);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, []);

  const handleNext = () => {
    playChimeSound(4);
    onNext();
  };

  return (
    <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-8 text-center max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full bg-white/40 backdrop-blur-lg rounded-3xl p-6 sm:p-10 border border-white/60 shadow-xl relative overflow-hidden flex flex-col items-center"
      >
        {/* Top celebratory icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-purple-500 via-pink-500 to-amber-500 flex items-center justify-center text-white text-3xl shadow-lg shadow-pink-500/25 mb-6 border border-white/40"
        >
          🎉
        </motion.div>

        {/* Message 1: Congratulations ShriLaxmi! 🎉 */}
        <motion.h2
          id="funny-msg-1"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-amber-500 mb-4 py-1"
        >
          Congratulations ShriLaxmi! 🎉
        </motion.h2>

        {/* Message 2: You have successfully completed another year on Earth 😂🌍 */}
        <AnimatePresence>
          {step >= 1 && (
            <motion.p
              id="funny-msg-2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="text-lg sm:text-2xl text-purple-950 font-medium mb-5"
            >
              You have successfully completed another year on Earth 😂🌍
            </motion.p>
          )}
        </AnimatePresence>

        {/* Message 3: Your reward is... */}
        <AnimatePresence>
          {step >= 2 && (
            <motion.div
              id="funny-msg-3"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="my-3 px-5 py-2.5 rounded-full bg-amber-100/90 border-2 border-amber-400 text-amber-800 text-base sm:text-xl font-bold tracking-wide shadow-xs"
            >
              Your reward is... 🥁
            </motion.div>
          )}
        </AnimatePresence>

        {/* Message 4 (The Reveal): MORE RESPONSIBILITIES 😭😂 */}
        <AnimatePresence>
          {step >= 3 && (
            <motion.div
              id="funny-msg-reveal"
              initial={{ scale: 0, rotate: -15 }}
              animate={{
                scale: [0, 1.25, 0.95, 1.05, 1],
                rotate: [-15, 6, -6, 3, 0],
              }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="my-5 p-4 sm:p-6 rounded-3xl bg-gradient-to-r from-rose-500 via-pink-600 to-amber-500 text-white shadow-xl shadow-rose-500/25 border-2 border-white/60 w-full"
            >
              <motion.div
                animate={{
                  x: [-3, 3, -3, 3, 0],
                  y: [-2, 2, -2, 2, 0],
                }}
                transition={{ duration: 0.3, repeat: 5 }}
              >
                <span className="block text-xs uppercase tracking-widest text-pink-100 font-extrabold mb-1">
                  OFFICIAL UNLOCKED PRIZE
                </span>
                <h1 className="font-display text-2xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight drop-shadow-md">
                  MORE RESPONSIBILITIES 😭😂
                </h1>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Message 5: Just kidding! Today is your day 😎🎂❤️ */}
        <AnimatePresence>
          {step >= 4 && (
            <motion.div
              id="funny-msg-5"
              initial={{ opacity: 0, y: 15, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="my-3 text-lg sm:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-amber-500"
            >
              Just kidding! Today is your day 😎🎂❤️
            </motion.div>
          )}
        </AnimatePresence>

        {/* Challenge Button */}
        <AnimatePresence>
          {step >= 4 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 w-full flex justify-center"
            >
              <motion.button
                id="funny-challenge-btn"
                onClick={handleNext}
                onMouseEnter={playPopSound}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative inline-flex items-center justify-center gap-3 px-8 sm:px-10 py-4 sm:py-5 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-500 to-amber-500 text-white font-bold text-base sm:text-lg shadow-xl shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-300 cursor-pointer overflow-hidden border border-white/30 w-full sm:w-auto"
              >
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
                <Swords className="w-5 h-5 text-yellow-300 group-hover:rotate-12 transition-transform duration-300" />
                <span>But first... you have to pass a challenge 😈</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Skip/Fast-forward helper for immediate reading */}
        {step < 4 && (
          <button
            onClick={() => setStep(4)}
            className="mt-4 text-xs text-purple-700 hover:text-purple-900 underline font-medium cursor-pointer"
          >
            Show full message ⏩
          </button>
        )}
      </motion.div>
    </div>
  );
}
