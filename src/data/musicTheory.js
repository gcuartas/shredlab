export const NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']

// Afinación estándar desde la cuerda 1 (la más aguda, arriba en diagramas) hasta la 6 (la más grave, abajo)
export const STANDARD_TUNING = [
  { string: 1, note: 'E', octave: 4 },
  { string: 2, note: 'B', octave: 3 },
  { string: 3, note: 'G', octave: 3 },
  { string: 4, note: 'D', octave: 3 },
  { string: 5, note: 'A', octave: 2 },
  { string: 6, note: 'E', octave: 2 },
]

// Intervalos en semitonos desde la nota raíz (0)
export const SCALES = {
  minorPentatonic: {
    label: 'Minor Pentatonic',
    intervals: [0, 3, 5, 7, 10],
    // Acordes sugeridos (grado en semitonos + sufijo)
    chords: [
      { offset: 0, suffix: 'm' },
      { offset: 3, suffix: '' },
      { offset: 5, suffix: 'm' },
      { offset: 7, suffix: 'm' },
      { offset: 10, suffix: '' },
    ],
  },
  majorPentatonic: {
    label: 'Major Pentatonic',
    intervals: [0, 2, 4, 7, 9],
    chords: [
      { offset: 0, suffix: '' },
      { offset: 2, suffix: 'm' },
      { offset: 5, suffix: '' },
      { offset: 7, suffix: '' },
      { offset: 9, suffix: 'm' },
    ],
  },
  minor: {
    label: 'Natural Minor',
    intervals: [0, 2, 3, 5, 7, 8, 10],
    chords: [
      { offset: 0, suffix: 'm' },
      { offset: 3, suffix: '' },
      { offset: 5, suffix: 'm' },
      { offset: 7, suffix: 'm' },
      { offset: 8, suffix: '' },
      { offset: 10, suffix: '' },
    ],
  },
  major: {
    label: 'Major',
    intervals: [0, 2, 4, 5, 7, 9, 11],
    chords: [
      { offset: 0, suffix: '' },
      { offset: 2, suffix: 'm' },
      { offset: 4, suffix: 'm' },
      { offset: 5, suffix: '' },
      { offset: 7, suffix: '' },
      { offset: 9, suffix: 'm' },
    ],
  },
}

// Marcas clásicas de puntos en el mástil (inlays)
export const FRET_MARKERS = [3, 5, 7, 9, 12, 15, 17, 19, 21, 24]

export function getNoteAt(openNote, fret) {
  const startIndex = NOTES.indexOf(openNote)
  return NOTES[(startIndex + fret) % 12]
}

export function getScaleNotes(root, scaleKey) {
  const rootIndex = NOTES.indexOf(root)
  const scale = SCALES[scaleKey]
  if (rootIndex === -1 || !scale) return []
  return scale.intervals.map((interval) => NOTES[(rootIndex + interval) % 12])
}

export function getSuggestedChords(root, scaleKey) {
  const rootIndex = NOTES.indexOf(root)
  const scale = SCALES[scaleKey]
  if (rootIndex === -1 || !scale) return []
  return scale.chords.map(({ offset, suffix }) => {
    const note = NOTES[(rootIndex + offset) % 12]
    return `${note}${suffix}`
  })
}