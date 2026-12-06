import { useGameStore } from './store';

class AudioBus {
  constructor() { this.ctx = null; this.master = null; this.engineNodes = null; this.noiseBuf = null; }
  unlock() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = useGameStore.getState().settings.volume;
    this.master.connect(this.ctx.destination);
    const len = this.ctx.sampleRate * 1.2;
    this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = this.noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  }
  setVolume(v) { if (this.master) this.master.gain.setTargetAtTime(v, this.ctx.currentTime, 0.05); }
  tone(freq, dur = 0.12, type = 'sine', vol = 0.2, delay = 0) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + delay;
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.05);
  }
  noise(dur = 0.2, vol = 0.3, freq = 800, q = 1, delay = 0) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + delay;
    const s = this.ctx.createBufferSource(); s.buffer = this.noiseBuf;
    const f = this.ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    s.connect(f); f.connect(g); g.connect(this.master); s.start(t); s.stop(t + dur + 0.05);
  }
  click() { this.tone(700, 0.06, 'triangle', 0.12); }
  beep(hi) { this.tone(hi ? 1040 : 620, hi ? 0.3 : 0.12, 'square', 0.14); }
  coin() { this.tone(1240, 0.08, 'sine', 0.18); this.tone(1860, 0.14, 'sine', 0.16, 0.06); }
  good() { [660, 880, 1320].forEach((f, i) => this.tone(f, 0.12, 'triangle', 0.16, i * 0.07)); }
  bad() { this.tone(220, 0.16, 'sawtooth', 0.16); this.tone(150, 0.22, 'sawtooth', 0.16, 0.09); }
  bell() { this.tone(880, 0.5, 'sine', 0.16); this.tone(1318, 0.6, 'sine', 0.1, 0.02); }
  thud(hard) { this.noise(hard ? 0.3 : 0.16, hard ? 0.5 : 0.28, 180, 0.7); this.tone(70, 0.25, 'sine', hard ? 0.5 : 0.3); }
  squeal() { this.noise(0.35, 0.14, 2600, 6); }
  door() { this.noise(0.5, 0.16, 1400, 0.8); }
  horn() { this.tone(330, 0.35, 'sawtooth', 0.1); this.tone(415, 0.35, 'sawtooth', 0.1); }
  fanfare() { [523, 659, 784, 1046, 784, 1046].forEach((f, i) => this.tone(f, 0.18, 'triangle', 0.18, i * 0.11)); }
  crash() { this.noise(0.7, 0.6, 240, 0.5); this.tone(55, 0.7, 'sine', 0.5); this.noise(0.5, 0.3, 3000, 2, 0.1); }
  startEngine() {
    if (!this.ctx || this.engineNodes) return;
    const o1 = this.ctx.createOscillator(), o2 = this.ctx.createOscillator();
    o1.type = 'sawtooth'; o2.type = 'square';
    const f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 420;
    const g = this.ctx.createGain(); g.gain.value = 0;
    o1.connect(f); o2.connect(f); f.connect(g); g.connect(this.master);
    const ns = this.ctx.createBufferSource(); ns.buffer = this.noiseBuf; ns.loop = true;
    const nf = this.ctx.createBiquadFilter(); nf.type = 'bandpass'; nf.frequency.value = 900; nf.Q.value = 0.6;
    const ng = this.ctx.createGain(); ng.gain.value = 0;
    ns.connect(nf); nf.connect(ng); ng.connect(this.master);
    o1.start(); o2.start(); ns.start();
    this.engineNodes = { o1, o2, g, ng, f };
  }
  updateEngine(speed, throttle, dt) {
    if (!this.engineNodes) return;
    const { o1, o2, g, ng, f } = this.engineNodes;
    const rpm = 52 + speed * 4.2 + throttle * 22;
    const t = this.ctx.currentTime;
    o1.frequency.setTargetAtTime(rpm, t, 0.08);
    o2.frequency.setTargetAtTime(rpm * 0.5, t, 0.08);
    f.frequency.setTargetAtTime(320 + speed * 26 + throttle * 260, t, 0.1);
    g.gain.setTargetAtTime(0.045 + throttle * 0.05 + speed * 0.0016, t, 0.1);
    ng.gain.setTargetAtTime(Math.min(0.06, speed * 0.0035), t, 0.15);
  }
  stopEngine() {
    if (!this.engineNodes) return;
    const { o1, o2, g, ng } = this.engineNodes;
    const t = this.ctx.currentTime;
    g.gain.setTargetAtTime(0, t, 0.1); ng.gain.setTargetAtTime(0, t, 0.1);
    setTimeout(() => { try { o1.stop(); o2.stop(); } catch (e) {} }, 400);
    this.engineNodes = null;
  }
}
export const audio = new AudioBus();
