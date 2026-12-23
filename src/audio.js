import { instrumentIds } from './music.js';

const drumNotes = { hihat: [42, 44, 46], snare: [37, 38, 40] };

export class BandPlayer {
  constructor() {
    this.context = null;
    this.song = null;
    this.playing = false;
    this.offset = 0;
    this.volume = 0.7;
    this.muted = new Set();
    this.voices = new Set();
    this.gains = {};
    this.pulses = Object.fromEntries(instrumentIds.map((id) => [id, []]));
  }

  async unlock(autoplay = false) {
    if (!this.context) {
      const Context = globalThis.AudioContext || globalThis.webkitAudioContext;
      if (!Context) throw new Error('Ton navigateur ne prend pas en charge Web Audio. Essaie une version récente de Chrome, Firefox ou Safari.');
      this.context = new Context();
      const compressor = this.context.createDynamicsCompressor();
      compressor.threshold.value = -16;
      compressor.ratio.value = 4;
      this.master = this.context.createGain();
      this.master.gain.value = this.volume * 0.65;
      this.master.connect(compressor).connect(this.context.destination);
      instrumentIds.forEach((id, i) => {
        const gain = this.context.createGain();
        const pan = this.context.createStereoPanner();
        gain.gain.value = this.muted.has(id) ? 0 : 1;
        pan.pan.value = (i - (instrumentIds.length - 1) / 2) * 0.18;
        gain.connect(pan).connect(this.master);
        this.gains[id] = gain;
      });
      this.noise = this.context.createBuffer(1, this.context.sampleRate, this.context.sampleRate);
      const data = this.noise.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      this.waves = {};
      const harmonics = {
        sousaphone: [0, 1, 0.35, 0.18, 0.07, 0.03],
        tuba: [0, 1, 0.4, 0.22, 0.1, 0.04, 0.015],
        trumpet: [0, 1, 0.7, 0.5, 0.35, 0.22, 0.12, 0.06],
        trombone: [0, 1, 0.6, 0.32, 0.17, 0.08],
        saxophone: [0, 1, 0.45, 0.6, 0.2, 0.25, 0.08, 0.1],
      };
      for (const [id, partials] of Object.entries(harmonics)) this.waves[id] = this.context.createPeriodicWave(new Float32Array(partials.length), new Float32Array(partials));
    }
    if (autoplay && this.context.state !== 'running') return false;
    if (this.context.state !== 'running') await this.context.resume();
    return this.context.state === 'running';
  }

  setSong(song) {
    this.pause();
    this.song = song;
    this.offset = 0;
  }

  async play(autoplay = false) {
    if (this.playing || !this.song) return this.playing;
    if (!await this.unlock(autoplay)) return false;
    this.anchor = this.context.currentTime + 0.025 - this.offset;
    this.cycle = 0;
    this.next = this.song.notes.findIndex((note) => note.time >= this.offset);
    if (this.next < 0) { this.next = 0; this.cycle = 1; }
    this.playing = true;
    // Resume sustained notes when seeking into the middle of a phrase.
    for (const note of this.song.notes) {
      if (note.time < this.offset && note.time + note.duration > this.offset && note.instrument !== 'drums') {
        this.sound({ ...note, duration: note.time + note.duration - this.offset }, this.context.currentTime + 0.025);
      }
    }
    this.schedule();
    this.timer = setInterval(() => this.schedule(), 25);
    return true;
  }

  get position() {
    if (!this.playing) return this.offset;
    return Math.max(0, this.context.currentTime - this.anchor) % this.song.duration;
  }

  pause() {
    if (this.playing) this.offset = this.position;
    this.playing = false;
    clearInterval(this.timer);
    if (this.context) {
      for (const voice of this.voices) {
        voice.envelope.gain.cancelScheduledValues(this.context.currentTime);
        voice.envelope.gain.setTargetAtTime(0, this.context.currentTime, 0.008);
        voice.sources.forEach((source) => source.stop(this.context.currentTime + 0.035));
      }
    }
    instrumentIds.forEach((id) => { this.pulses[id] = []; });
  }

  async seek(seconds) {
    const resume = this.playing;
    this.pause();
    this.offset = Math.max(0, Math.min(seconds, this.song.duration - 0.001));
    if (resume) await this.play();
  }

  setMuted(id, muted) {
    muted ? this.muted.add(id) : this.muted.delete(id);
    if (this.gains[id]) this.gains[id].gain.setTargetAtTime(muted ? 0 : 1, this.context.currentTime, 0.012);
  }

  setVolume(volume) {
    this.volume = Math.max(0, Math.min(1, volume));
    if (this.master) this.master.gain.setTargetAtTime(this.volume * 0.65, this.context.currentTime, 0.015);
  }

