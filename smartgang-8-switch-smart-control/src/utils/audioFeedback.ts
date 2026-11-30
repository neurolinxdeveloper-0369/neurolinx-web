/**
 * Procedural Web Audio API sound generator for tactile smart relay switch clicks.
 * Zero external audio files or network requests.
 */

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playSwitchClickSound(isTurningOn: boolean, enabled: boolean = true) {
  if (!enabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // 1. Transient snap (mechanical micro-switch contact)
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(isTurningOn ? 2800 : 2100, now);
    filter.Q.setValueAtTime(4.0, now);

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(isTurningOn ? 320 : 240, now);
    osc.frequency.exponentialRampToValueAtTime(80, now + 0.035);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.35, now + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.045);

    // 2. Secondary metallic relay armature ping
    const relayOsc = ctx.createOscillator();
    const relayGain = ctx.createGain();

    relayOsc.type = 'sine';
    relayOsc.frequency.setValueAtTime(isTurningOn ? 1800 : 1400, now + 0.008);
    relayOsc.frequency.exponentialRampToValueAtTime(600, now + 0.03);

    relayGain.gain.setValueAtTime(0.001, now);
    relayGain.gain.setValueAtTime(0.001, now + 0.007);
    relayGain.gain.linearRampToValueAtTime(0.12, now + 0.012);
    relayGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);

    relayOsc.connect(relayGain);
    relayGain.connect(ctx.destination);

    relayOsc.start(now + 0.007);
    relayOsc.stop(now + 0.055);
  } catch {
    // Audio context may be blocked by autoplay policies until user gesture
  }
}
