/* Procedural WebAudio SFX + 4 venue-specific adaptive South Indian soundtracks */
import type { VenueId } from "./types";

export type MusicMode = "off" | "lobby" | "shift";
export type MusicIntensity = "normal" | "rush" | "fever";

interface TrackDef {
  baseStepMs: number;
  leadWave: OscillatorType;
  leadVol: number;
  bassWave: OscillatorType;
  bassVol: number;
  lead: number[];
  harmony: number[];
  bass: number[];
  kick: number[];  // 1 = deep beat
  perc: number[];  // 1 = rim/tabla tap, 2 = snare/clap noise
}

const TRACKS: Record<"lobby" | VenueId, TrackDef> = {
  /* Gentle cozy morning pluck for Start Screen */
  lobby: {
    baseStepMs: 280,
    leadWave: "sine",
    leadVol: 0.018,
    bassWave: "sine",
    bassVol: 0.016,
    lead:    [392.0, 0, 440.0, 0, 523.25, 0, 440.0, 0, 392.0, 0, 329.63, 0, 293.66, 0, 329.63, 0],
    harmony: [0,     0, 0,     0, 329.63, 0, 0,     0, 0,     0, 261.63, 0, 0,      0, 0,      0],
    bass:    [130.81,0, 0,     0, 196.0,  0, 0,     0, 130.81,0, 0,      0, 146.83, 0, 196.0,  0],
    kick:    [1,     0, 0,     0, 0,      0, 0,     0, 1,     0, 0,      0, 0,      0, 0,      0],
    perc:    [0,     0, 0,     0, 1,      0, 0,     0, 0,     0, 0,      0, 1,      0, 0,      0],
  },

  /* 🏠 Namma Veedu: Warm morning Mohanam raga (C D E G A) marimba + mridangam */
  veedu: {
    baseStepMs: 230,
    leadWave: "triangle",
    leadVol: 0.025,
    bassWave: "sine",
    bassVol: 0.028,
    lead:    [523.25, 0, 587.33, 659.25, 783.99, 0, 659.25, 587.33, 523.25, 659.25, 880.0, 0, 783.99, 659.25, 587.33, 0],
    harmony: [329.63, 0, 0,      0,      523.25, 0, 0,      0,      392.0,  0,      523.25,0, 0,      0,      329.63, 0],
    bass:    [130.81, 0, 0,      0,      196.0,  0, 0,      0,      130.81, 0,      0,     0, 146.83, 0,      196.0,  0],
    kick:    [1,      0, 0,      0,      1,      0, 0,      0,      1,      0,      0,     0, 1,      0,      0,      0],
    perc:    [0,      0, 1,      0,      0,      0, 1,      1,      0,      0,      1,     0, 0,      1,      1,      0],
  },

  /* 🛺 Anna Street Cart: Punchy Tamil Kuthu / Gaana night-market beat! */
  cart: {
    baseStepMs: 192,
    leadWave: "sawtooth",
    leadVol: 0.014,
    bassWave: "triangle",
    bassVol: 0.032,
    // Catchy syncopated street-folk riff in D minor/Dorian flavor
    lead:    [587.33, 0, 587.33, 659.25, 698.46, 0, 659.25, 587.33, 523.25, 587.33, 0, 698.46, 783.99, 0, 659.25, 523.25],
    harmony: [293.66, 0, 0,      0,      349.23, 0, 0,      0,      261.63, 0,      0, 0,      392.0,  0, 0,      0],
    bass:    [146.83, 0, 146.83, 0,      174.61, 0, 146.83, 0,      130.81, 0,      130.81,0, 196.0,  0, 164.81, 0],
    // Syncopated dappankuthu kick!
    kick:    [1,      0, 0,      1,      0,      0, 1,      0,      1,      0,      0, 1,      0,      1, 0,      0],
    perc:    [0,      1, 2,      0,      2,      1, 0,      2,      0,      1,      2, 0,      2,      0, 2,      1],
  },

  /* 🍽️ Madurai Military Mess: Bouncy retro Tamil cinema funk groove */
  mess: {
    baseStepMs: 210,
    leadWave: "triangle",
    leadVol: 0.026,
    bassWave: "sawtooth",
    bassVol: 0.015,
    lead:    [440.0, 0, 523.25, 0, 659.25, 587.33, 523.25, 0, 493.88, 0, 587.33, 0, 783.99, 659.25, 587.33, 493.88],
    harmony: [261.63,0, 0,      0, 329.63, 0,      0,      0, 293.66, 0, 0,      0, 392.0,  0,      0,      0],
    // Walking funky bassline
    bass:    [110.0, 0, 130.81, 0, 146.83, 0,      164.81, 0, 123.47, 0, 146.83, 0, 196.0,  0,      164.81, 0],
    kick:    [1,     0, 0,      0, 1,      0,      0,      1, 1,      0, 0,      0, 1,      0,      1,      0],
    perc:    [0,     0, 2,      0, 0,      1,      2,      0, 0,      0, 2,      0, 0,      1,      2,      1],
  },

  /* 🏰 Grand Royal Hotel: Shimmering palace santoor / harp + silky tabla */
  hotel: {
    baseStepMs: 224,
    leadWave: "sine",
    leadVol: 0.027,
    bassWave: "sine",
    bassVol: 0.025,
    // Royal shimmering arpeggio
    lead:    [523.25, 659.25, 783.99, 1046.5, 987.77, 783.99, 659.25, 783.99, 587.33, 739.99, 880.0, 1174.66, 1046.5, 880.0, 783.99, 659.25],
    harmony: [261.63, 0,      392.0,  0,      329.63, 0,      392.0,  0,      293.66, 0,      440.0, 0,       392.0,  0,     329.63, 0],
    bass:    [130.81, 0,      0,      0,      164.81, 0,      0,      0,      146.83, 0,      0,     0,       196.0,  0,     0,      0],
    kick:    [1,      0,      0,      0,      0,      0,      1,      0,      1,      0,      0,     0,       0,      0,     1,      0],
    perc:    [0,      1,      0,      1,      1,      0,      0,      1,      0,      1,      0,     1,       1,      0,     2,      0],
  },
};

