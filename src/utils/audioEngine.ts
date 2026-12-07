// Pure Web Audio API sound effects + Web Speech API + Speech Recognition (en-US)

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function playTone(
  freq: number,
  startTimeOffset: number,
  duration: number,
  type: OscillatorType = 'sine',
  gainPeak = 0.18,
  endFreq?: number
) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + startTimeOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
  }

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(gainPeak, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playCorrectSound() {
  // Cheerful ascending major chime: C5 - E5 - G5 - C6
  playTone(523.25, 0, 0.14, 'triangle', 0.22);
  playTone(659.25, 0.09, 0.14, 'triangle', 0.22);
  playTone(783.99, 0.18, 0.16, 'triangle', 0.24);
  playTone(1046.5, 0.27, 0.28, 'sine', 0.26);
}

export function playWrongSound() {
  // Gentle descending "Oooop... Try again" tone
  playTone(360, 0, 0.18, 'sine', 0.2, 260);
  playTone(250, 0.19, 0.28, 'sine', 0.18, 175);
}

export function playCameraClickSound() {
  const ctx = getAudioContext();
  if (!ctx) return;
  // Crisp shutter click using short filtered white noise + mechanical snap
  const bufferSize = ctx.sampleRate * 0.06;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
  }
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = 2400;

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.45, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  noise.start();

  playTone(1400, 0.05, 0.05, 'triangle', 0.12, 900);
}

export function playMunchSound() {
  // Playful "Yummy!" double chomp
  playTone(280, 0, 0.1, 'triangle', 0.24, 420);
  playTone(320, 0.13, 0.1, 'triangle', 0.24, 520);
  playTone(580, 0.26, 0.18, 'sine', 0.2, 740);
}

export function playBoingSound() {
  // Elastic spring hop
  playTone(240, 0, 0.26, 'sine', 0.26, 680);
  playTone(480, 0.06, 0.2, 'triangle', 0.12, 860);
}

export function playTrophyFanfare() {
  // Bright celebration arpeggio
  const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
  const offsets = [0, 0.1, 0.2, 0.3, 0.44, 0.56];
  const durations = [0.12, 0.12, 0.12, 0.16, 0.12, 0.42];
  notes.forEach((n, idx) => {
    playTone(n, offsets[idx], durations[idx], idx % 2 === 0 ? 'triangle' : 'sine', 0.24);
  });
}

// Pure Web Audio Karaoke Sequencer (zero external mp3 files)
const SONG_MELODIES: Record<string, number[]> = {
  // Unit 1 melodies
  unit1_song_1: [523.25, 523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25],
  unit1_song_2: [659.25, 783.99, 880.0, 783.99, 659.25, 587.33, 523.25, 659.25],
  // Unit 2 cheerful food melodies
  unit2_song_1: [587.33, 659.25, 783.99, 880.0, 783.99, 659.25, 587.33, 523.25],
  unit2_song_2: [523.25, 659.25, 587.33, 783.99, 659.25, 523.25, 587.33, 659.25],
  // Unit 3 lively body movement melodies
  unit3_song_1: [523.25, 659.25, 783.99, 1046.5, 783.99, 659.25, 587.33, 523.25],
  unit3_song_2: [659.25, 659.25, 783.99, 880.0, 783.99, 659.25, 783.99, 523.25],
  // Unit 4 warm home & family melodies
  unit4_song_1: [523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 659.25, 523.25],
  unit4_song_2: [659.25, 587.33, 523.25, 587.33, 659.25, 783.99, 659.25, 523.25],
  // Unit 5 playful farm melodies
  unit5_song_1: [587.33, 587.33, 659.25, 783.99, 880.0, 783.99, 659.25, 587.33],
  unit5_song_2: [523.25, 659.25, 783.99, 659.25, 587.33, 659.25, 783.99, 523.25],
  // Unit 6 cheerful clothes & weather melodies
  unit6_song_1: [523.25, 659.25, 783.99, 1046.5, 880.0, 783.99, 659.25, 523.25],
  unit6_song_2: [587.33, 659.25, 783.99, 659.25, 880.0, 783.99, 659.25, 523.25],
  // Unit 7 gentle garden & planting melodies
  unit7_song_1: [523.25, 587.33, 659.25, 783.99, 880.0, 783.99, 659.25, 523.25],
  unit7_song_2: [659.25, 659.25, 783.99, 659.25, 587.33, 659.25, 523.25, 587.33],
  // Unit 8 lively town & house melodies
  unit8_song_1: [523.25, 659.25, 783.99, 659.25, 880.0, 783.99, 659.25, 523.25],
  unit8_song_2: [587.33, 659.25, 783.99, 1046.5, 880.0, 783.99, 659.25, 587.33],
};

export class KaraokeBeatPlayer {
  private timer: number | null = null;
  private step = 0;

