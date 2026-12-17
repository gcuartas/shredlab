import { useState, useMemo } from 'react'
import { getScaleNotes, getSuggestedChords } from '../data/musicTheory'

export function useFretboard() {
  const [root, setRoot] = useState('A') // A por defecto
  const [scale, setScale] = useState('minorPentatonic') // Minor Pentatonic por defecto
  const [fretCount, setFretCount] = useState(15) 

  const scaleNotes = useMemo(() => getScaleNotes(root, scale), [root, scale])

  const suggestedChords = useMemo(
    () => getSuggestedChords(root, scale),
    [root, scale]
  )

  const isInScale = (note) => scaleNotes.includes(note)
  const isRoot = (note) => note === root

  return {
    root,
    setRoot,
    scale,
    setScale,
    fretCount,
    setFretCount,
    scaleNotes,
    suggestedChords,
    isInScale,
    isRoot,
  }
}