class KitchenAudio {
  private ctx: AudioContext | null = null;
  private sfxMuted = false;
  private musicMuted = false;
  private musicTimer: number | null = null;
  private beatStep = 0;
  private venue: VenueId = "veedu";
  private mode: MusicMode = "lobby";
  private intensity: MusicIntensity = "normal";
  private unlocked = false;
  private noiseBuffer: AudioBuffer | null = null;
  private bgSuspended = false;

  private ensureContext(): AudioContext | null {
    try {
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (!this.noiseBuffer) {
        const len = this.ctx.sampleRate;
        const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
        this.noiseBuffer = buf;
      }
      if (!this.bgSuspended && this.ctx.state === "suspended") void this.ctx.resume();
      return this.ctx;
    } catch {
      return null;
    }
  }

  suspendForBackground() {
    this.bgSuspended = true;
    this.stopMusicLoop();
    try {
      if (this.ctx && this.ctx.state === "running") void this.ctx.suspend();
    } catch {
      /* ignore */
    }
  }

  resumeFromBackground() {
    this.bgSuspended = false;
    try {
      if (this.ctx && this.ctx.state === "suspended") void this.ctx.resume();
    } catch {
      /* ignore */
    }
    if (!this.musicMuted && this.unlocked && this.mode !== "off" && this.musicTimer === null) {
      this.startMusicLoop();
    }
  }

  unlock() {
    this.unlocked = true;
    this.ensureContext();
    if (!this.musicMuted && this.mode !== "off" && this.musicTimer === null) {
      this.startMusicLoop();
    }
  }

  setSfxMuted(muted: boolean) {
    this.sfxMuted = muted;
  }

