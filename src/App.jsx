import { useState } from 'react'
import Metronome from './components/metronome/Metronome'

const TABS = [
  { id: 'metronome', label: 'Metronome' },
  { id: 'tuner', label: 'Tuner' },
  { id: 'fretboard', label: 'Fretboard' },
]

export default function App() {
  const [activeTab, setActiveTab] = useState('metronome')

  return (
    <div className="min-h-screen bg-[#090607] text-zinc-100 flex flex-col">
      {/* Header */}
      <header className="border-b border-[#2e1820] bg-[#0e090b]">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-500" />
            <h1 className="text-xl font-extrabold tracking-tight text-zinc-100">
              Shred<span className="text-zinc-400 font-semibold">Lab</span>
            </h1>
          </div>

          <nav className="flex gap-1 bg-[#080506] p-1 rounded-sm border border-[#2e1820]">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-1.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#b31b2c] text-white'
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
          <section className=" text-center">
            {activeTab === 'metronome' && <Metronome />}
          </section>
        )}

        {activeTab === 'tuner' && (
          <section className=" text-center">
            <h2 className="text-2xl font-semibold mb-2">Chromatic Tuner</h2>
            <p className="text-zinc-400">Sprint 2 module — real-time pitch detection.</p>
          </section>
        )}

        {activeTab === 'fretboard' && (
          <section className=" text-center">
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