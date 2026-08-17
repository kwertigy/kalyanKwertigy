let audioCtx = null
let lastPlayTime = 0

export function playHoverSound() {
  try {
    const now = Date.now()
    if (now - lastPlayTime < 70) return // Throttled for elegant row sweeps
    lastPlayTime = now

    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext
      if (AudioContextClass) {
        audioCtx = new AudioContextClass()
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume()
    }
    if (!audioCtx) return

    const t = audioCtx.currentTime

    // Premium dual-oscillator acoustic marimba / Apple UI tap
    const oscMain = audioCtx.createOscillator()
    const oscAir = audioCtx.createOscillator()
    const gain = audioCtx.createGain()
    const filter = audioCtx.createBiquadFilter()

    // Smooth, warm lowpass filter (drops from 1100Hz -> 350Hz)
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(1100, t)
    filter.frequency.exponentialRampToValueAtTime(350, t + 0.05)
    filter.Q.value = 0.5

    // Fundamental warm sine (440Hz -> 410Hz pitch micro-slide)
    oscMain.type = 'sine'
    oscMain.frequency.setValueAtTime(440, t)
    oscMain.frequency.exponentialRampToValueAtTime(410, t + 0.04)

    // Air overtone (1 octave higher at 880Hz -> 820Hz)
    oscAir.type = 'sine'
    oscAir.frequency.setValueAtTime(880, t)
    oscAir.frequency.exponentialRampToValueAtTime(820, t + 0.04)

    // Ultra-soft, premium whisper gain envelope (0.014 max gain)
    gain.gain.setValueAtTime(0.0001, t)
    gain.gain.linearRampToValueAtTime(0.014, t + 0.004) // Silky soft 4ms attack
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.055) // Organic 55ms decay

    oscMain.connect(filter)
    oscAir.connect(filter)
    filter.connect(gain)
    gain.connect(audioCtx.destination)

    oscMain.start(t)
    oscAir.start(t)

    oscMain.stop(t + 0.06)
    oscAir.stop(t + 0.06)
  } catch {
    // Ignore autoplay restrictions
  }
}
