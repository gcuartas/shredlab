import { useState, useEffect, useMemo } from 'react'
import {
  NOTES,
  SCALES,
  getScaleNotes,
  getSuggestedChords,
  getProgressionsForScale,
} from '../../data/musicTheory'
import {
  playChordStrum,
  playScalePreview,
  stopImprovPlayback,
} from '../../audio/improvAudio'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { useTuning } from '../../hooks/useTuning'
import Select from '../../ui/Select'
import ChordDiagram from './ChordDiagram'

export default function Improv() {
  const [root, setRoot] = useLocalStorage('shredlab:fretboard:root', 'A')
  const [scale, setScale] = useLocalStorage('shredlab:fretboard:scale', 'minorPentatonic')
  const { activeTuning } = useTuning()

  const [activeChord, setActiveChord] = useState(null)
  const [isPlayingScale, setIsPlayingScale] = useState(false)
  const [activeNote, setActiveNote] = useState(null)

  const scaleNotes = useMemo(() => getScaleNotes(root, scale), [root, scale])
  const suggestedChords = useMemo(
    () => getSuggestedChords(root, scale),
    [root, scale]
  )
  const progressions = useMemo(
    () => getProgressionsForScale(root, scale),
    [root, scale]
  )

  useEffect(() => {
    return () => stopImprovPlayback()
  }, [])

  const handlePlayChord = (chordName) => {
    setActiveChord(chordName)
    playChordStrum(chordName, activeTuning)
    setTimeout(() => {
      setActiveChord((prev) => (prev === chordName ? null : prev))
    }, 650)
  }

  const handleToggleScale = () => {
    if (isPlayingScale) {
      stopImprovPlayback()
      setIsPlayingScale(false)
      setActiveNote(null)
      return
    }

    setIsPlayingScale(true)
    playScalePreview(
      root,
      scale,
      (noteName) => setActiveNote(noteName),
      () => {
        setTimeout(() => {
          setIsPlayingScale(false)
          setActiveNote(null)
        }, 260)
      }
    )
  }

  return (
    <section className="w-full max-w-280 mx-auto bg-[#0c0c0d] border border-[#242427] rounded-sm p-6 sm:p-8 flex flex-col gap-6 box-border">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#1c1c1f] pb-4">
        <div className="flex flex-col items-start gap-1">
          <h2 className="text-lg font-semibold tracking-tight text-zinc-100 leading-none">
            Improv
          </h2>
          <span className="text-xs font-medium text-[#7d7d85]">
            Progressions, chord voicings & scale preview
          </span>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <Select
            value={root}
            onChange={(e) => setRoot(e.target.value)}
            ariaLabel="Root note"
            className="w-20"
          >
            {NOTES.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </Select>

          <Select
            value={scale}
            onChange={(e) => setScale(e.target.value)}
            ariaLabel="Scale"
            className="w-48"
          >
            {Object.entries(SCALES).map(([key, item]) => (
              <option key={key} value={key}>
                {item.label}
              </option>
            ))}
          </Select>

          <button
            type="button"
            onClick={handleToggleScale}
            className={`h-10 px-4 rounded-sm text-xs font-semibold tracking-[0.04em] uppercase border transition-colors cursor-pointer ${
              isPlayingScale
                ? 'bg-[#1f1f23] border-[#e5484d] text-white'
                : 'bg-[#e5484d] border-transparent text-white hover:bg-[#d63e43]'
            }`}
          >
            {isPlayingScale ? 'Stop scale' : 'Play scale'}
          </button>
        </div>
      </div>

      {/* Scale notes strip */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[11px] font-medium text-[#7d7d85] mr-1">
          Scale tones
        </span>
        {scaleNotes.map((n) => {
          const isCurrent = activeNote === n
          const isRoot = n === root
          return (
            <span
              key={n}
              className={`px-2.5 py-1 rounded-sm text-xs font-semibold tabular-nums border transition-colors ${
                isCurrent
                  ? 'bg-[#e5484d] border-[#e5484d] text-white'
                  : isRoot
                  ? 'bg-[#1a0f12] border-[#e5484d]/60 text-zinc-100'
                  : 'bg-[#08080a] border-[#242427] text-[#b5b5bd]'
              }`}
            >
              {n}
            </span>
          )
        })}
      </div>

      {/* Diatonic Progressions */}
      <div className="flex flex-col gap-3">
        <h3 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#7d7d85]">
          Suggested Progressions
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {progressions.map((prog) => (
            <div
              key={prog.name}
              className="bg-[#08080a] border border-[#242427] rounded-sm p-4 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-zinc-200">
                  {prog.name}
                </span>
                <span className="text-[11px] font-medium text-[#7d7d85]">
                  {prog.numerals.join(' – ')}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {prog.chords.map((chord, idx) => (
                  <button
                    key={`${prog.name}-${chord}-${idx}`}
                    type="button"
                    onClick={() => handlePlayChord(chord)}
                    className={`px-3 py-1.5 rounded-sm text-xs font-semibold tabular-nums border transition-colors cursor-pointer ${
                      activeChord === chord
                        ? 'bg-[#e5484d] border-[#e5484d] text-white'
                        : 'bg-[#111113] border-[#242427] text-zinc-200 hover:border-[#3f3f46]'
                    }`}
                  >
                    {chord}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chord Diagrams (SVG) */}
      <div className="flex flex-col gap-3 border-t border-[#1c1c1f] pt-4">
        <h3 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#7d7d85]">
          Chord Voicings (click to strum)
        </h3>
        <div className="flex flex-wrap items-center gap-3">
          {suggestedChords.map((chord) => (
            <ChordDiagram
              key={chord}
              name={chord}
              isActive={activeChord === chord}
              onPlay={handlePlayChord}
            />
          ))}
        </div>
      </div>
    </section>
  )
}