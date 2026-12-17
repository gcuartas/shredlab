import { getAudioContext } from './audioContext'

const LOOKAHEAD_MS = 25 // Cada cuántos milisegundos revisamos el reloj
const SCHEDULE_AHEAD_TIME_S = 0.1 // Cuántos segundos antes agendamos el sonido

export class MetronomeEngine {
  constructor({ bpm = 120, beatsPerBar = 4, volume = 0.7, onBeat = () => {} } = {}) {
    // Configuración del usuario
    this.bpm = bpm
    this.beatsPerBar = beatsPerBar
    this.volume = volume
    this.onBeat = onBeat

    // Estado interno del motor
    this.isRunning = false
    this.currentBeat = 0
    this.nextNoteTime = 0
    this.timerId = null
  }


  // Setters
  setBpm(bpm) {
    this.bpm = Math.min(240, Math.max(40, Number(bpm) || 120))
  }

  setBeatsPerBar(beats) {
    this.beatsPerBar = beats
    if (this.currentBeat >= beats) {
      this.currentBeat = 0
    }
  }

  setVolume(volume) {
    this.volume = Math.min(1, Math.max(0, Number(volume)))
  }


  // Método para fabricar el sonido del metrónomo y notificar a la UI cuando se reproduce el sonido
  scheduleClick(beatIndex, time) {
    const ctx = getAudioContext()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    // Beat 0 (downbeat) sounds higher and louder
    const isAccent = beatIndex === 0
    osc.frequency.value = isAccent ? 1000 : 750
    osc.type = 'triangle'

    const peakGain = isAccent ? this.volume : this.volume * 0.65
    gain.gain.setValueAtTime(peakGain, time)
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.05)

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.start(time)
    osc.stop(time + 0.06)

    // Programar el callback para notificar a la UI que se ha reproducido el sonido
    const delayMs = Math.max(0, (time - ctx.currentTime) * 1000)
    window.setTimeout(() => {
      if (this.isRunning) {
        this.onBeat(beatIndex)
      }
    }, delayMs)
  }

  // Método para calcular el tiempo del siguiente beat y actualizar el índice del beat actual
  nextBeat() {
    const secondsPerBeat = 60.0 / this.bpm
    this.nextNoteTime += secondsPerBeat
    this.currentBeat = (this.currentBeat + 1) % this.beatsPerBar
  }

  // Método que revisa el reloj y agenda los sonidos del metrónomo
  scheduler() {
    const ctx = getAudioContext()
    while (this.nextNoteTime < ctx.currentTime + SCHEDULE_AHEAD_TIME_S) {
      this.scheduleClick(this.currentBeat, this.nextNoteTime)
      this.nextBeat()
    }
    this.timerId = window.setTimeout(() => this.scheduler(), LOOKAHEAD_MS)
  }

  // Métodos para iniciar y detener el metrónomo
  start() {
    if (this.isRunning) return
    const ctx = getAudioContext()
    this.isRunning = true
    this.currentBeat = 0
    this.nextNoteTime = ctx.currentTime + 0.05
    this.scheduler()
  }

  // Detener el metrónomo y limpiar el estado interno
  stop() {
    this.isRunning = false
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId)
      this.timerId = null
    }
    this.currentBeat = 0
  }

}