import { getAudioContext } from './audioContext' // Usamos el singleton

const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'] // escala inglesa pq si

/**
 * Convierte una frecuencia en Hz a nota musical, octava y desviación en cents.
 * Referencia estándar: A4 = 440 Hz.
 */
function frequencyToNote(frequency) {
  const noteNum = 12 * (Math.log(frequency / 440) / Math.log(2))
  const midiNote = Math.round(noteNum) + 69
  const noteName = NOTE_NAMES[midiNote % 12]
  const octave = Math.floor(midiNote / 12) - 1

  // Frecuencia exacta de la nota más cercana
  const targetFreq = 440 * Math.pow(2, (midiNote - 69) / 12)
  // Cents: qué tan arriba (+) o abajo (-) está respecto a la nota exacta (-50 a +50)
  const cents = Math.round(1200 * Math.log2(frequency / targetFreq))

  return { note: noteName, octave, frequency, cents }
}


/**
 * Algoritmo de autocorrelación para detectar la frecuencia fundamental (Hz)
 * a partir del buffer de audio del micrófono. El buffer es un array de floats que representa la señal de audio.
 */
function autoCorrelate(buffer, sampleRate) {
  const size = buffer.length
  let rms = 0

  // Calculamos el volumen
  // para ignorar el silencio/ruido de fondo
  for (let i = 0; i < size; i++) {
    rms += buffer[i] * buffer[i]
  }
  rms = Math.sqrt(rms / size)
  if (rms < 0.008) return -1

  // Recortamos los bordes donde la señal casi no tiene energía
  let r1 = 0
  let r2 = size - 1
  const threshold = 0.2

  for (let i = 0; i < size / 2; i++) {
    if (Math.abs(buffer[i]) < threshold) {
      r1 = i
      break
    }
  }
  for (let i = 1; i < size / 2; i++) {
    if (Math.abs(buffer[size - i]) < threshold) {
      r2 = size - i
      break
    }
  }

  const trimmed = buffer.slice(r1, r2)
  const trimmedSize = trimmed.length
  const c = new Array(trimmedSize).fill(0)

  for (let i = 0; i < trimmedSize; i++) {
    for (let j = 0; j < trimmedSize - i; j++) {
      c[i] += trimmed[j] * trimmed[j + i]
    }
  }

  let d = 0
  while (c[d] > c[d + 1]) d++

  let maxVal = -1
  let maxPos = -1
  for (let i = d; i < trimmedSize; i++) {
    if (c[i] > maxVal) {
      maxVal = c[i]
      maxPos = i
    }
  }

  if (maxPos === -1) return -1

  // Interpolación parabólica para mayor precisión en los Hz
  let T0 = maxPos
  const x1 = c[T0 - 1]
  const x2 = c[T0]
  const x3 = c[T0 + 1]
  const a = (x1 + x3 - 2 * x2) / 2
  const b = (x3 - x1) / 2
  if (a) T0 = T0 - b / (2 * a)

  return sampleRate / T0
}

export class TunerEngine {
  constructor({ onPitch = () => {} } = {}) {
    this.onPitch = onPitch
    this.isListening = false
    this.stream = null
    this.source = null
    this.analyser = null
    this.buffer = null
    this.rafId = null
    this.recentFreqs = []
    this.outlierCount = 0
  }

  async start() {
    if (this.isListening) return

    const ctx = getAudioContext()
    this.stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: false,
        autoGainControl: false,
        noiseSuppression: false,
      },
    })

    this.source = ctx.createMediaStreamSource(this.stream)
    this.analyser = ctx.createAnalyser()
    this.analyser.fftSize = 2048
    this.buffer = new Float32Array(this.analyser.fftSize)
    this.recentFreqs = []

    this.source.connect(this.analyser)
    this.isListening = true
    this.update()
  }

  update() {
    if (!this.isListening) return

    this.analyser.getFloatTimeDomainData(this.buffer)
    const ctx = getAudioContext()
    const frequency = autoCorrelate(this.buffer, ctx.sampleRate)

   if (frequency !== -1 && frequency > 60 && frequency < 1200) {
      const lastFreq = this.recentFreqs[this.recentFreqs.length - 1]

      // Si el salto es grande (>5%), exigimos 3 lecturas seguidas para ignorar glitches de 1 frame
      if (lastFreq && Math.abs(frequency - lastFreq) / lastFreq > 0.05) {
        this.outlierCount += 1
        if (this.outlierCount < 3) {
          this.rafId = window.requestAnimationFrame(() => this.update())
          return
        }
        this.recentFreqs = []
        this.outlierCount = 0
      } else {
        this.outlierCount = 0
      }

      this.recentFreqs.push(frequency)
      if (this.recentFreqs.length > 5) {
        this.recentFreqs.shift()
      }

      const avgFreq =
        this.recentFreqs.reduce((sum, f) => sum + f, 0) / this.recentFreqs.length
      this.onPitch(frequencyToNote(avgFreq))
    }

    this.rafId = window.requestAnimationFrame(() => this.update())
  }

  stop() {
    this.isListening = false
    this.recentFreqs = []

    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId)
      this.rafId = null
    }

    if (this.source) {
      this.source.disconnect()
      this.source = null
    }

    if (this.stream) {
      this.stream.getTracks().forEach((track) => track.stop())
      this.stream = null
    }

    this.analyser = null
    this.buffer = null
  }
}