import { useState, useEffect } from 'react'
import { useMetronome } from '../../hooks/useMetronome'
import { useSpaceShortcut } from '../../hooks/useKeyboardShortcut'

const TIME_SIGNATURES = [2, 3, 4, 6] // 2/4, 3/4, 4/4, 6/4

const SUBDIVISIONS = [
  { value: 1, label: '1/4' },
  { value: 2, label: '1/8' },
  { value: 3, label: '3' },
  { value: 4, label: '1/16' },
]

function getTempoMarking(bpm) {
  if (bpm < 60) return 'Largo'
  if (bpm < 76) return 'Adagio'
  if (bpm < 108) return 'Andante'
  if (bpm < 120) return 'Moderato'
  if (bpm < 156) return 'Allegro'
  if (bpm < 176) return 'Vivace'
  if (bpm < 200) return 'Presto'
  return 'Prestissimo'
}

export default function Metronome() {
  const {
    isRunning,
    bpm,
    beatsPerBar,
    subdivision,
    volume,
    currentBeat,
    togglePlay,
    setBpm,
    setBeatsPerBar,
    setSubdivision,
    setVolume,
    tapTempo,
    currentBar,
    isGapMuted,
    speedTrainer,
    updateSpeedTrainer,
    gapClick,
    updateGapClick,
  } = useMetronome()

  useSpaceShortcut(togglePlay)

  const [bpmInput, setBpmInput] = useState(String(bpm))

  // Si el BPM cambia por el slider, Tap Tempo o botones +/-, actualizamos el input
  useEffect(() => {
    setBpmInput(String(bpm))
  }, [bpm])


  useEffect(() => {
  const handleKeyDown = (e) => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return

    if (e.key === 'ArrowUp') {
      e.preventDefault()
      setBpm(bpm + (e.shiftKey ? 5 : 1))
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setBpm(bpm - (e.shiftKey ? 5 : 1))
    } else if (e.key.toLowerCase() === 't') {
      tapTempo()
    }
  }
  window.addEventListener('keydown', handleKeyDown)
  return () => window.removeEventListener('keydown', handleKeyDown)
  }, [bpm, setBpm, tapTempo])


  const commitBpmInput = () => {
    const parsed = parseInt(bpmInput, 10)
    if (Number.isNaN(parsed)) {
      setBpmInput(String(bpm)) // Si dejó el campo vacío o inválido, restauramos el actual
      return
    }
    const clamped = Math.min(240, Math.max(40, parsed))
    setBpm(clamped)
    setBpmInput(String(clamped))
  }

 return (
    <section className="bg-[#0c0c0d] border border-[#242427] rounded-sm p-6 sm:p-8 flex flex-col gap-6">
      {/* Header + Functional Beat LEDs */}
      <div className="flex items-center justify-between border-b border-[#1c1c1f] pb-4">
        <div className="flex flex-col items-start gap-1">
          <h2 className="text-lg font-semibold tracking-tight text-zinc-100 leading-none">
            Metronome
          </h2>
          <span className="text-[11px] font-medium text-[#7d7d85]">
            {getTempoMarking(bpm)}
          </span>
        </div>

        <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-400 tabular-nums">
          <span>Bar {currentBar}</span>
          {isRunning && isGapMuted && (
            <span className="px-2 py-0.5 rounded-sm bg-[#2e1820] border border-[#e5484d] text-[#f06065]">
              Gap
            </span>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          {Array.from({ length: beatsPerBar }).map((_, index) => {
            const isActive = currentBeat === index
            const isDownbeat = index === 0

            return (
              <div
                key={index}
                className={`h-2.5 w-2.5 rounded-full transition-colors duration-75 ${
                  isActive
                    ? isDownbeat
                      ? 'bg-white shadow-[0_0_6px_#ffffff]'
                      : 'bg-[#e5484d] shadow-[0_0_6px_#e5484d]'
                    : 'bg-[#2a1a1d]'
                }`}
              />
            )
          })}
        </div>
      </div>

      {/* Transport Row: Readout dominates, TAP is secondary */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_160px] gap-4">
        <div className="bg-[#08080a] border border-[#242427] rounded-sm p-3 sm:p-6 flex items-center justify-between gap-1 sm:gap-2">
          <div className="flex items-center gap-1 sm:gap-1.5">
            <button
              onClick={() => setBpm(bpm - 5)}
              className="h-9 w-9 sm:h-11 sm:w-11 rounded-sm bg-[#111113] border border-[#242427] text-zinc-400 text-xs sm:text-sm font-medium hover:text-zinc-100 hover:border-[#3f3f46] active:bg-[#1a1a1e] transition-colors cursor-pointer"
              aria-label="Decrease BPM by 5"
            >
              −5
            </button>
            <button
              onClick={() => setBpm(bpm - 1)}
              className="h-9 w-9 sm:h-11 sm:w-11 rounded-sm bg-[#111113] border border-[#242427] text-zinc-100 text-sm sm:text-base font-medium hover:border-[#3f3f46] active:bg-[#1a1a1e] transition-colors cursor-pointer"
              aria-label="Decrease BPM by 1"
            >
              −
            </button>
          </div>

          <div className="text-center flex flex-col items-center">
            <input
              type="text"
              inputMode="numeric"
              value={bpmInput}
              onChange={(e) => {
                const onlyNums = e.target.value.replace(/\D/g, '').slice(0, 3)
                setBpmInput(onlyNums)
              }}
              onBlur={commitBpmInput}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  commitBpmInput()
                  e.target.blur()
                }
              }}
              aria-label="BPM value"
              className="w-24 sm:w-40 bg-transparent text-center text-5xl sm:text-7xl font-semibold tracking-tight tabular-nums text-white leading-none outline-none border-b border-transparent focus:border-[#e5484d] transition-colors"
            />
            <span className="text-[11px] font-medium text-[#7d7d85] mt-1.5">
              BPM
            </span>
          </div>

          <div className="flex items-center gap-1 sm:gap-1.5">
            <button
              onClick={() => setBpm(bpm + 1)}
              className="h-9 w-9 sm:h-11 sm:w-11 rounded-sm bg-[#111113] border border-[#242427] text-zinc-100 text-sm sm:text-base font-medium hover:border-[#3f3f46] active:bg-[#1a1a1e] transition-colors cursor-pointer"
              aria-label="Increase BPM by 1"
            >
              +
            </button>
            <button
              onClick={() => setBpm(bpm + 5)}
              className="h-9 w-9 sm:h-11 sm:w-11 rounded-sm bg-[#111113] border border-[#242427] text-zinc-400 text-xs sm:text-sm font-medium hover:text-zinc-100 hover:border-[#3f3f46] active:bg-[#1a1a1e] transition-colors cursor-pointer"
              aria-label="Increase BPM by 5"
            >
              +5
            </button>
          </div>
        </div>

        <button
          onClick={tapTempo}
          className="min-h-22 md:min-h-30 rounded-sm bg-[#111113] border border-[#242427] hover:border-[#3f3f46] active:bg-[#1a1a1e] transition-colors flex flex-col items-center justify-center gap-0.5 cursor-pointer"
        >
          <span className="text-sm font-semibold tracking-[0.06em] text-zinc-100">
            TAP
          </span>
          <span className="text-[11px] font-medium text-[#7d7d85]">
            Tempo
          </span>
        </button>
      </div>

      {/* Controls Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-[#1c1c1f]">
        <div className="flex flex-col gap-2 text-left">
          <span className="text-[11px] font-medium text-[#7d7d85] text-left">
            Time signature
          </span>
          <div className="grid grid-cols-4 gap-1.5">
            {TIME_SIGNATURES.map((beats) => (
              <button
                key={beats}
                onClick={() => setBeatsPerBar(beats)}
                className={`h-10 rounded-sm text-xs font-medium border transition-colors cursor-pointer ${
                  beatsPerBar === beats
                    ? 'bg-[#1f1f23] text-white border-[#e5484d]'
                    : 'bg-transparent text-[#7d7d85] border-[#242427] hover:text-zinc-200 hover:border-[#3f3f46]'
                }`}
              >
                {beats}/4
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2 text-left">
          <span className="text-[11px] font-medium text-[#7d7d85] text-left">
            Subdivision
          </span>
          <div className="grid grid-cols-4 gap-1.5">
            {SUBDIVISIONS.map((sub) => (
              <button
                key={sub.value}
                onClick={() => setSubdivision(sub.value)}
                className={`h-10 rounded-sm text-xs font-medium border transition-colors cursor-pointer ${
                  subdivision === sub.value
                    ? 'bg-[#1f1f23] text-white border-[#e5484d]'
                    : 'bg-transparent text-[#7d7d85] border-[#242427] hover:text-zinc-200 hover:border-[#3f3f46]'
                }`}
              >
                {sub.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-1 text-left">
          <div className="flex justify-between text-[11px] font-medium text-[#7d7d85]">
            <span>Level</span>
            <span className="tabular-nums text-zinc-300">
              {Math.round(volume * 100)}%
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="studio-fader"
          />
        </div>
      </div>  

      {/* Practice Tools: Speed Trainer & Gap Click */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t border-[#1c1c1f]">
        {/* Speed Trainer */}
        <div className="bg-[#08080a] border border-[#242427] rounded-sm p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold tracking-wide text-zinc-200">
              Speed Trainer
            </span>
            <button
              type="button"
              onClick={() => updateSpeedTrainer({ enabled: !speedTrainer.enabled })}
              className={`px-2.5 py-1 rounded-sm text-[11px] font-medium border transition-colors cursor-pointer ${
                speedTrainer.enabled
                  ? 'bg-[#2e1820] text-[#f06065] border-[#e5484d]'
                  : 'bg-transparent text-[#7d7d85] border-[#242427] hover:text-zinc-200'
              }`}
            >
              {speedTrainer.enabled ? 'ON' : 'OFF'}
            </button>
          </div>
          <div className="grid grid-cols-3 gap-2 text-left">
            <label className="flex flex-col gap-1 text-[10px] text-[#7d7d85]">
              +BPM
              <input
                type="number"
                min="1"
                max="40"
                value={speedTrainer.stepBpm}
                onChange={(e) => updateSpeedTrainer({ stepBpm: Number(e.target.value) || 1 })}
                className="h-8 px-2 rounded-sm bg-[#111113] border border-[#242427] text-xs text-zinc-100 tabular-nums outline-none focus:border-[#e5484d]"
              />
            </label>
            <label className="flex flex-col gap-1 text-[10px] text-[#7d7d85]">
              Every bars
              <input
                type="number"
                min="1"
                max="32"
                value={speedTrainer.everyBars}
                onChange={(e) => updateSpeedTrainer({ everyBars: Number(e.target.value) || 1 })}
                className="h-8 px-2 rounded-sm bg-[#111113] border border-[#242427] text-xs text-zinc-100 tabular-nums outline-none focus:border-[#e5484d]"
              />
            </label>
            <label className="flex flex-col gap-1 text-[10px] text-[#7d7d85]">
              Target BPM
              <input
                type="number"
                min="40"
                max="240"
                value={speedTrainer.targetBpm}
                onChange={(e) => updateSpeedTrainer({ targetBpm: Number(e.target.value) || 160 })}
                className="h-8 px-2 rounded-sm bg-[#111113] border border-[#242427] text-xs text-zinc-100 tabular-nums outline-none focus:border-[#e5484d]"
              />
            </label>
          </div>
        </div>

        {/* Gap Click */}
        <div className="bg-[#08080a] border border-[#242427] rounded-sm p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold tracking-wide text-zinc-200">
              Gap Click
            </span>
            <button
              type="button"
              onClick={() => updateGapClick({ enabled: !gapClick.enabled })}
              className={`px-2.5 py-1 rounded-sm text-[11px] font-medium border transition-colors cursor-pointer ${
                gapClick.enabled
                  ? 'bg-[#2e1820] text-[#f06065] border-[#e5484d]'
                  : 'bg-transparent text-[#7d7d85] border-[#242427] hover:text-zinc-200'
              }`}
            >
              {gapClick.enabled ? 'ON' : 'OFF'}
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2 text-left">
            <label className="flex flex-col gap-1 text-[10px] text-[#7d7d85]">
              Play bars
              <input
                type="number"
                min="1"
                max="32"
                value={gapClick.playBars}
                onChange={(e) => updateGapClick({ playBars: Number(e.target.value) || 1 })}
                className="h-8 px-2 rounded-sm bg-[#111113] border border-[#242427] text-xs text-zinc-100 tabular-nums outline-none focus:border-[#e5484d]"
              />
            </label>
            <label className="flex flex-col gap-1 text-[10px] text-[#7d7d85]">
              Mute bars
              <input
                type="number"
                min="0"
                max="16"
                value={gapClick.muteBars}
                onChange={(e) => updateGapClick({ muteBars: Number(e.target.value) || 0 })}
                className="h-8 px-2 rounded-sm bg-[#111113] border border-[#242427] text-xs text-zinc-100 tabular-nums outline-none focus:border-[#e5484d]"
              />
            </label>
          </div>
        </div>
      </div>      

      {/* Primary CTA */}
      <button
        onClick={togglePlay}
        className={`w-full h-14 rounded-sm font-semibold text-sm tracking-[0.06em] uppercase transition-colors cursor-pointer ${
          isRunning
            ? 'bg-[#1c1c1f] text-[#e5484d] border border-[#e5484d] hover:bg-[#241618]'
            : 'bg-[#e5484d] text-white border-0 hover:bg-[#d63e43] active:bg-[#c93a3f]'
        }`}
      >
        {isRunning ? 'Stop' : 'Start'}
      </button>
    </section>
  )
}