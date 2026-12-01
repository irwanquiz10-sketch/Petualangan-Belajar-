import * as Tone from 'tone';

const LEAD_MELODY: (string | null)[] = [
  // Phrase A (bars 1-4)
  'C5', 'E5', 'G5', null, 'E5', 'G5', 'A5', null,
  'G5', null, 'E5', 'C5', 'D5', 'E5', 'D5', null,
  'F5', 'A5', 'C6', null, 'A5', 'G5', 'F5', null,
  'E5', 'G5', 'E5', 'C5', 'D5', null, 'G4', null,
  // Phrase A' (bars 5-8)
  'C5', 'E5', 'G5', 'C6', 'B5', 'A5', 'G5', null,
  'F5', 'E5', 'D5', 'F5', 'E5', 'D5', 'C5', null,
  'A4', 'C5', 'F5', 'A5', 'G5', 'E5', 'C5', null,
  'D5', 'F5', 'B4', 'D5', 'C5', null, null, null,
  // Phrase B - Expedition Bridge (bars 9-12)
  'E5', null, 'C5', 'E5', 'G5', null, 'E5', null,
  'F5', null, 'D5', 'F5', 'A5', null, 'G5', null,
  'C6', 'B5', 'A5', 'G5', 'F5', 'E5', 'D5', 'C5',
  'D5', 'G5', 'B5', 'G5', 'C6', null, null, null,
];

const HARMONY_LINE: (string | null)[] = [
  // Phrase A
  'E4', 'G4', 'C5', null, 'G4', 'C5', 'C5', null,
  'B4', null, 'G4', 'E4', 'G4', 'G4', 'B4', null,
  'A4', 'C5', 'F5', null, 'C5', 'B4', 'A4', null,
  'G4', 'C5', 'G4', 'E4', 'B4', null, 'D4', null,
  // Phrase A'
  'E4', 'G4', 'C5', 'E5', 'D5', 'C5', 'B4', null,
  'A4', 'G4', 'F4', 'A4', 'G4', 'F4', 'E4', null,
  'F4', 'A4', 'C5', 'F5', 'E5', 'C5', 'G4', null,
  'F4', 'A4', 'D4', 'F4', 'E4', null, null, null,
  // Phrase B
  'G4', null, 'E4', 'G4', 'C5', null, 'G4', null,
  'A4', null, 'F4', 'A4', 'C5', null, 'B4', null,
  'E5', 'D5', 'C5', 'B4', 'A4', 'G4', 'F4', 'E4',
  'G4', 'B4', 'D5', 'B4', 'E5', null, null, null,
];

const BASS_LINE: (string | null)[] = [
  // Bars 1-4
  'C3', null, 'G2', null, 'E2', null, 'G2', null,
  'C3', null, 'G2', null, 'G2', 'A2', 'B2', null,
  'F2', null, 'C3', null, 'A2', null, 'C3', null,
  'C3', null, 'G2', null, 'G2', null, 'G2', 'B2',
  // Bars 5-8
  'C3', null, 'E3', null, 'G3', null, 'E3', null,
  'D3', null, 'G2', null, 'C3', null, 'G2', null,
  'F2', null, 'A2', null, 'C3', null, 'E2', null,
  'G2', null, 'G2', 'B2', 'C3', null, 'G2', null,
  // Bars 9-12
  'C3', 'G2', 'E2', 'G2', 'C3', 'G2', 'E2', 'G2',
  'D3', 'A2', 'F2', 'A2', 'G2', 'B2', 'D3', 'G2',
  'A2', 'E2', 'F2', 'C3', 'D3', 'G2', 'A2', 'E2',
  'G2', 'D3', 'G2', 'B2', 'C3', null, 'G2', null,
];

const DRUM_LINE: ('kick' | 'hat' | 'snare' | null)[] = [
  'kick', null, 'hat', null, 'snare', null, 'hat', 'hat',
];

class ToneAudioEngine {
  private muted = false;
  private bgmEnabled = true;
  private bgmDucked = false;
  private bgmPlaying = false;
  private bgmStarting = false;
  private initialized = false;
  private stepIndex = 0;
  private lastStepTime = -1;

