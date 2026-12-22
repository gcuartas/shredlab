import { useState, useRef, useEffect } from 'react'
import { MetronomeEngine } from '../audio/metronomeEngine'
import { useLocalStorage } from './useLocalStorage'

export function useMetronome() {
  // Estado visible en la interfaz
  const [isRunning, setIsRunning] = useState(false)
  const [currentBeat, setCurrentBeat] = useState(-1) // -1 = apagado

  // Preferencias persistidas en localStorage
  const [bpm, setBpmState] = useLocalStorage('shredlab:metronome:bpm', 120)
  const [beatsPerBar, setBeatsPerBarState] = useLocalStorage('shredlab:metronome:beatsPerBar', 4)
  const [volume, setVolumeState] = useLocalStorage('shredlab:metronome:volume', 0.7)
  const [subdivision, setSubdivisionState] = useLocalStorage('shredlab:metronome:subdivision', 1)
  const [speedTrainer, setSpeedTrainerState] = useLocalStorage('shredlab:metronome:speedTrainer', {
    enabled: false,
    stepBpm: 5,
    everyBars: 4,
    targetBpm: 160,
  })
  const [gapClick, setGapClickState] = useLocalStorage('shredlab:metronome:gapClick', {
    enabled: false,
    playBars: 3,
    muteBars: 1,
  })

  // Guardamos el motor en un ref para no crear uno nuevo en cada render
  const engineRef = useRef(null)

  // Guardamos los tiempos de tap para calcular el BPM
  const tapTimesRef = useRef([])


  const [currentBar, setCurrentBar] = useState(1)
  const [isGapMuted, setIsGapMuted] = useState(false)

  // Creamos el motor una sola vez con los valores ya cargados de localStorage
  if (!engineRef.current) {
    engineRef.current = new MetronomeEngine({
      bpm,
      beatsPerBar,
      subdivision,
      volume,
      speedTrainer,
      gapClick,
      onBeat: (beatIndex, muted) => {
        setCurrentBeat(beatIndex)
        setIsGapMuted(Boolean(muted))
      },
      onBarChange: (bar, muted) => {
        setCurrentBar(bar)
        setIsGapMuted(Boolean(muted))
      },
      onBpmChange: (nextBpm) => {
        setBpmState(nextBpm)
      },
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
      setCurrentBar(1)
      setIsGapMuted(false)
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

  const updateSpeedTrainer = (patch) => {
  setSpeedTrainerState((prev) => {
    const next = { ...prev, ...patch }
    engineRef.current?.setSpeedTrainer(next)
    return next
  })
}

const updateGapClick = (patch) => {
  setGapClickState((prev) => {
    const next = { ...prev, ...patch }
    engineRef.current?.setGapClick(next)
    return next
  })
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
    currentBar,
    isGapMuted,
    speedTrainer,
    updateSpeedTrainer,
    gapClick,
    updateGapClick,
  }
}