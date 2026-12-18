import {
  NOTES,
  STANDARD_TUNING,
  SCALES,
  FRET_MARKERS,
  getNoteAt,
} from '../../data/musicTheory'
import { useFretboard } from '../../hooks/useFretboard'

const FRET_OPTIONS = [12, 15, 24]

export default function Fretboard() {
  const {
    root,
    setRoot,
    scale,
    setScale,
    fretCount,
    setFretCount,
    suggestedChords,
    isInScale,
    isRoot,
    activeCell,
    handlePlayNote,
  } = useFretboard()

  const frets = Array.from({ length: fretCount + 1 }, (_, i) => i)

  return (
    <section className="w-full max-w-[1120px] mx-auto bg-[#0c0c0d] border border-[#242427] rounded-[4px] p-6 sm:p-8 flex flex-col gap-6 box-border">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#1c1c1f] pb-4">
        <div className="flex flex-col items-start gap-1">
          <h2 className="text-lg font-semibold tracking-tight text-zinc-100 leading-none">
            Fretboard
          </h2>
          <span className="text-xs font-medium text-[#7d7d85]">
            Standard tuning · E A D G B E
          </span>
        </div>

        {/* Controls: Root, Scale, Frets (all h-10) */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <select
              value={root}
              onChange={(e) => setRoot(e.target.value)}
              aria-label="Root note"
              className="h-10 pl-3 pr-8 appearance-none bg-[#0c0c0d] border border-[#242427] rounded-[4px] text-xs font-medium text-zinc-200 cursor-pointer outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#e5484d]"
            >
              {NOTES.map((note) => (
                <option key={note} value={note}>
                  {note}
                </option>
              ))}
            </select>
            <svg
              className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#7d7d85]"
              viewBox="0 0 16 16"
              fill="none"
            >
              <path
                d="M4 6l4 4 4-4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="relative">
            <select
              value={scale}
              onChange={(e) => setScale(e.target.value)}
              aria-label="Scale"
              className="h-10 pl-3 pr-8 appearance-none bg-[#0c0c0d] border border-[#242427] rounded-[4px] text-xs font-medium text-zinc-200 cursor-pointer outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#e5484d]"
            >
              {Object.entries(SCALES).map(([key, item]) => (
                <option key={key} value={key}>
                  {item.label}
                </option>
              ))}
            </select>
            <svg
              className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#7d7d85]"
              viewBox="0 0 16 16"
              fill="none"
            >
              <path
                d="M4 6l4 4 4-4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="flex items-center h-10 bg-[#0c0c0d] border border-[#242427] rounded-[4px] p-0.5 gap-0.5">
            {FRET_OPTIONS.map((count) => {
              const active = fretCount === count
              return (
                <button
                  key={count}
                  onClick={() => setFretCount(count)}
                  className={`h-full px-3 text-xs font-medium tabular-nums rounded-[3px] border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1f1f23] border-[#e5484d] text-white'
                      : 'bg-transparent border-transparent text-[#7d7d85] hover:text-zinc-300'
                  }`}
                >
                  {count}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Horizontal Fretboard */}
      <div className="overflow-x-auto pb-2">
        <div className="min-w-[780px] bg-[#08080a] border border-[#242427] rounded-[4px] p-4 flex flex-col gap-1">
          {/* Fret numbers row */}
          <div className="flex items-center mb-1">
            {frets.map((fret) => (
              <div
                key={fret}
                className={`flex-1 text-center text-[10px] font-medium tabular-nums text-[#52525b] ${
                  fret === 0 ? 'min-w-[40px] max-w-[40px]' : ''
                }`}
              >
                {fret === 0 ? 'Open' : fret}
              </div>
            ))}
          </div>

{/* Strings */}
          <div className="flex flex-col">
            {STANDARD_TUNING.map(({ string, note: openNote }) => (
              <div key={string} className="flex items-center h-9 relative">
                {frets.map((fret) => {
                  const note = getNoteAt(openNote, fret)
                  const active = isInScale(note)
                  const rootNote = isRoot(note)
                  const isActive = activeCell === `${string}-${fret}`

                  return (
                    <div
                      key={fret}
                      className={`relative flex-1 h-full flex items-center justify-center ${
                        fret === 0
                          ? 'min-w-[40px] max-w-[40px] border-r-2 border-[#3f3f46]'
                          : 'border-r border-[#1c1c1f]'
                      }`}
                    >
                      {/* String line */}
                      <div
                        className="absolute inset-x-0 top-1/2 -translate-y-1/2 bg-[#2e2e33]"
                        style={{
                          height: `${1 + (string - 1) * 0.25}px`,
                        }}
                      />

                      {/* Note dot (filled red for root, outlined for scale tones) */}
                      {active && (
                        <button
                          type="button"
                          onClick={() => handlePlayNote(string, fret)}
                          className={`relative z-10 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-semibold tabular-nums border cursor-pointer select-none transition-transform duration-150 ${
                            isActive
                              ? 'scale-110 ring-2 ring-[#e5484d]/70'
                              : 'hover:scale-105'
                          } ${
                            rootNote
                              ? 'bg-[#e5484d] border-[#e5484d] text-white'
                              : 'bg-[#08080a] border-[#3a3a42] text-[#b5b5bd]'
                          }`}
                        >
                          {note}
                        </button>
                      )}
                    </div>
                  )
                })}
              </div>
            ))}
          </div>

          {/* Inlay marker dots row */}
          <div className="flex items-center mt-1 h-4">
            {frets.map((fret) => {
              const isMarker = FRET_MARKERS.includes(fret)
              const isDouble = fret === 12 || fret === 24

              return (
                <div
                  key={fret}
                  className={`flex-1 flex items-center justify-center gap-1 ${
                    fret === 0 ? 'min-w-[40px] max-w-[40px]' : ''
                  }`}
                >
                  {isMarker && (
                    <>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2e2e33]" />
                      {isDouble && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2e2e33]" />
                      )}
                    </>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Footer: Suggested Chords (left-aligned) + Legend */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-t border-[#1c1c1f] pt-4">
        <div className="flex flex-col items-start gap-2">
          <span className="text-[11px] font-medium text-[#7d7d85] text-left">
            Suggested chords
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {suggestedChords.map((chord) => (
              <span
                key={chord}
                className="px-2.5 py-1 bg-[#08080a] border border-[#242427] rounded-[4px] text-xs font-medium text-zinc-200 tabular-nums"
              >
                {chord}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4 text-[11px] font-medium text-[#7d7d85]">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#e5484d]" />
            <span>Root ({root})</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#08080a] border border-[#3a3a42]" />
            <span>Scale note</span>
          </div>
        </div>
      </div>
    </section>
  )
}