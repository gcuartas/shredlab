import { useState } from 'react'

const TABS = [
  { id: 'metronome', label: 'Metronome' },
  { id: 'tuner', label: 'Tuner' },
  { id: 'fretboard', label: 'Fretboard' },
]

export default function App() {
  const [activeTab, setActiveTab] = useState('metronome')

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-zinc-900/80 backdrop-blur">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-amber-500" />
            <h1 className="text-xl font-bold tracking-tight">
              Shred<span className="text-amber-500">Lab</span>
            </h1>
          </div>

          <nav className="flex gap-1 bg-zinc-950 p-1 rounded-lg border border-zinc-800">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-amber-500 text-zinc-950'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-10">
        {activeTab === 'metronome' && (
          <section className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8 text-center">
            <h2 className="text-2xl font-semibold mb-2">Precision Metronome</h2>
            <p className="text-zinc-400">Sprint 1 module — coming next.</p>
          </section>
        )}

        {activeTab === 'tuner' && (
          <section className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8 text-center">
            <h2 className="text-2xl font-semibold mb-2">Chromatic Tuner</h2>
            <p className="text-zinc-400">Sprint 2 module — real-time pitch detection.</p>
          </section>
        )}

        {activeTab === 'fretboard' && (
          <section className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8 text-center">
            <h2 className="text-2xl font-semibold mb-2">Fretboard Explorer</h2>
            <p className="text-zinc-400">Sprint 3 module — interactive scales & chords.</p>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-4 text-center text-xs text-zinc-500">
        ShredLab v0.1.0 · Client-side Web Audio API
      </footer>
    </div>
  )
}