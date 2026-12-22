import { getScaleNotes, getSuggestedChords } from '../data/musicTheory'
import { useState, useRef, useCallback, useMemo, useEffect } from 'react'
import { playFretNote } from '../audio/fretboardAudio'
import { useLocalStorage } from './useLocalStorage'
import { useTuning } from './useTuning'

export function useFretboard() {
  const [root, setRoot] = useLocalStorage('shredlab:fretboard:root', 'A')
  const [scale, setScale] = useLocalStorage('shredlab:fretboard:scale', 'minorPentatonic')
  const [fretCount, setFretCount] = useLocalStorage('shredlab:fretboard:fretCount', 15)
  const [activeCell, setActiveCell] = useState(null)
  const timeoutRef = useRef(null)

  const {
    presetId,
    selectPreset,
    customStrings,
    updateCustomString,
    activeTuning,
  } = useTuning()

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

  const handlePlayNote = useCallback((stringNumber, fret, openNote, openOctave) => {
    playFretNote(stringNumber, fret, openNote, openOctave)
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
    presetId,
    selectPreset,
    customStrings,
    updateCustomString,
    activeTuning,
  }
}