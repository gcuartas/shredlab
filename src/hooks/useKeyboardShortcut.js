import { useEffect } from 'react'

export function useSpaceShortcut(handler) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.code !== 'Space') return

      const tag = e.target.tagName
      const isEditable =
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        e.target.isContentEditable

      // No disparar el atajo si el usuario está escribiendo en el BPM o eligiendo en un select
      if (isEditable) return

      e.preventDefault()
      handler()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handler])
}