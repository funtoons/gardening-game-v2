// Tiny garden sounds, synthesised on the spot: no audio files to load.
let ctx = null;

const NOTES = {
  plant: [523, 659], water: [392, 330, 262], harvest: [659, 784, 1047],
  coin: [988, 1319], compost: [262, 330], spray: [880, 740],
  inspect: [587], day: [440, 554, 659, 880], error: [220, 185],
};

export function playSound(kind) {
  try {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    const notes = NOTES[kind] || NOTES.inspect;
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = kind === 'water' ? 'sine' : 'triangle';
      osc.frequency.value = freq;
      const at = ctx.currentTime + i * 0.09;
      gain.gain.setValueAtTime(0.12, at);
      gain.gain.exponentialRampToValueAtTime(0.001, at + 0.22);
      osc.connect(gain).connect(ctx.destination);
      osc.start(at);
      osc.stop(at + 0.24);
    });
  } catch (err) {
    // A silent garden is still a garden.
  }
}
