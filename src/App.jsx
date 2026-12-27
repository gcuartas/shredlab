import Metronome from "./components/metronome/Metronome";
import Tuner from "./components/tuner/Tuner";
import Fretboard from "./components/fretboard/Fretboard";
import pkg from "../package.json";
import { useLocalStorage } from "./hooks/useLocalStorage";
import Improv from "./components/improv/Improv";

const TABS = [
  { id: "metronome", label: "Metronome" },
  { id: "tuner", label: "Tuner" },
  { id: "fretboard", label: "Fretboard" },
  { id: "improv", label: "Improv" },
];

export default function App() {
  const [activeTab, setActiveTab] = useLocalStorage(
    "shredlab:activeTab",
    "metronome",
  );

  return (
    <div className="min-h-screen bg-[#090607] text-zinc-100 flex flex-col w-full max-w-280 mx-auto px-3 sm:px-6 box-border">
      {/* Header */}
      <header className="border-b border-[#2e1820] bg-[#0e090b]">
        <div className="max-w-280 mx-auto px-3 sm:px-4 py-3 sm:py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 shrink-0">
            <img
              src="/favicon.svg"
              alt="ShredLab logo"
              className="h-9 w-9 shrink-0 object-contain sm:h-10 sm:w-10"
            />
            <h1 className="text-xl font-extrabold tracking-tight text-zinc-100">
              Shred<span className="text-[#f06065] font-extrabold">Lab</span>
            </h1>
          </div>

          <nav
            aria-label="Practice tools"
            className="flex w-full sm:w-auto gap-1 bg-[#080506] p-1 rounded-sm border border-[#2e1820]"
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  aria-current={isActive ? "page" : undefined}
                  aria-label={`Open ${tab.label}`}
                  className={`flex-1 sm:flex-none px-2 sm:px-4 py-1.5 rounded-sm text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5484d] ${
                    isActive
                      ? "bg-[#1f1f23] border border-[#e5484d] text-white"
                      : "bg-transparent border border-transparent text-[#7d7d85] hover:text-zinc-300"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-280 w-full mx-auto px-0 sm:px-4 py-6 sm:py-10">
        {activeTab === "metronome" && (
          <section className="text-center">
            <Metronome />
          </section>
        )}

        {activeTab === "tuner" && (
          <section className="text-center">
            <Tuner />
          </section>
        )}

        {activeTab === "fretboard" && (
          <section className="text-center">
            <Fretboard />
          </section>
        )}

        {activeTab === "improv" && (
          <section className="text-center">
            <Improv />
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-4 text-center text-xs text-zinc-500">
        {pkg.name} v{pkg.version} · Client-side Web Audio API
      </footer>
    </div>
  );
}