  private bgmMaster: Tone.Volume | null = null;
  private leadSynth: Tone.PolySynth | null = null;
  private harmonySynth: Tone.PolySynth | null = null;
  private bassSynth: Tone.PolySynth | null = null;
  private kickSynth: Tone.MembraneSynth | null = null;
  private noiseSynth: Tone.NoiseSynth | null = null;
  private bgmLoop: Tone.Loop | null = null;

  public isMuted(): boolean {
    return this.muted;
  }

  public isBgmEnabled(): boolean {
    return this.bgmEnabled;
  }

  public setMuted(mute: boolean): void {
    this.muted = mute;
    this.syncBgmVolume();
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    this.syncBgmVolume();
    return this.muted;
  }

  public toggleBgm(): boolean {
    this.bgmEnabled = !this.bgmEnabled;
    if (this.bgmEnabled) {
      void this.startBgm();
    } else {
      this.pauseBgm();
    }
    return this.bgmEnabled;
  }

  public setBgmDucked(ducked: boolean): void {
    this.bgmDucked = ducked;
    this.syncBgmVolume();
  }

  private syncBgmVolume(): void {
    if (!this.bgmMaster) return;
    if (this.muted || !this.bgmEnabled) {
      this.bgmMaster.mute = true;
    } else {
      this.bgmMaster.mute = false;
      this.bgmMaster.volume.rampTo(this.bgmDucked ? -24 : -13, 0.12);
    }
  }

  private async ensureStarted(): Promise<boolean> {
    if (this.muted) return false;
    try {
      if (!this.initialized || Tone.getContext().state !== 'running') {
        await Tone.start();
        this.initialized = true;
      }
      return Tone.getContext().state === 'running';
    } catch {
      return false;
    }
  }

  private setupBgmGraph(): void {
    if (this.bgmMaster) return;

    this.bgmMaster = new Tone.Volume(this.bgmDucked ? -24 : -13).toDestination();
    this.bgmMaster.mute = this.muted || !this.bgmEnabled;

    // PolySynth prevents monophonic oscillator start-time collisions completely
    this.leadSynth = new Tone.PolySynth(Tone.Synth, {
      oscillator: { type: 'square' },
      envelope: { attack: 0.008, decay: 0.12, sustain: 0.22, release: 0.08 },
    }).connect(this.bgmMaster);
    this.leadSynth.volume.value = -6;

    this.harmonySynth = new Tone.PolySynth(Tone.Synth, {
      oscillator: { type: 'square' },
      envelope: { attack: 0.01, decay: 0.1, sustain: 0.14, release: 0.06 },
    }).connect(this.bgmMaster);
    this.harmonySynth.volume.value = -13;

    this.bassSynth = new Tone.PolySynth(Tone.Synth, {
      oscillator: { type: 'triangle' },
      envelope: { attack: 0.005, decay: 0.14, sustain: 0.32, release: 0.08 },
    }).connect(this.bgmMaster);
    this.bassSynth.volume.value = -2;

    this.kickSynth = new Tone.MembraneSynth({
      pitchDecay: 0.03,
      octaves: 4,
      envelope: { attack: 0.002, decay: 0.11, sustain: 0, release: 0.04 },
    }).connect(this.bgmMaster);
    this.kickSynth.volume.value = -10;

    this.noiseSynth = new Tone.NoiseSynth({
      noise: { type: 'white' },
      envelope: { attack: 0.002, decay: 0.045, sustain: 0, release: 0.02 },
    }).connect(this.bgmMaster);
    this.noiseSynth.volume.value = -20;

    this.stepIndex = 0;
    this.lastStepTime = -1;

    this.bgmLoop = new Tone.Loop((time) => {
      // Strictly monotonic time guard so WebAudio oscillators never collide
      const safeTime = Math.max(time, Tone.now() + 0.004, this.lastStepTime + 0.015);
      this.lastStepTime = safeTime;

      const idx = this.stepIndex % LEAD_MELODY.length;
      this.stepIndex = (idx + 1) % LEAD_MELODY.length;

      const leadNote = LEAD_MELODY[idx];
      const harmNote = HARMONY_LINE[idx];
      const bassNote = BASS_LINE[idx];
      const drumHit = DRUM_LINE[idx % DRUM_LINE.length];

      try {
        if (leadNote && this.leadSynth) {
          this.leadSynth.triggerAttackRelease(leadNote, '16n', safeTime);
        }
        if (harmNote && this.harmonySynth) {
          this.harmonySynth.triggerAttackRelease(harmNote, '16n', safeTime);
        }
        if (bassNote && this.bassSynth) {
          this.bassSynth.triggerAttackRelease(bassNote, '8n', safeTime);
        }
        if (drumHit === 'kick' && this.kickSynth) {
          this.kickSynth.triggerAttackRelease('C2', '16n', safeTime);
        } else if (drumHit === 'snare' && this.noiseSynth) {
          this.noiseSynth.volume.value = -16;
          this.noiseSynth.triggerAttackRelease('16n', safeTime);
        } else if (drumHit === 'hat' && this.noiseSynth) {
          this.noiseSynth.volume.value = -24;
          this.noiseSynth.triggerAttackRelease('32n', safeTime);
        }
      } catch {
        // Ignore transient scheduling edge cases safely
      }
    }, '8n');
  }

