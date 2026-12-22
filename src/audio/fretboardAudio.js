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

  const osc = ctx.createOscillator()
  const filter = ctx.createBiquadFilter()
  const gain = ctx.createGain()

  osc.type = 'triangle'
  osc.frequency.setValueAtTime(frequency, now)

  filter.type = 'lowpass'
  filter.frequency.setValueAtTime(frequency * 4, now)
  filter.frequency.exponentialRampToValueAtTime(frequency * 1.2, now + 0.6)

  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.linearRampToValueAtTime(0.28, now + 0.012)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.85)

  osc.connect(filter)
  filter.connect(gain)
  gain.connect(ctx.destination)

  osc.start(now)
  osc.stop(now + 0.9)
}