  start(melodyKey: string, bpm: number) {
    this.stop();
    const stepMs = Math.round((60 / bpm / 2) * 1000);
    const melody = SONG_MELODIES[melodyKey] || SONG_MELODIES.unit1_song_1;
    this.step = 0;

    const tick = () => {
      const note = melody[this.step % melody.length];
      // Soft marimba-like backing note
      playTone(note, 0, 0.16, 'sine', 0.08);
      // Soft bass beat on even steps
      if (this.step % 2 === 0) {
        playTone(note / 2, 0, 0.12, 'triangle', 0.06);
      }
      this.step += 1;
    };

    tick();
    this.timer = window.setInterval(tick, stepMs);
  }

  stop() {
    if (this.timer !== null) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }
}

// Web Speech API (Native-like English Pronunciation)
const PRAISE_PHRASES = [
  'Well done!',
  'WOW!',
  'So good!',
  'Nice job!',
  'Awesome! Love it!',
  'Good job!',
];

let praiseIndex = 0;

export function getNextPraiseLabel(): string {
  const phrase = PRAISE_PHRASES[praiseIndex % PRAISE_PHRASES.length];
  praiseIndex += 1;
  return phrase;
}

export function stopSpeaking() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function speakText(
  text: string,
  options?: { rate?: number; pitch?: number; onEnd?: () => void; interrupt?: boolean }
) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    options?.onEnd?.();
    return;
  }

  const synth = window.speechSynthesis;
  if (options?.interrupt !== false) {
    synth.cancel();
  }

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = options?.rate ?? 0.92;
  utterance.pitch = options?.pitch ?? 1.05;

  const voices = synth.getVoices();
  const preferred =
    voices.find((v) => v.lang === 'en-US' && /google|samantha|natural|aria|jenny/i.test(v.name)) ||
    voices.find((v) => v.lang.startsWith('en-US')) ||
    voices.find((v) => v.lang.startsWith('en'));

  if (preferred) {
    utterance.voice = preferred;
  }

  if (options?.onEnd) {
    utterance.onend = () => options.onEnd?.();
    utterance.onerror = () => options.onEnd?.();
  }

  synth.speak(utterance);
}

export function speakPraiseWithLabel(customText?: string): string {
  const label = customText || getNextPraiseLabel();
  speakText(label, { rate: 1.0, pitch: 1.12 });
  return label;
}

export function speakTryAgain() {
  speakText('Oops! Try again!', { rate: 0.95, pitch: 0.95 });
}

// Speech Recognition configured strictly as requested:
// recognition.lang = 'en-US' and recognition.interimResults = false
export interface SpeechResult {
  transcript: string;
  confidence: number;
}

interface BrowserSpeechRecognitionEvent {
  results: {
    [index: number]: {
      [index: number]: {
        transcript: string;
        confidence: number;
      };
    };
  };
}

interface BrowserSpeechRecognition {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((event: BrowserSpeechRecognitionEvent) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
}

export function isSpeechRecognitionSupported(): boolean {
  if (typeof window === 'undefined') return false;
  const w = window as unknown as {
    SpeechRecognition?: unknown;
    webkitSpeechRecognition?: unknown;
  };
  return Boolean(w.SpeechRecognition || w.webkitSpeechRecognition);
}

export function startEnglishSpeechRecognition(callbacks: {
  onResult: (res: SpeechResult) => void;
  onError: (err: string) => void;
  onEnd: () => void;
}): (() => void) | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: new () => BrowserSpeechRecognition;
    webkitSpeechRecognition?: new () => BrowserSpeechRecognition;
  };
  const Rec = w.SpeechRecognition || w.webkitSpeechRecognition;
  if (!Rec) {
    callbacks.onError('Speech recognition is not supported in this browser.');
    return null;
  }

  const recognition = new Rec();
  recognition.lang = 'en-US';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.onresult = (event) => {
    const first = event.results?.[0]?.[0];
    if (first) {
      callbacks.onResult({
        transcript: first.transcript,
        confidence: first.confidence ?? 1,
      });
    }
  };

  recognition.onerror = (event) => {
    callbacks.onError(event.error || 'Microphone error');
  };

  recognition.onend = () => {
    callbacks.onEnd();
  };

  try {
    recognition.start();
    return () => {
      try {
        recognition.stop();
      } catch {
        // ignore stop errors
      }
    };
  } catch (err) {
    callbacks.onError(err instanceof Error ? err.message : 'Unable to start microphone');
    return null;
  }
}

export function calculateSpeechMatch(spoken: string, target: string): number {
  const normalize = (s: string) =>
    s
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter(Boolean);

  const spokenWords = normalize(spoken);
  const targetWords = normalize(target);
  if (targetWords.length === 0) return 0;

  let matches = 0;
  const spokenSet = new Set(spokenWords);
  targetWords.forEach((word) => {
    if (spokenSet.has(word)) matches += 1;
  });

  return Math.round((matches / targetWords.length) * 100);
}
