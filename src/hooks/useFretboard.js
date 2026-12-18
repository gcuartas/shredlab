import { getScaleNotes, getSuggestedChords } from '../data/musicTheory'
import { useState, useRef, useCallback, useMemo, useEffect } from 'react'
import { playFretNote } from '../audio/fretboardAudio'

export function useFretboard() {
  const [root, setRoot] = useState('A') // A por defecto
  const [scale, setScale] = useState('minorPentatonic') // Minor Pentatonic por defecto
  const [fretCount, setFretCount] = useState(15)
  const [activeCell, setActiveCell] = useState(null)
  const timeoutRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  const scaleNotes = useMemo(() => getScaleNotes(root, scale), [root, scale])

  const suggestedChords = useMemo(
    () => getSuggestedChords(root, scale),
    [root, scale]
  )

  const isInScale = (note) => scaleNotes.includes(note)
  const isRoot = (note) => note === root

  const handlePlayNote = useCallback((stringNumber, fret) => {
    playFretNote(stringNumber, fret)
    setActiveCell(`${stringNumber}-${fret}`)

    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(() => {
      setActiveCell(null)
    }, 220)
  }, [])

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
    activeCell,
    handlePlayNote,
  }
}