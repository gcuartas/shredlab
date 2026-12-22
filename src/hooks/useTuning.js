import { useMemo } from 'react'
import { STANDARD_TUNING, TUNING_PRESETS } from '../data/musicTheory'
import { useLocalStorage } from './useLocalStorage'

export function useTuning() {
  const [presetId, setPresetId] = useLocalStorage('shredlab:tuning:presetId', 'eStandard')
  const [customStrings, setCustomStrings] = useLocalStorage(
    'shredlab:tuning:customStrings',
    STANDARD_TUNING
  )

  const activeTuning = useMemo(() => {
    if (presetId === 'custom') return customStrings
    return TUNING_PRESETS[presetId]?.strings ?? STANDARD_TUNING
  }, [presetId, customStrings])


  // Update a single string in the custom tuning
  const updateCustomString = (stringNumber, nextNote, nextOctave) => {
    setPresetId('custom')
    setCustomStrings((prev) =>
      prev.map((s) =>
        s.string === stringNumber
          ? {
              ...s,
              note: nextNote ?? s.note,
              octave: nextOctave ?? s.octave,
            }
          : s
      )
    )
  } 

  // Select a preset tuning and update the custom tuning if necessary
  const selectPreset = (nextPresetId) => {
    setPresetId(nextPresetId)
    if (nextPresetId !== 'custom' && TUNING_PRESETS[nextPresetId]) {
      setCustomStrings(TUNING_PRESETS[nextPresetId].strings)
    }
  }

  return {
    presetId,
    selectPreset,
    customStrings,
    updateCustomString,
    activeTuning,
  }
}