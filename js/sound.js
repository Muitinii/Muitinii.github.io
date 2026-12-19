const AudioEngine = window.AudioContext || window.webkitAudioContext;

export function instrumentAudio(panel) {
  let context;
  let output;
  let voice;
  const sources = new Set();

  function activate() {
    try {
      if (!context || context.state === 'closed') {
        context = new AudioEngine({ latencyHint: 'interactive' });
        output = context.createGain();
        output.gain.value = 0.18;
        output.connect(context.destination);
      }
      if (context.state !== 'running') context.resume().catch(unavailable);
      return true;
    } catch {
      unavailable();
      return false;
    }
  }

  function unavailable() {
    panel.querySelector('.audio-error').hidden = false;
  }

  function tone(frequency, start, type, level, duration) {
    const oscillator = context.createOscillator();
    const envelope = context.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    oscillator.connect(envelope);
    envelope.connect(output);
    envelope.gain.setValueAtTime(0, start);
    envelope.gain.linearRampToValueAtTime(level, start + 0.009);
    envelope.gain.setTargetAtTime(level * 0.58, start + 0.011, 0.085);
    oscillator.start(start);
    const stop = (at) => {
      envelope.gain.cancelScheduledValues(at);
      envelope.gain.setTargetAtTime(0, at, 0.026);
      oscillator.stop(at + 0.16);
    };
    const source = { oscillator, stop };
    sources.add(source);
    oscillator.onended = () => {
      oscillator.disconnect();
      envelope.disconnect();
      sources.delete(source);
    };
    if (duration) stop(start + duration);
    return source;
  }

  function release() {
    if (!voice) return;
    for (const note of voice) note.stop(context.currentTime);
    voice = null;
  }

  function play(frequency) {
    if (!activate()) return;
    release();
    const now = context.currentTime;
    voice = [
      tone(frequency, now, 'triangle', 0.8),
      tone(frequency * 2, now, 'sine', 0.17),
      tone(frequency * 3, now, 'sine', 0.08),
    ];
  }

  function tune(frequency) {
    voice?.forEach(({ oscillator }, i) => {
      oscillator.frequency.setTargetAtTime(frequency * (i + 1), context.currentTime, 0.012);
    });
  }

  function silence() {
    voice = null;
    if (!context) return;
    for (const { stop } of sources) stop(context.currentTime);
  }

  function testSpeaker() {
    if (!activate()) return;
    silence();
    const start = context.currentTime;
    const notes = [196, 293.66, 392, 493.88, 587.33, 392];
    notes.forEach((hz, i) => {
      const time = start + i * 0.16;
      const length = i === notes.length - 1 ? 0.45 : 0.124;
      tone(hz, time, 'square', 0.32, length);
      tone(hz / 2, time, 'sine', 0.48, length);
    });
  }

  function close() {
    silence();
    if (context && context.state !== 'closed') context.close().catch(() => {});
    context = null;
    sources.clear();
  }
  return { activate, play, release, tune, testSpeaker, silence, close };
}
