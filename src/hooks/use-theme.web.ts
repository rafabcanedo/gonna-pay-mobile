import { Colors } from '@/constants/theme'
import { useSyncExternalStore } from 'react'
import { Appearance } from 'react-native'

function subscribe(onStoreChange: () => void) {
  const subscription = Appearance.addChangeListener(onStoreChange)
  return () => subscription.remove()
}

export function useTheme() {
  const scheme = useSyncExternalStore(subscribe, Appearance.getColorScheme, () => 'light') === 'dark' ? 'dark' : 'light'
  return { colors: Colors[scheme], scheme }
}
