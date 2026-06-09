let audioContext: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioContext) {
    audioContext = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
  }
  if (audioContext.state === 'suspended') {
    audioContext.resume();
  }
  return audioContext;
}

function createNoiseBuffer(ctx: AudioContext, duration: number, type: 'white' | 'pink' | 'brown' = 'white'): AudioBuffer {
  const bufferSize = ctx.sampleRate * duration;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const output = buffer.getChannelData(0);

  if (type === 'white') {
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }
  } else if (type === 'pink') {
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      output[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
      output[i] *= 0.11;
      b6 = white * 0.115926;
    }
  } else {
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      output[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = output[i];
      output[i] *= 3.5;
    }
  }
  return buffer;
}

export function playKeySound(): void {
  const ctx = getAudioContext();
  const now = ctx.currentTime;
  const freq = 800 + Math.random() * 600;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'square';
  osc.frequency.setValueAtTime(freq, now);
  osc.frequency.exponentialRampToValueAtTime(freq * 0.3, now + 0.03);

  gain.gain.setValueAtTime(0.15, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

  const noiseBuf = createNoiseBuffer(ctx, 0.02, 'white');
  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuf;
  const noiseGain = ctx.createGain();
  const noiseFilter = ctx.createBiquadFilter();
  noiseFilter.type = 'bandpass';
  noiseFilter.frequency.value = 2000;
  noiseFilter.Q.value = 1;
  noiseGain.gain.setValueAtTime(0.12, now);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.025);

  osc.connect(gain).connect(ctx.destination);
  noise.connect(noiseFilter).connect(noiseGain).connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.06);
  noise.start(now);
  noise.stop(now + 0.03);
}

export function playReturnSound(): void {
  const ctx = getAudioContext();
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(150, now);
  osc.frequency.linearRampToValueAtTime(80, now + 0.15);

  gain.gain.setValueAtTime(0.12, now);
  gain.gain.linearRampToValueAtTime(0.001, now + 0.2);

  const noiseBuf = createNoiseBuffer(ctx, 0.25, 'brown');
  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuf;
  const noiseGain = ctx.createGain();
  const noiseFilter = ctx.createBiquadFilter();
  noiseFilter.type = 'lowpass';
  noiseFilter.frequency.value = 800;
  noiseGain.gain.setValueAtTime(0.15, now);
  noiseGain.gain.linearRampToValueAtTime(0.001, now + 0.25);

  const clickOsc = ctx.createOscillator();
  const clickGain = ctx.createGain();
  clickOsc.type = 'square';
  clickOsc.frequency.setValueAtTime(600, now + 0.22);
  clickGain.gain.setValueAtTime(0.1, now + 0.22);
  clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

  osc.connect(gain).connect(ctx.destination);
  noise.connect(noiseFilter).connect(noiseGain).connect(ctx.destination);
  clickOsc.connect(clickGain).connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.2);
  noise.start(now);
  noise.stop(now + 0.25);
  clickOsc.start(now + 0.22);
  clickOsc.stop(now + 0.3);
}

export function playFeedSound(): void {
  const ctx = getAudioContext();
  const now = ctx.currentTime;

  const noiseBuf = createNoiseBuffer(ctx, 0.35, 'brown');
  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuf;
  const noiseGain = ctx.createGain();
  const noiseFilter = ctx.createBiquadFilter();
  noiseFilter.type = 'bandpass';
  noiseFilter.frequency.setValueAtTime(400, now);
  noiseFilter.frequency.linearRampToValueAtTime(600, now + 0.3);
  noiseFilter.Q.value = 2;

  noiseGain.gain.setValueAtTime(0, now);
  noiseGain.gain.linearRampToValueAtTime(0.1, now + 0.05);
  noiseGain.gain.linearRampToValueAtTime(0.08, now + 0.25);
  noiseGain.gain.linearRampToValueAtTime(0.001, now + 0.35);

  noise.connect(noiseFilter).connect(noiseGain).connect(ctx.destination);
  noise.start(now);
  noise.stop(now + 0.35);
}

export function playPageTurnSound(): void {
  const ctx = getAudioContext();
  const now = ctx.currentTime;

  const noiseBuf = createNoiseBuffer(ctx, 0.7, 'pink');
  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuf;
  const noiseGain = ctx.createGain();
  const noiseFilter = ctx.createBiquadFilter();
  noiseFilter.type = 'highpass';
  noiseFilter.frequency.value = 1500;

  noiseGain.gain.setValueAtTime(0, now);
  noiseGain.gain.linearRampToValueAtTime(0.12, now + 0.1);
  noiseGain.gain.linearRampToValueAtTime(0.08, now + 0.4);
  noiseGain.gain.linearRampToValueAtTime(0.001, now + 0.7);

  noise.connect(noiseFilter).connect(noiseGain).connect(ctx.destination);
  noise.start(now);
  noise.stop(now + 0.7);
}

export function useTypewriterSounds() {
  return {
    playKeySound,
    playReturnSound,
    playFeedSound,
    playPageTurnSound,
  };
}
