import { playFretNote } from './fretboardAudio'
import { NOTES, SCALES, CHORD_SHAPES } from '../data/musicTheory'

let activeTimeouts = []

export function stopImprovPlayback() {
  activeTimeouts.forEach((id) => clearTimeout(id))
  activeTimeouts = []
}

// Rasguea un acorde (de cuerda 6 -> cuerda 1) con un ligero retraso de 150ms por cuerda
export function playChordStrum(chordName, activeTuning) {
  const frets = CHORD_SHAPES[chordName]
  if (!frets || !activeTuning) return

  // activeTuning viene de cuerda 1 -> 6, lo invertimos para rasguear de grave (6) a aguda (1)
  const stringsLowToHigh = [...activeTuning].reverse()

  stringsLowToHigh.forEach(({ string, note, octave }, idx) => {
    const fret = frets[idx]
    if (fret < 0) return

    const id = setTimeout(() => {
      playFretNote(string, fret, note, octave)
    }, idx * 150)
    activeTimeouts.push(id)
  })
}

// Toca la escala seleccionada nota por nota (sube y baja)
export function playScalePreview(root, scaleKey, onStep, onComplete, stepMs = 260) {
  stopImprovPlayback()
  const rootIndex = NOTES.indexOf(root)
  const scale = SCALES[scaleKey]
  if (rootIndex === -1 || !scale) return

  const ascending = [...scale.intervals, 12]
  const descending = [...scale.intervals].reverse()
  const sequence = [...ascending, ...descending]

  // Toca partiendo desde octava 3 para que se escuche nítida en cualquier bocina
  sequence.forEach((interval, idx) => {
    const totalSemitones = rootIndex + interval
    const noteName = NOTES[totalSemitones % 12]
    const octave = 3 + Math.floor(totalSemitones / 12)

    const id = setTimeout(() => {
      playFretNote(1, 0, noteName, octave)
      onStep?.(noteName, idx)

      if (idx === sequence.length - 1) {
        onComplete?.()
      }
    }, idx * stepMs)

    activeTimeouts.push(id)
  })
}