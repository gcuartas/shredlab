import { getAudioContext } from './audioContext'

const LOOKAHEAD_MS = 25 // Cada cuántos milisegundos revisamos el reloj
const SCHEDULE_AHEAD_TIME_S = 0.1 // Cuántos segundos antes agendamos el sonido

export class MetronomeEngine {
constructor({ bpm = 120, beatsPerBar = 4, subdivision = 1, volume = 0.7, onBeat = () => {} } = {}) {
    this.bpm = bpm
    this.beatsPerBar = beatsPerBar
    this.subdivision = subdivision
    this.volume = volume
    this.onBeat = onBeat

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

  setSubdivision(subdivision) {
    this.subdivision = subdivision
    this.currentBeat = 0
  }

  setVolume(volume) {
    this.volume = Math.min(1, Math.max(0, Number(volume)))
  }


  // Método para fabricar el sonido del metrónomo y notificar a la UI cuando se reproduce el sonido
  scheduleClick(stepIndex, time) {
    const ctx = getAudioContext()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    const isDownbeat = stepIndex === 0
    const isMainBeat = stepIndex % this.subdivision === 0

    osc.frequency.value = isDownbeat ? 1050 : isMainBeat ? 750 : 520
    osc.type = isMainBeat ? 'triangle' : 'sine'

    const peakGain = isDownbeat
      ? this.volume
      : isMainBeat
      ? this.volume * 0.65
      : this.volume * 0.3
    gain.gain.setValueAtTime(peakGain, time)
    gain.gain.exponentialRampToValueAtTime(0.001, time + (isMainBeat ? 0.05 : 0.03))

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.start(time)
    osc.stop(time + 0.06)

    // Programar el callback para notificar a la UI que se ha reproducido el sonido
    if (isMainBeat) {
          const beatNumber = Math.floor(stepIndex / this.subdivision)
          const delayMs = Math.max(0, (time - ctx.currentTime) * 1000)
          window.setTimeout(() => {
            if (this.isRunning) {
              this.onBeat(beatNumber)
            }
          }, delayMs)
    }
  }

  // Método para calcular el tiempo del siguiente beat y actualizar el índice del beat actual
  nextBeat() {
    const secondsPerBeat = 60.0 / this.bpm
    this.nextNoteTime += secondsPerBeat / this.subdivision
    const totalSteps = this.beatsPerBar * this.subdivision
    this.currentBeat = (this.currentBeat + 1) % totalSteps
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