  isSounding(id) {
    if (!this.playing || this.muted.has(id)) return false;
    const now = this.context.currentTime;
    this.pulses[id] = this.pulses[id].filter((pulse) => pulse.end > now);
    return this.pulses[id].some((pulse) => pulse.start <= now);
  }

  drumStrike(part) {
    if (!this.playing || this.muted.has('drums')) return 0;
    const now = this.context.currentTime;
    const pulse = this.pulses.drums.findLast((pulse) => pulse.start <= now && drumNotes[part].includes(pulse.midi));
    return pulse ? Math.max(0, 1 - (now - pulse.start) / 0.12) : 0;
  }

  schedule() {
    const { notes, duration } = this.song;
    if (!notes.length) return;
    const now = this.context.currentTime;
    // Skip missed cycles after a browser has throttled a background tab.
    const currentCycle = Math.max(0, Math.floor((now - this.anchor) / duration));
    if (this.cycle < currentCycle) { this.cycle = currentCycle; this.next = 0; }
    while (true) {
      const note = notes[this.next];
      const when = this.anchor + this.cycle * duration + note.time;
      if (when > now + 0.15) break;
      if (when >= now - 0.04) this.sound(note, Math.max(now, when));
      if (++this.next === notes.length) { this.next = 0; this.cycle++; }
    }
  }

  sound(note, when) {
    // Bound polyphony for unusually dense imported arrangements.
    if (this.voices.size >= 128) return;
    const ctx = this.context;
    const envelope = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.Q.value = 0.6;
    filter.connect(envelope).connect(this.gains[note.instrument]);
    const sources = [];
    let length = note.duration;
    const bass = note.instrument === 'sousaphone' || note.instrument === 'tuba';
    const level = note.velocity * (bass ? 0.24 : 0.13);
    const oscillator = (type, frequency) => {
      const source = ctx.createOscillator();
      source.type = type;
      source.frequency.setValueAtTime(frequency, when);
      source.connect(filter);
      sources.push(source);
      return source;
    };
    if (note.instrument === 'drums') {
      const kick = note.midi === 35 || note.midi === 36;
      const snare = [37, 38, 39, 40].includes(note.midi);
      const tom = [41, 43, 45, 47, 48, 50].includes(note.midi);
      length = kick ? 0.25 : snare ? 0.17 : tom ? 0.23 : note.midi === 46 || note.midi >= 49 ? 0.32 : 0.07;
      if (kick || tom) {
        const source = oscillator('sine', kick ? 135 : 100 + (note.midi - 40) * 20);
        source.frequency.exponentialRampToValueAtTime(kick ? 42 : 75, when + length);
        filter.frequency.value = 1200;
      } else {
        const source = ctx.createBufferSource();
        source.buffer = this.noise;
        source.connect(filter);
        sources.push(source);
        filter.type = 'highpass';
        filter.frequency.value = snare ? 1400 : 7000;
        if (snare) oscillator('triangle', 175);
      }
      envelope.gain.setValueAtTime(0.001, when);
      envelope.gain.linearRampToValueAtTime(note.velocity * (kick ? 0.5 : snare ? 0.28 : 0.14), when + 0.003);
      envelope.gain.exponentialRampToValueAtTime(0.001, when + length);
    } else {
      const frequency = 440 * 2 ** ((note.midi - 69) / 12);
      const source = oscillator('sine', frequency);
      source.setPeriodicWave(this.waves[note.instrument]);
      source.frequency.setValueAtTime(frequency * 0.985, when);
      source.frequency.exponentialRampToValueAtTime(frequency, when + 0.025);
      filter.frequency.setValueAtTime(Math.min(14000, frequency * (bass ? 5 : 9)), when);
      filter.frequency.exponentialRampToValueAtTime(Math.min(12000, frequency * 3.5), when + Math.max(0.03, length));
      const attack = Math.min(0.035, length * 0.25);
      envelope.gain.setValueAtTime(0, when);
      envelope.gain.linearRampToValueAtTime(level, when + attack);
      envelope.gain.setValueAtTime(level * 0.8, when + Math.max(attack, length - 0.025));
      envelope.gain.exponentialRampToValueAtTime(0.001, when + length + 0.06);
      length += 0.07;
    }
    const voice = { sources, envelope };
    this.voices.add(voice);
    const pulses = this.pulses[note.instrument];
    this.pulses[note.instrument] = pulses.filter((pulse) => pulse.end > ctx.currentTime);
    this.pulses[note.instrument].push({ start: when, end: when + Math.max(0.12, length), midi: note.midi });
    sources.forEach((source) => { source.start(when); source.stop(when + length + 0.01); });
    sources[0].onended = () => {
      this.voices.delete(voice);
      sources.forEach((source) => source.disconnect());
      filter.disconnect();
      envelope.disconnect();
    };
  }
}
