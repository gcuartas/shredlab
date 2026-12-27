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

// 10 presets de afinación (cuerda 1 -> cuerda 6, usando sostenidos para coincidir con NOTES)
export const TUNING_PRESETS = {
  eStandard: {
    label: 'E Standard',
    strings: [
      { string: 1, note: 'E', octave: 4 },
      { string: 2, note: 'B', octave: 3 },
      { string: 3, note: 'G', octave: 3 },
      { string: 4, note: 'D', octave: 3 },
      { string: 5, note: 'A', octave: 2 },
      { string: 6, note: 'E', octave: 2 },
    ],
  },
  dropD: {
    label: 'Drop D',
    strings: [
      { string: 1, note: 'E', octave: 4 },
      { string: 2, note: 'B', octave: 3 },
      { string: 3, note: 'G', octave: 3 },
      { string: 4, note: 'D', octave: 3 },
      { string: 5, note: 'A', octave: 2 },
      { string: 6, note: 'D', octave: 2 },
    ],
  },
  ebStandard: {
    label: 'Eb Standard',
    strings: [
      { string: 1, note: 'D#', octave: 4 },
      { string: 2, note: 'A#', octave: 3 },
      { string: 3, note: 'F#', octave: 3 },
      { string: 4, note: 'C#', octave: 3 },
      { string: 5, note: 'G#', octave: 2 },
      { string: 6, note: 'D#', octave: 2 },
    ],
  },
  dropDb: {
    label: 'Drop Db',
    strings: [
      { string: 1, note: 'D#', octave: 4 },
      { string: 2, note: 'A#', octave: 3 },
      { string: 3, note: 'F#', octave: 3 },
      { string: 4, note: 'C#', octave: 3 },
      { string: 5, note: 'G#', octave: 2 },
      { string: 6, note: 'C#', octave: 2 },
    ],
  },
  dStandard: {
    label: 'D Standard',
    strings: [
      { string: 1, note: 'D', octave: 4 },
      { string: 2, note: 'A', octave: 3 },
      { string: 3, note: 'F', octave: 3 },
      { string: 4, note: 'C', octave: 3 },
      { string: 5, note: 'G', octave: 2 },
      { string: 6, note: 'D', octave: 2 },
    ],
  },
  dropC: {
    label: 'Drop C',
    strings: [
      { string: 1, note: 'D', octave: 4 },
      { string: 2, note: 'A', octave: 3 },
      { string: 3, note: 'F', octave: 3 },
      { string: 4, note: 'C', octave: 3 },
      { string: 5, note: 'G', octave: 2 },
      { string: 6, note: 'C', octave: 2 },
    ],
  },
  cStandard: {
    label: 'C Standard',
    strings: [
      { string: 1, note: 'C', octave: 4 },
      { string: 2, note: 'G', octave: 3 },
      { string: 3, note: 'D#', octave: 3 },
      { string: 4, note: 'A#', octave: 2 },
      { string: 5, note: 'F', octave: 2 },
      { string: 6, note: 'C', octave: 2 },
    ],
  },
  openG: {
    label: 'Open G',
    strings: [
      { string: 1, note: 'D', octave: 4 },
      { string: 2, note: 'B', octave: 3 },
      { string: 3, note: 'G', octave: 3 },
      { string: 4, note: 'D', octave: 3 },
      { string: 5, note: 'G', octave: 2 },
      { string: 6, note: 'D', octave: 2 },
    ],
  },
  openD: {
    label: 'Open D',
    strings: [
      { string: 1, note: 'D', octave: 4 },
      { string: 2, note: 'A', octave: 3 },
      { string: 3, note: 'F#', octave: 3 },
      { string: 4, note: 'D', octave: 3 },
      { string: 5, note: 'A', octave: 2 },
      { string: 6, note: 'D', octave: 2 },
    ],
  },
  dadgad: {
    label: 'DADGAD',
    strings: [
      { string: 1, note: 'D', octave: 4 },
      { string: 2, note: 'A', octave: 3 },
      { string: 3, note: 'G', octave: 3 },
      { string: 4, note: 'D', octave: 3 },
      { string: 5, note: 'A', octave: 2 },
      { string: 6, note: 'D', octave: 2 },
    ],
  },
}

