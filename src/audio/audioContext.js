let audioCtx = null

// Función para obtener el contexto de audio, creando uno nuevo si no existe
export function getAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext
    audioCtx = new AudioContextClass()
  }

  // Los navegadores pausan el audio hasta que el usuario hace clic en algo
  if (audioCtx.state === 'suspended') {
    audioCtx.resume()
  }

  return audioCtx
}