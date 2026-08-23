'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import BackgroundDecorations from '@/components/BackgroundDecorations';
import SoundToggle from '@/components/SoundToggle';
import Welcome from '@/components/Welcome';
import FunnyMessages from '@/components/FunnyMessages';
import BirthdayGame from '@/components/BirthdayGame';
import FinalCelebration from '@/components/FinalCelebration';
import { playPopSound } from '@/lib/audio';

type ScreenStep = 'welcome' | 'funny' | 'game' | 'celebration';

export default function BirthdayPage() {
  const [currentStep, setCurrentStep] = useState<ScreenStep>('welcome');

  const stepsList: ScreenStep[] = ['welcome', 'funny', 'game', 'celebration'];
  const currentIndex = stepsList.indexOf(currentStep);

  const goToStep = (step: ScreenStep) => {
    playPopSound();
    setCurrentStep(step);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-x-hidden selection:bg-pink-300 selection:text-pink-900">
      {/* Background Animated Atmosphere */}
      <BackgroundDecorations />

      {/* Floating Audio Sound Toggle */}
      <SoundToggle />

      {/* Subtle Step Progress Pills */}
      <header className="fixed top-4 left-4 z-50 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/70 backdrop-blur-md border border-pink-200 shadow-sm">
        {stepsList.map((step, idx) => {
          const isActive = idx === currentIndex;
          const isPassed = idx < currentIndex;
          return (
            <button
              key={step}
              onClick={() => goToStep(step)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'w-6 bg-pink-500 shadow-sm'
                  : isPassed
                  ? 'w-2.5 bg-purple-400'
                  : 'w-2 bg-pink-200'
              }`}
              title={`Step ${idx + 1}: ${step}`}
              aria-label={`Go to step ${idx + 1}`}
            />
          );
        })}
      </header>

      {/* Screen Container with AnimatePresence */}
      <div className="w-full flex-1 flex flex-col items-center justify-center p-2 sm:p-4 z-10">
        <AnimatePresence mode="wait">
          {currentStep === 'welcome' && (
            <motion.div
              key="welcome"
              initial={{ opacity: 0, x: 20, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -20, scale: 0.98 }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
              className="w-full"
            >
              <Welcome onNext={() => setCurrentStep('funny')} />
            </motion.div>
          )}

          {currentStep === 'funny' && (
            <motion.div
              key="funny"
              initial={{ opacity: 0, x: 20, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -20, scale: 0.98 }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
              className="w-full"
            >
              <FunnyMessages onNext={() => setCurrentStep('game')} />
            </motion.div>
          )}

          {currentStep === 'game' && (
            <motion.div
              key="game"
              initial={{ opacity: 0, x: 20, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -20, scale: 0.98 }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
              className="w-full"
            >
              <BirthdayGame onClaimPrize={() => setCurrentStep('celebration')} />
            </motion.div>
          )}

          {currentStep === 'celebration' && (
            <motion.div
              key="celebration"
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="w-full"
            >
              <FinalCelebration onRestart={() => setCurrentStep('welcome')} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