// Intervalos en semitonos desde la nota raíz (0)
export const SCALES = {
  minorPentatonic: {
    label: 'Minor Pentatonic',
    intervals: [0, 3, 5, 7, 10],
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
    label: 'Natural Minor (Aeolian)',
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
    label: 'Major (Ionian)',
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
  dorian: {
    label: 'Dorian',
    intervals: [0, 2, 3, 5, 7, 9, 10],
    chords: [
      { offset: 0, suffix: 'm' },
      { offset: 2, suffix: 'm' },
      { offset: 3, suffix: '' },
      { offset: 5, suffix: '' },
      { offset: 7, suffix: 'm' },
      { offset: 10, suffix: '' },
    ],
  },
  phrygian: {
    label: 'Phrygian',
    intervals: [0, 1, 3, 5, 7, 8, 10],
    chords: [
      { offset: 0, suffix: 'm' },
      { offset: 1, suffix: '' },
      { offset: 3, suffix: '' },
      { offset: 5, suffix: 'm' },
      { offset: 8, suffix: '' },
      { offset: 10, suffix: 'm' },
    ],
  },
  lydian: {
    label: 'Lydian',
    intervals: [0, 2, 4, 6, 7, 9, 11],
    chords: [
      { offset: 0, suffix: '' },
      { offset: 2, suffix: '' },
      { offset: 4, suffix: 'm' },
      { offset: 7, suffix: '' },
      { offset: 9, suffix: 'm' },
      { offset: 11, suffix: 'm' },
    ],
  },
  mixolydian: {
    label: 'Mixolydian',
    intervals: [0, 2, 4, 5, 7, 9, 10],
    chords: [
      { offset: 0, suffix: '' },
      { offset: 2, suffix: 'm' },
      { offset: 5, suffix: '' },
      { offset: 7, suffix: 'm' },
      { offset: 9, suffix: 'm' },
      { offset: 10, suffix: '' },
    ],
  },
  locrian: {
    label: 'Locrian',
    intervals: [0, 1, 3, 5, 6, 8, 10],
    chords: [
      { offset: 0, suffix: 'dim' },
      { offset: 1, suffix: '' },
      { offset: 3, suffix: 'm' },
      { offset: 5, suffix: 'm' },
      { offset: 6, suffix: '' },
      { offset: 8, suffix: '' },
    ],
  },
  minorBlues: {
    label: 'Minor Blues',
    intervals: [0, 3, 5, 6, 7, 10],
    chords: [
      { offset: 0, suffix: '7' },
      { offset: 5, suffix: '7' },
      { offset: 7, suffix: '7' },
    ],
  },
  harmonicMinor: {
    label: 'Harmonic Minor',
    intervals: [0, 2, 3, 5, 7, 8, 11],
    chords: [
      { offset: 0, suffix: 'm' },
      { offset: 5, suffix: 'm' },
      { offset: 7, suffix: '' },
      { offset: 8, suffix: '' },
    ],
  },
  melodicMinor: {
    label: 'Melodic Minor',
    intervals: [0, 2, 3, 5, 7, 9, 11],
    chords: [
      { offset: 0, suffix: 'm' },
      { offset: 2, suffix: 'm' },
      { offset: 5, suffix: '' },
      { offset: 7, suffix: '' },
    ],
  },
  phrygianDominant: {
    label: 'Phrygian Dominant',
    intervals: [0, 1, 4, 5, 7, 8, 10],
    chords: [
      { offset: 0, suffix: '' },
      { offset: 1, suffix: '' },
      { offset: 5, suffix: 'm' },
      { offset: 8, suffix: '' },
      { offset: 10, suffix: 'm' },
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

// Progresiones clásicas agrupadas por cualidad de la escala
export const PROGRESSIONS = {
  major: [
    { name: 'Pop / Classic', numerals: ['I', 'V', 'vi', 'IV'], degrees: [{ offset: 0, suffix: '' }, { offset: 7, suffix: '' }, { offset: 9, suffix: 'm' }, { offset: 5, suffix: '' }] },
    { name: '50s Progression', numerals: ['I', 'vi', 'IV', 'V'], degrees: [{ offset: 0, suffix: '' }, { offset: 9, suffix: 'm' }, { offset: 5, suffix: '' }, { offset: 7, suffix: '' }] },
    { name: 'Bluesy Rock', numerals: ['I', 'IV', 'V', 'IV'], degrees: [{ offset: 0, suffix: '' }, { offset: 5, suffix: '' }, { offset: 7, suffix: '' }, { offset: 5, suffix: '' }] },
    { name: 'Jazz Turnaround', numerals: ['ii', 'V', 'I'], degrees: [{ offset: 2, suffix: 'm' }, { offset: 7, suffix: '' }, { offset: 0, suffix: '' }] },
  ],
  minor: [
    { name: 'Minor Pop / Rock', numerals: ['i', 'bVII', 'bVI', 'bVII'], degrees: [{ offset: 0, suffix: 'm' }, { offset: 10, suffix: '' }, { offset: 8, suffix: '' }, { offset: 10, suffix: '' }] },
    { name: 'Classic Minor', numerals: ['i', 'iv', 'v'], degrees: [{ offset: 0, suffix: 'm' }, { offset: 5, suffix: 'm' }, { offset: 7, suffix: 'm' }] },
    { name: 'Andalusian', numerals: ['i', 'bVII', 'bVI', 'V'], degrees: [{ offset: 0, suffix: 'm' }, { offset: 10, suffix: '' }, { offset: 8, suffix: '' }, { offset: 7, suffix: '' }] },
    { name: '12-Bar Feel', numerals: ['i', 'i', 'iv', 'i', 'v', 'iv'], degrees: [{ offset: 0, suffix: 'm' }, { offset: 0, suffix: 'm' }, { offset: 5, suffix: 'm' }, { offset: 0, suffix: 'm' }, { offset: 7, suffix: 'm' }, { offset: 5, suffix: 'm' }] },
  ],
}

// Trastes de cuerda 6 (grave) -> cuerda 1 (aguda). -1 = X, 0 = open
export const CHORD_SHAPES = {
  // Major
  'C':  [-1, 3, 2, 0, 1, 0],
  'C#': [-1, 4, 6, 6, 6, 4],
  'D':  [-1, -1, 0, 2, 3, 2],
  'D#': [-1, 6, 8, 8, 8, 6],
  'E':  [0, 2, 2, 1, 0, 0],
  'F':  [1, 3, 3, 2, 1, 1],
  'F#': [2, 4, 4, 3, 2, 2],
  'G':  [3, 2, 0, 0, 0, 3],
  'G#': [4, 6, 6, 5, 4, 4],
  'A':  [-1, 0, 2, 2, 2, 0],
  'A#': [-1, 1, 3, 3, 3, 1],
  'B':  [-1, 2, 4, 4, 4, 2],

  // Minor
  'Cm':  [-1, 3, 5, 5, 4, 3],
  'C#m': [-1, 4, 6, 6, 5, 4],
  'Dm':  [-1, -1, 0, 2, 3, 1],
  'D#m': [-1, 6, 8, 8, 7, 6],
  'Em':  [0, 2, 2, 0, 0, 0],
  'Fm':  [1, 3, 3, 1, 1, 1],
  'F#m': [2, 4, 4, 2, 2, 2],
  'Gm':  [3, 5, 5, 3, 3, 3],
  'G#m': [4, 6, 6, 4, 4, 4],
  'Am':  [-1, 0, 2, 2, 1, 0],
  'A#m': [-1, 1, 3, 3, 2, 1],
  'Bm':  [-1, 2, 4, 4, 3, 2],

  // Dominant 7 (for Minor Blues)
  'C7':  [-1, 3, 2, 3, 1, 0],
  'C#7': [-1, 4, 6, 4, 6, 4],
  'D7':  [-1, -1, 0, 2, 1, 2],
  'D#7': [-1, 6, 8, 6, 8, 6],
  'E7':  [0, 2, 0, 1, 0, 0],
  'F7':  [1, 3, 1, 2, 1, 1],
  'F#7': [2, 4, 2, 3, 2, 2],
  'G7':  [3, 2, 0, 0, 0, 1],
  'G#7': [4, 6, 4, 5, 4, 4],
  'A7':  [-1, 0, 2, 0, 2, 0],
  'A#7': [-1, 1, 3, 1, 3, 1],
  'B7':  [-1, 2, 1, 2, 0, 2],
}

export function getProgressionsForScale(root, scaleKey) {
  const rootIndex = NOTES.indexOf(root)
  if (rootIndex === -1) return []

  const majorScales = ['major', 'majorPentatonic', 'lydian', 'mixolydian']
  const family = majorScales.includes(scaleKey) ? 'major' : 'minor'

  return PROGRESSIONS[family].map((prog) => ({
    ...prog,
    chords: prog.degrees.map(({ offset, suffix }) => `${NOTES[(rootIndex + offset) % 12]}${suffix}`),
  }))
}