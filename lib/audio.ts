// Web Audio API helper for zero-dependency cheerful sound effects and birthday music

let audioCtx: AudioContext | null = null;
let isMuted = false;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export function toggleAudioMute(): boolean {
  isMuted = !isMuted;
  return isMuted;
}

export function getIsMuted(): boolean {
  return isMuted;
}

// Gentle pop sound for clicks and taps
export function playPopSound() {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(440, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.08);

  gain.gain.setValueAtTime(0.2, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start();
  osc.stop(ctx.currentTime + 0.08);
}

// Catch cake score chime
export function playChimeSound(streak = 1) {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const baseFreq = 523.25; // C5
  const freq = baseFreq * Math.pow(1.059463, (streak % 8) * 2);

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freq, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(freq * 1.5, ctx.currentTime + 0.15);

  gain.gain.setValueAtTime(0.25, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start();
  osc.stop(ctx.currentTime + 0.2);
}

// Balloon pop sound
export function playBalloonPopSound() {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  // Noise burst + low thump
  const bufferSize = ctx.sampleRate * 0.05;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = 1000;

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.3, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  noise.start();
}

// Ta-da celebratory fan fare
export function playFanfare() {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const notes = [
    { freq: 523.25, time: 0, dur: 0.12 }, // C5
    { freq: 659.25, time: 0.14, dur: 0.12 }, // E5
    { freq: 783.99, time: 0.28, dur: 0.12 }, // G5
    { freq: 1046.5, time: 0.42, dur: 0.4 }, // C6
  ];

  notes.forEach(({ freq, time, dur }) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, ctx.currentTime + time);

    gain.gain.setValueAtTime(0.25, ctx.currentTime + time);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + time + dur);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(ctx.currentTime + time);
    osc.stop(ctx.currentTime + time + dur);
  });
}

// Gentle music-box Happy Birthday melody player
let birthdayMelodyInterval: NodeJS.Timeout | null = null;
let isMelodyPlaying = false;
let shouldLoopMelody = false;
export function isSongPlaying(): boolean {
  return isMelodyPlaying;
}

export function stopBirthdayMelody() {
  if (birthdayMelodyInterval) {
    clearInterval(birthdayMelodyInterval);
    birthdayMelodyInterval = null;
  }
  isMelodyPlaying = false;
  shouldLoopMelody = false;   // ADD THIS LINE

}

export function playBirthdayMelody(onEnd?: () => void) {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  stopBirthdayMelody();
  isMelodyPlaying = true;
  shouldLoopMelody = true;   // ADD THIS LINE

  // Happy Birthday notes: [freq (Hz), duration (sec), gap (sec)]
  // C4, C4, D4, C4, F4, E4
  // C4, C4, D4, C4, G4, F4
  // C4, C4, C5, A4, F4, E4, D4
  // Bb4, Bb4, A4, F4, G4, F4
  const melody = [
    { note: 261.63, dur: 0.35 },
    { note: 261.63, dur: 0.35 },
    { note: 293.66, dur: 0.7 },
    { note: 261.63, dur: 0.7 },
    { note: 349.23, dur: 0.7 },
    { note: 329.63, dur: 1.2 },

    { note: 261.63, dur: 0.35 },
    { note: 261.63, dur: 0.35 },
    { note: 293.66, dur: 0.7 },
    { note: 261.63, dur: 0.7 },
    { note: 392.0, dur: 0.7 },
    { note: 349.23, dur: 1.2 },

    { note: 261.63, dur: 0.35 },
    { note: 261.63, dur: 0.35 },
    { note: 523.25, dur: 0.7 },
    { note: 440.0, dur: 0.7 },
    { note: 349.23, dur: 0.7 },
    { note: 329.63, dur: 0.7 },
    { note: 293.66, dur: 1.2 },

    { note: 466.16, dur: 0.35 },
    { note: 466.16, dur: 0.35 },
    { note: 440.0, dur: 0.7 },
    { note: 349.23, dur: 0.7 },
    { note: 392.0, dur: 0.7 },
    { note: 349.23, dur: 1.5 },
  ];

  let noteIndex = 0;
 const playNextNote = () => {
    // ↓↓↓ ONLY THIS PART CHANGES ↓↓↓
    if (!isMelodyPlaying || isMuted) {
      stopBirthdayMelody();
      if (onEnd) onEnd();
      return;
    }

    if (noteIndex >= melody.length) {
      if (shouldLoopMelody) {
        noteIndex = 0;
      } else {
        stopBirthdayMelody();
        if (onEnd) onEnd();
        return;
      }
    }
    // ↑↑↑ ONLY THIS PART CHANGES ↑↑↑

    // ↓↓↓ EVERYTHING BELOW STAYS EXACTLY THE SAME, DON'T TOUCH ↓↓↓
    const { note, dur } = melody[noteIndex];
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    // Sweet music-box bell tone
    osc.type = 'sine';
    osc.frequency.setValueAtTime(note, ctx.currentTime);

    // Warm harmonics
    gain.gain.setValueAtTime(0.18, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + dur);

    noteIndex++;
    const nextDelay = dur * 1000 * 0.95;
    birthdayMelodyInterval = setTimeout(playNextNote, nextDelay);
  };

  playNextNote();
}
