'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { playBalloonPopSound, playPopSound } from '@/lib/audio';
import { fireBurstAt } from '@/lib/confetti';

interface FloatingItem {
  id: number;
  emoji: string;
  x: number; // percentage
  size: number;
  duration: number;
  delay: number;
  type: 'balloon' | 'heart' | 'sparkle' | 'star';
}

const EMOJI_PALETTE: { emoji: string; type: FloatingItem['type'] }[] = [
  { emoji: '🎈', type: 'balloon' },
  { emoji: '🎈', type: 'balloon' },
  { emoji: '❤️', type: 'heart' },
  { emoji: '💖', type: 'heart' },
  { emoji: '✨', type: 'sparkle' },
  { emoji: '⭐', type: 'star' },
  { emoji: '🌟', type: 'star' },
  { emoji: '🎂', type: 'sparkle' },
  { emoji: '🎁', type: 'sparkle' },
  { emoji: '🌸', type: 'heart' },
];

function generateInitialItems(): FloatingItem[] {
  return Array.from({ length: 18 }, (_, i) => {
    const template = EMOJI_PALETTE[i % EMOJI_PALETTE.length];
    return {
      id: i,
      emoji: template.emoji,
      type: template.type,
      x: (i * 5.5 + 2) % 94 + 3,
      size: (i % 5) * 4 + 24, // 24px - 40px
      duration: (i % 6) + 12, // 12s - 18s
      delay: (i % 8) * 0.8,
    };
  });
}

export default function BackgroundDecorations() {
  const [items, setItems] = useState<FloatingItem[]>(generateInitialItems);
  const [poppedIds, setPoppedIds] = useState<Set<number>>(new Set());

  const handlePop = (e: React.MouseEvent | React.TouchEvent, item: FloatingItem) => {
    e.stopPropagation();
    if (poppedIds.has(item.id)) return;

    if (item.type === 'balloon') {
      playBalloonPopSound();
    } else {
      playPopSound();
    }

    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    fireBurstAt(rect.left + rect.width / 2, rect.top + rect.height / 2);

    setPoppedIds((prev) => new Set(prev).add(item.id));

    // Respawn after 3 seconds with new coordinates
    setTimeout(() => {
      setPoppedIds((prev) => {
        const next = new Set(prev);
        next.delete(item.id);
        return next;
      });
      setItems((prev) =>
        prev.map((it) =>
          it.id === item.id
            ? {
                ...it,
                x: Math.random() * 90 + 5,
                delay: 0,
              }
            : it
        )
      );
    }, 3000);
  };

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none bg-[#fce7f3]">
      {/* Dynamic Animated Color Gradient Mesh (Artistic Flair) */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 opacity-95" />

      {/* Large Artistic Blur Spheres */}
      <div className="absolute top-[-50px] left-[-50px] w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30" />
      <div className="absolute bottom-[-50px] right-[-50px] w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30" />
      <div className="absolute top-1/3 -right-24 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30" />
      <div className="absolute -bottom-24 left-1/4 w-80 h-80 bg-amber-200 rounded-full mix-blend-multiply filter blur-3xl opacity-25" />

      {/* Static Artistic Twinkle Dots & Stars */}
      <div className="absolute top-10 left-12 w-2.5 h-2.5 bg-yellow-400 rounded-full animate-ping opacity-75" />
      <div className="absolute top-44 right-20 w-3 h-3 bg-pink-400 rounded-full opacity-60 animate-pulse" />
      <div className="absolute bottom-24 left-1/4 w-2.5 h-2.5 bg-blue-400 rounded-full opacity-60" />
      <div className="absolute top-1/2 right-1/4 w-2 h-2 bg-purple-400 rounded-full opacity-60" />
      <div className="absolute top-20 right-1/3 text-amber-500/50 text-sm select-none">⭐</div>
      <div className="absolute bottom-16 left-1/3 text-amber-500/50 text-sm select-none">⭐</div>
      <div className="absolute top-36 left-16 text-pink-400/60 text-lg select-none">✨</div>
      <div className="absolute bottom-36 right-16 text-purple-400/60 text-lg select-none">✨</div>

      {/* Subtle Artistic Corner Floating Balloon Silhouettes with Strings */}
      <div className="hidden lg:flex absolute bottom-6 right-8 gap-3 items-end opacity-70 z-0">
        <div className="relative w-9 h-12 bg-pink-400 rounded-full border border-white shadow-md flex items-center justify-center animate-float-slow">
          <div className="w-[1.5px] h-8 bg-white/70 absolute -bottom-7" />
        </div>
        <div className="relative w-9 h-12 bg-purple-400 rounded-full border border-white shadow-md flex items-center justify-center animate-float-medium" style={{ animationDelay: '0.6s' }}>
          <div className="w-[1.5px] h-8 bg-white/70 absolute -bottom-7" />
        </div>
        <div className="relative w-9 h-12 bg-blue-400 rounded-full border border-white shadow-md flex items-center justify-center animate-float-slow" style={{ animationDelay: '1.2s' }}>
          <div className="w-[1.5px] h-8 bg-white/70 absolute -bottom-7" />
        </div>
      </div>

      {/* Floating Emojis (Hearts, Sparkles, Balloons, Stars) */}
      <div className="absolute inset-0 pointer-events-auto">
        {items.map((item) => {
          if (poppedIds.has(item.id)) return null;

          return (
            <motion.div
              key={item.id}
              initial={{ y: '110vh', opacity: 0, scale: 0.8 }}
              animate={{
                y: '-15vh',
                opacity: [0, 0.9, 0.95, 0.9, 0],
                x: [0, 15, -15, 10, 0],
                rotate: [0, 8, -8, 6, 0],
                scale: [0.9, 1.05, 0.95, 1],
              }}
              transition={{
                duration: item.duration,
                repeat: Infinity,
                delay: item.delay,
                ease: 'easeInOut',
              }}
              style={{
                left: `${item.x}%`,
                fontSize: `${item.size}px`,
              }}
              className="absolute cursor-pointer select-none active:scale-125 hover:scale-135 transition-transform drop-shadow-sm filter"
              onClick={(e) => handlePop(e, item)}
              title="Click to pop!"
            >
              {item.emoji}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
