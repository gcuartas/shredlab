import { CHORD_SHAPES } from '../../data/musicTheory'

export default function ChordDiagram({ name, isActive = false, onPlay }) {
  const frets = CHORD_SHAPES[name]
  if (!frets) return null

  // Calcula el traste inicial para acordes con cejilla/posición alta
  const playedFrets = frets.filter((f) => f > 0)
  const minFret = playedFrets.length ? Math.min(...playedFrets) : 1
  const maxFret = playedFrets.length ? Math.max(...playedFrets) : 1
  const baseFret = maxFret <= 4 ? 1 : minFret

  const numStrings = 6
  const numFrets = 4
  const startX = 20
  const startY = 26
  const stringGap = 16
  const fretGap = 20
  const width = startX * 2 + stringGap * (numStrings - 1)
  const height = startY + fretGap * numFrets + 14

  return (
    <button
      type="button"
      onClick={() => onPlay?.(name)}
      aria-label={`Play ${name} chord`}
      className={`group flex flex-col items-center gap-1.5 p-3 rounded-sm border transition-colors cursor-pointer select-none ${
        isActive
          ? 'bg-[#1a0f12] border-[#e5484d]'
          : 'bg-[#08080a] border-[#242427] hover:border-[#3f3f46]'
      }`}
    >
      <span
        className={`text-xs font-semibold tracking-tight ${
          isActive ? 'text-white' : 'text-zinc-200 group-hover:text-white'
        }`}
      >
        {name}
      </span>

      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="overflow-visible"
      >
        {/* Número de traste base si no empieza en 1 */}
        {baseFret > 1 && (
          <text
            x={startX - 10}
            y={startY + fretGap * 0.65}
            textAnchor="end"
            fill="#7d7d85"
            fontSize="10"
            fontWeight="600"
          >
            {baseFret}
          </text>
        )}

        {/* Cejuela (nut) o línea superior del traste */}
        <line
          x1={startX}
          y1={startY}
          x2={startX + stringGap * (numStrings - 1)}
          y2={startY}
          stroke={baseFret === 1 ? '#d4d4d8' : '#3f3f46'}
          strokeWidth={baseFret === 1 ? 3 : 1.5}
        />

        {/* Trastes horizontales */}
        {Array.from({ length: numFrets }, (_, i) => {
          const y = startY + (i + 1) * fretGap
          return (
            <line
              key={`fret-${i}`}
              x1={startX}
              y1={y}
              x2={startX + stringGap * (numStrings - 1)}
              y2={y}
              stroke="#2e2e33"
              strokeWidth={1}
            />
          )
        })}

        {/* Cuerdas verticales + marcadores X / O / punto */}
        {frets.map((fret, stringIdx) => {
          const x = startX + stringIdx * stringGap

          return (
            <g key={`str-${stringIdx}`}>
              <line
                x1={x}
                y1={startY}
                x2={x}
                y2={startY + fretGap * numFrets}
                stroke="#3f3f46"
                strokeWidth={1 + (5 - stringIdx) * 0.12}
              />

              {/* X (cuerda muteada) */}
              {fret === -1 && (
                <text
                  x={x}
                  y={startY - 8}
                  textAnchor="middle"
                  fill="#52525b"
                  fontSize="10"
                  fontWeight="600"
                >
                  ×
                </text>
              )}

              {/* O (cuerda al aire) */}
              {fret === 0 && (
                <circle
                  cx={x}
                  cy={startY - 11}
                  r={3.5}
                  fill="none"
                  stroke="#a1a1aa"
                  strokeWidth={1.2}
                />
              )}

              {/* Punto en el traste */}
              {fret > 0 && (
                <circle
                  cx={x}
                  cy={startY + (fret - baseFret + 0.5) * fretGap}
                  r={5.5}
                  fill={isActive ? '#e5484d' : '#d4d4d8'}
                />
              )}
            </g>
          )
        })}
      </svg>
    </button>
  )
}