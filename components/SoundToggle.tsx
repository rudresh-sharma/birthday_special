'use client';

import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { toggleAudioMute, getIsMuted, playPopSound } from '@/lib/audio';

export default function SoundToggle() {
  const [muted, setMuted] = useState(getIsMuted());

  const handleToggle = () => {
    const isNowMuted = toggleAudioMute();
    setMuted(isNowMuted);
    if (!isNowMuted) {
      playPopSound();
    }
  };

  return (
    <button
      id="sound-toggle-button"
      onClick={handleToggle}
      className="fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 hover:bg-white/90 text-purple-700 border border-white/80 shadow-md hover:shadow-lg backdrop-blur-md transition-all duration-200 hover:scale-105 active:scale-95 text-xs font-semibold cursor-pointer"
      aria-label={muted ? 'Unmute audio effects' : 'Mute audio effects'}
    >
      {muted ? (
        <>
          <VolumeX className="w-4 h-4 text-slate-400" />
          <span className="hidden sm:inline text-slate-500 font-medium">Sound Off</span>
        </>
      ) : (
        <>
          <Volume2 className="w-4 h-4 text-purple-600 animate-pulse" />
          <span className="hidden sm:inline text-purple-800 font-bold">Sound On</span>
        </>
      )}
    </button>
  );
}