  setMusicMuted(muted: boolean) {
    this.musicMuted = muted;
    if (muted) {
      this.stopMusicLoop();
    } else if (this.mode !== "off" && this.unlocked) {
      this.startMusicLoop();
    }
  }

  setVenue(venue: VenueId) {
    this.venue = venue;
    // Reset step neatly so groove transitions feel intentional
    this.beatStep = 0;
  }

  setMusicMode(mode: MusicMode) {
    if (this.mode === mode) return;
    this.mode = mode;
    this.beatStep = 0;
    if (mode === "off") {
      this.stopMusicLoop();
    } else if (!this.musicMuted && this.unlocked) {
      this.startMusicLoop();
    }
  }

  setIntensity(intensity: MusicIntensity) {
    this.intensity = intensity;
  }

  /** Backward-compatible helpers */
  startMusic() {
    this.unlocked = true;
    this.setMusicMode("shift");
  }

  stopMusic() {
    this.setMusicMode("off");
  }

  private stopMusicLoop() {
    if (this.musicTimer !== null) {
      window.clearTimeout(this.musicTimer);
      this.musicTimer = null;
    }
  }

  private startMusicLoop() {
    this.stopMusicLoop();

    const tick = () => {
      if (this.mode === "off" || this.musicMuted) {
        this.musicTimer = null;
        return;
      }

      const track = this.mode === "lobby" ? TRACKS.lobby : TRACKS[this.venue];
      const ctx = this.ensureContext();

      if (ctx) {
        const i = this.beatStep % 16;
        const mFreq = track.lead[i];
        const hFreq = track.harmony[i];
        const bFreq = track.bass[i];
        const isRush = this.mode === "shift" && (this.intensity === "rush" || this.intensity === "fever");
        const isFever = this.mode === "shift" && this.intensity === "fever";

        if (mFreq > 0) {
          this.playNote(ctx, mFreq, track.baseStepMs / 1300, track.leadWave, track.leadVol);
          // Fever adds a joyful bright octave shimmer!
          if (isFever) {
            this.playNote(ctx, mFreq * 2, 0.11, "sine", track.leadVol * 0.45);
          }
        }
        if (hFreq > 0 && (this.mode === "shift" || i % 4 === 0)) {
          this.playNote(ctx, hFreq, 0.22, "sine", track.leadVol * 0.52);
        }
        if (bFreq > 0) {
          this.playNote(ctx, bFreq, 0.2, track.bassWave, track.bassVol);
        }
        if (track.kick[i]) {
          this.playNote(ctx, this.venue === "cart" ? 155 : 138, 0.085, "sine", 0.028, 62);
        }
        if (track.perc[i] === 1) {
          this.playNote(ctx, 320, 0.04, "triangle", 0.012, 190);
        } else if (track.perc[i] === 2) {
          this.playMusicNoise(ctx, 0.055, 0.018, 1900);
        }

        // Rush/Fever shaker tick on offbeats for exciting urgency
        if (isRush && i % 2 === 1) {
          this.playMusicNoise(ctx, 0.032, isFever ? 0.014 : 0.009, 5200);
        }

        this.beatStep++;
      }

      const speedMult =
        this.mode === "lobby"
          ? 1
          : this.intensity === "fever"
          ? 0.78
          : this.intensity === "rush"
          ? 0.88
          : 1;
      this.musicTimer = window.setTimeout(tick, Math.round(track.baseStepMs * speedMult));
    };

    tick();
  }

  private playMusicNoise(ctx: AudioContext, dur: number, vol: number, filterFreq: number) {
    if (!this.noiseBuffer) return;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.value = filterFreq;
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
    src.connect(filter);
    filter.connect(g);
    g.connect(ctx.destination);
    src.start(ctx.currentTime, Math.random() * 0.6, dur);
  }

