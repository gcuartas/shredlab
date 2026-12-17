import { useState, useRef, useEffect } from 'react'
import { MetronomeEngine } from '../audio/metronomeEngine'

export function useMetronome() {
  // Estado visible en la interfaz
  const [isRunning, setIsRunning] = useState(false)
  const [bpm, setBpmState] = useState(120) // 120 por defecto
  const [beatsPerBar, setBeatsPerBarState] = useState(4)  // 4/4 por defecto
  const [volume, setVolumeState] = useState(0.7) // 70% por defecto
  const [currentBeat, setCurrentBeat] = useState(-1) // -1 = apagado
  const [subdivision, setSubdivisionState] = useState(1) // 1 = negra, 2 = corchea, 4 = semicorchea

  // Guardamos el motor en un ref para no crear uno nuevo en cada render
  const engineRef = useRef(null)

  // Guardamos los tiempos de tap para calcular el BPM
  const tapTimesRef = useRef([])

  // Creamos el motor una sola vez
  if (!engineRef.current) {
    engineRef.current = new MetronomeEngine({
      bpm,
      beatsPerBar,
      subdivision,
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

  const setSubdivision = (sub) => {
    setSubdivisionState(sub)
    engineRef.current.setSubdivision(sub)
  }


  // Función para calcular el BPM a partir de taps
  const tapTempo = () => {
    const now = Date.now()
    const taps = tapTimesRef.current // instanciamos el arreglo de taps

    // Si hay al menos un tap y pasaron más de 2 segundos (2000ms), empezamos de cero
    if (taps.length > 0 && now - taps[taps.length - 1] > 2000) {
      tapTimesRef.current = [now]
      return
    }

    // Agregamos el tap actual al final del arreglo
    taps.push(now)

    // Si hay más de 5 taps, borramos el más viejo (el índice 0)
    if (taps.length > 5) {
      taps.shift()
    }

    // Necesitamos al menos 2 taps para medir la distancia entre ellos
    if (taps.length >= 2) {
      let totalDiff = 0

      // Calculamos la diferencia entre cada tap y el anterior
      for (let i = 1; i < taps.length; i++) {
        totalDiff += taps[i] - taps[i - 1]
      }


      // Calculamos el promedio de la diferencia y convertimos a BPM
      const avgMs = totalDiff / (taps.length - 1)
      const newBpm = Math.round(60000 / avgMs)
      setBpm(newBpm)
    }
  }


  // Devolvemos el estado y las funciones para que la interfaz pueda usarlas
  return {
    isRunning,
    bpm,
    beatsPerBar,
    subdivision,
    volume,
    currentBeat,
    togglePlay,
    setBpm,
    setBeatsPerBar,
    setVolume,
    tapTempo,
    setSubdivision,
  }
}