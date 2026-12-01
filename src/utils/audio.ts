import * as Tone from 'tone';

class ToneAudioEngine {
  private muted = false;
  private initialized = false;

  public isMuted(): boolean {
    return this.muted;
  }

  public setMuted(mute: boolean): void {
    this.muted = mute;
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    return this.muted;
  }

  private async ensureStarted(): Promise<boolean> {
    if (this.muted) return false;
    try {
      if (!this.initialized || Tone.getContext().state !== 'running') {
        await Tone.start();
        this.initialized = true;
      }
      return true;
    } catch {
      return false;
    }
  }

  public async playJump(): Promise<void> {
    if (!(await this.ensureStarted())) return;
    const synth = new Tone.Synth({
      oscillator: { type: 'triangle' },
      envelope: { attack: 0.01, decay: 0.1, sustain: 0, release: 0.08 },
    }).toDestination();
    synth.volume.value = -14;
    const now = Tone.now();
    synth.triggerAttackRelease('C4', '16n', now);
    synth.frequency.exponentialRampToValueAtTime(520, now + 0.12);
    setTimeout(() => synth.dispose(), 350);
  }

  public async playGem(): Promise<void> {
    if (!(await this.ensureStarted())) return;
    const synth = new Tone.Synth({
      oscillator: { type: 'sine' },
      envelope: { attack: 0.005, decay: 0.15, sustain: 0, release: 0.1 },
    }).toDestination();
    synth.volume.value = -12;
    const now = Tone.now();
    synth.triggerAttackRelease('E5', '16n', now);
    synth.triggerAttackRelease('B5', '16n', now + 0.06);
    setTimeout(() => synth.dispose(), 400);
  }

  public async playStomp(): Promise<void> {
    if (!(await this.ensureStarted())) return;
    const synth = new Tone.MembraneSynth().toDestination();
    synth.volume.value = -10;
    synth.triggerAttackRelease('G2', '8n');
    setTimeout(() => synth.dispose(), 350);
  }

  public async playHurt(): Promise<void> {
    if (!(await this.ensureStarted())) return;
    const synth = new Tone.Synth({
      oscillator: { type: 'sawtooth' },
      envelope: { attack: 0.01, decay: 0.2, sustain: 0, release: 0.1 },
    }).toDestination();
    synth.volume.value = -14;
    const now = Tone.now();
    synth.triggerAttackRelease('F3', '16n', now);
    synth.triggerAttackRelease('C3', '8n', now + 0.09);
    setTimeout(() => synth.dispose(), 450);
  }

  public async playPrasasti(): Promise<void> {
    if (!(await this.ensureStarted())) return;
    const synth = new Tone.PolySynth(Tone.Synth).toDestination();
    synth.volume.value = -13;
    const now = Tone.now();
    synth.triggerAttackRelease(['C5', 'E5'], '16n', now);
    synth.triggerAttackRelease(['G5', 'C6'], '8n', now + 0.08);
    setTimeout(() => synth.dispose(), 550);
  }

  public async playCorrect(): Promise<void> {
    if (!(await this.ensureStarted())) return;
    const synth = new Tone.PolySynth(Tone.Synth).toDestination();
    synth.volume.value = -12;
    const now = Tone.now();
    synth.triggerAttackRelease('C5', '16n', now);
    synth.triggerAttackRelease('E5', '16n', now + 0.08);
    synth.triggerAttackRelease('G5', '8n', now + 0.16);
    setTimeout(() => synth.dispose(), 600);
  }

  public async playWrong(): Promise<void> {
    if (!(await this.ensureStarted())) return;
    const synth = new Tone.Synth({
      oscillator: { type: 'square' },
      envelope: { attack: 0.01, decay: 0.22, sustain: 0, release: 0.12 },
    }).toDestination();
    synth.volume.value = -16;
    const now = Tone.now();
    synth.triggerAttackRelease('D3', '16n', now);
    synth.triggerAttackRelease('Bb2', '8n', now + 0.12);
    setTimeout(() => synth.dispose(), 500);
  }

  public async playFinish(): Promise<void> {
    if (!(await this.ensureStarted())) return;
    const synth = new Tone.PolySynth(Tone.Synth).toDestination();
    synth.volume.value = -12;
    const now = Tone.now();
    synth.triggerAttackRelease('C5', '16n', now);
    synth.triggerAttackRelease('E5', '16n', now + 0.1);
    synth.triggerAttackRelease('G5', '16n', now + 0.2);
    synth.triggerAttackRelease(['C6', 'E6', 'G6'], '4n', now + 0.32);
    setTimeout(() => synth.dispose(), 1200);
  }
}

export const toneAudio = new ToneAudioEngine();
