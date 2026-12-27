# ShredLab

A fast, zero-ad, zero-login browser-based guitar practice toolkit built with **React**, **Vite**, **Tailwind CSS**, and the native **Web Audio API**.

**Live Demo:** [https://shredlab.vercel.app](https://shredlab.vercel.app)

## Features (v1.6.0)

- **Metronome**
  - Drift-free Web Audio API lookahead scheduler (`25ms` interval / `0.1s` lookahead window)
  - Shared `AudioContext` singleton for consistent audio handling across tools
  - Editable BPM (`40–240`) with `±1` / `±5` steppers and dynamic tempo markings (*Largo*–*Prestissimo*)
  - Tap Tempo averaging the last 5 intervals (auto-resets after `2000ms`)
  - Time signatures (`2/4`, `3/4`, `4/4`, `6/4`) and subdivisions (`1/4`, `1/8`, triplets `3`, `1/16`)
  - **Speed Trainer:** automatically increases BPM by `+stepBpm` every `N` bars up to `targetBpm`
  - **Gap Click:** mutes clicks for `muteBars` after `playBars` to train internal timing while keeping visual cues running
  - **Bar Counter:** real-time bar readout with a `GAP` badge during muted bars
  - Distinct synthesized click levels for downbeat, main beats, and subdivisions
  - Custom flat studio fader for output level, functional beat LEDs, and keyboard shortcuts (`Space` play/stop, `↑`/`↓` ±1 BPM, `Shift + ↑`/`↓` ±5 BPM, `T` Tap Tempo)
- **Chromatic Tuner**
  - Real-time monophonic pitch detection via `AnalyserNode` (`2048`-sample buffer) and autocorrelation with parabolic interpolation
  - 5-frame moving average with a 3-frame outlier debounce to prevent glitch jumps
  - Voice processing disabled (`echoCancellation`, `autoGainControl`, `noiseSuppression`) to preserve guitar sustain
  - **10 Tuning Presets + Custom Mode:** shared with the Fretboard (`E Standard`, `Drop D`, `Eb Standard`, `Drop Db`, `D Standard`, `Drop C`, `C Standard`, `Open G`, `Open D`, `DADGAD`, and `Custom`)
  - **Target String Indicators:** displays all 6 target strings for the active tuning with live match and in-tune (`±5 cents`) highlights
  - Center-zero bar meter with a visible `±5 cents` in-tune threshold band, dynamic fill progression, and `← Tune up` / `Tune down →` hints
  - Clean idle state, fixed-height layout, `Space` key toggle, and automatic microphone cleanup on unmount/tab switch
  - **Target String Indicators:** displays all 6 target strings for the active tuning with live note+octave matching and in-tune (±5 cents) highlights
- **Interactive Fretboard**
  - Responsive horizontal neck (`Open` through `12`, `15`, or `24` frets)
  - **10 Tuning Presets + Custom Mode:** dynamically updates both fretboard notes and Web Audio playback frequencies via MIDI math (`A4 = 440 Hz`)
  - **13 Scales & Modes:** *Minor Pentatonic*, *Major Pentatonic*, *Natural Minor (Aeolian)*, *Major (Ionian)*, *Dorian*, *Phrygian*, *Lydian*, *Mixolydian*, *Locrian*, *Minor Blues*, *Harmonic Minor*, *Melodic Minor*, and *Phrygian Dominant*
  - Root note accent (`#e5484d`) and outlined scale tones
  - Synthesized Web Audio note playback on click/tap with timeout cleanup
  - Automatic suggested chord progressions based on the selected root note and scale
  - Progressive string thicknesses, nut indicator, and classic fret inlay markers
  - Enhanced Web Audio note playback (sawtooth + triangle harmonic synthesis with bass gain compensation below 220 Hz)
- **Persistence & UX**
  - Automatic `localStorage` persistence for active tab, metronome preferences (`bpm`, `beatsPerBar`, `volume`, `subdivision`, `speedTrainer`, `gapClick`), fretboard preferences (`root`, `scale`, `fretCount`), and shared tuning (`presetId`, `customStrings`)
  - Keyboard-accessible navigation (`aria-label`, `aria-current="page"`, `focus-visible` states)
  - Responsive dark-mode UI for desktop and mobile viewports

- **Improv**
  - Synchronized `Root` and `Scale` selectors using a shared reusable `Select` component
  - Live scale-tone strip highlighting the active root and currently playing note
  - **Suggested Diatonic Progressions:** translates classic major/minor progressions (`I–V–vi–IV`, `i–bVII–bVI–bVII`, `ii–V–I`, etc.) to the selected key
  - **SVG Chord Diagrams:** clean fretboard voicings with muted (`×`), open (`○`), and movable fret indicators; click any chord to strum it via Web Audio
  - **Play Scale Preview:** plays the selected scale ascending and descending with visual note tracking

## Architecture

Each tool follows a three-layer separation:

```text
src/
├── audio/        # Pure Web Audio API engines & shared AudioContext singleton
├── data/         # Music theory constants, scale formulas, tuning presets, and chord mappings
├── hooks/        # React hooks bridging audio/data layers, localStorage, and UI state
└── components/   # Presentational UI components
```

## Tech Stack

- **React 19** & **Vite 8**
- **Tailwind CSS 4**
- **Web Audio API** (zero third-party audio dependencies)
- **oxlint** for linting
- **Plus Jakarta Sans** (`tabular-nums` for numeric readouts)

## Getting Started

```bash
npm install
npm run dev
```

Available scripts:
- `npm run dev` — start local dev server
- `npm run build` — build for production
- `npm run preview` — preview production build
- `npm run lint` — run `ox

## Roadmap

## Roadmap

- **`v1.7.0`:** Component refactor (`Metronome.jsx`, `Fretboard.jsx`) & unit tests (Vitest) for `musicTheory.js` and `tunerEngine.js`
- **`v2.0.0`:** Saveable practice presets/routines & shareable URL presets

## Git Workflow

This project follows strict GitFlow with Semantic Versioning (`MAJOR.MINOR.PATCH`):
- `main`: stable releases (tagged `vX.Y.Z`)
- `develop`: integration branch
- `feat/*`, `fix/*`, `chore/*`: isolated branches merged via PR into `develop`