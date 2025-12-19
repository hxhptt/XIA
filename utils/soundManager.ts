
class SoundManager {
  private ctx: AudioContext | null = null;

  private init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  }

  private playTone(freq: number, duration: number, type: OscillatorType = 'square', volume: number = 0.1) {
    this.init();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    
    gain.gain.setValueAtTime(volume, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start();
    osc.stop(this.ctx.currentTime + duration);
  }

  playMove() {
    this.playTone(150, 0.05, 'triangle', 0.05);
  }

  playRotate() {
    this.playTone(300, 0.1, 'square', 0.05);
  }

  playDrop() {
    this.playTone(100, 0.15, 'sine', 0.2);
  }

  playClear() {
    this.playTone(440, 0.1, 'square', 0.1);
    setTimeout(() => this.playTone(880, 0.2, 'square', 0.1), 100);
  }

  playGameOver() {
    this.playTone(200, 0.5, 'sawtooth', 0.1);
    setTimeout(() => this.playTone(150, 0.5, 'sawtooth', 0.1), 200);
    setTimeout(() => this.playTone(100, 0.8, 'sawtooth', 0.1), 400);
  }

  playSpawn() {
    this.playTone(600, 0.05, 'sine', 0.05);
  }
}

export const soundManager = new SoundManager();
