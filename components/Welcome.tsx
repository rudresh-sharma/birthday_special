'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Gift, Heart, Calendar } from 'lucide-react';
import { playPopSound, playChimeSound } from '@/lib/audio';
import { fireCelebrationConfetti } from '@/lib/confetti';

interface WelcomeProps {
  onNext: () => void;
}

export default function Welcome({ onNext }: WelcomeProps) {
  const handleProceed = () => {
    playChimeSound(3);
    fireCelebrationConfetti();
    onNext();
  };

  return (
    <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-8 text-center max-w-2xl mx-auto">
      {/* Decorative Top Badge - Artistic Flair */}
      <motion.div
        initial={{ opacity: 0, y: -20, scale: 0.8 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white/50 backdrop-blur-md border border-white shadow-sm text-purple-600 font-semibold tracking-widest uppercase text-xs mb-6"
      >
        <Calendar className="w-3.5 h-3.5 text-pink-500" />
        <span>26 August — A special day for a special person</span>
        <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-spin" style={{ animationDuration: '6s' }} />
      </motion.div>

      {/* Main Glass Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
        className="w-full bg-white/40 backdrop-blur-lg rounded-3xl p-6 sm:p-10 border border-white/60 shadow-xl relative overflow-hidden"
      >
        {/* Floating Accent Emojis */}
        <div className="flex justify-center items-center gap-3 text-3xl sm:text-4xl mb-4">
          <motion.span
            animate={{ rotate: [-8, 8, -8], y: [0, -6, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            🌸
          </motion.span>
          <motion.span
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            🎂
          </motion.span>
          <motion.span
            animate={{ rotate: [8, -8, 8], y: [0, -6, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          >
            ✨
          </motion.span>
        </div>

        {/* Heading: Hey ShriLaxmi! 👀 (Artistic Flair Multi-Gradient) */}
        <motion.h1
          id="welcome-heading"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="font-display text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-amber-500 mb-5 leading-tight py-1"
        >
          Hey ShriLaxmi! 👀
        </motion.h1>

        {/* Message 1 */}
        <motion.p
          id="welcome-msg-1"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-lg sm:text-2xl font-medium text-purple-900 mb-4 leading-relaxed"
        >
          I heard someone has a birthday on <span className="font-bold text-pink-700 bg-pink-200/70 px-3 py-1 rounded-full border border-pink-300 shadow-xs">26 August</span>... 🤔🎂
        </motion.p>

        {/* Message 2 */}
        <motion.p
          id="welcome-msg-2"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 1.3 }}
          className="text-base sm:text-xl text-purple-700 font-semibold mb-6"
        >
          Hmm... I wonder who that could be? 😂
        </motion.p>

        {/* Artistic Tags */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.5 }}
          className="flex flex-wrap items-center justify-center gap-2 mb-8"
        >
          <span className="bg-pink-200 text-pink-700 px-3.5 py-1 rounded-full text-xs sm:text-sm font-medium border border-pink-300 shadow-xs">
            #MysteryBirthday 👀
          </span>
          <span className="bg-purple-200 text-purple-700 px-3.5 py-1 rounded-full text-xs sm:text-sm font-medium border border-purple-300 shadow-xs">
            #26August ✨
          </span>
          <span className="bg-blue-200 text-blue-700 px-3.5 py-1 rounded-full text-xs sm:text-sm font-medium border border-blue-300 shadow-xs">
            #ShriLaxmiDay 👑
          </span>
        </motion.div>

        {/* Big Animated CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.8 }}
          className="flex justify-center"
        >
          <motion.button
            id="welcome-cta-btn"
            onClick={handleProceed}
            onMouseEnter={playPopSound}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative inline-flex items-center justify-center gap-3 px-8 sm:px-10 py-4 sm:py-5 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-500 to-amber-500 text-white font-bold text-lg sm:text-xl shadow-xl shadow-pink-500/25 hover:shadow-pink-500/40 transition-all duration-300 cursor-pointer overflow-hidden border border-white/30"
          >
            {/* Shimmer light sweep */}
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />

            <Gift className="w-6 h-6 text-yellow-200 group-hover:rotate-12 transition-transform duration-300" />
            <span className="tracking-wide">Click here to find out 🎁</span>
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Sweet Footer Note */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.8 }}
        className="mt-6 text-xs sm:text-sm text-purple-700/80 font-medium flex items-center gap-1.5"
      >
        <span>Turn on sound for the best experience</span>
        <Heart className="w-3.5 h-3.5 text-pink-500 fill-pink-500 animate-pulse" />
      </motion.p>
    </div>
  );
}
