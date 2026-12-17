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
- **Chromatic Tuner** *(in progress)*
  - Real-time pitch detection via `AnalyserNode` and autocorrelation
- **Fretboard** *(planned)*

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
- `feat/*`: individual modules (`feat/metronome`, `feat/tuner`, etc.)