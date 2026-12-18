let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as {webkitAudioContext?: typeof AudioContext}).webkitAudioContext;
    if (!AudioCtx) return null;
    audioCtx = new AudioCtx();
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  frequency: number,
  durationMs: number,
  type: OscillatorType = 'sine',
  gainPeak = 0.08,
  delaySec = 0,
  endFrequency?: number,
): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, now);
    if (endFrequency !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(endFrequency, now + durationMs / 1000);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationMs / 1000);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + durationMs / 1000 + 0.02);
  } catch {
    // Ignore audio context errors
  }
}

export function playFlipSound(enabled: boolean): void {
  if (!enabled) return;
  // Soft tactile card flip pop
  playTone(340, 65, 'sine', 0.055, 0, 560);
}

export function playMatchSound(enabled: boolean): void {
  if (!enabled) return;
  // Cheerful two-note harmonic chime
  playTone(659.25, 130, 'triangle', 0.07, 0);
  playTone(987.77, 210, 'sine', 0.085, 0.085);
}

export function playWinSound(enabled: boolean): void {
  if (!enabled) return;
  // Joyful rising victory arpeggio
  const notes = [
    {freq: 523.25, delay: 0, duration: 150},
    {freq: 659.25, delay: 0.09, duration: 150},
    {freq: 783.99, delay: 0.18, duration: 170},
    {freq: 1046.5, delay: 0.27, duration: 340},
  ];
  for (const note of notes) {
    playTone(note.freq, note.duration, 'triangle', 0.08, note.delay);
  }
}
