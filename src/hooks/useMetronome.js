import { useState, useRef, useEffect } from 'react'
import { MetronomeEngine } from '../audio/metronomeEngine'

export function useMetronome() {
  // Estado visible en la interfaz
  const [isRunning, setIsRunning] = useState(false)
  const [bpm, setBpmState] = useState(120) // 120 por defecto
  const [beatsPerBar, setBeatsPerBarState] = useState(4)  // 4/4 por defecto
  const [volume, setVolumeState] = useState(0.7) // 70% por defecto
  const [currentBeat, setCurrentBeat] = useState(-1) // -1 = apagado

  // Guardamos el motor en un ref para no crear uno nuevo en cada render
  const engineRef = useRef(null)

  // Creamos el motor una sola vez
  if (!engineRef.current) {
    engineRef.current = new MetronomeEngine({
      bpm,
      beatsPerBar,
      volume,
      onBeat: (beatIndex) => setCurrentBeat(beatIndex),
    })
  }

  // Si el usuario cierra o cambia de pestaña, apagamos el motor
  useEffect(() => {
    return () => {
      engineRef.current?.stop()
    }
  }, [])

  // Funciones que la interfaz podrá llamar
  const togglePlay = () => {
    if (isRunning) {
      engineRef.current.stop()
      setIsRunning(false)
      setCurrentBeat(-1)
    } else {
      engineRef.current.start()
      setIsRunning(true)
    }
  }


  // Setters 
  const setBpm = (newBpm) => {
    const clamped = Math.min(240, Math.max(40, Number(newBpm) || 120))
    setBpmState(clamped)
    engineRef.current.setBpm(clamped)
  }

  const setBeatsPerBar = (beats) => {
    setBeatsPerBarState(beats)
    engineRef.current.setBeatsPerBar(beats)
  }

  const setVolume = (newVolume) => {
    const clamped = Math.min(1, Math.max(0, Number(newVolume)))
    setVolumeState(clamped)
    engineRef.current.setVolume(clamped)
  }


  // Devolvemos el estado y las funciones para que la interfaz pueda usarlas
  return {
    isRunning,
    bpm,
    beatsPerBar,
    volume,
    currentBeat,
    togglePlay,
    setBpm,
    setBeatsPerBar,
    setVolume,
  }
}