"use client";

/**
 * Tactile Web Audio API sound engine tailored for an open-source developer studio.
 * Synthesizes crisp mechanical key switches, soft diff-expand snaps, subtle
 * chapter ticks, and a warm git-merge harmonic chime — zero external audio files.
 */

type Listener = (enabled: boolean) => void;

class DevSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private humGain: GainNode | null = null;
  private humFilter: BiquadFilterNode | null = null;
  private enabled = false;
  private initialized = false;
  private lastHoverAt = 0;
  private lastTickAt = 0;
  private lastSwellAt = 0;
  private listeners = new Set<Listener>();

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener(this.enabled);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit() {
    for (const listener of this.listeners) {
      listener(this.enabled);
    }
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  private init() {
    if (this.initialized || typeof window === "undefined") return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    this.ctx = ctx;

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.connect(ctx.destination);
    this.masterGain = masterGain;

    // Very subtle low studio room-tone bed (warm, non-intrusive)
    const humGain = ctx.createGain();
    humGain.gain.setValueAtTime(0.0001, ctx.currentTime);

    const humFilter = ctx.createBiquadFilter();
    humFilter.type = "lowpass";
    humFilter.frequency.setValueAtTime(160, ctx.currentTime);
    humFilter.Q.value = 0.7;

    humFilter.connect(humGain);
    humGain.connect(masterGain);

    const oscA = ctx.createOscillator();
    oscA.type = "sine";
    oscA.frequency.setValueAtTime(110, ctx.currentTime);
    const oscAGain = ctx.createGain();
    oscAGain.gain.value = 0.06;
    oscA.connect(oscAGain);
    oscAGain.connect(humFilter);
    oscA.start();

    const oscB = ctx.createOscillator();
    oscB.type = "triangle";
    oscB.frequency.setValueAtTime(164.81, ctx.currentTime);
    const oscBGain = ctx.createGain();
    oscBGain.gain.value = 0.028;
    oscB.connect(oscBGain);
    oscBGain.connect(humFilter);
    oscB.start();

    this.humGain = humGain;
    this.humFilter = humFilter;

    document.addEventListener("visibilitychange", () => {
      if (!this.ctx || !this.masterGain) return;
      if (document.hidden && this.enabled) {
        this.masterGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.15);
      } else if (!document.hidden && this.enabled) {
        this.masterGain.gain.setTargetAtTime(0.4, this.ctx.currentTime, 0.25);
      }
    });

    this.initialized = true;
  }

  async toggle(): Promise<boolean> {
    if (this.enabled) {
      this.disable();
      return false;
    }
    await this.enable();
    return this.enabled;
  }

  async enable() {
    this.init();
    if (!this.ctx || !this.masterGain || !this.humGain) return;
    if (this.ctx.state === "suspended") {
      try {
        await this.ctx.resume();
      } catch {
        return;
      }
    }
    const now = this.ctx.currentTime;
    this.enabled = true;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(0.4, now, 0.16);
    this.humGain.gain.cancelScheduledValues(now);
    this.humGain.gain.setTargetAtTime(0.24, now, 0.5);
    this.playMergeChime();
    this.emit();
  }

  disable() {
    if (!this.ctx || !this.masterGain || !this.humGain) {
      this.enabled = false;
      this.emit();
      return;
    }
    const now = this.ctx.currentTime;
    this.enabled = false;
    this.humGain.gain.cancelScheduledValues(now);
    this.humGain.gain.setTargetAtTime(0.0001, now, 0.18);
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(0.0001, now, 0.2);
    this.emit();
  }

  /** Subtle low-pass response to scroll progress/velocity. */
  updateScrollAcoustics(progress: number, velocity: number) {
    if (!this.enabled || !this.ctx || !this.humFilter) return;
    const cutoff = 130 + Math.max(0, Math.min(1, progress)) * 120 + Math.min(1, velocity) * 260;
    this.humFilter.frequency.setTargetAtTime(cutoff, this.ctx.currentTime, 0.12);
  }

  /** Crisp tactile mechanical key-switch tap. */
  playTick(pitchMultiplier = 1) {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const nowMs = performance.now();
    if (nowMs - this.lastTickAt < 75) return;
    this.lastTickAt = nowMs;

    const now = this.ctx.currentTime;
    const bufferSize = Math.floor(this.ctx.sampleRate * 0.02);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.24));
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1900 * pitchMultiplier, now);
    filter.Q.value = 1.8;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.022);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start(now);
  }

  /** Ultra-soft hover snap for interactive controls. */
  playHover() {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const nowMs = performance.now();
    if (nowMs - this.lastHoverAt < 95) return;
    this.lastHoverAt = nowMs;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(820, now);
    osc.frequency.exponentialRampToValueAtTime(640, now + 0.032);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.028, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.038);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.045);
  }

  /** Tactile switch click (low body thock + crisp top click). */
  playClick() {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    const body = this.ctx.createOscillator();
    const bodyGain = this.ctx.createGain();
    body.type = "triangle";
    body.frequency.setValueAtTime(220, now);
    body.frequency.exponentialRampToValueAtTime(88, now + 0.048);
    bodyGain.gain.setValueAtTime(0.0001, now);
    bodyGain.gain.exponentialRampToValueAtTime(0.22, now + 0.004);
    bodyGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
    body.connect(bodyGain);
    bodyGain.connect(this.masterGain);
    body.start(now);
    body.stop(now + 0.07);

    this.playTick(1.2);
  }

  /** Clean two-note confirmation chime for merges / enabling audio / chapters. */
  playMergeChime() {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25];
    notes.forEach((freq, i) => {
      if (!this.ctx || !this.masterGain) return;
      const start = now + i * 0.065;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.08, start + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.34);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(start);
      osc.stop(start + 0.36);
    });
  }

  /** Subtle harmonic pulse when entering a new engineering section band. */
  playChapterSwell(noteFreq = 329.63) {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const nowMs = performance.now();
    if (nowMs - this.lastSwellAt < 900) return;
    this.lastSwellAt = nowMs;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(noteFreq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.055, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.6);
  }

  /**
   * Physical rocker switch sound for light/dark theme toggling.
   * Plays directly on the user click gesture even when ambient sound is muted.
   * - toDark = false (switching lights ON): brighter upward snap
   * - toDark = true  (switching lights OFF): deeper downward clack
   */
  async playThemeSwitch(toDark: boolean) {
    if (typeof window === "undefined") return;
    this.init();
    if (!this.ctx) return;

    if (this.ctx.state === "suspended") {
      try {
        await this.ctx.resume();
      } catch {
        return;
      }
    }

    const ctx = this.ctx;
    const now = ctx.currentTime;
    const out = ctx.destination;

    // 1. Subtle pre-contact spring tick
    const preLen = Math.floor(ctx.sampleRate * 0.01);
    const preBuf = ctx.createBuffer(1, preLen, ctx.sampleRate);
    const preData = preBuf.getChannelData(0);
    for (let i = 0; i < preLen; i++) {
      preData[i] = (Math.random() * 2 - 1) * Math.exp(-i / (preLen * 0.25));
    }
    const preSrc = ctx.createBufferSource();
    preSrc.buffer = preBuf;
    const preFilter = ctx.createBiquadFilter();
    preFilter.type = "highpass";
    preFilter.frequency.setValueAtTime(toDark ? 1600 : 2400, now);
    const preGain = ctx.createGain();
    preGain.gain.setValueAtTime(0.08, now);
    preGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.012);
    preSrc.connect(preFilter);
    preFilter.connect(preGain);
    preGain.connect(out);
    preSrc.start(now);

    // 2. Main mechanical rocker snap (~15ms later)
    const snapAt = now + (toDark ? 0.016 : 0.014);
    const snapLen = Math.floor(ctx.sampleRate * 0.032);
    const snapBuf = ctx.createBuffer(1, snapLen, ctx.sampleRate);
    const snapData = snapBuf.getChannelData(0);
    for (let i = 0; i < snapLen; i++) {
      snapData[i] = (Math.random() * 2 - 1) * Math.exp(-i / (snapLen * 0.18));
    }
    const snapSrc = ctx.createBufferSource();
    snapSrc.buffer = snapBuf;
    const snapFilter = ctx.createBiquadFilter();
    snapFilter.type = "bandpass";
    snapFilter.frequency.setValueAtTime(toDark ? 1250 : 2550, snapAt);
    snapFilter.Q.value = 1.6;
    const snapGain = ctx.createGain();
    snapGain.gain.setValueAtTime(toDark ? 0.26 : 0.24, snapAt);
    snapGain.gain.exponentialRampToValueAtTime(0.0001, snapAt + 0.035);
    snapSrc.connect(snapFilter);
    snapFilter.connect(snapGain);
    snapGain.connect(out);
    snapSrc.start(snapAt);

    // 3. Resonant switch body thump (upward for ON, downward for OFF)
    const body = ctx.createOscillator();
    const bodyGain = ctx.createGain();
    body.type = "triangle";
    body.frequency.setValueAtTime(toDark ? 240 : 260, snapAt);
    body.frequency.exponentialRampToValueAtTime(toDark ? 88 : 440, snapAt + 0.048);
    bodyGain.gain.setValueAtTime(0.0001, snapAt);
    bodyGain.gain.exponentialRampToValueAtTime(toDark ? 0.2 : 0.13, snapAt + 0.004);
    bodyGain.gain.exponentialRampToValueAtTime(0.0001, snapAt + 0.06);
    body.connect(bodyGain);
    bodyGain.connect(out);
    body.start(snapAt);
    body.stop(snapAt + 0.068);
  }
}

export const soundEngine = new DevSoundEngine();
