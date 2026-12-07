class AetherSoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;
  private masterVol = 0.85;
  private musicVol = 0.7;
  private sfxVol = 0.85;
  private musicTimer: number | null = null;

  private ensureContext(): AudioContext | null {
    if (!this.enabled || this.masterVol <= 0.01 || typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private get sfxScale() {
    return this.enabled ? this.masterVol * this.sfxVol : 0;
  }

  private get musicScale() {
    return this.enabled ? this.masterVol * this.musicVol : 0;
  }

  setEnabled(value: boolean) {
    this.enabled = value;
    if (!value) this.stopAmbientMusic();
  }

  setVolumes(master: number, music: number, sfx: number) {
    this.masterVol = master;
    this.musicVol = music;
    this.sfxVol = sfx;
    if (music <= 0.01 || master <= 0.01) {
      this.stopAmbientMusic();
    }
  }

  startAmbientMusic() {
    if (typeof window === "undefined" || this.musicTimer !== null) return;
    const scaleNotes = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25];
    let step = 0;

    this.musicTimer = window.setInterval(() => {
      const scale = this.musicScale;
      if (scale <= 0.01 || !this.enabled) return;
      const ctx = this.ensureContext();
      if (!ctx || ctx.state !== "running") return;

      const note = scaleNotes[(step * 3 + (step % 2)) % scaleNotes.length];
      step += 1;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(note, now);
      gain.gain.setValueAtTime(0.0005, now);
      gain.gain.exponentialRampToValueAtTime(0.018 * scale, now + 0.8);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 3.3);
    }, 3400);
  }

  stopAmbientMusic() {
    if (this.musicTimer !== null && typeof window !== "undefined") {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  private playTone(freq: number, duration: number, type: OscillatorType = "sine", peak = 0.06, delay = 0) {
    const scale = this.sfxScale;
    if (scale <= 0.01) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0008, now);
    gain.gain.exponentialRampToValueAtTime(peak * scale, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  playCrystalCollect() {
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      this.playTone(freq, 0.45, "sine", 0.08, idx * 0.055);
    });
  }

  playJump() {
    const scale = this.sfxScale;
    if (scale <= 0.01) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.14);
    gain.gain.setValueAtTime(0.05 * scale, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.17);
  }

  playPortalWarp() {
    [293.66, 440, 587.33].forEach((freq, idx) => {
      this.playTone(freq * 1.15, 0.6, "sine", 0.06 / (idx + 1), idx * 0.04);
    });
  }

  playObjectiveComplete() {
    [392.0, 493.88, 587.33, 783.99].forEach((freq, idx) => {
      this.playTone(freq, 0.72, "triangle", 0.075, idx * 0.075);
    });
  }

  playUiChime() {
    this.playTone(660, 0.14, "sine", 0.04);
  }

  playPetChirp() {
    this.playTone(720, 0.12, "triangle", 0.05, 0);
    this.playTone(960, 0.16, "triangle", 0.05, 0.09);
  }

  playCraftSpark() {
    this.playTone(440, 0.18, "triangle", 0.06, 0);
    this.playTone(554.37, 0.2, "triangle", 0.06, 0.09);
    this.playTone(659.25, 0.35, "sine", 0.07, 0.18);
  }

  playCameraShutter() {
    this.playTone(1100, 0.06, "square", 0.03, 0);
    this.playTone(740, 0.08, "triangle", 0.04, 0.05);
  }

  dispose() {
    this.stopAmbientMusic();
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}

export const aetherSound = new AetherSoundEngine();
