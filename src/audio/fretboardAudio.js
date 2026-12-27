import { getAudioContext } from './audioContext'
import { NOTES } from '../data/musicTheory'

// Frecuencias en Hz de las cuerdas al aire de una guitarra estándar (EADGBE)
const OPEN_STRING_FREQS = {
  1: 329.63, // E4
  2: 246.94, // B3
  3: 196.0,  // G3
  4: 146.83, // D3
  5: 110.0,  // A2
  6: 82.41,  // E2
}

function getFreqFromNote(note, octave) {
  const noteIndex = NOTES.indexOf(note)
  if (noteIndex === -1 || octave == null) return null
  const midi = (octave + 1) * 12 + noteIndex
  return 440 * Math.pow(2, (midi - 69) / 12)
}

export function playFretNote(stringNumber, fret, openNote, openOctave) {
  const baseFreq =
    getFreqFromNote(openNote, openOctave) ?? OPEN_STRING_FREQS[stringNumber]
  if (!baseFreq) return

  const ctx = getAudioContext()
  if (ctx.state === 'suspended') {
    ctx.resume()
  }

  const frequency = baseFreq * Math.pow(2, fret / 12)
  const now = ctx.currentTime

  // Compensación de volumen para notas graves (debajo de ~220 Hz)
  const bassBoost = frequency < 220 ? Math.min(1.5, 220 / frequency) : 1
  const peakGain = Math.min(0.45, 0.24 * bassBoost)

  // sawtooth (armónicos audibles en bocinas pequeñas) + triangle (cuerpo)
  const oscMain = ctx.createOscillator()
  const oscBody = ctx.createOscillator()
  const bodyGain = ctx.createGain()
  const filter = ctx.createBiquadFilter()
  const gain = ctx.createGain()

  oscMain.type = 'sawtooth'
  oscMain.frequency.setValueAtTime(frequency, now)

  oscBody.type = 'triangle'
  oscBody.frequency.setValueAtTime(frequency, now)
  bodyGain.gain.setValueAtTime(0.5, now)

  // Piso mínimo en el filtro para no ahogar armónicos en cuerdas graves
  const attackCutoff = Math.max(1400, frequency * 6)
  const decayCutoff = Math.max(420, frequency * 2.2)
  filter.type = 'lowpass'
  filter.Q.value = 1.2
  filter.frequency.setValueAtTime(attackCutoff, now)
  filter.frequency.exponentialRampToValueAtTime(decayCutoff, now + 0.55)

  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.linearRampToValueAtTime(peakGain, now + 0.01)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.95)

  oscMain.connect(filter)
  oscBody.connect(bodyGain)
  bodyGain.connect(filter)
  filter.connect(gain)
  gain.connect(ctx.destination)

  oscMain.start(now)
  oscBody.start(now)
  oscMain.stop(now + 1.0)
  oscBody.stop(now + 1.0)
}