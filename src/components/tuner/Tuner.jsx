import { NOTES, TUNING_PRESETS } from '../../data/musicTheory'
import { useTuner } from '../../hooks/useTuner'
import { useSpaceShortcut } from '../../hooks/useKeyboardShortcut'

export default function Tuner() {
  const {
    isListening,
    note,
    octave,
    frequency,
    cents,
    error,
    toggleListen,
    presetId,
    selectPreset,
    updateCustomString,
    activeTuning,
  } = useTuner()

  useSpaceShortcut(toggleListen)
  const hasSignal = isListening && frequency > 0
  const isInTune = hasSignal && Math.abs(cents) <= 5

  // Mapea cents (-50 a +50) a una posición porcentual (0% a 100%)
  const clampedCents = Math.max(-50, Math.min(50, cents))
  const markerPosition = hasSignal ? ((clampedCents + 50) / 100) * 100 : 50

  // De cuerda 6 (grave) a cuerda 1 (aguda)
  const displayStrings = [...activeTuning].reverse()

  const getTuningHint = () => {
    if (!hasSignal) return ''
    if (isInTune) return 'In tune'
    return cents < 0 ? '← Tune up' : 'Tune down →'
  }

  return (
    <section className="bg-[#0c0c0d] border border-[#242427] rounded-sm p-6 sm:p-8 flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#1c1c1f] pb-4">
        <div className="flex flex-col items-start gap-1">
          <h2 className="text-lg font-semibold tracking-tight text-zinc-100 leading-none">
            Tuner
          </h2>
          <span className="text-[11px] font-medium text-[#7d7d85]">
            A4 = 440 Hz
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <select
              value={presetId}
              onChange={(e) => selectPreset(e.target.value)}
              aria-label="Tuning preset"
              className="h-9 pl-3 pr-8 appearance-none bg-[#0c0c0d] border border-[#242427] rounded-sm text-xs font-medium text-zinc-200 cursor-pointer outline-none focus-visible:outline focus-visible:outline-[#e5484d]"
            >
              {Object.entries(TUNING_PRESETS).map(([key, item]) => (
                <option key={key} value={key}>
                  {item.label}
                </option>
              ))}
              <option value="custom">Custom</option>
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

          <div className="flex items-center gap-2">
            <span
              className={`h-2 w-2 rounded-full transition-colors ${
                isListening ? 'bg-[#e5484d]' : 'bg-[#2a1a1d]'
              }`}
            />
            <span className="text-[11px] font-medium text-[#7d7d85]">
              {isListening ? 'Mic active' : 'Standby'}
            </span>
          </div>
        </div>
      </div>

      {/* Custom Tuning Editor (6 strings, low E6 -> high E1) */}
      {presetId === 'custom' && (
        <div className="grid grid-cols-6 gap-2 bg-[#08080a] border border-[#242427] rounded-sm p-3">
          {displayStrings.map(({ string, note: strNote, octave: strOctave }) => (
            <label key={string} className="flex flex-col items-center gap-1">
              <span className="text-[10px] font-medium text-[#7d7d85]">
                Str {string}
              </span>
              <select
                value={strNote}
                onChange={(e) => updateCustomString(string, e.target.value, strOctave)}
                aria-label={`String ${string} note`}
                className="w-full h-8 px-1.5 bg-[#111113] border border-[#242427] rounded-sm text-xs font-medium text-zinc-100 text-center cursor-pointer outline-none focus:border-[#e5484d]"
              >
                {NOTES.map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
      )}

      {/* Target Strings Indicator (low 6 -> high 1) */}
      <div className="grid grid-cols-6 gap-2">
        {displayStrings.map(({ string, note: targetNote, octave: targetOctave }) => {
          const isMatched = hasSignal && note === targetNote && String(octave) === String(targetOctave)
          const isStringInTune = isMatched && isInTune

          return (
            <div
              key={string}
              className={`h-12 rounded-sm border flex flex-col items-center justify-center transition-colors ${
                isStringInTune
                  ? 'bg-[#2e1820] border-[#e5484d] text-white'
                  : isMatched
                  ? 'bg-[#1f1f23] border-[#3f3f46] text-zinc-100'
                  : 'bg-[#08080a] border-[#242427] text-[#7d7d85]'
              }`}
            >
              <span className="text-[9px] font-medium opacity-70">
                Str {string}
              </span>
              <span className="text-xs font-semibold tabular-nums leading-tight">
                {targetNote}
                <span className="text-[10px] font-normal opacity-75">
                  {targetOctave}
                </span>
              </span>
            </div>
          )
        })}
      </div>

      {/* Main Note Readout (fixed min-height so button never jumps) */}
      <div className="bg-[#08080a] border border-[#242427] rounded-sm p-8 flex flex-col items-center justify-center gap-2 min-h-50">
        {hasSignal ? (
          <>
            <div className="flex items-baseline gap-1">
              <span
                className={`text-7xl sm:text-8xl font-semibold tracking-tight tabular-nums leading-none transition-colors ${
                  isInTune ? 'text-white' : 'text-zinc-200'
                }`}
              >
                {note}
              </span>
              <span className="text-2xl font-medium text-[#7d7d85] tabular-nums">
                {octave}
              </span>
            </div>
            <span className="text-xs font-medium text-[#7d7d85] tabular-nums mt-1">
              {frequency.toFixed(1)} Hz
            </span>
          </>
        ) : (
          <span className="text-[13px] font-medium text-[#6b6b74]">
            {isListening ? 'Play a note to begin' : 'Press start to tune'}
          </span>
        )}
      </div>

      {/* Cents Meter */}
      <div className="flex flex-col gap-2">
        <div
          className={`flex justify-between text-[11px] font-medium tabular-nums transition-opacity ${
            hasSignal ? 'text-[#7d7d85] opacity-100' : 'text-[#52525b] opacity-60'
          }`}
        >
          <span>−50</span>
          <span>0</span>
          <span>+50</span>
        </div>

        <div className="relative h-8 bg-[#08080a] border border-[#242427] rounded-sm flex items-center overflow-hidden">
          {/* In-tune threshold band (±5 cents = 10% del ancho centrado) */}
          <div
            className={`absolute left-[45%] w-[10%] h-full border-x transition-colors duration-75 ${
              isInTune
                ? 'bg-[#e5484d]/25 border-[#e5484d]'
                : 'bg-[#161619] border-[#2e2e33]'
            }`}
          />

          {/* Fill bar from center (0) to needle position */}
          {hasSignal && !isInTune && (
            <div
              className={`absolute top-1.5 bottom-1.5 transition-colors duration-75 ${
                Math.abs(cents) <= 20 ? 'bg-[#b93338]/70' : 'bg-[#6e2125]/70'
              }`}
              style={{
                left: cents < 0 ? `${markerPosition}%` : '50%',
                width: `${Math.abs(markerPosition - 50)}%`,
              }}
            />
          )}

          {/* Center tick (0 cents) */}
          <div className="absolute left-1/2 -translate-x-1/2 h-full w-px bg-[#3f3f46]" />

          {/* Moving needle pointer */}
          {hasSignal && (
            <div
              className={`absolute top-1 bottom-1 w-1 rounded-[1px] -translate-x-1/2 ${
                isInTune ? 'bg-[#e5484d]' : 'bg-[#d4d4d8]'
              }`}
              style={{ left: `${markerPosition}%` }}
            />
          )}
        </div>

        {/* Cents readout & Tune up/down hint (no dot, fixed height) */}
        <div className="flex items-center justify-center gap-4 mt-2 min-h-6">
          {hasSignal && (
            <>
              <span
                className={`text-xs font-medium tabular-nums ${
                  isInTune ? 'text-[#e5484d]' : 'text-[#7d7d85]'
                }`}
              >
                {cents > 0 ? '+' : ''}{cents} cents
              </span>
              <span
                className={`text-xs font-medium ${
                  isInTune ? 'text-[#e5484d]' : 'text-zinc-400'
                }`}
              >
                {getTuningHint()}
              </span>
            </>
          )}
        </div>
      </div>

      {/* Error message (if mic permission denied) */}
      {error && (
        <p className="text-xs text-[#e5484d] bg-[#1a0f12] border border-[#4a1e24] rounded-sm px-3 py-2">
          {error}
        </p>
      )}

      {/* Primary CTA */}
      <button
        onClick={toggleListen}
        className={`w-full h-14 rounded-sm font-semibold text-sm tracking-[0.06em] uppercase transition-colors cursor-pointer outline-none focus:outline-none focus-visible:outline focus-visible:outline-[#e5484d] focus-visible:outline-offset-2 ${
          isListening
            ? 'bg-[#1f1f23] border border-[#3a3a42] text-zinc-200 hover:bg-[#27272c]'
            : 'bg-[#e5484d] border border-transparent text-white hover:bg-[#d63e43] active:bg-[#c93a3f]'
        }`}
      >
        {isListening ? 'Stop' : 'Start'}
      </button>
    </section>
  )
}