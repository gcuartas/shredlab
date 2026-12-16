# ShredLab

An interactive web assistant for guitarists that integrates a **high-precision metronome**, a **real-time chromatic tuner**, and an **interactive fretboard explorer** into a single, ad-free app processed 100% in the browser.

**Status:** In development (`Sprint 0: Architecture & Foundation`)

## Tech Stack
- **Frontend:** React + JavaScript + Vite
- **Styling:** Tailwind CSS
- **Real-time Audio:** Web Audio API (`AudioContext`, `getUserMedia`)
- **Methodology:** Solo-Scrum + GitFlow (`main`, `develop`, `feature/*`, `release/*`, `fix/*`)
## Planned Modules (MVP)
1. **Precision Metronome:** BPM (40–240), time signatures (2/4, 3/4, 4/4, 6/8), accented downbeat, and **Tap Tempo**.
2. **Chromatic Tuner:** Real-time pitch detection via microphone, closest note display, and *cents* deviation indicator.
3. **Fretboard Explorer:** Interactive 6-string × 12-fret neck with scale/chord filters and click-to-play audio.

## Documentation
- [Vision, Requirements & Architecture (Sprint 0)](docs/sprint-0-vision-and-architecture.md)