  public async startBgm(): Promise<void> {
    if (!this.bgmEnabled || this.muted || this.bgmStarting) return;
    this.bgmStarting = true;
    try {
      const ready = await this.ensureStarted();
      if (!ready || !this.bgmEnabled || this.muted) return;

      this.setupBgmGraph();
      this.syncBgmVolume();

      const transport = Tone.getTransport();
      transport.bpm.value = 152;

      if (!this.bgmPlaying && this.bgmLoop) {
        this.bgmLoop.start(0);
        this.bgmPlaying = true;
      }

      if (transport.state !== 'started') {
        transport.start('+0.03');
      }
    } catch {
      // Ignore autoplay blocks until user gesture
    } finally {
      this.bgmStarting = false;
    }
  }

  public pauseBgm(): void {
    try {
      const transport = Tone.getTransport();
      if (transport.state === 'started') {
        transport.pause();
      }
    } catch {
      // ignore if context not initialized
    }
  }

  public stopBgm(): void {
    try {
      const transport = Tone.getTransport();
      transport.stop();
      transport.cancel(0);
      this.bgmLoop?.stop();
      this.bgmLoop?.dispose();
      this.leadSynth?.releaseAll();
      this.harmonySynth?.releaseAll();
      this.bassSynth?.releaseAll();
      this.leadSynth?.dispose();
      this.harmonySynth?.dispose();
      this.bassSynth?.dispose();
      this.kickSynth?.dispose();
      this.noiseSynth?.dispose();
      this.bgmMaster?.dispose();
    } catch {
      // ignore cleanup errors
    } finally {
      this.bgmLoop = null;
      this.leadSynth = null;
      this.harmonySynth = null;
      this.bassSynth = null;
      this.kickSynth = null;
      this.noiseSynth = null;
      this.bgmMaster = null;
      this.bgmPlaying = false;
      this.bgmStarting = false;
      this.stepIndex = 0;
      this.lastStepTime = -1;
    }
  }

  public async playJump(): Promise<void> {
    if (!(await this.ensureStarted())) return;
    try {
      const synth = new Tone.Synth({
        oscillator: { type: 'square' },
        envelope: { attack: 0.005, decay: 0.14, sustain: 0, release: 0.06 },
      }).toDestination();
      synth.volume.value = -16;
      const now = Tone.now() + 0.005;
      synth.triggerAttackRelease('C4', '16n', now);
      synth.frequency.exponentialRampToValueAtTime(660, now + 0.13);
      setTimeout(() => synth.dispose(), 350);
    } catch {
      // ignore
    }
  }

  public async playGem(): Promise<void> {
    if (!(await this.ensureStarted())) return;
    try {
      const synth = new Tone.PolySynth(Tone.Synth, {
        oscillator: { type: 'square' },
        envelope: { attack: 0.004, decay: 0.14, sustain: 0, release: 0.08 },
      }).toDestination();
      synth.volume.value = -14;
      const now = Tone.now() + 0.005;
      synth.triggerAttackRelease('B5', '32n', now);
      synth.triggerAttackRelease('E6', '16n', now + 0.07);
      setTimeout(() => synth.dispose(), 420);
    } catch {
      // ignore
    }
  }

