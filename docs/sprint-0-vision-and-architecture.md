# ShredLab Sprint 0: Vision, Requirements & Architecture

## 1. Product Vision
Guitarists often jump between multiple ad-filled apps just to tune, keep time, and look up scales. ShredLab centralizes these three essentials in a sleek, pedalboard-inspired web interface that is fast, private (zero audio leaves the device), and responsive across desktop and mobile.

## 2. Functional Requirements (FR)
- **FR-01 (Metronome):** Configure BPM (40–240), time signature (2/4, 3/4, 4/4, 6/8), volume, and *Tap Tempo*, with visual and audible emphasis on the downbeat.
- **FR-02 (Tuner):** Request microphone permission (`getUserMedia`), detect fundamental frequency (Hz) in real time, display the closest note, and show pitch deviation in *cents* (-50 to +50).
- **FR-03 (Interactive Fretboard):** Render a 6-string × 12-fret neck (standard tuning), filter by root note and scale/chord (Minor Pentatonic, Major, Natural Minor, basic Triads), and play the corresponding pitch on click.
- **FR-04 (Navigation):** Dark-mode interface with smooth tab switching between the 3 modules without page reloads.

## 3. Non-Functional Requirements (NFR)
- **NFR-01 (Timing Precision):** The metronome must rely on the Web Audio hardware clock (`AudioContext.currentTime`) with *lookahead scheduling*, avoiding raw `setInterval` to trigger audio.
- **NFR-02 (Performance):** Real-time audio processing without blocking React's UI thread.
- **NFR-03 (Privacy):** All audio processing happens locally in the browser. No backend or external audio uploads.
- **NFR-04 (Deployment & Workflow):** Static HTTPS deployment (Vercel or GitHub Pages) and version control managed via GitFlow.

## 4. Proposed Folder Architecture
- `src/audio/`: Pure Web Audio API logic (framework-agnostic) — `audioContext.js`, `metronomeEngine.js`, `pitchDetector.js`.
- `src/hooks/`: Bridges between audio engines and React — `useMetronome.js`, `useTuner.js`, `useFretboard.js`.
- `src/data/`: Static music theory definitions — `musicTheory.js`.
- `src/components/`: UI components built with Tailwind CSS (`tuner/`, `metronome/`, `fretboard/`, `layout/`).

## 5. Sprint Roadmap (Solo-Scrum)
- **Sprint 0 (Foundation):** GitFlow repo setup, core docs, Vite + React + Tailwind configuration, and empty dark-mode layout with tabs.
- **Sprint 1 (Metronome):** High-precision scheduling engine + UI + *Tap Tempo*.
- **Sprint 2 (Tuner):** Microphone capture + pitch detection + visual *cents* indicator.
- **Sprint 3 (Fretboard + v1.0.0 Release):** Interactive neck, mobile responsiveness, final README, and HTTPS deployment.