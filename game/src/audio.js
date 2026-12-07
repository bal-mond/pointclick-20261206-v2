// Small sounds, made with the WebAudio oscillator only — no audio files.
// A soft pluck on click, a brighter chime on pickup, a low bell for the
// ferry bell, and a little rising arpeggio when the ferry sails. Sound starts
// only after the player's first click, so it never autoplays.
let audioContext = null;

function context() {
  if (!audioContext) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    audioContext = new AudioContextClass();
  }
  if (audioContext.state === 'suspended') audioContext.resume();
  return audioContext;
}

// One oscillator note: frequency, seconds, shape and volume.
function note(frequency, seconds, type, volume, when = 0) {
  const ctx = context();
  if (!ctx) return;
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = type;
  oscillator.frequency.value = frequency;
  const start = ctx.currentTime + when;
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(volume, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + seconds);
  oscillator.connect(gain);
  gain.connect(ctx.destination);
  oscillator.start(start);
  oscillator.stop(start + seconds + 0.05);
}

// Play the sound for a game event. Unknown names are silent.
export function playSound(name) {
  try {
    switch (name) {
      case 'click':
        note(660, 0.08, 'sine', 0.08);
        break;
      case 'talk':
        note(392, 0.12, 'sine', 0.08);
        note(523, 0.12, 'sine', 0.06, 0.09);
        break;
      case 'pickup':
        note(523, 0.1, 'triangle', 0.1);
        note(784, 0.16, 'triangle', 0.1, 0.08);
        break;
      case 'unlock':
        note(330, 0.1, 'triangle', 0.1);
        note(440, 0.1, 'triangle', 0.1, 0.08);
        note(660, 0.2, 'triangle', 0.1, 0.16);
        break;
      case 'light':
        note(880, 0.25, 'sine', 0.08);
        note(1174, 0.3, 'sine', 0.06, 0.1);
        break;
      case 'bell':
        note(1046, 0.9, 'sine', 0.12);
        note(1568, 0.7, 'sine', 0.05, 0.02);
        break;
      case 'win':
        [523, 659, 784, 1046].forEach((freq, i) => note(freq, 0.3, 'triangle', 0.09, i * 0.12));
        break;
      default:
        break;
    }
  } catch {
    // Sound is garnish: a browser without audio still plays the game.
  }
}
