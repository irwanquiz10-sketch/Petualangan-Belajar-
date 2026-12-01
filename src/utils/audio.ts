import * as Tone from 'tone';

type MelodyStep =
  | string
  | null
  | {
      triplet: [string, string, string];
    };

/**
 * Authentic Super Mario Bros. Overworld (Ground) Theme in 8-bit chiptune.
 * Step resolution = '8n' at 190 BPM (8 steps = 1 bar of 4/4).
 * Intro = steps 0..15 (bars 1-2), then main loop starts at step 16.
 */
const SMB_INTRO_LEN = 16;

const LEAD_MELODY: MelodyStep[] = [
  // === INTRO (Bars 1-2) ===
  'E5', 'E5', null, 'E5', null, 'C5', 'E5', null,
  'G5', null, null, null, 'G4', null, null, null,

  // === THEME A (Bars 3-6, 1st pass) ===
  'C5', null, null, 'G4', null, null, 'E4', null,
  null, 'A4', null, 'B4', null, 'Bb4', 'A4', null,
  { triplet: ['G4', 'E5', 'G5'] }, null, null, null, 'A5', null, 'F5', 'G5',
  null, 'E5', null, 'C5', 'D5', 'B4', null, null,

  // === THEME A (Bars 7-10, 2nd pass) ===
  'C5', null, null, 'G4', null, null, 'E4', null,
  null, 'A4', null, 'B4', null, 'Bb4', 'A4', null,
  { triplet: ['G4', 'E5', 'G5'] }, null, null, null, 'A5', null, 'F5', 'G5',
  null, 'E5', null, 'C5', 'D5', 'B4', null, null,

  // === THEME B (Bars 11-14, 1st pass) ===
  null, null, 'G5', 'F#5', 'F5', 'D#5', null, 'E5',
  null, 'G#4', 'A4', 'C5', null, 'A4', 'C5', 'D5',
  null, null, 'G5', 'F#5', 'F5', 'D#5', null, 'E5',
  null, 'C6', null, 'C6', 'C6', null, null, null,

  // === THEME B (Bars 15-18, 2nd pass) ===
  null, null, 'G5', 'F#5', 'F5', 'D#5', null, 'E5',
  null, 'G#4', 'A4', 'C5', null, 'A4', 'C5', 'D5',
  null, null, 'Eb5', null, null, 'D5', null, null,
  'C5', null, null, null, null, null, null, null,

  // === THEME C (Bars 19-26) ===
  'C5', 'C5', null, 'C5', null, 'C5', 'D5', null,
  'E5', 'C5', null, 'A4', 'G4', null, null, null,
  'C5', 'C5', null, 'C5', null, 'C5', 'D5', 'E5',
  null, null, null, null, null, null, null, null,

  'C5', 'C5', null, 'C5', null, 'C5', 'D5', null,
  'E5', 'C5', null, 'A4', 'G4', null, null, null,
  'E5', 'E5', null, 'E5', null, 'C5', 'E5', null,
  'G5', null, null, null, 'G4', null, null, null,

  // === THEME A (Bars 27-30, reprise) ===
  'C5', null, null, 'G4', null, null, 'E4', null,
  null, 'A4', null, 'B4', null, 'Bb4', 'A4', null,
  { triplet: ['G4', 'E5', 'G5'] }, null, null, null, 'A5', null, 'F5', 'G5',
  null, 'E5', null, 'C5', 'D5', 'B4', null, null,

  // === THEME D (Bars 31-38, bridge) ===
  'E5', 'C5', null, 'G4', null, null, 'G#4', null,
  'A4', 'F5', null, 'F5', 'A4', null, null, null,
  { triplet: ['B4', 'A5', 'A5'] }, null, null, null, { triplet: ['A5', 'G5', 'F5'] }, null, null, null,
  'E5', 'C5', null, 'A4', 'G4', null, null, null,

  'E5', 'C5', null, 'G4', null, null, 'G#4', null,
  'A4', 'F5', null, 'F5', 'A4', null, null, null,
  'B4', 'F5', null, 'F5', { triplet: ['F5', 'E5', 'D5'] }, null, null, null,
  'C5', null, null, null, null, null, null, null,
];

