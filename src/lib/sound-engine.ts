"use client";

/**
 * Tactile Web Audio API sound engine tailored for an open-source developer studio.
 * Synthesizes clicks, hover snaps, theme switch sounds, and sound toggle chimes.
 */

type Listener = (enabled: boolean) => void;

class DevSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private enabled = true;
  private initialized = false;
  private lastHoverAt = 0;
  private lastTickAt = 0;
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
    masterGain.gain.setValueAtTime(this.enabled && !document.hidden ? 0.4 : 0.0001, ctx.currentTime);
    masterGain.connect(ctx.destination);
    this.masterGain = masterGain;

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
      await this.playToggleChime(false);
      return false;
    }
    await this.enable();
    if (this.enabled) await this.playToggleChime(true);
    return this.enabled;
  }

  async start() {
    this.init();
    if (!this.ctx) return false;
    if (this.ctx.state === "suspended") {
      try {
        await this.ctx.resume();
      } catch {
        return false;
      }
    }
    return true;
  }

  async enable() {
    if (!(await this.start()) || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.enabled = true;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(0.4, now, 0.16);
    this.emit();
  }

  disable() {
    if (!this.ctx || !this.masterGain) {
      this.enabled = false;
      this.emit();
      return;
    }
    const now = this.ctx.currentTime;
    this.enabled = false;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(0.0001, now, 0.2);
    this.emit();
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
    if (!this.enabled || this.ctx?.state !== "running" || !this.masterGain) return;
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

  /** Short mechanical snap with a soft, damped body. */
  playClick() {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    const snapBuffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.012), ctx.sampleRate);
    const samples = snapBuffer.getChannelData(0);
    for (let i = 0; i < samples.length; i++) {
      samples[i] = (Math.random() * 2 - 1) * Math.exp(-6 * i / samples.length);
    }

    const snap = ctx.createBufferSource();
    snap.buffer = snapBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(2400, now);
    const snapGain = ctx.createGain();
    snapGain.gain.setValueAtTime(0.22, now);
    snap.connect(filter);
    filter.connect(snapGain);
    snapGain.connect(this.masterGain);
    snap.start(now);

    const body = ctx.createOscillator();
    const bodyGain = ctx.createGain();
    const end = now + 0.032;
    body.type = "sine";
    body.frequency.setValueAtTime(380, now);
    body.frequency.exponentialRampToValueAtTime(260, end);
    bodyGain.gain.setValueAtTime(0.0001, now);
    bodyGain.gain.exponentialRampToValueAtTime(0.11, now + 0.002);
    bodyGain.gain.exponentialRampToValueAtTime(0.0001, end);
    body.connect(bodyGain);
    bodyGain.connect(this.masterGain);
    body.start(now);
    body.stop(end);
  }

  private async playToggleChime(enabled: boolean) {
    if (!(await this.start()) || !this.ctx) return;

    const ctx = this.ctx;
    const notes = enabled ? [580, 870] : [870, 580];
    const now = ctx.currentTime;

    for (const [index, frequency] of notes.entries()) {
      const start = now + index * 0.06;
      const end = start + 0.17;
      const tone = ctx.createOscillator();
      const gain = ctx.createGain();
      tone.type = "sine";
      tone.frequency.setValueAtTime(frequency, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.08, start + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, end);
      tone.connect(gain);
      gain.connect(ctx.destination);
      tone.start(start);
      tone.stop(end);
    }
  }

  /**
   * Mechanical feedback for the theme control, audible during mute.
   * Switching off plays a deeper clack, and switching on plays a brighter snap.
   */
  async playSwitch(toOff: boolean) {
    if (!(await this.start()) || !this.ctx) return;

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
    preFilter.frequency.setValueAtTime(toOff ? 1600 : 2400, now);
    const preGain = ctx.createGain();
    preGain.gain.setValueAtTime(0.08, now);
    preGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.012);
    preSrc.connect(preFilter);
    preFilter.connect(preGain);
    preGain.connect(out);
    preSrc.start(now);

    // 2. Main mechanical rocker snap (~15ms later)
    const snapAt = now + (toOff ? 0.016 : 0.014);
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
    snapFilter.frequency.setValueAtTime(toOff ? 1250 : 2550, snapAt);
    snapFilter.Q.value = 1.6;
    const snapGain = ctx.createGain();
    snapGain.gain.setValueAtTime(toOff ? 0.26 : 0.24, snapAt);
    snapGain.gain.exponentialRampToValueAtTime(0.0001, snapAt + 0.035);
    snapSrc.connect(snapFilter);
    snapFilter.connect(snapGain);
    snapGain.connect(out);
    snapSrc.start(snapAt);

    // 3. Resonant switch body thump (upward for ON, downward for OFF)
    const body = ctx.createOscillator();
    const bodyGain = ctx.createGain();
    body.type = "triangle";
    body.frequency.setValueAtTime(toOff ? 240 : 260, snapAt);
    body.frequency.exponentialRampToValueAtTime(toOff ? 88 : 440, snapAt + 0.048);
    bodyGain.gain.setValueAtTime(0.0001, snapAt);
    bodyGain.gain.exponentialRampToValueAtTime(toOff ? 0.2 : 0.13, snapAt + 0.004);
    bodyGain.gain.exponentialRampToValueAtTime(0.0001, snapAt + 0.06);
    body.connect(bodyGain);
    bodyGain.connect(out);
    body.start(snapAt);
    body.stop(snapAt + 0.068);
  }
}

export const soundEngine = new DevSoundEngine();
