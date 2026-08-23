'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  Heart,
  Music,
  PartyPopper,
  Flame,
  RotateCcw,
  Volume2,
  VolumeX,
  Share2,
  Cake,
} from 'lucide-react';
import {
  playFanfare,
  playBirthdayMelody,
  stopBirthdayMelody,
  isSongPlaying,
  playPopSound,
  playChimeSound,
} from '@/lib/audio';
import { fireCelebrationConfetti, fireSideCannons, fireBurstAt } from '@/lib/confetti';

interface FinalCelebrationProps {
  onRestart: () => void;
}

export default function FinalCelebration({ onRestart }: FinalCelebrationProps) {
  const [candleLit, setCandleLit] = useState(true);
  const [wishMade, setWishMade] = useState(false);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [cakeSlices, setCakeSlices] = useState(0);

  // Auto trigger confetti and music fanfare on mount
  useEffect(() => {
    fireCelebrationConfetti();
    const timer1 = setTimeout(() => {
      fireSideCannons();
    }, 600);

    const timer2 = setTimeout(() => {
      playFanfare();
    }, 200);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      stopBirthdayMelody();
    };
  }, []);

  const handleBlowCandle = () => {
    if (candleLit) {
      setCandleLit(false);
      setWishMade(true);
      playPopSound();
      fireSideCannons();
      playChimeSound(5);
    } else {
      setCandleLit(true);
      playPopSound();
    }
  };

  const handleToggleMusic = () => {
    if (isPlayingMusic) {
      stopBirthdayMelody();
      setIsPlayingMusic(false);
    } else {
      setIsPlayingMusic(true);
      playBirthdayMelody(() => setIsPlayingMusic(false));
    }
  };

  const handleCutCake = (e: React.MouseEvent) => {
    const newCount = cakeSlices + 1;
    setCakeSlices(newCount);
    playPopSound();
    fireBurstAt(e.clientX, e.clientY);
  };

  const handleMoreConfetti = (e: React.MouseEvent) => {
    playPopSound();
    fireCelebrationConfetti();
    fireSideCannons();
  };

  return (
    <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-10 text-center max-w-3xl mx-auto w-full">
      {/* Top Floating Controls */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 mb-6">
        <motion.button
          id="music-btn"
          onClick={handleToggleMusic}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer ${
            isPlayingMusic
              ? 'bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-purple-500/40 ring-2 ring-white animate-pulse'
              : 'bg-white/70 backdrop-blur-md text-purple-800 hover:bg-white border border-white/80'
          }`}
        >
          <Music className={`w-4 h-4 ${isPlayingMusic ? 'animate-bounce' : ''}`} />
          <span>{isPlayingMusic ? 'Birthday Song Playing 🎶' : 'Play Birthday Tune 🎵'}</span>
        </motion.button>

        <motion.button
          id="confetti-btn"
          onClick={handleMoreConfetti}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/70 backdrop-blur-md hover:bg-white text-pink-600 border border-white/80 font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer"
        >
          <PartyPopper className="w-4 h-4 text-pink-500" />
          <span>Shower Confetti! 🎉</span>
        </motion.button>
      </div>

      {/* Main Celebration Card - Artistic Flair */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="w-full bg-white/40 backdrop-blur-lg rounded-3xl p-6 sm:p-12 border border-white/60 shadow-xl relative overflow-hidden flex flex-col items-center"
      >
        {/* Top Header Ribbon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white/50 backdrop-blur-md border border-white text-purple-600 font-bold text-xs sm:text-sm uppercase tracking-widest shadow-xs mb-6"
        >
          <Sparkles className="w-4 h-4 text-amber-500 animate-spin" style={{ animationDuration: '4s' }} />
          <span>26 August Celebration</span>
          <Sparkles className="w-4 h-4 text-amber-500 animate-spin" style={{ animationDuration: '4s' }} />
        </motion.div>

        {/* Primary Animated Heading: 🎉 HAPPY BIRTHDAY 🎉 */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex items-center justify-center gap-2 text-2xl sm:text-3xl md:text-4xl font-display font-black tracking-wider text-pink-600 mb-2"
        >
          <span>🎉</span>
          <span>HAPPY BIRTHDAY</span>
          <span>🎉</span>
        </motion.div>

        {/* Big Name: SHRILAXMI! ❤️🎂 */}
        <motion.h1
          id="final-name-heading"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{
            opacity: 1,
            scale: [0.85, 1.08, 1],
          }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="font-display text-4xl sm:text-6xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-amber-500 mb-4 drop-shadow-xs leading-tight tracking-tight py-1"
        >
          SHRILAXMI! ❤️🎂
        </motion.h1>

        {/* Fun Personality Tag Pills (Artistic Flair) */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-2 mb-6"
        >
          <span className="bg-pink-200 text-pink-700 px-3.5 py-1 rounded-full text-xs sm:text-sm font-medium border border-pink-300 shadow-xs">
            #YoungAtHeart 😂
          </span>
          <span className="bg-purple-200 text-purple-700 px-3.5 py-1 rounded-full text-xs sm:text-sm font-medium border border-purple-300 shadow-xs">
            #TheChosenOne ✨
          </span>
          <span className="bg-blue-200 text-blue-700 px-3.5 py-1 rounded-full text-xs sm:text-sm font-medium border border-blue-300 shadow-xs">
            #BirthdayLegend 👑
          </span>
        </motion.div>

        {/* Interactive 3D/Layered Birthday Cake & Candle */}
        <div className="relative my-4 flex flex-col items-center">
          {/* Flame & Candle */}
          <div className="relative flex flex-col items-center">
            {/* Flame */}
            <AnimatePresence>
              {candleLit ? (
                <motion.div
                  key="flame"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0, opacity: 0, y: -10 }}
                  onClick={handleBlowCandle}
                  className="w-5 h-7 rounded-full bg-gradient-to-t from-orange-500 via-amber-400 to-yellow-200 shadow-[0_0_20px_#f59e0b] cursor-pointer animate-candle-flicker"
                  title="Click flame to blow candle!"
                />
              ) : (
                <motion.div
                  key="smoke"
                  initial={{ opacity: 0.8, y: 0, scale: 0.6 }}
                  animate={{ opacity: 0, y: -25, scale: 1.5 }}
                  transition={{ duration: 1.2 }}
                  className="text-xs text-slate-400 font-bold"
                >
                  💨 Wish Made!
                </motion.div>
              )}
            </AnimatePresence>

            {/* Candle Stick */}
            <div
              onClick={handleBlowCandle}
              className="w-2.5 h-7 bg-gradient-to-b from-pink-300 via-purple-300 to-pink-400 rounded-t-sm shadow-inner cursor-pointer"
              title="Click to light / blow candle"
            />
          </div>

          {/* Cake Layers */}
          <div
            onClick={handleCutCake}
            className="group relative cursor-pointer select-none active:scale-95 transition-transform"
            title="Click cake to get a slice!"
          >
            {/* Top Tier */}
            <div className="w-28 h-9 rounded-t-2xl bg-gradient-to-r from-pink-300 via-rose-300 to-pink-300 border-2 border-white/80 shadow-md flex items-center justify-around px-2">
              <span className="text-xs">🍓</span>
              <span className="text-xs">✨</span>
              <span className="text-xs">🍓</span>
            </div>
            {/* Middle Icing */}
            <div className="w-36 -mt-1 h-3 rounded-full bg-white shadow-sm mx-auto flex items-center justify-center gap-1.5 px-2">
              <div className="w-1.5 h-1.5 rounded-full bg-pink-400" />
              <div className="w-1.5 h-1.5 rounded-full bg-purple-400" />
              <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              <div className="w-1.5 h-1.5 rounded-full bg-pink-400" />
            </div>
            {/* Bottom Tier */}
            <div className="w-44 h-14 -mt-1 rounded-b-2xl bg-gradient-to-r from-purple-300 via-pink-300 to-purple-300 border-2 border-white/80 shadow-lg flex items-center justify-around px-3">
              <span className="text-sm">🌸</span>
              <span className="text-sm">💖</span>
              <span className="text-sm">🌸</span>
              <span className="text-sm">💖</span>
            </div>
            {/* Cake Plate */}
            <div className="w-52 h-3.5 -mt-1 rounded-full bg-gradient-to-r from-amber-100 via-white to-amber-100 border border-amber-200 shadow-md mx-auto" />
          </div>

          {/* Candle / Cake interactive prompt */}
          <button
            onClick={() => {
    handleBlowCandle();
    handleToggleMusic();
  }}
            className="mt-3 text-xs font-bold text-pink-700 hover:text-pink-900 flex items-center gap-1 bg-pink-100/80 hover:bg-pink-100 px-3.5 py-1.5 rounded-full border border-pink-200 cursor-pointer transition-colors"
          >
            <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            <span>{candleLit ? 'Tap to blow out candle & make a wish! 🕯️' : 'Wish Made! Tap to re-light 🕯️'}</span>
          </button>

          {wishMade && (
            <motion.p
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-xs text-purple-700 font-semibold mt-1.5"
            >
              ✨ May all your secret wishes come true, ShriLaxmi! ✨
            </motion.p>
          )}

          {cakeSlices > 0 && (
            <div className="text-xs text-pink-700 font-bold mt-1">
              🍰 Slices enjoyed: {cakeSlices} (Keep tapping for more!)
            </div>
          )}
        </div>

        {/* Divider */}
        <div className="w-24 h-1 rounded-full bg-gradient-to-r from-pink-300 via-purple-300 to-amber-300 my-6" />

        {/* Message 1: Another year older... */}
        <motion.p
          id="final-msg-1"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-lg sm:text-xl font-bold text-purple-900 mb-4 max-w-xl leading-relaxed"
        >
          &quot;Another year older... but don&apos;t worry, you still look young 😂❤️&quot;
        </motion.p>

        {/* Message 2: I hope your life is filled with happiness... */}
        <motion.p
          id="final-msg-2"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="text-base sm:text-lg text-purple-950 font-medium mb-5 max-w-xl leading-relaxed bg-white/40 backdrop-blur-md p-5 rounded-3xl border border-white/60 shadow-xs"
        >
          I hope your life is filled with happiness, success, lots of smiles, amazing memories, and everything you wish for. ✨
        </motion.p>

        {/* Message 3: Heartfelt message */}
        <motion.div
          id="final-msg-heartfelt"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="p-5 sm:p-7 rounded-3xl bg-white/40 backdrop-blur-md border border-white/60 text-purple-900 text-base sm:text-lg font-medium leading-relaxed max-w-xl mb-6 shadow-sm relative text-left italic"
        >
          <Heart className="w-5 h-5 text-pink-500 fill-pink-500 mb-2 inline-block mr-2 not-italic" />
          <span>
            &ldquo;Thank you for being such an important and close person in my life. I hope you always stay happy, keep smiling, and continue being the wonderful person you are.&rdquo; ❤️
          </span>
        </motion.div>

        {/* Message 4: Happy Birthday, ShriLaxmi! 🎂🎉❤️ */}
        <motion.h2
          id="final-closing-heading"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 1.3 }}
          className="font-display text-2xl sm:text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-amber-500 mb-2 py-1"
        >
          Happy Birthday, ShriLaxmi! 🎂🎉❤️
        </motion.h2>

        {/* Message 5: 26 August — A special day for a special person ✨ */}
        <motion.h3
          id="final-date-tagline"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.5 }}
          className="text-base sm:text-lg font-bold text-purple-800 mb-8"
        >
          26 August — A special day for a special person ✨
        </motion.h3>

        {/* Bottom Sign-off (Artistic Flair) */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.7 }}
          className="pt-4 border-t border-purple-200/60 w-full flex flex-col items-center justify-center gap-1"
        >
          <p className="text-xs uppercase tracking-wider text-purple-700/70 font-semibold">
            Designed with love ❤️
          </p>
          <p className="font-display text-lg sm:text-xl font-bold text-purple-900">
            — Rudresh
          </p>
        </motion.div>
      </motion.div>

      {/* Restart / Experience Again button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
        className="mt-6"
      >
        <button
          id="restart-experience-btn"
          onClick={() => {
            playPopSound();
            onRestart();
          }}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/70 backdrop-blur-md hover:bg-white text-purple-800 font-bold text-xs sm:text-sm border border-white/80 shadow-md hover:shadow-lg transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4 text-purple-600" />
          <span>Replay the Surprise 🔄</span>
        </button>
      </motion.div>
    </div>
  );
}
