// Sound effects, synthesised on the fly (no audio files).

let audioContext

function getAudioContext() {
  audioContext = audioContext || new (window.AudioContext || window.webkitAudioContext)()
  return audioContext
}

export function beep(frequency, duration = .08, waveform = 'square', volume = .04) {
  try {
    const audio = getAudioContext()
    const oscillator = audio.createOscillator(), gain = audio.createGain()
    oscillator.type = waveform
    oscillator.frequency.value = frequency
    gain.gain.setValueAtTime(volume, audio.currentTime)
    gain.gain.exponentialRampToValueAtTime(.0001, audio.currentTime + duration)
    oscillator.connect(gain).connect(audio.destination)
    oscillator.start()
    oscillator.stop(audio.currentTime + duration)
  } catch (e) {}
}

export function playMelody(notes) {
  notes.forEach((note, i) => setTimeout(() => beep(note, .16, 'triangle', .07), i * 130))
}

export function playCatChirp() {
  try {
    const audio = getAudioContext()
    const now = audio.currentTime, oscillator = audio.createOscillator(), gain = audio.createGain()
    oscillator.type = 'sine'
    oscillator.frequency.setValueAtTime(620, now)
    oscillator.frequency.linearRampToValueAtTime(980, now + .12)
    oscillator.frequency.linearRampToValueAtTime(760, now + .38)
    gain.gain.setValueAtTime(.0001, now)
    gain.gain.linearRampToValueAtTime(.16, now + .05)
    gain.gain.exponentialRampToValueAtTime(.0001, now + .45)
    oscillator.connect(gain).connect(audio.destination)
    oscillator.start(now)
    oscillator.stop(now + .5)
  } catch (e) {}
}