  public async playStomp(): Promise<void> {
    if (!(await this.ensureStarted())) return;
    try {
      const synth = new Tone.MembraneSynth().toDestination();
      synth.volume.value = -10;
      synth.triggerAttackRelease('G2', '8n', Tone.now() + 0.005);
      setTimeout(() => synth.dispose(), 350);
    } catch {
      // ignore
    }
  }

  public async playHurt(): Promise<void> {
    if (!(await this.ensureStarted())) return;
    try {
      const synth = new Tone.PolySynth(Tone.Synth, {
        oscillator: { type: 'sawtooth' },
        envelope: { attack: 0.01, decay: 0.18, sustain: 0, release: 0.08 },
      }).toDestination();
      synth.volume.value = -14;
      const now = Tone.now() + 0.005;
      synth.triggerAttackRelease('F3', '16n', now);
      synth.triggerAttackRelease('C3', '8n', now + 0.095);
      setTimeout(() => synth.dispose(), 450);
    } catch {
      // ignore
    }
  }

  public async playPrasasti(): Promise<void> {
    if (!(await this.ensureStarted())) return;
    try {
      const synth = new Tone.PolySynth(Tone.Synth, {
        oscillator: { type: 'square' },
        envelope: { attack: 0.005, decay: 0.12, sustain: 0.04, release: 0.08 },
      }).toDestination();
      synth.volume.value = -15;
      const now = Tone.now() + 0.005;
      synth.triggerAttackRelease('G4', '32n', now);
      synth.triggerAttackRelease('C5', '32n', now + 0.06);
      synth.triggerAttackRelease('E5', '32n', now + 0.12);
      synth.triggerAttackRelease('G5', '16n', now + 0.18);
      setTimeout(() => synth.dispose(), 600);
    } catch {
      // ignore
    }
  }

  public async playCorrect(): Promise<void> {
    if (!(await this.ensureStarted())) return;
    try {
      const synth = new Tone.PolySynth(Tone.Synth).toDestination();
      synth.volume.value = -12;
      const now = Tone.now() + 0.005;
      synth.triggerAttackRelease('C5', '16n', now);
      synth.triggerAttackRelease('E5', '16n', now + 0.085);
      synth.triggerAttackRelease('G5', '8n', now + 0.17);
      setTimeout(() => synth.dispose(), 600);
    } catch {
      // ignore
    }
  }

  public async playWrong(): Promise<void> {
    if (!(await this.ensureStarted())) return;
    try {
      const synth = new Tone.PolySynth(Tone.Synth, {
        oscillator: { type: 'square' },
        envelope: { attack: 0.01, decay: 0.2, sustain: 0, release: 0.1 },
      }).toDestination();
      synth.volume.value = -16;
      const now = Tone.now() + 0.005;
      synth.triggerAttackRelease('D3', '16n', now);
      synth.triggerAttackRelease('Bb2', '8n', now + 0.125);
      setTimeout(() => synth.dispose(), 500);
    } catch {
      // ignore
    }
  }

  public async playFinish(): Promise<void> {
    if (!(await this.ensureStarted())) return;
    try {
      const synth = new Tone.PolySynth(Tone.Synth).toDestination();
      synth.volume.value = -12;
      const now = Tone.now() + 0.005;
      synth.triggerAttackRelease('G4', '16n', now);
      synth.triggerAttackRelease('C5', '16n', now + 0.09);
      synth.triggerAttackRelease('E5', '16n', now + 0.18);
      synth.triggerAttackRelease('G5', '16n', now + 0.27);
      synth.triggerAttackRelease('E5', '16n', now + 0.36);
      synth.triggerAttackRelease(['C6', 'E6', 'G6'], '4n', now + 0.46);
      setTimeout(() => synth.dispose(), 1400);
    } catch {
      // ignore
    }
  }
}

export const toneAudio = new ToneAudioEngine();