const HARMONY_LINE: MelodyStep[] = [
  // Intro
  'F#4', 'F#4', null, 'F#4', null, 'F#4', 'F#4', null,
  'B4', null, null, null, null, null, null, null,

  // Theme A (1st)
  'E4', null, null, 'C4', null, null, 'G3', null,
  null, 'C4', null, 'D4', null, 'Db4', 'C4', null,
  { triplet: ['E4', 'C5', 'E5'] }, null, null, null, 'F5', null, 'D5', 'E5',
  null, 'C5', null, 'A4', 'B4', 'G4', null, null,

  // Theme A (2nd)
  'E4', null, null, 'C4', null, null, 'G3', null,
  null, 'C4', null, 'D4', null, 'Db4', 'C4', null,
  { triplet: ['E4', 'C5', 'E5'] }, null, null, null, 'F5', null, 'D5', 'E5',
  null, 'C5', null, 'A4', 'B4', 'G4', null, null,

  // Theme B (1st)
  null, null, 'E5', 'D#5', 'D5', 'B4', null, 'C5',
  null, 'E4', 'F4', 'G4', null, 'C4', 'E4', 'F4',
  null, null, 'E5', 'D#5', 'D5', 'B4', null, 'C5',
  null, 'G5', null, 'G5', 'G5', null, null, null,

  // Theme B (2nd)
  null, null, 'E5', 'D#5', 'D5', 'B4', null, 'C5',
  null, 'E4', 'F4', 'G4', null, 'C4', 'E4', 'F4',
  null, null, 'Ab4', null, null, 'F4', null, null,
  'E4', null, null, null, null, null, null, null,

  // Theme C
  'G#4', 'G#4', null, 'G#4', null, 'G#4', 'Bb4', null,
  'G4', 'E4', null, 'E4', 'C4', null, null, null,
  'G#4', 'G#4', null, 'G#4', null, 'G#4', 'Bb4', 'G4',
  null, null, null, null, null, null, null, null,

  'G#4', 'G#4', null, 'G#4', null, 'G#4', 'Bb4', null,
  'G4', 'E4', null, 'E4', 'C4', null, null, null,
  'F#4', 'F#4', null, 'F#4', null, 'F#4', 'F#4', null,
  'B4', null, null, null, null, null, null, null,

  // Theme A reprise
  'E4', null, null, 'C4', null, null, 'G3', null,
  null, 'C4', null, 'D4', null, 'Db4', 'C4', null,
  { triplet: ['E4', 'C5', 'E5'] }, null, null, null, 'F5', null, 'D5', 'E5',
  null, 'C5', null, 'A4', 'B4', 'G4', null, null,

  // Theme D
  'C5', 'G4', null, 'E4', null, null, 'E4', null,
  'F4', 'C5', null, 'C5', 'F4', null, null, null,
  { triplet: ['G4', 'F5', 'F5'] }, null, null, null, { triplet: ['F5', 'E5', 'D5'] }, null, null, null,
  'C5', 'G4', null, 'F4', 'E4', null, null, null,

  'C5', 'G4', null, 'E4', null, null, 'E4', null,
  'F4', 'C5', null, 'C5', 'F4', null, null, null,
  'G4', 'D5', null, 'D5', { triplet: ['D5', 'C5', 'B4'] }, null, null, null,
  'G4', null, null, null, null, null, null, null,
];