  private playNote(
    ctx: AudioContext,
    freq: number,
    dur: number,
    type: OscillatorType,
    vol: number,
    endFreq?: number
  ) {
    const now = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, now);
    if (endFreq) o.frequency.exponentialRampToValueAtTime(endFreq, now + dur);
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    o.connect(g);
    g.connect(ctx.destination);
    o.start(now);
    o.stop(now + dur + 0.02);
  }

  private beep(freq: number, dur = 0.12, type: OscillatorType = "square", delay = 0, vol = 0.045) {
    if (this.sfxMuted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    o.connect(g);
    g.connect(ctx.destination);
    o.start(now);
    o.stop(now + dur + 0.02);
  }

  private noiseBurst(dur = 0.28, vol = 0.03, filterFreq = 2200) {
    if (this.sfxMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.noiseBuffer) return;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = filterFreq;
    filter.Q.value = 0.9;
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
    src.connect(filter);
    filter.connect(g);
    g.connect(ctx.destination);
    src.start(ctx.currentTime, 0, dur);
  }

  pop() {
    this.beep(540, 0.075, "sine", 0, 0.05);
  }

  sizzle() {
    this.noiseBurst(0.32, 0.032, 3400);
    this.beep(210, 0.22, "sawtooth", 0, 0.02);
  }

  ding() {
    this.beep(880, 0.14, "sine", 0, 0.055);
    this.beep(1320, 0.2, "sine", 0.09, 0.05);
  }

  coin(combo = 0) {
    const pitch = 1 + Math.min(combo, 6) * 0.055;
    this.beep(990 * pitch, 0.08, "square", 0, 0.04);
    this.beep(1320 * pitch, 0.08, "square", 0.07, 0.04);
    this.beep(1760 * pitch, 0.16, "square", 0.14, 0.045);
  }

  vipCoin() {
    this.beep(784, 0.08, "triangle", 0, 0.055);
    this.beep(1046, 0.08, "triangle", 0.06, 0.055);
    this.beep(1318, 0.08, "triangle", 0.12, 0.055);
    this.beep(1568, 0.24, "sine", 0.18, 0.06);
  }

  fever() {
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, idx) => {
      this.beep(f, 0.18, "triangle", idx * 0.06, 0.055);
    });
  }

  rush() {
    this.beep(740, 0.14, "square", 0, 0.045);
    this.beep(740, 0.14, "square", 0.16, 0.045);
    this.beep(988, 0.25, "square", 0.32, 0.05);
  }

  buzz() {
    this.beep(145, 0.22, "sawtooth", 0, 0.045);
  }

  burn() {
    this.beep(320, 0.3, "sawtooth", 0, 0.055);
    this.beep(175, 0.42, "sawtooth", 0.14, 0.055);
  }

  angry() {
    this.beep(400, 0.15, "square", 0, 0.05);
    this.beep(280, 0.22, "square", 0.13, 0.05);
  }

  trash() {
    this.beep(210, 0.11, "triangle", 0, 0.045);
  }

  upgrade() {
    this.beep(523.25, 0.09, "triangle", 0, 0.055);
    this.beep(783.99, 0.09, "triangle", 0.08, 0.055);
    this.beep(1046.5, 0.22, "sine", 0.16, 0.06);
  }

  sadWhimper() {
    if (this.sfxMuted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.playNote(ctx, 440, 0.2, "sine", 0.05, 310);
    window.setTimeout(() => {
      const c2 = this.ensureContext();
      if (c2 && !this.sfxMuted) this.playNote(c2, 340, 0.3, "sine", 0.048, 220);
    }, 170);
  }

  victoryFanfare() {
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, idx) => {
      this.beep(f, idx === 4 ? 0.42 : 0.14, "triangle", idx * 0.09, 0.06);
    });
    this.beep(1046.5, 0.42, "sine", 0.36, 0.045);
  }

  sadGameOver() {
    [392.0, 349.23, 329.63, 261.63].forEach((f, idx) => {
      this.beep(f, idx === 3 ? 0.55 : 0.24, "sine", idx * 0.2, 0.052);
    });
  }
}

export const audio = new KitchenAudio();
