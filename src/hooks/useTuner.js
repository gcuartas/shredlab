import { useState, useRef, useEffect } from 'react'
import { TunerEngine } from '../audio/tunerEngine'

const INITIAL_PITCH = {
  note: '--',
  octave: '',
  frequency: 0,
  cents: 0,
}



export function useTuner() {
    const [isListening, setIsListening] = useState(false)
    const [pitch, setPitch] = useState(INITIAL_PITCH)
    const [error, setError] = useState(null)

    const engineRef = useRef(null)

    if (!engineRef.current) {
        engineRef.current = new TunerEngine({
        onPitch: (data) => setPitch(data),
        })
    }

  const toggleListen = async () => {
    if (isListening) {
      engineRef.current.stop()
      setIsListening(false)
      setPitch(INITIAL_PITCH)
      return
    }

    try {
      setError(null)
      await engineRef.current.start()
      setIsListening(true)
    } catch (err) {
      setError('Microphone access denied. Check your browser permissions.')
      setIsListening(false)
    }
  }

  useEffect(() => {
  return () => engineRef.current?.stop()
  }, [])

  return {
    isListening,
    ...pitch,
    error,
    toggleListen,
  }

}