const BASS_LINE: (string | null)[] = [
  // Intro
  'D3', 'D3', null, 'D3', null, 'D3', 'D3', null,
  'G3', null, null, null, 'G2', null, null, null,

  // Theme A (1st)
  'G2', null, null, 'E2', null, null, 'C2', null,
  null, 'F2', null, 'G2', null, 'Gb2', 'F2', null,
  'E2', null, 'C3', null, 'F2', null, 'D2', 'E2',
  null, 'C2', null, 'A2', 'B2', 'G2', null, null,

  // Theme A (2nd)
  'G2', null, null, 'E2', null, null, 'C2', null,
  null, 'F2', null, 'G2', null, 'Gb2', 'F2', null,
  'E2', null, 'C3', null, 'F2', null, 'D2', 'E2',
  null, 'C2', null, 'A2', 'B2', 'G2', null, null,

  // Theme B (1st)
  'C3', null, null, 'G2', null, null, 'C3', null,
  'F2', null, null, 'C3', 'C3', null, 'F2', null,
  'C3', null, null, 'E2', null, null, 'G2', 'C3',
  null, 'G3', null, 'G3', 'G3', null, 'G2', null,

  // Theme B (2nd)
  'C3', null, null, 'G2', null, null, 'C3', null,
  'F2', null, null, 'C3', 'C3', null, 'F2', null,
  'C3', null, 'Ab2', null, null, 'Bb2', null, null,
  'C3', null, null, 'G2', 'C2', null, null, null,

  // Theme C
  'Ab2', null, null, 'Eb3', null, null, 'Ab2', null,
  'G2', null, null, 'C3', null, null, 'G2', null,
  'Ab2', null, null, 'Eb3', null, null, 'Ab2', null,
  'G2', null, null, 'G2', 'G2', null, 'G2', null,

  'Ab2', null, null, 'Eb3', null, null, 'Ab2', null,
  'G2', null, null, 'C3', null, null, 'G2', null,
  'D3', 'D3', null, 'D3', null, 'D3', 'D3', null,
  'G3', null, null, null, 'G2', null, null, null,

  // Theme A reprise
  'G2', null, null, 'E2', null, null, 'C2', null,
  null, 'F2', null, 'G2', null, 'Gb2', 'F2', null,
  'E2', null, 'C3', null, 'F2', null, 'D2', 'E2',
  null, 'C2', null, 'A2', 'B2', 'G2', null, null,

  // Theme D
  'C3', null, null, 'F#2', 'G2', null, 'C3', null,
  'F2', null, 'F2', null, 'C3', 'C3', 'F2', null,
  'D3', null, null, 'F2', 'G2', null, 'B2', null,
  'G2', null, null, 'G2', 'C3', 'C3', 'G2', null,

  'C3', null, null, 'F#2', 'G2', null, 'C3', null,
  'F2', null, 'F2', null, 'C3', 'C3', 'F2', null,
  'G2', null, null, 'G2', 'G2', null, 'B2', null,
  'C3', null, 'G2', null, 'C2', null, null, null,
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

    // NES Pulse 1 (Square Lead)
    this.leadSynth = new Tone.PolySynth(Tone.Synth, {
      oscillator: { type: 'square' },
      envelope: { attack: 0.005, decay: 0.1, sustain: 0.2, release: 0.06 },
    }).connect(this.bgmMaster);
    this.leadSynth.volume.value = -6;

    // NES Pulse 2 (Harmony)
    this.harmonySynth = new Tone.PolySynth(Tone.Synth, {
      oscillator: { type: 'square' },
      envelope: { attack: 0.006, decay: 0.09, sustain: 0.14, release: 0.05 },
    }).connect(this.bgmMaster);
    this.harmonySynth.volume.value = -13;

    // NES Triangle Bass
    this.bassSynth = new Tone.PolySynth(Tone.Synth, {
      oscillator: { type: 'triangle' },
      envelope: { attack: 0.004, decay: 0.12, sustain: 0.34, release: 0.06 },
    }).connect(this.bgmMaster);
    this.bassSynth.volume.value = -1;

    this.kickSynth = new Tone.MembraneSynth({
      pitchDecay: 0.025,
      octaves: 3.5,
      envelope: { attack: 0.002, decay: 0.09, sustain: 0, release: 0.03 },
    }).connect(this.bgmMaster);
    this.kickSynth.volume.value = -12;

    this.noiseSynth = new Tone.NoiseSynth({
      noise: { type: 'white' },
      envelope: { attack: 0.002, decay: 0.035, sustain: 0, release: 0.02 },
    }).connect(this.bgmMaster);
    this.noiseSynth.volume.value = -22;

    this.stepIndex = 0;
    this.lastStepTime = -1;

    const stepSec = 60 / 190 / 2; // 1 eighth note at 190 BPM (~0.1579s)

    this.bgmLoop = new Tone.Loop((time) => {
      // Strictly monotonic time guard so WebAudio oscillators never collide
      const safeTime = Math.max(time, Tone.now() + 0.005, this.lastStepTime + 0.015);
      this.lastStepTime = safeTime;

      const idx = this.stepIndex;
      // Loop back to Theme A (after intro) when reaching the end
      const nextIdx = idx + 1 >= LEAD_MELODY.length ? SMB_INTRO_LEN : idx + 1;
      this.stepIndex = nextIdx;

      const leadStep = LEAD_MELODY[idx];
      const harmStep = HARMONY_LINE[idx];
      const bassNote = BASS_LINE[idx];
      const drumHit = DRUM_LINE[idx % DRUM_LINE.length];

      try {
        if (leadStep && this.leadSynth) {
          if (typeof leadStep === 'string') {
            this.leadSynth.triggerAttackRelease(leadStep, '16n', safeTime);
          } else {
            const tripletInterval = (stepSec * 4) / 3;
            leadStep.triplet.forEach((note, k) => {
              this.leadSynth?.triggerAttackRelease(note, '8t', safeTime + k * tripletInterval);
            });
          }
        }

        if (harmStep && this.harmonySynth) {
          if (typeof harmStep === 'string') {
            this.harmonySynth.triggerAttackRelease(harmStep, '16n', safeTime);
          } else {
            const tripletInterval = (stepSec * 4) / 3;
            harmStep.triplet.forEach((note, k) => {
              this.harmonySynth?.triggerAttackRelease(note, '8t', safeTime + k * tripletInterval);
            });
          }
        }

        if (bassNote && this.bassSynth) {
          this.bassSynth.triggerAttackRelease(bassNote, '8n', safeTime);
        }

        if (drumHit === 'kick' && this.kickSynth) {
          this.kickSynth.triggerAttackRelease('C2', '16n', safeTime);
        } else if (drumHit === 'snare' && this.noiseSynth) {
          this.noiseSynth.volume.value = -19;
          this.noiseSynth.triggerAttackRelease('16n', safeTime);
        } else if (drumHit === 'hat' && this.noiseSynth) {
          this.noiseSynth.volume.value = -26;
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
      transport.bpm.value = 190;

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
