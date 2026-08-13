let audioCtx = null

export function playClickSound() {
  try {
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

    const osc = audioCtx.createOscillator()
    const gain = audioCtx.createGain()

    // Crisp, tactile UI click sound
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(750, audioCtx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(110, audioCtx.currentTime + 0.02)

    gain.gain.setValueAtTime(0.05, audioCtx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.025)

    osc.connect(gain)
    gain.connect(audioCtx.destination)

    osc.start(audioCtx.currentTime)
    osc.stop(audioCtx.currentTime + 0.025)
  } catch {
    // Ignore audio autoplay restrictions
  }
}
