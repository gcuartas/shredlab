# ShredLab

A minimal, hardware-inspired web toolkit for guitarists built with **React**, **Tailwind CSS**, and the **Web Audio API**.

## Features (v1.0.0)

- **Metronome**
  - Drift-free Web Audio API lookahead scheduler (`25ms` interval / `0.1s` lookahead window)
  - Shared `AudioContext` singleton for consistent audio handling across tools
  - Editable BPM (`40–240`) with `±1` / `±5` steppers and dynamic musical tempo markings (*Largo*–*Prestissimo*)
  - Tap Tempo averaging the last 5 intervals (auto-resets after `2000ms`)
  - Time signatures (`2/4`, `3/4`, `4/4`, `6/4`) and subdivisions (`1/4`, `1/8`, triplets `3`, `1/16`)
  - Distinct synthesized click levels for downbeat, main beats, and subdivisions
  - Custom flat studio fader for output level and functional beat LED indicators
- **Chromatic Tuner**
  - Real-time monophonic pitch detection via `AnalyserNode` (`2048`-sample buffer) and autocorrelation with parabolic interpolation
  - 5-frame moving average with a 3-frame outlier debounce to prevent glitch jumps
  - Voice processing disabled (`echoCancellation`, `autoGainControl`, `noiseSuppression`) to preserve guitar sustain
  - Center-zero bar meter with a visible `±5 cents` in-tune threshold band, dynamic red fill progression, and `← Tune up` / `Tune down →` hints
  - Clean idle state, fixed-height layout, and automatic microphone cleanup on unmount/tab switch
- **Fretboard**
  - Interactive horizontal fretboard visualizer (`Open` through `12`, `15`, or `24` frets) in standard tuning (`E A D G B E`)
  - 4 core guitar scales (*Minor Pentatonic*, *Major Pentatonic*, *Natural Minor*, *Major*) with root-only `#e5484d` accent and outlined scale tones
  - Automatic suggested chord progressions based on the selected root note and scale
  - Progressive string thicknesses, nut indicator, and classic fret inlay markers

## Architecture

Each tool follows a three-layer separation:

```text
src/
├── audio/        # Pure Web Audio API engines & shared AudioContext singleton
├── data/         # Music theory constants, scale formulas, and chord mappings
├── hooks/        # React hooks bridging audio/data layers and UI state
└── components/   # Presentational UI components
```

## Tech Stack

- **React** (Vite)
- **Tailwind CSS**
- **Web Audio API**
- **Plus Jakarta Sans** (`tabular-nums` for numeric readouts)

## Getting Started

```bash
npm install
npm run dev
```

## Git Workflow

- `main`: stable releases (tagged `v1.0.0`, etc.)
- `develop`: integration branch
- `feat/*`: individual modules (`feat/metronome`, `feat/tuner`, `feat/fretboard`)
- `release/*`: release preparation branches (`release/1.0.0`)

## Live Demo
[https://shredlab.vercel.app](https://tu-url.vercel.app)

## Features (v1.1.0)
- **Precision Metronome** with Web Audio scheduling, tap tempo, subdivisions, and `Space` key shortcut.
- **Chromatic Tuner** using real-time microphone input (`getUserMedia`) and `Space` key toggle.
- **Interactive Fretboard** with scale visualization, suggested chords, and synthesized Web Audio note playback on click/tap.
- **Responsive UI** optimized for desktop and mobile viewports.
