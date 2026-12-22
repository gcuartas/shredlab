import { getAudioContext } from './audioContext'

const LOOKAHEAD_MS = 25 // Cada cuántos milisegundos revisamos el reloj
const SCHEDULE_AHEAD_TIME_S = 0.1 // Cuántos segundos antes agendamos el sonido

export class MetronomeEngine {
  constructor({
    bpm = 120,
    beatsPerBar = 4,
    subdivision = 1,
    volume = 0.7,
    onBeat,
    onBarChange,
    onBpmChange,
    speedTrainer = { enabled: false, stepBpm: 5, everyBars: 4, targetBpm: 160 },
    gapClick = { enabled: false, playBars: 3, muteBars: 1 },
  }) {
    this.bpm = bpm
    this.beatsPerBar = beatsPerBar
    this.subdivision = subdivision
    this.volume = volume
    this.onBeat = onBeat
    this.onBarChange = onBarChange
    this.onBpmChange = onBpmChange

    this.speedTrainer = { ...speedTrainer }
    this.gapClick = { ...gapClick }

    this.isRunning = false
    this.currentStep = 0
    this.currentBar = 0 // 0-indexed interno, 1-indexed en la UI
    this.nextNoteTime = 0
    this.timerId = null
  }

  setBpm(bpm) {
    this.bpm = Math.min(240, Math.max(40, Number(bpm) || 120))
  }

  setBeatsPerBar(beats) {
    this.beatsPerBar = beats
    const totalSteps = this.beatsPerBar * this.subdivision
    if (this.currentStep >= totalSteps) {
      this.currentStep = 0
    }
  }

  setSubdivision(subdivision) {
    this.subdivision = subdivision
    this.currentStep = 0
  }

  setVolume(volume) {
    this.volume = Math.min(1, Math.max(0, Number(volume)))
  }

  setSpeedTrainer(config) {
    this.speedTrainer = { ...this.speedTrainer, ...config }
  }

  setGapClick(config) {
    this.gapClick = { ...this.gapClick, ...config }
  }

  isMutedBar(barIndex) {
    if (!this.gapClick.enabled) return false
    const playBars = Math.max(1, Number(this.gapClick.playBars) || 1)
    const muteBars = Math.max(0, Number(this.gapClick.muteBars) || 0)
    if (muteBars === 0) return false
    const cycle = playBars + muteBars
    return barIndex % cycle >= playBars
  }

  scheduleClick(stepIndex, time, barIndex) {
    const ctx = getAudioContext()
    const isDownbeat = stepIndex === 0
    const isMainBeat = stepIndex % this.subdivision === 0
    const muted = this.isMutedBar(barIndex)

    if (!muted) {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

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
    }

    const delayMs = Math.max(0, (time - ctx.currentTime) * 1000)
    const barSnapshot = barIndex + 1

    if (isDownbeat && this.onBarChange) {
      window.setTimeout(() => {
        if (this.isRunning) {
          this.onBarChange(barSnapshot, muted)
        }
      }, delayMs)
    }

    if (isMainBeat && this.onBeat) {
      const beatNumber = Math.floor(stepIndex / this.subdivision)
      window.setTimeout(() => {
        if (this.isRunning) {
          this.onBeat(beatNumber, muted)
        }
      }, delayMs)
    }
  }

  nextStep() {
    const secondsPerBeat = 60.0 / this.bpm
    this.nextNoteTime += secondsPerBeat / this.subdivision
    const totalSteps = this.beatsPerBar * this.subdivision
    this.currentStep++

    if (this.currentStep >= totalSteps) {
      this.currentStep = 0
      this.currentBar++

      if (this.speedTrainer.enabled) {
        const everyBars = Math.max(1, Number(this.speedTrainer.everyBars) || 4)
        const stepBpm = Number(this.speedTrainer.stepBpm) || 5
        const targetBpm = Math.min(240, Math.max(40, Number(this.speedTrainer.targetBpm) || 240))

        if (this.currentBar > 0 && this.currentBar % everyBars === 0 && this.bpm < targetBpm) {
          const nextBpm = Math.min(targetBpm, this.bpm + stepBpm)
          this.bpm = nextBpm
          if (this.onBpmChange) this.onBpmChange(nextBpm)
        }
      }
    }
  }

  scheduler() {
    const ctx = getAudioContext()
    while (this.nextNoteTime < ctx.currentTime + SCHEDULE_AHEAD_TIME_S) {
      this.scheduleClick(this.currentStep, this.nextNoteTime, this.currentBar)
      this.nextStep()
    }
    this.timerId = window.setTimeout(() => this.scheduler(), LOOKAHEAD_MS)
  }

  start() {
    if (this.isRunning) return
    const ctx = getAudioContext()
    if (ctx.state === 'suspended') {
      ctx.resume()
    }
    this.isRunning = true
    this.currentStep = 0
    this.currentBar = 0
    this.nextNoteTime = ctx.currentTime + 0.05
    this.scheduler()
  }

  stop() {
    this.isRunning = false
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId)
      this.timerId = null
    }
    this.currentStep = 0
    this.currentBar = 0
  }
}