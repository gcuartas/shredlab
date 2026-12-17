# ShredLab

A minimal, hardware-inspired web toolkit for guitarists built with **React**, **Tailwind CSS**, and the **Web Audio API**.

## Features

- **Metronome** *(completed)*
  - Drift-free Web Audio API lookahead scheduler (`25ms` interval / `0.1s` lookahead window)
  - Shared `AudioContext` singleton for consistent audio handling across tools
  - Editable BPM (`40–240`) with `±1` / `±5` steppers and dynamic musical tempo markings (*Largo*–*Prestissimo*)
  - Tap Tempo averaging the last 5 intervals (auto-resets after `2000ms`)
  - Time signatures (`2/4`, `3/4`, `4/4`, `6/4`) and subdivisions (`1/4`, `1/8`, triplets `3`, `1/16`)
  - Distinct synthesized click levels for downbeat, main beats, and subdivisions
  - Custom flat studio fader for output level and functional beat LED indicators
- **Chromatic Tuner** *(completed)*
  - Real-time monophonic pitch detection via `AnalyserNode` (`2048`-sample buffer) and autocorrelation with parabolic interpolation
  - 5-frame moving average with a 3-frame outlier debounce to prevent glitch jumps
  - Voice processing disabled (`echoCancellation`, `autoGainControl`, `noiseSuppression`) to preserve guitar sustain
  - Center-zero bar meter with a visible `±5 cents` in-tune threshold band, dynamic red fill progression, and `← Tune up` / `Tune down →` hints
  - Clean idle state, fixed-height layout, and automatic microphone cleanup on unmount/tab switch
- **Fretboard** *(in progress)*
  - Interactive guitar fretboard visualizer (notes, scales, and positions)

## Architecture

Each tool follows a three-layer separation:

```text
src/
├── audio/        # Pure Web Audio API engines & shared AudioContext singleton
├── hooks/        # React hooks bridging audio engines and UI state
└── components/   # Stateless, presentational UI components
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

- `main`: stable releases
- `develop`: integration branch
- `feature/*`: individual modules (`feature/metronome`, `feature/tuner`, `feature/fretboard`)